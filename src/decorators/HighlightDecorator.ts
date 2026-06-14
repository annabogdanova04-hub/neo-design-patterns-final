/**
 * Патерн Decorator (Декоратор)
 *
 * Клас для додавання виділення до блоків резюме.
 * Декорує об'єкти типу IBlock, додаючи їм нову функціональність
 * без зміни їх внутрішньої структури.
 */

import { IBlock } from "../blocks/BlockFactory";


export class HighlightDecorator implements IBlock {
  constructor(private readonly wrapped: IBlock) {}

  public render(): HTMLElement {
    const element = this.wrapped.render();
    element.classList.add("highlight");
    return element;
  }
}
