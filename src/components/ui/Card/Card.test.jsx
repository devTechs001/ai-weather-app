import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Card from './Card';

describe('Card Component', () => {
  test('renders children correctly', () => {
    render(<Card><div>Test Content</div></Card>);
    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });

  test('applies custom className', () => {
    render(<Card className="custom-class">Test</Card>);
    expect(screen.getByText('Test')).toHaveClass('card', 'custom-class');
  });
});