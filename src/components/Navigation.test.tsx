import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import Navigation from './Navigation';

const setup = (path = '/') =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Navigation />
      <main>
        <a href="/elsewhere">Page content</a>
      </main>
      <footer>Footer</footer>
    </MemoryRouter>,
  );

describe('Navigation', () => {
  it('has the home link, plain links and the two buttons with the right hrefs', () => {
    setup();
    expect(screen.getByRole('link', { name: /Axiom Operations/ })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: 'Methodology' })).toHaveAttribute('href', '/methodology');
    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('href', '/about');
    expect(screen.getByRole('link', { name: 'Client Login' })).toHaveAttribute('href', '/client-login');
    expect(screen.getByRole('link', { name: 'Book an Audit' })).toHaveAttribute('href', '/audit');
    expect(screen.getByRole('button', { name: 'Services' })).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByRole('button', { name: 'Resources' })).toHaveAttribute('aria-expanded', 'false');
  });

  it('marks the current page', () => {
    setup('/about');
    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'Methodology' })).not.toHaveAttribute('aria-current');
  });

  it('opens Services with six service links and All services, then closes on Escape and returns focus', async () => {
    setup();
    const button = screen.getByRole('button', { name: 'Services' });
    await userEvent.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'true');
    const panel = document.getElementById(button.getAttribute('aria-controls')!)!;
    const links = within(panel).getAllByRole('link');
    expect(links).toHaveLength(7);
    expect(links.filter((link) => link.getAttribute('href')!.startsWith('/services/'))).toHaveLength(6);
    expect(within(panel).getByRole('link', { name: /All services/ })).toHaveAttribute('href', '/services');
    await userEvent.keyboard('{Escape}');
    expect(button).toHaveAttribute('aria-expanded', 'false');
    expect(button).toHaveFocus();
  });

  it('keeps only one dropdown open and closes on an outside press', async () => {
    setup();
    const services = screen.getByRole('button', { name: 'Services' });
    const resources = screen.getByRole('button', { name: 'Resources' });
    await userEvent.click(services);
    await userEvent.click(resources);
    expect(services).toHaveAttribute('aria-expanded', 'false');
    expect(resources).toHaveAttribute('aria-expanded', 'true');
    const panel = document.getElementById(resources.getAttribute('aria-controls')!)!;
    expect(within(panel).getByRole('link', { name: /Blueprints/ })).toHaveAttribute('href', '/resources#blueprints');
    await userEvent.click(document.body);
    expect(resources).toHaveAttribute('aria-expanded', 'false');
  });

  it('only points aria-controls at a dropdown that is open', async () => {
    setup();
    const button = screen.getByRole('button', { name: 'Services' });
    expect(button).not.toHaveAttribute('aria-controls');
    await userEvent.click(button);
    expect(document.getElementById(button.getAttribute('aria-controls')!)).not.toBeNull();
    expect(screen.getByRole('button', { name: 'Menu', hidden: true })).not.toHaveAttribute('aria-controls');
  });

  it('opens the mobile menu as a panel outside the header, with every link and both buttons', async () => {
    setup();
    const menu = screen.getByRole('button', { name: 'Menu' });
    await userEvent.click(menu);
    const close = screen.getByRole('button', { name: 'Close menu' });
    expect(close).toHaveAttribute('aria-expanded', 'true');
    const panel = document.getElementById(close.getAttribute('aria-controls')!)!;
    // Inside a header with a backdrop filter a fixed panel collapses, so it must not be a child of one.
    expect(panel.closest('header')).toBeNull();
    const hrefs = within(panel)
      .getAllByRole('link')
      .map((link) => link.getAttribute('href'));
    for (const href of ['/services', '/services/revops-gtm-automation', '/resources#blueprints', '/methodology', '/about', '/client-login', '/audit']) {
      expect(hrefs).toContain(href);
    }
    expect(panel.className).toContain('overflow-y-auto');
    expect(document.body.style.overflow).toBe('hidden');
  });

  it('moves focus into the menu, makes the page inert, and undoes both on Escape', async () => {
    setup();
    await userEvent.click(screen.getByRole('button', { name: 'Menu' }));
    const close = screen.getByRole('button', { name: 'Close menu' });
    const panel = document.getElementById(close.getAttribute('aria-controls')!)!;
    expect(panel.contains(document.activeElement)).toBe(true);
    expect(document.activeElement?.tagName).toBe('A');
    expect(document.querySelector('main')).toHaveAttribute('inert');
    expect(document.querySelector('footer')).toHaveAttribute('inert');

    await userEvent.keyboard('{Escape}');
    expect(screen.getByRole('button', { name: 'Menu' })).toHaveFocus();
    expect(screen.getByRole('button', { name: 'Menu' })).not.toHaveAttribute('aria-controls');
    expect(document.body.style.overflow).not.toBe('hidden');
    expect(document.querySelector('main')).not.toHaveAttribute('inert');
    expect(document.querySelector('footer')).not.toHaveAttribute('inert');
  });

  it('closes the mobile menu when a link in it is clicked', async () => {
    setup();
    await userEvent.click(screen.getByRole('button', { name: 'Menu' }));
    const close = screen.getByRole('button', { name: 'Close menu' });
    const panel = document.getElementById(close.getAttribute('aria-controls')!)!;
    await userEvent.click(within(panel).getByRole('link', { name: 'About' }));
    expect(screen.getByRole('button', { name: 'Menu' })).toHaveAttribute('aria-expanded', 'false');
    expect(document.querySelector('main')).not.toHaveAttribute('inert');
  });
});
