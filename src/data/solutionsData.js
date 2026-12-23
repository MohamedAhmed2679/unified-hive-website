/**
 * Unified Hive — Solutions Data
 * Content adapted from Microsoft 365 solution offerings.
 * All branding is Unified Hive — no third-party references.
 */

// ─── Tag definitions ───
export const SOLUTION_TAGS = [
    { id: 'all', label: 'All Solutions' },
    { id: 'migrations', label: 'Migrations' },
    { id: 'automation', label: 'Automation' },
    { id: 'security', label: 'Security' },
    { id: 'analytics', label: 'Analytics' },
    { id: 'teams', label: 'Teams & Voice' },
    { id: 'training', label: 'Training' },
    { id: 'governance', label: 'Governance' },
    { id: 'apps', label: 'Apps' },
    { id: 'cloud', label: 'Cloud & DevOps' },
    { id: 'design', label: 'Design' },
];

// ─── Microsoft 365 Solutions ───
export const microsoft365Solutions = [
    {
        id: 'microsoft-365-journey',
        slug: 'microsoft-365-journey',
        title: 'Your Complete Microsoft 365 Journey',
        subtitle: 'From Zero to Intelligent',
        icon: 'Rocket',
        summary: 'A structured 5-step path that takes your organization from basic email to a fully intelligent, secure, and managed Microsoft 365 environment.',
        audience: ['SMBs', 'Growing businesses', 'Organizations new to Microsoft 365'],
        features: [
            'Professional email (you@yourcompany.com) with Microsoft 365',
            'Microsoft Office suite (Word, Excel, PowerPoint, Outlook, OneNote)',
            '1TB OneDrive cloud storage per user',
            'SharePoint for centralized file management with version control',
            'Microsoft Teams for chat, video meetings, and screen sharing',
            'Teams Phone System with business numbers and call routing',
            'Zero Trust security with MFA and threat protection',
            'Microsoft Intune for device management',
            'Proactive monitoring and license optimization',
            'AI-powered productivity with Microsoft Copilot'
        ],
        deliverables: [
            'Core 365 setup — email, Office apps, OneDrive',
            'Cloud 365 — SharePoint, Teams, Phone System',
            'Secure 365 — MFA, Defender, Intune, Conditional Access',
            'Managed 365 — monitoring, governance, optimization',
            'Intelligent 365 — Copilot, AI Builder, advanced analytics'
        ],
        process_steps: [
            { step: 'Core 365', description: 'Professional email, Office apps, and cloud storage setup in 1–3 days' },
            { step: 'Cloud 365', description: 'SharePoint, Teams collaboration, and Phone System implementation' },
            { step: 'Secure 365', description: 'Zero Trust security with MFA, Defender, and endpoint management' },
            { step: 'Managed 365', description: 'Ongoing monitoring, governance, and license optimization' },
            { step: 'Intelligent 365', description: 'AI-powered tools including Copilot and advanced analytics' }
        ],
        business_outcomes: [
            'Complete digital transformation on Microsoft 365',
            'Unified communication and collaboration platform',
            'Enterprise-grade security regardless of company size',
            'Reduced IT overhead with managed services',
            'AI-ready infrastructure for future growth'
        ],
        tags: ['migrations', 'teams', 'security', 'governance'],
        related_ids: ['microsoft-365-migration', 'teams-setup-training', 'secure-365', 'managed-365'],
        ctas: [
            { label: 'Book Free Consultation', url: '/book-demo' },
            { label: 'Contact Us', url: '/contact' }
        ]
    },
    {
        id: 'teams-setup-training',
        slug: 'teams-setup-training',
        title: 'Microsoft Teams Setup & Training',
        subtitle: 'Teams That Actually Work',
        icon: 'Users',
        summary: 'Stop losing hours to messy chats, scattered files, and chaotic meetings. We set up Teams the right way, train your people on real workflows, and give your team a single hub for collaboration.',
        audience: ['Small businesses', 'Remote/hybrid teams', 'New Microsoft 365 users', 'Fast-growing teams'],
        features: [
            'Teams & channel structure mirroring your departments and projects',
            'SharePoint-backed file organization with proper folders and permissions',
            'Meeting integration with automatic notes, recordings, and follow-up tasks',
            'Security and guest access configuration',
            'Planner, Forms, and Power Automate integrations within Teams',
            'Hands-on live training tailored to your team\'s skill level'
        ],
        deliverables: [
            'Custom Teams architecture plan',
            'Teams and channels configuration',
            'File and document organization setup',
            'Security and guest access policies',
            'App and workflow integrations',
            'Live team training sessions',
            '30-day post-setup support'
        ],
        process_steps: [
            { step: 'Discovery Call', description: '30-minute consultation to understand your team structure and needs' },
            { step: 'Teams Architecture Plan', description: 'Custom plan for channels, permissions, and integrations' },
            { step: 'Setup & Configuration', description: 'Full Teams environment build (2–3 days)' },
            { step: 'Live Team Training', description: 'Interactive sessions with real workflow walkthroughs' },
            { step: 'Post-Setup Support', description: '30 days of support for questions and adjustments' }
        ],
        business_outcomes: [
            'Single hub for all team communication and files',
            'Elimination of scattered WhatsApp/email conversations',
            'Proper version control and document management',
            'Meeting accountability with recordings and action tracking',
            'Increased team adoption and productivity'
        ],
        tags: ['teams', 'training'],
        related_ids: ['microsoft-365-journey', 'teams-phone-system', 'sharepoint-security'],
        ctas: [
            { label: 'Book Free Consultation', url: '/book-demo' },
            { label: 'Learn More', url: '/contact' }
        ]
    },
    {
        id: 'teams-phone-system',
        slug: 'teams-phone-system',
        title: 'Teams Phone System Implementation',
        subtitle: 'Transform Your Business Communication',
        icon: 'PhoneCall',
        summary: 'Professional implementation of Microsoft Teams Phone System — call queues, auto attendants, and complete telephony solutions tailored to your business. From consultation to go-live in 5 simple steps.',
        audience: ['Businesses replacing PBX systems', 'Multi-location organizations', 'Remote-first companies'],
        features: [
            'Microsoft Phone System license setup and user assignment',
            'Auto Attendant & Call Queues for professional call handling',
            'Two-way SMS marketing and engagement through business numbers',
            'PSTN configuration (Calling Plans, Direct Routing, or Operator Connect)',
            'Seamless number porting — zero-downtime carrier migration',
            'Mobile integration with Teams mobile app',
            'Intelligent call routing based on availability and skills',
            'Call analytics and queue performance monitoring',
            'Voicemail-to-email transcription',
            'Conference bridge for up to 1,000 participants',
            'Local numbers in 50+ countries'
        ],
        deliverables: [
            'Phone system license procurement and activation',
            'Auto attendant and call queue configuration',
            'PSTN connectivity setup',
            'Number porting coordination',
            'System diagrams and call flow maps',
            'User guides and admin procedures',
            'Comprehensive team training'
        ],
        process_steps: [
            { step: 'Discovery Call', description: 'Understand your needs and team structure (30 min)' },
            { step: 'Custom Plan', description: 'Tailored proposal with pricing and timeline (24–48 hours)' },
            { step: 'Setup & Configuration', description: 'Build your phone system while you focus on business (2–5 days)' },
            { step: 'Number Porting', description: 'Seamless migration of existing numbers from your carrier' },
            { step: 'Training & Handoff', description: 'Comprehensive team training and documentation (1–2 hours)' }
        ],
        business_outcomes: [
            'Elimination of costly legacy PBX systems',
            'Professional call handling with auto attendants',
            'Business calls on any device via Teams mobile app',
            'Real-time call analytics and performance monitoring',
            'Global reach with local numbers in 50+ countries'
        ],
        tags: ['teams'],
        related_ids: ['teams-setup-training', 'microsoft-365-journey', 'managed-365'],
        ctas: [
            { label: 'Schedule Free Discovery Call', url: '/book-demo' },
            { label: 'Contact Us', url: '/contact' }
        ]
    },
    {
        id: 'secure-365',
        slug: 'secure-365',
        title: 'Secure 365',
        subtitle: 'Built on Zero Trust Principles',
        icon: 'ShieldCheck',
        summary: 'Comprehensive Microsoft 365 security implementation built on Zero Trust principles. Multi-layered protection across identity, devices, and data with advanced threat detection and compliance reporting.',
        audience: ['Organizations handling sensitive data', 'Healthcare (HIPAA)', 'Finance', 'Regulated industries'],
        features: [
            'Anti-Phishing & Anti-Spam — advanced threat protection filtering',
            'Phish Simulation & Training — regular testing with targeted training',
            'Identity & Access Protection — MFA and conditional access policies',
            'Endpoint Management — Microsoft Intune and Defender for Endpoint',
            'Microsoft Defender Suite — enterprise-grade threat protection',
            'Auditing & Reporting — comprehensive audit logs and real-time reports'
        ],
        deliverables: [
            'Identity layer protection (MFA, conditional access, risk-based policies)',
            'Device layer security (Intune enrollment, compliance policies)',
            'Data layer protection (DLP, sensitivity labels, encryption)',
            'Email security configuration (anti-phishing, anti-spam)',
            'Phishing simulation campaigns and training',
            'Security dashboard and monthly reports'
        ],
        process_steps: [
            { step: 'Security Assessment', description: 'Evaluate current posture and identify gaps' },
            { step: 'Architecture Design', description: 'Zero Trust framework tailored to your environment' },
            { step: 'Implementation', description: 'Deploy security controls across identity, device, and data layers' },
            { step: 'Training & Simulation', description: 'Phishing simulations and security awareness training' },
            { step: 'Monitoring & Reporting', description: 'Ongoing security monitoring with monthly reports' }
        ],
        business_outcomes: [
            'Block 99.9% of identity attacks with MFA',
            'Real-time threat detection and automated response',
            'Preparation for SOC 2, ISO 27001 and HIPAA requirements',
            'Complete visibility into security posture',
            'Employee security awareness through simulations'
        ],
        tags: ['security', 'governance'],
        related_ids: ['managed-365', 'microsoft-365-journey', 'sharepoint-security'],
        ctas: [
            { label: 'Book Security Assessment', url: '/book-demo' },
            { label: 'Contact Us', url: '/contact' }
        ]
    },
    {
        id: 'power-automate-workflows',
        slug: 'power-automate-workflows',
        title: 'Power Automate Workflows',
        subtitle: 'Intelligent Business Automation',
        icon: 'Zap',
        summary: 'We design and build intelligent Power Automate workflows that eliminate manual bottlenecks, enforce compliance, and connect your entire Microsoft 365 ecosystem. From approval chains to complex multi-system orchestrations.',
        audience: ['Operations teams', 'Finance departments', 'HR teams', 'Sales organizations'],
        features: [
            'Approval Workflows — multi-level approvals with escalation',
            'SLA Monitoring & Escalation — automated deadline tracking',
            'Email Parsing & Lead Capture — extract data from incoming emails',
            'CRM Data Hygiene & Reporting — automated data cleanup',
            'Hybrid RPA Integration — desktop and cloud automation',
            'Team Scheduling & Notifications — smart alerts and reminders',
            '1,000+ connectors for Microsoft and third-party services',
            'AI Builder integration for intelligent processing'
        ],
        deliverables: [
            'Workflow discovery and process mapping',
            'Custom Power Automate flow development',
            'Testing and validation with your team',
            'Deployment and monitoring setup',
            'Documentation and training materials',
            'Post-deployment support and optimization'
        ],
        process_steps: [
            { step: 'Discovery & Mapping', description: 'Analyze current workflows and identify automation opportunities' },
            { step: 'Architecture & Design', description: 'Design flow logic, triggers, and error handling' },
            { step: 'Build & Test', description: 'Develop and rigorously test each automation' },
            { step: 'Deploy & Monitor', description: 'Launch to production with monitoring and alerting' }
        ],
        business_outcomes: [
            'Fewer manual, repetitive tasks',
            'Real-time data synchronization across systems',
            'Faster, more consistent processes',
            'Elimination of human error in routine operations',
            'Faster approvals and reduced bottlenecks'
        ],
        tags: ['automation'],
        related_ids: ['power-automate-library', 'power-apps-solutions', 'power-bi-analytics'],
        ctas: [
            { label: 'Book Free Consultation', url: '/book-demo' },
            { label: 'View Solutions Library', url: '/solutions/power-automate-library' }
        ]
    },
    {
        id: 'power-automate-library',
        slug: 'power-automate-library',
        title: 'Power Automate Solutions Library',
        subtitle: '40+ Proven Workflow Automations',
        icon: 'Library',
        summary: 'Explore our curated library of proven Power Automate workflows. From quick wins to enterprise systems, each solution is battle-tested and ready to transform your operations across every industry.',
        audience: ['Any industry', 'Operations managers', 'IT administrators', 'Business process owners'],
        features: [
            'Pre-built automation templates across industries',
            'Quick-win automations deployable in hours',
            'Enterprise-scale orchestration workflows',
            'Cross-platform integrations (SharePoint, Teams, Outlook, Dynamics)',
            'Industry-specific solutions (Healthcare, Finance, Retail, Legal)',
            'Every solution customizable to your exact workflows'
        ],
        deliverables: [
            'Solution consultation and selection',
            'Custom tailoring to your business processes',
            'Deployment and configuration',
            'Team training on managing automations',
            'Ongoing support and optimization'
        ],
        process_steps: [
            { step: 'Discovery Call', description: 'Identify top 3 automations for your business (30 min free)' },
            { step: 'Solution Selection', description: 'Choose from our library and customize for your needs' },
            { step: 'Deployment', description: 'Configure and deploy selected automations' },
            { step: 'Training & Handoff', description: 'Train your team to manage and extend automations' }
        ],
        business_outcomes: [
            'Rapid automation deployment without starting from scratch',
            'Proven solutions with real-world validation',
            'Lower implementation cost vs. custom builds',
            'Faster time-to-value on automation investments'
        ],
        tags: ['automation'],
        related_ids: ['power-automate-workflows', 'power-apps-solutions'],
        ctas: [
            { label: 'Book Free Consultation', url: '/book-demo' },
            { label: 'Contact Us', url: '/contact' }
        ]
    },
    {
        id: 'power-bi-analytics',
        slug: 'power-bi-analytics',
        title: 'Power BI Dashboards & Analytics',
        subtitle: 'Transform Data Into Decisive Action',
        icon: 'BarChart3',
        summary: 'We design and build custom Power BI dashboards that turn your raw business data into stunning, interactive intelligence. Spot trends, track KPIs, and make faster decisions with confidence.',
        audience: ['C-suite executives', 'Operations managers', 'Finance teams', 'Sales leaders'],
        features: [
            'Custom interactive dashboards with dynamic filtering and drill-through',
            'Data modeling connecting SharePoint, Dynamics 365, SQL, Excel, and APIs',
            'Automated report scheduling and Power Automate-triggered alerts',
            'Row-Level Security (RLS) and data governance policies',
            'AI-powered insights with Copilot, anomaly detection, and Q&A',
            'Hands-on training and adoption programs'
        ],
        deliverables: [
            'Custom Power BI dashboard development',
            'Data model design and optimization',
            'Automated reporting and alert setup',
            'Security and governance implementation',
            'AI insights configuration',
            'Team training and documentation'
        ],
        process_steps: [
            { step: 'Data Discovery', description: 'Understand your data sources, KPIs, and reporting needs' },
            { step: 'Model & Design', description: 'Build data models and design dashboard layouts' },
            { step: 'Build & Iterate', description: 'Develop dashboards with your feedback loop' },
            { step: 'Deploy & Train', description: 'Publish to Power BI service and train your team' }
        ],
        business_outcomes: [
            'Single source of truth for business metrics',
            'Reports that refresh themselves instead of being built by hand',
            'Self-service analytics for business users',
            'AI-ready data infrastructure',
            'Data-driven decisions with real-time insights'
        ],
        tags: ['analytics'],
        related_ids: ['power-automate-workflows', 'managed-365', 'sharepoint-security'],
        ctas: [
            { label: 'Book Free Consultation', url: '/book-demo' },
            { label: 'Contact Us', url: '/contact' }
        ]
    },
    {
        id: 'sharepoint-security',
        slug: 'sharepoint-security',
        title: 'SharePoint Security & Permissions',
        subtitle: 'Set Up. Secured. Mastered.',
        icon: 'FolderLock',
        summary: 'Your SharePoint, properly set up with secure permissions and your team fully trained. One engagement covering environment setup, permissions architecture, and role-based training.',
        audience: ['Organizations with SharePoint', 'Compliance-focused teams', 'IT administrators'],
        features: [
            'SharePoint Online environment setup and site architecture',
            'Permissions management with least-privilege access model',
            'Hub sites, communication sites, and team sites configuration',
            'Document library structure with metadata and content types',
            'External sharing policies and guest access controls',
            'Role-based practical training for admins and end users'
        ],
        deliverables: [
            'SharePoint environment setup and configuration',
            'Permissions architecture documentation',
            'Security and compliance policy implementation',
            'Admin and end-user training sessions',
            'Governance framework and best practices guide',
            'Ongoing monitoring setup'
        ],
        process_steps: [
            { step: 'Discovery & Assessment', description: 'Audit current SharePoint state and identify risks' },
            { step: 'Architecture Design', description: 'Design site structure, permissions, and governance' },
            { step: 'Build & Configuration', description: 'Implement the designed architecture' },
            { step: 'Training & Handover', description: 'Role-based training for your team' },
            { step: 'Governance & Monitoring', description: 'Set up ongoing monitoring and compliance checks' }
        ],
        business_outcomes: [
            'Secure document management with proper access controls',
            'Elimination of permission sprawl and over-sharing risks',
            'Compliant file storage and collaboration',
            'Trained team capable of self-managing SharePoint',
            'Clear governance framework for long-term maintainability'
        ],
        tags: ['security', 'governance', 'training'],
        related_ids: ['secure-365', 'managed-365', 'teams-setup-training'],
        ctas: [
            { label: 'Book Free Consultation', url: '/book-demo' },
            { label: 'Contact Us', url: '/contact' }
        ]
    },
    {
        id: 'managed-365',
        slug: 'managed-365',
        title: 'Managed 365',
        subtitle: 'Complete Ownership of Your Environment',
        icon: 'Settings',
        summary: 'Hands-off IT management for your Microsoft 365 environment. We handle proactive monitoring, governance, compliance, data lifecycle, and optimization — so you can focus on your business.',
        audience: ['Businesses without dedicated IT staff', 'Organizations wanting to outsource M365 management'],
        features: [
            'Proactive health monitoring and performance tracking',
            'Governance & compliance enforcement',
            'Data lifecycle management (retention, backup, cleanup)',
            'Structured support with defined SLAs and escalation paths',
            'Change control with documentation and audit trails',
            'Ongoing license and environment optimization'
        ],
        deliverables: [
            '5–120 hours/month managed support coverage',
            'Monthly usage and health reports',
            'License optimization and cost savings analysis',
            'Proactive monitoring and alerting setup',
            'Governance policies and retention rules',
            'Direct access to Microsoft 365 experts'
        ],
        process_steps: [
            { step: 'Operate', description: 'Day-to-day environment management and monitoring' },
            { step: 'Coordinate', description: 'Stakeholder communication and change requests' },
            { step: 'Ticket & Resolve', description: 'Issue tracking with SLA-driven resolution' },
            { step: 'Govern & Improve', description: 'Policy enforcement and continuous improvement' },
            { step: 'Report & Review', description: 'Monthly reporting and quarterly business reviews' }
        ],
        business_outcomes: [
            'Reduced IT overhead with expert-managed services',
            'Proactive issue resolution before user impact',
            'Optimized licensing costs (identify unused seats)',
            'Compliance-ready environment with audit trails',
            'Continuous improvement through regular reviews'
        ],
        tags: ['governance'],
        related_ids: ['secure-365', 'microsoft-365-journey', 'sharepoint-security'],
        ctas: [
            { label: 'Book Free Consultation', url: '/book-demo' },
            { label: 'Contact Us', url: '/contact' }
        ]
    },
    {
        id: 'microsoft-365-migration',
        slug: 'microsoft-365-migration',
        title: 'Microsoft 365 Migration',
        subtitle: 'Migration, Done Right.',
        icon: 'ArrowRightLeft',
        summary: 'Expert migration services for moving to Microsoft 365 from any platform — Google Workspace, IMAP, GoDaddy, on-premises Exchange, Slack, or tenant-to-tenant. Zero data loss, minimal downtime.',
        audience: ['Businesses switching to Microsoft 365', 'Companies undergoing M&A', 'Organizations consolidating tenants'],
        features: [
            'Google Workspace to Microsoft 365 (Gmail, Drive, Calendar)',
            'IMAP and hosted email to Exchange Online',
            'GoDaddy and legacy platform migrations',
            'On-premises Exchange to Microsoft 365 (hybrid coexistence)',
            'Slack to Microsoft Teams migration (channels, history, files)',
            'Tenant to Tenant migration (mailboxes, SharePoint, Teams, OneDrive, Power Platform)'
        ],
        deliverables: [
            'Migration assessment and roadmap',
            'Full mailbox, calendar, and contact migration',
            'File migration (Drive/SharePoint/OneDrive)',
            'DNS cutover and domain configuration',
            'Active Directory sync setup (if applicable)',
            'Post-migration validation and user training'
        ],
        process_steps: [
            { step: 'Assessment', description: 'Evaluate source environment and plan migration approach' },
            { step: 'Preparation', description: 'Set up target environment and configure prerequisites' },
            { step: 'Migration', description: 'Execute data migration with progress monitoring' },
            { step: 'Validation', description: 'Verify data integrity and resolve any issues' },
            { step: 'Cutover & Training', description: 'DNS switchover and user onboarding' }
        ],
        business_outcomes: [
            'Zero data loss during migration',
            'Minimal disruption to business operations',
            'Professional email and collaboration from day one',
            'Clean, organized environment post-migration',
            'Team ready to use Microsoft 365 with training'
        ],
        tags: ['migrations'],
        related_ids: ['microsoft-365-journey', 'teams-setup-training', 'managed-365'],
        ctas: [
            { label: 'Book Free Consultation', url: '/book-demo' },
            { label: 'Contact Us', url: '/contact' }
        ]
    },
    {
        id: 'power-apps-solutions',
        slug: 'power-apps-solutions',
        title: 'Power Apps Solutions',
        subtitle: 'Your Business Apps. Your Rules.',
        icon: 'LayoutGrid',
        summary: 'Stop paying per user, per agent, per month for software you barely customize. We build fully owned Power Apps solutions — one investment, unlimited users, total control. No SaaS fees.',
        audience: ['Businesses replacing SaaS subscriptions', 'Growing startups', 'Enterprises needing custom apps'],
        features: [
            'No per-user or per-agent pricing — unlimited users at no extra cost',
            'You own your data and code — no vendor lock-in',
            'Built around how your business operates',
            'Build locally, migrate seamlessly — zero disruption deployment',
            'Native Microsoft 365 integration (Teams, Outlook, SharePoint, Power BI)',
            'Scales from 5 employees to 5,000+'
        ],
        deliverables: [
            'Custom Power Apps solution development',
            'Modern UI design with seamless integrations',
            'Power Automate workflow automation',
            'Data model design with Dataverse',
            'Testing and quality assurance',
            'Deployment, training, and ongoing support'
        ],
        process_steps: [
            { step: 'Discovery', description: 'Analyze workflows, pain points, and business goals' },
            { step: 'Design & Build', description: 'Develop custom Power Apps with modern UI and automation' },
            { step: 'Test & Refine', description: 'Rigorous testing with your team until it exceeds expectations' },
            { step: 'Launch & Support', description: 'Deploy, train your team, and provide ongoing support' }
        ],
        business_outcomes: [
            'Eliminate recurring SaaS subscription costs',
            'Full ownership of business applications and data',
            'Instant adoption with familiar Microsoft 365 ecosystem',
            'Enterprise features without enterprise pricing',
            'Scalable solutions that grow with your business'
        ],
        tags: ['apps', 'automation'],
        related_ids: ['power-automate-workflows', 'power-bi-analytics', 'microsoft-365-journey'],
        ctas: [
            { label: 'Book Free Intro Call', url: '/book-demo' },
            { label: 'Contact Us', url: '/contact' }
        ]
    }
];

// ─── Existing IT Consulting Solutions (preserved) ───
export const itConsultingSolutions = [
    {
        id: 'migration',
        slug: 'migration',
        title: 'Migration & Modernization',
        subtitle: 'Future-Proof Your Legacy Systems',
        icon: 'Server',
        summary: 'Seamlessly move your applications to the cloud and refactor them for modern performance.',
        audience: [
            'Organizations with legacy tech debt slowing down features',
            'Companies with high on-premise maintenance costs',
            'Systems with security vulnerabilities'
        ],
        process_steps: [
            { step: 'Our Approach', description: 'We use the 6 Rs of migration to assess, plan, and execute a migration strategy that minimizes risk.' }
        ],
        business_outcomes: [
            'Lower total cost of ownership',
            'Improved scalability',
            'Enhanced security posture'
        ],
        features: [
            'Cloud Migration',
            'App Containerization',
            'Database Modernization',
            'Legacy Decommissioning'
        ],
        tags: ['migrations', 'cloud']
    },
    {
        id: 'finops',
        slug: 'finops',
        title: 'Cloud FinOps',
        subtitle: 'Maximize Business Value of Cloud',
        icon: 'DollarSign',
        summary: 'Gain financial control and predictability over your cloud spend without slowing down innovation.',
        audience: [
            'Companies with spiraling AWS/Azure bills',
            'Organizations lacking cost accountability',
            'Teams looking to eliminate wasted resources'
        ],
        process_steps: [
            { step: 'Our Approach', description: 'We implement a FinOps culture, tagging strategies, and automated cost controls.' }
        ],
        business_outcomes: [
            'Quick savings from unused and oversized resources',
            'Predictable forecasting',
            'Unit economics visibility'
        ],
        features: [
            'Cost Allocation',
            'Rate Optimization',
            'Usage Reduction',
            'Budget Alerts'
        ],
        tags: ['cloud']
    },
    {
        id: 'zero-trust-security',
        slug: 'zero-trust-security',
        title: 'Zero Trust Security',
        subtitle: 'Never Trust, Always Verify',
        icon: 'Shield',
        summary: 'Implement a robust security model that protects your data regardless of where your users or applications are located.',
        audience: [
            'Expanding attack surface with remote work',
            'Lateral movement of threats inside the network',
            'Complex compliance requirements (SOC2, HIPAA)'
        ],
        process_steps: [
            { step: 'Our Approach', description: 'We deploy identity-centric security controls, micro-segmentation, and continuous monitoring to secure every access request.' }
        ],
        business_outcomes: [
            'Lower risk of a data breach',
            'Simplified compliance audits',
            'Secure remote access for all employees'
        ],
        features: [
            'Identity & Access Management',
            'Micro-segmentation',
            'Endpoint Security',
            'Threat Detection'
        ],
        tags: ['security']
    },
    {
        id: 'cloud-devops',
        slug: 'cloud-devops',
        title: 'Cloud & DevOps',
        icon: 'Cloud',
        summary: 'Cloud-native architectures with CI/CD pipelines, container orchestration, and Infrastructure as Code.',
        tags: ['cloud'],
        deliverables: [
            'Multi-cloud or hybrid cloud architecture design',
            'Kubernetes cluster setup and management',
            'CI/CD pipeline implementation (GitLab, GitHub Actions)',
            'Infrastructure as Code using Terraform/CloudFormation',
            'Cloud cost monitoring and optimization strategies'
        ],
        business_outcomes: [
            'Shorter, repeatable deployments',
            'Lower cloud infrastructure costs',
            'More reliable applications',
            'Automated scaling based on demand'
        ]
    },
    {
        id: 'observability',
        slug: 'observability',
        title: 'Observability & Reliability',
        icon: 'Eye',
        summary: 'Full-stack monitoring, centralized logging, distributed tracing, and SLO-driven reliability practices.',
        tags: ['cloud'],
        deliverables: [
            'Full-stack monitoring and alerting setup',
            'Centralized logging and log analytics',
            'Distributed tracing implementation',
            'SLO/SLA definition and dashboards',
            'Incident response automation and runbooks'
        ],
        business_outcomes: [
            'Faster recovery when something breaks',
            'Availability tracked against agreed targets',
            'Proactive issue detection before user impact',
            'Complete visibility across microservices'
        ]
    },
    {
        id: 'web-development',
        slug: 'web-development',
        title: 'Website Development',
        icon: 'Monitor',
        summary: 'Modern, high-performance websites with JAMstack, headless CMS, SEO optimization, and conversion-focused UX.',
        tags: ['apps', 'design'],
        deliverables: [
            'Custom UI/UX design and prototyping',
            'Responsive frontend development (React/Next.js)',
            'Headless CMS integration (Sanity, Contentful)',
            'Technical SEO optimization and analytics setup',
            'Performance tuning (Core Web Vitals)'
        ],
        business_outcomes: [
            'Sub-second page load times',
            'Clearer pages that turn more visitors into enquiries',
            'Perfect 100/100 Google Lighthouse scores',
            'Seamless mobile experience'
        ]
    },
    {
        id: 'app-development',
        slug: 'app-development',
        title: 'Application Development',
        icon: 'Smartphone',
        summary: 'Custom cross-platform applications — MVPs, mobile apps, SaaS products with scalable architectures.',
        tags: ['apps'],
        deliverables: [
            'MVP development and rapid prototyping',
            'Cross-platform mobile apps (iOS/Android)',
            'Secure REST/GraphQL API development',
            'SaaS product architecture and development',
            'Third-party API integrations'
        ],
        business_outcomes: [
            'Accelerated time-to-market for MVPs',
            'Native-like performance on all devices',
            'Scalable backend handling millions of requests',
            'Secure user authentication and data protection'
        ]
    },
    {
        id: 'graphic-designing',
        slug: 'graphic-designing',
        title: 'Graphic Designing',
        icon: 'PenTool',
        summary: 'Strategic branding with compelling visual identities, marketing materials, and digital assets.',
        tags: ['design'],
        deliverables: [
            'Brand identity and logo design',
            'Marketing collateral (decks, brochures)',
            'Social media asset kits',
            'UI/UX assets and wireframes',
            'Infographics and data visualization'
        ],
        business_outcomes: [
            'Stronger brand recognition and consistency',
            'Higher engagement on marketing channels',
            'Professional aesthetic across all touchpoints',
            'Clear visual communication of complex ideas'
        ]
    }
];

// ─── Combined export ───
export const allSolutions = [...microsoft365Solutions, ...itConsultingSolutions];
