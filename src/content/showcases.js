// Product previews shown on /showcase. Screenshots live in public/showcase/<id>/.
// Use demo data only: never publish real customer names, emails or ticket contents.
export const SHOWCASES = [
  {
    id: 'nexus',
    name: 'Nexus',
    kicker: 'ERP · Sales & Delivery · v0.43',
    hook: 'From leads to delivery, in one place.',
    summary: 'Nexus is the operations platform we run Unified Hive on. It takes a lead from first contact to a quote, a signed deal and a delivered project, and it keeps working when the connection drops.',
    features: [
      'Capture leads, prepare quotes and track follow-ups',
      'Works offline, then syncs when you reconnect',
      'Sign in with your Microsoft work account',
      'Encrypted local storage on every device',
      'Arabic and English interface',
    ],
    stack: ['Microsoft Entra ID sign-in', 'Offline-first web app', 'Bilingual (AR / EN)'],
    url: 'https://nexus.unifiedhive.com/',
    urlLabel: 'nexus.unifiedhive.com',
    shots: [
      { src: '/showcase/nexus/overview.webp', caption: 'Overview: reminders, Create with Buzz and the client register (client details blurred)' },
      { src: '/showcase/nexus/catalog.webp', caption: 'Catalog: 30 products, services and plans, ready to quote' },
      { src: '/showcase/nexus/arabic.webp', caption: 'Full Arabic, right-to-left interface' },
    ],
  },
  {
    id: 'helpdesk',
    name: 'UnifiedHive Helpdesk',
    kicker: 'IT service desk · inside Microsoft 365',
    hook: 'A help desk that lives in your own tenant.',
    summary: 'UnifiedHive Helpdesk is a ticketing system that runs inside a Microsoft 365 tenant instead of a separate SaaS product. Tickets, agents and automation stay where your data already is, under your own security and compliance controls.',
    features: [
      'Email to ticket: messages to a support mailbox become tickets automatically',
      'Agent workspace built into SharePoint with Fluent UI',
      'Notifications and updates through Teams and Outlook',
      'Automation with Power Automate and Microsoft Graph',
      'Deployable to any client tenant',
    ],
    stack: ['SharePoint Framework (SPFx)', 'React + Fluent UI', 'SharePoint Lists', 'Power Automate', 'Microsoft Graph'],
    url: '',
    urlLabel: 'Runs in SharePoint · Microsoft 365',
    shots: [
      { src: '/showcase/helpdesk/dashboard.webp', caption: 'Agent dashboard: open tickets, SLA breaches and priorities at a glance' },
      { src: '/showcase/helpdesk/tickets.webp', caption: 'Ticket queue with priority, status and SLA timers (customer details blurred)' },
      { src: '/showcase/helpdesk/ticket.webp', caption: 'Ticket view: email thread, SLA targets and recent tickets' },
      { src: '/showcase/helpdesk/analytics.webp', caption: 'Analytics: first-response and resolution SLA, created vs resolved' },
      { src: '/showcase/helpdesk/sla.webp', caption: 'SLA policies by priority, in business minutes' },
    ],
  },
];
