import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { DEPLOYMENTS } from '../content/deployments';
import { CLOSING, FAQ, HERO, HIRING, LEAD_MAGNET, PROBLEMS } from '../content/home';
import { PHASES } from '../content/methodology';
import { PILLARS, pillarPath } from '../content/pillars';
import { FORM_WORDS } from '../content/site';
import HomePage from './HomePage';

const renderPage = () =>
  render(
    <MemoryRouter>
      <HomePage />
    </MemoryRouter>,
  );

/** True when `a` comes before `b` in the document. */
const before = (a: Element, b: Element) => Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);

const inOrder = (elements: Element[]) => elements.every((el, i) => i === 0 || before(elements[i - 1], el));

describe('HomePage', () => {
  it('has one h1, the hero headline, with the two calls to action', () => {
    renderPage();
    const h1 = screen.getAllByRole('heading', { level: 1 });
    expect(h1).toHaveLength(1);
    expect(h1[0]).toHaveTextContent(HERO.headline);
    expect(screen.getAllByRole('link', { name: HERO.primaryCta.label })[0]).toHaveAttribute('href', '/audit');
    expect(screen.getByRole('link', { name: HERO.secondaryCta.label })).toHaveAttribute('href', '/deployments');
    expect(screen.getByRole('link', { name: 'Skip to content' })).toHaveAttribute('href', '#main');
    expect(document.getElementById('main')).toBeInTheDocument();
  });

  it('lists the three problems in order, each linking to its service', () => {
    renderPage();
    const headings = PROBLEMS.items.map((item) => screen.getByRole('heading', { level: 3, name: item.name }));
    expect(inOrder(headings)).toBe(true);
    for (const item of PROBLEMS.items) {
      expect(screen.getByRole('link', { name: item.linkLabel })).toHaveAttribute('href', pillarPath(item.pillar));
    }
  });

  it('has six service tabs, the first selected, that change the panel by click and by key', async () => {
    renderPage();
    const tabs = screen.getAllByRole('tab');
    expect(tabs).toHaveLength(6);
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
    expect(tabs[0]).toHaveAttribute('tabindex', '0');
    expect(tabs[1]).toHaveAttribute('tabindex', '-1');
    const panel = screen.getByRole('tabpanel');
    expect(panel).toHaveTextContent(PILLARS[0].teaser);
    expect(within(panel).getByRole('link')).toHaveAttribute('href', pillarPath(PILLARS[0].slug));

    await userEvent.click(tabs[3]);
    expect(tabs[3]).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveTextContent(PILLARS[3].teaser);

    await userEvent.keyboard('{ArrowRight}');
    expect(tabs[4]).toHaveAttribute('aria-selected', 'true');
    expect(tabs[4]).toHaveFocus();
    expect(screen.getByRole('tabpanel')).toHaveTextContent(PILLARS[4].teaser);

    await userEvent.keyboard('{Home}');
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
    await userEvent.keyboard('{End}');
    expect(tabs[5]).toHaveAttribute('aria-selected', 'true');
  });

  it('draws the company diagram with six links to the six services', () => {
    renderPage();
    const nav = screen.getByRole('navigation', { name: 'What Axiom builds around your company' });
    expect(nav).toHaveTextContent('Your company');
    const links = within(nav).getAllByRole('link');
    expect(links).toHaveLength(6);
    links.forEach((link, i) => {
      expect(link).toHaveAttribute('href', pillarPath(PILLARS[i].slug));
      expect(link).toHaveTextContent(PILLARS[i].short);
    });
  });

  it('shows the three deployments and the four phases in order', () => {
    renderPage();
    for (const item of DEPLOYMENTS) {
      expect(screen.getByRole('heading', { level: 3, name: item.title })).toBeInTheDocument();
      expect(screen.getByText(item.before)).toBeInTheDocument();
    }
    expect(PHASES).toHaveLength(4);
    expect(inOrder(PHASES.map((phase) => screen.getByText(phase.weeks)))).toBe(true);
  });

  it('lists the hiring steps in order', () => {
    renderPage();
    const steps = HIRING.steps.map((step) => screen.getByRole('heading', { level: 3, name: step.name }));
    expect(inOrder(steps)).toBe(true);
    expect(screen.getByRole('link', { name: HIRING.linkLabel })).toHaveAttribute(
      'href',
      pillarPath('ai-recruiting-change-management'),
    );
  });

  it('shows the lead form as not connected, with no success text', () => {
    renderPage();
    expect(screen.getByRole('heading', { name: LEAD_MAGNET.headline })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: LEAD_MAGNET.submitLabel })).toBeDisabled();
    expect(screen.getByText(FORM_WORDS.notConnected)).toBeInTheDocument();
    expect(screen.queryByText(LEAD_MAGNET.successText)).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: LEAD_MAGNET.moreLabel })).toHaveAttribute('href', '/resources#blueprints');
  });

  it('closes with the stack audit call to action', () => {
    renderPage();
    expect(screen.getByRole('heading', { level: 2, name: CLOSING.headline })).toBeInTheDocument();
  });

  it('publishes FAQ structured data that matches the questions on the page', () => {
    const { container } = renderPage();
    const script = container.querySelector('script[type="application/ld+json"]');
    expect(script).not.toBeNull();
    const data = JSON.parse(script?.textContent ?? '');
    expect(data['@type']).toBe('FAQPage');
    expect(data.mainEntity).toHaveLength(FAQ.length);
    for (const entry of data.mainEntity) {
      expect(entry['@type']).toBe('Question');
      expect(screen.getByText(entry.name)).toBeInTheDocument();
      expect(screen.getByText(entry.acceptedAnswer.text)).toBeInTheDocument();
    }
  });
});
