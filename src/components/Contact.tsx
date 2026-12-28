import { useState } from 'react';
import type { Profile } from '../types';

export function Contact({ profile }: { profile: Profile }) {
  const [feedback, setFeedback] = useState('');

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setFeedback('Email address copied.');
    } catch {
      setFeedback(`Copy failed. Email me directly at ${profile.email}.`);
    }
  }

  return (
    <div className="contact-card contact-card-simple">
      <div>
        <div className="section-kicker">Contact</div>
        <h2>Looking for a backend engineer who can also ship the product?</h2>
        <p className="muted">
          I’m interested in backend, .NET, and full-stack software engineering opportunities where
          I can contribute to APIs, database-backed features, internal tools, and production web applications.
        </p>
        <p className="contact-note">
          The fastest way to reach me is by email. You can also review my LinkedIn, GitHub, or current resume.
        </p>
      </div>

      <div className="contact-action-grid" aria-label="contact options">
        <a className="contact-action primary-contact-action" href={`mailto:${profile.email}`}>
          <span>Email</span>
          <strong>{profile.email}</strong>
        </a>

        <button className="contact-action copy-contact-action" type="button" onClick={copyEmail}>
          <span>Quick action</span>
          <strong>Copy email address</strong>
        </button>

        <a className="contact-action" href={profile.linkedin} target="_blank" rel="noreferrer">
          <span>Professional profile</span>
          <strong>LinkedIn</strong>
        </a>

        <a className="contact-action" href={profile.github} target="_blank" rel="noreferrer">
          <span>Source code</span>
          <strong>GitHub</strong>
        </a>

        <a className="contact-action" href={profile.resume} target="_blank" rel="noreferrer">
          <span>Application document</span>
          <strong>Download resume</strong>
        </a>

        <a className="contact-action" href="#case-study">
          <span>Flagship work</span>
          <strong>Review DayhomeFlow</strong>
        </a>

        {feedback ? <p className="contact-feedback" role="status">{feedback}</p> : null}
      </div>
    </div>
  );
}