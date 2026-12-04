import Image from "next/image";
import { CatDesk } from "@/components/cat-desk";
import { profile } from "@/data/portfolio";
import { withBasePath } from "@/data/site-path";

export function ProfileArt() {
  if (profile.portrait) {
    return (
      <div className="portrait-frame">
        <Image {...profile.portrait} src={withBasePath(profile.portrait.src)} className="portrait" sizes="(max-width: 700px) 85vw, 380px" />
      </div>
    );
  }

  return <CatDesk />;
}
