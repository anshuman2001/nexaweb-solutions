import { Resend } from 'resend';

// Lazily create the Resend client so `new Resend()` is never called at build
// time (when RESEND_API_KEY may be absent). Built on first actual use.
let _resend: Resend | null = null;
function getResend(): Resend {
  if (!_resend) {
    _resend = new Resend(process.env.RESEND_API_KEY);
  }
  return _resend;
}

export const resend = new Proxy({} as Resend, {
  get(_target, prop) {
    const client = getResend();
    const value = (client as unknown as Record<string | symbol, unknown>)[prop];
    return typeof value === 'function' ? (value as (...args: unknown[]) => unknown).bind(client) : value;
  },
});

// Sender uses the verified digiagentix.com domain so emails can be delivered
// to any recipient. Override with RESEND_FROM_EMAIL in Vercel if needed.
export const FROM_EMAIL = process.env.RESEND_FROM_EMAIL || 'DigiAgentix <noreply@digiagentix.com>';
export const OWNER_EMAIL = process.env.RESEND_OWNER_EMAIL || 'info.digiagentix@gmail.com';

export async function sendContactNotification(data: {
  name: string;
  email: string;
  phone?: string;
  service?: string;
  budget?: string;
  message: string;
}) {
  if (!process.env.RESEND_API_KEY) {
    console.error('Email NOT sent: RESEND_API_KEY is not set in environment.');
    return { success: false, error: 'RESEND_API_KEY missing' };
  }

  // Owner notification (most important) — sent independently
  try {
    await resend.emails.send({
      from: FROM_EMAIL,
      to: OWNER_EMAIL,
      subject: `New Contact: ${data.name} - ${data.service || 'General Inquiry'}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #07090f; color: #fff; padding: 32px; border-radius: 12px;">
          <h2 style="color: #2563eb; margin-bottom: 24px;">New Contact Form Submission</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 8px 0; color: #9ca3af; width: 120px;">Name:</td><td style="padding: 8px 0; font-weight: bold;">${data.name}</td></tr>
            <tr><td style="padding: 8px 0; color: #9ca3af;">Email:</td><td style="padding: 8px 0;">${data.email}</td></tr>
            <tr><td style="padding: 8px 0; color: #9ca3af;">Phone:</td><td style="padding: 8px 0;">${data.phone || 'Not provided'}</td></tr>
            <tr><td style="padding: 8px 0; color: #9ca3af;">Service:</td><td style="padding: 8px 0;">${data.service || 'Not specified'}</td></tr>
            <tr><td style="padding: 8px 0; color: #9ca3af;">Budget:</td><td style="padding: 8px 0;">${data.budget || 'Not specified'}</td></tr>
          </table>
          <div style="margin-top: 16px; padding: 16px; background: #0c0f1a; border-radius: 8px; border-left: 4px solid #2563eb;">
            <p style="color: #9ca3af; margin-bottom: 8px;">Message:</p>
            <p style="margin: 0;">${data.message}</p>
          </div>
        </div>
      `,
    });
  } catch (error) {
    console.error('Owner notification email failed:', error);
  }

  // Visitor confirmation — best-effort (needs a verified domain sender to reach arbitrary addresses)
  try {
    await resend.emails.send({
      from: FROM_EMAIL,
      to: data.email,
      subject: 'We received your inquiry - DigiAgentix',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #07090f; color: #fff; padding: 32px; border-radius: 12px;">
          <h2 style="color: #2563eb; margin-bottom: 16px;">Thank you, ${data.name}! 🙏</h2>
          <p style="color: #d1d5db; line-height: 1.6;">We've received your inquiry and will get back to you within <strong style="color: #10b981;">2 hours</strong>.</p>
          <p style="color: #d1d5db; line-height: 1.6;">In the meantime, feel free to email us at <a href="mailto:info.digiagentix@gmail.com" style="color: #10b981;">info.digiagentix@gmail.com</a> for faster response.</p>
          <div style="margin-top: 24px; padding: 20px; background: #0c0f1a; border-radius: 8px; text-align: center;">
            <p style="color: #9ca3af; margin-bottom: 12px;">Your inquiry details:</p>
            <p style="color: #fff; font-weight: bold;">${data.service || 'General Inquiry'}</p>
          </div>
          <p style="color: #6b7280; font-size: 14px; margin-top: 24px;">DigiAgentix | AI Agents & Web Design | India</p>
        </div>
      `,
    });
  } catch (error) {
    console.error('Visitor confirmation email failed (verify your domain in Resend):', error);
  }

  return { success: true };
}
