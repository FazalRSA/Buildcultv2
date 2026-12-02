import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { AppRoutes } from '../App';
import { PILLARS, pillarPath } from '../content/pillars';
import { SERVICE_PAGE_WORDS } from '../content/pages';

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  );

describe('/services', () => {
  it('has one h1 and a link to each of the six services', () => {
    renderAt('/services');
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    const main = within(screen.getByRole('main'));
    for (const pillar of PILLARS) {
      const link = main.getAllByRole('link').find((a) => a.getAttribute('href') === pillarPath(pillar.slug));
      expect(link, pillar.name).toBeDefined();
      expect(within(link!).getByRole('heading', { level: 2, name: pillar.name })).toBeInTheDocument();
    }
    expect(PILLARS).toHaveLength(6);
  });
});

describe.each(PILLARS.map((pillar) => [pillar.slug, pillar] as const))('/services/%s', (_slug, pillar) => {
  it('shows the whole page in order', () => {
    renderAt(pillarPath(pillar.slug));

    const h1s = screen.getAllByRole('heading', { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveTextContent(pillar.hero.headline);

    // The table is one real table: topics are row headers.
    const table = screen.getByRole('table', { name: SERVICE_PAGE_WORDS.contrastHeading });
    for (const row of pillar.contrast) {
      expect(within(table).getByRole('rowheader', { name: row.topic })).toBeInTheDocument();
      expect(within(table).getByText(row.oldWay)).toBeInTheDocument();
      expect(within(table).getByText(row.axiom)).toBeInTheDocument();
    }

    for (const item of pillar.deliverables) {
      expect(screen.getByRole('heading', { level: 3, name: item.title })).toBeInTheDocument();
    }
    for (const study of pillar.caseStudies) {
      expect(screen.getByRole('heading', { level: 3, name: study.title })).toBeInTheDocument();
    }

    const hasWorkedExample = pillar.caseStudies.some((study) => study.kind === 'worked-example');
    const note = screen.queryAllByText(SERVICE_PAGE_WORDS.workedExampleNote);
    expect(note.length > 0).toBe(hasWorkedExample);

    const main = within(screen.getByRole('main'));
    expect(main.getAllByRole('link').some((a) => a.getAttribute('href') === '/audit')).toBe(true);
    expect(main.getByRole('heading', { level: 2, name: SERVICE_PAGE_WORDS.otherServicesHeading })).toBeInTheDocument();
  });

  it('links to the five other services only', () => {
    renderAt(pillarPath(pillar.slug));
    const nav = within(screen.getByRole('navigation', { name: SERVICE_PAGE_WORDS.otherServicesHeading }));
    expect(nav.getAllByRole('link')).toHaveLength(5);
    expect(nav.queryByRole('link', { name: pillar.name })).toBeNull();
  });

  it('emits Service structured data', () => {
    const { container } = renderAt(pillarPath(pillar.slug));
    const blocks = [...container.querySelectorAll('script[type="application/ld+json"]')].map((el) =>
      JSON.parse(el.textContent ?? '{}'),
    );
    const service = blocks.find((block) => block['@type'] === 'Service');
    expect(service).toMatchObject({
      name: pillar.name,
      description: pillar.seo.description,
      provider: { '@type': 'Organization', name: 'Axiom Operations' },
    });
    expect(service.url).toMatch(new RegExp(`${pillarPath(pillar.slug)}$`));
  });
});

describe('an unknown service slug', () => {
  it('falls back to the homepage without crashing', () => {
    renderAt('/services/not-a-service');
    expect(screen.getAllByRole('heading', { level: 1 }).length).toBeGreaterThanOrEqual(1);
  });
});
