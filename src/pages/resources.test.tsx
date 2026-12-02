import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { AppRoutes } from '../App';
import { DEPLOYMENTS, DEPLOYMENTS_PAGE, HOLLYWOODBETS } from '../content/deployments';
import { LEAD_MAGNETS, LIBRARY, RESOURCE_INDUSTRIES, RESOURCE_TECH, RESOURCES_PAGE } from '../content/resources';
import { FORM_WORDS } from '../content/site';

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  );

const grid = () => screen.getByRole('main').querySelector('ul.grid') as HTMLElement;
const cardTitles = () => within(grid()).getAllByRole('heading', { level: 3 }).map((h) => h.textContent);
const count = () => screen.getByTestId('library-count').textContent;
const group = (name: string) => within(screen.getByRole('group', { name }));

describe('/resources', () => {
  it('has one h1', () => {
    renderAt('/resources');
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  });

  it('lists every library item by default', () => {
    renderAt('/resources');
    expect(cardTitles()).toHaveLength(LIBRARY.length);
    expect(count()).toBe(`${LIBRARY.length} ${RESOURCES_PAGE.countLabel.other}`);
  });

  it('filters by industry, narrows with technology, and clears', async () => {
    const user = userEvent.setup();
    renderAt('/resources');
    await user.click(group(RESOURCES_PAGE.industryLabel).getByRole('button', { name: 'Law Firms' }));
    const lawFirms = LIBRARY.filter((i) => i.industries.includes('Law Firms'));
    expect(cardTitles()).toEqual(lawFirms.map((i) => i.title));
    expect(count()).toBe(
      `${lawFirms.length} ${lawFirms.length === 1 ? RESOURCES_PAGE.countLabel.one : RESOURCES_PAGE.countLabel.other}`,
    );
    expect(group(RESOURCES_PAGE.industryLabel).getByRole('button', { name: 'Law Firms' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );

    await user.click(group(RESOURCES_PAGE.techLabel).getByRole('button', { name: 'n8n' }));
    expect(screen.getByText(RESOURCES_PAGE.emptyTitle)).toBeInTheDocument();
    expect(count()).toBe(`0 ${RESOURCES_PAGE.countLabel.other}`);

    await user.click(screen.getAllByRole('button', { name: RESOURCES_PAGE.clearLabel })[0]);
    expect(cardTitles()).toHaveLength(LIBRARY.length);
    expect(screen.queryByText(RESOURCES_PAGE.emptyTitle)).not.toBeInTheDocument();
  });

  it('combines the two filters with AND', async () => {
    // Chosen from the data, so the test holds whichever entries the library carries: an industry and
    // a technology where adding the technology leaves fewer entries than the industry alone.
    const pair = RESOURCE_INDUSTRIES.flatMap((industry) => RESOURCE_TECH.map((tech) => ({ industry, tech }))).find(
      ({ industry, tech }) => {
        const inIndustry = LIBRARY.filter((i) => i.industries.includes(industry));
        return inIndustry.filter((i) => i.tech.includes(tech)).length < inIndustry.length;
      },
    );
    expect(pair).toBeDefined();
    const { industry, tech } = pair!;
    const user = userEvent.setup();
    renderAt('/resources');
    await user.click(group(RESOURCES_PAGE.industryLabel).getByRole('button', { name: industry }));
    const alone = cardTitles().length;
    await user.click(group(RESOURCES_PAGE.techLabel).getByRole('button', { name: tech }));
    const both = LIBRARY.filter((i) => i.industries.includes(industry) && i.tech.includes(tech));
    if (both.length > 0) expect(cardTitles()).toEqual(both.map((i) => i.title));
    else expect(screen.getByText(RESOURCES_PAGE.emptyTitle)).toBeInTheDocument();
    expect(both.length).toBeLessThan(alone);
  });

  it('starts filtered from the query, and ignores unknown values', () => {
    const { unmount } = renderAt('/resources?industry=Logistics');
    const logistics = LIBRARY.filter((i) => i.industries.includes('Logistics'));
    expect(cardTitles()).toEqual(logistics.map((i) => i.title));
    unmount();
    renderAt('/resources?industry=Nope');
    expect(cardTitles()).toHaveLength(LIBRARY.length);
  });

  it('offers the three documents by email and never claims a request went anywhere', () => {
    renderAt('/resources');
    for (const magnet of LEAD_MAGNETS) {
      expect(screen.getByRole('heading', { level: 3, name: magnet.title })).toBeInTheDocument();
    }
    expect(screen.getAllByText(FORM_WORDS.notConnected)).toHaveLength(LEAD_MAGNETS.length);
    expect(screen.queryByText(RESOURCES_PAGE.blueprints.successText)).not.toBeInTheDocument();
  });
});

describe('/deployments', () => {
  it('has one h1, the three deployments and the Hollywoodbets stat', () => {
    renderAt('/deployments');
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    for (const d of DEPLOYMENTS) {
      expect(screen.getByRole('heading', { level: 2, name: d.title })).toBeInTheDocument();
    }
    expect(screen.getByRole('heading', { level: 2, name: HOLLYWOODBETS.title })).toBeInTheDocument();
    expect(screen.getByText(HOLLYWOODBETS.stat.value)).toBeInTheDocument();
    expect(screen.getByText(HOLLYWOODBETS.stat.label)).toBeInTheDocument();
  });

  it('is what /case-studies shows', () => {
    renderAt('/case-studies');
    expect(screen.getByRole('heading', { level: 1, name: DEPLOYMENTS_PAGE.title })).toBeInTheDocument();
  });
});
