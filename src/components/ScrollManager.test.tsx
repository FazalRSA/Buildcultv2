import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Link, MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import ScrollManager from './ScrollManager';

beforeEach(() => {
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  Element.prototype.scrollIntoView = vi.fn();
});

afterEach(() => {
  vi.useRealTimers();
  document.body.innerHTML = '';
});

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <ScrollManager />
    </MemoryRouter>,
  );

describe('ScrollManager', () => {
  it('does not throw on a malformed hash', () => {
    expect(() => renderAt('/about#%E0%A4%A')).not.toThrow();
  });

  it('jumps to the top without smooth scrolling on a new page, but leaves back and forward alone', async () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <Link to="/about">go</Link>
        <ScrollManager />
      </MemoryRouter>,
    );
    // The first render is a POP (a reload or a history step): the browser's own position stands.
    expect(window.scrollTo).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole('link', { name: 'go' }));
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, left: 0, behavior: 'instant' });
  });

  it('scrolls to the element named by the hash', async () => {
    vi.useFakeTimers();
    const target = document.createElement('div');
    target.id = 'blueprints';
    document.body.appendChild(target);
    renderAt('/resources#blueprints');
    await vi.advanceTimersByTimeAsync(50);
    expect(target.scrollIntoView).toHaveBeenCalledTimes(1);
  });

  it('waits a few frames for a late element', async () => {
    vi.useFakeTimers();
    renderAt('/resources#late');
    await vi.advanceTimersByTimeAsync(50);
    const target = document.createElement('div');
    target.id = 'late';
    document.body.appendChild(target);
    await vi.advanceTimersByTimeAsync(100);
    expect(target.scrollIntoView).toHaveBeenCalledTimes(1);
  });

  it('stops looking after a while', async () => {
    vi.useFakeTimers();
    renderAt('/resources#never');
    await vi.advanceTimersByTimeAsync(1000);
    const target = document.createElement('div');
    target.id = 'never';
    document.body.appendChild(target);
    await vi.advanceTimersByTimeAsync(1000);
    expect(target.scrollIntoView).not.toHaveBeenCalled();
  });
});
