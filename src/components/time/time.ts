import { LitElement, html } from "lit";
import { state } from "lit/decorators.js";

@customElement("time-component");
export class TimeComponent extends LitElement {
  @state() currentTime: Date = new Date();

  render() {
    return html`<div>Current Time: ${this.currentTime.toLocaleTimeString()}</div>`;
  }

}