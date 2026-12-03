import { useRef, useState } from 'react';
import { Award, Briefcase, ChevronRight, GraduationCap, Users, ZoomIn } from 'lucide-react';
import {
  CERTIFICATIONS,
  DICODING_LOGO_URL,
  EDUCATION_AND_ORG,
  TRAININGS,
  WORK_EXPERIENCES,
} from '../data/portfolioData';
import { GoogleLogo } from './Icons';
import { SafeImage } from './SafeImage';

export type ExperienceTab = 'work' | 'cert' | 'training' | 'org';

export interface LightboxPayload {
  src: string;
  title: string;
  sub: string;
}

interface ExperienceSectionProps {
  onOpenLightbox: (payload: LightboxPayload) => void;
}

const TABS: {
  id: ExperienceTab;
  title: string;
  sub: string;
  icon: typeof Briefcase;
}[] = [
  {
    id: 'work',
    title: 'Pengalaman Magang & Kerja',
    sub: '3 Posisi • Industri & Akademik',
    icon: Briefcase,
  },
  {
    id: 'cert',
    title: 'Sertifikasi Keahlian',
    sub: '4 Sertifikasi',
    icon: Award,
  },
  {
    id: 'training',
    title: 'Pelatihan',
    sub: '8 Program Pelatihan',
    icon: GraduationCap,
  },
  {
    id: 'org',
    title: 'Pendidikan & Organisasi',
    sub: 'Telkom University & HDSI',
    icon: Users,
  },
];

export function ExperienceSection({ onOpenLightbox }: ExperienceSectionProps) {
  const [activeTab, setActiveTab] = useState<ExperienceTab>('work');
  const scrollPanelRef = useRef<HTMLDivElement>(null);

  const handleSelectTab = (tabId: ExperienceTab) => {
    setActiveTab(tabId);
    if (scrollPanelRef.current) {
      scrollPanelRef.current.scrollTop = 0;
    }
  };

  return (
    <section
      id="experience"
      className="scroll-mt-[4.5rem] min-h-[calc(100vh-4.5rem)] py-6 px-6 lg:px-12 max-w-7xl 2xl:max-w-[1400px] mx-auto flex flex-col justify-center"
    >
      <div className="text-center max-w-2xl mx-auto mb-6">
        <span className="text-xs sm:text-sm uppercase tracking-widest font-extrabold text-blue-600 dark:text-blue-400">
          Latar Belakang
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-[2.5rem] font-extrabold text-slate-900 dark:text-white mt-1.5">
          Pengalaman &amp; Sertifikasi
        </h2>
        <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg mt-2.5 leading-relaxed">
          Berisi pengalaman yang saya dapatkan selama kuliah, mulai dari pendidikan, magang, pekerjaan, hingga pelatihan dan kegiatan organisasi.
        </p>
      </div>

      {/* Master-Detail Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left Column: Selectable Category List */}
        <div
          className="lg:col-span-4 lg:sticky lg:top-24 flex flex-col gap-3"
          role="tablist"
          aria-label="Kategori Pengalaman dan Kualifikasi"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            const IconComponent = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectTab(tab.id)}
                className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 flex items-center justify-between gap-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  isActive
                    ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-500/20 ring-2 ring-blue-500/30'
                    : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700'
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-blue-100 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400'
                    }`}
                  >
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="font-bold text-base block leading-snug">{tab.title}</span>
                    <span
                      className={`text-xs sm:text-[13px] block mt-0.5 ${
                        isActive ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {tab.sub}
                    </span>
                  </div>
                </div>
                <ChevronRight
                  className={`w-4 h-4 shrink-0 transition-opacity ${
                    isActive ? 'opacity-90' : 'opacity-40'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Right Column: Active Detail Panel (Independent Vertical Scroll) */}
        <div
          ref={scrollPanelRef}
          id="exp-detail-scroll"
          className="lg:col-span-8 p-6 sm:p-7 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/90 shadow-sm h-[480px] lg:h-[calc(100vh-16rem)] lg:min-h-[460px] lg:max-h-[680px] overflow-y-auto exp-scroll-panel"
        >
          {/* Panel 1: MAGANG & KERJA */}
          {activeTab === 'work' && (
            <div>
              <div className="flex items-center gap-3.5 mb-6 pb-5 border-b border-slate-100 dark:border-slate-800">
                <div className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                    Pengalaman Magang &amp; Kerja
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Industri, Riset &amp; Akademik
                  </p>
                </div>
              </div>

              <div className="space-y-7 relative border-l-2 border-slate-200 dark:border-slate-800 ml-5 pl-6">
                {WORK_EXPERIENCES.map((item) => (
                  <div
                    key={item.id}
                    className="relative group flex flex-col sm:flex-row sm:items-start justify-between gap-5 sm:gap-6"
                  >
                    <span
                      className={`absolute -left-[31px] top-1.5 w-3 h-3 rounded-full ring-4 ring-white dark:ring-slate-900 ${
                        item.isCurrent ? 'bg-blue-600' : 'bg-slate-400 dark:bg-slate-600'
                      }`}
                    />
                    <div className="flex-1 min-w-0">
                      <span
                        className={`text-xs sm:text-[13px] font-semibold px-2.5 py-0.5 rounded-md inline-block ${
                          item.isCurrent
                            ? 'bg-blue-50 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {item.period}
                      </span>
                      <h4 className="font-bold text-lg sm:text-xl text-slate-900 dark:text-white mt-1.5 leading-snug">
                        {item.title}
                      </h4>
                      <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                        {item.organization}
                      </p>
                      <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenLightbox({
                          src: item.image,
                          title: item.lightboxTitle,
                          sub: item.lightboxSub,
                        })
                      }
                      aria-label={`Perbesar foto dokumentasi ${item.lightboxTitle}`}
                      className="group/thumb relative w-full sm:w-60 md:w-64 xl:w-72 aspect-[4/3] sm:self-center shrink-0 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/80 bg-slate-100 dark:bg-slate-800 shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                    >
                      <SafeImage
                        src={item.image}
                        alt={item.imageAlt}
                        className="w-full h-full object-cover group-hover/thumb:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-slate-950/0 group-hover/thumb:bg-slate-950/35 transition-colors flex items-center justify-center">
                        <span className="w-8 h-8 rounded-full bg-white/90 text-slate-900 shadow-md flex items-center justify-center opacity-0 group-hover/thumb:opacity-100 scale-90 group-hover/thumb:scale-100 transition-all duration-200">
                          <ZoomIn className="w-4 h-4" />
                        </span>
                      </div>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Panel 2: SERTIFIKASI PROFESIONAL */}
          {activeTab === 'cert' && (
            <div>
              <div className="flex items-center gap-3.5 mb-6 pb-5 border-b border-slate-100 dark:border-slate-800">
                <div className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                    Sertifikasi Keahlian
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Standarisasi &amp; Lisensi Kompetensi
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.id}
                    className="group p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-start gap-3.5 flex-1 min-w-0">
                      <div
                        className={`w-12 h-11 rounded-xl bg-white border border-slate-200/90 shadow-sm flex items-center justify-center mt-0.5 shrink-0 ${
                          cert.logoType === 'google'
                            ? 'p-2'
                            : cert.logoType === 'dts'
                              ? 'p-1.5'
                              : 'p-1'
                        }`}
                        title={cert.logoTitle}
                      >
                        {cert.logoType === 'google' ? (
                          <GoogleLogo />
                        ) : (
                          <SafeImage
                            src={cert.logoUrl ?? ''}
                            alt={`Logo ${cert.logoTitle}`}
                            className="w-full h-full object-contain"
                          />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white leading-snug">
                            {cert.title}
                          </h4>
                          <span className="text-xs sm:text-[13px] font-medium text-slate-500 dark:text-slate-400">
                            {cert.period}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                          {cert.issuer}
                        </p>
                        <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                          {cert.description}
                        </p>
                      </div>
                    </div>

                    {cert.certImage !== undefined && (
                      <button
                        type="button"
                        onClick={() =>
                          onOpenLightbox({
                            src: cert.certImage!,
                            title: cert.title,
                            sub: cert.issuer,
                          })
                        }
                        aria-label={`Perbesar foto sertifikat ${cert.title}`}
                        className={`group/thumb relative w-full ${
                          cert.aspect === '3/4'
                            ? 'sm:w-44 md:w-48 aspect-[3/4]'
                            : 'sm:w-56 md:w-60 xl:w-64 aspect-[4/3]'
                        } shrink-0 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-900 shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500`}
                      >
                        <SafeImage
                          src={cert.certImage}
                          alt={cert.certImageAlt ?? cert.title}
                          className="w-full h-full object-cover group-hover/thumb:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-slate-950/0 group-hover/thumb:bg-slate-950/35 transition-colors flex items-center justify-center">
                          <span className="w-8 h-8 rounded-full bg-white/90 text-slate-900 shadow-md flex items-center justify-center opacity-0 group-hover/thumb:opacity-100 scale-90 group-hover/thumb:scale-100 transition-all duration-200">
                            <ZoomIn className="w-4 h-4" />
                          </span>
                        </div>
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Panel 3: PELATIHAN & KURSUS */}
          {activeTab === 'training' && (
            <div>
              <div className="flex items-center gap-3.5 mb-6 pb-5 border-b border-slate-100 dark:border-slate-800">
                <div className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">Pelatihan</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Dicoding Indonesia • Sertifikasi Kompetensi Mandiri
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {TRAININGS.map((course) => (
                  <div
                    key={course.id}
                    className="p-4 sm:p-4.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 flex items-start gap-3"
                  >
                    <div
                      className="w-10 h-10 rounded-xl bg-white border border-slate-200/90 dark:border-slate-700/80 shadow-sm flex items-center justify-center shrink-0 mt-0.5 p-1"
                      title="Dicoding Indonesia"
                    >
                      <SafeImage
                        src={DICODING_LOGO_URL}
                        alt="Logo Dicoding Indonesia"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h4 className="font-bold text-base text-slate-900 dark:text-white leading-snug">
                          {course.title}
                        </h4>
                        <span
                          className={`text-xs px-2 py-0.5 rounded font-semibold shrink-0 whitespace-nowrap ${
                            course.isRecent
                              ? 'bg-emerald-50 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400'
                              : 'bg-blue-50 dark:bg-blue-900/40 text-blue-700 dark:text-blue-400'
                          }`}
                        >
                          {course.date}
                        </span>
                      </div>
                      <p className="text-xs sm:text-[13px] font-medium text-slate-500 dark:text-slate-400">
                        Dicoding Indonesia • ID: {course.credentialId}
                      </p>
                      <span className="inline-block mt-2 text-xs px-2.5 py-0.5 rounded-md bg-slate-200/70 dark:bg-slate-700/70 text-slate-700 dark:text-slate-300 font-medium">
                        {course.tag}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Panel 4: PENDIDIKAN & ORGANISASI */}
          {activeTab === 'org' && (
            <div>
              <div className="flex items-center gap-3.5 mb-6 pb-5 border-b border-slate-100 dark:border-slate-800">
                <div className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                    Pendidikan &amp; Organisasi
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Latar Belakang Akademik &amp; Himpunan
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {EDUCATION_AND_ORG.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <h4 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white leading-snug">
                        {item.title}
                      </h4>
                      <span className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium">
                        {item.period}
                      </span>
                    </div>
                    <p
                      className={`text-sm font-semibold ${
                        item.isHighlight
                          ? 'text-blue-600 dark:text-blue-400'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {item.subtitle}
                    </p>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
