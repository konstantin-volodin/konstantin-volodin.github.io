/** Who a project was for, and the OKLCH hue (0-360) its rows and pages use. */
export const ORG_HUES = {
  Personal: 265,
  'Local Logic': 75,
  IRCC: 155,
  McGill: 25,
  'McGill × CAE': 25,
  uOttawa: 205,
  'Ottawa Hospital Research Institute': 315,
} as const;

export type Org = keyof typeof ORG_HUES;
