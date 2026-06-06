import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

function escapeHtml(str: string): string {
    return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

export async function POST(req: Request) {
    if (!process.env.RESEND_API_KEY) {
        return NextResponse.json({ error: 'Something went wrong.' }, { status: 500 });
    }

    try {
        const { name, email, subject, message, website } = await req.json();

        // Honeypot: bots fill this field; silently succeed without sending
        if (website) return NextResponse.json({ ok: true });

        // Presence validation
        if (!name || !email || !subject || !message) {
            return NextResponse.json({ error: 'Invalid submission.' }, { status: 400 });
        }

        // Email format validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return NextResponse.json({ error: 'Invalid submission.' }, { status: 400 });
        }

        // Length validation
        if (name.length > 100 || email.length > 254 || subject.length > 200 || message.length > 5000) {
            return NextResponse.json({ error: 'Invalid submission.' }, { status: 400 });
        }

        const safeName    = escapeHtml(name);
        const safeEmail   = escapeHtml(email);
        const safeSubject = escapeHtml(subject);
        const safeMessage = escapeHtml(message);

        const { error } = await resend.emails.send({
            from: 'Folio Contact <noreply@m-bastos.com>',
            to: 'mail@m-bastos.com',
            replyTo: email,
            subject: `[Folio] ${subject} — from ${name}`,
            html: `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="margin:0;padding:0;background-color:#f8f8f8;font-family:Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f8f8f8;padding:32px 0;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color:#ffffff;border-radius:8px;overflow:hidden;">
          <tr>
            <td style="background-color:#f97316;padding:24px 32px;">
              <h1 style="margin:0;color:#ffffff;font-size:20px;font-weight:600;">New message via Folio</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:32px;">
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="padding-bottom:20px;">
                    <span style="color:#f97316;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;">From</span>
                    <p style="margin:4px 0 0;color:#1a1a1a;font-size:15px;">${safeName}</p>
                  </td>
                </tr>
                <tr>
                  <td style="padding-bottom:20px;">
                    <span style="color:#f97316;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;">Email</span>
                    <p style="margin:4px 0 0;color:#1a1a1a;font-size:15px;">${safeEmail}</p>
                  </td>
                </tr>
                <tr>
                  <td style="padding-bottom:20px;">
                    <span style="color:#f97316;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;">Subject</span>
                    <p style="margin:4px 0 0;color:#1a1a1a;font-size:15px;">${safeSubject}</p>
                  </td>
                </tr>
                <tr>
                  <td style="padding-bottom:8px;">
                    <span style="color:#f97316;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;">Message</span>
                    <p style="margin:4px 0 0;color:#1a1a1a;font-size:15px;line-height:1.6;white-space:pre-wrap;">${safeMessage}</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="background-color:#f3f4f6;padding:16px 32px;text-align:center;">
              <p style="margin:0;color:#6b7280;font-size:12px;">Reply to this email to respond directly to ${safeName}.</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
        `,
        });

        if (error) return NextResponse.json({ error: 'Something went wrong.' }, { status: 500 });

        return NextResponse.json({ ok: true });
    } catch {
        return NextResponse.json({ error: 'Something went wrong.' }, { status: 500 });
    }
}
