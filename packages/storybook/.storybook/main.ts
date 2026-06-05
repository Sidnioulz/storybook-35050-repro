// This file has been automatically migrated to valid ESM format by Storybook.
import {createRequire} from 'node:module';
import {dirname, join} from 'node:path';
import type {StorybookConfig} from '@storybook/web-components-vite';

const require = createRequire(import.meta.url);

const config: StorybookConfig = {
  stories: ['../src/stories/**/*.mdx', '../src/stories/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: [getAbsolutePath('@storybook/addon-themes'), getAbsolutePath('@storybook/addon-docs')],
  framework: {
    name: getAbsolutePath('@storybook/web-components-vite'),
    options: {},
  },
  staticDirs: ['../public'],
  features: {
    interactions: false,
    experimentalComponentsManifest: true,
  },
  core: {
    disableTelemetry: true,
    disableWhatsNewNotifications: true,
  },
  refs: (config, {configType}) => {
    const refs: any = {};
    if (configType !== 'DEVELOPMENT') {
      refs.react = {
        title: 'React',
        url: process.env.STORYBOOK_REACT_URL || '/storybook-react',
        extends: true
      };
    } else {
      refs.react = {
        title: 'React',
        url: "http://localhost:6007",
        extends: true
      };
    }
    return refs;
  },
  async viteFinal(config, {configType}) {
    const {mergeConfig} = await import('vite');

    if (configType === 'DEVELOPMENT') {
      // Your development configuration goes here
    }
    if (configType === 'PRODUCTION') {
      // Your production configuration goes here.
    }
    return mergeConfig(config, {
      // Your environment configuration here
      optimizeDeps: {
        exclude: ['node_modules/.cache/storybook'],
      },
      plugins: [],
    });
  },
};
export default config;

function getAbsolutePath(value: string): any {
  return dirname(require.resolve(join(value, 'package.json')));
}
