import { dayhomeflowLinks } from '../data';
import { DemoVideo } from './DemoVideo';
import { Links } from './Links';

export function DayhomeFlow() {
  return (
    <section className="band dayhomeflow" id="dayhomeflow">
      <div className="split">
        <h2>DayhomeFlow</h2>
        <div>
          <p className="intro">
            A dayhome is childcare run out of someone’s house. Every month the provider has to copy each child’s hours
            onto their agency’s Excel form. DayhomeFlow records the hours as kids come and go, then fills in the form.
            For now it works with one Calgary agency’s form.
          </p>
          <Links links={dayhomeflowLinks} />
        </div>
      </div>

      <div className="demos">
        <figure className="phone">
          <DemoVideo
            src="/assets/videos/dayhomeflow-tap.mp4"
            poster="/assets/projects/dayhomeflow-tap.webp"
            label="Marking a child as dropped off"
            width={600}
            height={1298}
          />
          <figcaption>Tap when a child arrives or leaves.</figcaption>
        </figure>
        <figure className="phone">
          <DemoVideo
            src="/assets/videos/dayhomeflow-fix.mp4"
            poster="/assets/projects/dayhomeflow-fix.webp"
            label="Fixing a missing time before sending the invoice"
            width={600}
            height={1298}
          />
          <figcaption>It catches a missing time before the invoice goes out.</figcaption>
        </figure>
        <figure className="laptop">
          <DemoVideo
            src="/assets/videos/dayhomeflow-send.mp4"
            poster="/assets/projects/dayhomeflow-send.webp"
            label="Downloading the finished Excel invoice"
            width={1600}
            height={986}
          />
          <figcaption>The download is the agency’s own form, already filled in. The names shown are made up.</figcaption>
          <div className="how">
            <h3>How it’s built</h3>
            <ul>
              <li>The API is ASP.NET Core and Entity Framework Core on PostgreSQL. It runs in Docker on Render.</li>
              <li>The app is React and TypeScript on Vercel.</li>
              <li>Every query is limited to the signed-in provider, so nobody can see another dayhome’s children.</li>
              <li>Invoices are written into the real Excel template with ClosedXML, which keeps the agency’s layout.</li>
              <li>I use AI tools to help build it. I decide what gets built, and I check the code before it goes live.</li>
            </ul>
          </div>
        </figure>
      </div>
    </section>
  );
}
