import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { enquirySchema, residences, copy, type Enquiry, type Language } from '@/lib/harborlux';
const initial: Enquiry = { name: '', email: '', phone: '', interest: 'General enquiry', message: '', consent: false };
export function EnquiryForm({ interest, language }: { interest: string; language: Language }) {
  const [details, setDetails] = useState<Enquiry>(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [preview, setPreview] = useState<Enquiry | null>(null);
  useEffect(() => { const parsed = enquirySchema.shape.interest.safeParse(interest); if (parsed.success) { setDetails(previous => ({ ...previous, interest: parsed.data })); setPreview(null); } }, [interest]);
  const value = details.interest;
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = enquirySchema.safeParse({ ...details, interest: value });
    if (!result.success) {
      const next: Record<string, string> = {};
      for (const issue of result.error.issues) { const key = issue.path[0]; if (typeof key === 'string' && !next[key]) next[key] = issue.message; }
      setErrors(next);
      const first = result.error.issues[0]?.path[0];
      if (typeof first === 'string') document.getElementById(`enquiry-${first}`)?.focus();
      return;
    }
    setErrors({}); setDetails(result.data); setPreview(result.data);
  };
  const error = (key: string) => errors[key] ? <span className="field-error" id={`error-${key}`}>{errors[key]}</span> : null;
  if (preview) return <div className="enquiry-success" role="status"><span className="success-icon"><Check /></span><span className="eyebrow">Your next chapter</span><h3>Your enquiry is ready.</h3><p>Thank you, {preview.name}. This is a demonstration: your details have not been sent or saved. They remain here until you leave or refresh this page.</p><dl><div><dt>Residence</dt><dd>{preview.interest}</dd></div><div><dt>Email</dt><dd>{preview.email}</dd></div>{preview.phone && <div><dt>Phone</dt><dd>{preview.phone}</dd></div>}<div><dt>Your message</dt><dd>{preview.message}</dd></div></dl><Button variant="outline" onClick={() => setPreview(null)}><ArrowLeft />Edit your enquiry</Button></div>;
  return <form className="enquiry-form" onSubmit={submit} noValidate>
    <div className="form-row"><label htmlFor="enquiry-name">Full name <span>*</span><input id="enquiry-name" autoComplete="name" required maxLength={100} value={details.name} onChange={e => setDetails({ ...details, name: e.target.value })} placeholder="Your full name" aria-invalid={!!errors['name']} aria-describedby={errors['name'] ? 'error-name' : undefined} />{error('name')}</label><label htmlFor="enquiry-email">Email address <span>*</span><input id="enquiry-email" type="email" autoComplete="email" required maxLength={255} value={details.email} onChange={e => setDetails({ ...details, email: e.target.value })} placeholder="you@example.com" aria-invalid={!!errors['email']} aria-describedby={errors['email'] ? 'error-email' : undefined} />{error('email')}</label></div>
    <div className="form-row"><label htmlFor="enquiry-phone">Phone <span className="optional">(optional)</span><input id="enquiry-phone" type="tel" autoComplete="tel" maxLength={30} value={details.phone} onChange={e => setDetails({ ...details, phone: e.target.value })} placeholder="Include country code" aria-invalid={!!errors['phone']} aria-describedby={errors['phone'] ? 'error-phone' : undefined} />{error('phone')}</label><label htmlFor="enquiry-interest">Property interest<select id="enquiry-interest" value={value} onChange={e => { const parsed = enquirySchema.shape.interest.safeParse(e.target.value); if (parsed.success) setDetails({ ...details, interest: parsed.data }); }}><option>General enquiry</option>{residences.map(r => <option key={r.id}>{r.name}</option>)}</select></label></div>
    <label htmlFor="enquiry-message">Tell us what you have in mind <span>*</span><textarea id="enquiry-message" required maxLength={2000} rows={4} value={details.message} onChange={e => setDetails({ ...details, message: e.target.value })} placeholder="Your ideal residence, a new investment, a different perspective…" aria-invalid={!!errors['message']} aria-describedby={errors['message'] ? 'error-message' : undefined} />{error('message')}</label>
    <label className="consent-label" htmlFor="enquiry-consent"><input id="enquiry-consent" type="checkbox" checked={details.consent} onChange={e => setDetails({ ...details, consent: e.target.checked })} aria-invalid={!!errors['consent']} aria-describedby={errors['consent'] ? 'error-consent' : undefined} /><span>I consent to using these details to preview my enquiry. No information will be sent.</span></label>{error('consent')}
    <div className="form-submit"><Button type="submit" variant="rose">{copy[language].submit}<ArrowUpRight /></Button><p>Demo enquiry · Not sent or stored</p></div>
  </form>;
}