import { SocialLinks } from "@/components/social-links";
import { contact } from "@/data/contact";

export function ContactSection() {
  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-title">
      <div className="container section contact-panel">
        <header>
          <p className="eyebrow">Let’s connect</p>
          <h2 id="contact-title">Get in Touch</h2>
          <p className="contact-intro">{contact.description}</p>
        </header>
        <SocialLinks />
      </div>
    </section>
  );
}
