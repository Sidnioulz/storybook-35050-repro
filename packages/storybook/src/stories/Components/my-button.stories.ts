import {html} from 'lit';
import {ifDefined} from 'lit/directives/if-defined.js';
import '@brand/my-button';
import type {Meta, StoryObj} from '@storybook/web-components-vite';

const meta: Meta = {
  title: 'Components/Button',
  component: 'my-button',
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary','secondary'],
    },
    disabled: {defaultValue: false, control: 'boolean'},
    default: {
      control: 'text',
    },
  },
};

export default meta;
type Story = StoryObj;

const ButtonTemplate = {
  render: ({...args}: any) => {

    return html`<my-button
      variant="${ifDefined(args.variant ? args.variant : undefined)}"
      ?disabled="${args.disabled}">${args.default}</my-button>`;
  },
};

const ButtonTemplateArray = (arrayOfArgs: any[]) => ({
  render: ({...args}) => {
    const arrayHtml = arrayOfArgs.map(
      singleArgs => html` ${ButtonTemplate.render({...singleArgs, ...args})} `
    );
    return html`${arrayHtml}`;
  },
});

export const Default: Story = {
  ...ButtonTemplate,
  args: {default: `Button`},
};

export const Variants: Story = {
  ...ButtonTemplateArray([
    {variant: 'primary', default: 'Primary'},
    {variant: 'secondary', default: 'Secondary'}
  ]),
};

export const Disabled: Story = {
  ...ButtonTemplateArray([
    {variant: 'primary', default: 'Primary'},
    {variant: 'secondary', default: 'Secondary'}
  ]),
  args: {
    disabled: true,
  },
};

export const Playground: Story = {
  ...ButtonTemplate,
  args: {
    default: 'My Button',
    variant: 'primary',
  },
};
