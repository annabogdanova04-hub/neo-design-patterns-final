import { AbstractImporter } from "./AbstractImporter";
import { ResumeModel } from "../models/ResumeModel";
import { BlockFactory } from "../blocks/BlockFactory";

/**
 * Concrete implementation of the Template Method.
 * Implements validate, map and render steps for the resume page.
 */
export class ResumeImporter extends AbstractImporter {
  private readonly requiredSections: (keyof ResumeModel)[] = [
    "header",
    "summary",
    "experience",
    "education",
    "skills",
  ];

  /**
   * Validates that the raw data contains all required top-level blocks.
   */
  protected validate(rawData: any): void {
    for (const section of this.requiredSections) {
      if (!(section in rawData)) {
        throw new Error(`Invalid resume data: missing "${section}" section`);
      }
    }
  }

  /**
   * Maps raw JSON into the internal ResumeModel.
   * The structure already matches the model, so this performs
   * a safe pass-through with explicit typing.
   */
  protected map(rawData: any): ResumeModel {
    return {
      header: {
        fullName: rawData.header.fullName,
        title: rawData.header.title,
        contacts: {
          email: rawData.header.contacts?.email,
          phone: rawData.header.contacts?.phone,
          location: rawData.header.contacts?.location,
        },
      },
      summary: {
        text: rawData.summary.text,
      },
      experience: rawData.experience.map((exp: any) => ({
        position: exp.position,
        company: exp.company,
        start: exp.start,
        end: exp.end,
        projects: exp.projects.map((proj: any) => ({
          name: proj.name,
          description: proj.description,
          isRecent: proj.isRecent ?? false,
        })),
      })),
      education: rawData.education.map((edu: any) => ({
        degree: edu.degree,
        field: edu.field,
        institution: edu.institution,
        graduation: edu.graduation,
      })),
      skills: {
        core: rawData.skills.core ?? [],
        tools: rawData.skills.tools ?? [],
        languages: rawData.skills.languages ?? [],
      },
    };
  }

  /**
   * Renders the resume model into the #resume-content container
   * using BlockFactory (Factory Method) to create each block.
   */
  protected render(model: ResumeModel): void {
    const container = document.getElementById("resume-content");
    if (!container) {
      throw new Error('Element with id "resume-content" not found');
    }

    container.innerHTML = "";

    const factory = new BlockFactory();

    const headerBlock = factory.createBlock("header", model);
    container.appendChild(headerBlock.render());

    const summaryBlock = factory.createBlock("summary", model);
    container.appendChild(summaryBlock.render());

    const experienceBlock = factory.createBlock("experience", model);
    container.appendChild(experienceBlock.render());

    const educationBlock = factory.createBlock("education", model);
    container.appendChild(educationBlock.render());

    const skillsBlock = factory.createBlock("skills", model);
    container.appendChild(skillsBlock.render());
  }
}