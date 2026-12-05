import { jsPDF } from 'jspdf';
import { profileData } from '../data/profile';
import { educationTimeline } from '../data/education';
import { leadershipExperience, phdGuidanceRecords } from '../data/experience';
import { publicationsCatalog } from '../data/publications';
import { achievementsList } from '../data/achievements';

const COLORS = {
  prussian: [18, 38, 63] as const,
  copper: [152, 82, 46] as const,
  ink: [26, 32, 44] as const,
  muted: [85, 98, 114] as const,
  rule: [204, 214, 226] as const,
  surface: [244, 246, 249] as const,
  white: [255, 255, 255] as const,
};

function triggerBlobDownload(blob: Blob, filename: string): boolean {
  if (typeof document === 'undefined' || typeof URL === 'undefined') {
    return false;
  }
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.rel = 'noopener noreferrer';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
  return true;
}

export function generateAcademicCvPdf(): string {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 46;
  const contentWidth = pageWidth - marginX * 2;
  const rightColReserve = 104;
  const bottomLimit = pageHeight - 54;
  let y = 0;

  const ensureSpace = (neededHeight: number) => {
    if (y + neededHeight > bottomLimit) {
      doc.addPage();
      y = 48;
    }
  };

  const drawSectionHeading = (title: string) => {
    ensureSpace(36);
    y += 12;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(...COLORS.prussian);
    doc.text(title.toUpperCase(), marginX, y);
    y += 5;
    doc.setDrawColor(...COLORS.copper);
    doc.setLineWidth(1.1);
    doc.line(marginX, y, marginX + 52, y);
    doc.setDrawColor(...COLORS.rule);
    doc.setLineWidth(0.6);
    doc.line(marginX + 52, y, pageWidth - marginX, y);
    y += 15;
  };

  const writeWrappedText = (
    text: string,
    x: number,
    maxWidth: number,
    lineHeight: number,
    fontStyle: 'normal' | 'bold' | 'italic' = 'normal',
    fontSize = 9.5,
    color: readonly [number, number, number] = COLORS.ink,
    fontFamily: 'helvetica' | 'times' = 'helvetica'
  ) => {
    doc.setFont(fontFamily, fontStyle);
    doc.setFontSize(fontSize);
    doc.setTextColor(...color);
    const lines = doc.splitTextToSize(text, maxWidth) as string[];
    lines.forEach((line) => {
      ensureSpace(lineHeight + 2);
      doc.text(line, x, y);
      y += lineHeight;
    });
  };

  const writeRowWithRightMeta = (
    title: string,
    rightMeta: string,
    fontSize = 9.5,
    lineHeight = 12.5
  ) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(fontSize);
    const lines = doc.splitTextToSize(title, contentWidth - rightColReserve) as string[];
    ensureSpace(lines.length * lineHeight + 16);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.3);
    doc.setTextColor(...COLORS.copper);
    doc.text(rightMeta, pageWidth - marginX, y, { align: 'right' });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(fontSize);
    doc.setTextColor(...COLORS.prussian);
    lines.forEach((line) => {
      doc.text(line, marginX, y);
      y += lineHeight;
    });
  };

  // Top Executive Header Banner
  doc.setFillColor(...COLORS.prussian);
  doc.rect(0, 0, pageWidth, 128, 'F');

  doc.setFillColor(...COLORS.copper);
  doc.rect(0, 125, pageWidth, 3, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(214, 141, 102);
  doc.text('CURRICULUM VITAE  ·  EXECUTIVE ACADEMIC DOSSIER', marginX, 34);

  doc.setFont('times', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(...COLORS.white);
  doc.text(profileData.fullName, marginX, 58);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(232, 238, 245);
  doc.text(
    `${profileData.primaryDesignation} — ${profileData.primaryInstitution}`,
    marginX,
    77
  );
  doc.text(profileData.secondaryDesignation, marginX, 92);

  doc.setFontSize(8.5);
  doc.setTextColor(214, 141, 102);
  doc.text(
    `${profileData.institutionLocation}   |   ${profileData.contact.officialEmail.value}   |   ${profileData.contact.officePhone.value}`,
    marginX,
    111
  );

  y = 148;

  // Executive Highlights Strip
  const colW = contentWidth / 4;
  doc.setFillColor(...COLORS.surface);
  doc.rect(marginX, y, contentWidth, 44, 'F');
  doc.setDrawColor(...COLORS.rule);
  doc.setLineWidth(0.5);
  doc.rect(marginX, y, contentWidth, 44, 'S');

  profileData.highlights.forEach((h, idx) => {
    const cx = marginX + idx * colW + 10;
    if (idx > 0) {
      doc.line(marginX + idx * colW, y + 6, marginX + idx * colW, y + 38);
    }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7);
    doc.setTextColor(...COLORS.copper);
    doc.text(h.label.toUpperCase(), cx, y + 14);
    doc.setFont('times', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(...COLORS.prussian);
    doc.text(h.value, cx, y + 30);
  });

  y += 60;

  // Profile Summary
  drawSectionHeading('Executive Academic Profile');
  writeWrappedText(profileData.aboutSummary[0], marginX, contentWidth, 13.5, 'normal', 9.5, COLORS.ink);
  y += 4;
  writeWrappedText(profileData.aboutSummary[1], marginX, contentWidth, 13.5, 'normal', 9.5, COLORS.muted);

  // Academic Qualifications
  drawSectionHeading('Academic Qualifications');
  educationTimeline.forEach((edu) => {
    writeRowWithRightMeta(`${edu.degree} (${edu.specialization})`, edu.period, 9.5, 12);
    writeWrappedText(edu.institution, marginX, contentWidth, 12, 'normal', 8.8, COLORS.muted);
    y += 3;
  });

  // Institutional Leadership & Experience
  drawSectionHeading('Institutional Leadership & Experience');
  leadershipExperience.forEach((role) => {
    writeRowWithRightMeta(role.position, role.duration, 9.8, 12.5);
    writeWrappedText(
      `${role.organization} · ${role.location}`,
      marginX,
      contentWidth,
      12,
      'italic',
      8.8,
      COLORS.muted
    );
    role.responsibilities.slice(0, 2).forEach((item) => {
      writeWrappedText(`•  ${item}`, marginX + 8, contentWidth - 8, 12.5, 'normal', 8.8, COLORS.ink);
    });
    y += 5;
  });

  // Research Domains
  drawSectionHeading('Core Research Domains');
  profileData.researchDomains.forEach((domain) => {
    ensureSpace(32);
    writeWrappedText(domain.title, marginX, contentWidth, 12, 'bold', 9.3, COLORS.prussian);
    writeWrappedText(domain.summary, marginX, contentWidth, 12.5, 'normal', 8.8, COLORS.muted);
    y += 4;
  });

  // Doctoral Supervision
  drawSectionHeading('Doctoral (Ph.D.) Research Supervision');
  phdGuidanceRecords.forEach((scholar) => {
    writeRowWithRightMeta(
      `${scholar.scholarName} (${scholar.researchArea})`,
      `${scholar.status} · ${scholar.yearOrStage}`,
      9.2,
      12
    );
    writeWrappedText(scholar.topic, marginX + 8, contentWidth - 8, 12, 'italic', 8.8, COLORS.muted);
    y += 4;
  });

  // Selected Publications
  drawSectionHeading('Selected Authored Books & Scholarly Publications');
  publicationsCatalog.forEach((pub) => {
    ensureSpace(34);
    writeWrappedText(
      `${pub.title} (${pub.year})`,
      marginX,
      contentWidth,
      12.5,
      'bold',
      9.2,
      COLORS.prussian
    );
    writeWrappedText(
      `${pub.authors} · ${pub.venue} · ${pub.identifierLabel}: ${pub.identifierValue}`,
      marginX + 8,
      contentWidth - 8,
      11.5,
      'normal',
      8.5,
      COLORS.muted
    );
    y += 4;
  });

  // Honors & Recognitions
  drawSectionHeading('Honors, Fellowships & Institutional Recognitions');
  achievementsList.slice(0, 4).forEach((ach) => {
    writeRowWithRightMeta(`${ach.title} — ${ach.institution}`, ach.year, 9.2, 12);
    y += 3;
  });

  // Add clean running footers to every page
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setDrawColor(...COLORS.rule);
    doc.setLineWidth(0.5);
    doc.line(marginX, pageHeight - 36, pageWidth - marginX, pageHeight - 36);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...COLORS.muted);
    doc.text(
      `${profileData.fullName} · Academic Curriculum Vitae (Sample Portfolio Template)`,
      marginX,
      pageHeight - 22
    );
    doc.text(`Page ${i} of ${totalPages}`, pageWidth - marginX, pageHeight - 22, {
      align: 'right',
    });
  }

  const filename = 'Prof_Dr_Arvind_K_Sharma_CV.pdf';
  if (typeof document !== 'undefined') {
    const blob = doc.output('blob');
    if (!triggerBlobDownload(blob, filename)) {
      doc.save(filename);
    }
  } else {
    doc.save(filename);
  }
  return filename;
}
