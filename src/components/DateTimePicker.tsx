import React, { useMemo, useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight, Clock } from 'lucide-react';

interface DateTimePickerProps {
  selectedDateYmd: string;
  selectedTime24: string; // "HH:MM" 24-hour format, e.g. "14:30"
  bookedSlots: string[];
  onChangeDate: (ymd: string) => void;
  onChangeTime: (hhmm: string) => void;
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const QUICK_TIMES = ['10:30', '12:00', '14:00', '16:00', '18:00', '20:00'];

/** Returns current date & time parts in India Standard Time (Asia/Kolkata). */
export function getNowInIst(): { ymd: string; hour24: number; minute: number } {
  const now = new Date();
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(now);

  const get = (type: string) => parts.find((p) => p.type === type)?.value || '00';
  const ymd = `${get('year')}-${get('month')}-${get('day')}`;
  const rawHour = Number(get('hour'));
  return {
    ymd,
    hour24: rawHour === 24 ? 0 : rawHour,
    minute: Number(get('minute')),
  };
}

export function formatYmdDisplay(ymd: string): string {
  const [y, m, d] = ymd.split('-').map(Number);
  if (!y || !m || !d) return ymd;
  const dt = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
  return dt.toLocaleDateString('en-IN', {
    timeZone: 'UTC',
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatTime12(hhmm: string): string {
  const [hStr, mStr] = hhmm.split(':');
  const h24 = Number(hStr);
  const min = Number(mStr);
  if (Number.isNaN(h24) || Number.isNaN(min)) return hhmm;
  const period = h24 >= 12 ? 'pm' : 'am';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(min).padStart(2, '0')} ${period}`;
}

export function formatSlotLabel(ymd: string, hhmm: string): string {
  return `${formatYmdDisplay(ymd)}, ${formatTime12(hhmm)} IST (30 min)`;
}

export function isTimeInPastForDate(ymd: string, hhmm: string): boolean {
  const now = getNowInIst();
  if (ymd > now.ymd) return false;
  if (ymd < now.ymd) return true;
  const [h, m] = hhmm.split(':').map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return true;
  return h * 60 + m <= now.hour24 * 60 + now.minute;
}

export const DateTimePicker: React.FC<DateTimePickerProps> = ({
  selectedDateYmd,
  selectedTime24,
  bookedSlots,
  onChangeDate,
  onChangeTime,
}) => {
  const nowIst = useMemo(() => getNowInIst(), []);
  const [todayYear, todayMonth] = nowIst.ymd.split('-').map(Number);

  const [selYear, selMonth] = selectedDateYmd.split('-').map(Number);
  const [viewYear, setViewYear] = useState<number>(selYear || todayYear);
  const [viewMonth, setViewMonth] = useState<number>((selMonth || todayMonth) - 1); // 0-indexed

  const monthLabel = useMemo(() => {
    const dt = new Date(Date.UTC(viewYear, viewMonth, 1, 12, 0, 0));
    return dt.toLocaleDateString('en-IN', { timeZone: 'UTC', month: 'long', year: 'numeric' });
  }, [viewYear, viewMonth]);

  const calendarCells = useMemo(() => {
    const firstDayOfWeek = new Date(Date.UTC(viewYear, viewMonth, 1)).getUTCDay();
    const daysInMonth = new Date(Date.UTC(viewYear, viewMonth + 1, 0)).getUTCDate();
    const cells: Array<{ day: number; ymd: string; disabled: boolean } | null> = [];

    for (let i = 0; i < firstDayOfWeek; i++) {
      cells.push(null);
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const ymd = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      cells.push({
        day: d,
        ymd,
        disabled: ymd < nowIst.ymd,
      });
    }
    return cells;
  }, [viewYear, viewMonth, nowIst.ymd]);

  const canGoPrevMonth =
    viewYear > todayYear || (viewYear === todayYear && viewMonth > todayMonth - 1);

  const goPrevMonth = () => {
    if (!canGoPrevMonth) return;
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  // Parse selectedTime24 into 12h clock parts
  const [hour24, minute] = selectedTime24.split(':').map(Number);
  const safeHour24 = Number.isNaN(hour24) ? 10 : hour24;
  const safeMin = Number.isNaN(minute) ? 30 : minute;
  const isPm = safeHour24 >= 12;
  const hour12 = safeHour24 % 12 === 0 ? 12 : safeHour24 % 12;

  const updateClockParts = (newHour12: number, newMin: number, newIsPm: boolean) => {
    let h24 = newHour12 % 12;
    if (newIsPm) h24 += 12;
    const formatted = `${String(h24).padStart(2, '0')}:${String(newMin).padStart(2, '0')}`;
    onChangeTime(formatted);
  };

  // Analog clock hand angles
  const minuteAngle = safeMin * 6;
  const hourAngle = ((safeHour24 % 12) + safeMin / 60) * 30;

  const isPastTime = isTimeInPastForDate(selectedDateYmd, selectedTime24);
  const currentSlotLabel = formatSlotLabel(selectedDateYmd, selectedTime24);
  const isBooked = bookedSlots.includes(currentSlotLabel);

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
      {/* CALENDAR PICKER */}
      <div className="md:col-span-7 rounded-2xl border border-[#101B36]/12 bg-[#F7F4EE]/70 p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#101B36]">
            <Calendar className="w-3.5 h-3.5 text-[#0D7A6B]" aria-hidden="true" />
            <span>{monthLabel}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <input
              type="date"
              aria-label="Jump to date"
              min={nowIst.ymd}
              value={selectedDateYmd}
              onChange={(e) => {
                const val = e.target.value;
                if (!val || val < nowIst.ymd) return;
                onChangeDate(val);
                const [y, m] = val.split('-').map(Number);
                if (y && m) {
                  setViewYear(y);
                  setViewMonth(m - 1);
                }
              }}
              className="rounded-lg border border-[#101B36]/15 bg-white px-2 py-1 text-[11px] font-medium text-[#101B36] focus:border-[#101B36] focus:outline-none"
            />
            <button
              type="button"
              aria-label="Previous month"
              disabled={!canGoPrevMonth}
              onClick={goPrevMonth}
              className="p-1.5 rounded-lg border border-[#101B36]/12 bg-white text-[#101B36] disabled:opacity-35 hover:bg-[#F7F4EE]"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              aria-label="Next month"
              onClick={goNextMonth}
              className="p-1.5 rounded-lg border border-[#101B36]/12 bg-white text-[#101B36] hover:bg-[#F7F4EE]"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Weekday Headers */}
        <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-semibold text-[#4A556D]">
          {WEEKDAYS.map((w) => (
            <div key={w} className="py-1">
              {w}
            </div>
          ))}
        </div>

        {/* Days Grid */}
        <div className="grid grid-cols-7 gap-1">
          {calendarCells.map((cell, idx) => {
            if (!cell) {
              return <div key={`empty-${idx}`} className="h-9" />;
            }
            const isSelected = cell.ymd === selectedDateYmd;
            const isToday = cell.ymd === nowIst.ymd;
            return (
              <button
                key={cell.ymd}
                type="button"
                disabled={cell.disabled}
                onClick={() => onChangeDate(cell.ymd)}
                className={`relative h-9 rounded-lg text-xs font-semibold transition-colors ${
                  cell.disabled
                    ? 'text-[#4A556D]/35 cursor-not-allowed'
                    : isSelected
                      ? 'bg-[#101B36] text-[#E9CF9F] shadow-sm'
                      : isToday
                        ? 'bg-white border border-[#0D7A6B]/50 text-[#0D7A6B] hover:bg-[#101B36]/5'
                        : 'bg-white/80 text-[#101B36] hover:bg-white border border-transparent hover:border-[#101B36]/15'
                }`}
              >
                {cell.day}
                {isToday && !isSelected && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1 left-1/2 -translate-x-1/2 h-1 w-1 rounded-full bg-[#0D7A6B]"
                  />
                )}
              </button>
            );
          })}
        </div>

        <p className="text-[11px] text-[#4A556D]">
          Selected date: <strong className="text-[#101B36]">{formatYmdDisplay(selectedDateYmd)}</strong>
        </p>
      </div>

      {/* CLOCK TIME PICKER */}
      <div className="md:col-span-5 rounded-2xl border border-[#101B36]/12 bg-[#F7F4EE]/70 p-4 flex flex-col justify-between space-y-3">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#101B36]">
            <Clock className="w-3.5 h-3.5 text-[#0D7A6B]" aria-hidden="true" />
            Choose any time (IST)
          </span>
          <span className="text-[11px] font-semibold text-[#0D7A6B]">
            {formatTime12(selectedTime24)}
          </span>
        </div>

        {/* Analog Clock Face + Flexible Controls */}
        <div className="flex items-center gap-3.5 bg-white rounded-xl p-3 border border-[#101B36]/10">
          <svg
            width="68"
            height="68"
            viewBox="0 0 80 80"
            className="shrink-0"
            aria-hidden="true"
          >
            <circle cx="40" cy="40" r="36" fill="#F7F4EE" stroke="#101B36" strokeOpacity="0.18" strokeWidth="2" />
            {[...Array(12)].map((_, i) => {
              const ang = (i * 30 * Math.PI) / 180;
              const x1 = 40 + Math.sin(ang) * 28;
              const y1 = 40 - Math.cos(ang) * 28;
              const x2 = 40 + Math.sin(ang) * 32;
              const y2 = 40 - Math.cos(ang) * 32;
              return (
                <line
                  key={i}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="#101B36"
                  strokeOpacity="0.35"
                  strokeWidth={i % 3 === 0 ? '2' : '1.2'}
                  strokeLinecap="round"
                />
              );
            })}
            {/* Hour hand */}
            <line
              x1="40"
              y1="40"
              x2="40"
              y2="21"
              stroke="#101B36"
              strokeWidth="3"
              strokeLinecap="round"
              transform={`rotate(${hourAngle} 40 40)`}
            />
            {/* Minute hand */}
            <line
              x1="40"
              y1="40"
              x2="40"
              y2="13"
              stroke="#0D7A6B"
              strokeWidth="2"
              strokeLinecap="round"
              transform={`rotate(${minuteAngle} 40 40)`}
            />
            <circle cx="40" cy="40" r="3.2" fill="#E9CF9F" stroke="#101B36" strokeWidth="1.5" />
          </svg>

          <div className="flex-1 space-y-2">
            <div className="grid grid-cols-3 gap-1.5">
              <div>
                <label htmlFor="clock-hour" className="block text-[10px] font-semibold text-[#4A556D] mb-0.5">
                  Hour
                </label>
                <select
                  id="clock-hour"
                  value={hour12}
                  onChange={(e) => updateClockParts(Number(e.target.value), safeMin, isPm)}
                  className="w-full rounded-lg border border-[#101B36]/15 bg-[#F7F4EE] px-1.5 py-1.5 text-xs font-semibold text-[#101B36]"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((h) => (
                    <option key={h} value={h}>
                      {String(h).padStart(2, '0')}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="clock-min" className="block text-[10px] font-semibold text-[#4A556D] mb-0.5">
                  Min
                </label>
                <select
                  id="clock-min"
                  value={safeMin}
                  onChange={(e) => updateClockParts(hour12, Number(e.target.value), isPm)}
                  className="w-full rounded-lg border border-[#101B36]/15 bg-[#F7F4EE] px-1.5 py-1.5 text-xs font-semibold text-[#101B36]"
                >
                  {Array.from(new Set([...Array.from({ length: 12 }, (_, i) => i * 5), safeMin]))
                    .sort((a, b) => a - b)
                    .map((m) => (
                      <option key={m} value={m}>
                        {String(m).padStart(2, '0')}
                      </option>
                    ))}
                </select>
              </div>
              <div>
                <span className="block text-[10px] font-semibold text-[#4A556D] mb-0.5">AM/PM</span>
                <div className="grid grid-cols-2 rounded-lg border border-[#101B36]/15 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => updateClockParts(hour12, safeMin, false)}
                    className={`py-1.5 text-[10px] font-bold ${
                      !isPm ? 'bg-[#101B36] text-[#E9CF9F]' : 'bg-[#F7F4EE] text-[#101B36]'
                    }`}
                  >
                    AM
                  </button>
                  <button
                    type="button"
                    onClick={() => updateClockParts(hour12, safeMin, true)}
                    className={`py-1.5 text-[10px] font-bold ${
                      isPm ? 'bg-[#101B36] text-[#E9CF9F]' : 'bg-[#F7F4EE] text-[#101B36]'
                    }`}
                  >
                    PM
                  </button>
                </div>
              </div>
            </div>

            {/* Exact minute/clock input */}
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="exact-clock-time" className="text-[10px] font-medium text-[#4A556D]">
                Exact clock:
              </label>
              <input
                id="exact-clock-time"
                type="time"
                value={selectedTime24}
                onChange={(e) => {
                  if (e.target.value) onChangeTime(e.target.value);
                }}
                className="rounded-lg border border-[#101B36]/15 bg-[#F7F4EE] px-2 py-1 text-xs font-semibold text-[#101B36]"
              />
            </div>
          </div>
        </div>

        {/* Quick-tap common slots */}
        <div className="space-y-1.5">
          <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#4A556D]">
            Quick times
          </span>
          <div className="grid grid-cols-3 gap-1.5">
            {QUICK_TIMES.map((t24) => {
              const slotLabel = formatSlotLabel(selectedDateYmd, t24);
              const taken = bookedSlots.includes(slotLabel);
              const past = isTimeInPastForDate(selectedDateYmd, t24);
              const active = selectedTime24 === t24;
              return (
                <button
                  key={t24}
                  type="button"
                  disabled={taken || past}
                  onClick={() => onChangeTime(t24)}
                  className={`rounded-lg py-1.5 px-1.5 text-[11px] font-semibold border transition-colors ${
                    taken || past
                      ? 'bg-gray-100 text-gray-400 border-gray-200 line-through cursor-not-allowed'
                      : active
                        ? 'bg-[#101B36] text-[#E9CF9F] border-[#101B36]'
                        : 'bg-white text-[#101B36] border-[#101B36]/12 hover:border-[#101B36]/35'
                  }`}
                >
                  {formatTime12(t24)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Availability status */}
        <div
          className={`rounded-xl px-3 py-2 text-[11px] font-medium ${
            isPastTime
              ? 'bg-amber-50 text-amber-900 border border-amber-200'
              : isBooked
                ? 'bg-red-50 text-red-800 border border-red-200'
                : 'bg-[#2FD4BD]/15 text-[#0D7A6B] border border-[#2FD4BD]/35'
          }`}
        >
          {isPastTime
            ? 'That time has already passed today. Choose an upcoming time.'
            : isBooked
              ? 'This date & time is already booked. Pick another time.'
              : `Available: ${formatTime12(selectedTime24)} IST`}
        </div>
      </div>
    </div>
  );
};
