import { T } from "@/components/ui/lang";
import { Certificates, Education } from "@/components/about/education";
import { Skills } from "@/components/about/skills";
import { Stack } from "@/components/about/stack";
import { ContactCard } from "@/components/contact/contact-card";
import { FadeIn } from "@/components/ui/motion-primitives";
import { createMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "About",
  description: "About me, background, and how to get in touch.",
  path: "/about",
});

export default function AboutPage(): ReactNode {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <section className="mx-auto w-full max-w-160 px-6 pt-36 pb-16 sm:px-10 sm:pt-48 sm:pb-24">
        <FadeIn delay={0.5}>
          <div className="rounded-4xl border border-foreground/5 bg-foreground/1.5 p-8 sm:p-12 dark:bg-foreground/3">
            <h1 className="font-serif text-[1.75rem] font-medium tracking-tight text-foreground sm:text-[2rem]">
              <T en="Hello! I’m" fr="Bonjour ! Je suis" /> <span className="border-b border-foreground/30 pb-0.5">Said Chekri</span>.
            </h1>
            <div className="mt-8 space-y-6 text-[17px] leading-[1.7] tracking-tight text-foreground/75 sm:text-[18px]">
              <p>
                <T en="I’m a second-year Full-Stack Development student at OFPPT in Meknès. I like designing web applications and interactive interfaces." fr="Je suis en deuxième année de Développement Full-Stack à l’OFPPT de Meknès. J’aime concevoir des applications web et des interfaces interactives." />
              </p>
              <p>
                <T en="Before code, I studied economics and management. Today I learn by building my own projects, like LearnOva." fr="Avant le code, j’ai étudié l’économie et la gestion. Aujourd’hui, j’apprends en construisant mes propres projets, comme LearnOva." />
              </p>
              <p>
                <T en="Hifd comes from a simple wish: to always know the people I love are safe. I'm building it as my next big project, and it's coming soon." fr="Hifd vient d’un souhait simple : savoir que les gens que j’aime sont en sécurité. Je le construis comme mon prochain grand projet, et il arrive bientôt." />
              </p>
            </div>
          </div>
        </FadeIn>
      </section>

      <section className="mx-auto w-full max-w-[40rem] px-6 pb-20 sm:px-10 sm:pb-28">
        <FadeIn delay={0.1}>
          <div className="flex flex-col gap-10">
            <Education />
            <Certificates />
            <Skills />
            <Stack />
          </div>
        </FadeIn>
      </section>

      <ContactCard />
      <div className="h-12 sm:h-16" />
    </main>
  );
}
