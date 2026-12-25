import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { CinephileDesk } from '../components/CinephileDesk';
import { EditBay } from '../components/EditBay';
import { EndCreditsCV } from '../components/EndCreditsCV';
import { WritersRoom } from '../components/WritersRoom';

describe('WritersRoom', () => {
  it('switches between Crystal Verse and Zombieverse brass-brad screenplay dossiers', async () => {
    const user = userEvent.setup();
    render(<WritersRoom />);

    expect(screen.getByText('INT. WRITERS’ ROOM — LATE NIGHT')).toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: /zombieverse/i }));
    expect(await screen.findByText('EXT. OPEN DRAFT — DUSK')).toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: /crystal verse/i }));
    expect(await screen.findByText('INT. WRITERS’ ROOM — LATE NIGHT')).toBeInTheDocument();
  });
});

describe('CinephileDesk', () => {
  it('links Letterboxd AnkitDyadav, exposes copyable Moctale ID, and shows genres and artists', () => {
    render(<CinephileDesk />);

    expect(screen.getByRole('link', { name: /open letterboxd/i })).toHaveAttribute(
      'href',
      'https://letterboxd.com/AnkitDyadav/'
    );
    expect(screen.getByText('ankitdyadav')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /copy moctale id/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /visit moctale/i })).toHaveAttribute(
      'href',
      'https://www.moctale.in/'
    );
    expect(screen.getByText('Horror')).toBeInTheDocument();
    expect(screen.getByText('Thriller')).toBeInTheDocument();
    expect(screen.getByText('Indie Wholesome Movies')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Sai Abhyankkar' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Anirudh' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'The Local Train' })).toBeInTheDocument();
  });
});

describe('EditBay', () => {
  it('links @ankitd.yadav Instagram page and toggles playhead pause/play', async () => {
    const user = userEvent.setup();
    render(<EditBay />);

    expect(screen.getByRole('link', { name: /@ankitd\.yadav/i })).toHaveAttribute(
      'href',
      'https://instagram.com/ankitd.yadav'
    );

    const toggle = screen.getByRole('button', { name: /pause timeline/i });
    await user.click(toggle);
    expect(screen.getByRole('button', { name: /play timeline/i })).toBeInTheDocument();
  });
});

describe('EndCreditsCV', () => {
  it('renders complete redacted education entries, email copy control, and print CV trigger', async () => {
    const user = userEvent.setup();
    const printSpy = vi.spyOn(window, 'print').mockImplementation(() => {});

    const { container } = render(<EndCreditsCV />);

    const schoolMatches = screen.getAllByText(/Tagore Shiksha Sadan Inter College, Hapur/i);
    // 2 entries in on-screen CV + 2 entries in dedicated single-page A4 print resume
    expect(schoolMatches).toHaveLength(4);
    expect(container.querySelector('.print-resume')).toHaveTextContent(/Selected Projects/i);
    expect(container.querySelector('.print-resume')).toHaveTextContent(/Crystal Verse/i);
    expect(container.querySelector('.print-resume')).toHaveTextContent(/Zombieverse/i);
    expect(screen.getAllByText(/JMS Institute of Technology/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/Government Polytechnic Ghaziabad/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByRole('button', { name: /copy email/i })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /print \/ save redacted cv/i }));
    expect(printSpy).toHaveBeenCalledTimes(1);

    printSpy.mockRestore();
  });
});
