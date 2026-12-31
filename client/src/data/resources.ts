export interface ExternalResource {
  label: string;
  publisher: string;
  url: string;
  kind: 'article' | 'pdf' | 'mock';
}

/**
 * Independent third-party practice resources. External links only, with
 * publisher attribution. Every entry is "editor review required" until an
 * admin approves it. These are NOT official dMAT past papers.
 */
export const INDEPENDENT_RESOURCES: ExternalResource[] = [
  {
    label: 'dMAT exam sample paper',
    publisher: 'dmatgermany.com',
    url: 'https://www.dmatgermany.com/blog/dmat-exam-sample-paper',
    kind: 'article',
  },
  {
    label: 'Free dMAT practice tests for all modules',
    publisher: 'Shiksha Study Abroad',
    url: 'https://www.shiksha.com/studyabroad/free-dmat-practice-tests-for-all-modules-articlepage-249916',
    kind: 'article',
  },
  {
    label: 'Core Module practice PDFs',
    publisher: 'Shiksha Study Abroad',
    url: 'https://www.shiksha.com/studyabroad/dmat-core-module-articlepage-240939',
    kind: 'pdf',
  },
  {
    label: 'dMAT online mock test',
    publisher: 'Shiksha Study Abroad',
    url: 'https://www.shiksha.com/shiksha-space/dmat-mock1',
    kind: 'mock',
  },
  {
    label: 'Free dMAT APS sectional practice',
    publisher: 'Careerwise Education',
    url: 'https://www.careerwiseedu.com/dmat-aps-mock-test',
    kind: 'mock',
  },
];
