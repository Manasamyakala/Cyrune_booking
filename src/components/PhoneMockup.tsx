import React, { useState } from 'react';
import { Check, Edit3, ShieldCheck, Send, UserCheck } from 'lucide-react';
import { CookieOrb } from './CookieOrb';

/**
 * Interactive phone mock-up showing a customer chat answered by Nila at 9:47 pm
 * and approved by the business owner on Telegram.
 */
export const PhoneMockup: React.FC = () => {
  const [view, setView] = useState<'telegram' | 'customer'>('customer');
  const [status, setStatus] = useState<'pending' | 'approved' | 'edited' | 'taken'>('approved');

  return (
    <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[360px]">
      {/* Ambient subtle Nila glow behind phone */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-[48px] opacity-35 blur-2xl"
        style={{
          background:
            'radial-gradient(circle at 35% 30%, rgba(47, 212, 189, 0.35), rgba(233, 207, 159, 0.14) 55%, transparent 75%)',
        }}
      />

      {/* Device Shell */}
      <div className="relative rounded-[38px] border border-[#F7F4EE]/20 bg-[#0B1328] p-3 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.65)]">
        {/* Dynamic Island / Speaker notch */}
        <div className="mx-auto mb-2.5 h-5 w-24 rounded-full bg-[#101B36] border border-[#F7F4EE]/10 flex items-center justify-center">
          <span className="h-1.5 w-8 rounded-full bg-[#F7F4EE]/15" />
        </div>

        {/* Screen */}
        <div className="rounded-[28px] bg-[#111E3D] border border-[#F7F4EE]/10 overflow-hidden">
          {/* Status bar + View switcher */}
          <div className="px-4 pt-3 pb-2.5 border-b border-[#F7F4EE]/10 bg-[#0F1933]">
            <div className="flex items-center justify-between text-[11px] text-[#F7F4EE]/60 mb-2.5">
              <span className="font-medium text-[#F7F4EE]/85">9:47 pm</span>
              <span className="inline-flex items-center gap-1.5 text-[#2FD4BD] font-medium">
                <CookieOrb color="#2FD4BD" size="xs" pulse={false} />
                Nila active
              </span>
            </div>

            <div className="grid grid-cols-2 gap-1 rounded-xl bg-[#101B36] p-1 border border-[#F7F4EE]/10">
              <button
                type="button"
                onClick={() => setView('customer')}
                className={`rounded-lg py-1.5 text-xs font-medium transition-colors ${
                  view === 'customer'
                    ? 'bg-[#E9CF9F] text-[#101B36]'
                    : 'text-[#F7F4EE]/70 hover:text-[#F7F4EE]'
                }`}
              >
                Customer chat
              </button>
              <button
                type="button"
                onClick={() => setView('telegram')}
                className={`rounded-lg py-1.5 text-xs font-medium transition-colors ${
                  view === 'telegram'
                    ? 'bg-[#E9CF9F] text-[#101B36]'
                    : 'text-[#F7F4EE]/70 hover:text-[#F7F4EE]'
                }`}
              >
                Owner Telegram
              </button>
            </div>
          </div>

          {/* Screen Body */}
          <div className="p-4 space-y-3 min-h-[348px] flex flex-col justify-between">
            {view === 'customer' ? (
              <div className="space-y-3">
                <div className="text-center">
                  <span className="inline-block rounded-full bg-[#F7F4EE]/8 px-2.5 py-0.5 text-[10px] text-[#F7F4EE]/60">
                    Tonight • 9:47 pm
                  </span>
                </div>

                {/* Customer Bubble */}
                <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-[#1A2A52] px-3.5 py-2.5 text-xs leading-relaxed text-[#F7F4EE]">
                  <p className="font-semibold text-[#F7F4EE]/70 text-[10px] mb-0.5">New customer</p>
                  Hi! Do you have slots open tomorrow evening? Looking for a consultation.
                  <span className="block text-[10px] text-[#F7F4EE]/45 mt-1 text-right">9:47 pm</span>
                </div>

                {/* Nila Reply Bubble */}
                <div className="ml-auto max-w-[88%] rounded-2xl rounded-tr-sm border border-[#2FD4BD]/35 bg-[#122D3D] px-3.5 py-2.5 text-xs leading-relaxed text-[#F7F4EE]">
                  <div className="flex items-center gap-1.5 mb-1">
                    <CookieOrb color="#2FD4BD" size="xs" pulse={false} />
                    <span className="text-[10px] font-semibold text-[#2FD4BD]">
                      Nila • Replied in 48 sec
                    </span>
                  </div>
                  Good evening! Yes, we have slots open tomorrow at 6:00 pm and 7:15 pm. Which time suits you better?
                  <span className="block text-[10px] text-[#2FD4BD]/75 mt-1 text-right">
                    9:47 pm ✓✓
                  </span>
                </div>

                {/* Customer follow-up */}
                <div className="max-w-[78%] rounded-2xl rounded-tl-sm bg-[#1A2A52] px-3.5 py-2 text-xs text-[#F7F4EE]">
                  7:15 pm works! Please book it.
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-[11px] text-[#F7F4EE]/70">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#E9CF9F]" />
                  <span>Cyrune Owner Control • Telegram</span>
                </div>

                <div className="rounded-2xl border border-[#F7F4EE]/12 bg-[#162447] p-3 text-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#2FD4BD]">
                      <CookieOrb color="#2FD4BD" size="xs" pulse={false} />
                      Nila drafted a reply
                    </span>
                    <span className="text-[10px] text-[#F7F4EE]/55">9:47 pm</span>
                  </div>

                  <p className="text-[11px] text-[#F7F4EE]/65 border-l-2 border-[#F7F4EE]/20 pl-2">
                    Customer: &ldquo;Hi! Do you have slots open tomorrow evening?&rdquo;
                  </p>

                  <p className="rounded-xl bg-[#101B36] p-2.5 text-[#F7F4EE]/95 leading-relaxed">
                    {status === 'edited'
                      ? 'Good evening! Our 7:15 pm slot is available tomorrow. Shall I confirm it for you?'
                      : status === 'taken'
                        ? 'You took over this chat directly from your phone.'
                        : 'Good evening! Yes, we have slots open tomorrow at 6:00 pm and 7:15 pm. Which time suits you better?'}
                  </p>

                  {/* Owner Action Buttons */}
                  <div className="grid grid-cols-3 gap-1.5 pt-1">
                    <button
                      type="button"
                      onClick={() => setStatus('approved')}
                      className={`inline-flex items-center justify-center gap-1 rounded-lg py-1.5 text-[11px] font-semibold transition-colors ${
                        status === 'approved'
                          ? 'bg-[#2FD4BD] text-[#101B36]'
                          : 'bg-[#101B36] text-[#F7F4EE]/85 hover:bg-[#1E2E58]'
                      }`}
                    >
                      <Check className="w-3 h-3" />
                      Approve
                    </button>
                    <button
                      type="button"
                      onClick={() => setStatus('edited')}
                      className={`inline-flex items-center justify-center gap-1 rounded-lg py-1.5 text-[11px] font-semibold transition-colors ${
                        status === 'edited'
                          ? 'bg-[#E9CF9F] text-[#101B36]'
                          : 'bg-[#101B36] text-[#F7F4EE]/85 hover:bg-[#1E2E58]'
                      }`}
                    >
                      <Edit3 className="w-3 h-3" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => setStatus('taken')}
                      className={`inline-flex items-center justify-center gap-1 rounded-lg py-1.5 text-[11px] font-semibold transition-colors ${
                        status === 'taken'
                          ? 'bg-[#9D90F2] text-[#101B36]'
                          : 'bg-[#101B36] text-[#F7F4EE]/85 hover:bg-[#1E2E58]'
                      }`}
                    >
                      <UserCheck className="w-3 h-3" />
                      Take over
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Bottom status pill */}
            <div className="rounded-xl bg-[#0F1933] border border-[#F7F4EE]/10 px-3 py-2 flex items-center justify-between text-[11px]">
              <span className="text-[#F7F4EE]/75">
                {view === 'customer'
                  ? 'Approved on Telegram • Reply sent'
                  : status === 'approved'
                    ? 'Sent to customer in 48 seconds'
                    : status === 'edited'
                      ? 'Edited draft sent to customer'
                      : status === 'taken'
                        ? 'Owner replying directly'
                        : 'Waiting for your tap'}
              </span>
              <Send className="w-3.5 h-3.5 text-[#E9CF9F]" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
