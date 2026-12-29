export type ResendPayload =
  | {
      type: 'contact';
      replyTo?: string;
      payload: {
        name: string;
        topic: string;
        reference: string;
        message: string;
      };
    }
  | {
      type: 'report';
      replyTo?: string;
      payload: {
        subjectName: string;
        questionId?: string;
        questionStemSnippet: string;
        manualReference: string;
        errorType: string;
        suggestedOption: string;
        legalReference: string;
        description: string;
      };
    };

export interface ResendSendResult {
  sent: boolean;
  emailId?: string | null;
  configured: boolean;
  error?: string;
}

function getResendApiUrl(path: string): string {
  const configuredOrigin = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.trim();
  if (configuredOrigin) {
    return `${configuredOrigin.replace(/\/+$/, '')}${path}`;
  }
  return path;
}

export async function sendViaResend(input: ResendPayload): Promise<ResendSendResult> {
  try {
    const res = await fetch(getResendApiUrl('/api/resend/send'), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(input),
    });

    const data = (await res.json().catch(() => null)) as {
      ok?: boolean;
      id?: string | null;
      configured?: boolean;
      error?: string;
    } | null;

    if (!res.ok || !data?.ok) {
      return {
        sent: false,
        configured: data?.configured ?? res.status !== 503,
        error: data?.error || 'E-posta gönderimi tamamlanamadı.',
      };
    }

    return {
      sent: true,
      emailId: data.id ?? null,
      configured: true,
    };
  } catch {
    return {
      sent: false,
      configured: true,
      error: 'Sunucu ile bağlantı kurulamadı.',
    };
  }
}
