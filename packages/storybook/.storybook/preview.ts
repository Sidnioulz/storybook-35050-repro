import type {Preview} from '@storybook/web-components-vite';

const preview: Preview = {
  parameters: {
    controls: {
      disableSaveFromUI: true,
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    docs: {
      source: {
        excludeDecorators: true
      },
      codePanel: true,
      toc: {unsafeTocbotOptions: {orderedList: true}},
    },
    backgrounds: {
      disabled: true,
    }
  }
};

export default preview;
