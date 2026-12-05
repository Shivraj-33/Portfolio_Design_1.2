import { Link } from 'react-router-dom';
import { ExternalLink, FileText } from 'lucide-react';
import { profileData } from '../data/profile';
import { useCvModal } from './CvPreviewModal';
import { MagneticAction } from './motion/InteractivePrimitives';

const primaryFooterLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/academic-journey', label: 'Academic Journey' },
  { to: '/leadership', label: 'Leadership' },
  { to: '/research', label: 'Research' },
];

const secondaryFooterLinks = [
  { to: '/publications', label: 'Publications' },
  { to: '/achievements', label: 'Achievements' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
];

export function SiteFooter() {
  const currentYear = new Date().getFullYear();
  const { openCvModal } = useCvModal();

  return (
    <footer className="border-t border-[#B86B43]/35 bg-[#12263F] text-[#F4F6F9]">
      <div className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8 lg:px-12 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Identity Column */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center border border-[#D68D66]/70 bg-[#0B1829] font-serif text-sm font-semibold text-[#F4F6F9]">
                {profileData.monogram}
              </span>
              <div>
                <p className="font-serif text-xl font-semibold text-[#F4F6F9]">
                  {profileData.fullName}
                </p>
                <p className="text-xs text-[#D68D66]">{profileData.primaryDesignation}</p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#F4F6F9]/80 tracking-[0.01em]">
              {profileData.footerStatement}
            </p>
            <div className="mt-6">
              <MagneticAction strength={0.2}>
                <button
                  type="button"
                  onClick={openCvModal}
                  className="inline-flex items-center gap-2 border border-[#D68D66]/70 bg-[#0B1829]/60 px-4 py-2.5 text-xs font-medium text-[#F4F6F9] hover:bg-[#98522E] hover:border-[#D68D66] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <FileText className="h-3.5 w-3.5 text-[#D68D66]" aria-hidden="true" />
                  <span>Preview &amp; Download CV</span>
                </button>
              </MagneticAction>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-4">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#D68D66]">
              Portfolio Sections
            </p>
            <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              <div className="space-y-2.5">
                {primaryFooterLinks.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="block text-[#F4F6F9]/80 hover:text-white hover:translate-x-0.5 transition-all duration-150"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <div className="space-y-2.5">
                {secondaryFooterLinks.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="block text-[#F4F6F9]/80 hover:text-white hover:translate-x-0.5 transition-all duration-150"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Institutional Coordinates */}
          <div className="lg:col-span-3">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#D68D66]">
              Institutional Affiliation
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#F4F6F9]/80">
              {profileData.contact.institutionalAddress}
            </p>
            <div className="mt-4 space-y-1.5 text-xs text-[#F4F6F9]/75 font-mono">
              <p>Email · {profileData.contact.officialEmail.value}</p>
              <p>Tel · {profileData.contact.officePhone.value}</p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#F4F6F9]/15 pt-6 text-xs text-[#F4F6F9]/70 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <p className="tabular-nums">
              &copy; {currentYear} {profileData.fullName}. Academic Leadership Portfolio.
            </p>
            <p className="text-[#F4F6F9]/60">
              (Sample Portfolio Template). All illustrative content.
            </p>
          </div>

          <p className="text-[#F4F6F9]/80">
            Designed By{' '}
            <a
              href="https://dypcoeiincubationcentre.com/index.html"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[#D68D66] underline decoration-[#D68D66]/50 underline-offset-4 hover:text-white hover:decoration-white transition-colors"
            >
              <span>Incubation center</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
