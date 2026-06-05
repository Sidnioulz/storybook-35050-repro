import {html, css, LitElement} from 'lit';
import {property, customElement} from 'lit/decorators.js';
import {classMap} from 'lit/directives/class-map.js';

export type ButtonVariant = 'primary'| 'secondary';

@customElement('my-button')
export class Button extends LitElement {
  static styles = css`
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
  static shadowRootOptions = {...LitElement.shadowRootOptions, delegatesFocus: true};

  @property({type: String, reflect: true}) variant: ButtonVariant = 'primary';
  @property({type: Boolean, reflect: true}) disabled = false;

  protected render() {
    const classes = {
      'my-button': true,
      'my-button--disabled': this.disabled,
      [`my-button--variant-${this.variant}`]: true,
    };

    return html`
      <button
        class="${classMap(classes)}"
        ?disabled="${this.disabled}"
      >
        <slot></slot>
      </button>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'my-button': Button;
  }
}
