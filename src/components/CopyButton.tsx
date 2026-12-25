import { useEffect, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { useSfx } from '../utils/sfx';
import { useToast } from '../utils/toast';

interface CopyButtonProps {
  value: string;
  label: string;
  variant?: 'dark' | 'paper';
  className?: string;
}

export function CopyButton({
  value,
  label,
  variant = 'paper',
  className = '',
}: CopyButtonProps) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'fallback'>('idle');
  const { play } = useSfx();
  const { notify } = useToast();

  useEffect(() => {
    if (status === 'idle') return;
    const timer = window.setTimeout(() => setStatus('idle'), 3200);
    return () => window.clearTimeout(timer);
  }, [status]);

  async function handleCopy() {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard API unavailable');
      }
      await navigator.clipboard.writeText(value);
      setStatus('copied');
      play('copy');
      notify(`Copied "${value}"`, 'lime');
    } catch {
      setStatus('fallback');
    }
  }

  const idleTone =
    variant === 'dark'
      ? 'bg-[var(--chalk)] text-[var(--ink)] border-[var(--ink)] hover:bg-[var(--lime)]'
      : 'bg-[var(--sun)] text-[var(--ink)] border-[var(--ink)] hover:bg-[var(--lime)]';

  return (
    <div className={`inline-flex flex-wrap items-center gap-2 ${className}`}>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={label}
        className={`pop-btn inline-flex cursor-pointer items-center gap-2 rounded-full border-2 px-4 py-2 text-xs font-bold transition-colors ${
          status === 'copied'
            ? 'border-[var(--ink)] bg-[var(--mint)] text-[var(--ink)]'
            : idleTone
        }`}
      >
        {status === 'copied' ? (
          <>
            <Check className="h-3.5 w-3.5 stroke-[2.6]" aria-hidden="true" />
            <span>Copied!</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5 stroke-[2.4]" aria-hidden="true" />
            <span>{label}</span>
          </>
        )}
      </button>
      {status === 'fallback' && (
        <span
          role="status"
          className="rounded-md border-2 border-[var(--ink)] bg-[var(--chalk)] px-2 py-0.5 text-xs font-bold text-[var(--tomato)]"
        >
          Copy manually: {value}
        </span>
      )}
      {status === 'copied' && (
        <span role="status" className="sr-only">
          Copied {value} to clipboard
        </span>
      )}
    </div>
  );
}
