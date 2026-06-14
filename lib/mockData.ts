export type LeadStatus =
  | "new"
  | "researched"
  | "email_sent"
  | "replied"
  | "meeting_booked"
  | "closed";

export interface Lead {
  id: string;
  company: string;
  contact: string;
  title: string;
  source: string;
  score: number;
  status: LeadStatus;
  followup: string;
  emailSent: boolean;
  industry: string;
  country: string;
}

export const leads: Lead[] = [
  { id: "1", company: "Stripe", contact: "Patrick Collison", title: "CEO", source: "Apollo", score: 97, status: "replied", followup: "Today, 3 PM", emailSent: true, industry: "FinTech", country: "US" },
  { id: "2", company: "Notion", contact: "Ivan Zhao", title: "Co-founder", source: "LinkedIn", score: 91, status: "meeting_booked", followup: "Tomorrow, 10 AM", emailSent: true, industry: "SaaS", country: "US" },
  { id: "3", company: "Vercel", contact: "Guillermo Rauch", title: "CEO", source: "Apify", score: 88, status: "email_sent", followup: "Jun 15", emailSent: true, industry: "DevTools", country: "US" },
  { id: "4", company: "Linear", contact: "Karri Saarinen", title: "CEO", source: "Crunchbase", score: 85, status: "researched", followup: "Jun 14", emailSent: false, industry: "SaaS", country: "FI" },
  { id: "5", company: "Figma", contact: "Dylan Field", title: "CEO", source: "Apollo", score: 82, status: "email_sent", followup: "Jun 16", emailSent: true, industry: "Design", country: "US" },
  { id: "6", company: "Loom", contact: "Shahed Khan", title: "Co-founder", source: "LinkedIn", score: 76, status: "new", followup: "Jun 17", emailSent: false, industry: "Video SaaS", country: "US" },
  { id: "7", company: "Raycast", contact: "Thomas Paul Mann", title: "Co-founder", source: "Apify", score: 73, status: "researched", followup: "Jun 18", emailSent: false, industry: "DevTools", country: "DE" },
  { id: "8", company: "Descript", contact: "Andrew Mason", title: "CEO", source: "Apollo", score: 68, status: "email_sent", followup: "Jun 19", emailSent: true, industry: "AI Media", country: "US" },
  { id: "9", company: "Pitch", contact: "Christian Reber", title: "CEO", source: "Crunchbase", score: 61, status: "new", followup: "Jun 20", emailSent: false, industry: "SaaS", country: "DE" },
  { id: "10", company: "Superblocks", contact: "Brad Menezes", title: "CEO", source: "LinkedIn", score: 57, status: "researched", followup: "Jun 21", emailSent: false, industry: "DevTools", country: "US" },
];

export const pipelineStages = [
  { label: "New", key: "new" as LeadStatus, count: 2, color: "#4B5563" },
  { label: "Researched", key: "researched" as LeadStatus, count: 3, color: "#7B5CF0" },
  { label: "Email Sent", key: "email_sent" as LeadStatus, count: 3, color: "#A78BFA" },
  { label: "Replied", key: "replied" as LeadStatus, count: 1, color: "#2DD4BF" },
  { label: "Meeting Booked", key: "meeting_booked" as LeadStatus, count: 1, color: "#F59E0B" },
];

export const emailActivity = [
  { day: "Mon", sent: 12, replies: 2 },
  { day: "Tue", sent: 18, replies: 4 },
  { day: "Wed", sent: 15, replies: 3 },
  { day: "Thu", sent: 22, replies: 6 },
  { day: "Fri", sent: 19, replies: 5 },
  { day: "Sat", sent: 8, replies: 1 },
  { day: "Today", sent: 11, replies: 3 },
];

export const agentLog = [
  { time: "2 min ago", agent: "Lead Fetcher", action: "Scraped 14 new leads from Apollo.io", type: "fetch" },
  { time: "5 min ago", agent: "Email Writer", action: "Drafted personalised email for Superblocks", type: "write" },
  { time: "8 min ago", agent: "Validator", action: "Validated 6 email addresses — 5 passed", type: "validate" },
  { time: "12 min ago", agent: "ICP Analyser", action: "Scored Raycast: 73/100 — moderate fit", type: "analyse" },
  { time: "18 min ago", agent: "Send Agent", action: "Sent follow-up #2 to Descript (no reply 3d)", type: "send" },
  { time: "24 min ago", agent: "Researcher", action: "Enriched Pitch — found 3 pain points", type: "research" },
  { time: "31 min ago", agent: "Book Agent", action: "Calendly link sent to Notion — awaiting confirm", type: "book" },
];

export const stats = {
  totalLeads: 10,
  newToday: 3,
  hotLeads: 5,
  emailsSent: 5,
  repliesReceived: 1,
  meetingsBooked: 1,
  conversionRate: 20,
};
