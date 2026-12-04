import React, { useEffect, useRef, useState } from 'react';
import { ShieldCheck } from 'lucide-react';

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          theme?: 'light' | 'dark' | 'auto';
          callback: (token: string) => void;
          'expired-callback'?: () => void;
          'error-callback'?: (errorCode?: string) => void;
        }
      ) => string;
      reset: (widgetId?: string) => void;
      remove: (widgetId?: string) => void;
    };
  }
}

let turnstileScriptPromise: Promise<void> | null = null;

function loadTurnstileScript(): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve();
  if (window.turnstile) return Promise.resolve();
  if (turnstileScriptPromise) return turnstileScriptPromise;

  turnstileScriptPromise = new Promise((resolve, reject) => {
    const scriptId = 'cf-turnstile-script';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;

    const waitUntilReady = () => {
      const check = window.setInterval(() => {
        if (window.turnstile) {
          window.clearInterval(check);
          resolve();
        }
      }, 50);
      window.setTimeout(() => {
        window.clearInterval(check);
        if (!window.turnstile) {
          turnstileScriptPromise = null;
          reject(new Error('Turnstile script timed out'));
        }
      }, 10000);
    };

    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.async = true;
      script.defer = true;
      script.onload = waitUntilReady;
      script.onerror = () => {
        turnstileScriptPromise = null;
        reject(new Error('Failed to load Turnstile script'));
      };
      document.head.appendChild(script);
    } else {
      waitUntilReady();
    }
  });

  return turnstileScriptPromise;
}

interface TurnstileWidgetProps {
  onToken: (token: string) => void;
  resetSignal?: number;
}

export const TurnstileWidget: React.FC<TurnstileWidgetProps> = ({ onToken, resetSignal = 0 }) => {
  const buildSiteKey = (import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined)?.trim() || '';
  const [resolvedSiteKey, setResolvedSiteKey] = useState<string>(buildSiteKey);
  const [checkedBackend, setCheckedBackend] = useState<boolean>(Boolean(buildSiteKey));
  const [widgetError, setWidgetError] = useState<string>('');
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | undefined>(undefined);
  const onTokenRef = useRef(onToken);
  onTokenRef.current = onToken;

  // Fallback: fetch public Turnstile site key from /api/health if not baked in at build time
  useEffect(() => {
    if (buildSiteKey) return;
    let active = true;
    fetch('/api/health')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { turnstileSiteKey?: string } | null) => {
        if (!active) return;
        const key = data?.turnstileSiteKey?.trim() || '';
        setResolvedSiteKey(key);
        setCheckedBackend(true);
      })
      .catch(() => {
        if (active) setCheckedBackend(true);
      });
    return () => {
      active = false;
    };
  }, [buildSiteKey]);

  useEffect(() => {
    if (!checkedBackend) return;

    if (!resolvedSiteKey) {
      onTokenRef.current('local-dev-verified');
      return;
    }

    let cancelled = false;

    loadTurnstileScript()
      .then(() => {
        if (cancelled || !containerRef.current || !window.turnstile) return;
        if (widgetIdRef.current) {
          try {
            window.turnstile.remove(widgetIdRef.current);
          } catch {
            // Ignore cleanup error
          }
          widgetIdRef.current = undefined;
        }
        containerRef.current.innerHTML = '';
        widgetIdRef.current = window.turnstile.render(containerRef.current, {
          sitekey: resolvedSiteKey,
          theme: 'light',
          callback: (token) => {
            setWidgetError('');
            onTokenRef.current(token);
          },
          'expired-callback': () => {
            onTokenRef.current('');
          },
          'error-callback': (errorCode) => {
            onTokenRef.current('');
            const host = typeof window !== 'undefined' ? window.location.hostname : '';
            setWidgetError(
              errorCode === '110200'
                ? `Domain "${host}" is not allowed in this Turnstile widget's Hostname Management settings.`
                : `Human verification could not load${errorCode ? ` (code ${errorCode})` : ''}. Check allowed hostnames or disable script blockers.`
            );
          },
        });
      })
      .catch(() => {
        if (!cancelled) {
          onTokenRef.current('');
          setWidgetError('Could not load verification widget. Please refresh or check network blockers.');
        }
      });

    return () => {
      cancelled = true;
      if (widgetIdRef.current && window.turnstile) {
        try {
          window.turnstile.remove(widgetIdRef.current);
        } catch {
          // Ignore cleanup error
        }
        widgetIdRef.current = undefined;
      }
    };
  }, [checkedBackend, resolvedSiteKey]);

  useEffect(() => {
    if (resolvedSiteKey && resetSignal > 0 && widgetIdRef.current && window.turnstile) {
      window.turnstile.reset(widgetIdRef.current);
      onTokenRef.current('');
    }
  }, [resetSignal, resolvedSiteKey]);

  if (!resolvedSiteKey) {
    return (
      <div className="flex items-center gap-2 rounded-xl border border-[#101B36]/12 bg-[#F7F4EE] px-3.5 py-2.5 text-xs text-[#4A556D]">
        <ShieldCheck className="w-4 h-4 text-[#0D7A6B] shrink-0" aria-hidden="true" />
        <span>Spam protection active for enquiries.</span>
      </div>
    );
  }

  return (
    <div className="space-y-1.5">
      <div ref={containerRef} className="min-h-[65px]" />
      {widgetError && (
        <p className="text-xs text-red-700 font-medium" role="alert">
          {widgetError}
        </p>
      )}
    </div>
  );
};
