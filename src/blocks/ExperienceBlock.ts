/**
 * Патерн Composite (Компоновщик)
 *
 * Блок досвіду роботи, який містить дочірні блоки проєктів
 */
import { Experience } from "../models/ResumeModel";
import { IBlock } from "./BlockFactory";
import { ProjectBlock } from "./ProjectBlock";
import { HighlightDecorator } from "../decorators/HighlightDecorator";


export class ExperienceBlock implements IBlock {
  constructor(private readonly experience: Experience[]) {}

  public render(): HTMLElement {
    const section = document.createElement("section");
    section.classList.add("block", "experience-block");

    const heading = document.createElement("h3");
    heading.textContent = "Досвід роботи";
    section.appendChild(heading);

    this.experience.forEach((exp) => {
      const expItem = document.createElement("div");
      expItem.classList.add("experience-item");

      const position = document.createElement("h4");
      position.textContent = `${exp.position} — ${exp.company}`;
      expItem.appendChild(position);

      const period = document.createElement("p");
      period.classList.add("period");
      period.textContent = `${exp.start} – ${exp.end}`;
      expItem.appendChild(period);

      const projectsContainer = document.createElement("div");
      projectsContainer.classList.add("projects");

      exp.projects.forEach((project) => {
        let block: IBlock = new ProjectBlock(project);

        if (project.isRecent) {
          block = new HighlightDecorator(block);
        }

        projectsContainer.appendChild(block.render());
      });

      expItem.appendChild(projectsContainer);
      section.appendChild(expItem);
    });

    return section;
  }
}
