import { createContext, useContext } from 'react';

export type ToastTone = 'lime' | 'sun' | 'coral' | 'mint';

export interface ToastItem {
  id: number;
  message: string;
  tone: ToastTone;
}

export interface ToastContextValue {
  notify: (message: string, tone?: ToastTone) => void;
}

export const ToastContext = createContext<ToastContextValue>({
  notify: () => {},
});

export function useToast(): ToastContextValue {
  return useContext(ToastContext);
}
