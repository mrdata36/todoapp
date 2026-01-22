import '@testing-library/jest-dom/extend-expect';
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Header } from './Header';

describe('Header Component', () => {
  test('renders the title', () => {
    render(<Header theme="light" toggleTheme={() => {}} />);
    const titleElement = screen.getByText(/Todo App/i);
    expect(titleElement).toBeInTheDocument();
  });

  test('renders the Moon icon when the theme is light', () => {
    render(<Header theme="light" toggleTheme={() => {}} />);
    const moonIcon = screen.getByLabelText(/Toggle Theme/i);
    expect(moonIcon.querySelector('svg')).toBeInTheDocument();
  });

  test('renders the Sun icon when the theme is dark', () => {
    render(<Header theme="dark" toggleTheme={() => {}} />);
    const sunIcon = screen.getByLabelText(/Toggle Theme/i);
    expect(sunIcon.querySelector('svg')).toBeInTheDocument();
  });

  test('calls toggleTheme function when the button is clicked', () => {
    const toggleTheme = jest.fn();
    render(<Header theme="light" toggleTheme={toggleTheme} />);
    const button = screen.getByRole('button', { name: /Toggle Theme/i });
    fireEvent.click(button);
    expect(toggleTheme).toHaveBeenCalledTimes(1);
  });
});
