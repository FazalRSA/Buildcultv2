import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppRoutes, REDIRECTS } from './App';
import { HERO } from './content/home';
import { PILLARS, pillarPath } from './content/pillars';

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  );
}

describe('App routing', () => {
  it('renders the homepage at "/"', () => {
    renderAt('/');
    expect(screen.getByRole('heading', { level: 1, name: HERO.headline })).toBeInTheDocument();
  });

  it('falls back to the homepage for unknown addresses', () => {
    renderAt('/some/non-existent-route');
    expect(screen.getByRole('heading', { level: 1, name: HERO.headline })).toBeInTheDocument();
  });

  it('falls back to the homepage for a service that does not exist', () => {
    renderAt('/services/not-a-service');
    expect(screen.getByRole('heading', { level: 1, name: HERO.headline })).toBeInTheDocument();
  });

  it('sends every old address to a page that exists', () => {
    const known = new Set(['/deployments', ...PILLARS.map((pillar) => pillarPath(pillar.slug))]);
    for (const target of Object.values(REDIRECTS)) expect(known.has(target)).toBe(true);
  });

  it.each([
    ['/automations-and-ai', 'revops-gtm-automation'],
    ['/training', 'ai-tech-training'],
    ['/talent-sourcing', 'ai-recruiting-change-management'],
    ['/systems', 'ai-product-development'],
  ])('%s opens the service that replaced it', (from, slug) => {
    renderAt(from);
    const pillar = PILLARS.find((item) => item.slug === slug)!;
    expect(screen.getByRole('heading', { level: 1, name: pillar.hero.headline })).toBeInTheDocument();
  });
});
