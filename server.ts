import express from 'express';
import type { Request, Response } from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = 3000;
const isProduction = process.env.NODE_ENV === 'production';

const ALLOWED_PHOTOGRAPHY_TYPES = new Set([
  'Traditional or White Wedding',
  'Pre-Wedding or Bridal Portraits',
  'Birthday or Milestone Celebration',
  'Family Portraits',
  'Graduation and Personal Portraits',
  'Fashion, Beauty, Food or Brand Shoot',
  'Destination Wedding or Travel Shoot',
  'Other',
]);

interface EnquiryPayload {
  fullName: string;
  email: string;
  phone: string;
  photographyType: string;
  preferredDate: string;
  location: string;
  projectDetails: string;
}

function isBlockedHost(hostname: string): boolean {
  const lower = hostname.toLowerCase();
  if (
    lower === 'localhost' ||
    lower === '127.0.0.1' ||
    lower === '::1' ||
    lower === '0.0.0.0' ||
    lower === '169.254.169.254' ||
    lower.endsWith('.local') ||
    lower.endsWith('.internal')
  ) {
    return true;
  }
  const ipv4Match = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(lower);
  if (ipv4Match) {
    const a = Number(ipv4Match[1]);
    const b = Number(ipv4Match[2]);
    if (a === 10) return true;
    if (a === 127) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
  }
  return false;
}

function validateWebhookUrl(rawUrl: string): URL | null {
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return null;
    }
    if (isBlockedHost(parsed.hostname)) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function getDeliveryConfig() {
  const webhookRaw = process.env.ENQUIRY_WEBHOOK_URL?.trim() || '';
  const resendKey = process.env.RESEND_API_KEY?.trim() || '';
  const recipientEmail = process.env.ENQUIRY_RECIPIENT_EMAIL?.trim() || '';
  const senderEmail = process.env.ENQUIRY_SENDER_EMAIL?.trim() || 'onboarding@resend.dev';

  if (webhookRaw) {
    const validWebhook = validateWebhookUrl(webhookRaw);
    if (validWebhook) {
      return {
        configured: true,
        deliveryMethod: 'webhook' as const,
        webhookUrl: validWebhook.toString(),
        missingConfig: [] as string[],
      };
    }
    return {
      configured: false,
      deliveryMethod: null,
      missingConfig: ['Valid public HTTPS ENQUIRY_WEBHOOK_URL'],
    };
  }

  if (resendKey && recipientEmail) {
    return {
      configured: true,
      deliveryMethod: 'resend' as const,
      resendKey,
      recipientEmail,
      senderEmail,
      missingConfig: [] as string[],
    };
  }

  const missing: string[] = [];
  if (!webhookRaw && !resendKey) {
    missing.push('ENQUIRY_WEBHOOK_URL (or RESEND_API_KEY + ENQUIRY_RECIPIENT_EMAIL)');
  } else if (resendKey && !recipientEmail) {
    missing.push('ENQUIRY_RECIPIENT_EMAIL');
  }

  return {
    configured: false,
    deliveryMethod: null,
    missingConfig: missing,
  };
}

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isValidPhone(value: string): boolean {
  const digits = value.replace(/[^\d]/g, '');
  return /^[+\d\s().-]{7,25}$/.test(value) && digits.length >= 7;
}

function validateEnquiry(body: unknown): { valid: true; data: EnquiryPayload } | { valid: false; errors: Record<string, string> } {
  if (!body || typeof body !== 'object') {
    return { valid: false, errors: { form: 'Invalid enquiry payload.' } };
  }

  const record = body as Record<string, unknown>;
  const fullName = sanitizeText(record.fullName, 120);
  const email = sanitizeText(record.email, 160);
  const phone = sanitizeText(record.phone, 40);
  const photographyType = sanitizeText(record.photographyType, 80);
  const preferredDate = sanitizeText(record.preferredDate, 40);
  const location = sanitizeText(record.location, 140);
  const projectDetails = sanitizeText(record.projectDetails, 2500);

  const errors: Record<string, string> = {};

  if (fullName.length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  if (!isValidEmail(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!isValidPhone(phone)) {
    errors.phone = 'Please enter a valid phone or WhatsApp number.';
  }
  if (!ALLOWED_PHOTOGRAPHY_TYPES.has(photographyType)) {
    errors.photographyType = 'Please choose what you are planning.';
  }
  if (!preferredDate) {
    errors.preferredDate = 'Please choose a preferred date.';
  }
  if (location.length < 2) {
    errors.location = 'Please enter the city and country.';
  }
  if (projectDetails.length < 15) {
    errors.projectDetails = 'Please tell me a little about your wedding, celebration or shoot.';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    data: {
      fullName,
      email,
      phone,
      photographyType,
      preferredDate,
      location,
      projectDetails,
    },
  };
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '32kb' }));

  app.post('/api/enquiries', async (req: Request, res: Response) => {
    const validation = validateEnquiry(req.body);
    if (!validation.valid) {
      res.status(400).json({
        delivered: false,
        message: 'Please review the highlighted fields before submitting.',
        errors: validation.errors,
      });
      return;
    }

    const config = getDeliveryConfig();
    if (!config.configured) {
      console.warn(
        `Enquiry submission blocked: missing server delivery configuration (${config.missingConfig.join(', ')})`,
      );
      res.status(503).json({
        delivered: false,
        message:
          'Online enquiry delivery is currently unavailable. Please try again later.',
      });
      return;
    }

    const enquiry = validation.data;
    const timestamp = new Date().toISOString();

    try {
      if (config.deliveryMethod === 'webhook') {
        const response = await fetch(config.webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            source: 'nora-eze-portfolio',
            submittedAt: timestamp,
            enquiry,
          }),
        });

        if (!response.ok) {
          res.status(502).json({
            delivered: false,
            message: 'Your enquiry could not be delivered right now. Please try again shortly.',
          });
          return;
        }

        res.status(200).json({
          delivered: true,
          message: 'Thank you. Your enquiry has been sent.',
        });
        return;
      }

      if (config.deliveryMethod === 'resend') {
        const plainBody = [
          'New Photography Enquiry for Nora Eze',
          '',
          `Full Name: ${enquiry.fullName}`,
          `Email Address: ${enquiry.email}`,
          `Phone or WhatsApp: ${enquiry.phone}`,
          `What They Are Planning: ${enquiry.photographyType}`,
          `Preferred Date: ${enquiry.preferredDate}`,
          `City and Country: ${enquiry.location}`,
          '',
          'Details:',
          enquiry.projectDetails,
        ].join('\n');

        const response = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${config.resendKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: config.senderEmail,
            to: [config.recipientEmail],
            reply_to: enquiry.email,
            subject: `Enquiry: ${enquiry.photographyType}, ${enquiry.fullName}`,
            text: plainBody,
          }),
        });

        if (!response.ok) {
          res.status(502).json({
            delivered: false,
            message: 'Your enquiry could not be delivered right now. Please try again shortly.',
          });
          return;
        }

        res.status(200).json({
          delivered: true,
          message: 'Thank you. Your enquiry has been sent.',
        });
      }
    } catch {
      res.status(502).json({
        delivered: false,
        message: 'Your enquiry could not be delivered right now. Please try again shortly.',
      });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
