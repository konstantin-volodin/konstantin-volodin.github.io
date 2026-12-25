import { getCollection } from 'astro:content';

/** Best first. Projects missing from this list go on top. */
const ORDER = [
  'homelab',
  'infinite-dnd',
  'course-scheduling',
  'montreal-livability',
  'demographics-api',
  'cloud-costs',
  'visa-ml-platform',
  'demand-forecasting',
  'surgery-blocks',
  'spine-surgery',
  'monkey-bridges',
  'anti-racism-survey',
  'recruitment-targets',
];

export const projects = (await getCollection('projects')).sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));
