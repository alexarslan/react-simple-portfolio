import { render, screen } from '@testing-library/react';
import App from './App.jsx';

// The old CRA smoke test looked for a "learn react" link that this page never had.
test('renders the portfolio sections', () => {
  render(<App />);
  expect(
    screen.getByRole('heading', { name: /please check out some of my completed projects/i })
  ).toBeInTheDocument();
  expect(screen.getByText('JL Auto Inc.')).toBeInTheDocument();
});
