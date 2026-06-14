import { ResumeModel } from "../models/ResumeModel";

/**
 * Template Method pattern.
 * Defines the skeleton of the algorithm for importing and rendering
 * a resume, while delegating the specific steps to subclasses.
 */
export abstract class AbstractImporter {
  /**
   * The template method — defines the fixed sequence of steps.
   * Subclasses cannot override this method, only the individual steps.
   */
  public async import(jsonPath: string): Promise<void> {
    const rawData = await this.load(jsonPath);
    this.validate(rawData);
    const model = this.map(rawData);
    this.render(model);
  }

  /**
   * Loads raw JSON data from the given path.
   * Common to all importers, so implemented here.
   */
  protected async load(jsonPath: string): Promise<any> {
    const response = await fetch(jsonPath);
    if (!response.ok) {
      throw new Error(`Failed to load resume data from ${jsonPath}`);
    }
    return response.json();
  }

  /**
   * Validates that the raw data contains all required sections.
   * Must be implemented by subclasses.
   */
  protected abstract validate(rawData: any): void;

  /**
   * Maps raw JSON data to the internal ResumeModel representation.
   * Must be implemented by subclasses.
   */
  protected abstract map(rawData: any): ResumeModel;

  /**
   * Renders the resume model into the DOM.
   * Must be implemented by subclasses.
   */
  protected abstract render(model: ResumeModel): void;
}