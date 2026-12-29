import type { Project } from './types';

/* The tools with a logo in public/assets/tools, in the order the work page offers them. */
export const tools = [
  { id: 'apollo', name: 'Apollo', file: 'apollo.svg' },
  { id: 'clay', name: 'Clay', file: 'clay.png' },
  { id: 'hubspot', name: 'HubSpot', file: 'hubspot.svg' },
  { id: 'n8n', name: 'n8n', file: 'n8n.svg' },
  { id: 'python', name: 'Python', file: 'python.svg' },
];
export const projectTools = (project: Project) => tools.filter(tool => project.stack.includes(tool.name));
