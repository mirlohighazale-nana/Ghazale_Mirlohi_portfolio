import Link from "next/link";
import { AboutSection } from "@/components/about-section";
import { ContactSection } from "@/components/contact-section";
import { ProfileArt } from "@/components/profile-art";
import { ProjectGallery } from "@/components/project-gallery";
import { SkillsSection } from "@/components/skills-section";
import { profile } from "@/data/portfolio";

export default function HomePage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero-inner">
          <div className="cover-meta">
            <p>A LITTLE OUTSIDE THE LINES</p>
            <span>2026</span>
          </div>
          <h1 id="hero-title">Portfolio</h1>
          <div className="cover-bottom">
            <div className="hero-copy" id="introduction">
              <p className="cover-byline">It’s {profile.name}</p>
              <p className="hero-intro">{profile.intro}</p>
              <div className="actions">
                <Link className="button button-primary" href="#projects">Explore My Work</Link>
                <Link className="button button-secondary" href="#about">Get to Know Me</Link>
              </div>
            </div>
            <ProfileArt />
          </div>
          <Link className="cover-scroll" href="#about">
            <span aria-hidden="true" />
            SCROLL TO EXPLORE
          </Link>
        </div>
      </section>

      <AboutSection />
      <ProjectGallery />

      <SkillsSection />

      <ContactSection />
    </main>
  );
}
