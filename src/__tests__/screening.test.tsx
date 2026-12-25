import { render, screen, waitForElementToBeRemoved, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { CopyButton } from '../components/CopyButton';
import { ScreeningRoom } from '../components/ScreeningRoom';

describe('CopyButton', () => {
  it('shows Copied confirmation on clipboard success', async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    render(<CopyButton value="ankitdyadav" label="Copy ID" />);
    await user.click(screen.getByRole('button', { name: /copy id/i }));

    expect(writeText).toHaveBeenCalledWith('ankitdyadav');
    expect(await screen.findByRole('status')).toHaveTextContent(/copied ankitdyadav/i);
  });

  it('shows manual fallback message when clipboard rejects', async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockRejectedValue(new Error('denied'));
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    render(<CopyButton value="ay4304550@gmail.com" label="Copy email" />);
    await user.click(screen.getByRole('button', { name: /copy email/i }));

    expect(await screen.findByText(/copy manually: ay4304550@gmail.com/i)).toBeInTheDocument();
  });
});

describe('ScreeningRoom & ProductionSlateModal', () => {
  it('renders all 6 projects by default and filters accurately', async () => {
    const user = userEvent.setup();
    render(<ScreeningRoom />);

    expect(screen.getByText('Raven App')).toBeInTheDocument();
    expect(screen.getByText('ReviewMyX')).toBeInTheDocument();
    expect(screen.getByText('ScriptShow')).toBeInTheDocument();
    expect(screen.getByText('Drishya')).toBeInTheDocument();
    expect(screen.getByText('Album Vault')).toBeInTheDocument();
    expect(screen.getByText('Cinema Ki Pathshala')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /^vault$/i }));
    expect(screen.getByText('Album Vault')).toBeInTheDocument();
    expect(screen.queryByText('Raven App')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /^archived$/i }));
    expect(screen.getByText('Cinema Ki Pathshala')).toBeInTheDocument();
    expect(screen.queryByText('Album Vault')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /^all$/i }));
    expect(screen.getByText('Raven App')).toBeInTheDocument();
  });

  it('renders private repos as non-clickable badges with zero github links inside modal', async () => {
    const user = userEvent.setup();
    render(<ScreeningRoom />);

    await user.click(screen.getByRole('button', { name: /inspect reviewmyx/i }));
    const dialog = await screen.findByRole('dialog');

    expect(within(dialog).getByText(/Ankityadav071\/ReviewMyX/)).toBeInTheDocument();
    expect(within(dialog).getByText(/Private Repo/i)).toBeInTheDocument();
    const links = within(dialog).queryAllByRole('link');
    expect(links.every((a) => !a.getAttribute('href')?.includes('github.com'))).toBe(true);

    await user.keyboard('{Escape}');
    await waitForElementToBeRemoved(() => screen.queryByRole('dialog'));
  });

  it('renders Raven App public repo as a clickable github link and closes on backdrop click', async () => {
    const user = userEvent.setup();
    render(<ScreeningRoom />);

    await user.click(screen.getByRole('button', { name: /inspect raven app/i }));
    const dialog = await screen.findByRole('dialog');

    const repoLink = within(dialog).getByRole('link', { name: /Ankityadav071\/Raven-App/i });
    expect(repoLink).toHaveAttribute('href', 'https://github.com/Ankityadav071/Raven-App');

    await user.click(screen.getByTestId('modal-backdrop'));
    await waitForElementToBeRemoved(() => screen.queryByRole('dialog'));
  });

  it('displays the retired/defunct warning disclaimer for Cinema Ki Pathshala', async () => {
    const user = userEvent.setup();
    render(<ScreeningRoom />);

    await user.click(screen.getByRole('button', { name: /inspect cinema ki pathshala/i }));
    const dialog = await screen.findByRole('dialog');

    expect(within(dialog).getByText(/defunct and no longer actively maintained/i)).toBeInTheDocument();
    expect(within(dialog).getByRole('link', { name: /open defunct archive/i })).toHaveAttribute(
      'href',
      'https://cinemakipathsala.indevs.in/'
    );
  });
});
