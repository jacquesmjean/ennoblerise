import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import { challengeData, challengeLang } from '@/lib/challengeData';
import ChallengeForm from '@/components/forms/ChallengeForm';
import Reveal from '@/components/Reveal';
import ArcDivider from '@/components/ArcDivider';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const c = challengeData[challengeLang(locale)];
  return {
    title: { absolute: c.metaTitle },
    description: c.metaDescription,
    alternates: { canonical: `/${locale}/challenge` },
    openGraph: { images: ['/images/challenge-promo.jpg'], title: c.title, description: c.metaDescription },
  };
}

export default async function ChallengePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: l } = await params;
  const locale = l as Locale;
  const lang = challengeLang(locale);
  const c = challengeData[lang];
  const rulesHref = `/${locale}/challenge/rules`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: c.title,
    description: c.metaDescription,
    startDate: '2026-12-14T00:00:00-06:00',
    endDate: '2027-02-14T23:59:00-06:00',
    eventAttendanceMode: 'https://schema.org/OnlineEventAttendanceMode',
    location: { '@type': 'VirtualLocation', url: `https://ennoblerise.org/${locale}/challenge` },
    organizer: { '@type': 'NGO', name: 'EnnobleRise Global Trust', url: 'https://ennoblerise.org' },
    image: 'https://ennoblerise.org/images/challenge-promo.jpg',
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <section className="horizon-strong relative overflow-hidden pt-36 pb-32 text-ivory md:pt-40 md:pb-44">
        <Image src="/images/challenge-promo.jpg" alt="" fill priority className="object-cover opacity-30" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/90 via-navy/70 to-navy/20" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8">
          <p className="kicker animate-rise text-gold-bright">{c.kicker}</p>
          <h1
            className="mt-6 max-w-4xl animate-rise font-display text-4xl font-medium leading-tight md:text-6xl md:leading-[1.1]"
            style={{ animationDelay: '150ms' }}
          >
            {c.title}
          </h1>
          <p className="mt-6 max-w-2xl animate-rise font-body text-lg leading-relaxed text-ivory/90" style={{ animationDelay: '300ms' }}>
            {c.sub}
          </p>
          <div className="mt-10 flex animate-rise flex-wrap gap-3" style={{ animationDelay: '420ms' }}>
            <a href="#enter" className="btn-gold">{c.ctaEnter}</a>
            <Link href={rulesHref} className="btn-ghost-light">{c.ctaRules}</Link>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 z-10">
          <ArcDivider fill="#ffffff" />
        </div>
      </section>

      {/* Key facts */}
      <section className="bg-ivory py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-x-10 gap-y-8 px-5 sm:grid-cols-2 md:px-8 lg:grid-cols-3">
          {c.facts.map((fact, i) => (
            <Reveal key={fact.label} delay={i * 60}>
              <div className="border-l-2 border-gold pl-5">
                <p className="kicker text-gold">{fact.label}</p>
                <p className="mt-2 font-display text-lg leading-snug text-navy">{fact.value}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Poster to share */}
      <section className="bg-ivory pb-16 md:pb-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-12 md:px-8">
          <Reveal className="md:col-span-6 md:col-start-1">
            <div className="overflow-hidden rounded-2xl shadow-2xl ring-1 ring-navy/10">
              <Image
                src={`/images/challenge/announcement-${lang}.jpg`}
                alt={c.title}
                width={1080}
                height={1350}
                className="h-auto w-full"
                sizes="(max-width: 768px) 100vw, 36rem"
              />
            </div>
          </Reveal>
          <Reveal className="md:col-span-5 md:col-start-8" delay={120}>
            <h2 className="font-display text-3xl font-semibold text-navy">{c.shareTitle}</h2>
            <p className="mt-4 font-body leading-[1.8] text-ink/80">{c.shareBody}</p>
            <a href={`/images/challenge/announcement-${lang}.jpg`} download className="btn-ghost-dark mt-6 inline-flex">
              {c.shareCta}
            </a>
          </Reveal>
        </div>
      </section>

      {/* How it works + dates */}
      <section className="horizon py-24 text-ivory md:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 md:grid-cols-12 md:px-8">
          <div className="md:col-span-7">
            <h2 className="font-display text-3xl font-semibold text-gold-bright">{c.stepsTitle}</h2>
            <ol className="mt-8 space-y-7">
              {c.steps.map((s, i) => (
                <Reveal key={s.title} delay={i * 80}>
                  <li className="flex gap-5">
                    <span className="font-display text-3xl font-semibold text-gold-bright/80">{String(i + 1).padStart(2, '0')}</span>
                    <div>
                      <p className="font-display text-xl text-ivory">{s.title}</p>
                      <p className="mt-1.5 font-body leading-relaxed text-ivory/75">{s.body}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
          <div className="md:col-span-4 md:col-start-9">
            <h2 className="font-display text-3xl font-semibold text-gold-bright">{c.timelineTitle}</h2>
            <ul className="mt-8 space-y-5 border-l border-gold/40 pl-6">
              {c.timeline.map((t) => (
                <li key={t.date}>
                  <p className="font-body text-xs font-semibold uppercase tracking-widest text-gold-bright">{t.date}</p>
                  <p className="mt-1 font-body text-ivory/85">{t.label}</p>
                </li>
              ))}
            </ul>
            <p className="mt-10 border border-gold/40 px-4 py-3 font-body text-sm text-ivory/85">{c.noDonation}</p>
          </div>
        </div>
      </section>

      {/* Entry form */}
      <section id="enter" className="grain scroll-mt-24 bg-sand py-24 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-12 md:px-8">
          <div className="md:col-span-4">
            <Reveal>
              <h2 className="font-display text-2xl font-semibold text-navy">{c.giveTitle}</h2>
              <p className="mt-4 font-body leading-[1.8] text-ink/80">{c.giveBody}</p>
              <Link href={`/${locale}/donate`} className="btn-ghost-dark mt-6 inline-flex">{c.giveCta}</Link>
              <p className="mt-6 font-body text-sm italic text-ink/65">{c.noDonation}</p>
              <p className="mt-10 font-body text-sm text-ink/65">
                {c.questions}{' '}
                <a href="mailto:engage@ennoblerise.org" className="border-b border-gold/60 pb-0.5 font-semibold text-navy transition-colors hover:text-gold">
                  Engage@EnnobleRise.Org
                </a>
              </p>
            </Reveal>
          </div>
          <div className="md:col-span-8 md:col-start-5">
            <ChallengeForm lang={lang} locale={locale} rulesHref={rulesHref} />
          </div>
        </div>
      </section>
    </>
  );
}
