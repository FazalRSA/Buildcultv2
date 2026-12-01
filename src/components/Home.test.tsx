import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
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
    expect(screen.getByRole('heading', { level: 1, name: /autonomous operations/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /what it costs now, and what it costs with agents/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /save a third in 12 months, measured against your baseline/i })).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
  });
});
