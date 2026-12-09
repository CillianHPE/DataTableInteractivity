import { createContext, useContext } from 'react';

// Whether tables sit in a container (background, padding and rounding).
// Set from the toggle in the global header.
export const ContainedContext = createContext(false);

export const useContained = () => useContext(ContainedContext);

// Box props for a table container, or none when contained styling is off.
export const containerProps = (contained) =>
  contained
    ? { background: 'background-back', round: 'medium', pad: 'medium' }
    : {};
