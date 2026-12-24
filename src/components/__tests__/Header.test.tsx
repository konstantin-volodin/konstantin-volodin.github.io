import { render, screen, fireEvent } from '@testing-library/react';
import Header from '../Header';

test('renders navigation links', () => {
  render(<Header />);
  expect(screen.getByRole('button', { name: 'konstantin volodin' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Projects' })).toHaveAttribute('href', '#Projects');
  expect(screen.getByRole('link', { name: 'Skills' })).toHaveAttribute('href', '#Skills');
  expect(screen.getByRole('link', { name: 'GitHub' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'LinkedIn' })).toBeInTheDocument();
});

test('toggles and saves the color mode', () => {
  render(<Header />);
  fireEvent.click(screen.getByRole('button', { name: 'Switch to dark mode' }));
  expect(screen.getByRole('button', { name: 'Switch to light mode' })).toBeInTheDocument();
  expect(document.documentElement).toHaveClass('dark');
  expect(localStorage.getItem('kv.colorMode')).toBe('dark');
});

test('mobile menu opens, and closes when a link is followed', () => {
  render(<Header />);
  fireEvent.click(screen.getByRole('button', { name: 'Open navigation menu' }));
  const links = screen.getAllByRole('link', { name: 'Projects' });
  expect(links).toHaveLength(2);
  fireEvent.click(links[1]);
  expect(screen.getByRole('button', { name: 'Open navigation menu' })).toBeInTheDocument();
});
