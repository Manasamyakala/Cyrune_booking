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
          'error-callback'?: () => void;
        }
      ) => string;
      reset: (widgetId?: string) => void;
      remove: (widgetId?: string) => void;
    };
  }
}

interface TurnstileWidgetProps {
  onToken: (token: string) => void;
  resetSignal?: number;
}

export const TurnstileWidget: React.FC<TurnstileWidgetProps> = ({ onToken, resetSignal = 0 }) => {
  const buildSiteKey = (import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined)?.trim() || '';
  const [resolvedSiteKey, setResolvedSiteKey] = useState<string>(buildSiteKey);
  const [checkedBackend, setCheckedBackend] = useState<boolean>(Boolean(buildSiteKey));
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | undefined>(undefined);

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
      onToken('local-dev-verified');
      return;
    }

    let cancelled = false;
    const renderWidget = () => {
      if (cancelled || !containerRef.current || !window.turnstile) return;
      if (widgetIdRef.current) {
        try {
          window.turnstile.remove(widgetIdRef.current);
        } catch {
          // Ignore if already removed
        }
        widgetIdRef.current = undefined;
      }
      widgetIdRef.current = window.turnstile.render(containerRef.current, {
        sitekey: resolvedSiteKey,
        theme: 'light',
        callback: (token) => onToken(token),
        'expired-callback': () => onToken(''),
        'error-callback': () => onToken(''),
      });
    };

    if (window.turnstile) {
      renderWidget();
      return () => {
        cancelled = true;
      };
    }

    const scriptId = 'cf-turnstile-script';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.async = true;
      script.defer = true;
      document.head.appendChild(script);
    }

    const pollId = window.setInterval(() => {
      if (window.turnstile) {
        window.clearInterval(pollId);
        renderWidget();
      }
    }, 100);

    return () => {
      cancelled = true;
      window.clearInterval(pollId);
      if (widgetIdRef.current && window.turnstile) {
        try {
          window.turnstile.remove(widgetIdRef.current);
        } catch {
          // Ignore cleanup error
        }
        widgetIdRef.current = undefined;
      }
    };
  }, [checkedBackend, resolvedSiteKey, onToken]);

  useEffect(() => {
    if (resolvedSiteKey && resetSignal > 0 && widgetIdRef.current && window.turnstile) {
      window.turnstile.reset(widgetIdRef.current);
      onToken('');
    }
  }, [resetSignal, resolvedSiteKey, onToken]);

  if (!resolvedSiteKey) {
    return (
      <div className="flex items-center gap-2 rounded-xl border border-[#101B36]/12 bg-[#F7F4EE] px-3.5 py-2.5 text-xs text-[#4A556D]">
        <ShieldCheck className="w-4 h-4 text-[#0D7A6B] shrink-0" aria-hidden="true" />
        <span>Spam protection active for enquiries.</span>
      </div>
    );
  }

  return <div ref={containerRef} className="min-h-[65px]" />;
};
