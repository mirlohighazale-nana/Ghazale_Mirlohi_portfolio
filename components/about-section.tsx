import Image from "next/image";
import Link from "next/link";
import { about } from "@/data/about";
import { profile } from "@/data/portfolio";
import { withBasePath } from "@/data/site-path";

export function AboutSection() {
  return (
    <section className="about-page" id="about" aria-labelledby="about-title">
      <div className="container section">
        <header className="about-intro">
          <h2 id="about-title">{about.heading}</h2>
          <p className="about-tagline">{profile.tagline}</p>
          <p className="about-description">{about.intro}</p>
          <Image className="intro-ornament" src={withBasePath("/illustrations/ornament.webp")} alt="" width={128} height={96} />
        </header>

        <div className="about-categories">
          {about.categories.map(({ title, illustration, description, degree }) => (
            <section className="about-row" key={illustration} aria-labelledby={`about-${illustration}`}>
              <div className="about-art">
                <Image
                  src={withBasePath(`/illustrations/${illustration}.webp`)}
                  alt=""
                  fill
                  sizes="(max-width: 610px) 90vw, (max-width: 960px) 42vw, 440px"
                />
              </div>
              <div className="about-category">
                <h3 id={`about-${illustration}`}>{title}</h3>
                {degree ? (
                  <div className="education-detail">
                    <h4>{degree.title}</h4>
                    <p>{degree.subject}</p>
                    <p>{degree.school}</p>
                    <p>{degree.graduation}</p>
                  </div>
                ) : <p>{description}</p>}
              </div>
            </section>
          ))}
        </div>

        <div className="actions about-actions">
          <Link className="button button-primary" href="/#projects">View projects</Link>
        </div>
      </div>
    </section>
  );
}
