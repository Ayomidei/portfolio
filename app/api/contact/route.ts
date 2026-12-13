import { createSign, randomUUID } from 'node:crypto';

const RESEND_ENDPOINT = 'https://api.resend.com/emails';
const GOOGLE_TOKEN_ENDPOINT = 'https://oauth2.googleapis.com/token';
const GOOGLE_SHEETS_SCOPE = 'https://www.googleapis.com/auth/spreadsheets';
const MAX_BODY_BYTES = 10_000;

const projectTypes = [
  'Full-Stack Web App',
  'AI Agent & n8n Workflow Automation',
  'Custom End-to-End System',
] as const;

const budgets = [
  '$0 - $500',
  '$500 - $1,000',
  '$1,000 - $5,000',
  '$5,000 - $10,000',
  '$10,000+',
  'Not Sure Yet',
] as const;

type ContactEnquiry = {
  name: string;
  email: string;
  projectType: (typeof projectTypes)[number];
  budget: (typeof budgets)[number];
  message: string;
};

class IntegrationError extends Error {
  constructor(
    readonly integration: string,
    message: string,
  ) {
    super(message);
    this.name = 'IntegrationError';
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isOption<const Options extends readonly string[]>(
  value: string,
  options: Options,
): value is Options[number] {
  return options.some((option) => option === value);
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;',
    };
    return entities[character];
  });
}

function validateEnquiry(value: unknown): ContactEnquiry | null {
  if (!isRecord(value)) return null;

  const { name, email, projectType, budget, message } = value;
  if (
    typeof name !== 'string' ||
    typeof email !== 'string' ||
    typeof projectType !== 'string' ||
    typeof budget !== 'string' ||
    typeof message !== 'string'
  ) {
    return null;
  }

  const trimmedName = name.trim();
  const trimmedEmail = email.trim();
  const trimmedProjectType = projectType.trim();
  const trimmedBudget = budget.trim();
  const trimmedMessage = message.trim();

  if (
    trimmedName.length < 1 ||
    trimmedName.length > 100 ||
    trimmedEmail.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail) ||
    !isOption(trimmedProjectType, projectTypes) ||
    !isOption(trimmedBudget, budgets) ||
    trimmedMessage.length < 1 ||
    trimmedMessage.length > 5000
  ) {
    return null;
  }

  return {
    name: trimmedName,
    email: trimmedEmail,
    projectType: trimmedProjectType,
    budget: trimmedBudget,
    message: trimmedMessage,
  };
}

function requiredEnv(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new IntegrationError('configuration', `Missing required environment variable: ${name}`);
  }
  return value;
}

async function getGoogleAccessToken(): Promise<string> {
  const serviceAccountEmail = requiredEnv('GOOGLE_SERVICE_ACCOUNT_EMAIL');
  const privateKey = requiredEnv('GOOGLE_PRIVATE_KEY').replace(/\\n/g, '\n');
  const issuedAt = Math.floor(Date.now() / 1000);
  const header = Buffer.from(JSON.stringify({ alg: 'RS256', typ: 'JWT' })).toString('base64url');
  const claimSet = Buffer.from(
    JSON.stringify({
      iss: serviceAccountEmail,
      scope: GOOGLE_SHEETS_SCOPE,
      aud: GOOGLE_TOKEN_ENDPOINT,
      iat: issuedAt,
      exp: issuedAt + 3600,
    }),
  ).toString('base64url');
  const unsignedToken = `${header}.${claimSet}`;
  const signer = createSign('RSA-SHA256');
  signer.update(unsignedToken);
  signer.end();
  const assertion = `${unsignedToken}.${signer.sign(privateKey, 'base64url')}`;
  const response = await fetch(GOOGLE_TOKEN_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion,
    }),
    signal: AbortSignal.timeout(10_000),
  });

  const result: unknown = await response.json();
  if (!response.ok || !isRecord(result) || typeof result.access_token !== 'string') {
    throw new IntegrationError('Google Sheets', 'Could not authorize the Google Sheets request.');
  }
  return result.access_token;
}

async function appendToGoogleSheet(enquiry: ContactEnquiry): Promise<void> {
  const spreadsheetId = requiredEnv('GOOGLE_SHEET_ID');
  const sheetName = process.env.GOOGLE_SHEET_NAME?.trim() || 'Leads';
  const range = `'${sheetName.replace(/'/g, "''")}'!A:G`;
  const accessToken = await getGoogleAccessToken();
  const url = new URL(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}/values/${encodeURIComponent(range)}:append`,
  );
  url.searchParams.set('valueInputOption', 'RAW');
  url.searchParams.set('insertDataOption', 'INSERT_ROWS');

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      values: [[
        randomUUID(),
        new Date().toISOString(),
        enquiry.name,
        enquiry.email,
        enquiry.projectType,
        enquiry.budget,
        enquiry.message,
      ]],
    }),
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok) {
    throw new IntegrationError('Google Sheets', 'Could not save the enquiry to Google Sheets.');
  }
}

async function sendEmail(
  to: string,
  subject: string,
  text: string,
  replyTo?: string,
  html?: string,
): Promise<void> {
  const response = await fetch(RESEND_ENDPOINT, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${requiredEnv('RESEND_API_KEY')}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: requiredEnv('CONTACT_FROM_EMAIL'),
      to: [to],
      subject,
      text,
      ...(html ? { html } : {}),
      ...(replyTo ? { reply_to: replyTo } : {}),
    }),
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok) {
    throw new IntegrationError('Resend', 'Could not send a contact form email.');
  }
}

async function processEnquiry(enquiry: ContactEnquiry): Promise<void> {
  const notificationEmail = requiredEnv('CONTACT_NOTIFICATION_EMAIL');
  const cleanName = enquiry.name.replace(/[\r\n]/g, ' ');

  const results = await Promise.allSettled([
    appendToGoogleSheet(enquiry),
    sendEmail(
      enquiry.email,
      'Project Scope Received — New Raven Technologies',
      `Hi ${enquiry.name},\n\nThanks for getting in touch. Your project enquiry has been received, and I will review it and get back to you soon.\n\nBest,\nAkinwande Daniel\nNew Raven Technologies`,
      undefined,
      `<div style="background-color: #09090b; color: #f4f4f5; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; padding: 40px 20px;">
  <div style="max-width: 560px; margin: 0 auto; background-color: #121215; border: 1px solid #27272a; border-radius: 12px; padding: 32px;">
    
    <div style="font-size: 12px; font-family: monospace; letter-spacing: 0.08em; color: #38bdf8; text-transform: uppercase; margin-bottom: 16px;">
      ● INTAKE_QUEUE // SCOPE_LOGGED
    </div>

    <h1 style="font-size: 22px; font-weight: 600; color: #ffffff; margin: 0 0 16px 0;">
      We’ve received your project specs, ${escapeHtml(enquiry.name)}.
    </h1>

    <p style="font-size: 15px; line-height: 1.6; color: #a1a1aa; margin: 0 0 16px 0;">
      Thanks for reaching out to <strong style="color: #e4e4e7;">New Raven Technologies</strong>. Your submission is in our intake queue, and I am currently reviewing your requirements and technical scope.
    </p>

    <p style="font-size: 15px; line-height: 1.6; color: #a1a1aa; margin: 0 0 24px 0;">
      I’ll get back to you soon with initial thoughts and next steps. If you have any additional documentation, links, or context to share before then, simply reply to this email.
    </p>

    <div style="border-top: 1px solid #27272a; padding-top: 20px; margin-top: 24px;">
      <p style="font-size: 14px; font-weight: 600; color: #ffffff; margin: 0;">
        Akinwande Daniel
      </p>
      <p style="font-size: 13px; color: #71717a; margin: 4px 0 12px 0;">
        Founder & Lead Systems Architect — New Raven Technologies
      </p>
      <a href="https://newraventech.com" style="font-size: 13px; color: #38bdf8; text-decoration: none;">
        newraventech.com →
      </a>
    </div>

  </div>
</div>
`,
    ),
    sendEmail(
      notificationEmail,
      `New portfolio enquiry from ${cleanName}`,
      `A new contact form enquiry was submitted.\n\nName: ${enquiry.name}\nEmail: ${enquiry.email}\nProject type: ${enquiry.projectType}\nBudget: ${enquiry.budget}\n\nMessage:\n${enquiry.message}`,
      enquiry.email,
    ),
  ]);

  const failures = results.flatMap((result) =>
    result.status === 'rejected' ? [result.reason] : [],
  );
  if (failures.length > 0) {
    const integrations = failures.map((error) =>
      error instanceof IntegrationError ? error.integration : 'unknown integration',
    );
    console.error('Contact enquiry processing failed:', integrations, failures);
    throw new IntegrationError(
      integrations.join(', '),
      'One or more enquiry notifications could not be completed.',
    );
  }
}

export async function POST(request: Request) {
  if (!request.headers.get('content-type')?.includes('application/json')) {
    return Response.json({ error: 'Send the enquiry as JSON.' }, { status: 415 });
  }

  const body = await request.text();
  if (Buffer.byteLength(body, 'utf8') > MAX_BODY_BYTES) {
    return Response.json({ error: 'The enquiry is too large.' }, { status: 413 });
  }

  let payload: unknown;
  try {
    payload = JSON.parse(body);
  } catch {
    return Response.json({ error: 'The request body must be valid JSON.' }, { status: 400 });
  }

  const enquiry = validateEnquiry(payload);
  if (!enquiry) {
    return Response.json({ error: 'Please check the enquiry details and try again.' }, { status: 400 });
  }

  try {
    await processEnquiry(enquiry);
    return Response.json({ message: 'Your enquiry was sent successfully.' });
  } catch (error) {
    if (error instanceof IntegrationError && error.integration === 'configuration') {
      console.error(error.message);
      return Response.json(
        { error: 'The contact form is temporarily unavailable. Please try again later.' },
        { status: 503 },
      );
    }

    console.error('Contact enquiry request failed:', error);
    return Response.json(
      { error: 'We could not complete your enquiry. Please try again later.' },
      { status: 502 },
    );
  }
}
