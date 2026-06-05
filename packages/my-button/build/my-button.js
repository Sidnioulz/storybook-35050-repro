import { __decorate } from "tslib";
import { html, css, LitElement } from 'lit';
import { property, customElement } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
let Button = class Button extends LitElement {
    constructor() {
        super(...arguments);
        this.variant = 'primary';
        this.disabled = false;
    }
    render() {
        const classes = {
            'my-button': true,
            'my-button--disabled': this.disabled,
            [`my-button--variant-${this.variant}`]: true,
        };
        return html `
      <button
        class="${classMap(classes)}"
        ?disabled="${this.disabled}"
      >
        <slot></slot>
      </button>
    `;
    }
};
Button.styles = css `
    .my-button {
      padding: 8px;
    }
    .my-button--variant-primary {
      background-color: #2563eb;
      color: #fff;
      border: 2px solid #2563eb;
    }

    .my-button--variant-secondary {
      background-color: transparent;
      color: #111827;
      border: 2px solid #d1d5db;
    }

    .my-button--disabled {
      background-color: #e5e7eb;
      color: #9ca3af;
      border: 2px solid #e5e7eB;
    }

  `;
Button.shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };
__decorate([
    property({ type: String, reflect: true })
], Button.prototype, "variant", void 0);
__decorate([
    property({ type: Boolean, reflect: true })
], Button.prototype, "disabled", void 0);
Button = __decorate([
    customElement('my-button')
], Button);
export { Button };
//# sourceMappingURL=my-button.js.map