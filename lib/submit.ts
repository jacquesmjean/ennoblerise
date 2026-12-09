'use client';

// Client-side form submissions — write directly to the EnnobleRise Mission
// Control database under RLS. The anon role may INSERT only; nothing is
// readable without staff auth. Each table's trigger opens a Service Desk
// ticket and files bot traffic as spam (see the `website` honeypot).
import { createClient } from '@/lib/supabase/client';

type ActionResult = { ok: boolean; error?: string };

function clean(value: FormDataEntryValue | null, max = 2000): string {
  return String(value ?? '').trim().slice(0, max);
}

// Honeypot value, or a marker when the form was sent within 3 seconds of
// appearing (see components/forms/Honeypot). Either one files the row as spam.
function trap(formData: FormData): string {
  const filled = clean(formData.get('website'), 200);
  if (filled) return filled;
  return formData.get('t_fast') === '1' ? 'too-fast' : '';
}

export async function submitInquiry(formData: FormData): Promise<ActionResult> {
  const supabase = createClient();
  const { error } = await supabase.from('inquiries').insert({
    website: trap(formData),
    name: clean(formData.get('name'), 160),
    email: clean(formData.get('email'), 200),
    topic: clean(formData.get('topic'), 60) || 'other',
    message: clean(formData.get('message')),
    locale: clean(formData.get('locale'), 5) || 'en',
    source: clean(formData.get('source'), 40) || 'contact',
  });
  return { ok: !error, error: error?.message };
}

export async function submitJoinApplication(formData: FormData): Promise<ActionResult> {
  const supabase = createClient();
  const { error } = await supabase.from('join_applications').insert({
    website: trap(formData),
    role: clean(formData.get('role'), 40) || 'volunteer',
    name: clean(formData.get('name'), 160),
    email: clean(formData.get('email'), 200),
    country: clean(formData.get('country'), 90),
    organization: clean(formData.get('organization'), 200),
    message: clean(formData.get('message')),
    locale: clean(formData.get('locale'), 5) || 'en',
  });
  return { ok: !error, error: error?.message };
}

export async function submitPledge(formData: FormData): Promise<ActionResult> {
  const supabase = createClient();
  const amount = Number(clean(formData.get('amount'), 12));
  if (!Number.isFinite(amount) || amount <= 0 || amount > 1000000) {
    return { ok: false, error: 'Invalid amount' };
  }
  const { error } = await supabase.from('pledges').insert({
    website: trap(formData),
    donor_name: clean(formData.get('name'), 160),
    donor_email: clean(formData.get('email'), 200),
    amount,
    currency: 'USD',
    frequency: clean(formData.get('frequency'), 10) === 'monthly' ? 'monthly' : 'once',
    designation: clean(formData.get('designation'), 40) || 'greatest',
    dedication: clean(formData.get('dedication'), 300),
    note: clean(formData.get('note'), 1000),
    status: 'pledged',
    locale: clean(formData.get('locale'), 5) || 'en',
  });
  return { ok: !error, error: error?.message };
}

export async function subscribeNewsletter(formData: FormData): Promise<ActionResult> {
  const supabase = createClient();
  const email = clean(formData.get('email'), 200);
  if (!email.includes('@')) return { ok: false, error: 'Invalid email' };
  const { error } = await supabase.from('subscribers').insert({
    email,
    locale: clean(formData.get('locale'), 5) || 'en',
  });
  if (error && error.code === '23505') return { ok: true };
  return { ok: !error, error: error?.message };
}

export async function submitConciergeMessage(formData: FormData): Promise<ActionResult> {
  const supabase = createClient();
  const { error } = await supabase.from('inquiries').insert({
    website: trap(formData),
    name: clean(formData.get('name'), 160),
    email: clean(formData.get('email'), 200),
    topic: clean(formData.get('topic'), 60) || 'concierge',
    message: clean(formData.get('message')),
    locale: clean(formData.get('locale'), 5) || 'en',
    source: 'concierge',
  });
  return { ok: !error, error: error?.message };
}

export async function submitScholarshipApplication(formData: FormData): Promise<ActionResult> {
  const supabase = createClient();
  const { error } = await supabase.from('scholarship_applications').insert({
    website: trap(formData),
    name: clean(formData.get('name'), 160),
    email: clean(formData.get('email'), 200),
    phone: clean(formData.get('phone'), 40),
    country: clean(formData.get('country'), 90),
    institution: clean(formData.get('institution'), 200),
    program: clean(formData.get('program'), 200),
    education_path: clean(formData.get('education_path'), 60),
    career_vision: clean(formData.get('career_vision'), 4000),
    service: clean(formData.get('service'), 4000),
    essay: clean(formData.get('essay'), 12000),
    financial_need: clean(formData.get('financial_need'), 4000),
    locale: clean(formData.get('locale'), 5) || 'en',
  });
  return { ok: !error, error: error?.message };
}
