import { Mail } from "lucide-react";
import { contact } from "@/data/contact";
import { withBasePath } from "@/data/site-path";

export function SocialLinks({ compact = false }: { compact?: boolean }) {
  return (
    <ul className={compact ? "footer-socials" : "contact-socials"} aria-label="Contact links" role="list">
      {contact.socials.map(({ name, href, icon }) => (
        <li key={name}>
          <a className="social-link" href={href} target="_blank" rel="noopener noreferrer">
            <span className="social-icon" aria-hidden="true">
              <span className="social-mark" style={{ maskImage: `url(${withBasePath(`/social-icons/${icon}.svg`)})` }} />
            </span>
            <span className={compact ? "visually-hidden" : "social-name"}>{name}</span>
            <span className="visually-hidden">(opens in a new tab)</span>
          </a>
        </li>
      ))}
      {!compact && (
        <li>
          <a className="social-link" href={`mailto:${contact.email}`}>
            <span className="social-icon"><Mail size={26} strokeWidth={1.7} aria-hidden="true" /></span>
            <span className="social-name">Email</span>
          </a>
        </li>
      )}
    </ul>
  );
}
