import { resume } from './data';
import { Hero } from './components/Hero';
import { DayhomeFlow } from './components/DayhomeFlow';
import { Reader } from './components/Reader';
import { Work } from './components/Work';
import { Experience } from './components/Experience';
import { Contact } from './components/Contact';

export default function App() {
  return (
    <>
      <nav aria-label="Main">
        <a href="#dayhomeflow">DayhomeFlow</a>
        <a href="#work">Projects</a>
        <a href="#experience">Experience</a>
        <a href="#contact">Contact</a>
        <a href={resume} target="_blank" rel="noreferrer">Resume</a>
      </nav>
      <main>
        <Hero />
        <DayhomeFlow />
        <Reader />
        <Work />
        <Experience />
      </main>
      <Contact />
    </>
  );
}
