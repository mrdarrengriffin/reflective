import { css, html, LitElement, PropertyValues } from "lit";
import { customElement } from "lit/decorators.js";
import "./index";

@customElement("page-router")
export class PageRouter extends LitElement {
  protected firstUpdated(changedProperties: PropertyValues): void {
    super.firstUpdated(changedProperties);
  }

  render() {
    return html`<index-page></index-page>`;
  }

  static styles = css`
    * {
      flex: 1;
    }
  `;
}
