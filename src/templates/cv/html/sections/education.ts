import type { Entry } from "../../../../types/cv";
import { sectionBar } from "../components/section-bar";
import { entry } from "../components/entry-item";

export const education = (title: string, entries: Entry[]): string => `
  <section class="mt-5">
    ${sectionBar(title)}
    <div class="mt-1">${entries.map(entry).join("")}</div>
  </section>`;
