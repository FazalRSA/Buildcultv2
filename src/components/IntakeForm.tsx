import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { BOOKING_URL, CONTACT_EMAIL } from '../config';
import { INTAKE } from '../content/methodology';
import { getPillar, pillarPath } from '../content/pillars';
import { FORM_WORDS } from '../content/site';
import { leadDelivery, submitLead, type LeadEnv, type LeadStatus } from '../lib/submitLead';
import { Button, ButtonLink } from './ui/ButtonLink';
import { GlowCard } from './ui/GlowCard';
import { PillarIcon } from './ui/PillarIcon';

/** Short error labels the content files do not carry. */
const ERRORS = {
  stage: 'Please choose the description closest to your company.',
  bottleneck: 'Please choose the problem that costs you most.',
  name: 'Please enter your name.',
  company: 'Please enter your company.',
  email: 'Please enter a work email address, such as name@company.com.',
} as const;

interface IntakeFormProps {
  /** Overrides the delivery settings; used by tests. */
  env?: LeadEnv;
  /** The calendar link. Defaults to the configured one; pass an empty string for none. */
  bookingUrl?: string;
}

type Step = 'check' | 'not-a-fit' | 'fit';
type SendState = 'idle' | 'sending' | LeadStatus;
type Errors = Partial<Record<'stage' | 'bottleneck' | 'sponsor' | 'name' | 'company' | 'email', string>>;

const fieldClass =
  'w-full min-h-11 rounded-md border border-line bg-card px-3.5 text-base text-fg placeholder:text-muted ' +
  'transition-colors duration-150 ease-out-strong focus-visible:border-cyan disabled:opacity-50 disabled:cursor-not-allowed ' +
  'aria-[invalid=true]:border-fg';

const labelClass = 'mb-1.5 block text-sm font-medium text-fg';
const errorClass = 'mt-1.5 text-sm text-fg';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className={errorClass}>
          {error}
        </p>
      )}
    </div>
  );
}

/**
 * The ideal-client filter in front of the booking step. It is a courtesy to the visitor, so they
 * learn early whether a stack audit suits them. It is not a security control: the answers are
 * unverified and anyone can pick any option.
 */
export function IntakeForm({ env, bookingUrl = BOOKING_URL }: IntakeFormProps) {
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const [step, setStep] = useState<Step>('check');
  const [stageId, setStageId] = useState('');
  const [bottleneckId, setBottleneckId] = useState('');
  const [sponsor, setSponsor] = useState(false);
  const [details, setDetails] = useState({ name: '', company: '', email: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [send, setSend] = useState<SendState>('idle');
  const [booked, setBooked] = useState(false);

  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);
  const stageRef = useRef<HTMLSelectElement>(null);
  const bottleneckRef = useRef<HTMLSelectElement>(null);
  const sponsorRef = useRef<HTMLInputElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const companyRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);

  const delivery = env ? leadDelivery(env) : leadDelivery();
  const stage = INTAKE.stages.find((item) => item.id === stageId);
  const bottleneck = INTAKE.bottlenecks.find((item) => item.id === bottleneckId);
  const sending = send === 'sending';

  // Land on the new heading when the step changes, so keyboard and screen-reader users hear the result.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step]);

  const goTo = (next: Step) => {
    setErrors({});
    setSend('idle');
    setBooked(false);
    setStep(next);
  };

  const onCheck = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found: Errors = {};
    if (!stage) found.stage = ERRORS.stage;
    if (!bottleneck) found.bottleneck = ERRORS.bottleneck;
    if (!sponsor) found.sponsor = INTAKE.sponsorError;
    setErrors(found);
    if (found.stage) return stageRef.current?.focus();
    if (found.bottleneck) return bottleneckRef.current?.focus();
    if (found.sponsor) return sponsorRef.current?.focus();
    goTo(stage?.qualifies ? 'fit' : 'not-a-fit');
  };

  const onDetails = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending || !stage || !bottleneck) return;
    const found: Errors = {};
    if (!details.name.trim()) found.name = ERRORS.name;
    if (!details.company.trim()) found.company = ERRORS.company;
    if (!EMAIL_PATTERN.test(details.email.trim())) found.email = ERRORS.email;
    setErrors(found);
    if (found.name) return nameRef.current?.focus();
    if (found.company) return companyRef.current?.focus();
    if (found.email) return emailRef.current?.focus();

    setSend('sending');
    const { status } = await submitLead(
      {
        source: 'stack-audit',
        email: details.email.trim(),
        name: details.name.trim(),
        company: details.company.trim(),
        fields: { stage: stage.label, bottleneck: bottleneck.label, sponsor: 'confirmed' },
      },
      env,
    );
    // Only open the calendar for a request that was saved or drafted. After an await some browsers
    // block a new tab anyway, so the calendar link below always stays on the page.
    if (bookingUrl && (status === 'sent' || status === 'draft')) {
      window.open(bookingUrl, '_blank', 'noopener');
    }
    setBooked(Boolean(bookingUrl));
    setSend(status);
  };

  const described = (name: string, extra?: string) =>
    [errors[name as keyof Errors] ? `${id(name)}-error` : '', extra ?? ''].filter(Boolean).join(' ') || undefined;

  const select = (
    name: 'stage' | 'bottleneck',
    ref: typeof stageRef,
    label: string,
    placeholder: string,
    value: string,
    onChange: (value: string) => void,
    options: Array<{ id: string; label: string }>,
  ) => (
    <Field id={id(name)} label={label} error={errors[name]}>
      <div className="relative">
        <select
          ref={ref}
          id={id(name)}
          name={name}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={errors[name] ? true : undefined}
          aria-describedby={described(name)}
          className={`${fieldClass} appearance-none truncate pr-10 [color-scheme:dark] ${value ? '' : 'text-muted'}`}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((option) => (
            <option key={option.id} value={option.id}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          strokeWidth={1.75}
          className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-muted"
        />
      </div>
    </Field>
  );

  if (step === 'check') {
    return (
      <form noValidate onSubmit={onCheck} className="space-y-5">
        <div className="space-y-3">
          <p className="eyebrow">{INTAKE.eyebrow}</p>
          <h2 ref={headingRef} tabIndex={-1} className="h-display text-2xl text-fg outline-none sm:text-3xl">
            {INTAKE.heading}
          </h2>
          <p className="max-w-[60ch] text-base leading-relaxed text-muted">{INTAKE.intro}</p>
        </div>
        {select('stage', stageRef, INTAKE.stageLabel, INTAKE.stagePlaceholder, stageId, setStageId, INTAKE.stages)}
        {select(
          'bottleneck',
          bottleneckRef,
          INTAKE.bottleneckLabel,
          INTAKE.bottleneckPlaceholder,
          bottleneckId,
          setBottleneckId,
          INTAKE.bottlenecks,
        )}
        <div>
          <label htmlFor={id('sponsor')} className="flex min-h-11 cursor-pointer items-start gap-3 py-2">
            <input
              ref={sponsorRef}
              id={id('sponsor')}
              name="sponsor"
              type="checkbox"
              checked={sponsor}
              onChange={(event) => setSponsor(event.target.checked)}
              aria-invalid={errors.sponsor ? true : undefined}
              aria-describedby={described('sponsor', id('sponsor-help'))}
              className="mt-0.5 size-5 shrink-0 cursor-pointer rounded-md accent-[#00dfd8] [color-scheme:dark]"
            />
            <span className="text-base leading-snug text-fg">{INTAKE.sponsorLabel}</span>
          </label>
          <p id={id('sponsor-help')} className="pl-8 text-sm leading-relaxed text-muted">
            {INTAKE.sponsorHelp}
          </p>
          {errors.sponsor && (
            <p id={id('sponsor-error')} role="alert" className={`${errorClass} pl-8`}>
              {errors.sponsor}
            </p>
          )}
        </div>
        <Button type="submit" className="w-full sm:w-auto">
          {INTAKE.checkLabel}
        </Button>
      </form>
    );
  }

  const restart = (
    <Button variant="secondary" onClick={() => goTo('check')} className="w-full sm:w-auto">
      {INTAKE.restartLabel}
    </Button>
  );

  if (step === 'not-a-fit') {
    return (
      <div className="space-y-6">
        <h2 ref={headingRef} tabIndex={-1} className="h-display text-2xl text-fg outline-none sm:text-3xl">
          {INTAKE.notAFit.title}
        </h2>
        <p className="max-w-[60ch] text-base leading-relaxed text-muted">{INTAKE.notAFit.body}</p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink to="/resources">{INTAKE.notAFit.linkLabel}</ButtonLink>
          {restart}
        </div>
      </div>
    );
  }

  // step === 'fit'; the bottleneck is always chosen by now.
  const match = getPillar(bottleneck!.pillar);
  const bookable = Boolean(bookingUrl);
  const notConnected = !bookable && delivery === 'none';
  // A calendar and nowhere to send details: there is nothing to ask for, so only the calendar is offered.
  const calendarOnly = bookable && delivery === 'none';
  const draftEmail = env?.email || CONTACT_EMAIL;
  const message =
    send === 'sending'
      ? FORM_WORDS.sending
      : send === 'sent'
        ? bookable
          ? ''
          : INTAKE.requestSent
        : send === 'draft'
          ? FORM_WORDS.draft
          : send === 'failed'
            ? FORM_WORDS.failed
            : send === 'not-connected'
              ? FORM_WORDS.notConnected
              : '';
  const contactLink = (
    <Link to="/contact" className="text-cyan underline underline-offset-4">
      {FORM_WORDS.contactLink}
    </Link>
  );

  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <h2 ref={headingRef} tabIndex={-1} className="h-display text-2xl text-fg outline-none sm:text-3xl">
          {INTAKE.fit.title}
        </h2>
        <p className="max-w-[60ch] text-base leading-relaxed text-muted">{INTAKE.fit.body}</p>
      </div>

      <div className="space-y-3">
        <p className="eyebrow">{INTAKE.fit.matchLabel}</p>
        <GlowCard to={pillarPath(match.slug)}>
          <div className="flex items-start gap-4">
            <span className="mt-0.5 text-cyan">
              <PillarIcon name={match.icon} className="size-6" />
            </span>
            <div className="min-w-0 space-y-1.5">
              <h3 className="font-display text-xl font-bold tracking-[-0.03em] text-fg">{match.name}</h3>
              <p className="text-[15px] leading-relaxed text-muted">{match.teaser}</p>
            </div>
          </div>
        </GlowCard>
      </div>

      {calendarOnly ? (
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={bookingUrl}>{INTAKE.bookLabel}</ButtonLink>
          {restart}
        </div>
      ) : notConnected ? (
        <div className="space-y-4">
          <p role="status" className="text-base text-fg">
            {FORM_WORDS.notConnected} {contactLink}
          </p>
          {restart}
        </div>
      ) : (
        <form noValidate onSubmit={onDetails} className="space-y-5">
          <h3 className="font-display text-xl font-bold tracking-[-0.03em] text-fg">{INTAKE.detailsHeading}</h3>
          <Field id={id('name')} label={FORM_WORDS.name} error={errors.name}>
            <input
              ref={nameRef}
              id={id('name')}
              name="name"
              type="text"
              required
              autoComplete="name"
              value={details.name}
              onChange={(event) => setDetails((prev) => ({ ...prev, name: event.target.value }))}
              aria-invalid={errors.name ? true : undefined}
              aria-describedby={described('name')}
              className={fieldClass}
            />
          </Field>
          <Field id={id('company')} label={FORM_WORDS.company} error={errors.company}>
            <input
              ref={companyRef}
              id={id('company')}
              name="company"
              type="text"
              required
              autoComplete="organization"
              value={details.company}
              onChange={(event) => setDetails((prev) => ({ ...prev, company: event.target.value }))}
              aria-invalid={errors.company ? true : undefined}
              aria-describedby={described('company')}
              className={fieldClass}
            />
          </Field>
          <Field id={id('email')} label={FORM_WORDS.email} error={errors.email}>
            <input
              ref={emailRef}
              id={id('email')}
              name="email"
              type="email"
              required
              autoComplete="email"
              value={details.email}
              onChange={(event) => setDetails((prev) => ({ ...prev, email: event.target.value }))}
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={described('email')}
              className={fieldClass}
            />
          </Field>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button type="submit" disabled={sending || send === 'sent'} className="w-full sm:w-auto">
              {bookable ? INTAKE.bookLabel : INTAKE.requestLabel}
            </Button>
            {restart}
          </div>
          <p role="status" className="min-h-5 text-sm text-muted">
            {message}
            {message && (send === 'failed' || send === 'not-connected') && <> {contactLink}</>}
            {send === 'draft' && draftEmail && (
              <>
                {' '}
                <a href={`mailto:${draftEmail}`} className="text-cyan underline underline-offset-4">
                  {draftEmail}
                </a>
                .
              </>
            )}
          </p>
          {booked && bookingUrl && <ButtonLink href={bookingUrl}>{INTAKE.bookLabel}</ButtonLink>}
        </form>
      )}
    </div>
  );
}

export default IntakeForm;
