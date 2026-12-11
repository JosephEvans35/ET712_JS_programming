import React from 'react';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

beforeEach(() => {
  window.history.pushState({}, '', '/');
  HTMLElement.prototype.scrollIntoView = jest.fn();
});

afterEach(() => {
  cleanup();
  jest.useRealTimers();
});

test('renders the home catalog and navigates to About', () => {
  const { container } = render(<App />);

  expect(screen.getByRole('heading', { name: /find your next panel-by-panel adventure/i })).toBeInTheDocument();
  expect(screen.getByRole('article', { name: /the clockwork comet/i })).toBeInTheDocument();
  expect(container.querySelectorAll('.book-card')).toHaveLength(18);

  fireEvent.click(screen.getByRole('link', { name: 'About' }));
  expect(screen.getByRole('heading', { name: /about panels & pages/i })).toBeInTheDocument();
});

test('the Comics route displays at least nine comic products', () => {
  const { container } = render(<App />);

  fireEvent.click(screen.getByRole('link', { name: 'Comics' }));

  expect(screen.getByRole('heading', { name: /explore comics \(9\)/i })).toBeInTheDocument();
  expect(container.querySelectorAll('.book-card')).toHaveLength(9);
});

test('product cards open a detail modal', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('article', { name: /the clockwork comet/i }));

  expect(screen.getByRole('dialog')).toBeInTheDocument();
  expect(
    within(screen.getByRole('dialog')).getByRole('img', { name: 'The Clockwork Comet cover' })
  ).toBeInTheDocument();
  expect(screen.getByText(/a young astronomer follows a strange comet/i)).toBeInTheDocument();
});

test('searching an exact title highlights and scrolls to its card', () => {
  jest.useFakeTimers();
  render(<App />);

  fireEvent.change(screen.getByRole('searchbox', { name: /search by title/i }), {
    target: { value: 'The Clockwork Comet' }
  });
  fireEvent.click(screen.getByRole('button', { name: 'Search' }));

  const card = screen.getByRole('article', { name: /the clockwork comet/i });
  expect(card).toHaveClass('highlighted-card');
  expect(HTMLElement.prototype.scrollIntoView).toHaveBeenCalledWith({
    behavior: 'smooth',
    block: 'center'
  });
  act(() => {
    jest.advanceTimersByTime(3000);
  });
  expect(card).not.toHaveClass('highlighted-card');
});

test('cart calculates subtotal, 8.16% tax, and total from selected quantities', () => {
  render(<App />);

  fireEvent.change(screen.getByLabelText('Quantity for The Clockwork Comet'), {
    target: { value: '2' }
  });
  fireEvent.click(screen.getByRole('button', { name: 'Add The Clockwork Comet to cart' }));
  fireEvent.click(screen.getByRole('link', { name: /go to cart/i }));

  expect(screen.getByRole('heading', { name: 'Shopping Cart' })).toBeInTheDocument();
  expect(screen.getAllByText('$36.00')).toHaveLength(2);
  expect(screen.getByText('$2.94')).toBeInTheDocument();
  expect(screen.getByText('$38.94')).toBeInTheDocument();
});

test('unknown paths render a link back to Home', () => {
  window.history.pushState({}, '', '/unknown-page');
  render(<App />);

  expect(screen.getByRole('heading', { name: 'Page Not Found' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Return to Home' })).toHaveAttribute('href', '/');
});
