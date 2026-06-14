import { ResumeImporter } from "../importer/ResumeImporter";

/**
 * Facade pattern.
 * Provides a single, simple entry point to the entire resume
 * generation subsystem (loading, validation, mapping, rendering).
 */
export class ResumePage {
  private readonly importer: ResumeImporter;

  constructor() {
    this.importer = new ResumeImporter();
  }

  /**
   * Initializes the resume page by loading data from the given
   * JSON path and rendering it into the DOM.
   * Hides the complexity of the underlying import pipeline.
   */
  public async init(jsonPath: string): Promise<void> {
    try {
      await this.importer.import(jsonPath);
    } catch (error) {
      console.error("Failed to initialize resume page:", error);
      const container = document.getElementById("resume-content");
      if (container) {
        container.innerHTML =
          '<p class="error">Не вдалося завантажити резюме.</p>';
      }
    }
  }
}
