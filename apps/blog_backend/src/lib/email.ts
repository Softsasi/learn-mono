import { transporter } from './nodemailer.js';


export const EmailTypes = {
  VERIFICATION: 'VERIFICATION',
  PASSWORD_RESET: 'PASSWORD_RESET',
  WELCOME: 'WELCOME',
} as const;

export type EmailType =
  (typeof EmailTypes)[keyof typeof EmailTypes];



type EmailTemplate = {
  subject: string;
  text: string;
  html: string;
};

type EmailTemplateFactory<T = void> = (data: T) => EmailTemplate;

type VerificationData = {
  code: string;
};

type PasswordResetData = {
  code: string;
};

type WelcomeData = {
  firstName?: string;
};

const emailTemplates = {
  [EmailTypes.VERIFICATION]: ({
    code,
  }: VerificationData): EmailTemplate => ({
    subject: 'Verify your email address',
    text: `Your verification code is ${code}. This code will expire soon.`,
    html: `
      <h1>Verify your email address</h1>

      <p>
        Thanks for signing up. Please use the verification code below
        to verify your email address.
      </p>

      <div class="code">${code}</div>

      <p>
        If you didn't create this account, you can safely ignore this email.
      </p>
    `,
  }),

  [EmailTypes.PASSWORD_RESET]: ({
    code,
  }: PasswordResetData): EmailTemplate => ({
    subject: 'Reset your password',
    text: `Your password reset code is ${code}. If you didn't request a password reset, ignore this email.`,
    html: `
      <h1>Reset your password</h1>

      <p>
        We received a request to reset your password.
        Use the code below to continue.
      </p>

      <div class="code">${code}</div>

      <p>
        If you didn't request this, you can safely ignore this email.
      </p>
    `,
  }),

  [EmailTypes.WELCOME]: ({
    firstName,
  }: WelcomeData): EmailTemplate => ({
    subject: 'Welcome to our service',
    text: `Welcome${firstName ? `, ${firstName}` : ''}! Thanks for joining us.`,
    html: `
      <h1>
        Welcome${firstName ? `, ${firstName}` : ''}!
      </h1>

      <p>
        Thanks for joining us. Your account has been created successfully.
      </p>

      <p>
        We're happy to have you here.
      </p>
    `,
  }),
} satisfies Record<EmailType, EmailTemplateFactory<any>>;

const emailLayout = (content: string): string => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta
    name="viewport"
    content="width=device-width, initial-scale=1.0"
  />

  <style>
    body {
      margin: 0;
      padding: 0;
      background: #f4f4f5;
      font-family:
        -apple-system,
        BlinkMacSystemFont,
        "Segoe UI",
        Roboto,
        Arial,
        sans-serif;
      color: #18181b;
    }

    .wrapper {
      width: 100%;
      padding: 40px 16px;
    }

    .container {
      max-width: 560px;
      margin: 0 auto;
      padding: 32px;
      background: #ffffff;
      border-radius: 12px;
    }

    h1 {
      margin: 0 0 20px;
      font-size: 24px;
      line-height: 1.3;
    }

    p {
      margin: 0 0 16px;
      color: #52525b;
      line-height: 1.6;
    }

    .code {
      margin: 24px 0;
      padding: 16px;
      background: #f4f4f5;
      border-radius: 8px;
      text-align: center;
      font-size: 32px;
      font-weight: 700;
      letter-spacing: 8px;
      color: #18181b;
    }

    .footer {
      margin-top: 32px;
      padding-top: 20px;
      border-top: 1px solid #e4e4e7;
      font-size: 13px;
      color: #71717a;
    }
  </style>
</head>

<body>
  <div class="wrapper">
    <div class="container">
      ${content}

      <div class="footer">
        <p>
          This is an automated message. Please do not reply to this email.
        </p>
      </div>
    </div>
  </div>
</body>
</html>
`;

type SendEmailOptions =
  | {
      type: typeof EmailTypes.VERIFICATION;
      to: string;
      data: VerificationData;
    }
  | {
      type: typeof EmailTypes.PASSWORD_RESET;
      to: string;
      data: PasswordResetData;
    }
  | {
      type: typeof EmailTypes.WELCOME;
      to: string;
      data: WelcomeData;
    };





export const sendEmail = async ({
  type,
  to,
  data,
}: SendEmailOptions): Promise<void> => {
  const template = emailTemplates[type](data as never);

  await transporter.sendMail({
    from: process.env.SMTP_FROM,
    to,
    subject: template.subject,
    text: template.text,
    html: emailLayout(template.html),
  });
};
