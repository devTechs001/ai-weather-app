import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Home from './Home';

describe('Home Page', () => {
  test('renders home page with title', () => {
    render(<Home />);
    expect(screen.getByText('AI Weather App')).toBeInTheDocument();
  });

  test('renders location search component', () => {
    render(<Home />);
    expect(screen.getByPlaceholderText('Search for a location...')).toBeInTheDocument();
  });
});