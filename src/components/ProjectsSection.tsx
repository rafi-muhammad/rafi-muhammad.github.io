import { useEffect, useState } from 'react';
import { ChevronRight, Coffee, ExternalLink, Route, Utensils, Wallet } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolioData';
import { GitHubIcon } from './Icons';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

function CardThumbnail({
  src,
  fallbackSrc,
  alt,
}: {
  src: string;
  fallbackSrc?: string;
  alt: string;
}) {
  const [activeSrc, setActiveSrc] = useState(src);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setActiveSrc(src);
    setIsLoaded(false);
  }, [src, fallbackSrc]);

  if (!activeSrc) return null;

  return (
    <>
      <img
        src={activeSrc}
        alt={alt}
        referrerPolicy="no-referrer"
        onLoad={() => setIsLoaded(true)}
        onError={() => {
          if (fallbackSrc && activeSrc !== fallbackSrc) {
            setActiveSrc(fallbackSrc);
          } else {
            setIsLoaded(false);
          }
        }}
        className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-500 group-hover:scale-105 ${
          isLoaded ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      />
      {isLoaded && (
        <div
          className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-slate-950/55 pointer-events-none"
          aria-hidden="true"
        />
      )}
    </>
  );
}

const FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'Semua' },
  { id: 'fullstack', label: 'Fullstack & PWA' },
  { id: 'ai', label: 'AI / Vision' },
  { id: 'data', label: 'Data Analytics' },
];

function renderBannerIcon(key: ProjectItem['iconKey']) {
  const cls = 'w-28 h-28 text-white';
  switch (key) {
    case 'road':
      return <Route className={cls} />;
    case 'coffee':
      return <Coffee className={cls} />;
    case 'wallet':
      return <Wallet className={cls} />;
    case 'utensils':
      return <Utensils className={cls} />;
  }
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(activeFilter));

  return (
    <section
      id="projects"
      className="scroll-mt-[4.5rem] py-16 sm:py-20 lg:py-24 px-6 lg:px-12 bg-slate-100/70 dark:bg-slate-900/40 border-t border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-7xl 2xl:max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 lg:mb-12 gap-6">
          <div>
            <span className="text-xs sm:text-sm uppercase tracking-widest font-extrabold text-blue-600 dark:text-blue-400">
              Project Showcase
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.5rem] font-extrabold text-slate-900 dark:text-white mt-1.5">
              Project &amp; Portofolio
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg mt-2.5 max-w-2xl leading-relaxed">
              Project yang pernah saya kerjakan selama kuliah maupun di luar perkuliahan, mulai dari aplikasi web, Computer Vision, hingga dashboard untuk analisis data.
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 hide-scrollbar" id="project-filters">
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid Cards Proyek */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => onSelectProject(project)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectProject(project);
                }
              }}
              role="button"
              tabIndex={0}
              className={`project-card cursor-pointer group rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-xl ${project.hoverBorder} transition-all duration-300 flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500`}
            >
              <div
                className={`h-52 sm:h-56 bg-gradient-to-br ${project.cardGradient} p-6 flex flex-col justify-between relative overflow-hidden`}
              >
                <div className="absolute right-0 bottom-0 opacity-15 transform translate-x-4 translate-y-4 pointer-events-none">
                  {renderBannerIcon(project.iconKey)}
                </div>
                <CardThumbnail
                  src={project.image}
                  fallbackSrc={project.imageFallback}
                  alt={`Thumbnail ${project.title}`}
                />
                <div className="flex justify-between items-center z-10 gap-2">
                  <span className="px-3 py-1 rounded-lg bg-white/20 backdrop-blur-md text-white text-xs font-bold">
                    {project.eyebrow}
                  </span>
                  {project.showPeriodInBanner ? (
                    <span className="text-xs text-blue-100 font-medium">{project.period}</span>
                  ) : (
                    <span className="text-white/80 group-hover:text-white transition-colors">
                      <ExternalLink className="w-4 h-4" />
                    </span>
                  )}
                </div>
                <div className="z-10 text-white">
                  <h4 className="font-bold text-xl sm:text-2xl leading-snug">{project.title}</h4>
                  <p className="text-sm text-white/85 mt-0.5">{project.cardSubtitle}</p>
                </div>
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
                    {project.cardDescription}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.cardTags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-3 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectProject(project);
                    }}
                    className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Lihat Detail Proyek</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <a
                    href={project.ctaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    title={project.ctaText}
                    aria-label={`${project.ctaText} ${project.title}`}
                    className="text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors p-1"
                  >
                    {project.ctaUrl.includes('github.com') ? (
                      <GitHubIcon className="w-5 h-5" />
                    ) : (
                      <ExternalLink className="w-5 h-5" />
                    )}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
