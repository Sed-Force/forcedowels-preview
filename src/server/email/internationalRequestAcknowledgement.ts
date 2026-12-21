import { escapeHtml } from '@/server/email';

export interface InternationalAcknowledgementData {
  contactName: string;
  businessName: string;
  /** Human-readable order lines, e.g. "8mm × 38mm bulk 5,000; 6mm × 30mm kit ×3". */
  orderSummary: string;
  deliveryAddress: string;
  taxId: string;
  notes?: string;
  /** Address the customer can reach us at (also used as the reply-to). */
  supportEmail: string;
  supportPhone: string;
  brandBlue: string;
  logoUrl: string;
  logoHeight: number;
}

const nl2br = (value: string) => escapeHtml(value).replace(/\n/g, '<br/>');

/** "We got your international request" e-mail sent to the customer (no payment has been taken). */
export function buildInternationalRequestAcknowledgement(data: InternationalAcknowledgementData) {
  const esc = escapeHtml;
  const subject = 'We received your international order request';
  const preheader = 'Our team will email your shipping quote and a secure payment link within 1–3 business days.';
  const greeting = data.contactName.trim() ? `Hi ${data.contactName.trim()},` : 'Hello,';

  const text = [
    greeting,
    '',
    'Thank you for your international order request. We have received it and our team is working on your shipping quote.',
    '',
    'WHAT HAPPENS NEXT',
    '1. We prepare a shipping quote with our international carrier.',
    '2. Within 1-3 business days we email you the quote and a secure payment link.',
    '3. Once you pay through that link, we process your order.',
    '',
    'You have not been charged.',
    '',
    'YOUR REQUEST',
    `Order: ${data.orderSummary}`,
    `Business: ${data.businessName}`,
    `Tax ID: ${data.taxId}`,
    'Delivery address:',
    data.deliveryAddress,
    data.notes ? `\nNotes: ${data.notes}` : null,
    '',
    `Something not right? Reply to this email or call ${data.supportPhone}.`,
    '',
    'Force Dowel Company',
  ].filter((line) => line !== null).join('\n');

  const row = (label: string, value: string) => `
        <tr>
          <td style="width:34%; padding:10px 12px; border:1px solid #e5e7eb; background:#f0f4ff; vertical-align:top;"><strong>${label}</strong></td>
          <td style="padding:10px 12px; border:1px solid #e5e7eb; vertical-align:top;">${value}</td>
        </tr>`;

  const html = `
  <div style="font-family:system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif; background:#f7f7f7; padding:24px;">
    <span style="display:none; max-height:0; overflow:hidden; opacity:0;">${esc(preheader)}</span>
    <div style="max-width:600px; margin:0 auto; background:#ffffff; border:1px solid #e5e7eb; border-radius:12px; overflow:hidden;">

      <table width="100%" cellpadding="0" cellspacing="0" role="presentation">
        <tr>
          <td style="padding:16px 20px; background:${data.brandBlue}; color:#ffffff; font-size:18px; font-weight:700; line-height:1.2;">
            We received your request
          </td>
          <td align="right" style="padding:10px 20px; background:${data.brandBlue};">
            <img src="${esc(data.logoUrl)}" height="${data.logoHeight}" alt="Force Dowels" style="display:block; border:0; height:${data.logoHeight}px; width:auto;">
          </td>
        </tr>
      </table>

      <div style="padding:20px; font-size:15px; line-height:1.55; color:#111827;">
        <p style="margin:0 0 12px 0;">${esc(greeting)}</p>
        <p style="margin:0 0 16px 0;">Thank you for your international order request. We have received it and our team is working on your shipping quote.</p>

        <h3 style="margin:0 0 8px 0; font-size:16px; color:${data.brandBlue};">What happens next</h3>
        <ol style="margin:0 0 16px 0; padding-left:20px;">
          <li>We prepare a shipping quote with our international carrier.</li>
          <li>Within <strong>1–3 business days</strong> we email you the quote and a secure payment link.</li>
          <li>Once you pay through that link, we process your order.</li>
        </ol>
        <p style="margin:0 0 20px 0; padding:10px 12px; background:#ecfdf5; border-left:4px solid #10b981; font-size:14px; color:#065f46;">
          <strong>You have not been charged.</strong>
        </p>

        <h3 style="margin:0 0 12px 0; font-size:16px; color:${data.brandBlue};">Your request</h3>
        <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="table-layout:fixed; border-collapse:separate; border-spacing:0; font-size:14px; margin-bottom:20px; word-break:break-word;">
          ${row('Order', esc(data.orderSummary))}
          ${row('Business', esc(data.businessName))}
          ${row('Tax ID', esc(data.taxId))}
          ${row('Delivery address', nl2br(data.deliveryAddress))}
          ${data.notes ? row('Notes', nl2br(data.notes)) : ''}
        </table>

        <p style="margin:0; font-size:14px;">
          Something not right? Just reply to this email or call ${esc(data.supportPhone)}.
        </p>
      </div>

      <div style="padding:12px 20px; color:#6b7280; font-size:12px; border-top:1px solid #e5e7eb;">
        Force Dowel Company · <a href="mailto:${esc(data.supportEmail)}" style="color:#6b7280;">${esc(data.supportEmail)}</a>
      </div>
    </div>
  </div>`;

  return { subject, text, html };
}
