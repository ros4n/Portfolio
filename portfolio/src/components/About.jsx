import { about } from "../data/site";

export default function About() {
  const [first, ...rest] = about;
  return (
    <section id="about" className="section">
      <div className="wrap">
        <h2 className="sr-only">About</h2>
        <p className="statement">{first}</p>
        <div className="mt-14 grid gap-6 text-[19px] leading-[31px] text-soft md:grid-cols-2 md:gap-20">
          {rest.map((para) => (
            <p key={para} className="max-w-[56ch]">{para}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
