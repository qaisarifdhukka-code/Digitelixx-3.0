import { useEffect, useMemo, useRef, useState, type SyntheticEvent } from 'react';
import { createPortal } from 'react-dom';
import { SITE } from '../config/site';

interface TimezoneOption {
  id: string;
  label: string;
  offsetMinutes: number;
}

interface BookingResult {
  id: string;
  mode: 'call' | 'enquiry';
  delivered: boolean;
  channels: string[];
  callDate?: string;
  callTime?: string;
  timezoneLabel?: string;
  googleCalUrl?: string;
  mailtoUrl: string;
  whatsappUrl?: string;
}

const SERVICE_OPTIONS = [
  'Website Development',
  'Custom Software / ERP / CRM',
  'Mobile Application (Android & iOS)',
  'Ecommerce / Marketplace',
  'SaaS Product Development',
  'API & System Integration',
] as const;

// Engineering scoping hours in IST (UTC+05:30), stored as minutes from midnight IST
const IST_SLOT_MINUTES = [630, 690, 780, 870, 960, 1050, 1140]; // 10:30, 11:30, 13:00, 14:30, 16:00, 17:30, 19:00

const BASE_TIMEZONES: TimezoneOption[] = [
  { id: 'Asia/Kolkata', label: 'India Standard Time (Mumbai · UTC+05:30)', offsetMinutes: 330 },
  { id: 'Asia/Dubai', label: 'Gulf Standard Time (Dubai · UTC+04:00)', offsetMinutes: 240 },
  { id: 'Europe/London', label: 'London Time (GMT · UTC+00:00)', offsetMinutes: 0 },
  { id: 'America/New_York', label: 'Eastern Time (New York · UTC-05:00)', offsetMinutes: -300 },
];

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

function toDateKey(date: Date): string {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

function formatDateReadable(date: Date): string {
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function formatSlotInTimezone(istMinutes: number, targetOffsetMinutes: number): { label: string; dayShift: number } {
  const diff = targetOffsetMinutes - 330;
  let shifted = istMinutes + diff;
  let dayShift = 0;
  if (shifted < 0) {
    shifted += 1440;
    dayShift = -1;
  } else if (shifted >= 1440) {
    shifted -= 1440;
    dayShift = 1;
  }
  const h24 = Math.floor(shifted / 60);
  const mins = shifted % 60;
  const period = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return {
    label: `${h12}:${pad2(mins)} ${period}`,
    dayShift,
  };
}

function buildGoogleCalendarUrl(params: {
  date: Date;
  istMinutes: number;
  name: string;
  service: string;
  brief: string;
  refId: string;
}): string {
  const utcMinutesTotal = params.istMinutes - 330;
  const startUtc = new Date(
    Date.UTC(params.date.getFullYear(), params.date.getMonth(), params.date.getDate(), 0, utcMinutesTotal),
  );
  const endUtc = new Date(startUtc.getTime() + 30 * 60 * 1000);
  const fmt = (d: Date) =>
    `${d.getUTCFullYear()}${pad2(d.getUTCMonth() + 1)}${pad2(d.getUTCDate())}T${pad2(d.getUTCHours())}${pad2(
      d.getUTCMinutes(),
    )}00Z`;

  const title = `Digitelixx Technical Discovery Call — ${params.service}`;
  const details = `Reference: ${params.refId}\nContact: ${params.name}\n\nScope:\n${params.brief}`;
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    title,
  )}&dates=${fmt(startUtc)}/${fmt(endUtc)}&details=${encodeURIComponent(details)}&location=${encodeURIComponent(
    'Google Meet (link shared by Digitelixx)',
  )}`;
}

export default function DiscoveryCallPlanner() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [service, setService] = useState<string>(SERVICE_OPTIONS[0]);
  const [brief, setBrief] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [invalid, setInvalid] = useState({ name: false, email: false, brief: false });
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [monthOffset, setMonthOffset] = useState(0);
  const [selectedDateKey, setSelectedDateKey] = useState('');
  const [selectedIstMinutes, setSelectedIstMinutes] = useState<number>(IST_SLOT_MINUTES[1]);
  const [tzId, setTzId] = useState<string>('Asia/Kolkata');
  const [bookingResult, setBookingResult] = useState<BookingResult | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const briefRef = useRef<HTMLTextAreaElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  const timezones = useMemo<TimezoneOption[]>(() => {
    if (typeof window === 'undefined') return BASE_TIMEZONES;
    const localZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const localOffset = new Date().getTimezoneOffset() * -1;
    if (localZone && !BASE_TIMEZONES.some((tz) => tz.id === localZone)) {
      const sign = localOffset >= 0 ? '+' : '-';
      const abs = Math.abs(localOffset);
      const label = `Local Time (${localZone} · UTC${sign}${pad2(Math.floor(abs / 60))}:${pad2(abs % 60)})`;
      return [{ id: localZone, label, offsetMinutes: localOffset }, ...BASE_TIMEZONES];
    }
    return BASE_TIMEZONES;
  }, []);

  useEffect(() => {
    const localZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (localZone && timezones.some((tz) => tz.id === localZone)) {
      setTzId(localZone);
    }
  }, [timezones]);

  const activeTz = timezones.find((tz) => tz.id === tzId) ?? timezones[0];

  const today = useMemo(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }, []);

  // Pre-select the earliest available Mon–Sat slot starting tomorrow (or today if early)
  useEffect(() => {
    const first = new Date(today);
    first.setDate(first.getDate() + 1);
    if (first.getDay() === 0) first.setDate(first.getDate() + 1);
    setSelectedDateKey(toDateKey(first));
  }, [today]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && modalOpen) {
        setModalOpen(false);
      }
    };
    if (modalOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
      window.requestAnimationFrame(() => {
        modalRef.current?.querySelector<HTMLElement>('button')?.focus();
      });
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [modalOpen]);

  const calendarMonth = useMemo(() => {
    const viewDate = new Date(today.getFullYear(), today.getMonth() + monthOffset, 1);
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const firstWeekdayMondayZero = (viewDate.getDay() + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const cells: Array<{ date: Date | null; disabled: boolean; key: string }> = [];
    for (let i = 0; i < firstWeekdayMondayZero; i += 1) {
      cells.push({ date: null, disabled: true, key: `empty-${i}` });
    }
    for (let day = 1; day <= daysInMonth; day += 1) {
      const d = new Date(year, month, day);
      const isPast = d < today;
      const isSunday = d.getDay() === 0;
      cells.push({ date: d, disabled: isPast || isSunday, key: toDateKey(d) });
    }
    return {
      title: viewDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
      cells,
    };
  }, [today, monthOffset]);

  const selectedDateObj = useMemo(() => {
    if (!selectedDateKey) return today;
    const [y, m, d] = selectedDateKey.split('-').map(Number);
    return new Date(y, (m || 1) - 1, d || 1);
  }, [selectedDateKey, today]);

  const validateForm = (): boolean => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedBrief = brief.trim();
    const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

    const nextInvalid = {
      name: !trimmedName,
      email: !okEmail,
      brief: !trimmedBrief,
    };
    setInvalid(nextInvalid);

    if (nextInvalid.name || nextInvalid.email || nextInvalid.brief) {
      setFormError('Please add your name, a valid work email, and a short project brief.');
      if (nextInvalid.name) nameRef.current?.focus();
      else if (nextInvalid.email) emailRef.current?.focus();
      else briefRef.current?.focus();
      return false;
    }

    setFormError('');
    return true;
  };

  const handleOpenScheduler = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateForm()) return;
    setBookingResult(null);
    setModalOpen(true);
  };

  const submitBooking = async (mode: 'call' | 'enquiry') => {
    if (!validateForm() || submitting) return;
    setSubmitting(true);
    setFormError('');

    const slotDisplay = formatSlotInTimezone(selectedIstMinutes, activeTz.offsetMinutes);
    const readableDate = formatDateReadable(selectedDateObj);
    const readableTime = `${slotDisplay.label}${slotDisplay.dayShift === 1 ? ' (+1 day)' : slotDisplay.dayShift === -1 ? ' (-1 day)' : ''}`;

    const fallbackRef = `DX-${Date.now().toString(36).toUpperCase().slice(-5)}`;
    const payload = {
      name: name.trim(),
      email: email.trim(),
      whatsapp: whatsapp.trim(),
      service,
      brief: brief.trim(),
      mode,
      callDate: mode === 'call' ? readableDate : '',
      callTime: mode === 'call' ? readableTime : '',
      timezone: mode === 'call' ? activeTz.label : '',
      company: honeypot,
      sourceUrl: window.location.href,
    };

    let refId = fallbackRef;
    let delivered = false;
    let channels: string[] = [];

    try {
      if (SITE.web3formsKey && SITE.bookingEndpoint === '/api/book-call') {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            access_key: SITE.web3formsKey,
            subject: `[${fallbackRef}] Digitelixx ${mode === 'call' ? 'Discovery Call' : 'Enquiry'} — ${payload.name}`,
            from_name: 'Digitelixx Website',
            ...payload,
          }),
        });
        if (res.ok) {
          delivered = true;
          channels = ['web3forms'];
        }
      } else {
        const res = await fetch(SITE.bookingEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (res.ok) {
          const data = (await res.json()) as { id?: string; delivered?: boolean; channels?: string[] };
          refId = data.id || fallbackRef;
          delivered = Boolean(data.delivered);
          channels = Array.isArray(data.channels) ? data.channels : [];
        }
      }
    } catch {
      // Fall back gracefully to direct confirmation actions below
    }

    const summaryLines = [
      `Reference: ${refId}`,
      `Name: ${payload.name}`,
      `Email: ${payload.email}`,
      payload.whatsapp ? `WhatsApp / Phone: ${payload.whatsapp}` : '',
      `Service: ${payload.service}`,
      mode === 'call' ? `Preferred Call Slot: ${readableDate}, ${readableTime} (${activeTz.label})` : '',
      '',
      payload.brief,
    ]
      .filter(Boolean)
      .join('\n');

    const mailtoSubject = `[${refId}] ${mode === 'call' ? 'Discovery Call Request' : 'Project Enquiry'}: ${payload.service}`;
    const mailtoUrl = `mailto:${SITE.email}?subject=${encodeURIComponent(mailtoSubject)}&body=${encodeURIComponent(summaryLines)}`;
    const whatsappDigits = SITE.whatsappNumber.replace(/[^0-9]/g, '');
    const whatsappUrl = whatsappDigits
      ? `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(summaryLines)}`
      : undefined;

    const googleCalUrl =
      mode === 'call'
        ? buildGoogleCalendarUrl({
            date: selectedDateObj,
            istMinutes: selectedIstMinutes,
            name: payload.name,
            service: payload.service,
            brief: payload.brief,
            refId,
          })
        : undefined;

    setBookingResult({
      id: refId,
      mode,
      delivered,
      channels,
      callDate: mode === 'call' ? readableDate : undefined,
      callTime: mode === 'call' ? readableTime : undefined,
      timezoneLabel: mode === 'call' ? activeTz.label : undefined,
      googleCalUrl,
      mailtoUrl,
      whatsappUrl,
    });
    setSubmitting(false);
    if (mode === 'enquiry') {
      setModalOpen(true);
    }
  };

  return (
    <>
      <div className="call-card">
        <div className="call-card-head">
          <span className="label">Book a 30-min engineering call · Free scoping</span>
          <h2>Schedule a Discovery Call</h2>
        </div>

        <form className="call-form" onSubmit={handleOpenScheduler} noValidate>
          <input
            type="text"
            name="company"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="call-hp"
          />

          <div className="field-row">
            <div className={`field${invalid.name ? ' is-invalid' : ''}`}>
              <label htmlFor="c-name">Your name *</label>
              <input
                ref={nameRef}
                id="c-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Full name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (invalid.name) setInvalid((p) => ({ ...p, name: false }));
                }}
                required
              />
            </div>

            <div className={`field${invalid.email ? ' is-invalid' : ''}`}>
              <label htmlFor="c-email">Work email *</label>
              <input
                ref={emailRef}
                id="c-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="name@company.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (invalid.email) setInvalid((p) => ({ ...p, email: false }));
                }}
                required
              />
            </div>
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor="c-whatsapp">WhatsApp / Phone</label>
              <input
                id="c-whatsapp"
                name="whatsapp"
                type="tel"
                autoComplete="tel"
                placeholder="+91 98..."
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor="c-service">What are you building? *</label>
              <select
                id="c-service"
                name="service"
                value={service}
                onChange={(e) => setService(e.target.value)}
              >
                {SERVICE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className={`field${invalid.brief ? ' is-invalid' : ''}`}>
            <label htmlFor="c-brief">Project brief &amp; goals *</label>
            <textarea
              ref={briefRef}
              id="c-brief"
              name="brief"
              rows={3}
              placeholder="Tell us what you want to build, target timeline, or bottlenecks in your current system..."
              value={brief}
              onChange={(e) => {
                setBrief(e.target.value);
                if (invalid.brief) setInvalid((p) => ({ ...p, brief: false }));
              }}
              required
            />
          </div>

          {formError && (
            <p className="form-note err" role="alert">
              {formError}
            </p>
          )}

          <div className="call-actions">
            <button className="btn btn-dark call-primary-btn" type="submit" disabled={submitting}>
              Select Date &amp; Time <span className="arr" aria-hidden="true">→</span>
            </button>
            <button
              className="call-direct-link"
              type="button"
              disabled={submitting}
              onClick={() => void submitBooking('enquiry')}
            >
              Or send written enquiry without a call →
            </button>
          </div>
        </form>
      </div>

      {mounted &&
        modalOpen &&
        createPortal(
          <div
            className="slot-overlay"
            role="presentation"
            onClick={(e) => {
              if (e.target === e.currentTarget) setModalOpen(false);
            }}
          >
          <div
            ref={modalRef}
            className="slot-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Schedule Discovery Call Date and Time"
          >
            <div className="slot-head">
              <div>
                <span className="slot-kicker">DIGITELIXX ENGINEERING · 30 MIN</span>
                <h3>{bookingResult ? 'Discovery Request Ready' : 'Select a Date & Time'}</h3>
              </div>
              <button
                type="button"
                className="slot-close"
                aria-label="Close scheduler"
                onClick={() => setModalOpen(false)}
              >
                ×
              </button>
            </div>

            {bookingResult ? (
              <div className="slot-confirmed">
                <div className="slot-confirm-top">
                  <span className="slot-ref">{bookingResult.id}</span>
                  <strong>
                    {bookingResult.mode === 'call'
                      ? `${bookingResult.callDate} · ${bookingResult.callTime}`
                      : 'Written Enquiry Submitted'}
                  </strong>
                  {bookingResult.timezoneLabel && <span>{bookingResult.timezoneLabel}</span>}
                </div>

                <p className="slot-confirm-msg">
                  {bookingResult.delivered
                    ? `Your ${bookingResult.mode === 'call' ? 'booking request' : 'project brief'} was sent to our engineering lead (${bookingResult.channels.join(', ')}). Save it directly to your calendar below.`
                    : `Your ${bookingResult.mode === 'call' ? 'preferred slot' : 'enquiry'} (${bookingResult.id}) is formatted below. Click to add it to Google Calendar or send directly via email.`}
                </p>

                <div className="slot-confirm-actions">
                  {bookingResult.googleCalUrl && (
                    <a
                      className="btn btn-dark btn-sm"
                      href={bookingResult.googleCalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Add to Google Calendar →
                    </a>
                  )}
                  <a className="btn btn-outline-dark btn-sm" href={bookingResult.mailtoUrl}>
                    Open in Email App
                  </a>
                  {bookingResult.whatsappUrl && (
                    <a
                      className="btn btn-outline-dark btn-sm"
                      href={bookingResult.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Confirm on WhatsApp
                    </a>
                  )}
                </div>
              </div>
            ) : (
              <div className="slot-grid">
                <div className="slot-cal-pane">
                  <div className="slot-month-bar">
                    <strong>{calendarMonth.title}</strong>
                    <div className="slot-month-btns">
                      <button
                        type="button"
                        aria-label="Previous month"
                        disabled={monthOffset <= 0}
                        onClick={() => setMonthOffset((m) => Math.max(0, m - 1))}
                      >
                        ‹
                      </button>
                      <button
                        type="button"
                        aria-label="Next month"
                        disabled={monthOffset >= 2}
                        onClick={() => setMonthOffset((m) => Math.min(2, m + 1))}
                      >
                        ›
                      </button>
                    </div>
                  </div>

                  <div className="slot-weekdays">
                    {WEEKDAYS.map((wd) => (
                      <span key={wd}>{wd}</span>
                    ))}
                  </div>

                  <div className="slot-days">
                    {calendarMonth.cells.map((cell) => {
                      if (!cell.date) {
                        return <span key={cell.key} className="slot-empty" aria-hidden="true" />;
                      }
                      const active = cell.key === selectedDateKey;
                      return (
                        <button
                          key={cell.key}
                          type="button"
                          disabled={cell.disabled}
                          className={`slot-day${active ? ' is-selected' : ''}`}
                          onClick={() => setSelectedDateKey(cell.key)}
                        >
                          {cell.date.getDate()}
                        </button>
                      );
                    })}
                  </div>

                  <div className="slot-tz">
                    <label htmlFor="c-tz">Time zone</label>
                    <select id="c-tz" value={tzId} onChange={(e) => setTzId(e.target.value)}>
                      {timezones.map((tz) => (
                        <option key={tz.id} value={tz.id}>
                          {tz.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="slot-times-pane">
                  <div className="slot-date-label">
                    <span>Available 30-min slots</span>
                    <strong>{formatDateReadable(selectedDateObj)}</strong>
                  </div>

                  <div className="slot-times-list">
                    {IST_SLOT_MINUTES.map((istMin) => {
                      const formatted = formatSlotInTimezone(istMin, activeTz.offsetMinutes);
                      const isSelected = istMin === selectedIstMinutes;
                      return (
                        <button
                          key={istMin}
                          type="button"
                          className={`slot-time-btn${isSelected ? ' is-selected' : ''}`}
                          onClick={() => setSelectedIstMinutes(istMin)}
                        >
                          <span>{formatted.label}</span>
                          {formatted.dayShift !== 0 && (
                            <em>{formatted.dayShift === 1 ? '+1d' : '-1d'}</em>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    className="btn btn-dark slot-confirm-btn"
                    disabled={submitting}
                    onClick={() => void submitBooking('call')}
                  >
                    {submitting ? 'Booking...' : 'Confirm & Book Call →'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>,
          document.body,
        )}
    </>
  );
}
