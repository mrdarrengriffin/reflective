import { LitElement, css, html } from "lit";
import { customElement, state } from "lit/decorators.js";
import { GLOBAL_STYLES } from "../const";

@customElement("index-page")
export class IndexPage extends LitElement {
  @state() private name: string = "world";

  render() {
    return html`hi ${this.name}`;
  }

  static styles = [GLOBAL_STYLES, css``];
}
