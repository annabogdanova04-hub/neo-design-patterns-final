/**
 * Блок відображення короткого опису резюме
 */

import { ResumeModel } from "../models/ResumeModel";
import { IBlock } from "./BlockFactory";

export class SummaryBlock implements IBlock {
  constructor(private readonly summary: ResumeModel["summary"]) {}

  public render(): HTMLElement {
    const section = document.createElement("section");
    section.classList.add("block", "summary-block");

    const heading = document.createElement("h3");
    heading.textContent = "Про мене";
    section.appendChild(heading);

    const text = document.createElement("p");
    text.textContent = this.summary.text;
    section.appendChild(text);

    return section;
  }
}