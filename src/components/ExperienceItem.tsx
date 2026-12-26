import type { Experience } from "../data/experience";

interface ExperienceItemProps {
  experience: Experience;
}

export function ExperienceItem({ experience }: ExperienceItemProps) {
  const { name, position, dates, description, stack } = experience;

  return (
    <div className="pt-8">
      <div className="flex flex-wrap justify-between items-center gap-x-4">
        <h2 className="font-bold">{name}</h2>
        <p>
          {dates.start} - {dates.end ?? "Present"}
        </p>
      </div>
      <p className="text-neutral-600 dark:text-neutral-400">{position}</p>
      <p className="mt-2">{description}</p>
      <p className="mt-2 text-neutral-600 dark:text-neutral-400">{stack}</p>
    </div>
  );
}
