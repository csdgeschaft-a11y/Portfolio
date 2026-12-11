import type { ReactNode } from "react";

import { T } from "@/components/ui/lang";

const GROUPS = [
  { title: <T en="Languages" fr="Langages" />, items: ["HTML", "CSS", "JavaScript", "PHP", "Python"] },
  { title: <T en="Frameworks and libraries" fr="Frameworks et bibliothèques" />, items: ["React", "Laravel", "Node.js", "Express.js", "Three.js", "GSAP"] },
  { title: <T en="Database and tools" fr="Base de données et outils" />, items: ["MySQL", "MongoDB", "Git", "GitHub"] },
  { title: <T en="Spoken languages" fr="Langues parlées" />, items: [<T key="a" en="Arabic (native)" fr="Arabe (langue maternelle)" />, <T key="f" en="French (intermediate)" fr="Français (intermédiaire)" />, <T key="e" en="English (intermediate)" fr="Anglais (intermédiaire)" />] },
];

export function Skills(): ReactNode {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-[15px] font-semibold tracking-tight text-foreground">
        <T en="Skills" fr="Compétences" />
      </h3>
      <div className="flex flex-col gap-4 rounded-4xl border border-foreground/5 bg-foreground/2 p-3 sm:p-4 dark:bg-foreground/5">
        {GROUPS.map((group, i) => (
          <div key={i} className="flex flex-col gap-2">
            <p className="px-1 text-[13px] text-foreground/55">{group.title}</p>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item, j) => (
                <span key={j} className="rounded-full border border-foreground/8 bg-background px-4 py-2 text-[14px] tracking-tight text-foreground/85">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
