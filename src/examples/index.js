import { createElement } from 'react';
import OverviewPage from './interactive-rows/OverviewPage.jsx';
import OptionPage from './interactive-rows/OptionPage.jsx';
import { options } from './interactive-rows/variants.jsx';

// Add an example: create its page under src/examples/<name>/ and list it here.
// The side navigation and routes are generated from this list.
export const exampleGroups = [
  {
    label: 'Overview',
    examples: [
      {
        path: '/interactive-rows',
        label: 'Current behaviour',
        description: 'How rows behave today',
        component: OverviewPage,
      },
    ],
  },
  {
    label: 'Options to test',
    examples: options.map((option) => ({
      path: option.path,
      label: option.navLabel,
      description: option.navDescription,
      // key resets the page state when moving between options
      component: () => createElement(OptionPage, { option, key: option.key }),
    })),
  },
];

export const examples = exampleGroups.flatMap((group) => group.examples);
