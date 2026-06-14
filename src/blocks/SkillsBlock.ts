/**
 * Блок відображення навичок резюме
 */

import { Skills } from "../models/ResumeModel";
import { IBlock } from "./BlockFactory";

export class SkillsBlock implements IBlock {
  constructor(private readonly skills: Skills) {}

  public render(): HTMLElement {
    const section = document.createElement("section");
    section.classList.add("block", "skills-block");

    const heading = document.createElement("h3");
    heading.textContent = "Навички";
    section.appendChild(heading);

    section.appendChild(this.renderGroup("Основні", this.skills.core));
    section.appendChild(this.renderGroup("Інструменти", this.skills.tools));
    section.appendChild(this.renderGroup("Мови", this.skills.languages));

    return section;
  }

  private renderGroup(title: string, items: string[]): HTMLElement {
    const group = document.createElement("div");
    group.classList.add("skills-group");

    const groupTitle = document.createElement("h4");
    groupTitle.textContent = title;
    group.appendChild(groupTitle);

    const list = document.createElement("ul");
    items.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      list.appendChild(li);
    });
    group.appendChild(list);

    return group;
  }
}