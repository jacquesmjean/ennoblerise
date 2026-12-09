import type { Metadata } from 'next';
import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import { challengeData, challengeLang } from '@/lib/challengeData';
import { challengeRules } from '@/lib/challengeRules';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const lang = challengeLang(locale);
  const r = challengeRules[lang];
  return {
    title: { absolute: `${r.title}: ${challengeData[lang].title} | EnnobleRise Global Trust` },
    description: r.heading,
    alternates: { canonical: `/${locale}/challenge/rules` },
  };
}

export default async function ChallengeRulesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: l } = await params;
  const locale = l as Locale;
  const lang = challengeLang(locale);
  const r = challengeRules[lang];
  const c = challengeData[lang];
  const other = lang === 'fr' ? 'en' : 'fr';

  return (
    <>
      <section className="horizon-strong pt-36 pb-16 text-ivory md:pt-40">
        <div className="mx-auto max-w-3xl px-5 md:px-8">
          <p className="kicker text-gold-bright">{c.title}</p>
          <h1 className="mt-5 font-display text-3xl font-semibold leading-tight md:text-5xl">{r.title}</h1>
          <p className="mt-4 font-body text-ivory/80">{r.heading}</p>
          <p className="mt-2 font-body text-sm text-ivory/60">{r.updated}</p>
        </div>
      </section>
      <section className="bg-ivory py-16 md:py-20">
        <article className="mx-auto max-w-3xl px-5 md:px-8">
          {r.sections.map((s) => (
            <div key={s.title} className="mb-9">
              <h2 className="font-display text-xl font-semibold text-navy">{s.title}</h2>
              {s.body?.map((p, i) => (
                <p key={i} className="mt-3 font-body leading-[1.8] text-ink/85">{p}</p>
              ))}
              {s.list && (
                <ul className="mt-3 space-y-2">
                  {s.list.map((item) => (
                    <li key={item} className="flex gap-3 font-body leading-[1.7] text-ink/85">
                      <span className="text-gold">✦</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
              {s.after?.map((p, i) => (
                <p key={i} className="mt-3 font-body leading-[1.8] text-ink/85">{p}</p>
              ))}
            </div>
          ))}
          <p className="mt-12 border-t border-navy/10 pt-6 font-body text-sm italic text-ink/60">{r.draftNote}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={`/${locale}/challenge#enter`} className="btn-gold">{c.ctaEnter}</Link>
            <Link href={`/${other}/challenge/rules`} className="btn-ghost-dark">
              {other === 'fr' ? 'Version française' : 'English version'}
            </Link>
          </div>
        </article>
      </section>
    </>
  );
}
