import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import AxiomRoiCalculator from './AxiomRoiCalculator';

describe('AxiomRoiCalculator', () => {
  it('shows the projected saving and clears the guarantee at the default inputs', () => {
    render(<AxiomRoiCalculator />);

    const region = screen.getByText(/projected net saving, per month/i).parentElement!;
    expect(region).toHaveTextContent(/1.668.960/);
    expect(screen.getByText(/clear the one-third guarantee threshold/i)).toBeInTheDocument();
  });

  it('recalculates when the deflection rate changes and reports a shortfall', () => {
    render(<AxiomRoiCalculator />);

    fireEvent.change(screen.getByLabelText(/contacts resolved by agents/i), { target: { value: '0.3' } });

    expect(screen.getByText(/fall short of the one-third guarantee threshold/i)).toBeInTheDocument();
    expect(screen.getByText(/834.480/)).toBeInTheDocument();
  });

  it('labels every input so screen readers can name it', () => {
    render(<AxiomRoiCalculator />);
    for (const label of [/human seats in scope/i, /fully loaded cost per seat/i, /contacts resolved by agents/i, /exchange rate/i]) {
      expect(screen.getByLabelText(label)).toHaveAttribute('type', 'range');
    }
  });
});
