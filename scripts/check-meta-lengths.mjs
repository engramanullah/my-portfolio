import fs from 'node:fs';
import { allRoutes, getSeo, siteUrl } from '../src/data/seo.js';

const rows = allRoutes.map((route) => {
  const seo = getSeo(route.path);
  return {
    route: route.path,
    titleLength: seo.title.length,
    title: seo.title,
    descriptionLength: seo.description.length,
  };
});

console.table(rows);
console.log(`Site URL: ${siteUrl}`);
const badTitles = rows.filter((row) => row.titleLength < 45 || row.titleLength > 65);
const badDescriptions = rows.filter(
  (row) => row.descriptionLength < 135 || row.descriptionLength > 165
);
if (badTitles.length || badDescriptions.length) {
  console.warn('Out of range entries found (informational only).');
} else {
  console.log('All titles and descriptions are within the target ranges.');
}
