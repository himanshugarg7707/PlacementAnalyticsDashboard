import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import Navbar from '../Navbar';

describe('Navbar', () => {
  it('renders navigation tabs and triggers theme toggle', async () => {
    const user = userEvent.setup();
    const onToggleTheme = vi.fn();
    const onTabSelect = vi.fn();

    render(
      <Navbar
        activeTab="recruiters"
        setActiveTab={vi.fn()}
        onTabSelect={onTabSelect}
        shortlistedCount={2}
        theme="dark"
        onToggleTheme={onToggleTheme}
        onLogin={vi.fn()}
        tabs={[
          { id: 'recruiters', label: 'Recruiters Directory' },
          { id: 'branches', label: 'Branch Analytics' },
        ]}
      />
    );

    expect(screen.getByText('2')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Toggle theme' }));
    expect(onToggleTheme).toHaveBeenCalledTimes(1);

    await user.click(screen.getByRole('tab', { name: 'Branch Analytics' }));
    expect(onTabSelect).toHaveBeenCalledWith('branches');
  });
});
