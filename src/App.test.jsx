import React from 'react';
import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import App from './App';

test('renders the two CSV pickers and the compare button', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /compare value of columns/i })).toBeTruthy();
  expect(screen.getAllByText('Choose .csv file')).toHaveLength(2);
  expect(screen.getByRole('button', { name: 'Compare columns' })).toBeTruthy();
});
