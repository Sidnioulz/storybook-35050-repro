import {create} from 'storybook/internal/theming';
import {addons} from 'storybook/manager-api';

addons.setConfig({
  enableShortcuts: false,
  theme: create({
    base: 'light',
    brandTitle: `
      <div style="font-size:16px">BRAND Design System</div>
    `,
  }),
});
