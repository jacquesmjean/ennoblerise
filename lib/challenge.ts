'use client';

// Voices of Love & Gratitude: entry submission.
// The video goes straight from the browser to a private Supabase Storage
// bucket (insert only, nobody outside staff can read it), then the entry row
// is written. The database checks age, guardian consent, dates and the video,
// so the rules hold even if someone skips this page.

export const CHALLENGE = {
  slug: 'voices-2027',
  opensAt: Date.parse('2026-12-14T06:00:00Z'), // Dec 14 2026, 12:00 am US Central
  closesAt: Date.parse('2027-01-21T05:59:59Z'), // Jan 20 2027, 11:59 pm US Central
  ageOn: '2027-01-20',
  minAge: 13,
  maxAge: 20,
  maxMb: Number(process.env.NEXT_PUBLIC_CHALLENGE_MAX_MB || 250),
  // 2026-12-15: the form now asks who is agreeing to the rules (the entrant, 18 to 20,
  // or a parent or guardian for an entrant under 18). The rules text itself is unchanged.
  consentVersion: 'voices-2027-rules-2026-12-15',
  countries: ['US', 'GB', 'BZ', 'HT', 'LK', 'IN', 'ZA', 'NG', 'CM'] as const,
};

export type ChallengeCountry = (typeof CHALLENGE.countries)[number];

// Who agrees to the rules: the entrant alone (18 to 20) or a parent or legal
// guardian (entrant under 18). The database refuses a choice that does not
// match the date of birth.
export type ConsentRole = 'self_adult' | 'parent_guardian';

export function yearsBetween(dob: string, on: Date): number {
  const [y, m, d] = dob.split('-').map(Number);
  if (!y || !m || !d) return NaN;
  let age = on.getUTCFullYear() - y;
  const md = (on.getUTCMonth() + 1) * 100 + on.getUTCDate();
  if (md < m * 100 + d) age -= 1;
  return age;
}

export function ageAtClose(dob: string): number {
  return yearsBetween(dob, new Date(`${CHALLENGE.ageOn}T12:00:00Z`));
}

export function isMinorToday(dob: string): boolean {
  return yearsBetween(dob, new Date()) < 18;
}

export function videoExt(file: File): 'mp4' | 'mov' | null {
  const name = file.name.toLowerCase();
  if (file.type === 'video/mp4' || name.endsWith('.mp4') || name.endsWith('.m4v')) return 'mp4';
  if (file.type === 'video/quicktime' || name.endsWith('.mov')) return 'mov';
  return null;
}

export type UploadResult = { ok: true; path: string } | { ok: false; error: string };

export function uploadVideo(
  file: File,
  entryId: string,
  onProgress: (pct: number) => void,
): Promise<UploadResult> {
  const ext = videoExt(file);
  if (!ext) return Promise.resolve({ ok: false, error: 'video_type' });
  const path = `entries/${entryId}/video.${ext}`;
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
  return new Promise((resolve) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', `${base}/storage/v1/object/challenge-videos/${path}`);
    xhr.setRequestHeader('Authorization', `Bearer ${key}`);
    xhr.setRequestHeader('apikey', key);
    xhr.setRequestHeader('Content-Type', ext === 'mov' ? 'video/quicktime' : 'video/mp4');
    xhr.setRequestHeader('x-upsert', 'false');
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) onProgress(Math.round((e.loaded / e.total) * 100));
    };
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) resolve({ ok: true, path });
      else if (xhr.status === 413 || /size|large/i.test(xhr.responseText)) resolve({ ok: false, error: 'video_too_large' });
      else resolve({ ok: false, error: 'upload_failed' });
    };
    xhr.onerror = () => resolve({ ok: false, error: 'network' });
    xhr.send(file);
  });
}

export type EntryPayload = {
  id: string;
  website: string;
  full_name: string;
  date_of_birth: string;
  country: string;
  city: string;
  email: string;
  whatsapp: string;
  language: 'en' | 'fr';
  dedicated_to: string;
  video_title: string;
  message: string;
  video_path: string | null;
  video_link: string | null;
  video_size: number | null;
  video_type: string | null;
  consent_role: ConsentRole;
  entrant_consent: boolean;
  guardian_name: string | null;
  guardian_relationship: string | null;
  guardian_contact: string | null;
  guardian_country: string | null;
  guardian_consent: boolean;
  locale: string;
};

const KNOWN = [
  'challenge_closed', 'contact_required', 'email_invalid', 'age_out_of_range',
  'consent_required', 'guardian_required', 'video_required', 'video_invalid', 'video_missing',
  'role_required', 'role_needs_parent', 'role_parent_not_needed',
];

export async function saveEntry(entry: EntryPayload): Promise<{ ok: boolean; error?: string }> {
  const { createClient } = await import('@/lib/supabase/client');
  const supabase = createClient();
  const { error } = await supabase.from('challenge_entries').insert({
    ...entry,
    consent_version: CHALLENGE.consentVersion,
    user_agent: typeof navigator !== 'undefined' ? navigator.userAgent.slice(0, 300) : null,
  });
  if (!error) return { ok: true };
  if (error.code === '23505') return { ok: false, error: 'duplicate' };
  const known = KNOWN.find((k) => error.message?.includes(k));
  return { ok: false, error: known ?? 'save_failed' };
}
