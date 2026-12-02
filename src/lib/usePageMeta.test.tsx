import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SITE_URL } from '../config';
import { usePageMeta } from './usePageMeta';

function Probe(props: { title?: string; description?: string; path?: string }) {
  usePageMeta(props);
  return null;
}

const count = (selector: string) => document.head.querySelectorAll(selector).length;

describe('usePageMeta', () => {
  it('sets the title, description, Open Graph text and canonical link', () => {
    render(<Probe title="Methodology" description="Four phases." path="/methodology" />);
    expect(document.title).toBe('Methodology | Axiom Operations');
    expect(document.head.querySelector('meta[name="description"]')).toHaveAttribute('content', 'Four phases.');
    expect(document.head.querySelector('meta[property="og:title"]')).toHaveAttribute('content', 'Methodology | Axiom Operations');
    expect(document.head.querySelector('meta[property="og:description"]')).toHaveAttribute('content', 'Four phases.');
    expect(document.head.querySelector('link[rel="canonical"]')).toHaveAttribute('href', `${SITE_URL}/methodology`);
  });

  it('uses the default title when none is given and never duplicates tags', () => {
    const { rerender } = render(<Probe title="One" path="/one" />);
    rerender(<Probe title="Two" path="/two" />);
    rerender(<Probe path="/" />);
    expect(document.title).toBe('Axiom Operations | Revenue operations and fractional AI engineering');
    for (const selector of ['meta[name="description"]', 'meta[property="og:title"]', 'meta[property="og:description"]', 'link[rel="canonical"]']) {
      expect(count(selector)).toBe(1);
    }
  });
});
