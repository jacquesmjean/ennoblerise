'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Honeypot from '@/components/forms/Honeypot';
import type { Locale } from '@/lib/i18n';
import { challengeData, type ChallengeLang } from '@/lib/challengeData';
import {
  CHALLENGE,
  ageAtClose,
  isMinorToday,
  saveEntry,
  uploadVideo,
  videoExt,
  type ConsentRole,
} from '@/lib/challenge';

type Phase = 'loading' | 'notOpen' | 'open' | 'closed';

function fmtDuration(sec: number) {
  const m = Math.floor(sec / 60);
  const s = Math.round(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

function newId() {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID();
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
  });
}

export default function ChallengeForm({
  lang,
  locale,
  rulesHref,
}: {
  lang: ChallengeLang;
  locale: Locale;
  rulesHref: string;
}) {
  const content = challengeData[lang];
  const f = content.form;
  const [phase, setPhase] = useState<Phase>('loading');
  const [preview, setPreview] = useState(false);
  const [dob, setDob] = useState('');
  const [role, setRole] = useState<'' | ConsentRole>('');
  const [mode, setMode] = useState<'upload' | 'link'>('upload');
  const [file, setFile] = useState<File | null>(null);
  const [fileNote, setFileNote] = useState('');
  const [fileError, setFileError] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState<'' | 'upload' | 'save'>('');
  const [pct, setPct] = useState(0);
  const [done, setDone] = useState(false);
  const idRef = useRef<string>('');
  const uploadedRef = useRef<{ id: string; path: string; name: string; size: number } | null>(null);

  useEffect(() => {
    const now = Date.now();
    const isPreview = new URLSearchParams(window.location.search).get('preview') === '1';
    setPreview(isPreview && now < CHALLENGE.opensAt);
    if (now > CHALLENGE.closesAt) setPhase('closed');
    else if (now < CHALLENGE.opensAt && !isPreview) setPhase('notOpen');
    else setPhase('open');
    idRef.current = newId();
  }, []);

  const minor = dob ? isMinorToday(dob) : false;
  const age = dob ? ageAtClose(dob) : NaN;
  const ageOut = dob && Number.isFinite(age) && (age < CHALLENGE.minAge || age > CHALLENGE.maxAge);
  // The choice of who agrees must match the date of birth. The database checks the same thing.
  const roleMismatch: '' | 'role_needs_parent' | 'role_parent_not_needed' =
    !dob || ageOut || !role
      ? ''
      : minor && role === 'self_adult'
        ? 'role_needs_parent'
        : !minor && role === 'parent_guardian'
          ? 'role_parent_not_needed'
          : '';

  function pickFile(next: File | null) {
    setFile(next);
    setFileNote('');
    setFileError('');
    uploadedRef.current = null;
    if (!next) return;
    if (!videoExt(next)) {
      setFileError(f.badType);
      return;
    }
    if (next.size > CHALLENGE.maxMb * 1024 * 1024) {
      setFileError(f.tooBig(CHALLENGE.maxMb));
      return;
    }
    const url = URL.createObjectURL(next);
    const v = document.createElement('video');
    v.preload = 'metadata';
    v.onloadedmetadata = () => {
      const d = v.duration;
      URL.revokeObjectURL(url);
      if (Number.isFinite(d) && (d < 105 || d > 195)) setFileNote(f.durationWarn(fmtDuration(d)));
    };
    v.onerror = () => URL.revokeObjectURL(url);
    v.src = url;
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    setError('');
    const fd = new FormData(e.currentTarget);
    const get = (k: string, max = 200) => String(fd.get(k) ?? '').trim().slice(0, max);

    if (ageOut) return setError(f.errors.age_out_of_range);
    if (!get('country')) return setError(f.errors.country_required);
    if (!get('email') && !get('whatsapp')) return setError(f.errors.contact_required);
    if (!role) return setError(f.errors.role_required);
    const minorNow = isMinorToday(get('date_of_birth', 10));
    if (minorNow && role === 'self_adult') return setError(f.errors.role_needs_parent);
    if (!minorNow && role === 'parent_guardian') return setError(f.errors.role_parent_not_needed);
    const asParent = role === 'parent_guardian';

    let link: string | null = null;
    if (mode === 'link') {
      link = get('video_link', 600);
      if (!/^https:\/\/\S+\.\S+/i.test(link)) return setError(f.errors.link_invalid);
    } else {
      if (!file) return setError(f.errors.video_required);
      if (fileError) return setError(fileError);
    }

    let path: string | null = null;
    if (mode === 'upload' && file) {
      const prior = uploadedRef.current;
      if (prior && prior.name === file.name && prior.size === file.size) {
        path = prior.path;
      } else {
        setBusy('upload');
        setPct(0);
        const res = await uploadVideo(file, idRef.current, setPct);
        if (!res.ok) {
          setBusy('');
          // A path already used by an earlier try: start over with a fresh id.
          idRef.current = newId();
          return setError(f.errors[res.error] ?? f.errors.upload_failed);
        }
        path = res.path;
        uploadedRef.current = { id: idRef.current, path, name: file.name, size: file.size };
      }
    }

    setBusy('save');
    const res = await saveEntry({
      id: idRef.current,
      website: get('website') || (fd.get('t_fast') === '1' ? 'too-fast' : ''),
      full_name: get('full_name', 160),
      date_of_birth: get('date_of_birth', 10),
      country: get('country', 2),
      city: get('city', 120),
      email: get('email'),
      whatsapp: get('whatsapp', 40),
      language: get('language', 2) === 'fr' ? 'fr' : 'en',
      dedicated_to: get('dedicated_to'),
      video_title: get('video_title', 160),
      message: get('message', 2000),
      video_path: path,
      video_link: link,
      video_size: mode === 'upload' && file ? file.size : null,
      video_type: mode === 'upload' && file ? file.type || videoExt(file) : null,
      consent_role: role,
      entrant_consent: !asParent && fd.get('entrant_consent') === 'on',
      guardian_name: asParent ? get('guardian_name', 160) : null,
      guardian_relationship: asParent ? get('guardian_relationship', 80) : null,
      guardian_contact: asParent ? get('guardian_contact') : null,
      guardian_country: asParent ? get('guardian_country', 90) : null,
      guardian_consent: asParent && fd.get('guardian_consent') === 'on',
      locale,
    });
    setBusy('');
    if (res.ok) {
      setDone(true);
      window.scrollTo({ top: (document.getElementById('enter')?.offsetTop ?? 0) - 100, behavior: 'smooth' });
      return;
    }
    if (res.error === 'duplicate' || res.error === 'video_missing') idRef.current = newId();
    if (res.error === 'video_missing') uploadedRef.current = null;
    setError(f.errors[res.error ?? 'save_failed'] ?? f.errors.save_failed);
  }

  if (phase === 'loading') {
    return <div className="min-h-[420px] border border-navy/15 bg-white" aria-hidden="true" />;
  }

  if (phase !== 'open' || done) {
    const [title, body] = done
      ? [f.doneTitle, f.doneBody]
      : phase === 'closed'
        ? [f.closedTitle, f.closedBody]
        : [f.notOpenTitle, f.notOpenBody];
    return (
      <div className="border border-gold/60 bg-white p-10 text-center md:p-12">
        <p className="font-display text-2xl font-semibold text-navy">{title}</p>
        <p className="mx-auto mt-4 max-w-lg font-body leading-relaxed text-ink/75">{body}</p>
        {done ? (
          <p className="mt-6 font-display text-lg italic text-gold">{f.doneShare}</p>
        ) : (
          <Link href={rulesHref} className="btn-ghost-dark mt-8 inline-flex">
            {f.rulesLink}
          </Link>
        )}
      </div>
    );
  }

  const radio = (active: boolean) =>
    `px-3.5 py-2 font-body text-[13px] transition-colors ${
      active ? 'border border-gold bg-gold/10 font-semibold text-navy' : 'border border-navy/15 text-ink/70 hover:border-gold/60'
    }`;

  return (
    <form onSubmit={onSubmit} className="relative border border-navy/15 bg-white p-7 md:p-10" noValidate={false}>
      <Honeypot />
      {preview && (
        <p className="mb-6 border border-coral/50 bg-coral/10 px-4 py-3 font-body text-sm text-navy">{f.previewNote}</p>
      )}
      <h2 className="font-display text-2xl font-semibold text-navy md:text-3xl">{f.title}</h2>
      <p className="mt-3 font-body text-[15px] leading-relaxed text-ink/70">{f.intro}</p>

      <fieldset className="mt-8" disabled={!!busy}>
        <legend className="kicker text-gold">{f.aboutYou}</legend>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="md:col-span-2">
            <label className="label text-navy/70" htmlFor="c-name">{f.fullName} *</label>
            <input id="c-name" name="full_name" required minLength={2} maxLength={160} autoComplete="name" className="field" />
          </div>
          <div>
            <label className="label text-navy/70" htmlFor="c-dob">{f.dob} *</label>
            <input
              id="c-dob"
              name="date_of_birth"
              type="date"
              required
              min="2006-01-21"
              max="2014-01-20"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              className="field"
            />
            {ageOut && <p className="mt-2 font-body text-[13px] text-coral">{f.errors.age_out_of_range}</p>}
          </div>
          <div>
            <label className="label text-navy/70" htmlFor="c-country">{f.country} *</label>
            <select id="c-country" name="country" required defaultValue="" className="field">
              <option value="" disabled>{f.countryPick}</option>
              {CHALLENGE.countries.map((c) => (
                <option key={c} value={c}>{content.countryNames[c]}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label text-navy/70" htmlFor="c-city">{f.city} *</label>
            <input id="c-city" name="city" required maxLength={120} autoComplete="address-level2" className="field" />
          </div>
          <div>
            <p className="label text-navy/70">{f.language} *</p>
            <div className="flex gap-2">
              <label className="flex cursor-pointer items-center gap-2 border border-navy/15 px-4 py-3 font-body text-sm has-[:checked]:border-gold has-[:checked]:bg-gold/10">
                <input type="radio" name="language" value="en" defaultChecked={locale !== 'fr'} className="accent-navy" /> {f.langEn}
              </label>
              <label className="flex cursor-pointer items-center gap-2 border border-navy/15 px-4 py-3 font-body text-sm has-[:checked]:border-gold has-[:checked]:bg-gold/10">
                <input type="radio" name="language" value="fr" defaultChecked={locale === 'fr'} className="accent-navy" /> {f.langFr}
              </label>
            </div>
          </div>
          <div>
            <label className="label text-navy/70" htmlFor="c-email">{f.email}</label>
            <input id="c-email" name="email" type="email" maxLength={200} autoComplete="email" className="field" />
          </div>
          <div>
            <label className="label text-navy/70" htmlFor="c-wa">{f.whatsapp}</label>
            <input id="c-wa" name="whatsapp" type="tel" maxLength={40} autoComplete="tel" placeholder="+" className="field" />
          </div>
          <p className="font-body text-[13px] italic text-ink/55 md:col-span-2">{f.contactHint}</p>
        </div>
      </fieldset>

      <fieldset className="mt-10" disabled={!!busy}>
        <legend className="kicker text-gold">{f.aboutVideo}</legend>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div>
            <label className="label text-navy/70" htmlFor="c-ded">{f.dedicatedTo} *</label>
            <input id="c-ded" name="dedicated_to" required maxLength={200} className="field" />
            <p className="mt-2 font-body text-[13px] italic text-ink/55">{f.dedicatedHint}</p>
          </div>
          <div>
            <label className="label text-navy/70" htmlFor="c-title">{f.videoTitle}</label>
            <input id="c-title" name="video_title" maxLength={160} className="field" />
          </div>
        </div>

        <p className="label mt-6 text-navy/70">{f.videoLabel} *</p>
        <div className="flex flex-wrap gap-2" role="tablist">
          <button type="button" role="tab" aria-selected={mode === 'upload'} onClick={() => setMode('upload')} className={radio(mode === 'upload')}>
            {f.uploadTab}
          </button>
          <button type="button" role="tab" aria-selected={mode === 'link'} onClick={() => setMode('link')} className={radio(mode === 'link')}>
            {f.linkTab}
          </button>
        </div>

        {mode === 'upload' ? (
          <div className="mt-4 border border-dashed border-navy/25 bg-sand/40 p-5">
            <p className="font-body text-[13px] text-ink/65">{f.fileHint(CHALLENGE.maxMb)}</p>
            <label className="btn-ghost-dark mt-4 inline-flex cursor-pointer">
              {file ? f.changeFile : f.chooseFile}
              <input
                type="file"
                accept="video/mp4,video/quicktime,.mp4,.mov,.m4v"
                className="sr-only"
                onChange={(e) => pickFile(e.target.files?.[0] ?? null)}
              />
            </label>
            {file && (
              <p className="mt-3 break-all font-body text-sm text-navy">
                {file.name} · {(file.size / 1024 / 1024).toFixed(1)} MB
              </p>
            )}
            {fileError && <p className="mt-2 font-body text-[13px] text-coral">{fileError}</p>}
            {fileNote && <p className="mt-2 font-body text-[13px] text-ink/70">{fileNote}</p>}
          </div>
        ) : (
          <div className="mt-4">
            <input name="video_link" type="url" inputMode="url" placeholder={f.linkPlaceholder} maxLength={600} className="field" />
            <p className="mt-2 font-body text-[13px] italic text-ink/55">{f.linkHint}</p>
          </div>
        )}

        <div className="mt-6">
          <label className="label text-navy/70" htmlFor="c-msg">{f.message}</label>
          <textarea id="c-msg" name="message" rows={3} maxLength={2000} className="field resize-y" />
        </div>
      </fieldset>

      <fieldset className="mt-10" disabled={!!busy}>
        <legend className="kicker text-gold">{f.agreement}</legend>
        <p className="label mt-4 text-navy/70">{f.consentRoleTitle} *</p>
        <div className="flex flex-col gap-2">
          {(['self_adult', 'parent_guardian'] as const).map((r) => (
            <label
              key={r}
              className="flex cursor-pointer items-start gap-3 border border-navy/15 px-4 py-3 font-body text-sm has-[:checked]:border-gold has-[:checked]:bg-gold/10"
            >
              <input
                type="radio"
                name="consent_role"
                value={r}
                required
                checked={role === r}
                onChange={() => setRole(r)}
                className="mt-0.5 flex-shrink-0 accent-navy"
              />
              <span>{r === 'self_adult' ? f.roleSelf : f.roleParent}</span>
            </label>
          ))}
        </div>
        {roleMismatch && (
          <p role="alert" className="mt-3 font-body text-[13px] leading-relaxed text-coral">
            {f.errors[roleMismatch]}
          </p>
        )}
      </fieldset>

      {role === 'parent_guardian' && !roleMismatch && !ageOut && (
        <fieldset className="mt-8 border-l-2 border-gold bg-sand/60 p-5 md:p-6" disabled={!!busy}>
          <legend className="sr-only">{f.guardianTitle}</legend>
          <p className="font-display text-xl font-semibold text-navy">{f.guardianTitle}</p>
          <p className="mt-2 font-body text-[14px] leading-relaxed text-ink/75">{f.guardianIntro}</p>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div>
              <label className="label text-navy/70" htmlFor="g-name">{f.guardianName} *</label>
              <input id="g-name" name="guardian_name" required maxLength={160} className="field" />
            </div>
            <div>
              <label className="label text-navy/70" htmlFor="g-rel">{f.guardianRelationship} *</label>
              <input id="g-rel" name="guardian_relationship" required maxLength={80} className="field" />
            </div>
            <div>
              <label className="label text-navy/70" htmlFor="g-contact">{f.guardianContact} *</label>
              <input id="g-contact" name="guardian_contact" required maxLength={200} className="field" />
            </div>
            <div>
              <label className="label text-navy/70" htmlFor="g-country">{f.guardianCountry}</label>
              <input id="g-country" name="guardian_country" maxLength={90} className="field" />
            </div>
          </div>
          <label className="mt-5 flex gap-3 font-body text-[13.5px] leading-relaxed text-ink/80">
            <input type="checkbox" name="guardian_consent" required className="mt-1 h-4 w-4 flex-shrink-0 accent-navy" />
            <span>
              {f.guardianConsent}{' '}
              <Link href={rulesHref} target="_blank" className="border-b border-gold/60 font-semibold text-navy hover:text-gold">
                {f.rulesLink}
              </Link>
            </span>
          </label>
        </fieldset>
      )}

      {role === 'self_adult' && !roleMismatch && (
        <label className="mt-8 flex gap-3 font-body text-[13.5px] leading-relaxed text-ink/80">
          <input type="checkbox" name="entrant_consent" required disabled={!!busy} className="mt-1 h-4 w-4 flex-shrink-0 accent-navy" />
          <span>
            {f.entrantConsent}{' '}
            <Link href={rulesHref} target="_blank" className="border-b border-gold/60 font-semibold text-navy hover:text-gold">
              {f.rulesLink}
            </Link>
          </span>
        </label>
      )}

      {error && (
        <p role="alert" className="mt-6 border border-coral/50 bg-coral/10 px-4 py-3 font-body text-sm text-navy">
          {error}
        </p>
      )}

      {busy && (
        <div className="mt-6" aria-live="polite">
          <p className="font-body text-sm text-navy">{busy === 'upload' ? f.uploading(pct) : f.saving}</p>
          {busy === 'upload' && (
            <div className="mt-2 h-1.5 bg-navy/10">
              <div className="h-1.5 bg-gold transition-all" style={{ width: `${pct}%` }} />
            </div>
          )}
        </div>
      )}

      <button type="submit" disabled={!!busy} className="btn-gold mt-8 w-full disabled:opacity-60">
        {f.submit}
      </button>
    </form>
  );
}
