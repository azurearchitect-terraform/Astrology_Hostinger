import nodemailer from 'nodemailer';

export interface InquiryEmailData {
  type: string; // 'Tantra' | 'Hoodoo' | 'Vastu' | 'Demonology' | 'Lead'
  name: string;
  email: string;
  phone?: string;
  interest?: string;
  service?: string;
  propertyType?: string;
  message: string;
  createdAt: string;
}

function getTransporter() {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    return null;
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });
}

export async function sendInquiryNotification(data: InquiryEmailData) {
  const transporter = getTransporter();
  if (!transporter) {
    console.log('[mail] SMTP not configured; skipping email notification', {
      type: data.type,
      name: data.name,
    });
    return { skipped: true };
  }

  const to = process.env.INQUIRY_EMAIL_TO || process.env.SMTP_USER;
  const from = process.env.SMTP_FROM || process.env.SMTP_USER;

  if (!to || !from) {
    console.log('[mail] INQUIRY_EMAIL_TO/SMTP_FROM not set; skipping email');
    return { skipped: true };
  }

  const subject = `[Tattva Sangam] New ${data.type} inquiry from ${data.name}`;

  const html = `
    <div style="font-family: Manrope, system-ui, sans-serif; line-height: 1.6; color: #e9ecf5;">
      <h2 style="color: #d9b75c;">New ${data.type} Inquiry</h2>
      <p><strong>Name:</strong> ${data.name}</p>
      <p><strong>Email:</strong> ${data.email}</p>
      ${data.phone ? `<p><strong>Phone:</strong> ${data.phone}</p>` : ''}
      ${data.interest ? `<p><strong>Interest:</strong> ${data.interest}</p>` : ''}
      ${data.service ? `<p><strong>Service:</strong> ${data.service}</p>` : ''}
      ${data.propertyType ? `<p><strong>Property Type:</strong> ${data.propertyType}</p>` : ''}
      <p><strong>Message:</strong><br/>${data.message.replace(/\n/g, '<br/>')}</p>
      <p><strong>Received:</strong> ${new Date(data.createdAt).toLocaleString()}</p>
      <hr style="border: none; border-top: 1px solid rgba(255,255,255,0.08); margin: 20px 0;" />
      <p style="font-size: 12px; color: #9aa3bd;">Tattva Sangam — inquiry notification</p>
    </div>
  `;

  const text = `
New ${data.type} Inquiry
----------------------
Name: ${data.name}
Email: ${data.email}
${data.phone ? `Phone: ${data.phone}\n` : ''}
${data.interest ? `Interest: ${data.interest}\n` : ''}
${data.service ? `Service: ${data.service}\n` : ''}
${data.propertyType ? `Property Type: ${data.propertyType}\n` : ''}
Message: ${data.message}
Received: ${new Date(data.createdAt).toLocaleString()}
  `;

  await transporter.sendMail({ from, to, subject, html, text });
  return { sent: true };
}
