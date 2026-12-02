import { useId, useState, type FormEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CONTACT_EMAIL } from '../../config';
import { FORM_WORDS } from '../../content/site';
import { leadDelivery, submitLead, type LeadEnv, type LeadStatus } from '../../lib/submitLead';
import { Button } from './ButtonLink';

type FieldName = 'name' | 'company' | 'email';

interface LeadFormProps {
  source: string;
  submitLabel: string;
  successText: string;
  fields?: FieldName[];
  extra?: Record<string, string>;
  layout?: 'inline' | 'stacked';
  idPrefix?: string;
  /** Overrides the delivery settings; used by tests. */
  env?: LeadEnv;
}

type State = 'idle' | 'sending' | LeadStatus;

const AUTOCOMPLETE: Record<FieldName, string> = { name: 'name', company: 'organization', email: 'email' };

const inputClass =
  'w-full min-h-11 rounded-md border border-line bg-card px-3.5 text-base text-fg placeholder:text-muted ' +
  'transition-colors duration-150 ease-out-strong focus-visible:border-cyan disabled:opacity-50 disabled:cursor-not-allowed';

/** A short request form that tells the visitor honestly what happened to their request. */
export function LeadForm({
  source,
  submitLabel,
  successText,
  fields = ['email'],
  extra,
  layout = 'stacked',
  idPrefix,
  env,
}: LeadFormProps) {
  // On the contact page itself, the note does not send the visitor to the page they are on.
  const onContactPage = useLocation().pathname === '/contact';
  const generated = useId();
  const prefix = idPrefix ?? generated;
  const [values, setValues] = useState<Record<FieldName, string>>({ name: '', company: '', email: '' });
  const [state, setState] = useState<State>('idle');
  const inline = layout === 'inline';
  const connected = (env ? leadDelivery(env) : leadDelivery()) !== 'none';
  const sending = state === 'sending';

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!connected || sending) return;
    setState('sending');
    const { status } = await submitLead(
      {
        source,
        email: values.email.trim(),
        ...(fields.includes('name') ? { name: values.name.trim() } : {}),
        ...(fields.includes('company') ? { company: values.company.trim() } : {}),
        ...(extra ? { fields: extra } : {}),
      },
      env,
    );
    if (status === 'sent') setValues({ name: '', company: '', email: '' });
    setState(status);
  };

  const message =
    !connected || state === 'not-connected'
      ? FORM_WORDS.notConnected
      : state === 'sending'
        ? FORM_WORDS.sending
        : state === 'sent'
          ? successText
          : state === 'draft'
            ? FORM_WORDS.draft
            : state === 'failed'
              ? FORM_WORDS.failed
              : '';
  const draftEmail = env?.email || CONTACT_EMAIL;
  const showContactLink = !onContactPage && (!connected || state === 'not-connected' || state === 'failed');

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <div className={inline ? 'flex flex-col gap-3 sm:flex-row' : 'space-y-4'}>
        {fields.map((field) => {
          const id = `${prefix}-${field}`;
          return (
            <div key={field} className={inline ? 'sm:flex-1' : ''}>
              <label htmlFor={id} className={inline ? 'sr-only' : 'mb-1.5 block text-sm font-medium text-fg'}>
                {FORM_WORDS[field]}
              </label>
              <input
                id={id}
                name={field}
                type={field === 'email' ? 'email' : 'text'}
                required={field === 'email' || undefined}
                autoComplete={AUTOCOMPLETE[field]}
                placeholder={inline ? FORM_WORDS[field] : undefined}
                disabled={!connected}
                value={values[field]}
                onChange={(event) => setValues((prev) => ({ ...prev, [field]: event.target.value }))}
                className={inputClass}
              />
            </div>
          );
        })}
        <Button
          type="submit"
          variant="primary"
          disabled={!connected || sending}
          className={inline ? 'sm:shrink-0' : 'w-full sm:w-auto'}
        >
          {submitLabel}
        </Button>
      </div>
      <p role="status" className="min-h-5 text-sm text-muted">
        {message}
        {state === 'draft' && draftEmail && (
          <>
            {' '}
            <a href={`mailto:${draftEmail}`} className="text-cyan underline underline-offset-4">
              {draftEmail}
            </a>
            .
          </>
        )}
        {message && showContactLink && (
          <>
            {' '}
            <Link to="/contact" className="text-cyan underline underline-offset-4">
              {FORM_WORDS.contactLink}
            </Link>
          </>
        )}
      </p>
    </form>
  );
}
