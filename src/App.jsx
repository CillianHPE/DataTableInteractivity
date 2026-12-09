import { useEffect, useState } from 'react';
import AppShell from './shell/AppShell.jsx';
import { ContainedContext } from './shell/ContainedContext.js';
import { useHashRoute } from './shell/useHashRoute.js';
import { exampleGroups, examples } from './examples/index.js';

const App = () => {
  const path = useHashRoute();
  const [contained, setContained] = useState(false);
  const current = examples.find((example) => example.path === path);

  useEffect(() => {
    if (!current) window.location.replace(`#${examples[0].path}`);
  }, [current]);

  const Example = (current || examples[0]).component;

  return (
    <AppShell
      appName="DataTable examples"
      navTitle="Interactive rows"
      groups={exampleGroups}
      path={(current || examples[0]).path}
      contained={contained}
      onContainedChange={setContained}
    >
      <ContainedContext.Provider value={contained}>
        <Example />
      </ContainedContext.Provider>
    </AppShell>
  );
};

export default App;
