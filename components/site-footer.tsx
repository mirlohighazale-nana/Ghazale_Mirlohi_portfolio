import Link from "next/link";
import { SocialLinks } from "@/components/social-links";
import { profile } from "@/data/portfolio";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <Link className="wordmark" href="/">
            <span className="wordmark-symbol" aria-hidden="true">{profile.initials}</span>
            {profile.name}
          </Link>
        </div>
        <div className="footer-contact">
          <SocialLinks compact />
          <p className="footer-copyright">© {new Date().getFullYear()} {profile.name}</p>
        </div>
      </div>
    </footer>
  );
}
