import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/usePWAInstall';

export const OfflineBanner: React.FC = () => {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-[calc(0.75rem+env(safe-area-inset-bottom))] left-3 right-3 sm:left-4 sm:right-auto z-40 sketch-card px-3.5 py-2 flex items-center justify-center sm:justify-start gap-2 text-xs sm:text-sm font-bold"
    >
      <WifiOff className="w-4 h-4 shrink-0 text-[var(--tb-danger)]" aria-hidden="true" />
      <span>Offline mode — cached tools still work</span>
    </div>
  );
};
