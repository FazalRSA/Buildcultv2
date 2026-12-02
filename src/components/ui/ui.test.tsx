import type { ReactElement } from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ButtonLink, LeadForm, PipelineDiagram, Wordmark } from './index';

const wrap = (ui: ReactElement) => render(<MemoryRouter>{ui}</MemoryRouter>);

afterEach(() => vi.unstubAllGlobals());

describe('Wordmark', () => {
  it('is named Axiom Operations', () => {
    render(<Wordmark />);
    expect(screen.getByRole('img', { name: 'Axiom Operations' })).toBeInTheDocument();
  });
});

describe('ButtonLink', () => {
  it('renders an internal path as a router link without a new tab', () => {
    wrap(<ButtonLink to="/audit">Book</ButtonLink>);
    const link = screen.getByRole('link', { name: 'Book' });
    expect(link).toHaveAttribute('href', '/audit');
    expect(link).not.toHaveAttribute('target');
    expect(link).toHaveClass('btn', 'btn-primary');
  });

  it('opens http addresses in a new tab safely, but not mailto', () => {
    wrap(
      <>
        <ButtonLink href="https://cal.example/x" variant="secondary">Calendar</ButtonLink>
        <ButtonLink href="mailto:a@b.co">Email</ButtonLink>
      </>,
    );
    const external = screen.getByRole('link', { name: 'Calendar' });
    expect(external).toHaveAttribute('target', '_blank');
    expect(external).toHaveAttribute('rel', 'noopener noreferrer');
    expect(external).toHaveClass('btn-secondary');
    expect(screen.getByRole('link', { name: 'Email' })).not.toHaveAttribute('target');
  });
});

describe('PipelineDiagram', () => {
  it('lists its stages in order', () => {
    const stages = ['Supplier PDF arrives', 'OCR reads it', 'n8n checks it', 'Order is placed'];
    render(<PipelineDiagram stages={stages} label="Supply chain pipeline" />);
    const list = screen.getByRole('list', { name: 'Supply chain pipeline' });
    const items = Array.from(list.querySelectorAll('li:not([aria-hidden="true"])')).map((li) => li.textContent);
    expect(items).toEqual(stages.map((stage, i) => `0${i + 1}${stage}`));
  });
});

describe('LeadForm', () => {
  const connected = { endpoint: 'https://x.test/f', email: '' };

  it('shows the success text only after a sent request, and clears the field', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, status: 200 }));
    wrap(<LeadForm source="test" submitLabel="Send" successText="Thanks, we have it." env={connected} />);
    expect(screen.queryByText('Thanks, we have it.')).not.toBeInTheDocument();
    const input = screen.getByLabelText('Work email');
    expect(input).toHaveAttribute('type', 'email');
    expect(input).toBeRequired();
    await userEvent.type(input, 'a@b.co');
    await userEvent.click(screen.getByRole('button', { name: 'Send' }));
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('Thanks, we have it.'));
    expect(input).toHaveValue('');
  });

  it('keeps what was typed and shows no success text when the request fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
    wrap(<LeadForm source="test" submitLabel="Send" successText="Thanks, we have it." env={connected} />);
    const input = screen.getByLabelText('Work email');
    await userEvent.type(input, 'a@b.co');
    await userEvent.click(screen.getByRole('button', { name: 'Send' }));
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('did not go through'));
    expect(screen.getByRole('status')).not.toHaveTextContent('Thanks, we have it.');
    expect(input).toHaveValue('a@b.co');
  });

  it('says a draft may not have opened and shows the address as a mail link', async () => {
    wrap(<LeadForm source="test" submitLabel="Send" successText="Thanks, we have it." env={{ endpoint: '', email: 'hello@axiom.test' }} />);
    await userEvent.type(screen.getByLabelText('Work email'), 'a@b.co');
    await userEvent.click(screen.getByRole('button', { name: 'Send' }));
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('If nothing opened'));
    expect(screen.getByRole('status')).not.toHaveTextContent('Thanks, we have it.');
    expect(screen.getByRole('link', { name: 'hello@axiom.test' })).toHaveAttribute('href', 'mailto:hello@axiom.test');
  });

  it('is disabled from the start when nothing is connected', () => {
    wrap(<LeadForm source="test" submitLabel="Send" successText="Thanks, we have it." env={{ endpoint: '', email: '' }} />);
    expect(screen.getByLabelText('Work email')).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Send' })).toBeDisabled();
    expect(screen.getByRole('status')).toHaveTextContent('not switched on yet');
    expect(screen.getByRole('link', { name: /contact page/i })).toHaveAttribute('href', '/contact');
    expect(screen.queryByText('Thanks, we have it.')).not.toBeInTheDocument();
  });
});
