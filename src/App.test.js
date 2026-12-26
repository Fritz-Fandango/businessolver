import React from 'react';
import { fireEvent, render } from '@testing-library/react';
import App from './App';

test('shows the empty state when there are no buttons', () => {
  const { getByText } = render(<App />);

  expect(getByText('Add a button')).toBeInTheDocument();
  expect(getByText('No buttons added')).toBeInTheDocument();
});

test('adds a button and counts its clicks', () => {
  const { getByText, queryByText } = render(<App />);

  fireEvent.click(getByText('Add a button'));
  expect(queryByText('No buttons added')).not.toBeInTheDocument();

  fireEvent.click(getByText('Button: 0 Clicks: 0'));
  expect(getByText('Button: 0 Clicks: 1')).toBeInTheDocument();
});

test('deletes only the selected button', () => {
  const { getByText, queryByText } = render(<App />);

  fireEvent.click(getByText('Add a button'));
  fireEvent.click(getByText('Add a button'));
  fireEvent.click(getByText('DELETE BUTTON 0'));

  expect(queryByText('Button: 0 Clicks: 0')).not.toBeInTheDocument();
  expect(getByText('Button: 1 Clicks: 0')).toBeInTheDocument();
});
