import { createRoot } from 'react-dom/client';
import { Grommet } from 'grommet';
import { hpe } from 'grommet-theme-hpe';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <Grommet theme={hpe} full="min">
    <App />
  </Grommet>,
);
