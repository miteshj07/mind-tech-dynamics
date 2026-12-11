import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Quote } from 'lucide-react';
import Seo from '@/components/layout/Seo';
import SalesforceReviews from '@/components/layout/SalesforceReviews';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useContactForm } from '@/hooks/useContactForm';
import { CALENDLY_URL, useCalendly } from '@/hooks/useCalendly';

// Ranks for "Salesforce consultant" searches and is the Google Ads landing page:
// one offer (senior Salesforce help), one action (book a call or send a note).

const BookButton = ({ label = 'Book a free 30-minute call' }: { label?: string }) => (
  <a href="#book" data-cta className="btn-primary gap-2 text-base">
    {label} <ArrowRight size={18} />
  </a>
);

const problems = [
  'Salesforce is in place, but nobody on your team owns it and requests keep piling up.',
  'You need something built, such as a portal, an automation or an app, and it is beyond what your admin can do.',
  'Your other systems do not talk to Salesforce, so people re-type data or work from spreadsheets.',
];

const builds = [
  {
    title: 'Sales Cloud',
    body: 'Leads, opportunities, pipeline, reports and the automation that keeps reps out of admin work.',
  },
  {
    title: 'Service Cloud',
    body: 'Cases, queues, routing and support automation so customers get answers faster.',
  },
  {
    title: 'Experience Cloud and portals',
    body: 'Self-service portals where your customers, partners or students sign in and see their own data.',
  },
  {
    title: 'Custom apps',
    body: 'Apps built on Salesforce with Apex and Lightning Web Components, including two products of our own, DealPulse and GroundTruth.',
    link: { label: 'Salesforce development', path: '/salesforce-development' },
  },
  {
    title: 'Integrations',
    body: 'Accounting, billing, Microsoft 365 and any system with an API, connected so data moves on its own.',
    link: { label: 'QuickBooks integration', path: '/salesforce-quickbooks-integration' },
  },
  {
    title: 'AI on Salesforce',
    body: 'Agentforce agents and prompt templates, and Salesforce connected to Claude so your team can ask questions of its own data.',
    link: { label: 'Agentforce implementation', path: '/agentforce-implementation' },
  },
];

const cases = [
  {
    client: 'Lakewood University',
    title: 'Student self-service portal',
    before: 'Students emailed their coach to ask how they were doing, and coaches answered one email at a time.',
    after: 'Each student signs in to a portal on Salesforce and sees their own progress, schedule and what is due next.',
    path: '/case-studies/a-student-self-service-portal-on-a-salesforce-site',
  },
  {
    client: 'Lakewood University',
    title: 'QuickBooks Online and Salesforce, two-way',
    before: 'Tuition, scholarships and refunds were re-keyed by hand between Salesforce and QuickBooks.',
    after: 'Enrollment creates the invoice automatically, and payments, refunds and balances show on each student record.',
    path: '/case-studies/two-way-quickbooks-salesforce-integration',
  },
  {
    client: 'Adam Mesh Trading Group',
    title: 'Recurring billing inside Sales Cloud',
    before: 'Renewals were processed manually and failed card payments were never followed up.',
    after: 'Renewals run on their own across four subscription terms, and failed payments are retried automatically.',
    path: '/case-studies/automated-subscription-billing-with-chargent',
  },
];

const steps = [
  { title: 'A 30-minute call', body: 'You tell me what you need in Salesforce. I tell you plainly whether I can do it and how.' },
  { title: 'A written scope', body: 'You get the plan, a fixed price and a delivery date before any work starts.' },
  { title: 'Build, test, go live', body: 'I build in a sandbox, your team tests it with real scenarios, then it goes live. A typical integration takes 7 to 10 days.' },
];

const certifications = [
  'Salesforce Administrator',
  'Platform Developer I',
  'Platform App Builder',
  'Sales Cloud Consultant',
  'Einstein Analytics',
];

const faqs = [
  {
    q: 'What does a Salesforce consultant do?',
    a: 'A Salesforce consultant works out how Salesforce should support your business, then sets it up: the data, the screens, the automation, the reports and the connections to your other systems. Some consultants only advise. I do the building as well.',
  },
  {
    q: 'Do I need a Salesforce consultant or a Salesforce developer?',
    a: 'A consultant decides what should be built and configures Salesforce. A developer writes code for what configuration cannot do. If you are not sure, start with the problem you want solved. I do both, so you do not have to choose before the first call.',
  },
  {
    q: 'Do you charge by the hour?',
    a: 'No. The first 30-minute call is free. After that you get a written scope with a fixed price and a delivery date, and nothing starts until you agree to it.',
  },
  {
    q: 'Should I hire an independent consultant or a large consulting firm?',
    a: 'A large firm suits a rollout that needs many people at once. A senior independent consultant suits a defined piece of work, such as an integration, a portal, an automation or an org that needs sorting out, where you want to talk directly to the person building it.',
  },
  {
    q: 'How long does a Salesforce project take?',
    a: 'A typical integration takes 7 to 10 days. Bigger pieces, such as a portal or a custom app, take longer. You get the delivery date in writing before work starts.',
  },
  {
    q: 'Do you work with companies in the United States?',
    a: 'Yes. The projects on this page were delivered for US organizations, including Lakewood University in Ohio and Adam Mesh Trading Group in New York.',
  },
];

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Salesforce Consultant',
    serviceType: 'Salesforce consulting',
    provider: { '@type': 'Organization', name: 'Meet The Mind Technologies', url: 'https://www.meethemind.com/' },
    areaServed: ['United States', 'United Kingdom', 'Australia'],
    description: 'Senior Salesforce consulting and hands-on delivery: Sales Cloud, Service Cloud, Experience Cloud, custom apps, integrations and Agentforce.',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  },
];

const SalesforceConsultant = () => {
  useCalendly();
  const { handleSubmit, isSubmitting, formSuccess } = useContactForm();
  const [form, setForm] = useState({ name: '', email: '', message: '', website: '' });

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSubmit({ ...form, company: '', phone: '', service: 'Other' });
  };

  return (
    <>
      <Seo
        title="Salesforce Consultant for Hire | Meet The Mind"
        description="Hire a senior, 5x certified Salesforce consultant with 10+ years on the platform. Sales Cloud, Service Cloud, portals and integrations at a fixed price."
        canonical="/salesforce-consultant"
        jsonLd={jsonLd}
      />


      <main>
        {/* Hero */}
        <section className="bg-gradient-to-b from-brand/10 to-white pt-32 pb-14 md:pt-40 md:pb-20">
          <div className="container mx-auto px-4 max-w-3xl text-center">
            <p className="text-brand font-semibold uppercase tracking-wide text-sm mb-4">
              Salesforce consultant and developer
            </p>
            <h1 className="text-3xl md:text-5xl font-bold leading-tight text-gray-900 mb-5">
              Hire a senior Salesforce consultant who does the building too
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              Whatever you need built, fixed or connected in Salesforce, I do it myself. Sales Cloud, Service Cloud,
              Experience Cloud, custom apps, integrations and AI, with 10+ years on the platform.
            </p>
            <BookButton />
            <p className="text-sm text-gray-500 mt-4">Fixed price and date agreed before any work starts.</p>
          </div>
        </section>

        {/* Problems */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4 max-w-3xl">
            <h2 className="heading-md mb-6 text-gray-900">Is this happening in your business?</h2>
            <ul className="space-y-4">
              {problems.map((p) => (
                <li key={p} className="flex items-start gap-3 text-gray-700">
                  <CheckCircle className="text-brand shrink-0 mt-0.5" size={22} />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* What I build */}
        <section className="py-12 md:py-16 bg-gray-50">
          <div className="container mx-auto px-4 max-w-5xl">
            <h2 className="heading-md mb-8 text-gray-900">What I do in Salesforce</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {builds.map((b) => (
                <div key={b.title} className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{b.title}</h3>
                  <p className="text-gray-600">{b.body}</p>
                  {b.link && (
                    <Link to={b.link.path} className="text-brand font-semibold hover:underline inline-flex items-center gap-1 mt-3">
                      {b.link.label} <ArrowRight size={16} />
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Proof */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4 max-w-5xl">
            <h2 className="heading-md mb-8 text-gray-900">Work I have delivered for US clients</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {cases.map((c) => (
                <div key={c.title} className="rounded-xl border border-gray-100 p-6 shadow-sm">
                  <p className="text-sm font-semibold text-brand mb-1">{c.client}</p>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">{c.title}</h3>
                  <p className="text-sm text-gray-500 mb-1 font-medium">Before</p>
                  <p className="text-gray-600 mb-3">{c.before}</p>
                  <p className="text-sm text-gray-500 mb-1 font-medium">After</p>
                  <p className="text-gray-800">{c.after}</p>
                  <Link
                    to={c.path}
                    aria-label={`Read the case study: ${c.title}`}
                    className="text-brand font-semibold hover:underline inline-flex items-center gap-1 mt-4"
                  >
                    Read the case study <ArrowRight size={16} />
                  </Link>
                </div>
              ))}
            </div>

            <figure className="mt-10 bg-gray-50 rounded-xl p-6 md:p-8 max-w-3xl mx-auto">
              <Quote className="text-brand mb-3" size={28} />
              <blockquote className="text-lg text-gray-800">
                "We work extensively with Mitesh to customize Salesforce to our unique needs. He is a true expert
                and will find a solution to any problem, no matter how complex."
              </blockquote>
              <figcaption className="mt-4 text-sm text-gray-600">
                James C, VP of Marketing, Stock News Network LLC
              </figcaption>
            </figure>

            <div className="mt-6">
              <SalesforceReviews />
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-12 md:py-16 bg-gray-50">
          <div className="container mx-auto px-4 max-w-5xl">
            <h2 className="heading-md mb-8 text-gray-900">How it works</h2>
            <ol className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {steps.map((s, i) => (
                <li key={s.title} className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-brand text-white font-semibold mb-3">
                    {i + 1}
                  </span>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{s.title}</h3>
                  <p className="text-gray-600">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Who you work with */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4 max-w-3xl flex flex-col sm:flex-row items-center sm:items-start gap-6">
            <img
              src="/lovable-uploads/mitesh-jain-founder.png"
              alt="Mitesh Jain, founder of Meet The Mind Technologies"
              className="w-28 h-28 rounded-2xl object-cover object-top border-2 border-brand/20 shrink-0"
            />
            <div>
              <h2 className="heading-md text-gray-900 mb-2">You work with me, not a team of juniors</h2>
              <p className="text-gray-600 mb-4">
                I am Mitesh Jain, founder of Meet The Mind. I have built on Salesforce for more than 10 years and
                I do the building and testing myself, so the person on your call is the person doing the work.
              </p>
              <ul className="flex flex-wrap gap-2">
                {certifications.map((c) => (
                  <li key={c} className="text-sm bg-brand/10 text-gray-800 rounded-full px-3 py-1">{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="pb-12 md:pb-16">
          <div className="container mx-auto px-4 max-w-3xl">
            <h2 className="heading-md mb-8 text-gray-900">Questions people ask before hiring a Salesforce consultant</h2>
            <div className="space-y-5">
              {faqs.map((f) => (
                <div key={f.q} className="bg-gray-50 rounded-xl p-6">
                  <h3 className="font-semibold text-gray-900 mb-2">{f.q}</h3>
                  <p className="text-gray-600">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Book */}
        <section id="book" className="py-12 md:py-16 bg-gray-50 scroll-mt-20">
          <div className="container mx-auto px-4 max-w-5xl">
            <h2 className="heading-md text-gray-900 mb-2 text-center">Tell me what you need in Salesforce</h2>
            <p className="text-gray-600 text-center mb-8">
              Pick a time for a free 30-minute call, or send a short note and I will reply within one business day.
            </p>
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
              <div className="lg:col-span-3 bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <div
                  className="calendly-inline-widget"
                  data-url={`${CALENDLY_URL}?hide_event_type_details=1&hide_gdpr_banner=1`}
                  style={{ minWidth: '280px', height: '630px' }}
                />
              </div>

              <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm p-6">
                {formSuccess ? (
                  <div className="text-center py-10">
                    <CheckCircle className="text-brand mx-auto mb-4" size={40} />
                    <h3 className="text-xl font-semibold mb-2">Thank you, your note is with me</h3>
                    <p className="text-gray-600">I will reply by email within one business day.</p>
                  </div>
                ) : (
                  <form onSubmit={onSubmit} className="space-y-4">
                    <h3 className="text-xl font-semibold text-gray-900">Prefer to write?</h3>
                    {/* Honeypot: hidden from real users; bots that fill every field trip it. */}
                    <input
                      type="text"
                      name="website"
                      value={form.website}
                      onChange={onChange}
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      className="absolute -left-[9999px] w-px h-px overflow-hidden"
                    />
                    <div>
                      <label htmlFor="lp-name" className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
                      <Input id="lp-name" name="name" value={form.name} onChange={onChange} required autoComplete="name" />
                    </div>
                    <div>
                      <label htmlFor="lp-email" className="block text-sm font-medium text-gray-700 mb-1">Work email *</label>
                      <Input id="lp-email" name="email" type="email" value={form.email} onChange={onChange} required autoComplete="email" />
                    </div>
                    <div>
                      <label htmlFor="lp-message" className="block text-sm font-medium text-gray-700 mb-1">
                        What do you need help with? *
                      </label>
                      <Textarea id="lp-message" name="message" rows={4} value={form.message} onChange={onChange} required />
                    </div>
                    <button type="submit" className="btn-primary w-full" disabled={isSubmitting}>
                      {isSubmitting ? 'Sending...' : 'Send my note'}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

    </>
  );
};

export default SalesforceConsultant;
