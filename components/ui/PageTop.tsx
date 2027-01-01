import type { ReactNode } from "react";
import { Section, type Floor } from "./Section";
import { Stop } from "./Stop";

/** Opening of an inner page: a very large centred title and one paragraph. */
export function PageTop({ floor, title, intro, children }: { floor: Floor; title: string; intro?: string; children?: ReactNode }) {
  return (
    <Section as="header" floor={floor}>
      <div className="mx-auto flex max-w-site flex-col items-center px-gutter pt-36 pb-16 text-center md:pt-44 md:pb-24">
        <h1 className="max-w-[14ch] text-room">
          <Stop>{title}</Stop>
        </h1>
        {intro && <p className="mt-7 max-w-[38rem] text-lead">{intro}</p>}
        {children}
      </div>
    </Section>
  );
}
