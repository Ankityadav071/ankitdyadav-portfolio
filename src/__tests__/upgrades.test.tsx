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
});
