import { NextRequest, NextResponse } from 'next/server';
import * as brevo from '@getbrevo/brevo';
import { z } from 'zod';
import { ContactFormRateLimit, getClientIP } from '@/lib/utils/rate-limit';
import { CLUB_CONFIG } from '@/lib/club-config';
import {
  generateSportWaitlistConfirmationEmail,
  generateSportWaitlistNotificationEmail,
} from '@/lib/utils/email-templates';
import {
  SPORT_WAITLIST_MAX_MESSAGE_LENGTH,
  SPORT_WAITLIST_MAX_NAME_LENGTH,
  SPORT_WAITLIST_MAX_TEAM_LENGTH,
  SPORT_WAITLIST_MIN_NAME_LENGTH,
  SPORT_WAITLIST_ROLE_EMAIL_LABELS,
  SPORT_WAITLIST_ROLE_IDS,
  SPORT_WAITLIST_SPORT_EMAIL_LABELS,
  SPORT_WAITLIST_SPORT_IDS,
} from '@/features/sport-warteliste/data/sport-waitlist-content';

// Waiting list for sports other than handball. Name, e-mail and at least one
// sport are required — without them the entry tells us nothing. Everything
// else mirrors the video request.
const sportWaitlistSchema = z
  .object({
    name: z
      .string()
      .min(SPORT_WAITLIST_MIN_NAME_LENGTH, 'Name is too short')
      .max(SPORT_WAITLIST_MAX_NAME_LENGTH, 'Name is too long'),
    email: z.string().email('Invalid email address'),
    sports: z
      .array(z.enum(SPORT_WAITLIST_SPORT_IDS))
      .min(1, 'Pick at least one sport')
      .max(SPORT_WAITLIST_SPORT_IDS.length),
    role: z.enum(SPORT_WAITLIST_ROLE_IDS),
    team: z
      .string()
      .max(SPORT_WAITLIST_MAX_TEAM_LENGTH, 'Team is too long')
      .optional()
      .default(''),
    message: z
      .string()
      .max(SPORT_WAITLIST_MAX_MESSAGE_LENGTH, 'Message is too long')
      .optional()
      .default(''),
    wantsToTest: z.boolean().optional().default(false),
    acceptPrivacy: z.boolean().refine((value) => value === true, {
      message: 'Privacy policy must be accepted',
    }),
    website: z.string().optional().default(''),
  })
  .refine((data) => data.website === '', {
    message: 'Spam detected',
    path: ['website'],
  });

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, sports, role, team, message, wantsToTest } =
      sportWaitlistSchema.parse(body);

    const clientIP = getClientIP(request);
    const rateLimitCheck = await ContactFormRateLimit.checkRateLimit({
      ipAddress: clientIP,
      email,
    });

    if (!rateLimitCheck.allowed) {
      return NextResponse.json(
        {
          success: false,
          code: 'rateLimited',
          error: rateLimitCheck.reason,
          retryMinutes: rateLimitCheck.retryMinutes,
          resetTime: rateLimitCheck.resetTime,
        },
        { status: 429 },
      );
    }

    const apiKey = process.env.BREVO_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        {
          success: false,
          code: 'unavailable',
          error: 'Die Warteliste ist derzeit nicht verfügbar.',
        },
        { status: 503 },
      );
    }

    const transactionalApi = new brevo.TransactionalEmailsApi();
    transactionalApi.setApiKey(
      brevo.TransactionalEmailsApiApiKeys.apiKey,
      apiKey,
    );

    const sender = {
      name: CLUB_CONFIG.display.emailSender,
      email: CLUB_CONFIG.email.noreply,
    };

    // Dedupe while keeping the order of the list.
    const sportLabels = SPORT_WAITLIST_SPORT_IDS.filter((id) =>
      sports.includes(id),
    ).map((id) => SPORT_WAITLIST_SPORT_EMAIL_LABELS[id]);
    const roleLabel = SPORT_WAITLIST_ROLE_EMAIL_LABELS[role];

    const notification = generateSportWaitlistNotificationEmail({
      name,
      email,
      team,
      sportLabels,
      roleLabel,
      wantsToTest,
      message,
    });

    const notificationEmail = new brevo.SendSmtpEmail();
    notificationEmail.sender = sender;
    notificationEmail.to = [{ email: CLUB_CONFIG.email.main }];
    notificationEmail.replyTo = { email, name };
    notificationEmail.subject = notification.subject;
    notificationEmail.htmlContent = notification.htmlContent;

    const confirmation = generateSportWaitlistConfirmationEmail({
      name,
      sportLabels,
    });

    const confirmationEmail = new brevo.SendSmtpEmail();
    confirmationEmail.sender = sender;
    confirmationEmail.to = [{ email, name }];
    confirmationEmail.replyTo = { email: CLUB_CONFIG.email.main };
    confirmationEmail.subject = confirmation.subject;
    confirmationEmail.htmlContent = confirmation.htmlContent;

    await Promise.all([
      transactionalApi.sendTransacEmail(notificationEmail),
      transactionalApi.sendTransacEmail(confirmationEmail),
    ]);

    await ContactFormRateLimit.recordSubmission({ ipAddress: clientIP, email });

    return NextResponse.json(
      { success: true, message: 'Eintrag erfolgreich gesendet' },
      { status: 200 },
    );
  } catch (error) {
    console.error('Sport waitlist error:', error);

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          success: false,
          code: 'invalidInput',
          error: 'Ungültige Eingabe',
          details: error.issues.map((issue) => ({
            field: issue.path.join('.'),
            message: issue.message,
          })),
        },
        { status: 400 },
      );
    }

    return NextResponse.json(
      {
        success: false,
        code: 'sendFailed',
        error: 'Fehler beim Senden der Anfrage',
      },
      { status: 500 },
    );
  }
}
