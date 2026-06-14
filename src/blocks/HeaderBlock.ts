/**
 * Блок відображення заголовка резюме
 */

import { ResumeModel } from "../models/ResumeModel";
import { IBlock } from "./BlockFactory";

export class HeaderBlock implements IBlock {
  constructor(private readonly header: ResumeModel["header"]) {}

  public render(): HTMLElement {
    const section = document.createElement("section");
    section.classList.add("block", "header-block");

    const name = document.createElement("h1");
    name.textContent = this.header.fullName;
    section.appendChild(name);

    const title = document.createElement("h2");
    title.textContent = this.header.title;
    section.appendChild(title);

    const contacts = document.createElement("p");
    contacts.classList.add("contacts");
    const parts = [
      this.header.contacts.location,
      this.header.contacts.email,
      this.header.contacts.phone,
    ].filter(Boolean);
    contacts.textContent = parts.join(" | ");
    section.appendChild(contacts);

    return section;
  }
}
