import { defineCollection } from 'astro:content';
import {
  docKittyDocsSchema,
  docKittyDocsLoader,
  docKittyBibliographySchema,
  docKittyBibliographyLoader,
  docKittyToolsSchema,
  docKittyToolsLoader,
} from '@open-kitty/doc-toolkit/schema';

// The docs collection Starlight expects, reading the repository's docs/ tree,
// plus Doc Kitty's two citation-catalog collections.
export const collections = {
  docs: defineCollection({
    loader: docKittyDocsLoader({ base: '../docs' }),
    schema: docKittyDocsSchema(),
  }),
  bibliography: defineCollection({ loader: docKittyBibliographyLoader({ path: '../docs/_meta/bibliography.yaml' }), schema: docKittyBibliographySchema() }),
  tools: defineCollection({ loader: docKittyToolsLoader({ path: '../docs/_meta/tools.yaml' }), schema: docKittyToolsSchema() }),
};
