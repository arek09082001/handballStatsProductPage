import { useMutation } from '@tanstack/react-query';
import { apiErrorFrom } from '@/lib/api-errors';
import type {
  SportWaitlistRoleId,
  SportWaitlistSportId,
} from '@/features/sport-warteliste/data/sport-waitlist-content';

interface SportWaitlistData {
  name: string;
  email: string;
  /** At least one sport. */
  sports: SportWaitlistSportId[];
  role: SportWaitlistRoleId;
  /** Optional — squad and club. */
  team?: string;
  /** Optional — what they would want to track. */
  message?: string;
  /** Whether they would test an early version with their squad. */
  wantsToTest: boolean;
  acceptPrivacy: boolean;
  website?: string; // Honeypot field
}

interface SportWaitlistResponse {
  success: boolean;
  message?: string;
  error?: string;
  code?: string;
}

const submitSportWaitlist = async (
  data: SportWaitlistData,
): Promise<SportWaitlistResponse> => {
  const response = await fetch('/api/sport-waitlist', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw apiErrorFrom(result, 'Fehler beim Senden der Anfrage');
  }

  return result;
};

export function useSportWaitlist() {
  return useMutation({ mutationFn: submitSportWaitlist });
}
