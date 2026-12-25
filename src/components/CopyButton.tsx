import { useEffect, useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CopyButtonProps {
  value: string;
  label: string;
  variant?: 'dark' | 'paper';
  className?: string;
}

export function CopyButton({
  value,
  label,
  variant = 'dark',
  className = '',
}: CopyButtonProps) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'fallback'>('idle');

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
    } catch {
      setStatus('fallback');
    }
  }

  const tone =
    variant === 'paper'
      ? 'text-[var(--ink)] border-b border-[var(--ink)]/35 hover:border-[var(--crimson)] hover:text-[var(--crimson)]'
      : 'text-[var(--paper)] border-b border-[var(--paper)]/35 hover:border-[var(--crimson)] hover:text-[#F48A81]';

  return (
    <div className={`inline-flex flex-wrap items-center gap-3 ${className}`}>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={label}
        className={`inline-flex cursor-pointer items-center gap-1.5 pb-0.5 text-xs font-medium transition-colors ${tone}`}
      >
        {status === 'copied' ? (
          <>
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Copied</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{label}</span>
          </>
        )}
      </button>
      {status === 'fallback' && (
        <span
          role="status"
          className={`text-xs ${
            variant === 'paper' ? 'text-[#8C1D15]' : 'text-[#F49A92]'
          }`}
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
