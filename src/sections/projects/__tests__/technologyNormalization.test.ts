import projectsData from '../projectsData';

// Filters match technology names exactly, so 'PowerBi' or 'NodeJS' would silently drop a project.
const KNOWN_TECHS = [
  'AWS', 'Airflow', 'Databricks', 'Django', 'Docker', 'Excel', 'GCP', 'Gurobi', 'JavaScript', 'Linux', 'MySQL',
  'Node.js', 'NoSQL', 'Plotly', 'Postman', 'Power BI', 'PyTorch', 'Python', 'R', 'React', 'RMarkdown', 'SPSS',
  'SQL', 'Shiny', 'Statsforecast', 'TypeScript',
];

test('projects only use known technology names', () => {
  const unknown = projectsData.flatMap((p) => p.technologies).filter((t) => !KNOWN_TECHS.includes(t));
  expect(unknown).toEqual([]);
});

test.each(['Python', 'R', 'SQL', 'React'])('the %s filter matches a project', (tech) => {
  expect(projectsData.some((p) => p.technologies.includes(tech))).toBe(true);
});
