// Blog posts written for search. Rendered by src/pages/BlogPostPage.jsx and pre-built to
// static HTML by scripts/build-seo-pages.mjs. Text may contain links written as [label](/path).
// Newest first.

const BOOK = 'Want help with this? [Book a free call](/book-demo) with Unified Hive.';

import { platformPosts } from './platformPosts.js';
import { campaignPosts } from './campaignPosts.js';

const editorialPosts = [
  {
 "slug": "microsoft-lists-equipment-licence-register",
 "path": "/blog/microsoft-lists-equipment-licence-register",
 "category": "Proof of Concept",
 "date": "2026-12-22",
 "image": "https://www.unifiedhive.com/og/equipment-register.jpg",
 "title": "We built an equipment and licence register in Microsoft Lists",
 "metaTitle": "Equipment and Licence Register in Microsoft Lists | Unified Hive",
 "metaDescription": "See who has which device, which warranties end soon and which licences nobody uses. What we built in Microsoft Lists, and how to set up your own.",
 "excerpt": "One place to see who has which laptop, which warranties end soon, and which software seats you pay for but don't use.",
 "keywords": [
  "Microsoft Lists asset register",
  "IT equipment register",
  "software licence tracker",
  "Microsoft 365 asset management"
 ],
 "body": [
  {
   "chat": [
    {
     "who": "buzz",
     "text": "I keep our laptop list in a spreadsheet. And a notebook. And my head."
    },
    {
     "who": "hex",
     "text": "Which one is right?"
    },
    {
     "who": "buzz",
     "text": "Depends on the day."
    },
    {
     "who": "hex",
     "text": "One list. One owner. Dates that change colour."
    }
   ]
  },
  {
   "p": "Most small teams can't say straight away who has which laptop, or which subscriptions renew next month. We built a register for a fictional company, Atlas Trading, to show how far Microsoft Lists can take you before you need an asset system."
  },
  {
   "img": "/showcase/atlas/equipment.webp",
   "w": 1000,
   "h": 494,
   "alt": "Microsoft Lists register showing asset tag, item, type, holder, department, status and warranty end date",
   "caption": "The equipment list: 32 devices, who holds each one, and when the warranty ends. All names are made up."
  },
  {
   "h2": "What we built"
  },
  {
   "ul": [
    "Equipment: asset tag, item, who holds it, status and warranty end date.",
    "Software licences: seats bought, seats used, cost per seat and renewal date.",
    "Colours that warn you: green is fine, amber is due within 60 days and red is past.",
    "Ready-made views: warranties ending, and equipment grouped by person for when somebody leaves."
   ]
  },
  {
   "h2": "The part that saves money"
  },
  {
   "p": "The licence list compares seats bought with seats used. In our sample data, one product has 25 seats and only 13 in use. You'd want to know that before the renewal date, not after."
  },
  {
   "img": "/showcase/atlas/licences.webp",
   "w": 1000,
   "h": 397,
   "alt": "Microsoft Lists licence register with bars for seats used and coloured renewal dates",
   "caption": "Amber bars show products where fewer than 70% of the seats are used. Vendors and costs are sample data."
  },
  {
   "h2": "Build your own first version"
  },
  {
   "ol": [
    "Create the list. Go to Microsoft Lists → New list → Blank list → Create. Name it Equipment and save it to a team site, not to your own lists.",
    "Add the date that matters. Go to Equipment → Add column → Date and time → Name: Warranty ends → Save. Add text columns for the asset tag and the person who holds the device.",
    "Add a status. Go to Add column → Choice → In use, In stock, In repair, Retire → Save. Four choices are enough to start.",
    "Colour the date. Go to Warranty ends → Column settings → Format this column → Format dates → Edit template → Save. Pick a warning colour for dates that are past or close.",
    "Save a view for renewals. Go to Filter → Warranty ends → View menu → Save view as → Warranty ending. Now the useful question is one click away."
   ]
  },
  {
   "h2": "What it doesn't do"
  },
  {
   "p": "It doesn't discover devices by itself. Somebody has to add and update the rows. If you already use Intune, that's a better source for managed laptops and phones, and a list like this suits the things Intune can't see: monitors, scanners, docks and subscriptions."
  },
  {
   "p": "It also doesn't send renewal reminders yet. That needs a small Power Automate flow."
  },
  {
   "h2": "Would this help your team?"
  },
  {
   "p": "Try one question today: who has your oldest laptop? If it takes more than a minute, [book a short call](/book-demo) and we'll show you the working demo, or [see more screens](/showcase#atlas)."
  }
 ],
 "faqs": [
  {
   "q": "Do I need an extra licence for Microsoft Lists?",
   "a": "Usually not. Microsoft Lists is included in most Microsoft 365 business plans. Check yours before you plan a rollout."
  },
  {
   "q": "Can I import my current spreadsheet?",
   "a": "Yes. When you create a list you can start from an Excel file. Tidy the column names first, and format the data as a table."
  }
 ],
 "related": [
  "/services/microsoft-365-support",
  "/services/managed-intune",
  "/blog/microsoft-lists-purchase-approvals"
 ]
},
  {
 "slug": "microsoft-lists-purchase-approvals",
 "path": "/blog/microsoft-lists-purchase-approvals",
 "category": "Proof of Concept",
 "date": "2026-12-22",
 "image": "https://www.unifiedhive.com/og/purchase-approvals.jpg",
 "title": "Purchase approvals without a flow: Microsoft Lists and Approvals",
 "metaTitle": "Purchase Approvals in Microsoft Lists | Unified Hive",
 "metaDescription": "Ask for a purchase, get a decision and keep the record in one list. How we set up Microsoft Lists approvals, what we tested, and where it stops.",
 "excerpt": "Ask for something, get a decision and keep the record in one list. No Power Automate flow needed for the first version.",
 "keywords": [
  "Microsoft Lists approvals",
  "purchase approval Microsoft 365",
  "Teams Approvals",
  "approval workflow small business"
 ],
 "body": [
  {
   "chat": [
    {
     "who": "buzz",
     "text": "I asked for new monitors in the group chat. Somebody sent a thumbs-up!"
    },
    {
     "who": "hex",
     "text": "Who? For how much?"
    },
    {
     "who": "buzz",
     "text": "The thumb didn't say."
    },
    {
     "who": "hex",
     "text": "Ask in the list. Decide in the list. The record keeps itself."
    }
   ]
  },
  {
   "p": "Many small companies approve purchases in chats and corridors. It works until someone asks who agreed to what. We built a purchase request list for a fictional company, Atlas Trading, using the approvals feature that's built into Microsoft Lists."
  },
  {
   "img": "/showcase/atlas/approvals.webp",
   "w": 900,
   "h": 176,
   "alt": "Purchase requests list with approval status showing approved, requested and rejected",
   "caption": "Three test requests: one approved, one waiting and one rejected. Companies and amounts are sample data."
  },
  {
   "h2": "What we tested"
  },
  {
   "ul": [
    "We submitted three requests and named an approver for each.",
    "We approved one and rejected one, straight from the list.",
    "The third stays marked as Requested until someone decides.",
    "The list records who answered. Opening a request shows when it was sent and who it is waiting for."
   ]
  },
  {
   "h2": "Set it up yourself"
  },
  {
   "ol": [
    "Turn approvals on. Go to Your list → Integrate → Approvals → Enable Approvals → Apply. The list gets an approval status column.",
    "Ask for a decision. Go to Your request → Not submitted → Name → Approver(s) → Submit. The approver is notified through the Approvals app in Teams.",
    "Decide. Go to Your request → Requested → Comments → Approve or Reject. Add a short comment so the reason is kept.",
    "Keep a view for the approver. Go to Filter → Approval status → View menu → Save view as → Waiting for a decision. It gives the approver one place to start."
   ]
  },
  {
   "h2": "One thing that surprised us"
  },
  {
   "p": "The built-in approval has its own status column. It doesn't update a Status column you made yourself. In our test, a request showed Approved in one column and still said Waiting in ours. Use one or the other, or add a small flow that keeps them in step."
  },
  {
   "h2": "When you need more"
  },
  {
   "p": "The person who asks picks the approver, so there's no rule such as 'over 1,000 goes to finance'. For amounts, departments or a second approver by rule, use a Power Automate flow. Our guide shows [how to build an approval flow](/blog/power-automate-workflows-small-business)."
  },
  {
   "h2": "Would this help your team?"
  },
  {
   "p": "Think of the last purchase you approved. Can you find it now? If not, [book a short call](/book-demo) and we'll show you the working demo, or [see more screens](/showcase#atlas)."
  }
 ],
 "faqs": [
  {
   "q": "Do I need Power Automate for this?",
   "a": "Not for the first version. Approvals are built into Microsoft Lists. You need Power Automate for rules, reminders or updates to other columns."
  },
  {
   "q": "Where does the approver respond?",
   "a": "We answered in the list itself. The request panel also says the approver is notified through the Approvals app in Teams."
  }
 ],
 "related": [
  "/services/power-platform-development",
  "/services/microsoft-365-support",
  "/blog/microsoft-lists-equipment-licence-register"
 ]
},
  {
    slug: 'sharepoint-policy-library-proof-of-concept',
    path: '/blog/sharepoint-policy-library-proof-of-concept',
    category: 'Proof of Concept',
    date: '2026-12-22',
    image: 'https://www.unifiedhive.com/og/policy-library.jpg',
    title: 'We built a policy library in SharePoint that shows what is current, late and unread',
    metaTitle: 'SharePoint Policy Library: Proof of Concept | Unified Hive',
    metaDescription: "One place for policies, with approval, version history and review dates that turn red. What we built in SharePoint, how we tested it and what's missing.",
    excerpt: "One place for policies, drafts that wait for approval, and review dates that turn red. Here's what we built, how we tested it and what it doesn't do yet.",
    keywords: ['SharePoint policy library', 'SharePoint document control', 'policy management Microsoft 365', 'SharePoint content approval'],
    body: [
      { p: "Most teams don't lose their policies. They have too many copies of them. One is in an email, one is on a shared drive, and a newer one is on somebody's laptop. When an inspector, an insurer or a new starter asks for the current version, nobody is quite sure." },
      { p: 'We built a small proof of concept to fix that with a tool many businesses already pay for: SharePoint. The clinic in the pictures, Cedar Health, is fictional. The system is real, and it runs in our Microsoft 365 tenant.' },
      { img: '/showcase/policies/policies.webp', w: 1021, h: 456, alt: 'SharePoint library listing eight policies with owner, next review date, approval status and version', caption: 'The policy library. Every document has an owner, a version and a review date.' },
      { h2: 'What we built' },
      { ul: [
        'One policy library. Each policy has an ID, an owner, a department and a next review date.',
        'Drafts kept back from staff. A new or changed policy waits for approval before it becomes the version staff use.',
        'Review dates that warn you. Green is fine, amber is due within 30 days and red is late.',
        "A sign-off list. It shows who has read each policy and who hasn't.",
        'A checklist for each new starter, shared by IT, HR and their manager.',
      ] },
      { h2: 'How we tested it' },
      { p: "We took one approved policy at version 1.0 and changed it. SharePoint made a draft, 1.1, and kept 1.0 in place. We sent the draft for approval, approved it, and it became version 2.0. Version 1.0 stayed in the history, so there's a record of what changed." },
      { p: 'Then we wiped the sample data and rebuilt it with a script. It took 39 seconds. That matters for a demo, and it also shows that the setup can be repeated.' },
      { img: '/showcase/policies/signoff.webp', w: 660, h: 598, alt: 'SharePoint list grouped by policy, showing each person as read, waiting or overdue', caption: 'The sign-off list shows who still needs a reminder. All names are made up.' },
      { h2: 'Try the most useful part yourself' },
      { p: 'You can set up the approval step in about ten minutes. Try it on a test library first.' },
      { ol: [
        'Open the library settings. Go to Settings → Library settings → More library settings. Open your document library in SharePoint first.',
        'Open versioning. Go to More library settings → Versioning settings.',
        'Turn on approval. Go to Versioning settings → Require content approval for submitted items: Yes. New and changed files now wait for a decision.',
        'Keep drafts separate. Go to Versioning settings → Create major and minor (draft) versions. Drafts get numbers like 1.1, and approved files become 2.0.',
        'Hide drafts from staff. Go to Versioning settings → Only users who can approve items (and the author of the item). You\'ll find it under Draft Item Security.',
        'Add a review date. Go to Add column → Date and time → Name: Next review.',
      ] },
      { p: "If you can't see the approval setting, the library may be using SharePoint's newer Approvals feature. A library uses one or the other." },
      { h2: "What it doesn't do yet" },
      { p: "It doesn't send reminders by itself. That's the next step, using Power Automate. It doesn't set how long records are kept, which needs a separate decision and Microsoft Purview. We also still need to check the draft settings with a second, read-only account." },
      { p: "And it won't make you compliant on its own. It gives you control and evidence, and your compliance lead decides what's enough." },
      { h2: 'Would this help your team?' },
      { p: "Pick the three policies you'd least like to be asked about today. If you can't say who owns them, what version is current and who has read them, start there. [Book a short call](/book-demo) and we'll show you the working demo, or [see more screens](/showcase#policy-library)." },
    ],
    faqs: [
      { q: 'Do I need extra licences?', a: 'Not for what we built. It uses SharePoint, which is included in most Microsoft 365 business plans. Advanced record retention may need more.' },
      { q: 'Does this make us compliant with ISO 27001, SOC 2 or HIPAA?', a: 'No single tool does. It helps you show that policies are approved, current and read, which is one part of the evidence you need.' },
    ],
    related: ['/services/microsoft-365-support', '/industries/healthcare', '/blog/power-automate-workflows-small-business'],
  },
  {
    slug: 'move-microsoft-365-from-godaddy',
    path: '/blog/move-microsoft-365-from-godaddy',
    category: 'Microsoft 365 Migration',
    date: '2026-12-12',
    title: 'How to Move Microsoft 365 Away from GoDaddy (Defederation Explained)',
    metaTitle: 'How to Move Microsoft 365 Away from GoDaddy | Step by Step',
    metaDescription: 'A plain-English guide to leaving GoDaddy\'s Microsoft 365: your two options, the steps, what can go wrong, and how to move without losing email.',
    excerpt: 'Your two options for leaving GoDaddy\'s Microsoft 365, the steps in order, and the mistakes that cause lost email or sign-in problems.',
    keywords: ['move Microsoft 365 from GoDaddy', 'GoDaddy defederation', 'GoDaddy Office 365 migration', 'leave GoDaddy email'],
    body: [
      { p: 'If you bought Microsoft 365 from GoDaddy, your account sits in a Microsoft tenant that GoDaddy controls through its own panel. Moving away means taking that control back. People call this "defederation", although in practice there are two different ways to do it.' },
      { h2: 'Option 1: take over your existing tenant' },
      { p: 'Here you keep the same Microsoft tenant and remove GoDaddy from it. GoDaddy publishes its own steps for this, and Microsoft points to them in its [GoDaddy defederation article](https://learn.microsoft.com/en-us/microsoft-365/admin/get-help-with-domains/godaddy-defederation-process). In broad terms you:' },
      { ol: [
        'Check that you control a Global Administrator account. Go to Entra ID → Roles & admins → Global Administrator → Assignments. It must not be one that GoDaddy manages.',
        'Buy your own licences. Go to Microsoft 365 admin center → Billing → Your products → Add more products. Buy directly from Microsoft or from another partner, and assign them before the GoDaddy licences end.',
        'Convert your domain from GoDaddy\'s federated sign-in to normal Microsoft sign-in. Users usually need new passwords at this point.',
        'Remove GoDaddy\'s access and cancel the GoDaddy subscription.',
      ] },
      { p: 'This keeps mailboxes where they are, so no data needs to move. The risk is timing: if licences lapse before new ones are assigned, mailboxes can become unavailable.' },
      { h2: 'Option 2: move to a brand-new tenant' },
      { p: 'Here you create a fresh tenant that you own from day one and migrate everything into it. It takes more work, but you start clean, without old settings or leftover GoDaddy accounts. The steps are:' },
      { ol: [
        'Create the new tenant and buy licences for it. Go to Microsoft 365 admin center → Billing → Your products → Add more products.',
        'Copy mailboxes, OneDrive and SharePoint content with a migration tool while staff keep working.',
        'Move your domain. Go to Microsoft 365 admin center → Settings → Domains → Add domain. Remove it from the GoDaddy tenant first, then add it to the new one.',
        'Update your DNS records. Go to Microsoft 365 admin center → Settings → Domains → [domain]. MX, SPF, DKIM and autodiscover all need to point to the new tenant so mail flows there.',
        'Run a final sync, help staff sign in, then close the old tenant.',
      ] },
      { h2: 'Which option should you pick?' },
      { p: 'Option 1 is usually quicker for a small team with simple needs. Option 2 is better if your GoDaddy tenant is messy, if you want a different tenant name, or if you are also restructuring how you use Microsoft 365. A short review of your setup normally makes the choice obvious.' },
      { h2: 'Common mistakes to avoid' },
      { ul: [
        'Cancelling GoDaddy before the new licences are assigned.',
        'Forgetting shared mailboxes, aliases and distribution lists.',
        'Changing DNS in the middle of a working day.',
        'Not warning staff that phones and Outlook will ask them to sign in again.',
        'Skipping multi-factor authentication on the new admin account.',
      ] },
      { h2: 'Let us do it for you' },
      { p: 'Unified Hive runs this move for small and medium businesses and [doesn\'t charge for the migration work](/services/godaddy-microsoft-365-migration). You pay only for your own Microsoft 365 licences. Not sure why you\'d leave? Read [what you can\'t do in a GoDaddy tenant](/blog/godaddy-microsoft-365-limitations).' },
      { p: BOOK },
    ],
    faqs: [
      { q: 'Do I lose my emails when I leave GoDaddy?', a: 'Not if the move is planned. Mail stays in place when you take over the tenant, or is copied across before the switch when you move to a new tenant.' },
      { q: 'Will my staff need new passwords?', a: 'Usually yes. When sign-in moves from GoDaddy\'s system to Microsoft\'s, users typically set a new password and register multi-factor authentication.' },
    ],
    related: ['/services/godaddy-microsoft-365-migration', '/blog/godaddy-microsoft-365-limitations', '/blog/microsoft-365-business-premium-vs-standard'],
  },
  {
    slug: 'godaddy-microsoft-365-limitations',
    path: '/blog/godaddy-microsoft-365-limitations',
    category: 'Microsoft 365 Migration',
    date: '2026-12-12',
    title: 'GoDaddy Microsoft 365 vs Buying Direct: What You Can\'t Do in a GoDaddy Tenant',
    metaTitle: 'GoDaddy Microsoft 365 Limitations vs Buying Direct',
    metaDescription: 'Why growing businesses outgrow GoDaddy\'s Microsoft 365: limited admin access, missing security settings, Intune and licensing choices. What changes when you own the tenant.',
    excerpt: 'GoDaddy\'s Microsoft 365 is fine for a few mailboxes. Here is what gets harder as you grow, and what changes when you own your tenant.',
    keywords: ['GoDaddy Microsoft 365 limitations', 'GoDaddy Office 365 admin center', 'GoDaddy vs Microsoft direct', 'GoDaddy email problems'],
    body: [
      { p: 'GoDaddy sells Microsoft 365 as a reseller and wraps it in its own control panel. For a sole trader with one or two mailboxes, that\'s simple and fine. As a business grows, the same setup starts to get in the way.' },
      { h2: '1. Limited access to the Microsoft admin centers' },
      { p: 'GoDaddy customers are steered to GoDaddy\'s panel rather than the full Microsoft 365 admin centers. Owners often report being sent back to the GoDaddy dashboard when they try to open Microsoft\'s admin pages. Without full Global Administrator access, many settings are out of reach.' },
      { h2: '2. Security settings you can\'t easily turn on' },
      { p: 'Features such as Conditional Access, sensitivity labels and some Defender settings live in Microsoft\'s own portals. If you can\'t reach those portals, you can\'t configure them, even when your plan includes them. See our [Microsoft 365 security checklist](/blog/microsoft-365-security-checklist-small-business) for what you should have switched on.' },
      { h2: '3. Device management with Intune' },
      { p: 'Managing laptops and phones with Intune, including zero-touch Windows Autopilot setup, needs proper admin access and the right licences. Businesses that want [managed devices](/services/managed-intune) usually find it much easier in a tenant they own.' },
      { h2: '4. Fewer licensing choices' },
      { p: 'With GoDaddy, you buy the plans GoDaddy offers, at GoDaddy\'s terms. When you own the tenant, you can buy directly from Microsoft or through any partner, mix plans per user, and move to Business Premium or E-plans when you need them.' },
      { h2: '5. Harder to bring in outside help' },
      { p: 'IT providers work best with direct admin access. In a GoDaddy tenant, simple jobs such as setting up a shared mailbox properly or fixing mail flow can take longer than they should.' },
      { h2: 'What changes when you own your tenant' },
      { ul: [
        'You hold the Global Administrator account.',
        'Every feature your licences include is available.',
        'You choose who bills you, and can change later.',
        'Any Microsoft partner can support you.',
      ] },
      { h2: 'How to make the move' },
      { p: 'Our step-by-step guide explains [how to move Microsoft 365 away from GoDaddy](/blog/move-microsoft-365-from-godaddy). Unified Hive also offers a [free GoDaddy to Microsoft 365 migration](/services/godaddy-microsoft-365-migration) for small and medium businesses: we do the work, and you pay only for your licences.' },
      { h2: 'What you can open once the tenant is yours' },
      { p: 'Follow the arrow. These are real screens from our own Microsoft 365 tenant, with private details hidden.' },
      { ol: [
        'Manage your own domain. Go to Microsoft 365 admin center → Settings → Domains → Add domain.',
        'Set sign-in rules. Go to Entra ID → Conditional Access → Policies → New policy. Conditional Access needs Entra ID P1, which Business Premium includes.',
        'Enrol your laptops. Go to Devices → Device onboarding → Enrollment → Windows tab → Automatic Enrollment.',
        'Choose and mix your own licences. Go to Microsoft 365 admin center → Billing → Your products → Add more products.',
      ] },
      { p: BOOK },
    ],
    related: ['/services/godaddy-microsoft-365-migration', '/blog/move-microsoft-365-from-godaddy'],
  },
  {
    slug: 'microsoft-365-business-premium-vs-standard',
    path: '/blog/microsoft-365-business-premium-vs-standard',
    category: 'Microsoft 365',
    date: '2026-12-12',
    title: 'Microsoft 365 Business Premium vs Business Standard: Which Plan Fits?',
    metaTitle: 'Microsoft 365 Business Premium vs Standard: Which to Choose',
    metaDescription: 'Business Standard gives you the apps; Business Premium adds Intune, Conditional Access, Defender for Business and data protection. How to decide for your team.',
    excerpt: 'Both plans include Office apps, Teams and email. Business Premium adds the security and device management most growing businesses end up needing.',
    keywords: ['Microsoft 365 Business Premium vs Standard', 'Business Premium features', 'which Microsoft 365 plan for small business'],
    body: [
      { p: 'Microsoft 365 Business Standard and Business Premium look similar on paper. Both are for organisations with up to 300 users, and both include the desktop Office apps, Exchange email, Teams, SharePoint and OneDrive. The difference is security and device management.' },
      { h2: 'What Business Standard gives you' },
      { ul: [
        'Desktop, web and mobile versions of Word, Excel, PowerPoint and Outlook.',
        'Business email with Exchange Online.',
        'Teams for chat, meetings and calls.',
        'SharePoint and OneDrive for file storage and sharing.',
        'Basic built-in protection such as security defaults and anti-spam filtering.',
      ] },
      { h2: 'What Business Premium adds' },
      { ul: [
        'Microsoft Intune for managing laptops, phones and apps.',
        'Microsoft Entra ID P1, which includes Conditional Access.',
        'Microsoft Defender for Business for laptop and desktop protection.',
        'Defender for Office 365 Plan 1 for safer links and attachments in email.',
        'Purview information protection, including sensitivity labels and data loss prevention.',
        'Exchange Online Archiving for long-term email retention.',
      ] },
      { h2: 'When Business Standard is enough' },
      { p: 'A small team that works on company-owned devices, handles little sensitive data, and has no plans to manage devices centrally can be fine on Business Standard, with security defaults switched on.' },
      { h2: 'When to choose Business Premium' },
      { ul: [
        'You want laptops set up automatically and wiped remotely if lost.',
        'Staff use personal phones for work email.',
        'You handle client, patient or student data.',
        'Customers or insurers ask about your security controls.',
        'You\'ve had a phishing incident, or want to avoid one.',
      ] },
      { h2: 'You can mix plans' },
      { p: 'Plans can be assigned per person. Some businesses give Business Premium to staff who handle sensitive data and Business Standard to others, although applying the same security to everyone is simpler to manage.' },
      { h2: 'Getting the most from Business Premium' },
      { p: 'Many companies pay for Business Premium and never switch on its best features. Unified Hive sets up [managed Intune](/services/managed-intune) and [Microsoft 365 security](/services/microsoft-365-security) so you get what you pay for. If your licences come through GoDaddy, start with [moving to your own tenant](/services/godaddy-microsoft-365-migration).' },
      { h2: 'See where the Business Premium features live' },
      { p: 'Follow the arrow. These are real screens from our own Microsoft 365 tenant, with private details hidden.' },
      { ol: [
        'Conditional Access. Go to Entra ID → Conditional Access → Policies → New policy. Decide who can sign in, from where and on which device.',
        'Device rules in Intune. Go to Devices → Compliance → Create policy → Windows 10 and later. Require encryption, a firewall and an up-to-date Windows.',
        'App protection for personal phones. Go to Apps → Protection. Protect work data without managing the whole phone.',
        'Defender for Business. Go to Microsoft Defender portal → Assets → Devices. See every onboarded device in one list.',
        'Sensitivity labels. Go to Microsoft Purview portal → Information Protection → Sensitivity labels. Label files so protection travels with them.',
      ] },
      { p: BOOK },
    ],
    faqs: [
      { q: 'Does Business Standard include Intune?', a: 'No. Intune is included in Business Premium and in E3 and E5 plans, or can be bought separately.' },
      { q: 'What is the user limit for Microsoft 365 Business plans?', a: 'Microsoft 365 Business Basic, Standard and Premium are designed for organisations with up to 300 users.' },
    ],
    related: ['/services/microsoft-365-security', '/services/managed-intune', '/blog/microsoft-365-security-checklist-small-business'],
  },
  {
    slug: 'microsoft-intune-small-business-guide',
    path: '/blog/microsoft-intune-small-business-guide',
    category: 'Device Management',
    date: '2026-12-12',
    title: 'Microsoft Intune for Small Businesses: What It Does and How to Start',
    metaTitle: 'Microsoft Intune for Small Business: A Practical Guide',
    metaDescription: 'What Microsoft Intune does, which licence includes it, and a simple order to roll it out in a small business: compliance, Autopilot, apps, updates and phones.',
    excerpt: 'What Intune actually does for a small business, which licence includes it, and the order we roll it out in.',
    keywords: ['Microsoft Intune for small business', 'what is Intune', 'Intune setup guide', 'Intune device management'],
    body: [
      { p: 'Microsoft Intune is Microsoft\'s cloud service for managing laptops, phones and the apps on them. It lets you set security rules, install software, push updates and wipe a lost device, all without anyone visiting an office.' },
      { h2: 'Do you already have Intune?' },
      { p: 'Probably, if you pay for Microsoft 365 Business Premium, E3 or E5. Intune Plan 1 is included in those plans. It is not included in Business Basic or Business Standard. Our [Business Premium vs Standard](/blog/microsoft-365-business-premium-vs-standard) guide explains the difference.' },
      { h2: 'What Intune can do' },
      { ul: [
        'Check that devices are encrypted, locked with a PIN and up to date.',
        'Block email and files on devices that don\'t meet those rules, using Conditional Access.',
        'Install and update apps automatically.',
        'Set up new Windows laptops straight out of the box with Windows Autopilot.',
        'Protect company data on personal phones without controlling the whole phone.',
        'Lock or wipe a lost or stolen device remotely.',
      ] },
      { h2: 'A sensible rollout order' },
      { ol: [
        'Turn on multi-factor authentication for everyone first. Go to Entra ID → Conditional Access → Policies → New policy.',
        'Create compliance policies. Go to Devices → Compliance → Create policy → Windows 10 and later. Watch the results for a week before anything is blocked.',
        'Enrol company Windows laptops and Macs. Go to Devices → Device onboarding → Enrollment → Windows tab → Automatic Enrollment. Macs have their own steps under the Apple tab.',
        'Add app protection for personal phones that read work email. Go to Apps → Protection.',
        'Deploy core apps and set Windows Update rings. Go to Devices → Windows → Manage updates → Windows updates → Update rings → Create profile.',
        'Let only compliant devices reach company data. Go to Entra ID → Conditional Access → Policies → New policy → Grant → Require device to be marked as compliant.',
        'Set up Windows Autopilot for every new laptop you buy. Go to Devices → Windows → Enrollment → Windows tab.',
      ] },
      { p: 'Going in this order avoids the classic mistake: blocking access before devices are ready, and locking people out on a Monday morning.' },
      { h2: 'How long does it take?' },
      { p: 'For a business with 10 to 50 devices, a careful rollout usually runs over two to four weeks, mostly to give each step time to settle. The technical setup itself is much quicker.' },
      { h2: 'Do it yourself or get help?' },
      { p: 'Intune is powerful but has many settings, and mistakes can lock people out. If you\'d rather not learn it the hard way, Unified Hive offers [managed Intune and device management](/services/managed-intune), one of our core specialties. Next, read the [Windows Autopilot setup checklist](/blog/windows-autopilot-intune-checklist).' },
      { p: BOOK },
    ],
    related: ['/services/managed-intune', '/blog/windows-autopilot-intune-checklist', '/blog/intune-for-schools-student-devices'],
  },
  {
    slug: 'windows-autopilot-intune-checklist',
    path: '/blog/windows-autopilot-intune-checklist',
    category: 'Device Management',
    date: '2026-12-12',
    title: 'Windows Autopilot and Intune: A Setup Checklist for New Laptops',
    metaTitle: 'Windows Autopilot Setup Checklist with Intune',
    metaDescription: 'A step-by-step checklist for setting up Windows Autopilot with Intune, so new laptops sign in, install apps and apply security settings straight out of the box.',
    excerpt: 'Everything to set up before your next laptop arrives, so it configures itself the first time an employee signs in.',
    keywords: ['Windows Autopilot setup', 'Autopilot Intune checklist', 'zero touch laptop deployment', 'Autopilot hardware hash'],
    body: [
      { p: 'Windows Autopilot lets a new laptop set itself up. The employee unboxes it, connects to Wi-Fi and signs in with their work account. Intune then installs apps and applies your settings. Here is what needs to be ready first.' },
      { h2: 'Before you start' },
      { ul: [
        'Licences that include Intune and Entra ID P1, such as Microsoft 365 Business Premium.',
        'Automatic Intune enrolment switched on for your users.',
        'A decision on whether staff are local administrators on their laptops. We recommend not.',
      ] },
      { h2: 'Step 1: register the devices' },
      { p: 'Each laptop must be registered with Autopilot using its hardware ID. Many resellers and manufacturers can register devices for you at purchase. For existing laptops, you can collect the hardware hash and upload it to Intune.' },
      { h2: 'Step 2: create a device group' },
      { p: 'Create a dynamic group in Entra ID that contains all Autopilot devices. Policies and apps will target this group.' },
      { h2: 'Step 3: build the Autopilot profile' },
      { ul: [
        'Choose user-driven mode for most staff laptops.',
        'Join devices to Microsoft Entra ID.',
        'Hide setup screens staff don\'t need, such as privacy settings and licence terms you have already reviewed.',
        'Set a naming pattern, for example the company prefix and serial number.',
      ] },
      { h2: 'Step 4: set the Enrollment Status Page' },
      { p: 'The Enrollment Status Page holds the user on a progress screen until key apps and policies are installed. Choose only essential apps to block on, or setup will take too long.' },
      { h2: 'Step 5: add policies and apps' },
      { ul: [
        'BitLocker encryption and a compliance policy.',
        'Microsoft Defender settings.',
        'Windows Update rings.',
        'Microsoft 365 apps, your browser, and any line-of-business apps.',
        'Wi-Fi and VPN profiles if needed.',
      ] },
      { h2: 'Step 6: test before you roll out' },
      { p: 'Reset one laptop and run the whole process as a normal user. Time it, note anything confusing, and fix it before staff see it.' },
      { h2: 'Common problems' },
      { ul: [
        'Device not registered, so it skips Autopilot and runs normal Windows setup.',
        'Too many apps on the Enrollment Status Page, causing timeouts.',
        'Users without an Intune licence, so enrolment fails.',
      ] },
      { p: 'New to Intune? Read our [Intune guide for small businesses](/blog/microsoft-intune-small-business-guide). Or let Unified Hive set it up through our [managed Intune service](/services/managed-intune).' },
      { h2: 'Find the screens in Intune' },
      { p: 'Follow the arrow. These are real screens from our own Microsoft 365 tenant, with private details hidden.' },
      { ol: [
        'Create the device group. Go to Entra ID → Groups → All groups → New group → Group type: Security → Group name.',
        'Open the enrollment page. Go to Devices → Device onboarding → Enrollment → Windows tab. The Autopilot options are further down this page.',
        'Add the compliance policy. Go to Devices → Compliance → Create policy → Windows 10 and later.',
        'Set the update ring. Go to Devices → Windows → Manage updates → Windows updates → Update rings → Create profile.',
        'Check a new laptop has arrived. Go to Devices → All devices.',
      ] },
      { p: BOOK },
    ],
    related: ['/services/managed-intune', '/blog/microsoft-intune-small-business-guide'],
  },
  {
    slug: 'microsoft-365-security-checklist-small-business',
    path: '/blog/microsoft-365-security-checklist-small-business',
    category: 'Security',
    date: '2026-12-12',
    title: 'Microsoft 365 Security Checklist for Small Businesses',
    metaTitle: 'Microsoft 365 Security Checklist for Small Business (2026)',
    metaDescription: 'Fifteen Microsoft 365 security settings every small business should check: multi-factor sign-in, Conditional Access, admin accounts, email protection and sharing.',
    excerpt: 'Fifteen settings to check in your Microsoft 365 tenant, grouped by sign-in, email, devices and data.',
    keywords: ['Microsoft 365 security checklist', 'Microsoft 365 security best practices small business', 'secure Office 365 tenant'],
    body: [
      { p: 'Most attacks on small businesses go through Microsoft 365 accounts: a phished password, a fake invoice email, or a file shared too widely. This checklist covers the settings that make the biggest difference.' },
      { h2: 'Sign-in' },
      { ol: [
        'Multi-factor authentication is on for every user, not just admins. Go to Entra ID → Conditional Access → Policies.',
        'Legacy sign-in methods that skip multi-factor checks are blocked. Go to Entra ID → Conditional Access → Policies → New policy → Conditions → Client apps → Grant → Block access.',
        'Admins use separate admin accounts that aren\'t used for daily email. Go to Entra ID → Users → New user.',
        'Only two to four people hold the Global Administrator role. Go to Entra ID → Roles & admins → Global Administrator.',
        'Conditional Access policies are in place, if your licences include Entra ID P1. Go to Entra ID → Conditional Access → Policies → New policy.',
      ] },
      { h2: 'Email' },
      { ol: [
        'SPF, DKIM and DMARC records are published for your domain. Go to Microsoft 365 admin center → Settings → Domains → [domain].',
        'Automatic forwarding to outside addresses is blocked. Go to Exchange admin center → Mail flow → Remote domains → Default.',
        'Defender for Office 365 Safe Links and Safe Attachments are on, if licensed.',
        'Staff know how to report a suspicious email.',
      ] },
      { h2: 'Devices' },
      { ol: [
        'Company laptops are encrypted and managed, for example with [Intune](/services/managed-intune). Go to Microsoft Intune admin center → Devices → Compliance → Create policy.',
        'Defender for Business or another endpoint protection product runs on every laptop. Go to Microsoft Defender portal → Assets → Devices.',
        'Personal phones that read work email use app protection policies. Go to Microsoft Intune admin center → Apps → Protection.',
      ] },
      { h2: 'Data and sharing' },
      { ol: [
        'External sharing in SharePoint and OneDrive is limited to what you actually need. Go to SharePoint admin center → Policies → Sharing.',
        'Sensitive files are labelled, and data loss prevention warns staff before they share them. Go to Microsoft Purview portal → Information Protection → Sensitivity labels.',
        'Audit logging is switched on so you can investigate incidents. Go to Microsoft Purview portal → Audit → Search.',
      ] },
      { h2: 'Check your Secure Score' },
      { p: 'Microsoft Secure Score in the Defender portal rates your tenant and lists improvements. It\'s a useful guide, though not every recommendation suits every business.' },
      { h2: 'What if you can\'t change these settings?' },
      { p: 'If you bought Microsoft 365 through GoDaddy, some of these settings may be hard to reach. See [GoDaddy\'s Microsoft 365 limitations](/blog/godaddy-microsoft-365-limitations).' },
      { p: 'Unified Hive reviews tenants against this list and fixes what\'s missing as part of our [Microsoft 365 security service](/services/microsoft-365-security).' },
      { p: BOOK },
    ],
    related: ['/services/microsoft-365-security', '/blog/microsoft-365-business-premium-vs-standard', '/blog/microsoft-365-security-healthcare-practices'],
  },
  {
    slug: 'power-automate-workflows-small-business',
    path: '/blog/power-automate-workflows-small-business',
    category: 'Automation',
    date: '2026-12-12',
    title: '10 Power Automate Workflows Small Businesses Can Use This Month',
    metaTitle: '10 Power Automate Workflow Ideas for Small Business',
    metaDescription: 'Ten practical Power Automate workflows for small businesses: approvals, onboarding, invoice filing, reminders and Teams alerts, most using licences you already have.',
    excerpt: 'Ten practical automations, most of which run on the Microsoft 365 licences you already pay for.',
    keywords: ['Power Automate examples', 'Power Automate for small business', 'Microsoft 365 automation ideas', 'Power Automate approval workflow'],
    body: [
      { p: 'Power Automate connects the Microsoft 365 apps you already use, so routine work happens on its own. Flows that use standard connectors such as Outlook, Teams, SharePoint and Forms are included with most Microsoft 365 business plans.' },
      { h2: '1. Leave and time-off approvals' },
      { p: 'A Microsoft Form or Power App collects the request, the manager approves in Teams or Outlook, and the result is logged in a SharePoint list.' },
      { h2: '2. Save email attachments to SharePoint' },
      { p: 'Invoices or orders sent to a shared mailbox are filed into the right SharePoint folder, named by date and sender.' },
      { h2: '3. New starter checklist' },
      { p: 'When HR adds a new starter, the flow creates tasks for IT, sends a welcome email, and reminds the manager about day one.' },
      { h2: '4. Purchase approvals' },
      { p: 'Purchases over a set amount go to a manager for approval, with the decision and comments stored for later.' },
      { h2: '5. Contract and renewal reminders' },
      { p: 'A list of contracts and their end dates triggers reminders 60 and 30 days before renewal.' },
      { h2: '6. Website form to Teams' },
      { p: 'New enquiries from your website arrive in a Teams channel so the right person picks them up quickly.' },
      { h2: '7. Weekly summary email' },
      { p: 'Every Monday, a flow emails a summary of open requests or overdue tasks from a SharePoint list.' },
      { h2: '8. Document approval' },
      { p: 'Policies and proposals saved to a SharePoint library go through review before they are published.' },
      { h2: '9. Customer feedback follow-up' },
      { p: 'Low scores in a feedback form create a follow-up task and alert the account owner.' },
      { h2: '10. IT requests' },
      { p: 'A simple request form logs IT issues and notifies whoever handles them, until you outgrow it and need a full [help desk](/global-help-desk).' },
      { h2: 'Tips before you build' },
      { ul: [
        'Run important flows under a shared service account, not one person\'s login, so they keep working when someone leaves.',
        'Check whether a connector is marked Premium; those need extra licences.',
        'Add error notifications, so a failed run doesn\'t go unnoticed.',
      ] },
      { p: 'Unified Hive designs and builds [Power Apps and Power Automate solutions](/services/power-platform-development) for small and growing businesses.' },
      { h2: 'Build your first approval flow' },
      { p: 'Follow the arrow. These are real screens from our own Microsoft 365 tenant, with private details hidden.' },
      { ol: [
        'Create the flow and choose its trigger. Go to Power Automate → My flows → New flow → Automated cloud flow → When an item is created - SharePoint → Create.',
        'Add the approval. Go to + → Add an action → Standard approvals → Start and wait for an approval.',
        'Decide what happens next. Go to + → Add an action → Control. Choose Condition, then add one path for approved and one for rejected.',
        'Save and test it. Go to + → Save. Add a test item to the list and check that the approver gets the request.',
      ] },
      { p: BOOK },
    ],
    related: ['/services/power-platform-development', '/services/microsoft-365-support'],
  },
  {
    slug: 'outsourced-it-help-desk-vs-in-house',
    path: '/blog/outsourced-it-help-desk-vs-in-house',
    category: 'IT Support',
    date: '2026-12-12',
    title: 'Outsourced IT Help Desk vs Hiring In-House: How to Decide',
    metaTitle: 'Outsourced IT Help Desk vs In-House IT: How to Decide',
    metaDescription: 'A fair comparison of an outsourced IT help desk and an in-house IT hire for small businesses: coverage, skills, cost drivers and when a mix works best.',
    excerpt: 'A fair look at coverage, skills and cost drivers, and the signs that tell you which model fits your business.',
    keywords: ['outsourced IT help desk', 'outsourced IT support vs in-house', 'remote IT help desk for small business', 'managed help desk'],
    body: [
      { p: 'Every growing business reaches the point where the "person who\'s good with computers" can\'t keep up. The next step is usually either hiring an IT person or using an outsourced help desk. Both can work. Here is how to choose.' },
      { h2: 'What an in-house IT person gives you' },
      { ul: [
        'Someone on site who knows your people and your systems.',
        'Fast help with hardware, printers and office networks.',
        'Full-time attention on your business.',
      ] },
      { p: 'The limits: one person can\'t be expert in everything, they take holidays and sick days, and they can\'t cover every time zone if your team is spread out.' },
      { h2: 'What an outsourced help desk gives you' },
      { ul: [
        'A team with a range of skills, from password resets to security and Microsoft 365 architecture.',
        'Cover when someone is away, and across time zones for remote teams.',
        'Tickets, response targets and reporting, so nothing gets forgotten.',
        'Costs that scale with your headcount.',
      ] },
      { p: 'The limits: no one on site for physical jobs, and an outside team needs time to learn your business.' },
      { h2: 'Cost drivers to compare' },
      { p: 'For an in-house hire, count salary, benefits, recruitment, training, tools and cover for absence. For an outsourced desk, compare per-user or per-device pricing, what\'s included, and what counts as extra project work. Ask any provider for a written scope.' },
      { h2: 'Signs outsourcing suits you' },
      { ul: [
        'You have under about 100 staff, mostly using Microsoft 365 and laptops.',
        'Your team works remotely or across several countries.',
        'You need specialist skills, such as Intune or security, more than on-site help.',
      ] },
      { h2: 'The mixed model' },
      { p: 'Many businesses keep one in-house person for on-site needs and use an outsourced team for the help desk, Microsoft 365 administration and specialist projects. That gives you local knowledge and depth at the same time.' },
      { p: 'Unified Hive runs a remote-first [global help desk](/global-help-desk) and [Microsoft 365 support](/services/microsoft-365-support) for small and growing businesses.' },
      { h2: 'What everyday IT work looks like in Microsoft 365' },
      { p: 'Follow the arrow. These are real screens from our own Microsoft 365 tenant, with private details hidden.' },
      { ol: [
        'Set up a new starter. Go to Microsoft 365 admin center → Users → Active users → Add a user.',
        'Give them a licence. Go to Microsoft 365 admin center → Billing → Licenses → select a product → Assign licenses.',
        'Check their laptop. Go to Microsoft Intune admin center → Devices → All devices.',
        'Look into a security alert. Go to Microsoft Defender portal → Incidents & alerts → Incidents.',
        'Keep an eye on planned changes. Go to Microsoft 365 admin center → Health → Message center.',
      ] },
      { p: BOOK },
    ],
    related: ['/services/microsoft-365-support', '/global-help-desk'],
  },
  {
    slug: 'intune-for-schools-student-devices',
    path: '/blog/intune-for-schools-student-devices',
    category: 'Education',
    date: '2026-12-12',
    title: 'Intune for Schools: Managing Student Laptops and iPads',
    metaTitle: 'Intune for Schools: Managing Student Laptops and iPads',
    metaDescription: 'How schools and academies use Microsoft Intune to manage student laptops, iPads and shared devices: enrolment, app control, safe browsing and fast resets.',
    excerpt: 'How schools set up Intune for student and shared devices, from enrolment to app control and quick resets between terms.',
    keywords: ['Intune for schools', 'Intune for Education', 'manage student iPads', 'school device management Microsoft'],
    body: [
      { p: 'Schools have to manage many devices with small IT teams. Student laptops and iPads move between classes, get lost, and need resetting every year. Microsoft Intune, included in Microsoft 365 Education A3 and A5, handles this from one place.' },
      { h2: 'Plan your device types' },
      { ul: [
        'Staff laptops: managed like any business device, with full security.',
        'One-to-one student devices: assigned to one student, set up with student apps and restrictions.',
        'Shared devices: used by many students, reset to a clean state between users.',
      ] },
      { h2: 'Enrolment methods' },
      { ul: [
        'Windows laptops: Windows Autopilot, so devices set themselves up when a student signs in.',
        'iPads: Apple School Manager linked to Intune for automated enrolment.',
        'Shared Windows devices: shared PC mode, which clears student data after sign-out.',
      ] },
      { h2: 'Policies that matter in schools' },
      { ul: [
        'Approved apps only, installed automatically.',
        'Web content filtering and safe search settings.',
        'Restrictions on changing settings or installing software.',
        'Encryption and remote wipe for lost devices.',
        'Update schedules that avoid exam periods and lesson times.',
      ] },
      { h2: 'Accounts and Teams' },
      { p: 'Students and teachers sign in with their Microsoft 365 Education accounts. Teams for Education then gives each class a space for assignments and resources. School Data Sync can create classes from your student information system.' },
      { h2: 'End of year' },
      { p: 'Plan for leavers: remove access, recover devices, wipe and re-assign them. With Intune and dynamic groups, most of this can be done in bulk.' },
      { p: 'Unified Hive sets up [Microsoft 365 Education and Intune for schools and academies](/industries/education). We also build education software, such as Skolza for academy management, shown on our [products page](/products).' },
      { h2: 'Find these settings in Intune' },
      { p: 'Follow the arrow. These are real screens from our own Microsoft 365 tenant, with private details hidden.' },
      { ol: [
        'Make a group for each class or year. Go to Entra ID → Groups → All groups → New group → Group type: Security → Group name.',
        'Limit which devices can enrol. Go to Devices → Device onboarding → Enrollment → Device platform restriction.',
        'Set the rules every device must meet. Go to Devices → Compliance → Create policy.',
        'Add the apps lessons need. Go to Microsoft Intune admin center → Apps → Windows.',
        'Keep restarts out of lesson time. Go to Update rings → Create profile → Update ring settings → Active hours start and Active hours end.',
      ] },
      { p: BOOK },
    ],
    related: ['/industries/education', '/services/managed-intune', '/blog/windows-autopilot-intune-checklist'],
  },
  {
    slug: 'microsoft-365-security-healthcare-practices',
    path: '/blog/microsoft-365-security-healthcare-practices',
    category: 'Healthcare',
    date: '2026-12-12',
    title: 'Microsoft 365 Security for Healthcare Practices: A Practical Starting List',
    metaTitle: 'Microsoft 365 Security for Clinics and Healthcare Practices',
    metaDescription: 'Practical Microsoft 365 security steps for clinics and small healthcare practices: multi-factor sign-in, encrypted email, device control, access reviews and audit logs.',
    excerpt: 'Practical steps that protect patient information in email, files and devices, for clinics and small practices on Microsoft 365.',
    keywords: ['Microsoft 365 for healthcare', 'healthcare cybersecurity small practice', 'secure email for clinics', 'protect patient data Microsoft 365'],
    body: [
      { p: 'Small clinics and practices often run on Microsoft 365 for email, scheduling notes and shared files. That means patient information sits in everyday tools, and those tools need the right settings. This list is a practical start, not legal advice.' },
      { h2: '1. Protect every sign-in' },
      { p: 'Turn on multi-factor authentication for all staff, including part-time and locum staff. With Entra ID P1, add Conditional Access to block sign-ins from unmanaged devices or unusual locations.' },
      { h2: '2. Send sensitive information securely' },
      { p: 'Use Microsoft Purview message encryption for emails that contain patient details, and train staff on when to use it. Sensitivity labels can apply encryption automatically.' },
      { h2: '3. Control the devices' },
      { p: 'Clinic laptops and tablets should be encrypted, locked automatically and managed with [Intune](/services/managed-intune), so a lost device can be wiped. For personal phones, use app protection so work data stays inside approved apps.' },
      { h2: '4. Limit who sees what' },
      { p: 'Give staff access to the folders and mailboxes their role needs, and review access every few months. Remove leavers on their last day.' },
      { h2: '5. Stop accidental sharing' },
      { p: 'Restrict external sharing in SharePoint and OneDrive, and use data loss prevention policies that warn staff before they send patient information outside the practice.' },
      { h2: '6. Block phishing' },
      { p: 'Defender for Office 365 checks links and attachments, and SPF, DKIM and DMARC records make it harder for criminals to send email pretending to be your practice.' },
      { h2: '7. Keep records of activity' },
      { p: 'Make sure audit logging is on, and decide how long you need to keep logs and email for your rules and record-keeping needs.' },
      { h2: 'About compliance' },
      { p: 'Health data rules such as HIPAA in the US, or UK GDPR and data protection law in the UK and Europe, place duties on your practice. Microsoft publishes how its services support these frameworks and, in the US, offers a HIPAA Business Associate Agreement through its online services terms. Configuring the tools is only part of compliance; check your obligations with your compliance adviser.' },
      { p: 'Unified Hive helps [healthcare practices secure Microsoft 365](/industries/healthcare) and supports staff through our remote help desk. See also our general [Microsoft 365 security checklist](/blog/microsoft-365-security-checklist-small-business).' },
      { h2: 'Find these settings in Microsoft 365' },
      { p: 'Follow the arrow. These are real screens from our own Microsoft 365 tenant, with private details hidden.' },
      { ol: [
        'Protect every sign-in. Go to Entra ID → Conditional Access → Policies → New policy.',
        'Label sensitive files. Go to Microsoft Purview portal → Information Protection → Sensitivity labels.',
        'Stop accidental sharing. Go to Microsoft Purview portal → Data Loss Prevention → Policies → + Create policy → Custom → Custom policy.',
        'Check who still needs access. Go to Microsoft Entra admin center → ID Governance → Access Reviews → New access review. Access reviews need an Entra ID P2 or Entra ID Governance licence.',
        'Search the activity records. Go to Microsoft Purview portal → Audit → Search.',
      ] },
      { p: BOOK },
    ],
    related: ['/industries/healthcare', '/services/microsoft-365-security', '/blog/microsoft-365-security-checklist-small-business'],
  },
];

// Editorial posts first, then the Hex & Buzz technical guides.
export const blogPosts = [...platformPosts, ...editorialPosts, ...campaignPosts];

export const findPost = (slug) => blogPosts.find((p) => p.slug === slug);
