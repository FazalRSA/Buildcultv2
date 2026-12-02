import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { INTAKE } from '../content/methodology';
import { getPillar } from '../content/pillars';
import { FORM_WORDS } from '../content/site';
import type { LeadEnv } from '../lib/submitLead';
import { IntakeForm } from './IntakeForm';

afterEach(() => vi.unstubAllGlobals());

const NONE: LeadEnv = { endpoint: '', email: '' };
const ENDPOINT: LeadEnv = { endpoint: 'https://example.test/x', email: '' };
const qualifying = INTAKE.stages.find((s) => s.qualifies)!;
const failing = INTAKE.stages.find((s) => !s.qualifies)!;
const bottleneck = INTAKE.bottlenecks[1];

const setup = (props: Parameters<typeof IntakeForm>[0]) => {
  const user = userEvent.setup();
  render(
    <MemoryRouter>
      <IntakeForm {...props} />
    </MemoryRouter>,
  );
  return user;
};

async function answer(user: ReturnType<typeof userEvent.setup>, stage = qualifying, sponsor = true) {
  await user.selectOptions(screen.getByLabelText(INTAKE.stageLabel), stage.id);
  await user.selectOptions(screen.getByLabelText(INTAKE.bottleneckLabel), bottleneck.id);
  if (sponsor) await user.click(screen.getByRole('checkbox', { name: INTAKE.sponsorLabel }));
  await user.click(screen.getByRole('button', { name: INTAKE.checkLabel }));
}

async function fillDetails(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText(FORM_WORDS.name), 'Thandi Nkosi');
  await user.type(screen.getByLabelText(FORM_WORDS.company), 'Example Retail');
  await user.type(screen.getByLabelText(FORM_WORDS.email), 'thandi@example.test');
}

describe('IntakeForm step 1', () => {
  it('refuses to continue without the sponsor box, sends nothing and focuses the checkbox', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    const user = setup({ env: ENDPOINT, bookingUrl: '' });
    await user.selectOptions(screen.getByLabelText(INTAKE.stageLabel), qualifying.id);
    await user.selectOptions(screen.getByLabelText(INTAKE.bottleneckLabel), bottleneck.id);
    await user.click(screen.getByRole('button', { name: INTAKE.checkLabel }));

    const box = screen.getByRole('checkbox', { name: INTAKE.sponsorLabel });
    expect(screen.getByRole('alert')).toHaveTextContent(INTAKE.sponsorError);
    expect(box).toHaveAttribute('aria-invalid', 'true');
    expect(box.getAttribute('aria-describedby')).toContain(screen.getByRole('alert').id);
    expect(box.getAttribute('aria-describedby')).toContain(INTAKE.sponsorHelp ? screen.getByText(INTAKE.sponsorHelp).id : '');
    expect(box).toHaveFocus();
    expect(screen.queryByText(INTAKE.fit.title)).toBeNull();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('also asks for the two selects', async () => {
    const user = setup({ env: ENDPOINT, bookingUrl: '' });
    await user.click(screen.getByRole('button', { name: INTAKE.checkLabel }));
    expect(screen.getAllByRole('alert')).toHaveLength(3);
    expect(screen.getByLabelText(INTAKE.stageLabel)).toHaveFocus();
  });
});

describe('IntakeForm outcomes', () => {
  it('tells a company that does not qualify so, points to /resources and collects nothing', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    const user = setup({ env: ENDPOINT, bookingUrl: '' });
    await answer(user, failing);

    const heading = screen.getByRole('heading', { name: INTAKE.notAFit.title });
    expect(heading).toHaveFocus();
    expect(screen.getByRole('link', { name: INTAKE.notAFit.linkLabel })).toHaveAttribute('href', '/resources');
    expect(screen.queryByLabelText(FORM_WORDS.email)).toBeNull();
    expect(screen.queryByLabelText(FORM_WORDS.name)).toBeNull();
    expect(fetchMock).not.toHaveBeenCalled();

    // Restart keeps the earlier answers.
    await user.click(screen.getByRole('button', { name: INTAKE.restartLabel }));
    expect(screen.getByLabelText(INTAKE.stageLabel)).toHaveValue(failing.id);
    expect(screen.getByRole('checkbox', { name: INTAKE.sponsorLabel })).toBeChecked();
  });

  it('shows the service that matches the chosen bottleneck', async () => {
    const user = setup({ env: ENDPOINT, bookingUrl: '' });
    await answer(user);
    const match = getPillar(bottleneck.pillar);
    expect(screen.getByRole('heading', { name: INTAKE.fit.title })).toHaveFocus();
    expect(screen.getByText(INTAKE.fit.matchLabel)).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: match.name })).toBeInTheDocument();
    expect(screen.getByText(match.teaser)).toBeInTheDocument();
    expect(screen.getAllByRole('link').some((a) => a.getAttribute('href') === `/services/${match.slug}`)).toBe(true);
    expect(screen.getByRole('button', { name: INTAKE.requestLabel })).toBeInTheDocument();
  });
});

describe('IntakeForm step 2', () => {
  it('posts the answers and reports a sent request', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal('fetch', fetchMock);
    const user = setup({ env: ENDPOINT, bookingUrl: '' });
    await answer(user);
    await fillDetails(user);
    await user.click(screen.getByRole('button', { name: INTAKE.requestLabel }));

    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent(INTAKE.requestSent));
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe('https://example.test/x');
    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body)).toEqual({
      source: 'stack-audit',
      email: 'thandi@example.test',
      name: 'Thandi Nkosi',
      company: 'Example Retail',
      fields: { stage: qualifying.label, bottleneck: bottleneck.label, sponsor: 'confirmed' },
    });
  });

  it('validates the details in code and sends nothing while they are wrong', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    const user = setup({ env: ENDPOINT, bookingUrl: '' });
    await answer(user);
    await user.type(screen.getByLabelText(FORM_WORDS.name), 'A');
    await user.type(screen.getByLabelText(FORM_WORDS.company), 'B');
    await user.type(screen.getByLabelText(FORM_WORDS.email), 'not-an-email');
    await user.click(screen.getByRole('button', { name: INTAKE.requestLabel }));
    expect(screen.getByLabelText(FORM_WORDS.email)).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByLabelText(FORM_WORDS.email)).toHaveFocus();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('says the request failed, keeps what was typed and never claims success', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
    const user = setup({ env: ENDPOINT, bookingUrl: '' });
    await answer(user);
    await fillDetails(user);
    await user.click(screen.getByRole('button', { name: INTAKE.requestLabel }));

    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent(FORM_WORDS.failed));
    expect(screen.queryByText(INTAKE.requestSent)).toBeNull();
    expect(screen.getByLabelText(FORM_WORDS.name)).toHaveValue('Thandi Nkosi');
    expect(screen.getByLabelText(FORM_WORDS.email)).toHaveValue('thandi@example.test');
    expect(screen.getByRole('button', { name: INTAKE.requestLabel })).toBeEnabled();
  });

  it('says it is not connected, before any typing, when nothing can deliver and there is no calendar', async () => {
    const user = setup({ env: NONE, bookingUrl: '' });
    await answer(user);
    expect(screen.getByText(new RegExp(FORM_WORDS.notConnected))).toBeInTheDocument();
    expect(screen.getByRole('link', { name: FORM_WORDS.contactLink })).toHaveAttribute('href', '/contact');
    expect(screen.queryByLabelText(FORM_WORDS.email)).toBeNull();
    expect(screen.queryByRole('button', { name: INTAKE.requestLabel })).toBeNull();
    // The matching service is still useful on its own.
    expect(screen.getByRole('heading', { level: 3, name: getPillar(bottleneck.pillar).name })).toBeInTheDocument();
  });

  it('offers the calendar when a booking link is set, and opens it after sending', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal('fetch', fetchMock);
    const open = vi.fn();
    vi.stubGlobal('open', open);
    const user = setup({ env: ENDPOINT, bookingUrl: 'https://cal.example.test/axiom' });
    await answer(user);
    expect(screen.queryByRole('button', { name: INTAKE.requestLabel })).toBeNull();
    await fillDetails(user);
    await user.click(screen.getByRole('button', { name: INTAKE.bookLabel }));

    await waitFor(() => expect(open).toHaveBeenCalledWith('https://cal.example.test/axiom', '_blank', 'noopener'));
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('link', { name: INTAKE.bookLabel })).toHaveAttribute('href', 'https://cal.example.test/axiom');
  });

  it('with a calendar and no delivery asks for no details and offers only the calendar link', async () => {
    const open = vi.fn();
    vi.stubGlobal('open', open);
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    const user = setup({ env: NONE, bookingUrl: 'https://cal.example.test/axiom' });
    await answer(user);
    expect(screen.queryByLabelText(FORM_WORDS.name)).toBeNull();
    expect(screen.queryByLabelText(FORM_WORDS.company)).toBeNull();
    expect(screen.queryByLabelText(FORM_WORDS.email)).toBeNull();
    expect(screen.queryByRole('button', { name: INTAKE.bookLabel })).toBeNull();
    expect(screen.getByRole('heading', { level: 3, name: getPillar(bottleneck.pillar).name })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: INTAKE.bookLabel })).toHaveAttribute('href', 'https://cal.example.test/axiom');
    expect(open).not.toHaveBeenCalled();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('keeps the calendar link visible after a failed send, says so, does not open a tab and keeps the typing', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
    const open = vi.fn();
    vi.stubGlobal('open', open);
    const user = setup({ env: ENDPOINT, bookingUrl: 'https://cal.example.test/axiom' });
    await answer(user);
    await fillDetails(user);
    await user.click(screen.getByRole('button', { name: INTAKE.bookLabel }));

    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent(FORM_WORDS.failed));
    expect(open).not.toHaveBeenCalled();
    expect(screen.getByRole('link', { name: INTAKE.bookLabel })).toHaveAttribute('href', 'https://cal.example.test/axiom');
    expect(screen.getByLabelText(FORM_WORDS.name)).toHaveValue('Thandi Nkosi');
    expect(screen.getByRole('button', { name: INTAKE.bookLabel })).toBeEnabled();
  });

  it('disables the button after a sent request so it cannot be sent twice', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal('fetch', fetchMock);
    vi.stubGlobal('open', vi.fn());
    const user = setup({ env: ENDPOINT, bookingUrl: 'https://cal.example.test/axiom' });
    await answer(user);
    await fillDetails(user);
    await user.click(screen.getByRole('button', { name: INTAKE.bookLabel }));
    await waitFor(() => expect(screen.getByRole('button', { name: INTAKE.bookLabel })).toBeDisabled());
    await user.click(screen.getByRole('button', { name: INTAKE.bookLabel }));
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('disables the button while sending', async () => {
    let finish: (value: { ok: boolean }) => void = () => {};
    vi.stubGlobal('fetch', vi.fn().mockReturnValue(new Promise((resolve) => (finish = resolve))));
    const user = setup({ env: ENDPOINT, bookingUrl: '' });
    await answer(user);
    await fillDetails(user);
    await user.click(screen.getByRole('button', { name: INTAKE.requestLabel }));
    expect(screen.getByRole('button', { name: INTAKE.requestLabel })).toBeDisabled();
    finish({ ok: true });
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent(INTAKE.requestSent));
  });

  it('opens the calendar for an email draft and shows the address as a mail link', async () => {
    const open = vi.fn();
    vi.stubGlobal('open', open);
    // submitLead assigns window.location.href for a draft; jsdom ignores navigation, which is fine here.
    const user = setup({ env: { endpoint: '', email: 'hello@axiom.test' }, bookingUrl: 'https://cal.example.test/axiom' });
    await answer(user);
    await fillDetails(user);
    await user.click(screen.getByRole('button', { name: INTAKE.bookLabel }));
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent(FORM_WORDS.draft));
    expect(open).toHaveBeenCalledWith('https://cal.example.test/axiom', '_blank', 'noopener');
    expect(screen.getByRole('link', { name: 'hello@axiom.test' })).toHaveAttribute('href', 'mailto:hello@axiom.test');
  });
});
