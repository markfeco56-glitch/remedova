/**
 * REMEDOVA Configurable Email Destination & SMTP Settings
 *
 * Replace "[COMPANY_EMAIL]" or set the COMPANY_EMAIL environment variable
 * to the official REMEDOVA management recipient address.
 */
export const MAIL_CONFIG = {
  companyEmail: (process.env.COMPANY_EMAIL || "[COMPANY_EMAIL]").trim(),
  smtpHost: (process.env.SMTP_HOST || "").trim(),
  smtpPort: Number(process.env.SMTP_PORT || 587),
  smtpSecure: process.env.SMTP_SECURE === "true",
  smtpUser: (process.env.SMTP_USER || "").trim(),
  smtpPass: process.env.SMTP_PASS || "",
  fromAddress: (
    process.env.SMTP_FROM ||
    process.env.SMTP_USER ||
    "no-reply@remedova.example"
  ).trim()
};
