'use client';

import {createContext, useCallback, useContext, useState} from 'react';
import {CloseIcon} from './icons';

type ToastMsg = {id: number; text: string; actionLabel?: string};
type ToastCtx = {show: (text: string, actionLabel?: string) => void};

const Ctx = createContext<ToastCtx | null>(null);

export function useToast(): ToastCtx {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useToast must be used within <ToastProvider>');
  return ctx;
}

export function ToastProvider({children}: {children: React.ReactNode}) {
  const [toasts, setToasts] = useState<ToastMsg[]>([]);

  const show = useCallback((text: string, actionLabel?: string) => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, {id, text, actionLabel}]);
    window.setTimeout(() => {
      setToasts((t) => t.filter((m) => m.id !== id));
    }, 3200);
  }, []);

  const dismiss = (id: number) =>
    setToasts((t) => t.filter((m) => m.id !== id));

  return (
    <Ctx.Provider value={{show}}>
      {children}
      <div className="byo-toast-wrap" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className="byo-toast">
            <span>{t.text}</span>
            {t.actionLabel ? (
              <span className="byo-toast-action">{t.actionLabel}</span>
            ) : null}
            <button
              type="button"
              className="byo-toast-x"
              aria-label="Dismiss"
              onClick={() => dismiss(t.id)}>
              <CloseIcon size={16} />
            </button>
          </div>
        ))}
      </div>
    </Ctx.Provider>
  );
}
