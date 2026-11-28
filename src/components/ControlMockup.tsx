import React, { useState } from 'react';
import { Check, Edit3, UserCheck } from 'lucide-react';
import { CookieOrb } from './CookieOrb';

type ControlAction = 'approve' | 'edit' | 'takeover';

export const ControlMockup: React.FC = () => {
  const [action, setAction] = useState<ControlAction>('approve');

  const feedback = {
    approve: {
      badge: 'Sent in 1 tap',
      badgeColor: '#2FD4BD',
      note: 'Ori confirms the 6:30 pm appointment and schedules an automatic reminder.',
    },
    edit: {
      badge: 'Edited before sending',
      badgeColor: '#E9CF9F',
      note: 'You tweak a single word on Telegram before the customer ever sees the message.',
    },
    takeover: {
      badge: 'Owner in direct chat',
      badgeColor: '#9D90F2',
      note: 'The Cookie steps back immediately so you can speak directly with your customer.',
    },
  }[action];

  return (
    <div className="light-card rounded-3xl p-6 sm:p-8 text-[#101B36]">
      <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#101B36]/10">
        <div className="flex items-center gap-2.5">
          <CookieOrb color="#62B6EA" size="sm" pulse={false} />
          <div>
            <p className="text-sm font-semibold">Ori • Scheduling draft</p>
            <p className="text-xs text-[#4A556D]">Sent to your Telegram for approval</p>
          </div>
        </div>
        <span
          className="rounded-full px-3 py-1 text-xs font-semibold text-[#101B36]"
          style={{ backgroundColor: `${feedback.badgeColor}33` }}
        >
          {feedback.badge}
        </span>
      </div>

      <div className="my-5 rounded-2xl bg-[#F7F4EE] p-4 border border-[#101B36]/10 space-y-2">
        <p className="text-xs font-medium text-[#4A556D]">Customer message:</p>
        <p className="text-sm text-[#101B36]">
          &ldquo;Can I move my appointment tomorrow from 4:00 pm to 6:30 pm?&rdquo;
        </p>
        <p className="text-xs font-medium text-[#4A556D] pt-2">Suggested reply:</p>
        <p className="text-sm font-medium text-[#101B36]">
          {action === 'edit'
            ? '"Of course! I have moved your visit to 6:30 pm tomorrow with Dr. Rao."'
            : '"Of course! I have moved your visit to 6:30 pm tomorrow and updated your reminder."'}
        </p>
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        <button
          type="button"
          onClick={() => setAction('approve')}
          className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all ${
            action === 'approve'
              ? 'bg-[#101B36] text-[#F7F4EE] shadow-sm'
              : 'bg-[#F7F4EE] text-[#101B36] hover:bg-[#EAE4D8]'
          }`}
        >
          <Check className="w-4 h-4 text-[#2FD4BD]" aria-hidden="true" />
          Approve
        </button>

        <button
          type="button"
          onClick={() => setAction('edit')}
          className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all ${
            action === 'edit'
              ? 'bg-[#101B36] text-[#F7F4EE] shadow-sm'
              : 'bg-[#F7F4EE] text-[#101B36] hover:bg-[#EAE4D8]'
          }`}
        >
          <Edit3 className="w-4 h-4 text-[#E9CF9F]" aria-hidden="true" />
          Edit
        </button>

        <button
          type="button"
          onClick={() => setAction('takeover')}
          className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all ${
            action === 'takeover'
              ? 'bg-[#101B36] text-[#F7F4EE] shadow-sm'
              : 'bg-[#F7F4EE] text-[#101B36] hover:bg-[#EAE4D8]'
          }`}
        >
          <UserCheck className="w-4 h-4 text-[#9D90F2]" aria-hidden="true" />
          Take over
        </button>
      </div>

      <p className="mt-4 text-xs text-[#4A556D] leading-relaxed">{feedback.note}</p>
    </div>
  );
};
