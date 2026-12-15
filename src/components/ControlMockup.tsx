import React, { useState } from 'react';
import { Check, Edit3, UserCheck } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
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
    <div className="rounded-3xl border border-[#101B36]/14 bg-white p-7 sm:p-10 text-[#101B36] shadow-[0_24px_60px_-24px_rgba(16,27,54,0.18)]">
      <div className="flex items-center justify-between gap-3 pb-5 border-b border-[#101B36]/10">
        <div className="flex items-center gap-3">
          <CookieOrb color="#62B6EA" size="sm" pulse={false} />
          <div>
            <p className="text-base font-semibold text-[#101B36]">Ori • Scheduling draft</p>
            <p className="text-xs text-[#4A556D]">Sent to your Telegram for approval</p>
          </div>
        </div>
        <span
          className="rounded-full px-3.5 py-1 text-xs font-semibold"
          style={{
            backgroundColor: `${feedback.badgeColor}24`,
            color: '#101B36',
          }}
        >
          {feedback.badge}
        </span>
      </div>

      <div className="my-6 rounded-2xl bg-[#F8FAFC] p-5 border border-[#101B36]/10 space-y-2.5">
        <p className="text-xs font-medium text-[#4A556D]">Customer message:</p>
        <p className="text-sm sm:text-base text-[#101B36]">
          &ldquo;Can I move my appointment tomorrow from 4:00 pm to 6:30 pm?&rdquo;
        </p>
        <p className="text-xs font-medium text-[#1A71A8] pt-2">Suggested reply:</p>
        <AnimatePresence mode="wait">
          <motion.p
            key={action}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="text-sm sm:text-base font-medium text-[#101B36]"
          >
            {action === 'edit'
              ? '"Of course! I have moved your visit to 6:30 pm tomorrow with Dr. Rao."'
              : '"Of course! I have moved your visit to 6:30 pm tomorrow and updated your reminder."'}
          </motion.p>
        </AnimatePresence>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <button
          type="button"
          onClick={() => setAction('approve')}
          className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-3 text-sm font-semibold transition-all border ${
            action === 'approve'
              ? 'bg-[#101B36] text-white border-[#101B36] shadow-sm'
              : 'bg-white text-[#101B36] border-[#101B36]/14 hover:border-[#101B36]/35'
          }`}
        >
          <Check
            className={`w-4 h-4 ${action === 'approve' ? 'text-[#2FD4BD]' : 'text-[#0D7A6B]'}`}
            aria-hidden="true"
          />
          Approve
        </button>

        <button
          type="button"
          onClick={() => setAction('edit')}
          className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-3 text-sm font-semibold transition-all border ${
            action === 'edit'
              ? 'bg-[#101B36] text-white border-[#101B36] shadow-sm'
              : 'bg-white text-[#101B36] border-[#101B36]/14 hover:border-[#101B36]/35'
          }`}
        >
          <Edit3
            className={`w-4 h-4 ${action === 'edit' ? 'text-[#E9CF9F]' : 'text-[#85601E]'}`}
            aria-hidden="true"
          />
          Edit
        </button>

        <button
          type="button"
          onClick={() => setAction('takeover')}
          className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-3 text-sm font-semibold transition-all border ${
            action === 'takeover'
              ? 'bg-[#101B36] text-white border-[#101B36] shadow-sm'
              : 'bg-white text-[#101B36] border-[#101B36]/14 hover:border-[#101B36]/35'
          }`}
        >
          <UserCheck
            className={`w-4 h-4 ${action === 'takeover' ? 'text-[#9D90F2]' : 'text-[#4F42A3]'}`}
            aria-hidden="true"
          />
          Take over
        </button>
      </div>

      <p className="mt-5 text-xs sm:text-sm text-[#4A556D] leading-relaxed">{feedback.note}</p>
    </div>
  );
};
