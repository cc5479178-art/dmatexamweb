export interface Video {
  id: string;
  title: string;
  channel: string;
  length: string;
  topic: string;
  language?: string;
}

/**
 * Free external videos. Embedded with youtube-nocookie.com, thumbnail first,
 * player loads only on click. These are published by their own channels;
 * we do not own, re-host or endorse them. Admin can replace any entry.
 */
export const VIDEOS: Video[] = [
  { id: 'oV70m3ja4ag', title: 'dMAT Germany explained in 10 minutes', channel: 'Nikhilesh Dhure', length: '10:05', topic: 'Start here' },
  { id: '2Lctx_lbsXA', title: 'How the dMAT works: structure, scoring, preparation', channel: 'Maven Consulting Services', length: '8:36', topic: 'Start here' },
  { id: 'iqhstkLh4Ng', title: 'Exam pattern and syllabus in 5 minutes', channel: 'Shiksha Study Abroad', length: '5:42', topic: 'Start here' },
  { id: '-en4LbB5T2w', title: 'dMAT explained in Telugu', channel: 'MikGermany', length: '9:43', topic: 'Start here', language: 'Telugu' },
  { id: '_xMfX4yO_54', title: 'dMAT full course in 30 minutes', channel: 'Yash Mittra - YMGrad', length: '31:44', topic: 'Full course' },
  { id: 'kAdxyNqCch4', title: 'Figure Sequences practice questions', channel: 'YourPedia Global', length: '28:05', topic: 'Figure Sequences' },
  { id: 'IJ4xSxUdUok', title: 'Figure Sequences live class', channel: 'Yastudy', length: '1:42:47', topic: 'Figure Sequences' },
  { id: 'COzhp4Rx8x4', title: 'Mathematical Equations practice', channel: 'YourPedia Global', length: '7:08', topic: 'Equations' },
  { id: 'jA2j9ttL6Ig', title: 'Core Module: Mathematical Equations', channel: 'Nikhilesh Dhure', length: '12:44', topic: 'Equations' },
  { id: 'w1XwI2_qouU', title: 'Latin Squares for dMAT', channel: 'dMAT Club', length: '32:33', topic: 'Latin Squares' },
  { id: 'OVQs94KVGKA', title: 'General Academic Module: 20 hard questions', channel: 'Mastersforall', length: '39:03', topic: 'Academic module' },
  { id: 'fgN7hBmmqRg', title: 'How to prepare for dMAT 2027', channel: 'Sanjivini Narina', length: '6:06', topic: 'Strategy' },
  { id: '142OQPVeK4w', title: 'How I scored 388/400', channel: 'Shiksha Study Abroad', length: '8:56', topic: 'Strategy' },
  { id: 'RY5V0hrJpZY', title: '95 percentile: what nobody tells you', channel: 'Nikhilesh Dhure', length: '16:02', topic: 'Strategy' },
  { id: 'G3oxhqI51Nw', title: 'How I scored 340 in 3 weeks', channel: 'Shiksha Study Abroad', length: '17:16', topic: 'Strategy' },
  { id: 'jVr3h0ZpdNc', title: '7 registration mistakes to avoid', channel: 'Shiksha Study Abroad', length: '2:33', topic: 'Registration' },
];

export const OFFICIAL_WALKTHROUGHS_URL = 'https://www.d-mat.de/en/dmat-in-india/';

/** Official explainer videos published on d-mat.de. External links only. */
export const OFFICIAL_VIDEOS = [
  { label: 'General introduction', url: 'https://www.d-mat.de/wp-content/uploads/2026/09/260908_General-Introduction_dMAT.mp4' },
  { label: 'Figure Sequences introduction', url: 'https://www.d-mat.de/wp-content/uploads/2026/09/260908_FS-dMAT-Introduction-2.mp4' },
  { label: 'Mathematical Equations introduction', url: 'https://www.d-mat.de/wp-content/uploads/2026/09/260908_ME-Introduction_dMAT.mp4' },
  { label: 'Latin Squares introduction', url: 'https://www.d-mat.de/wp-content/uploads/2026/09/260908_LQ-Introduction_dMAT-1.mp4' },
  { label: 'General Academic Module introduction', url: 'https://www.d-mat.de/wp-content/uploads/2026/09/260908_Subject-Module-Introduction_dMAT.mp4' },
];

export function videoThumb(id: string): string {
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

export function videoEmbedUrl(id: string): string {
  return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1`;
}
