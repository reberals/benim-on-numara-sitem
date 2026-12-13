READING DESIGN AND COUNTRY SEARCH
================================

What changed
------------
- Long-form article pages now use alternating soft-colour section cards, topic icons, clearer paragraph rhythm and a dedicated editorial takeaway at the end.
- Country dossier pages use clearer visual section cards, icon labels and country-specific closing notes for History, Politics and Fun Facts.
- Destination pages have a highlighted overview, styled information cards, a place-specific closing note and a country-context search panel.
- The article index uses visual topic labels so readers can scan the guides more quickly.

How the country search works
----------------------------
- The search panel is available on the 120 country dossier pages and 60 destination pages.
- It searches the site's own local content: the country's History, Politics and Fun Facts pages plus the associated destination guides.
- It returns links directly to the matching section, not just the top of the page.
- Search is performed in the visitor's browser using country-search-index.js and country-search.js. Queries are not sent to an external search provider by this feature.
- Cross-border destinations can appear in more than one relevant country collection.

Files added
-----------
- country-search.js: browser-side search behaviour.
- country-search-index.js: local search index for 40 country/territory collections.

Important
---------
This is an on-site content search, not a web-wide Google search. It only finds content present in this website's pages. When you publish new country or destination sections, regenerate/update country-search-index.js so those new sections can be searched too.
