/**
 * Блок проєкту - є частиною патерну Composite
 * Це "листовий" компонент, який не має дочірніх елементів
 */

import { Project } from "../models/ResumeModel";
import { IBlock } from "./BlockFactory";


export class ProjectBlock implements IBlock {
  constructor(private readonly project: Project) {}

  public render(): HTMLElement {
    const div = document.createElement("div");
    div.classList.add("project-item");

    const name = document.createElement("h5");
    name.textContent = this.project.name;
    div.appendChild(name);

    const description = document.createElement("p");
    description.textContent = this.project.description;
    div.appendChild(description);

    return div;
  }

  /**
   * Exposes the underlying project data so decorators
   * can inspect it without changing the render logic.
   */
  public getProject(): Project {
    return this.project;
  }
}