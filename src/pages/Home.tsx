import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Compass,
  FileText,
  GraduationCap,
  Image as ImageIcon,
  Layers,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import { HeroSection } from '../components/HeroSection';
import { ProfileHighlights } from '../components/ProfileHighlights';
import { AboutSection } from '../components/AboutSection';
import { useCvModal } from '../components/CvPreviewModal';
import {
  MagneticAction,
  RevealBlock,
  TiltCard,
} from '../components/motion/InteractivePrimitives';
import { profileData } from '../data/profile';
import { educationTimeline } from '../data/education';
import { leadershipExperience, phdGuidanceRecords } from '../data/experience';
import { publicationsCatalog } from '../data/publications';
import { achievementsList } from '../data/achievements';
import { academicEvents } from '../data/events';

const portfolioChapters = [
  {
    num: '01',
    to: '/about',
    title: 'About & Academic Philosophy',
    meta: 'Biography · Pedagogy · Governance',
    summary:
      'Explore a 24-year career spanning postgraduate finance instruction, institutional stewardship, and ethical scholarship.',
    stat: '24+ Years Experience',
    icon: Compass,
  },
  {
    num: '02',
    to: '/academic-journey',
    title: 'Academic Journey & Degrees',
    meta: 'Ph.D. · M.Phil. · M.B.A. · M.Com.',
    summary:
      'Chronological credentials from foundational commerce honors to doctoral research in banking and capital adequacy.',
    stat: `${educationTimeline.length} Verified Degrees`,
    icon: GraduationCap,
  },
  {
    num: '03',
    to: '/leadership',
    title: 'Institutional Leadership',
    meta: 'Director · IQAC Chair · RAC Chair',
    summary:
      'Executive governance mandates, accreditation readiness cycles, and university-level doctoral selection committees.',
    stat: `${leadershipExperience.length} Executive Mandates`,
    icon: ShieldCheck,
  },
  {
    num: '04',
    to: '/research',
    title: 'Research & Ph.D. Supervision',
    meta: 'Banking · Taxation · Wealth-Tech',
    summary:
      'Interactive exploration of active empirical research domains alongside completed and ongoing doctoral dissertations.',
    stat: `${phdGuidanceRecords.length} Featured Scholars`,
    icon: Layers,
  },
  {
    num: '05',
    to: '/publications',
    title: 'Publications Archive',
    meta: 'Textbooks · Journals · Conferences',
    summary:
      'Searchable catalog of ISBN textbooks and peer-reviewed papers with one-click APA 7th and BibTeX citation export.',
    stat: `${publicationsCatalog.length} Cataloged Works`,
    icon: BookOpen,
  },
  {
    num: '06',
    to: '/achievements',
    title: 'Honors & Recognitions',
    meta: 'Awards · Fellowships · Warrants',
    summary:
      'Inspect distinguished educator laureates, editorial board warrants, and archival certificate plates in a lightbox viewer.',
    stat: `${achievementsList.length} Citations`,
    icon: Award,
  },
  {
    num: '07',
    to: '/gallery',
    title: 'Academic Activities Gallery',
    meta: 'Conferences · FDPs · Symposia',
    summary:
      'Filterable visual plates documenting national conclaves, keynote addresses, book launches, and faculty workshops.',
    stat: `${academicEvents.length} Archival Plates`,
    icon: ImageIcon,
  },
  {
    num: '08',
    to: '/contact',
    title: 'Correspondence & Office',
    meta: 'NIMG Pune · Direct Inquiry',
    summary:
      'Institutional coordinates, verified scholarly profile registries, and direct academic inquiry submission.',
    stat: 'Pune · Academic Block A',
    icon: Mail,
  },
];

export function Home() {
  const { openCvModal } = useCvModal();

  return (
    <>
      <HeroSection />
      <ProfileHighlights />

      {/* Executive Biography Lead-In */}
      <AboutSection />

      {/* Multipage Executive Portal Grid with Interactive 3D Tilt Cards */}
      <section
        aria-labelledby="multipage-portal-heading"
        className="border-b border-[#12263F]/12 bg-[#FAFBFD] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <RevealBlock>
            <div className="flex flex-col gap-4 border-b border-[#12263F]/12 pb-8 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="font-mono text-xs tracking-[0.16em] uppercase text-[#98522E]">
                  Portfolio Chapters · Dedicated Pages
                </p>
                <h2
                  id="multipage-portal-heading"
                  className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#12263F]"
                >
                  Explore the Academic Dossier
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#556272]">
                Select any chapter below to navigate directly to its dedicated page—complete with interactive filters, citation exporters, and archival plates.
              </p>
            </div>
          </RevealBlock>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {portfolioChapters.map((chapter, idx) => {
              const Icon = chapter.icon;
              return (
                <motion.div
                  key={chapter.to}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.42,
                    delay: idx * 0.04,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="h-full"
                >
                  <TiltCard maxTilt={7} glareOpacity={0.16} fullHeight>
                    <Link
                      to={chapter.to}
                      className="group flex h-full flex-col justify-between border border-[#12263F]/14 bg-white p-6 transition-colors duration-200 hover:border-[#B86B43]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#12263F]"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs font-medium text-[#98522E] tabular-nums">
                            {chapter.num}
                          </span>
                          <Icon
                            className="h-4 w-4 text-[#556272] transition-colors duration-200 group-hover:text-[#98522E]"
                            aria-hidden="true"
                          />
                        </div>

                        <h3 className="mt-4 font-serif text-xl font-semibold text-[#12263F] leading-snug transition-colors group-hover:text-[#98522E]">
                          {chapter.title}
                        </h3>

                        <p className="mt-1.5 text-[11px] font-mono text-[#556272]">
                          {chapter.meta}
                        </p>

                        <p className="mt-3 text-sm leading-relaxed text-[#556272]">
                          {chapter.summary}
                        </p>
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-[#12263F]/10 pt-4 text-xs">
                        <span className="font-mono text-[#12263F]/80 tabular-nums">
                          {chapter.stat}
                        </span>
                        <span className="inline-flex items-center gap-1 font-medium text-[#98522E]">
                          <span>Open</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </Link>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dark Executive Correspondence & Curriculum Vitae Band */}
      <section className="bg-[#1D3554] py-16 sm:py-20 text-[#F4F6F9]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <RevealBlock>
            <div className="grid grid-cols-1 gap-8 border border-[#F4F6F9]/15 bg-[#12263F] p-8 sm:p-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="font-mono text-xs tracking-[0.16em] uppercase text-[#D68D66]">
                  Executive Dossier &amp; Academic Correspondence
                </p>
                <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#F4F6F9] leading-tight">
                  Invited Lectures, Accreditation Panels &amp; Doctoral Inquiries
                </h2>
                <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-[#F4F6F9]/80">
                  Download the structured PDF Curriculum Vitae for university records or connect directly with the academic office at {profileData.primaryInstitution}.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 lg:col-span-5 lg:justify-end">
                <MagneticAction strength={0.24}>
                  <button
                    type="button"
                    onClick={openCvModal}
                    className="inline-flex items-center gap-2 bg-[#98522E] px-6 py-3.5 text-sm font-medium text-[#F4F6F9] hover:bg-[#B86B43] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    <span>Preview &amp; Download CV</span>
                  </button>
                </MagneticAction>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 border border-[#F4F6F9]/30 bg-transparent px-5 py-3.5 text-sm font-medium text-[#F4F6F9] hover:border-[#D68D66] hover:text-[#D68D66] transition-colors whitespace-nowrap"
                >
                  <span>Contact Office</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>
    </>
  );
}
