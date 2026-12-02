interface BookingPayload {
  name?: string;
  email?: string;
  whatsapp?: string;
  service?: string;
  brief?: string;
  callDate?: string;
  callTime?: string;
  timezone?: string;
  mode?: 'call' | 'enquiry';
  company?: string;
  sourceUrl?: string;
}

interface Env {
  BOOKING_WEBHOOK_URL?: string;
  RESEND_API_KEY?: string;
  BOOKING_TO_EMAIL?: string;
  BOOKING_FROM_EMAIL?: string;
  WEB3FORMS_ACCESS_KEY?: string;
}

interface PagesContext {
  request: Request;
  env: Env;
}

function jsonResponse(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

function sanitize(value: unknown, maxLen = 2000): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

export async function onRequestPost({ request, env }: PagesContext): Promise<Response> {
  let raw: BookingPayload;
  try {
    raw = (await request.json()) as BookingPayload;
  } catch {
    return jsonResponse({ ok: false, error: 'Invalid JSON request body.' }, 400);
  }

  // Silent discard if hidden honeypot field is filled by bots
  if (sanitize(raw.company, 120)) {
    return jsonResponse({ ok: true, id: 'DX-FILTERED', delivered: false, channels: [] });
  }

  const name = sanitize(raw.name, 120);
  const email = sanitize(raw.email, 160);
  const whatsapp = sanitize(raw.whatsapp, 40);
  const service = sanitize(raw.service, 100) || 'General Engineering';
  const brief = sanitize(raw.brief, 3000);
  const callDate = sanitize(raw.callDate, 60);
  const callTime = sanitize(raw.callTime, 60);
  const timezone = sanitize(raw.timezone, 80);
  const mode = raw.mode === 'enquiry' ? 'enquiry' : 'call';
  const sourceUrl = sanitize(raw.sourceUrl, 240);

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !brief) {
    return jsonResponse(
      { ok: false, error: 'Name, a valid email address, and project brief are required.' },
      400,
    );
  }

  const refId = `DX-${Date.now().toString(36).toUpperCase().slice(-5)}-${Math.random()
    .toString(36)
    .toUpperCase()
    .slice(2, 5)}`;

  const slotLine =
    mode === 'call' && callDate && callTime
      ? `${callDate} at ${callTime} (${timezone || 'Local time'})`
      : 'Async written brief (no call slot chosen)';

  const summaryText = [
    `New Digitelixx ${mode === 'call' ? 'Discovery Call Booking' : 'Project Enquiry'} [${refId}]`,
    `Name: ${name}`,
    `Email: ${email}`,
    whatsapp ? `WhatsApp / Phone: ${whatsapp}` : null,
    `Service: ${service}`,
    `Scheduled Slot: ${slotLine}`,
    sourceUrl ? `Page: ${sourceUrl}` : null,
    '',
    'Project Brief:',
    brief,
  ]
    .filter(Boolean)
    .join('\n');

  const channels: string[] = [];
  const deliveryErrors: string[] = [];

  if (env.BOOKING_WEBHOOK_URL) {
    try {
      const hookRes = await fetch(env.BOOKING_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          refId,
          mode,
          name,
          email,
          whatsapp,
          service,
          callDate,
          callTime,
          timezone,
          brief,
          sourceUrl,
          text: summaryText,
        }),
      });
      if (hookRes.ok) channels.push('webhook');
      else deliveryErrors.push(`webhook:${hookRes.status}`);
    } catch {
      deliveryErrors.push('webhook:network');
    }
  }

  if (env.RESEND_API_KEY) {
    try {
      const toEmail = env.BOOKING_TO_EMAIL || 'hello@digitelixx.com';
      const fromEmail = env.BOOKING_FROM_EMAIL || 'Digitelixx Website <onboarding@resend.dev>';
      const mailRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[${refId}] ${mode === 'call' ? 'Discovery Call' : 'Enquiry'}: ${name} — ${service}`,
          text: summaryText,
        }),
      });
      if (mailRes.ok) channels.push('resend');
      else deliveryErrors.push(`resend:${mailRes.status}`);
    } catch {
      deliveryErrors.push('resend:network');
    }
  }

  if (env.WEB3FORMS_ACCESS_KEY) {
    try {
      const w3Res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: env.WEB3FORMS_ACCESS_KEY,
          subject: `[${refId}] Digitelixx ${mode === 'call' ? 'Discovery Call' : 'Enquiry'} — ${name}`,
          from_name: 'Digitelixx Website',
          name,
          email,
          replyto: email,
          whatsapp,
          service,
          scheduled_slot: slotLine,
          message: brief,
        }),
      });
      if (w3Res.ok) channels.push('web3forms');
      else deliveryErrors.push(`web3forms:${w3Res.status}`);
    } catch {
      deliveryErrors.push('web3forms:network');
    }
  }

  if (deliveryErrors.length > 0 && channels.length === 0) {
    return jsonResponse(
      { ok: false, id: refId, error: 'Configured delivery endpoint failed.', deliveryErrors },
      502,
    );
  }

  return jsonResponse({
    ok: true,
    id: refId,
    delivered: channels.length > 0,
    channels,
  });
}
