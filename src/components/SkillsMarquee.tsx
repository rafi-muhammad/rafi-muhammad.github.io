import type { ReactNode } from 'react';
import {
  DjangoIcon,
  DockerIcon,
  FastApiIcon,
  GitIcon,
  GraphqlIcon,
  JavaScriptIcon,
  LaravelIcon,
  LinuxNginxIcon,
  NodeIcon,
  PhpIcon,
  PostgresMysqlIcon,
  PowerBiIcon,
  PythonIcon,
  ReactIcon,
  SqliteIcon,
  TailwindIcon,
  TypeScriptIcon,
  VitestPlaywrightIcon,
  ViteIcon,
  VueIcon,
  Yolov8Icon,
} from './Icons';

interface TechBadge {
  name: string;
  hoverBorder?: string;
  renderIcon: () => ReactNode;
}

const ROW_1: TechBadge[] = [
  { name: 'Laravel Framework', hoverBorder: 'hover:border-red-500', renderIcon: () => <LaravelIcon /> },
  { name: 'React.js', hoverBorder: 'hover:border-cyan-400', renderIcon: () => <ReactIcon /> },
  { name: 'Node.js Express', hoverBorder: 'hover:border-green-600', renderIcon: () => <NodeIcon /> },
  { name: 'Python', hoverBorder: 'hover:border-blue-500', renderIcon: () => <PythonIcon /> },
  { name: 'Django', hoverBorder: 'hover:border-emerald-600', renderIcon: () => <DjangoIcon /> },
  { name: 'FastAPI', hoverBorder: 'hover:border-teal-500', renderIcon: () => <FastApiIcon /> },
  { name: 'PHP', hoverBorder: 'hover:border-indigo-400', renderIcon: () => <PhpIcon /> },
  { name: 'JavaScript', hoverBorder: 'hover:border-yellow-400', renderIcon: () => <JavaScriptIcon /> },
  { name: 'Tailwind CSS', hoverBorder: 'hover:border-sky-400', renderIcon: () => <TailwindIcon /> },
  { name: 'PostgreSQL / MySQL', hoverBorder: 'hover:border-blue-600', renderIcon: () => <PostgresMysqlIcon /> },
  { name: 'Docker Container', hoverBorder: 'hover:border-sky-500', renderIcon: () => <DockerIcon /> },
];

const ROW_2: TechBadge[] = [
  { name: 'Git & GitHub CI/CD', renderIcon: () => <GitIcon /> },
  { name: 'Vue.js / Nuxt', renderIcon: () => <VueIcon /> },
  { name: 'RESTful API & GraphQL', renderIcon: () => <GraphqlIcon /> },
  { name: 'TypeScript', renderIcon: () => <TypeScriptIcon /> },
  { name: 'Vite', renderIcon: () => <ViteIcon /> },
  { name: 'SQLite', renderIcon: () => <SqliteIcon /> },
  { name: 'Vitest & Playwright', renderIcon: () => <VitestPlaywrightIcon /> },
  { name: 'YOLOv8 / Computer Vision', renderIcon: () => <Yolov8Icon /> },
  { name: 'Power BI', renderIcon: () => <PowerBiIcon /> },
  { name: 'Linux Nginx Deployment', renderIcon: () => <LinuxNginxIcon /> },
];

export function SkillsMarquee() {
  return (
    <section
      id="skills"
      className="scroll-mt-[4.5rem] py-14 sm:py-16 bg-white dark:bg-slate-900/60 border-y border-slate-200 dark:border-slate-800/80 overflow-hidden"
    >
      <div className="max-w-7xl 2xl:max-w-[1400px] mx-auto px-6 lg:px-12 mb-8 text-center">
        <span className="text-xs sm:text-sm uppercase tracking-widest font-extrabold text-blue-600 dark:text-blue-400">
          TEKNOLOGI
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-1.5">
          Teknologi yang Digunakan
        </h2>
        <p className="text-base sm:text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto mt-2.5 leading-relaxed">
          Berikut beberapa bahasa pemrograman, framework, dan tools yang pernah saya gunakan dalam mengerjakan berbagai proyek.
        </p>
      </div>

      {/* Marquee Track Row 1 */}
      <div className="relative w-full overflow-hidden flex py-3">
        <div className="flex gap-6 animate-marquee whitespace-nowrap min-w-full">
          {[...ROW_1, ...ROW_1].map((tech, idx) => (
            <div
              key={`r1-${tech.name}-${idx}`}
              className={`inline-flex items-center gap-3 px-6 py-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700/70 shadow-sm transition-colors ${
                tech.hoverBorder ?? ''
              }`}
            >
              {tech.renderIcon()}
              <span className="font-semibold text-slate-800 dark:text-slate-200 text-sm sm:text-base">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Marquee Track Row 2 (Reverse) */}
      <div className="relative w-full overflow-hidden flex py-2 mt-2">
        <div className="flex gap-6 animate-marquee-reverse whitespace-nowrap min-w-full">
          {[...ROW_2, ...ROW_2].map((tech, idx) => (
            <div
              key={`r2-${tech.name}-${idx}`}
              className="inline-flex items-center gap-3 px-6 py-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700/70 shadow-sm"
            >
              {tech.renderIcon()}
              <span className="font-semibold text-slate-800 dark:text-slate-200 text-sm sm:text-base">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
