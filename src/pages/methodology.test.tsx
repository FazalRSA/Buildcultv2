import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { AppRoutes } from '../App';
import { INTAKE, PHASES } from '../content/methodology';

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  );

describe('/methodology', () => {
  it('has one h1 and shows the four phases in order', () => {
    renderAt('/methodology');
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    const headings = screen.getAllByRole('heading', { level: 3 });
    const names = PHASES.map((phase) => headings.findIndex((h) => h.textContent === phase.name));
    expect(names.every((i) => i >= 0)).toBe(true);
    expect([...names].sort((a, b) => a - b)).toEqual(names);

    // The week labels appear in timeline order (the first match of each is the progress rail or the phase).
    const weeks = PHASES.map((phase) => screen.getAllByText(phase.weeks)[0]);
    weeks.slice(1).forEach((el, i) => {
      expect(weeks[i].compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    });
    expect(PHASES.map((p) => p.weeks)).toHaveLength(4);
  });

  it('puts the intake form at #intake', () => {
    const { container } = renderAt('/methodology');
    const section = container.querySelector('#intake') as HTMLElement;
    expect(section).not.toBeNull();
    expect(within(section).getByLabelText(INTAKE.stageLabel)).toBeInTheDocument();
    expect(within(section).getByRole('button', { name: INTAKE.checkLabel })).toBeInTheDocument();
  });
});

describe('/audit', () => {
  it('has one h1 and the intake form', () => {
    renderAt('/audit');
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.getByLabelText(INTAKE.stageLabel)).toBeInTheDocument();
    expect(screen.getByLabelText(INTAKE.bottleneckLabel)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: INTAKE.checkLabel })).toBeInTheDocument();
  });

  it('links to the methodology', () => {
    renderAt('/audit');
    const main = within(screen.getByRole('main'));
    expect(main.getAllByRole('link').some((a) => a.getAttribute('href') === '/methodology')).toBe(true);
  });
});
