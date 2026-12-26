/**
 * roleView.js — One link per type of job
 *
 * Adding ?role=... to the address puts the most relevant projects and skills
 * first and changes the intro paragraph. Everything else stays the same, no
 * project is hidden, and an unknown role shows the normal page.
 *
 *   ?role=embedded    Embedded and firmware
 *   ?role=ai          AI, ML and RAG
 *   ?role=data        Data engineering and analytics
 *   ?role=cloud       Cloud, DevOps and SRE
 *   ?role=fullstack   Software engineering and full-stack
 *
 * `projects` lists data-project ids and `toolkit` lists data-toolkit ids from
 * index.html. Anything not listed follows in its usual order.
 */

const ROLES = {
  embedded: {
    summary: 'Soumyanil builds embedded software in C, C++ and ARM assembly: a preemptive real-time kernel for ARM Cortex-M3, and a processor simulator that runs real ARM firmware in the browser. He brings three years as a Software Development Engineer at PwC Acceleration Centers and a B.Tech in Electronics and Communication Engineering, and is pursuing an MS in Computer Science at UNC Charlotte.',
    projects: ['ember-rtos', 'cortex-m3-sim'],
    toolkit: ['embedded', 'languages'],
  },
  ai: {
    summary: 'Soumyanil builds and deploys AI applications: a RAG app that cites the page behind each answer, a resume matcher with Spark ML models over 111,199 job postings, and real-time text-to-motion generation. He brings three years as a Software Development Engineer at PwC Acceleration Centers, and is pursuing an MS in Computer Science at UNC Charlotte.',
    projects: ['sourcebook', 'motionlcm', 'resume-matcher'],
    toolkit: ['genai', 'ml', 'languages'],
  },
  data: {
    summary: 'Soumyanil builds data pipelines and dashboards: Apache Spark ranking and streaming over 111,199 job postings, interactive D3 analysis, and public Tableau workbooks. At PwC Acceleration Centers he spent three years as a Software Development Engineer and contributed to pipelines processing millions of records. He is pursuing an MS in Computer Science at UNC Charlotte.',
    projects: ['resume-matcher', 'netflix', 'tableau', 'sourcebook'],
    toolkit: ['data', 'languages', 'ml'],
  },
  cloud: {
    summary: 'Soumyanil ships containerized apps to the cloud: Apache Spark on Azure Container Apps, and a RAG app on Google Cloud Run with tests, build and deploy automated in GitHub Actions. He is certified in AWS and Azure, spent three years as a Software Development Engineer at PwC Acceleration Centers, and is pursuing an MS in Computer Science at UNC Charlotte.',
    projects: ['sourcebook', 'resume-matcher', 'matchtara'],
    toolkit: ['cloud', 'languages', 'frameworks'],
  },
  fullstack: {
    summary: 'Soumyanil spent three years as a Software Development Engineer at PwC Acceleration Centers building production systems in Java, Spring Boot, and React. He also builds full-stack apps end to end, including a TA and RA hiring platform in React, Node.js and PostgreSQL. He is pursuing an MS in Computer Science at UNC Charlotte.',
    projects: ['matchtara', 'sourcebook', 'resume-matcher'],
    toolkit: ['languages', 'frameworks', 'cloud'],
  },
};

// Other spellings that lead to the same view
const ALIASES = {
  firmware: 'embedded',
  ml: 'ai', genai: 'ai', rag: 'ai',
  analytics: 'data', 'data-engineer': 'data',
  devops: 'cloud', sre: 'cloud',
  'full-stack': 'fullstack', software: 'fullstack', swe: 'fullstack', sde: 'fullstack', backend: 'fullstack',
};

/** Move the listed children to the front of their container, in the given order. */
function bringForward(container, attribute, ids) {
  if (!container) return;
  const first = ids
    .map((id) => container.querySelector(`:scope > [data-${attribute}="${id}"]`))
    .filter(Boolean);
  container.prepend(...first);
}

export function initRoleView() {
  const asked = (new URLSearchParams(window.location.search).get('role') || '').trim().toLowerCase();
  const name = Object.hasOwn(ALIASES, asked) ? ALIASES[asked] : asked;
  if (!Object.hasOwn(ROLES, name)) return;
  const role = ROLES[name];

  const summary = document.querySelector('.hero-summary');
  if (summary) summary.textContent = role.summary;

  const grid = document.querySelector('.projects-grid');
  bringForward(grid, 'project', role.projects);
  grid?.querySelectorAll('.project-num').forEach((el, i) => { el.textContent = String(i + 1).padStart(2, '0'); });

  bringForward(document.querySelector('.tech-grid'), 'toolkit', role.toolkit);
}
