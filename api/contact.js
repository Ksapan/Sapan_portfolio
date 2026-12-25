import nodemailer from 'nodemailer';

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  try {
    const { topic = 'General', name = '', email = '', message = '', botcheck = '' } = req.body || {};

    // Honeypot spam protection
    if (botcheck) {
      return res.status(200).json({ success: true });
    }

    const cleanName = String(name).trim();
    const cleanEmail = String(email).trim();
    const cleanTopic = String(topic).trim() || 'General';
    const cleanMessage = String(message).trim();

    if (!cleanName || !cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail) || cleanMessage.length < 10) {
      return res.status(400).json({ success: false, message: 'Please fill in all fields properly.' });
    }

    const gmailUser = process.env.EMAIL_USER;
    const gmailPass = process.env.EMAIL_PASS;

    if (!gmailUser || !gmailPass) {
      return res.status(500).json({ success: false, message: 'Mail server credentials are not configured.' });
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: gmailUser,
        pass: gmailPass
      }
    });

    const safeName = escapeHtml(cleanName);
    const safeEmail = escapeHtml(cleanEmail);
    const safeTopic = escapeHtml(cleanTopic);
    const safeMessage = escapeHtml(cleanMessage).replace(/\n/g, '<br>');

    // 1. Admin notification email (simple white & green, SK. logo, no URLs)
    const adminMail = {
      from: `"Sapan Kumar" <${gmailUser}>`,
      to: gmailUser,
      replyTo: cleanEmail,
      subject: `[Portfolio - ${cleanTopic}] ${cleanName}`,
      html: `
        <div style="margin:0;padding:24px;background:#f7f9f8;font-family:Inter,Arial,sans-serif;color:#111827;">
          <div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;">
            <div style="height:4px;background:#16a34a;"></div>
            <div style="padding:28px;">
              <div style="font-size:22px;font-weight:800;letter-spacing:-0.03em;color:#111827;margin-bottom:20px;">
                SK<span style="color:#16a34a;">.</span>
              </div>
              <div style="font-size:12px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;color:#16a34a;margin-bottom:6px;">
                New Contact Message
              </div>
              <h2 style="margin:0 0 18px;font-size:20px;color:#111827;">${safeTopic}</h2>
              <table style="width:100%;border-collapse:collapse;font-size:14px;line-height:1.6;">
                <tr>
                  <td style="padding:6px 0;color:#6b7280;width:80px;">Name</td>
                  <td style="padding:6px 0;color:#111827;font-weight:600;">${safeName}</td>
                </tr>
                <tr>
                  <td style="padding:6px 0;color:#6b7280;">Email</td>
                  <td style="padding:6px 0;color:#16a34a;font-weight:500;">${safeEmail}</td>
                </tr>
              </table>
              <div style="margin-top:16px;padding:16px;background:#f7f9f8;border-left:3px solid #16a34a;border-radius:6px;font-size:14px;line-height:1.65;color:#1f2937;">
                ${safeMessage}
              </div>
            </div>
          </div>
        </div>
      `
    };

    // 2. User auto-reply confirmation email (simple white & green, SK. logo, no URLs)
    const userMail = {
      from: `"Sapan Kumar" <${gmailUser}>`,
      to: cleanEmail,
      subject: `Thanks for reaching out, ${cleanName}`,
      html: `
        <div style="margin:0;padding:24px;background:#f7f9f8;font-family:Inter,Arial,sans-serif;color:#111827;">
          <div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;">
            <div style="height:4px;background:#16a34a;"></div>
            <div style="padding:32px 28px;">
              <div style="font-size:22px;font-weight:800;letter-spacing:-0.03em;color:#111827;margin-bottom:20px;">
                SK<span style="color:#16a34a;">.</span>
              </div>
              <h1 style="margin:0 0 12px;font-size:22px;line-height:1.3;color:#111827;">
                Hi ${safeName}, thanks for reaching out!
              </h1>
              <p style="margin:0 0 18px;font-size:15px;line-height:1.65;color:#4b5563;">
                I have received your message regarding <strong style="color:#111827;">${safeTopic}</strong> and will get back to you within a day.
              </p>
              <div style="padding:16px 18px;background:#f7f9f8;border-left:3px solid #16a34a;border-radius:6px;margin-bottom:22px;">
                <div style="font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.08em;color:#6b7280;margin-bottom:6px;">
                  Your message
                </div>
                <div style="font-size:14px;line-height:1.6;color:#1f2937;">
                  ${safeMessage}
                </div>
              </div>
              <p style="margin:0;font-size:14px;line-height:1.6;color:#4b5563;">
                Best regards,<br>
                <strong style="color:#16a34a;font-size:15px;">Sapan Kumar</strong><br>
                Software Engineer
              </p>
            </div>
          </div>
        </div>
      `
    };

    await Promise.all([
      transporter.sendMail(adminMail),
      transporter.sendMail(userMail)
    ]);

    return res.status(200).json({ success: true, message: 'Message sent successfully.' });
  } catch (err) {
    console.error('Contact API error:', err);
    return res.status(500).json({ success: false, message: 'Failed to send email.' });
  }
}
