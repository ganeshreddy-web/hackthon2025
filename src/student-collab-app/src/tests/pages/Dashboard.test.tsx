import React from 'react';
import { render, screen } from '@testing-library/react';
import Dashboard from '../../pages/Dashboard';

describe('Dashboard', () => {
  test('renders the dashboard heading', () => {
    render(<Dashboard />);
    const headingElement = screen.getByText(/dashboard/i);
    expect(headingElement).toBeInTheDocument();
  });

  test('renders project list', () => {
    render(<Dashboard />);
    const projectListElement = screen.getByRole('list', { name: /project list/i });
    expect(projectListElement).toBeInTheDocument();
  });

  test('renders review section', () => {
    render(<Dashboard />);
    const reviewSectionElement = screen.getByText(/reviews/i);
    expect(reviewSectionElement).toBeInTheDocument();
  });

  test('renders feedback section', () => {
    render(<Dashboard />);
    const feedbackSectionElement = screen.getByText(/feedback/i);
    expect(feedbackSectionElement).toBeInTheDocument();
  });
});