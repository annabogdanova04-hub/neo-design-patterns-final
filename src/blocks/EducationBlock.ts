/**
 * Блок відображення освіти в резюме
 */

import { Education } from "../models/ResumeModel";
import { IBlock } from "./BlockFactory";

export class EducationBlock implements IBlock {
  constructor(private readonly education: Education[]) {}

  public render(): HTMLElement {
    const section = document.createElement("section");
    section.classList.add("block", "education-block");

    const heading = document.createElement("h3");
    heading.textContent = "Освіта";
    section.appendChild(heading);

    this.education.forEach((edu) => {
      const item = document.createElement("div");
      item.classList.add("education-item");

      const degree = document.createElement("h4");
      degree.textContent = `${edu.degree}, ${edu.field}`;
      item.appendChild(degree);

      const institution = document.createElement("p");
      institution.textContent = `${edu.institution} — ${edu.graduation}`;
      item.appendChild(institution);

      section.appendChild(item);
    });

    return section;
  }
}
