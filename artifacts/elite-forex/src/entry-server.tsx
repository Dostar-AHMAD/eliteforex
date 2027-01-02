import { renderToString } from "react-dom/server";
import App from "./App";

export { SITE_URL, businessSchema, pageMeta } from "./data/seo";

/** Used by prerender.mjs to write each page's text into its own HTML file. */
export const render = (path: string) => renderToString(<App ssrPath={path} />);
