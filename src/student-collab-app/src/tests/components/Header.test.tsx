import React from 'react';
import { render, screen } from '@testing-library/react';
import Header from '../../components/common/Header';

describe('Header Component', () => {
  test('renders the header with the correct title', () => {
    render(<Header />);
    const titleElement = screen.getByText(/Student Collaboration App/i);
    expect(titleElement).toBeInTheDocument();
  });

  test('renders navigation links', () => {
    render(<Header />);
    const homeLink = screen.getByText(/Home/i);
    const projectsLink = screen.getByText(/Projects/i);
    const reviewsLink = screen.getByText(/Reviews/i);
    expect(homeLink).toBeInTheDocument();
    expect(projectsLink).toBeInTheDocument();
    expect(reviewsLink).toBeInTheDocument();
  });
});