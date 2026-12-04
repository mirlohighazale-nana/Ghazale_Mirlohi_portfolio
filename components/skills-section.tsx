import Image from "next/image";
import { skillGroups, toolGroups } from "@/data/skills";
import { withBasePath } from "@/data/site-path";

export function SkillsSection() {
  return (
    <section className="skills-section" id="skills" aria-labelledby="skills-title">
      <div className="container section">
        <h2 className="section-heading" id="skills-title">Skills</h2>
        <div className="skills-groups">
          {skillGroups.map(({ title, illustration, skills, note }) => (
            <div className="skill-group" key={title}>
              <div className="skill-art">
                <Image src={withBasePath(`/illustrations/${illustration}.webp`)} alt="" fill sizes="(max-width: 410px) 90vw, (max-width: 610px) 368px, (max-width: 960px) 40vw, 368px" />
              </div>
              <div className="skill-category">
                <h3>{title}</h3>
                {note && <p className="category-note">{note}</p>}
                <ul className="skill-list" role="list">
                  {skills.map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <section className="tools-section" id="tools" aria-labelledby="tools-title">
          <h3 id="tools-title">Tools &amp; Technologies</h3>
          <div className="tool-groups">
            {toolGroups.map(({ title, note, tools }) => (
              <div className="tool-group" key={title}>
                <div>
                  <h4>{title}</h4>
                  {note && <p className="category-note">{note}</p>}
                </div>
                <ul className="tool-grid" role="list">
                  {tools.map(({ name, logo }) => (
                    <li key={name}>
                      <Image src={withBasePath(`/tool-logos/${logo}`)} alt="" width={52} height={38} unoptimized />
                      <span>{name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
