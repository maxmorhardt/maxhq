import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { createTheme, ThemeProvider } from '@mui/material';
import { MemoryRouter } from 'react-router';
import Header from './Header';

const mockRemoveUser = vi.fn();
const mockSigninRedirect = vi.fn();

vi.mock('react-oidc-context', () => ({ useAuth: vi.fn() }));
const session = vi.hoisted(() => ({ notifySession: vi.fn().mockResolvedValue(undefined) }));
vi.mock('../../auth/session', () => session);

import { useAuth } from 'react-oidc-context';

const theme = createTheme();

// jsdom lays out at 1024px, under the lg breakpoint, so the desktop nav is display none
const desktop = { hidden: true };

function renderHeader() {
  return render(
    <ThemeProvider theme={theme}>
      <MemoryRouter>
        <Header />
      </MemoryRouter>
    </ThemeProvider>
  );
}

describe('Header', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(useAuth).mockReturnValue({
      isAuthenticated: false,
      isLoading: false,
      activeNavigator: undefined,
      removeUser: mockRemoveUser,
      signinRedirect: mockSigninRedirect,
      user: null,
      settings: { client_id: 'squares', redirect_uri: 'r', scope: 'openid' },
    } as unknown as ReturnType<typeof useAuth>);
  });

  it('renders the brand name', () => {
    renderHeader();
    const brands = screen.getAllByText('Squares');
    expect(brands.length).toBeGreaterThan(0);
  });

  it('renders the Sign In button when unauthenticated', () => {
    renderHeader();
    expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument();
  });

  it('shows provider options when Sign In is clicked', () => {
    renderHeader();
    fireEvent.click(screen.getByRole('button', { name: /sign in/i }));
    expect(screen.getByRole('menuitem', { name: /google/i })).toBeInTheDocument();
    expect(screen.getByRole('menuitem', { name: /github/i })).toBeInTheDocument();
  });

  it('shows Home and Contests to signed-out visitors too', () => {
    renderHeader();
    expect(screen.getByRole('link', { name: /^home$/i, ...desktop })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: /^contests$/i, ...desktop })).toHaveAttribute(
      'href',
      '/contests'
    );
  });

  it('asks a signed-out visitor to sign in from the create button', () => {
    renderHeader();
    fireEvent.click(screen.getByRole('button', { name: /new contest/i, ...desktop }));
    expect(screen.getByRole('button', { name: /sign in with google/i })).toBeInTheDocument();
  });

  it('shows Contests desktop link when authenticated', () => {
    vi.mocked(useAuth).mockReturnValue({
      isAuthenticated: true,
      isLoading: false,
      activeNavigator: undefined,
      settings: { client_id: 'squares', redirect_uri: 'r', scope: 'openid' },
    } as unknown as ReturnType<typeof useAuth>);

    renderHeader();
    expect(screen.getByRole('link', { name: /^contests$/i, ...desktop })).toBeInTheDocument();
  });

  it('links home from the brand name', () => {
    renderHeader();
    // there are multiple "Squares" text elements; check the first desktop one
    expect(screen.getAllByText('Squares')[0].closest('a')).toHaveAttribute('href', '/');
  });

  it('links to /learn-more from the desktop How to Play button', () => {
    renderHeader();
    expect(screen.getByRole('link', { name: /how to play/i, ...desktop })).toHaveAttribute(
      'href',
      '/learn-more'
    );
  });

  it('links to the printable board from the nav', () => {
    renderHeader();
    expect(screen.getByRole('link', { name: /printable/i, ...desktop })).toHaveAttribute(
      'href',
      '/printable-football-squares'
    );
  });

  it('links to /contact from the desktop Contact button', () => {
    renderHeader();
    expect(screen.getByRole('link', { name: /contact/i, ...desktop })).toHaveAttribute(
      'href',
      '/contact'
    );
  });

  it('links to /contests from the desktop Contests button (authenticated)', () => {
    vi.mocked(useAuth).mockReturnValue({
      isAuthenticated: true,
      isLoading: false,
      activeNavigator: undefined,
      settings: { client_id: 'squares', redirect_uri: 'r', scope: 'openid' },
    } as unknown as ReturnType<typeof useAuth>);

    renderHeader();
    expect(screen.getByRole('link', { name: /^contests$/i, ...desktop })).toHaveAttribute(
      'href',
      '/contests'
    );
  });

  it('disables the sign-in button while auth is loading', () => {
    vi.mocked(useAuth).mockReturnValue({
      isAuthenticated: false,
      isLoading: true,
      activeNavigator: undefined,
      removeUser: mockRemoveUser,
      signinRedirect: mockSigninRedirect,
      user: null,
      settings: { client_id: 'squares', redirect_uri: 'r', scope: 'openid' },
    } as unknown as ReturnType<typeof useAuth>);

    renderHeader();
    expect(screen.getByRole('button', { name: /sign in/i })).toBeDisabled();
  });

  it('opens the user menu when the avatar button is clicked', () => {
    vi.mocked(useAuth).mockReturnValue({
      isAuthenticated: true,
      isLoading: false,
      activeNavigator: undefined,
      removeUser: mockRemoveUser,
      signinRedirect: mockSigninRedirect,
      user: { profile: { name: 'Alice' } },
      settings: { client_id: 'squares', redirect_uri: 'r', scope: 'openid' },
    } as unknown as ReturnType<typeof useAuth>);
    renderHeader();
    fireEvent.click(screen.getByRole('button', { name: /account/i }));
    expect(screen.getByRole('menuitem', { name: /logout/i })).toBeInTheDocument();
  });

  it('calls auth.removeUser when Logout is clicked', async () => {
    vi.mocked(useAuth).mockReturnValue({
      isAuthenticated: true,
      isLoading: false,
      activeNavigator: undefined,
      removeUser: mockRemoveUser,
      signinRedirect: mockSigninRedirect,
      user: { profile: { name: 'Alice' }, id_token: 'tok' },
      settings: { client_id: 'squares', redirect_uri: 'r', scope: 'openid' },
    } as unknown as ReturnType<typeof useAuth>);
    renderHeader();
    fireEvent.click(screen.getByRole('button', { name: /account/i }));
    fireEvent.click(screen.getByRole('menuitem', { name: /logout/i }));
    await waitFor(() => expect(mockRemoveUser).toHaveBeenCalled());
    expect(session.notifySession).toHaveBeenCalledWith('sign-out', 'tok');
  });

  it('opens the hamburger menu and links out from a menu item', () => {
    renderHeader();
    fireEvent.click(screen.getByRole('button', { name: /menu/i }));
    expect(screen.getByRole('menuitem', { name: 'How to Play' })).toHaveAttribute(
      'href',
      '/learn-more'
    );
  });

  it('asks a signed-out visitor to sign in from the menu, like the desktop button', () => {
    renderHeader();
    fireEvent.click(screen.getByRole('button', { name: /menu/i }));
    fireEvent.click(screen.getByRole('menuitem', { name: 'New Contest' }));
    expect(screen.getByRole('button', { name: /sign in with google/i })).toBeInTheDocument();
  });
});
