import { describe, expect, it, vi } from 'vitest';
import { openExternal } from './openExternal';

describe('openExternal', () => {
  it('opens a new tab and detaches it from this window', () => {
    const opened = { opener: 'this-window' } as unknown as Window;
    const open = vi.fn(() => opened);
    const assign = vi.fn();
    openExternal('https://client.example', { open, location: { assign } } as unknown as Window);

    expect(open).toHaveBeenCalledWith('https://client.example', '_blank');
    expect(opened.opener).toBeNull();
    expect(assign).not.toHaveBeenCalled();
  });

  it('navigates this tab when the popup is blocked', () => {
    const open = vi.fn(() => null);
    const assign = vi.fn();
    openExternal('https://client.example', { open, location: { assign } } as unknown as Window);

    expect(assign).toHaveBeenCalledWith('https://client.example');
  });

  it('falls back to this tab when opening a window throws', () => {
    const open = vi.fn(() => {
      throw new DOMException('blocked', 'SecurityError');
    });
    const assign = vi.fn();
    openExternal('https://client.example', { open, location: { assign } } as unknown as Window);

    expect(assign).toHaveBeenCalledWith('https://client.example');
  });
});
