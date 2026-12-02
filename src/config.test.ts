import { describe, expect, it } from 'vitest';
import { httpsOnly } from './config';

describe('httpsOnly', () => {
  it('keeps https addresses', () => {
    expect(httpsOnly('https://cal.example.test/axiom')).toBe('https://cal.example.test/axiom');
    expect(httpsOnly('HTTPS://cal.example.test')).toBe('HTTPS://cal.example.test');
  });

  it('turns everything else into an empty string', () => {
    for (const value of ['', 'http://cal.example.test', 'javascript:alert(1)', 'data:text/html,x', '//cal.example.test', 'cal.example.test', ' https://x.test']) {
      expect(httpsOnly(value)).toBe('');
    }
  });
});
