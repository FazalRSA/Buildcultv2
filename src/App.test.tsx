import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppRoutes } from './App';

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  );
}

describe('App routing', () => {
  it('renders the Axiom homepage at "/"', () => {
    renderAt('/');
    expect(screen.getByRole('heading', { level: 1, name: /companies that use AI/i })).toBeInTheDocument();
  });

  it('falls back to the homepage for unknown routes', () => {
    renderAt('/some/non-existent-route');
    expect(screen.getByRole('heading', { level: 1, name: /companies that use AI/i })).toBeInTheDocument();
  });

  it.each(['/case-studies', '/guarantee', '/pricing', '/about'])('falls back to the homepage for the removed page %s', (path) => {
    renderAt(path);
    expect(screen.getByRole('heading', { level: 1, name: /companies that use AI/i })).toBeInTheDocument();
  });
});
