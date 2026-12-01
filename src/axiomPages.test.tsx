import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppRoutes } from './App';
import { SCENARIOS, SERVICES } from './content/axiom';
import { calculateDeflectionSavings } from './lib/axiomRoi';

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  );
}

const ROUTES = ['/services', '/ai-audits', '/ai-implementation', '/ai-training', '/fractional-teams', '/calculators', '/case-studies', '/guarantee', '/pricing', '/about', '/contact'];

describe('Axiom pages', () => {
  it.each(ROUTES)('%s has exactly one level-1 heading and no homepage content', (path) => {
    const { container, unmount } = renderAt(path);
    expect(container.querySelectorAll('h1')).toHaveLength(1);
    expect(screen.queryByText(/what it costs now, and what it costs with agents/i)).toBeNull();
    unmount();
  });

  it('each service route shows its own service', () => {
    for (const service of SERVICES) {
      const { unmount } = renderAt(`/${service.slug}`);
      expect(screen.getByRole('heading', { level: 1, name: service.name })).toBeInTheDocument();
      unmount();
    }
  });

  it('the contact page shows no mailbox until one is configured', () => {
    renderAt('/contact');
    expect(screen.queryByRole('link', { name: /@/ })).toBeNull();
    expect(screen.getByText(/being set up/i)).toBeInTheDocument();
  });

  it('every scenario starts with inputs the savings model accepts', () => {
    for (const scenario of SCENARIOS) {
      expect(() => calculateDeflectionSavings(scenario.defaults)).not.toThrow();
    }
  });

  it('service slugs are unique', () => {
    expect(new Set(SERVICES.map((s) => s.slug)).size).toBe(SERVICES.length);
  });
});
