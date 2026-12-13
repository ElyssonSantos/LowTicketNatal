import React, { useEffect, useState } from 'react';
import { CheckCircle2, WifiOff } from 'lucide-react';

export const OfflineBadge: React.FC = () => {
  const [offlineReady, setOfflineReady] = useState(false);
  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    if ('serviceWorker' in navigator) {
      const onMessage = (event: MessageEvent) => {
        if (event.data && event.data.type === 'OFFLINE_READY' && event.data.ready) {
          setOfflineReady(true);
        }
      };
      navigator.serviceWorker.addEventListener('message', onMessage);

      navigator.serviceWorker
        .register('/sw.js')
        .then((registration) => {
          if (registration.active) {
            registration.active.postMessage({ type: 'CHECK_OFFLINE_STATUS' });
          } else if (registration.installing) {
            registration.installing.addEventListener('statechange', (e) => {
              const sw = e.target as ServiceWorker;
              if (sw.state === 'activated') {
                sw.postMessage({ type: 'CHECK_OFFLINE_STATUS' });
              }
            });
          }
        })
        .catch(() => {
          setOfflineReady(false);
        });

      return () => {
        navigator.serviceWorker.removeEventListener('message', onMessage);
        window.removeEventListener('online', handleOnline);
        window.removeEventListener('offline', handleOffline);
      };
    }

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (!offlineReady && isOnline) {
    return null;
  }

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.35rem',
        padding: '0.28rem 0.7rem',
        borderRadius: '9999px',
        fontSize: '0.8rem',
        fontWeight: 800,
        backgroundColor: offlineReady ? '#E5F2E8' : '#FBEAE8',
        color: offlineReady ? '#133A20' : '#9B1B1E',
        border: `1.5px solid ${offlineReady ? '#1E5631' : '#9B1B1E'}`,
        whiteSpace: 'nowrap',
      }}
      role="status"
      aria-live="polite"
    >
      {offlineReady ? (
        <>
          <CheckCircle2 size={14} aria-hidden="true" />
          <span>Pronto para jogar offline</span>
        </>
      ) : (
        <>
          <WifiOff size={14} aria-hidden="true" />
          <span>Sem internet</span>
        </>
      )}
    </div>
  );
};
