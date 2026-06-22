


markdown
# AI Sales Automation Agent – Project Blueprint  
### *“The Sales Brain” – powered by Obsidian, Claude & n8n*

---

## 1. Project Vision & Overview

We are building a **closed‑loop AI sales engine** that:

1. **Fetches leads automatically** from Apollo.io, Apify scrapers (LinkedIn, Google Maps, Crunchbase, etc.) **or** from a “drop folder” where we manually place target company information.  
2. **Researches** each lead/company, finds pain points, and enriches the data.  
3. **Validates** email addresses to protect our domain reputation.  
4. **Analyses** the fit against our Ideal Customer Profile (ICP).  
5. **Writes** personalised cold emails in our chosen tone and style.  
6. **Sends** the emails (via Gmail/Outlook API) and handles **follow‑ups** if there’s no reply.  
7. **Books appointments** when a lead replies positively.  

Everything is **orchestrated by a multi‑agent AI system** (Claude by Anthropic) and **visually monitored in an Obsidian dashboard** that updates in real time.

---

## 2. System Architecture

```
Lead Sources (Apollo / Apify / Drop Folder)
          │
          ▼
    n8n Workflow (Middleware)
          │
          ▼
    Claude API (Orchestrator Agent)
          │
          ├─ Research Agent
          ├─ Analysis Agent
          ├─ Writing Agent
          └─ Action Agent
          │
          ▼
Obsidian Vault (Local Files + Local REST API)
          │
          ▼
   Dashboard (Dataview queries & frontmatter)
```

- **Obsidian** is the brain – stores leads, templates, company info, and dashboards.  
- **n8n** is the hands – it reads/writes files via the Obsidian Local REST API plugin, calls external APIs, and triggers Claude.  
- **Claude** is the intelligence – it follows a multi‑agent system prompt to research, analyse, draft, and decide on actions.

---

## 3. Core Components & Tools

| Component               | Tool / Service                           |
|-------------------------|---------------------------------|-----------------------------|
| Lead source 1           | Apollo.io API                            |
| Lead source 2           | Apify (LinkedIn, Maps, etc.)   
(self‑hosted or cloud)      | 
| AI engine               | Claude API (Anthropic)          | 
| Obsidian connection     | Local REST API plugin (free)    | Free                        |
| Email action            | Gmail / Outlook API (via n8n)   | Free                        |
| Web search (research)   | SerpAPI / Brave Search API      |        |
| Email validation        | ZeroBounce / NeverBounce / Hunter |            |

---

## 4. Detailed Workflow (Step by Step)

### 4.1 Lead Generation

**Way 1 – Automated from APIs (Apollo + Apify)**  
- n8n reads the ICP profile from Obsidian (`4. Maps of Content/ICP_Profile.md`).  
- It calls the **Apollo People Search API** and **Apify actors** (LinkedIn Sales Navigator, Google Maps, Crunchbase) with the ICP parameters.  
- Results are merged, deduplicated by email or LinkedIn URL.  
- For each lead, a new Markdown file is created in `1. Leads & Accounts/`.

**Way 2 – Manual “Drop Folder”**  
- We drop a Markdown file containing target company info into `1. Leads & Accounts/`.  
- A file watcher (n8n or a simple Python watchdog) picks up the new file and triggers the same pipeline.

### 4.2 Lead File Structure (Example)

```markdown
---
company: Acme Corp
industry: Financial Services
company_size: 250
contact_name: John Doe
title: CTO
email: john.doe@acme.com
linkedin: https://linkedin.com/in/johndoe
source: Apollo
lead_score: 85
status: new
created: 2026-06-09
followup_date: 
---

## Lead Intelligence (from Apollo/Apify)
- Recent funding: $15M Series B (March 2026)
- Tech stack: AWS, MongoDB, Stripe
- Pain points (scraped): "Struggling with payment reconciliation across 3 countries."

## Notes
[Auto-populated by Claude later]
```

### 4.3 Research Agent (Claude)

**Input**: The lead’s file content + web search capability (SerpAPI/Brave).  
**Prompt**:
> *“You are the Research Agent. For this company [name], find: latest news, recent funding, technology stack, key decision-makers, and any public pain points or initiatives related to blockchain, cloud, AI, or legacy systems. Return structured notes.”*

Claude enriches the file with a **“Research Summary”** section.

### 4.4 Email Validation

Before any email is sent, n8n calls an **email validation API** (e.g., ZeroBounce, NeverBounce) for each lead’s email address.  
- If invalid / risky → mark status `email_invalid` and skip sending.  
- If valid → proceed.

### 4.5 Analysis Agent

**Prompt**:
> *“You are the Analysis Agent. Compare this lead against our ICP (read `/4. Maps of Content/ICP_Profile.md`). Score the lead 0‑100. List 3 specific reasons they need our services (Blockchain, AI Automation, Cloud, etc.). Return JSON: {score, reasons, gap_analysis}.”*

The lead score and reasons are written to the file’s frontmatter (`lead_score`) and body.

### 4.6 Writing Agent

**Context**: Reads the “My Company” folder for our service descriptions, plus the best cold‑email templates from `2. Playbooks & Scripts/`.  
**Prompt**:
> *“You are the Writing Agent. Using the research and analysis, write a personalised cold email. Follow the tone defined in the dashboard settings (professional / friendly / punchy). Mention one specific insight. Do not exceed 100 words. Subject + body.”*

Output is saved in the lead’s file under `## AI-Generated Outreach`.

### 4.7 Action Agent (Sending & Follow‑ups)

**Initial Send** (if lead_score > threshold, configurable):
- n8n sends the email via Gmail/Outlook API.  
- Updates frontmatter: `status: "sent"`, `followup_date: "today+3days"`.

**Follow‑up Logic**:
- Daily schedule trigger checks for leads with `followup_date <= today` and `status: "sent"`.  
- For each, the Writing Agent generates a **polite, value‑add follow‑up** (max 3 sentences).  
- n8n sends it and updates `followup_date` to +7 days, `status: "followup_sent"`.

**Reply Handling**:
- If a reply is detected (n8n watches Gmail inbox for replies), stop follow‑ups and trigger the **Appointment Booking Agent**.
- Booking Agent (Claude) drafts a response suggesting 3 time slots, and n8n could integrate with Calendly/Google Calendar.

---

## 5. Obsidian Vault Structure

```
IT-Sales-Brain/
├── 1. Leads & Accounts/        # All lead files (auto-generated or dropped)
├── 2. Playbooks & Scripts/     # Cold email templates, best practices
├── 3. My Company/              # Files about our services, case studies, etc.
├── 4. Maps of Content/         # Dashboards, ICP profile, configuration
│   ├── Dashboard.md
│   ├── ICP_Profile.md
│   └── Settings/
│       ├── Research_Agent_Config.md
│       ├── Analysis_Agent_Config.md
│       ├── Writing_Agent_Config.md
│       └── Data_Action_Agent_Config.md
└── _sales_log.md               # Append-only log for statistics
```

**Key Principle**: Everything readable and writable by Claude and n8n via the Obsidian REST API.

---

## 6. Dashboard Design (Obsidian)

The dashboard is built with **four main sections** plus a configuration area, all inside Obsidian.

### 6.1 Home Page (`Dashboard.md`)
Displays **real‑time stats** using Dataview queries:

- Total leads, new today, hot leads (score > 80)  
- Emails sent, replies received, appointments booked  
- Pipeline funnel (status breakdown)  
- Next follow‑ups due  

```dataview
TABLE 
  company AS "Company",
  contact_name AS "Contact",
  source AS "Source",
  lead_score AS "Score",
  status AS "Status",
  followup_date AS "Next Follow-up"
FROM "1. Leads & Accounts"
WHERE status != "closed"
SORT lead_score DESC
```

Aggregates using DataviewJS:
```javascript
const leads = dv.pages('"1. Leads & Accounts"');
const total = leads.length;
const hot = leads.where(l => l.lead_score > 80).length;
dv.span(`**Total leads:** ${total} | **Hot leads (>80):** ${hot}`);
```

### 6.2 Settings Pages
Four dedicated configuration files (plain Markdown with YAML frontmatter), editable directly in Obsidian. **All parameters are configurable without touching code.**

#### a) Research Agent Settings (`Settings/Research_Agent_Config.md`)
```yaml
research_depth: detailed          # "basic" / "detailed"
search_sources:                   # which APIs to use
  - serpapi
  - brave
max_results_per_company: 10
focus_areas:
  - recent_funding
  - technology_stack
  - news_mentions
  - competitor_mentions
```
**Effect**: n8n reads this before prompting Claude’s research.

#### b) Analysis Agent Settings (`Settings/Analysis_Agent_Config.md`)
```yaml
icp_match_weight: 0.4
pain_point_weight: 0.3
engagement_weight: 0.3
min_score_to_send: 70             # leads below this are held for review
```
**Also defines** the ICP parameters (industry, size, job titles, geography, technologies, keywords).  
Actually, the ICP is maintained separately in `ICP_Profile.md` but can be linked here.

#### c) Writing Agent Settings (`Settings/Writing_Agent_Config.md`)
```yaml
tone: professional                # "professional", "friendly", "punchy"
max_email_length: 120             # words
personalization_level: high       # "low", "medium", "high"
include_case_study: true
signature_template: |
  Best regards,
  {{sender_name}}
  {{company_name}}
```
**The Writing Agent will read this before drafting.**  
Also references the “My Company” folder for our services and past successes.

#### d) Data & Action Agent Settings (`Settings/Data_Action_Agent_Config.md`)
```yaml
lead_sources:
  - apollo
  - apify_linkedin
  - apify_google_maps
  - drop_folder
dedup_method: email               # "email" or "linkedin"
email_validation_service: zerobounce
send_window_start: "08:00"        # earliest email send time
send_window_end: "18:00"
max_emails_per_day: 200
follow_up_interval_days: 3
max_follow_ups: 3
```
**Governs** the entire operational flow: how often to pull leads, when to send, how many follow‑ups, etc.

### 6.3 API Keys & Integrations (Separate Secure File)
A hidden file (e.g., `_api_keys.md`) stored in Obsidian (excluded from Git) that n8n reads for:
- Apollo API key  
- Apify token  
- Anthropic API key  
- SerpAPI/Brave key  
- Email validation API key  
- Gmail/Outlook OAuth credentials (or use n8n’s built‑in credential store)

---

## 7. “My Company” Folder

Create a folder `3. My Company/` where we drop Markdown files that describe:

- Our core services:  
  - Blockchain (private chains, smart contracts, tokenisation)  
  - AI Automation (workflow automation,A.I Agents, chatbots, data extraction)  
  - Software Development (bespoke web/mobile apps)  
  - SaaS (product development, micro‑SaaS,ERP)  
  - Cloud Computing (AWS/Azure migration, DevOps)  
   -digital marketing , 
    -Internet of Things
   - App Development (Android and IOS)
   - Game development




**Why this matters**:  
- The **Writing Agent** reads these files to understand our offerings and craft emails that match the prospect’s pain with our solution.  
- The **Analysis Agent** uses this to better calculate ICP match (e.g., if the lead needs “legacy system modernisation” and we offer “Cloud Computing”, score goes up).  
- The **ICP itself** is partially derived from here (which industries we serve best).

Example file: `3. My Company/Services.md`  
```markdown
# Our Services
- **Blockchain**: enterprise private chains, cross‑border settlement, tokenized assets.
- **AI Automation**: intelligent document processing, sales bots, workflow automation.
- ...
```

---

## 8. End‑to‑End Flow in Simple Words

1. **Monday 9 AM** – n8n reads ICP from Obsidian.  
2. **Fetch leads** – Apollo API returns 30-100 leads; Apify LinkedIn scraper returns 50. After dedup, 65 unique leads.  
3. **For each lead**:  
   - Save a new Markdown file in `1. Leads & Accounts/`.  
   - **Research Agent** (Claude) finds news, tech stack, pain points.  
   - **Email validation** checks deliverability.  
   - **Analysis Agent** scores the lead (e.g., 85/100).  
   - **Writing Agent** drafts a personalised email (reading “My Company” folder and Writing settings for tone).  
   - If score ≥ 70 → **Action Agent** sends the email via Gmail and sets `followup_date`.  
4. **Dashboard updates** immediately – total leads, hot leads, emails sent.  
5. **Follow‑ups**: Every day, n8n finds leads that need follow‑up (where `followup_date` is today and status is `sent`). Writes and sends a short follow‑up. If no reply after 3 follow‑ups, marks `status: "cold"`.  
6. **Reply received**: n8n detects it, triggers Appointment Agent to propose meeting times.

---

## 9. Implementation Checklist for Developer

| Task | Details |
|------|---------|
| **1. Obsidian Setup** | Install Obsidian, enable “Local REST API” plugin, set API key. Create folder structure. |
| **2. n8n Setup** | Self‑host n8n or use cloud. Connect to Obsidian REST API via HTTP Request nodes. |
| **3. Integrate Apollo** | HTTP Request node to Apollo People Search API. Parse pagination, map fields. |
| **4. Integrate Apify** | Use Apify node or HTTP Request. Handle LinkedIn/GMaps/Crunchbase actors. |
| **5. Email Validation** | Add HTTP Request node to ZeroBounce / NeverBounce. Check each lead before sending. |
| **6. Claude Multi‑Agent** | Set up AI Agent node (Claude) with the orchestration system prompt. Chain agent calls or one large prompt. |
| **7. Cold Email Sending** | Use Gmail/Outlook nodes. Respect send windows and daily limits. |
| **8. Follow‑up Engine** | Schedule trigger + date comparison logic in n8n. |
| **9. Dashboard & Settings** | Build Dataview queries in Obsidian. Ensure n8n reads and writes frontmatter correctly. |
| **10. “Drop Folder” Watch** | Implement file watch in n8n (via Webhook or interval check) for manual lead intake. |
| **11. Security** | Store API keys in Obsidian’s hidden file or n8n credentials; never expose to Claude. |
| **12. Logging & Error Handling** | Append logs to `_sales_log.md` and notify if APIs fail. |

---

---

## 10. Closing Notes for the Developer

- The **obsidian vault is the single source of truth** – treat it like a database that Claude and n8n can read/write.  
- Every agent behaviour is **configurable via the settings files**; encourage the team to tweak prompts, scores, and templates without code changes.  
- The “My Company” folder must be maintained regularly – it directly influences email quality and ICP scoring.  
- Use n8n’s error handling to pause automation if APIs fail, and append a warning to the dashboard.  

**This blueprint turns a static notebook into a living, autonomous sales co‑pilot. With the above, you have everything required to build, deploy, and scale the system.**

```

---


Buddy I forgot to mention

the last way is to upload a csv file . Lets say I have a google spreadsheet ,docs or csv file with emails , phone number and company website (optional parameter)

i can straight away send/upload  it to my AI agent dashboard , so it will do research and write email


second thing I forgot to mention is :

I should have the option to replace existing domains (for sending emails) and have the option to add as many emails as I can (for sending emails). Because in the long run domains reputation will get damaged and its absolutely necessary to replace the existing domains with new ones. when domain rep gets damaged (we check with domain health checker api) we update the user to replace it on dashboard screen

Take a note of it, along with

Email domain health checker everyday before sending emails

If health is below some "X" percent, alert the user through main dashboard asking for replacement and stop sending emails thru that domain
