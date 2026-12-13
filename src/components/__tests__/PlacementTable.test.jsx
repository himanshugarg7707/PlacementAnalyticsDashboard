import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import PlacementTable from '../PlacementTable';

function TableHarness() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('All');
  return (
    <PlacementTable
      searchTerm={searchTerm}
      setSearchTerm={setSearchTerm}
      filterType={filterType}
      setFilterType={setFilterType}
      shortlisted={[]}
      onToggleShortlist={vi.fn()}
      showToast={vi.fn()}
      onSelectCompany={vi.fn()}
      onOpenQuestions={vi.fn()}
    />
  );
}

describe('PlacementTable', () => {
  it('filters companies by search query and shows empty state when no match exists', async () => {
    const user = userEvent.setup();
    render(<TableHarness />);

    const searchInput = screen.getByLabelText('Search recruiters');
    await user.type(searchInput, 'Google');
    expect(screen.getByText('Google')).toBeInTheDocument();

    await user.clear(searchInput);
    await user.type(searchInput, 'NonExistentCompanyXYZ123');
    expect(screen.getByText('No recruiters match the selected criteria.')).toBeInTheDocument();
  });
});
