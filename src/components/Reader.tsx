import { readerLinks } from '../data';
import { Links } from './Links';

export function Reader() {
  return (
    <section className="band reader" id="reader">
      <img
        src="/assets/projects/handwriting-reader.webp"
        alt="A handwritten sign-in sheet cut into boxes, with the time or name the model read under each one. Two uncertain answers are marked in yellow."
        width={1726}
        height={998}
        loading="lazy"
      />
      <div className="split">
        <h2>It reads handwriting, too</h2>
        <div>
          <p className="intro">
            Photograph a paper sign-in sheet and DayhomeFlow types it up. The model has 5.2 million parameters and I
            trained it from scratch in PyTorch. It runs in the browser, so photos with children’s names never leave
            the phone.
          </p>
          <p>
            On 64 made-up test forms it got 1,811 of 1,984 days right. When it isn’t sure, it asks. Only 7 days were
            wrong without a warning. On the agency’s form, a second, open-source model (PP-OCRv6) double-checks the
            times.
          </p>
          <Links links={readerLinks} />
        </div>
      </div>
    </section>
  );
}
