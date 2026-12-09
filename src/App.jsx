import { useEffect } from 'react';
import AppShell from './shell/AppShell.jsx';
import { useHashRoute } from './shell/useHashRoute.js';
import { exampleGroups, examples } from './examples/index.js';

const App = () => {
  const path = useHashRoute();
  const current = examples.find((example) => example.path === path);

  useEffect(() => {
    if (!current) window.location.replace(`#${examples[0].path}`);
  }, [current]);

  const Example = (current || examples[0]).component;

  return (
    <AppShell groups={exampleGroups} path={(current || examples[0]).path}>
      <Example />
    </AppShell>
  );
};

export default App;
