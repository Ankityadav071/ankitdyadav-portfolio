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

  const baseTone =
    variant === 'paper'
      ? 'border-[#191519]/30 bg-[#191519]/5 text-[#191519] hover:bg-[#191519] hover:text-[#F1EDE4]'
      : 'border-[var(--rule-strong)] bg-[var(--bay-elevated)] text-[var(--script-paper)] hover:border-[var(--tungsten)] hover:text-[var(--tungsten)]';

  return (
    <div className={`inline-flex flex-wrap items-center gap-2 ${className}`}>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={label}
        className={`inline-flex cursor-pointer items-center gap-2 border px-3 py-1.5 text-xs font-medium transition-colors ${baseTone}`}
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
          className={`font-script text-xs ${
            variant === 'paper' ? 'text-[#8C2020]' : 'text-[var(--tungsten)]'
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
