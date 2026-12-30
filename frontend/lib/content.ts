import siteProfile from "../content/site-profile.json";
import nav from "../content/nav.json";
import announcements from "../content/announcements.json";
import events from "../content/events.json";
import whyRecruit from "../content/why-recruit.json";
import documents from "../content/documents.json";
import instituteFacts from "../content/institute-facts.json";
import recruitersPage from "../content/recruiters.json";
import studentsPage from "../content/students.json";
import team from "../content/team.json";
import procedure from "../content/procedure.json";
import internshipProcedure from "../content/internship-procedure.json";
import messages from "../content/messages.json";
import faq from "../content/faq.json";
import eligibility from "../content/eligibility.json";
import contact from "../content/contact.json";
import industryConclave2026 from "../content/industry-conclave-2026.json";

export type NavItem = {
  label: string;
  href: string;
  location: string;
  order: number;
  external: boolean;
  active: boolean;
  note?: string;
  children?: Array<{ label: string; href: string }>;
};

export type Announcement = {
  id: string;
  title: string;
  type: string;
  bodyText: string;
  date: string | null;
  dateStatus: string;
  linkUrl: string | null;
  linkLabel?: string;
  contactEmail: string | null;
  active: boolean;
};

export type EventItem = {
  id: string;
  slug: string;
  title: string;
  status: "past" | "archived";
  date: string | null;
  dateDisplay: string;
  venue: string;
  overviewText: string;
  homeSnippetTitle?: string;
  homeSnippetBody?: string;
  twoDayWordingStatus?: string;
  heroImageAsset: string | null;
  registrationUrl: string | null;
};

export function getSiteProfile() {
  return siteProfile;
}

export function getNavItems(location: string): NavItem[] {
  return (nav as NavItem[])
    .filter((n) => n.location === location && n.active)
    .sort((a, b) => a.order - b.order);
}

export function getAnnouncements(): Announcement[] {
  return (announcements as Announcement[]).filter((a) => a.active);
}

export function getEvent(slug: string): EventItem | undefined {
  return (events as EventItem[]).find((e) => e.slug === slug);
}

export type WhyRecruitTopic = {
  order: number;
  title: string;
  bodyText: string;
  modalTitle?: string;
  rankings?: Array<{ label: string; year: string; value: string }>;
  rankingFiguresStatus?: string;
  paragraphs?: string[];
  subsections?: Array<{ heading: string; body: string }>;
  admissionRoutes?: Array<{ programme: string; route: string }>;
  sourceNote?: string;
  departments?: string[];
  schools?: string[];
  centres?: string[];
  countsStatus?: string;
};

export function getWhyRecruit(): WhyRecruitTopic[] {
  return (whyRecruit as WhyRecruitTopic[]).sort((a, b) => a.order - b.order);
}

export function getDocuments(category: string) {
  return documents
    .filter((d) => d.category === category && d.active)
    .sort((a, b) => a.order - b.order);
}

export function getInstituteFacts() {
  return instituteFacts;
}

export function getRecruitersPage() {
  return recruitersPage;
}

export function getStudentsPage() {
  return studentsPage;
}

export function getDocumentsByIds(ids: string[]) {
  return ids
    .map((id) => documents.find((d) => d.id === id))
    .filter((d): d is NonNullable<typeof d> => Boolean(d));
}

export type TeamCategory =
  | "head"
  | "former_head"
  | "faculty_coordinator"
  | "lead_student_coordinator"
  | "student_coordinator"
  | "department_representative"
  | "administrative_staff"
  | "placement_training_officer";

export type TeamMember = {
  name: string;
  category: TeamCategory;
  role?: string;
  department?: string;
  cohortYear?: string;
  coordinatorId?: string;
  programme?: string;
  specialisation?: string;
  photoAsset?: string;
  consentStatus: "unconfirmed" | "confirmed" | "declined";
  active: boolean;
  openItem?: string;
  phone?: string;
  email?: string;
  homepage?: string;
  linkedin?: string;
};

export function getTeamByCategory(category: TeamCategory): TeamMember[] {
  return (team as TeamMember[]).filter((m) => m.category === category);
}

export function groupBy<T, K extends string>(items: T[], keyFn: (item: T) => K): Record<K, T[]> {
  const result = {} as Record<K, T[]>;
  for (const item of items) {
    const key = keyFn(item);
    (result[key] ??= []).push(item);
  }
  return result;
}

export function getProcedureSteps() {
  return procedure.sort((a, b) => a.step - b.step);
}

export function getInternshipProcedureSteps() {
  return internshipProcedure.sort((a, b) => a.step - b.step);
}

export function getMessages() {
  return messages;
}

export function getFaq(audience: "recruiters" | "students") {
  return faq[audience];
}

export function getEligibility() {
  return eligibility;
}

export function getContact() {
  return contact;
}

export function getIndustryConclave2026Detail() {
  return industryConclave2026;
}
