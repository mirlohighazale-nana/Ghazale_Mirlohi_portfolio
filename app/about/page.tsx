import Link from "next/link";
import { redirect } from "next/navigation";
import { withBasePath } from "@/data/site-path";

export default function AboutPage() {
  if (process.env.PORTFOLIO_STATIC_EXPORT === "1") {
    return (
      <main className="container section" id="main-content">
        <meta httpEquiv="refresh" content={`0; url=${withBasePath("/#about")}`} />
        <Link href="/#about">Go to About Me</Link>
      </main>
    );
  }

  redirect("/#about");
}
