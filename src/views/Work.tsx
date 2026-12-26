import { ExperienceItem } from "../components/ExperienceItem";
import { EXPERIENCE } from "../data/experience";

export function Work() {
  return (
    <section>
      <h1 className="text-2xl font-semibold tracking-tighter">Experience</h1>
      {EXPERIENCE.map((experience) => (
        <ExperienceItem
          key={`${experience.name}-${experience.position}`}
          experience={experience}
        />
      ))}
    </section>
  );
}
