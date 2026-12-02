import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppRoutes } from '../App';
import { ABOUT } from '../content/about';
import { ENGAGEMENTS, GUARANTEE_TERMS, SCENARIOS } from '../content/axiom';
import { CLIENT_LOGIN_PAGE, CONTACT_PAGE } from '../content/pages';
import { FORM_WORDS } from '../content/site';
import { calculateDeflectionSavings } from '../lib/axiomRoi';

afterEach(cleanup);

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  );

describe('the smaller pages', () => {
  for (const path of ['/about', '/contact', '/client-login', '/calculators', '/guarantee', '/pricing']) {
    it(`${path} has exactly one h1`, () => {
      renderAt(path);
      expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    });
  }

  it('/about lists the ten industries as links to the resources filter', () => {
    renderAt('/about');
    expect(ABOUT.industries).toHaveLength(10);
    const main = screen.getByRole('main');
    for (const name of ABOUT.industries) {
      const link = within(main).getByRole('link', { name });
      expect(link).toHaveAttribute('href', `/resources?industry=${encodeURIComponent(name)}`);
    }
  });

  it('/contact shows no email link and says so, and the form never claims success', () => {
    renderAt('/contact');
    expect(document.querySelector('a[href^="mailto:"]')).toBeNull();
    expect(screen.getByText(CONTACT_PAGE.noEmail)).toBeInTheDocument();
    expect(screen.getAllByText(FORM_WORDS.notConnected).length).toBeGreaterThan(0);
    expect(screen.queryByText(CONTACT_PAGE.successText)).toBeNull();
  });

  it('/client-login says there is no portal and sets noindex until unmounted', () => {
    const { unmount } = renderAt('/client-login');
    expect(screen.getByText(CLIENT_LOGIN_PAGE.noPortal)).toBeInTheDocument();
    expect(document.head.querySelector('meta[name="robots"][content="noindex"]')).not.toBeNull();
    unmount();
    expect(document.head.querySelector('meta[name="robots"][content="noindex"]')).toBeNull();
  });

  it('/guarantee shows the draft-terms note', () => {
    renderAt('/guarantee');
    expect(screen.getByText(GUARANTEE_TERMS.draftNote)).toBeInTheDocument();
  });

  it('/pricing shows four engagements', () => {
    renderAt('/pricing');
    expect(ENGAGEMENTS).toHaveLength(4);
    const main = screen.getByRole('main');
    for (const e of ENGAGEMENTS) expect(within(main).getByRole('heading', { name: e.name })).toBeInTheDocument();
  });

  it('every scenario default is accepted by the savings model', () => {
    for (const s of SCENARIOS) expect(() => calculateDeflectionSavings(s.defaults)).not.toThrow();
  });

  it('/calculators renders four calculators', () => {
    renderAt('/calculators');
    for (const s of SCENARIOS) {
      expect(document.getElementById(s.id)).not.toBeNull();
      expect(screen.getByRole('heading', { level: 2, name: s.title })).toBeInTheDocument();
    }
    expect(screen.getAllByLabelText(/seats in scope/i)).toHaveLength(4);
  });
});
