import React from 'react';
import type {Preview, StoryContext} from '@storybook/react-vite';


const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    docs: {
      codePanel: true,
      source: {
        excludeDecorators: true,
        transform: (src: string, context: StoryContext) => {
          return src
            .replace(/<React.Fragment( key=".*")?>/g, '<>')
            .replace(/<\/React.Fragment>/g, '</>');
        },
      },
    },
    backgrounds: {disabled: true},
  }
};

export default preview;
