import { afterEach, describe, expect, it, vi } from 'vitest';
import { leadDelivery, submitLead } from './submitLead';

const payload = {
  source: 'audit',
  email: 'a@b.co',
  name: 'Sam',
  company: 'Acme & Sons',
  fields: { Bottleneck: 'Slow reports' },
};

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('leadDelivery', () => {
  it('prefers the endpoint, then email, then none', () => {
    expect(leadDelivery({ endpoint: 'https://x.test/f', email: 'a@b.co' })).toBe('endpoint');
    expect(leadDelivery({ endpoint: '', email: 'a@b.co' })).toBe('email');
    expect(leadDelivery({ endpoint: '', email: '' })).toBe('none');
  });
});

describe('submitLead', () => {
  it('posts JSON and reports sent on a 2xx', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 200 });
    vi.stubGlobal('fetch', fetchMock);
    const result = await submitLead(payload, { endpoint: 'https://x.test/f', email: '' });
    expect(result).toEqual({ status: 'sent' });
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe('https://x.test/f');
    expect(init.method).toBe('POST');
    expect(init.headers).toMatchObject({ 'Content-Type': 'application/json', Accept: 'application/json' });
    expect(JSON.parse(init.body)).toEqual(payload);
  });

  it('reports failed on a non-2xx response', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 500 }));
    expect(await submitLead(payload, { endpoint: 'https://x.test/f', email: '' })).toEqual({ status: 'failed' });
  });

  it('reports failed when the network throws', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('offline')));
    expect(await submitLead(payload, { endpoint: 'https://x.test/f', email: '' })).toEqual({ status: 'failed' });
  });

  it('gives up after 15 seconds and reports failed', async () => {
    vi.useFakeTimers();
    try {
      // A fetch that never answers, and rejects only when it is aborted.
      vi.stubGlobal(
        'fetch',
        vi.fn(
          (_url: string, init: RequestInit) =>
            new Promise((_resolve, reject) => {
              init.signal?.addEventListener('abort', () => reject(new DOMException('aborted', 'AbortError')));
            }),
        ),
      );
      const pending = submitLead(payload, { endpoint: 'https://x.test/f', email: '' });
      await vi.advanceTimersByTimeAsync(14_999);
      let settled = false;
      void pending.then(() => {
        settled = true;
      });
      await Promise.resolve();
      expect(settled).toBe(false);
      await vi.advanceTimersByTimeAsync(2);
      expect(await pending).toEqual({ status: 'failed' });
    } finally {
      vi.useRealTimers();
    }
  });

  it('opens a mailto draft listing every field when only an email is set', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    const hrefSet = vi.fn();
    const result = await submitLead(payload, { endpoint: '', email: 'hello@axiom.test' }, hrefSet);
    expect(result).toEqual({ status: 'draft' });
    expect(fetchMock).not.toHaveBeenCalled();
    const href = hrefSet.mock.calls[0][0] as string;
    expect(href.startsWith('mailto:hello@axiom.test?subject=')).toBe(true);
    const body = decodeURIComponent(href.split('&body=')[1]);
    for (const piece of ['audit', 'a@b.co', 'Sam', 'Acme & Sons', 'Bottleneck: Slow reports']) {
      expect(body).toContain(piece);
    }
  });

  it('reports not-connected when nothing is set', async () => {
    expect(await submitLead(payload, { endpoint: '', email: '' })).toEqual({ status: 'not-connected' });
  });
});
