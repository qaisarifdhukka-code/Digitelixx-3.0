import { useEffect, useRef, useState, type SyntheticEvent } from 'react';
import { SITE } from '../config/site';
import { PROJECT_TYPES, TIMELINE_OPTIONS, type ProjectTypeValue } from '../data/home';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState<ProjectTypeValue>('Website');
  const [timeline, setTimeline] = useState(TIMELINE_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [invalid, setInvalid] = useState({ name: false, email: false, message: false });
  const [status, setStatus] = useState<{ kind: '' | 'ok' | 'err'; text: string }>({ kind: '', text: '' });

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const msgRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const onSelectType = (e: Event) => {
      const val = (e as CustomEvent<{ value: ProjectTypeValue }>).detail?.value;
      if (val && PROJECT_TYPES.some((opt) => opt.value === val)) {
        setProjectType(val);
      }
    };
    window.addEventListener('dx:select-project-type', onSelectType);
    return () => window.removeEventListener('dx:select-project-type', onSelectType);
  }, []);

  const handleSubmit = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMsg = message.trim();
    const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

    const nextInvalid = {
      name: !trimmedName,
      email: !okEmail,
      message: !trimmedMsg,
    };
    setInvalid(nextInvalid);

    if (nextInvalid.name || nextInvalid.email || nextInvalid.message) {
      setStatus({
        kind: 'err',
        text: 'Please add your name, a valid email and a short note about your project.',
      });
      if (nextInvalid.name) nameRef.current?.focus();
      else if (nextInvalid.email) emailRef.current?.focus();
      else msgRef.current?.focus();
      return;
    }

    const subject = `New project enquiry: ${projectType}`;
    const body = `Name: ${trimmedName}\nEmail: ${trimmedEmail}\nProject type: ${projectType}\nTimeline: ${timeline}\n\n${trimmedMsg}`;
    setStatus({
      kind: 'ok',
      text: 'Thanks! Opening your email client to send this enquiry to our team.',
    });
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form className="form reveal in" id="contactForm" onSubmit={handleSubmit} noValidate>
      <div className="field-row">
        <div className={`field${invalid.name ? ' is-invalid' : ''}`}>
          <label htmlFor="f-name">Your name *</label>
          <input
            ref={nameRef}
            id="f-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Full name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (invalid.name) setInvalid((prev) => ({ ...prev, name: false }));
            }}
            required
          />
        </div>
        <div className={`field${invalid.email ? ' is-invalid' : ''}`}>
          <label htmlFor="f-email">Work email *</label>
          <input
            ref={emailRef}
            id="f-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="name@company.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (invalid.email) setInvalid((prev) => ({ ...prev, email: false }));
            }}
            required
          />
        </div>
      </div>

      <div className="field-row">
        <div className="field">
          <label htmlFor="f-type">Project type *</label>
          <select
            id="f-type"
            name="type"
            value={projectType}
            onChange={(e) => setProjectType(e.target.value as ProjectTypeValue)}
          >
            {PROJECT_TYPES.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="f-timeline">Target timeline</label>
          <select
            id="f-timeline"
            name="timeline"
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
          >
            {TIMELINE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className={`field${invalid.message ? ' is-invalid' : ''}`}>
        <label htmlFor="f-msg">Project brief *</label>
        <textarea
          ref={msgRef}
          id="f-msg"
          name="message"
          rows={2}
          placeholder="Briefly describe what you are building, core features, or reference links"
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (invalid.message) setInvalid((prev) => ({ ...prev, message: false }));
            if (msgRef.current) {
              msgRef.current.style.height = 'auto';
              msgRef.current.style.height = `${msgRef.current.scrollHeight}px`;
            }
          }}
          required
        />
      </div>

      <div className="form-foot">
        <button className="btn btn-dark" type="submit">
          Send enquiry{' '}
          <span className="arr" aria-hidden="true">
            →
          </span>
        </button>
        <span className="form-trust">Replies within 1 business day · NDA on request</span>
      </div>
      <p className={`form-note${status.kind ? ` ${status.kind}` : ''}`} id="formNote" role="status" aria-live="polite">
        {status.text}
      </p>
    </form>
  );
}
