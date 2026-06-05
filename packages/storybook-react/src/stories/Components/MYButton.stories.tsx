import type {Meta, StoryObj} from '@storybook/react-vite';
import {MYButton} from '@brand/my-react-components';

const meta: Meta = {
  id: 'my-button',
  title: 'Components/Button',
  component: MYButton,
  argTypes: {
    variant: {
      control: 'select',
      options: [
        'primary',
        'secondary',
      ],
    },
    disabled: {defaultValue: false, control: 'boolean'},
    default: {
      control: 'text',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const ButtonTemplate = {
  render: ({...args}) => {
    return (
      <MYButton
        variant={args.variant ? args.variant : 'primary'}
        {...(args.disabled && {disabled: args.disabled})}
      >
        {args.default}
      </MYButton>
    );
  },
};

const ButtonTemplateArray = (arrayOfArgs: any[]) => ({
  render: ({...args}, ctx: any) => {
    const arrayHtml = arrayOfArgs.map((singleArgs, i) =>
      ButtonTemplate.render({...singleArgs, ...args, key: `${ctx.story}-${i}`})
    );
    return <>{arrayHtml}</>;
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
    {variant: 'secondary', default: 'Secondary'},
  ]),
  args: {
    disabled: true,
  },
};

export const Playground: Story = {
  ...ButtonTemplate,
  args: {
    default: 'My Button',
    variant: 'primary'
  },
};
