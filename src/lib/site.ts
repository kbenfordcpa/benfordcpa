/**
 * Site configuration for Benford Consulting, LLC.
 * Phone is public. Street address is not public: do not add one.
 */

export const siteConfig = {
  name: "Benford Consulting, LLC",
  shortName: "Benford Consulting",
  tagline: "Faithful Stewardship. Sound Financial Guidance.",
  description:
    "Helping individuals and business owners manage their finances with wisdom, clarity, and integrity.",
  url: "https://www.benfordcpa.com",
  email: "kolby@benfordcpa.com",
  phoneDisplay: "205-494-9224",
  telephone: "+1-205-494-9224",
  /** Google Calendar booking page for the free 30 minute fit call. */
  bookingUrl:
    "https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ19zQ3bgPcjhUrLkt6lzNOpS2je_j4-u75ggImWhvv8WQwRl6h-hBzmLynx-oqi7ErdSNqavxn4",
  serviceArea: {
    label: "Florence, AL",
    cities: ["Florence", "Muscle Shoals", "Sheffield", "Tuscumbia"] as const,
    regionName: "The Shoals",
    stateName: "Alabama",
    region: "AL",
    country: "US",
    areasServedLine:
      "Benford Consulting, LLC serves Florence, Muscle Shoals, Sheffield, Tuscumbia, and the wider Shoals, including Lauderdale County and Colbert County. Virtual services are available across Alabama.",
  },
  founder: {
    name: "Kolby Benford",
    jobTitle: "Certified Public Accountant",
    honorificSuffix: "CPA, CFE, MAcc",
    byline: "Kolby Benford, CPA, CFE, MAcc",
    credentials: "Licensed CPA in Alabama (2022)",
  },
  social: {
    // No public social profiles confirmed. Do not add placeholder URLs.
  },
  nav: [
    { href: "/services", label: "Services" },
    { href: "/about", label: "About" },
    { href: "/blog", label: "Blog" },
    { href: "/faq", label: "FAQ" },
    { href: "/contact", label: "Contact" },
  ] as const,
  clientPortal: {
    label: "Client Portal",
    href: "https://app.financial-cents.com/client-portal",
  } as const,
} as const;

export const services = [
  {
    slug: "tax-preparation",
    title: "Tax Preparation",
    seoDescription:
      "Personal and business tax preparation for individuals and business owners in Florence, AL. Returns prepared with care so related filings agree.",
    subtitle: "Personal and Business",
    summary:
      "Accurate, on-time filing you can trust, whether it is your personal return, your business, or both working together.",
    whatItIs:
      "Professional preparation and filing of individual and business tax returns, coordinated so personal and entity returns use the same facts.",
    whoItsFor:
      "Individuals, families, and business owners in Florence, AL and the Shoals who want a CPA to prepare the return.",
    outcome:
      "On-time filings you can stand behind, with a clearer record to use next year.",
    howItWorks: [
      "Tell us whether you need a personal return, a business return, or both, by phone, the contact form, or email.",
      "We agree on what to gather, usually prior-year returns, income forms, and the business records that support the year.",
      "The return is prepared so related filings agree. You review it and ask questions before it is filed.",
      "We file by the deadline you are working toward and leave you with a copy you can find next year.",
    ],
    detailParagraph:
      "Tax preparation at Benford Consulting, LLC is the careful filing of individual and business returns so the numbers agree with each other. Kolby Benford, CPA, CFE, MAcc, prepares returns for people and business owners in Florence, AL and the wider Shoals, and meets virtually with clients elsewhere in Alabama. Most clients come by referral. If someone you trust suggested a conversation, or you found the firm on your own, you are welcome either way.",
    extraSections: [
      {
        heading: "Who it's for",
        intro:
          "Tax preparation is for people who want a licensed CPA to prepare the return instead of sorting it out alone. A good fit includes:",
        bullets: [
          {
            text: "Individuals and families with wages, investments, or a mix of income that should be reported carefully.",
          },
          {
            text: "Business owners who need a business return and a personal return prepared from the same set of facts.",
          },
          {
            text: "Clients with a rental property or other real estate alongside the rest of their income.",
          },
          {
            text: "Anyone whose last filing season felt rushed and who wants a calmer process this year.",
          },
        ],
      },
      {
        heading: "What's included",
        intro:
          "The engagement is scoped to the returns you actually need. In plain terms, tax preparation usually includes:",
        bullets: [
          {
            text: "Preparation of your individual return, your business return, or both.",
          },
          {
            text: "A check that related filings use the same income, expenses, and ownership facts.",
          },
          {
            text: "Questions, in ordinary language, when a document or a number needs an explanation.",
          },
          {
            text: "Your review of the return before it is filed.",
          },
          {
            text: "Filing, and a copy you can use when next year's planning starts.",
          },
        ],
        closing:
          "Tax preparation reports a year that has already happened. If you want to make decisions while the year is still open, tax planning is the companion service. Many clients use both.",
      },
    ],
    faqs: [
      {
        question: "What does tax preparation include?",
        answer:
          "Tax preparation is the preparation and filing of your individual return, your business return, or both. The work includes gathering the right documents, preparing the returns so related filings agree, reviewing the result with you, and filing. You also keep a copy for the next year.",
      },
      {
        question: "Do you prepare both personal and business returns?",
        answer:
          "Yes. Benford Consulting prepares individual returns and business returns, and coordinates them when you have both. Personal and entity filings should be built from the same facts, not prepared in isolation.",
      },
      {
        question: "Who is tax preparation a good fit for?",
        answer:
          "It fits individuals, families, and business owners who want a CPA to prepare the return. That includes clients with straightforward wages and clients whose year includes a business, a rental, or both. Most clients come by referral, and new clients are welcome.",
      },
      {
        question: "How does the tax preparation process work?",
        answer:
          "You reach out by phone, the contact form, or email and say what needs to be filed. We agree on the documents to gather. The return is prepared, you review it, and it is filed by the deadline you are working toward. If something is missing, we ask before guessing.",
      },
      {
        question: "Can you prepare a return if I am not in Florence, AL?",
        answer:
          "Yes. The firm serves Florence, Muscle Shoals, Sheffield, Tuscumbia, and the wider Shoals, and meets virtually with clients across Alabama. Call 205-494-9224 or use the contact form.",
      },
      {
        question: "How is tax preparation different from tax planning?",
        answer:
          "Tax preparation reports a closed year and files the return. Tax planning looks ahead, while there is still time to decide on timing, ownership, and estimated payments. Preparation is still required. Planning makes that filing less of a surprise. Many clients do both.",
      },
    ],
    relatedServiceLinks: [
      { href: "/services/tax-planning", label: "Tax Planning" },
      { href: "/services/bookkeeping", label: "Bookkeeping" },
      {
        href: "/services/accounting-system-setup",
        label: "Accounting System Setup",
      },
    ],
  },
  {
    slug: "tax-planning",
    title: "Tax Planning",
    seoDescription:
      "Year-round tax planning for individuals, business owners, and real estate agents in Florence, AL, with a focus on real estate taxation.",
    subtitle: "Specializing in Real Estate Taxation",
    summary:
      "Year-round tax strategy for individuals, business owners, and real estate agents, with a focus on real estate investment and ownership.",
    whatItIs:
      "Year-round tax strategy that looks ahead of filing season: ownership structure, the timing of income and expenses, and the credits and deductions that fit your facts.",
    whoItsFor:
      "Individuals, business owners, real estate investors, and real estate agents and Realtors in Florence, AL and across Alabama.",
    outcome:
      "A written plan you can act on during the year, so filing season is mostly confirmation.",
    howItWorks: [
      "We start with a conversation about your income, your business or sales practice, and any real estate you own.",
      "We look at ownership structure, estimated payments, and decisions still open before year-end.",
      "You get a written plan in plain language, with the moves that fit your facts and the ones that can wait.",
      "We revisit the plan when something material changes, instead of waiting until the return is due.",
    ],
    detailParagraph:
      "Tax planning at Benford Consulting, LLC is year-round strategy, not a scramble in March. Kolby Benford, CPA, CFE, MAcc, helps individuals and business owners in Florence, AL think through timing, ownership, and real estate taxation before the year closes. The same work covers real estate agents and Realtors, whose commission income, expenses, and any property they own need a plan of their own. Planning does not promise a smaller tax bill. It is a clear look at the choices still open, so the return later matches decisions you made on purpose. Most clients come by referral.",
    extraSections: [
      {
        heading: "Who it's for",
        intro:
          "Tax planning is for people who want to make tax decisions while there is still time to act. It is a strong fit if you:",
        bullets: [
          {
            text: "Own a business and want estimated taxes, hiring, equipment, or owner pay considered before December.",
          },
          {
            text: "Hold rental property or other real estate and need the tax rules around that ownership explained in context.",
          },
          {
            text: "Sell real estate for a living and want commission income, business expenses, and entity questions handled together.",
          },
          {
            text: "Had a surprising balance due last year and do not want to repeat the surprise.",
          },
        ],
      },
      {
        heading: "What's included",
        intro:
          "A planning engagement is shaped to your facts. It commonly includes:",
        bullets: [
          {
            text: "A review of how you earn income and how the business or properties are owned.",
          },
          {
            text: "A look at estimated tax payments so cash and compliance stay in the same conversation.",
          },
          {
            text: "Timing questions: income, deductible expenses, retirement contributions, and major purchases.",
          },
          {
            text: "Real estate topics already part of this practice, such as rental property, depreciation, and ownership structure.",
          },
          {
            text: "A written plan you can revisit when life or the business changes.",
          },
        ],
        closing:
          "Clean books make the plan honest. If the records are behind, bookkeeping or a system setup often comes first. Tax preparation still files the return when the year is over.",
      },
      {
        heading: "Tax planning for real estate agents and Realtors",
        intro:
          "Real estate agents and Realtors in the Shoals often have income that does not arrive in even paychecks. Commission checks, business expenses, and a separate rental or investment property can land on the same return. Tax planning for that work usually covers:",
        bullets: [
          {
            label: "Commission income",
            text: "setting aside and paying estimated taxes through the year so April is not the first time the total is added up.",
          },
          {
            label: "Business expenses",
            text: "sorting ordinary costs of the sales practice, with records that will support the return.",
          },
          {
            label: "Vehicle and home-office questions",
            text: "handled from how you actually work, not from a generic checklist.",
          },
          {
            label: "Entity and ownership",
            text: "whether a sole proprietorship, LLC, or another structure still fits the practice.",
          },
          {
            label: "Property you own",
            text: "rentals or other real estate held alongside the sales business, planned with the rest of your income.",
          },
        ],
        closing:
          "This is the same real estate tax focus the firm already brings to investors and owners. The agent’s practice is simply another set of facts: uneven income, business expenses, and sometimes property on the side. A longer practical guide for agents and Realtors in Alabama is linked on this page.",
      },
    ],
    faqs: [
      {
        question: "What is tax planning?",
        answer:
          "Tax planning is year-round strategy. It looks at ownership, the timing of income and expenses, estimated payments, and the credits or deductions that fit your facts, while you can still act. It is a written plan, not a promise of a particular tax result.",
      },
      {
        question: "Do you offer tax planning for real estate agents and Realtors?",
        answer:
          "Yes. Tax planning includes real estate agents and Realtors, along with investors and owners. Typical topics are commission income, estimated taxes, business expenses, vehicle and home-office records, entity questions, and any rental or investment property you also own.",
      },
      {
        question: "How is tax planning different from tax preparation?",
        answer:
          "Tax preparation files the return for a year that is already over. Tax planning happens while decisions can still change the year: estimates, a purchase, a hire, retirement contributions, or how a property is owned. You still need the return prepared. Planning is what makes that filing calmer.",
      },
      {
        question: "When should tax planning start?",
        answer:
          "The useful time is before the year closes, and ideally through the year. A major decision, a strong quarter, a new rental, or a move into real estate sales is a natural time to start. Waiting until the documents are due means many choices are already locked in.",
      },
      {
        question: "Do my books need to be current first?",
        answer:
          "A plan is only as good as the numbers under it. If the books are behind, the first step is usually to catch them up. Bookkeeping and tax planning work best together. We will say so if the records need attention before the strategy will hold.",
      },
      {
        question: "Which areas do you serve for tax planning?",
        answer:
          "Benford Consulting serves Florence, Muscle Shoals, Sheffield, Tuscumbia, and the wider Shoals, including Lauderdale County and Colbert County. Virtual tax planning is available across Alabama. Call 205-494-9224 or use the contact form.",
      },
    ],
    relatedServiceLinks: [
      { href: "/services/tax-preparation", label: "Tax Preparation" },
      { href: "/services/bookkeeping", label: "Bookkeeping" },
      { href: "/services/virtual-cfo", label: "Virtual CFO" },
    ],
    guideLinks: [
      {
        href: "/guides/tax-planning-for-real-estate-agents-alabama",
        label: "Tax Planning for Real Estate Agents and Realtors in Alabama",
      },
    ],
  },
  {
    slug: "bookkeeping",
    title: "Bookkeeping",
    seoDescription:
      "Monthly bookkeeping for Florence, AL business owners, including QuickBooks bookkeeping, reconciliations, and financial statements you can read.",
    subtitle: "Clean, current books",
    summary:
      "Accurate, up-to-date records so you always know where your business stands financially.",
    whatItIs:
      "Ongoing recording of transactions, reconciliations, and organized financial statements on a monthly or custom cadence, including QuickBooks bookkeeping when that is your system.",
    whoItsFor:
      "Business owners who need dependable books for decisions, lenders, and tax season, not just a year-end catch-up.",
    outcome:
      "Current books you can read, share, and hand to tax preparation or virtual CFO work.",
    howItWorks: [
      "We learn how money moves through the business and which reports you actually use.",
      "We agree on a monthly or custom cadence and on the system, often QuickBooks if that is where the books already live.",
      "Transactions are recorded, bank and credit card accounts are reconciled, and statements are prepared for you to read.",
      "Questions are flagged instead of guessed at, and the file stays ready for tax preparation.",
    ],
    detailParagraph:
      "Bookkeeping at Benford Consulting, LLC keeps the record of the business current. Transactions are recorded, accounts are reconciled, and financial statements are organized on a monthly or custom cadence. Florence, AL business owners use those books for decisions, for lenders, and for tax season, not only for a once-a-year cleanup. When the books live in QuickBooks, the monthly work can stay in that file. Most clients come by referral, and new clients are welcome.",
    extraSections: [
      {
        heading: "Who it's for",
        intro:
          "Bookkeeping is for owners who need to trust the numbers between tax seasons. It fits if you:",
        bullets: [
          {
            text: "Want a profit and loss and a balance sheet you can open without reconstructing the month.",
          },
          {
            text: "Are tired of a year-end catch-up that starts from a stack of statements.",
          },
          {
            text: "Need records a lender, a partner, or your tax preparer can follow.",
          },
          {
            text: "Use QuickBooks and want the file maintained instead of replaced.",
          },
        ],
      },
      {
        heading: "What's included",
        intro:
          "The cadence is agreed up front. Monthly bookkeeping commonly includes:",
        bullets: [
          {
            text: "Recording income and expenses in the accounting system you use.",
          },
          {
            text: "Reconciling bank accounts and credit cards to the statements.",
          },
          {
            text: "A profit and loss and balance sheet on the schedule we set.",
          },
          {
            text: "Notes on items that need your judgment, instead of a silent guess.",
          },
          {
            text: "A file that tax preparation can start from, rather than rebuild.",
          },
        ],
      },
      {
        heading: "QuickBooks bookkeeping",
        intro:
          "Many businesses in Florence, AL keep their books in QuickBooks. Bookkeeping can be done in that file: categorizing transactions, reconciling accounts, and reviewing the reports QuickBooks produces. The point is a QuickBooks file that matches the bank and that you can understand.",
        bullets: [
          {
            text: "Monthly work in the QuickBooks file you already use, when QuickBooks is the right system.",
          },
          {
            text: "Bank and credit card reconciliations so the balance in QuickBooks agrees with the statement.",
          },
          {
            text: "A review of the profit and loss and balance sheet, with exceptions flagged for you.",
          },
          {
            text: "Help catching up a QuickBooks file that has fallen behind, before ongoing bookkeeping starts.",
          },
        ],
        closing:
          "QuickBooks is a tool, not a certification we are claiming here. If the software itself no longer fits how you operate, accounting system setup is the conversation about what to change. If the file is fine and the month is the problem, bookkeeping is the ongoing work.",
      },
    ],
    faqs: [
      {
        question: "What does bookkeeping include?",
        answer:
          "Bookkeeping is the ongoing record of the business: transactions recorded, bank and credit card accounts reconciled, and financial statements prepared on a monthly or custom cadence. You get books you can read and share, and a cleaner start for tax preparation.",
      },
      {
        question: "Do you provide QuickBooks bookkeeping?",
        answer:
          "Yes. If your books are in QuickBooks, monthly bookkeeping can stay in that file. The work includes categorizing transactions, reconciling bank and credit card accounts, and reviewing the profit and loss and balance sheet. This is bookkeeping in QuickBooks, not a software certification.",
      },
      {
        question: "How often is bookkeeping done?",
        answer:
          "Most clients are on a monthly cadence. Some need a different rhythm. We agree on the schedule at the start so the books stay current instead of waiting for tax season. A file that is months behind is usually caught up before the monthly rhythm begins.",
      },
      {
        question: "Who is bookkeeping for?",
        answer:
          "It is for business owners who need dependable books for decisions, lenders, and tax season. If you are outgrowing a spreadsheet, or you only see the numbers once a year, bookkeeping is the service that keeps the record current. Most clients come by referral.",
      },
      {
        question: "Can you help if my books are behind?",
        answer:
          "Yes. Catch-up work often comes before a monthly engagement, including a QuickBooks file that has not been reconciled. The goal of the catch-up is a trustworthy starting point. After that, ongoing bookkeeping keeps the file from falling behind again.",
      },
      {
        question: "Do you keep books for businesses outside Florence, AL?",
        answer:
          "Yes. Bookkeeping serves Florence, Muscle Shoals, Sheffield, Tuscumbia, and the wider Shoals, and it can be done virtually for clients across Alabama. Call 205-494-9224 or send a note through the contact form.",
      },
    ],
    relatedServiceLinks: [
      { href: "/services/tax-preparation", label: "Tax Preparation" },
      { href: "/services/tax-planning", label: "Tax Planning" },
      {
        href: "/services/accounting-system-setup",
        label: "Accounting System Setup",
      },
    ],
  },
  {
    slug: "accounting-system-setup",
    title: "Accounting System Setup",
    seoTitle: "Accounting System Setup in Florence, AL | Benford Consulting",
    seoDescription:
      "Accounting system setup for Florence, AL business owners. Software selection, a chart of accounts built around how you operate, and help through go-live.",
    headline: "Accounting System Setup in Florence, AL",
    subtitle: "Tools that fit how you operate",
    summary:
      "Clean implementation of the right accounting tools and processes, built to fit how your business actually runs.",
    whatItIs:
      "Selection, configuration, and go-live support for accounting software and chart-of-accounts design matched to your workflow.",
    whoItsFor:
      "New businesses, or established ones outgrowing spreadsheets or messy books.",
    outcome:
      "A system you can trust day to day, so reporting and tax prep start from clean data.",
    howItWorks: [
      "Learn how your business actually runs, not a one-size-fits-all chart.",
      "Select, configure, and design accounts matched to your workflow.",
      "Support go-live so reporting and tax prep start from clean data.",
    ],
    detailParagraph:
      "Accounting system setup means selecting and configuring tools that match how your business operates, including chart-of-accounts design and go-live support. It fits new businesses in Florence, AL and established ones outgrowing spreadsheets or messy books.",
    extraSections: [
      {
        heading: "What setup covers",
        paragraphs: [
          {
            text: "Setup starts with how money moves through your business. How you get paid, what you buy, and which reports you need at the end of the month. From there we pick the software, build the chart of accounts and get you to go-live.",
          },
          {
            text: "If your books already live in QuickBooks and the file works, we keep it and fix the parts that don't. You don't have to start over to get clean books.",
          },
        ],
      },
      {
        heading: "When setup comes first",
        paragraphs: [
          {
            text: "Most business owners come to setup from one of a few places. A new business that hasn't picked software yet. An established one still running on spreadsheets. Or a QuickBooks file that's behind and was never built around how the business actually works.",
          },
          {
            text: "If the file is behind, catch-up bookkeeping comes first. After go-live, monthly bookkeeping keeps it current, so your tax return starts from clean numbers.",
            links: [
              {
                phrase: "monthly bookkeeping",
                href: "/services/bookkeeping",
              },
            ],
          },
        ],
      },
    ],
    faqHeading: "Accounting system setup questions",
    faqs: [
      {
        question: "Do I have to switch accounting software?",
        answer:
          "Not necessarily. If your current system works, we keep it and clean up what doesn't. If it's holding the business back, setup covers choosing and configuring a replacement.",
      },
      {
        question: "Can you set up my books in QuickBooks?",
        answer:
          "Yes. Many business owners in the Shoals already use QuickBooks, and setup can happen in that file, including a chart of accounts matched to how the business runs.",
      },
      {
        question: "Is choosing an LLC or S corporation part of setup?",
        answer:
          "No. Ownership structure is a tax planning conversation, and an attorney handles legal formation if you need one. Setup covers the software, the chart of accounts and go-live.",
        links: [
          {
            phrase: "tax planning conversation",
            href: "/services/tax-planning",
          },
        ],
      },
      {
        question: "What happens after go-live?",
        answer:
          "Monthly bookkeeping is the usual next step. It keeps the file reconciled each month, so reports and tax prep start from data you can trust.",
      },
      {
        question: "Do you work with businesses outside Florence?",
        answer:
          "Yes. We serve Florence, Muscle Shoals, Sheffield, Tuscumbia and the rest of the Shoals, and setup can be done virtually anywhere in Alabama.",
      },
    ],
    supplementalRelatedReading: [
      { href: "/services/bookkeeping", label: "Bookkeeping" },
      { href: "/services/tax-planning", label: "Tax Planning" },
      { href: "/services/ai-implementation", label: "AI Implementation" },
    ],
  },
  {
    slug: "virtual-cfo",
    title: "Virtual CFO",
    seoTitle: "Virtual CFO Services for Florence, AL Business Owners",
    seoDescription:
      "Part-time CFO help for Florence, AL business owners: cash-flow forecasts, monthly reporting, and KPIs, without the cost of a full-time hire.",
    subtitle: "Strategic financial leadership",
    summary:
      "Strategic financial guidance and reporting for growing businesses, without the cost of a full-time hire.",
    whatItIs:
      "Fractional CFO support: cash-flow planning, financial reporting, KPI tracking, and decision support on a part-time or project basis.",
    whoItsFor:
      "Growing businesses in Florence, AL and surrounding Alabama markets that need leadership-level finance insight without a full-time CFO salary.",
    outcome:
      "Better visibility into the numbers that drive growth, with guidance you can act on.",
    howItWorks: [
      "Clarify the decisions and reports that matter most for your stage of growth.",
      "Build cash-flow, KPI, and reporting rhythms on a part-time or project cadence.",
      "Advise alongside your books so strategy stays grounded in clean numbers.",
    ],
    detailParagraph:
      "Virtual CFO support gives business owners in Florence, AL leadership-level finance insight: cash-flow planning, reporting, and KPI tracking, without a full-time hire. It pairs naturally with bookkeeping and tax work so owners have both clean books and forward-looking advice.",
    extraSections: [
      {
        heading: "Signs it's time for a virtual CFO",
        intro:
          "Many business owners start looking for CFO-level help when one or more of these sounds familiar:",
        bullets: [
          {
            text: "You're profitable on paper but cash still feels tight from month to month.",
          },
          {
            text: "You're weighing a big decision, such as hiring, buying equipment, or taking on debt, and want to see the numbers first.",
          },
          {
            text: "Your books are current, but nobody turns them into reports you actually use.",
          },
          {
            text: "Your lender, investors, or partners are asking for forecasts or regular financial reporting.",
          },
          {
            text: "You need more than tax season help, but not a full-time CFO salary.",
          },
        ],
      },
      {
        heading: "What the work can include",
        bullets: [
          {
            text: "Cash-flow forecasting so you can see tight months coming and plan for them.",
          },
          {
            text: "Monthly or quarterly reporting in plain English, with the few KPIs that matter for your business.",
          },
          {
            text: "Budgeting and planning for the year ahead, tied to your tax planning.",
          },
          {
            text: "Decision support on pricing, hiring, financing, and major purchases.",
          },
        ],
        closing:
          'Proverbs 27:23 says, "Know well the condition of your flocks, and give attention to your herds" (ESV). For a business owner, that means knowing your numbers well enough to make sound decisions. Faithful stewardship starts with clear, current information.',
      },
    ],
    faqs: [
      {
        question:
          "What's the difference between a bookkeeper and a virtual CFO?",
        answer:
          "A bookkeeper keeps your records accurate and current. A virtual CFO uses those records to forecast, report, and advise on decisions. Many business owners need both, and the two work best together.",
      },
      {
        question: "Do my books need to be clean first?",
        answer:
          "Advice is only as good as the numbers behind it. If your books are behind, the first step is usually bookkeeping cleanup, then CFO-level reporting builds on top of it.",
      },
      {
        question: "Is a virtual CFO only for large businesses?",
        answer:
          "No. Virtual CFO support is built for small and growing businesses that need leadership-level financial insight on a part-time or project basis, without the cost of a full-time hire.",
      },
    ],
    relatedServiceLinks: [
      { href: "/services/bookkeeping", label: "Bookkeeping" },
      { href: "/services/tax-planning", label: "Tax Planning" },
      {
        href: "/services/accounting-system-setup",
        label: "Accounting System Setup",
      },
    ],
    relatedReading: [
      {
        href: "/blog/what-a-virtual-cfo-actually-does-for-growing-shoals-businesses",
        label:
          "What a Virtual CFO Actually Does for Growing Florence Businesses",
      },
      {
        href: "/blog/tax-prep-vs-tax-planning-before-year-end-florence",
        label: "Tax Prep vs. Tax Planning",
      },
      {
        href: "/blog/starting-2027-clean-books-accounting-system-florence",
        label: "Starting 2027 on Clean Books",
      },
    ],
  },
  {
    slug: "ai-implementation",
    title: "AI Implementation",
    seoTitle: "AI for Bookkeeping & Reporting | CPA in Florence, AL",
    seoDescription:
      "Practical AI help for Florence, AL business owners: faster bookkeeping, reporting, and document work, with CPA review kept on what matters.",
    subtitle: "Practical tools for finance workflows",
    summary:
      "Practical AI tools built into your financial workflows to save time and improve accuracy.",
    whatItIs:
      "Hands-on help identifying where AI can safely speed up bookkeeping, reporting, or document workflows, without hype or risky shortcuts.",
    whoItsFor:
      "Owners and finance teams ready to automate repetitive work while keeping human oversight on compliance-sensitive tasks.",
    outcome:
      "Less busywork, tighter processes, and more time for the decisions that matter.",
    howItWorks: [
      "Identify repetitive bookkeeping, reporting, or document steps worth automating.",
      "Implement practical AI tools with human oversight on compliance-sensitive work.",
      "Tighten processes so you spend less time on busywork and more on decisions.",
    ],
    detailParagraph:
      "AI implementation focuses on practical tools in financial workflows: speeding bookkeeping, reporting, or document work without hype or risky shortcuts. Owners keep human oversight on compliance-sensitive tasks while cutting repetitive busywork.",
    extraSections: [
      {
        heading: "Where AI can help",
        intro:
          "For most business owners, the best place to start with AI is the repetitive financial work that eats up hours each month. Examples:",
        bullets: [
          {
            label: "Bookkeeping",
            text: "suggesting categories for routine transactions and flagging items that look out of place, so a person reviews the exceptions instead of every line.",
          },
          {
            label: "Documents",
            text: "pulling key details from receipts, bills, and statements so they don't have to be typed in by hand.",
          },
          {
            label: "Reporting",
            text: "drafting a plain-English summary of the month's numbers that you or your bookkeeper then review and edit.",
          },
          {
            label: "Process cleanup",
            text: "documenting your month-end steps so the routine parts can be automated and the judgment calls stay with people.",
          },
        ],
      },
      {
        heading: "What stays human",
        intro:
          "AI is a tool, not a replacement for judgment. Tax positions, compliance filings, and final financial reports are always reviewed by a person. We also look at where your data goes before a tool is used, so client and financial information is handled responsibly. Faithful stewardship applies to your time and to your information.",
      },
    ],
    faqs: [
      {
        question: "Is AI safe to use with my financial data?",
        answer:
          "It can be, when the tool is chosen carefully and access is limited to what it needs. Part of this service is reviewing where your data goes before anything is set up.",
      },
      {
        question: "Do I need to change accounting software to use AI?",
        answer:
          "Not necessarily. Many improvements work with the system you already have. If your current setup is holding you back, that is where accounting system setup comes in.",
      },
      {
        question: "Will AI replace my bookkeeper or CPA?",
        answer:
          "No. The goal is to cut repetitive busywork so the people involved can spend more time on review, planning, and decisions.",
      },
    ],
    relatedServiceLinks: [
      { href: "/services/bookkeeping", label: "Bookkeeping" },
      {
        href: "/services/accounting-system-setup",
        label: "Accounting System Setup",
      },
      { href: "/services/virtual-cfo", label: "Virtual CFO" },
    ],
    relatedReading: [
      {
        href: "/blog/starting-2027-clean-books-accounting-system-florence",
        label: "Starting 2027 on Clean Books",
      },
      {
        href: "/blog/year-end-bookkeeping-checklist-business-owners-florence",
        label: "Year-End Bookkeeping Checklist for Business Owners",
      },
    ],
  },
] as const;

export type Service = (typeof services)[number];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export const faqs = [
  {
    question: "What services does Benford Consulting offer?",
    answer:
      "In the order most clients need them, Benford Consulting, LLC provides tax preparation, tax planning (including real estate taxation for owners, investors, real estate agents, and Realtors), bookkeeping (including QuickBooks bookkeeping), accounting system setup, virtual CFO services, and AI implementation for financial workflows. The firm serves individuals and business owners in Florence, AL and the wider Shoals, with virtual services across Alabama.",
  },
  {
    question: "Where is Benford Consulting located?",
    answer:
      "Benford Consulting, LLC serves Florence, Muscle Shoals, Sheffield, Tuscumbia, and the wider Shoals, including Lauderdale County and Colbert County, AL. Virtual services are available across Alabama. Call 205-494-9224 or email kolby@benfordcpa.com.",
  },
  {
    question: "Is Kolby Benford a licensed CPA?",
    answer:
      "Yes. Kolby Benford is a licensed Certified Public Accountant in Alabama and earned his CPA certification in 2022. He is also a Certified Fraud Examiner (CFE) and holds a Master of Accountancy (MAcc). He has a background in public accounting and has served as Controller for an insurance agency in Florence, AL.",
  },
  {
    question: "Do you specialize in real estate taxation?",
    answer:
      "Yes. Tax planning at Benford Consulting specializes in real estate taxation. That includes investors and owners working through rental property and ownership structures, and real estate agents and Realtors who want commission income, business expenses, and any property they own considered together.",
  },
  {
    question: "Who is a good fit for virtual CFO services?",
    answer:
      "Growing businesses that need strategic financial guidance, reporting, and decision support without hiring a full-time CFO. Virtual CFO work complements bookkeeping and tax services so owners have both clean books and forward-looking advice.",
  },
  {
    question: "How do I book a free call?",
    answer:
      "Fill out the short form on the contact page, then pick a time for a free 30 minute call. You can also call 205-494-9224 or email kolby@benfordcpa.com. Share a brief note about whether you need tax preparation, tax planning, bookkeeping, or another service. Most clients come by referral, and new clients are welcome.",
  },
  {
    question: "What does “faithful stewardship” mean for clients?",
    answer:
      "It reflects the firm’s conviction that finances, time, and talents are meant to be managed with wisdom, clarity, and integrity. Clients can expect professional guidance from a CPA, CFE, and MAcc, grounded in that stewardship mindset: practical advice, not pressure sales.",
  },
] as const;

export const scriptureQuote = {
  text: "Whoever can be trusted with very little can also be trusted with much.",
  citation: "Luke 16:10",
} as const;
