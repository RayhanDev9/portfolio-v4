import { useState, type FormEvent } from 'react';
import { Send, CheckCircle2, Loader2 } from 'lucide-react';
import { profileData } from '../../data/profile';
import {
  FormContainer,
  FormTitleGroup,
  FormTitle,
  FormSubtitle,
  FormGroup,
  FormLabel,
  FormInput,
  FormSelect,
  FormTextarea,
  SubmitButton,
  SuccessAlert,
  SpinnerIcon,
} from './Contact.styles';

export function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Web Application (Next.js / React / Vue / Backend API)');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedStatus, setSubmittedStatus] = useState<'idle' | 'direct' | 'fallback'>('idle');

  const triggerMailtoFallback = () => {
    const mailSubject = `[Portfolio Inquiry] ${subject} - ${name}`;
    const mailBody = `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`;

    const mailtoUrl = `mailto:${profileData.email}?subject=${encodeURIComponent(
      mailSubject,
    )}&body=${encodeURIComponent(mailBody)}`;

    window.location.href = mailtoUrl;
    setSubmittedStatus('fallback');
    setName('');
    setEmail('');
    setMessage('');
    setTimeout(() => setSubmittedStatus('idle'), 7000);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmittedStatus('idle');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: '9211c42f-d89f-43fc-b02f-b258671752b0',
          name,
          email,
          subject: `[Portfolio Inquiry] ${subject} - ${name}`,
          message,
          from_name: 'Muhamad Rayhan Portfolio',
        }),
      });

      const result = await response.json();
      if (result.success) {
        setSubmittedStatus('direct');
        setName('');
        setEmail('');
        setMessage('');
        setTimeout(() => setSubmittedStatus('idle'), 7000);
      } else {
        // Fallback to mailto if API key limit/issue
        triggerMailtoFallback();
      }
    } catch {
      // Offline / network failure: fallback to mailto
      triggerMailtoFallback();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <FormContainer onSubmit={handleSubmit}>
      <FormTitleGroup>
        <FormTitle>Send a Direct Message</FormTitle>
        <FormSubtitle>
          Use the form below to discuss a project, role, or technical question.
        </FormSubtitle>
      </FormTitleGroup>

      {submittedStatus === 'direct' && (
        <SuccessAlert role="status">
          <CheckCircle2 size={18} />
          <span>
            Message sent. I will reply to your email address shortly.
          </span>
        </SuccessAlert>
      )}

      {submittedStatus === 'fallback' && (
        <SuccessAlert role="status">
          <CheckCircle2 size={18} />
          <span>
            Your email app opened with the message ready to send. Thanks for reaching out.
          </span>
        </SuccessAlert>
      )}

      <FormGroup>
        <FormLabel htmlFor="contact-name">Full Name</FormLabel>
        <FormInput
          id="contact-name"
          type="text"
          placeholder="Your name or company"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          disabled={isSubmitting}
        />
      </FormGroup>

      <FormGroup>
        <FormLabel htmlFor="contact-email">Email Address</FormLabel>
        <FormInput
          id="contact-email"
          type="email"
          placeholder="name@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          disabled={isSubmitting}
        />
      </FormGroup>

      <FormGroup>
        <FormLabel htmlFor="contact-subject">Inquiry Type</FormLabel>
        <FormSelect
          id="contact-subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          disabled={isSubmitting}
        >
          <option value="Web Application (Next.js / React / Vue / Backend API)">
            Web Application (Next.js / React / Vue / Backend API)
          </option>
          <option value="Landing Page & Design Implementation">
            Landing Page &amp; Design Implementation
          </option>
          <option value="Full-time / Contract / Freelance Opportunity">
            Job Opportunity (Full-time / Contract / Freelance)
          </option>
          <option value="General Technical Inquiry">
            Technical Question &amp; Other Inquiry
          </option>
        </FormSelect>
      </FormGroup>

      <FormGroup>
        <FormLabel htmlFor="contact-message">Message / Project Details</FormLabel>
        <FormTextarea
          id="contact-message"
          rows={5}
          placeholder="Share a short summary of the project, scope, timeline, or role..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          disabled={isSubmitting}
        />
      </FormGroup>

      <SubmitButton type="submit" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <SpinnerIcon>
              <Loader2 size={16} />
            </SpinnerIcon>
            <span>Sending Message...</span>
          </>
        ) : (
          <>
            <span>Send Message</span>
            <Send size={15} />
          </>
        )}
      </SubmitButton>
    </FormContainer>
  );
}
