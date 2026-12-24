import { render, screen } from '@testing-library/react';
import App from '../App';

afterEach(() => window.history.replaceState(null, '', '/'));

test('renders every portfolio section', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('I build reliable data products');
  expect(screen.getByRole('heading', { name: 'Projects' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Skills that drive outcomes' })).toBeInTheDocument();
});

test('serves the valentine page', async () => {
  window.history.replaceState(null, '', '/valentine');
  render(<App />);
  expect(await screen.findByText('Will you be my Valentine?')).toBeInTheDocument();
});
