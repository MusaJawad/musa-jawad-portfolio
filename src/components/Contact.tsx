import { useState } from 'react';
import { email, github, linkedin, resume } from '../data';

export function Contact() {
  const [note, setNote] = useState('');

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setNote('Copied');
    } catch {
      setNote('Couldn’t copy. Select the address instead.');
    }
  }

  return (
    <footer className="band contact" id="contact">
      <div className="split">
        <h2>Say hi</h2>
        <div>
          <p className="intro">
            If you’re hiring for backend, .NET or full-stack, I’d like to hear about it. Outside of work I draw pixel
            art and mess around with ideas for games, so that’s a fine reason to write too.
          </p>
          <p className="address">
            <a href={`mailto:${email}`}>{email}</a>
            <button type="button" onClick={copyEmail}>Copy</button>
            <span role="status">{note}</span>
          </p>
          <p className="links">
            <a href={resume} target="_blank" rel="noreferrer">Resume</a>
            <a href={github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
