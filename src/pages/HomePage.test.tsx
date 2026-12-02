import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { DEPLOYMENTS } from '../content/deployments';
import { CLOSING, EVERYWHERE, FAQ, HERO, HIRING, HOME_SECTIONS, INDUSTRIES, LEAD_MAGNET, MISTAKES, PROBLEMS, PROOF, STEPS } from '../content/home';
import { PILLARS, pillarPath } from '../content/pillars';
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
    expect(screen.getAllByRole('link', { name: HERO.primaryCta })[0]).toHaveAttribute('href', '/audit');
    expect(screen.getByRole('link', { name: HERO.secondaryCta })).toHaveAttribute('href', '#how');
    expect(screen.getByRole('link', { name: 'Skip to content' })).toHaveAttribute('href', '#main');
    expect(document.getElementById('main')).toBeInTheDocument();
  });

  it('shows the Hollywoodbets proof with the 100 stat', () => {
    renderPage();
    const heading = screen.getByRole('heading', { level: 2, name: PROOF.headline });
    expect(PROOF.headline).toMatch(/Hollywoodbets/);
    const section = within(heading.closest('section') as HTMLElement);
    expect(section.getByText('100')).toBeInTheDocument();
    expect(section.getByText(PROOF.stats[0].label)).toBeInTheDocument();
  });

  it('lists the six steps in order under "How we work"', () => {
    const { container } = renderPage();
    expect(screen.getByRole('heading', { level: 2, name: HOME_SECTIONS.how.headline })).toBeInTheDocument();
    expect(container.querySelector('#how')).toBeInTheDocument();
    expect(STEPS).toHaveLength(6);
    const headings = STEPS.map((step) => screen.getByRole('heading', { level: 3, name: step.name }));
    expect(inOrder(headings)).toBe(true);
  });

  it('shows six service links with the right addresses', () => {
    renderPage();
    const heading = screen.getByRole('heading', { level: 2, name: HOME_SECTIONS.services.headline });
    expect(heading).toHaveTextContent('Six things, built around your company.');
    const section = heading.closest('section') as HTMLElement;
    const links = within(section).getAllByRole('link');
    expect(links).toHaveLength(6);
    links.forEach((link, i) => {
      expect(link).toHaveAttribute('href', pillarPath(PILLARS[i].slug));
      expect(link).toHaveTextContent(PILLARS[i].name);
      expect(link).toHaveTextContent(PILLARS[i].teaser);
    });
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

  it('lists every industry once, the named ones first and then the suggested ones', () => {
    renderPage();
    const heading = screen.getByRole('heading', { level: 2, name: INDUSTRIES.headline });
    const items = within(heading.closest('section') as HTMLElement).getAllByRole('listitem');
    expect(items.map((item) => item.textContent)).toEqual([...INDUSTRIES.named, ...INDUSTRIES.suggested]);
  });

  it('shows the two mistakes', () => {
    renderPage();
    expect(screen.getByRole('heading', { level: 2, name: MISTAKES.headline })).toBeInTheDocument();
    expect(MISTAKES.items).toHaveLength(2);
    for (const item of MISTAKES.items) {
      expect(screen.getByRole('heading', { level: 3, name: item.name })).toBeInTheDocument();
      expect(screen.getByText(item.text)).toBeInTheDocument();
    }
  });

  it('lists the hiring steps in order, with the link to the recruiting service', () => {
    renderPage();
    const steps = HIRING.steps.map((step) => screen.getByRole('heading', { level: 3, name: step.name }));
    expect(inOrder(steps)).toBe(true);
    expect(screen.getByRole('link', { name: HIRING.linkLabel })).toHaveAttribute(
      'href',
      pillarPath('ai-recruiting-change-management'),
    );
  });

  it('says AI is woven through every touch point', () => {
    renderPage();
    expect(screen.getByRole('heading', { level: 2, name: /woven through every touch point/i })).toHaveTextContent(
      EVERYWHERE.headline,
    );
  });

  it('shows the savings and the guarantee', () => {
    const { container } = renderPage();
    expect(container.querySelector('#savings')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: HOME_SECTIONS.savings.headline })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: HOME_SECTIONS.guarantee.headline })).toBeInTheDocument();
    expect(screen.getAllByRole('slider')).toHaveLength(7);
  });

  it('closes with the workflow audit call to action', () => {
    renderPage();
    expect(screen.getByRole('heading', { level: 2, name: CLOSING.headline })).toBeInTheDocument();
    const links = screen.getAllByRole('link', { name: CLOSING.cta });
    expect(links.at(-1)).toHaveAttribute('href', '/audit');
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

  it('carries the three problems, the deployments and the blueprint request from the specification', () => {
    renderPage();
    for (const item of PROBLEMS.items) expect(screen.getByRole('heading', { level: 3, name: item.name })).toBeInTheDocument();
    for (const item of DEPLOYMENTS) expect(screen.getAllByText(item.title).length).toBeGreaterThan(0);
    expect(screen.getByRole('heading', { name: LEAD_MAGNET.headline })).toBeInTheDocument();
    // No delivery is configured in tests, so the form must say so and never claim success.
    expect(screen.queryByText(LEAD_MAGNET.successText)).not.toBeInTheDocument();
  });
});
