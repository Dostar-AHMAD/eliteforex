import { createContext, useContext } from "react";

/** Opens the demo class popup. Pass a course name when it is opened from a course card. */
export const DemoContext = createContext<(course?: string) => void>(() => {});
export const useDemo = () => useContext(DemoContext);
