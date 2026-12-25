import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { App } from '../App';
import { EditBay } from '../components/EditBay';
import { ScreeningRoom } from '../components/ScreeningRoom';

describe('Interactive Neo-Pop upgrades', () => {
  it('toggles Projects between Grid and List view while preserving live counter', async () => {
    const user = userEvent.setup();
    render(<ScreeningRoom />);

    expect(screen.getByText('Showing 6 / 6')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /list view/i }));
    expect(screen.getByRole('button', { name: /list view/i })).toHaveAttribute(
      'aria-pressed',
      'true'
    );
    expect(screen.getByText('Raven App')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /^live$/i }));
    expect(screen.getByText('Showing 3 / 6')).toBeInTheDocument();
  });

  it('flips between projects inside ProductionSlateModal using Next and Previous buttons', async () => {
    const user = userEvent.setup();
    render(<ScreeningRoom />);

    await user.click(screen.getByRole('button', { name: /inspect raven app/i }));
    const dialog = await screen.findByRole('dialog');
    expect(within(dialog).getByRole('heading', { name: /raven app/i })).toBeInTheDocument();
    expect(within(dialog).getByText('1 / 6')).toBeInTheDocument();

    await user.click(within(dialog).getByRole('button', { name: /next project/i }));
    expect(within(dialog).getByRole('heading', { name: /reviewmyx/i })).toBeInTheDocument();
    expect(within(dialog).getByText('2 / 6')).toBeInTheDocument();

    await user.click(within(dialog).getByRole('button', { name: /previous project/i }));
    expect(within(dialog).getByRole('heading', { name: /raven app/i })).toBeInTheDocument();
  });

  it('updates live reaction stage when tapping Edit Bay beat pads and Random cut', async () => {
    const user = userEvent.setup();
    render(<EditBay />);

    expect(screen.getByTestId('edit-bay-stage')).toHaveTextContent('BOOM CUT');

    await user.click(screen.getByRole('button', { name: /punchline/i }));
    expect(await screen.findByText('WHIP PAN')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /random cut/i }));
    expect(screen.getByTestId('edit-bay-stage')).toBeInTheDocument();
  });

  it('escalates Vibe Check counter and toggles SFX & mobile nav menu cleanly', async () => {
    const user = userEvent.setup();
    render(<App />);

    const vibeBtn = screen.getByRole('button', { name: /vibe check/i });
    await user.click(vibeBtn);
    await user.click(vibeBtn);
    await user.click(vibeBtn);
    await user.click(vibeBtn);
    expect(screen.getByRole('button', { name: /vibe \+4 · certified/i })).toBeInTheDocument();

    const sfxBtn = screen.getByRole('button', { name: /enable sound effects/i });
    await user.click(sfxBtn);
    expect(screen.getByRole('button', { name: /mute sound effects/i })).toHaveAttribute(
      'aria-pressed',
      'true'
    );

    await user.click(screen.getByRole('button', { name: /open menu/i }));
    expect(screen.getByRole('link', { name: /say hi · email me/i })).toBeInTheDocument();
  });

  it('opens Ctrl+K Quick Jump palette, filters commands, and opens a project dossier directly', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /open quick jump palette/i }));
    const search = await screen.findByRole('textbox', { name: /search quick jump commands/i });

    await user.type(search, 'album vault');
    await user.keyboard('{Enter}');

    const dialog = await screen.findByRole('dialog');
    expect(within(dialog).getByRole('heading', { name: /album vault/i })).toBeInTheDocument();
  });

  it('toggles Edit Bay Auto-Jam and tempo button cleanly', async () => {
    const user = userEvent.setup();
    render(<EditBay />);

    const jamBtn = screen.getByRole('button', { name: /auto-jam/i });
    await user.click(jamBtn);
    expect(screen.getByRole('button', { name: /stop jam/i })).toHaveAttribute('aria-pressed', 'true');

    const tempoBtn = screen.getByRole('button', { name: /toggle jam tempo/i });
    expect(tempoBtn).toHaveTextContent(/chill 1×/i);
    await user.click(tempoBtn);
    expect(tempoBtn).toHaveTextContent(/hype 2×/i);

    await user.click(screen.getByRole('button', { name: /stop jam/i }));
  });

  it('omits the Hero IST clock and switches interactive genres and artist notes', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.queryByText(/Hapur ·/i)).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Thriller' }));
    expect(await screen.findByText(/Tight pacing, twists, and zero wasted scenes/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Anirudh' }));
    expect(await screen.findByText(/Big-screen adrenaline/i)).toBeInTheDocument();
  });
});
