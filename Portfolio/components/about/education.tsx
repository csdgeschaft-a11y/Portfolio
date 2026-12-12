import type { ReactNode } from "react";

import { T } from "@/components/ui/lang";

type Entry = { mark: string; image?: string;title: ReactNode; detail: ReactNode; period: ReactNode; href?: string };

const EDUCATION: Entry[] = [
  {
    mark: "O",
    title: "OFPPT, ISTA Bab Tizimi",
    detail: <T en="Full-Stack Development, 2nd year · Meknès" fr="Développement Full-Stack, 2ᵉ année · Meknès" />,
    period: <T en="2025 – now" fr="2025 – présent" />,
  },
  {
    mark: "U",
    title: <T en="Moulay Ismaïl University" fr="Université Moulay Ismaïl" />,
    detail: <T en="DEUG, Economics and Management" fr="DEUG en sciences économiques et gestion" />,
    period: "2020 – 2022",
  },
  {
    mark: "B",
    title: <T en="Baccalaureate" fr="Baccalauréat" />,
    detail: <T en="Physical Sciences" fr="Sciences physiques" />,
    period: "2020",
  },
];

const CERTIFICATES: Entry[] = [
  {
    mark: "AI",
    image: "/certs/claude.webp",
    title: "AI Fluency: Framework and Foundations",
    detail: "Claude Academy",
    period: <T en="Dec 2026" fr="déc. 2026" />,
    href: "https://academy.claude.com/verify/a68c19d32347bdb813119f6adbc6e807",
  },
  {
    mark: "AI",
    image: "/certs/genai.webp",
    title: "An Introduction to Generative AI",
    detail: "Skillsoft",
    period: <T en="Mar 2026" fr="mars 2026" />,
  },
  {
    mark: "AI",
    image: "/certs/work.webp",
    title: <T en="AI at Work" fr="L’IA au travail" />,
    detail: "Skillsoft",
    period: <T en="Feb 2026" fr="févr. 2026" />,
  },
  {
    mark: "CS",
    title: <T en="Cybersecurity Fundamentals" fr="Fondamentaux de la cybersécurité" />,
    detail: <T en="Completed, certificate available after my studies" fr="Terminé, certificat disponible après mes études" />,
    period: null,
  },
];

function List({ heading, entries }: { heading: ReactNode; entries: Entry[] }): ReactNode {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-foreground text-[15px] font-semibold tracking-tight">{heading}</h3>
      <div className="border-foreground/5 bg-foreground/2 dark:bg-foreground/5 rounded-4xl border p-2 sm:p-4">
        <ul className="flex flex-col gap-2">
          {entries.map((e, i) => (
            <li key={i} className="bg-background border-foreground/5 flex items-center gap-4 rounded-3xl border p-2 pr-4">
                {e.image ? (
                <img src={e.image} alt="" width={96} height={68} loading="lazy" className="border-foreground/15 h-12 w-[68px] shrink-0 rounded-[10px] border object-cover" />
              ) : (
                <span aria-hidden="true" className="border-foreground/15 text-foreground/60 inline-flex h-12 w-[68px] shrink-0 items-center justify-center rounded-[10px] border text-[16px] font-semibold">
                  {e.mark}
                </span>
              )}
              <div className="flex min-w-0 flex-col">
                <span className="text-foreground text-[16px] font-semibold tracking-tight sm:text-[17px]">{e.title}</span>
                <span className="text-foreground/65 mt-0.5 text-[14px] tracking-tight">
                  {e.detail}
                  {e.period ? <span className="text-foreground/55"> · {e.period}</span> : null}
                </span>
                {e.href ? (
                  <a href={e.href} target="_blank" rel="noopener noreferrer" className="focus-ring text-foreground mt-1 w-fit text-[13px] underline underline-offset-4">
                    <T en="Verify badge" fr="Vérifier le badge" />
                  </a>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Education(): ReactNode {
  return <List heading={<T en="Education" fr="Formation" />} entries={EDUCATION} />;
}

export function Certificates(): ReactNode {
  return <List heading="Certifications" entries={CERTIFICATES} />;
}
