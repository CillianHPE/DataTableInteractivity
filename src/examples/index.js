import InteractiveRowsPage from './interactive-rows/InteractiveRowsPage.jsx';

// Add an example: create its page under src/examples/<name>/ and list it here.
// The side navigation and routes are generated from this list.
export const exampleGroups = [
  {
    label: 'DataTable',
    examples: [
      {
        path: '/interactive-rows',
        label: 'Interactive rows',
        component: InteractiveRowsPage,
      },
    ],
  },
];

export const examples = exampleGroups.flatMap((group) => group.examples);
