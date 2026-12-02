import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Home from './Home';

describe('Axiom homepage', () => {
  it('shows one h1, the savings section and the guarantee', () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>,
    );

    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.getByRole('heading', { level: 1, name: /companies that use AI will beat the ones that don’t/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /what it costs now, and what it costs with agents/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /save a third in 12 months, measured against your baseline/i })).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
  });

  it('names the proof, and offers the four services as links around the company', () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>,
    );
    expect(screen.getByRole('heading', { name: /we built the AI department at Hollywoodbets/i })).toBeInTheDocument();
    const diagram = screen.getByRole('navigation', { name: /what axiom builds around your company/i });
    expect(diagram).toHaveTextContent(/your company/i);
    for (const label of ['Automations and AI', 'Training', 'Talent sourcing', 'Internal and go-to-market systems']) {
      expect(within(diagram).getByRole('link', { name: label })).toBeInTheDocument();
    }
  });

  it('publishes the questions it shows as structured data, and nothing else', () => {
    const { container } = render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>,
    );
    const data = JSON.parse(container.querySelector('script[type="application/ld+json"]')?.textContent ?? '{}');
    expect(data['@type']).toBe('FAQPage');
    for (const entry of data.mainEntity) {
      expect(screen.getByText(entry.name)).toBeInTheDocument();
      expect(screen.getByText(entry.acceptedAnswer.text)).toBeInTheDocument();
    }
  });
});
