export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'ecommerce' | 'information-system' | 'business-solutions';
  categoryLabel: string;
  status: 'In Development' | 'Completed' | 'Capabilities & Examples';
  statusType: 'in-dev' | 'completed' | 'capabilities';
  description: string;
  context?: string;
  features: string[];
  technologies: string[];
  mockupType: 'ecommerce' | 'case-tracking' | 'business-dashboard';
  highlights: {
    label: string;
    value: string;
  }[];
  architectureNotes?: string[];
  liveDemoUrl?: string; // Optional: provided when available
  githubUrl?: string;   // Optional: provided when available
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: {
    name: string;
    levelDescription: string;
    tags: string[];
    featured?: boolean;
  }[];
}

export interface ServiceItem {
  id: number;
  title: string;
  description: string;
  features: string[];
  badge?: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  deliverables: string[];
}

export const siteConfig = {
  brand: {
    name: "CodeNationz Enterprise",
    shortName: "CodeNationz",
    founder: "Founder & Full-Stack Developer",
    title: "Full-Stack Web Developer",
    tagline: "Building meaningful digital experiences through code.",
    heroLabel: "FULL-STACK WEB DEVELOPER • CODENATIONZ ENTERPRISE",
    heroHeading: "I Build Digital Experiences That Work.",
    heroSupportingText:
      "I design and develop modern websites and web applications that combine thoughtful design, powerful functionality, and reliable performance to help businesses thrive online.",
    status: "Available for Projects & Collaborations",
    profileImage: "/portrait.jpeg",
  },

  about: {
    heading: "More Than Just Code.",
    bio: [
      "I am a Full-Stack Web Developer and the founder of CodeNationz Enterprise, passionate about transforming ideas into functional, engaging, and user-friendly digital experiences.",
      "My work spans frontend development, backend engineering, database design, e-commerce development, and the creation of practical web-based systems.",
      "I enjoy solving real-world problems through technology, building secure and maintainable applications, and helping individuals and businesses bring their ideas to life.",
      "Beyond development, I am also passionate about teaching web development and helping aspiring developers build a strong foundation in the industry."
    ],
    principles: [
      {
        title: "Clean Architecture",
        description: "Writing structured, readable, and maintainable code built to scale seamlessly as business needs expand."
      },
      {
        title: "User-Centered Design",
        description: "Balancing visual sophistication with intuitive usability, fast load times, and mobile responsiveness."
      },
      {
        title: "Robust Security",
        description: "Implementing rigorous server-side validation, safe authentication mechanisms, and prepared database queries."
      },
      {
        title: "Practical Business Impact",
        description: "Focusing on digital tools that solve operational bottlenecks, streamline workflows, and drive actual value."
      }
    ]
  },

  contactInfo: {
    email: "codenationztech@gmail.com",
    formEndpoint: "https://formspree.io/f/mljnrdvl", // Optional: paste a Formspree, Web3Forms, or PHP endpoint URL to deliver directly without opening an email client
    whatsapp: "+2348169889760",
    whatsappUrl: "https://wa.me/2348169889760?text=Hello%20CodeNationz,%20I%20would%20like%20to%20discuss%20a%20project",
    githubUrl: "https://github.com/codenationzz",
    facebookUrl: "https://facebook.com/codenationz",
    location: "Nigeria",
  },

  skills: [
    {
      id: "frontend",
      title: "Frontend Development",
      description: "Crafting responsive, accessible, and high-performance interfaces that engage users across all devices.",
      skills: [
        {
          name: "HTML5",
          levelDescription: "Semantic structure, SEO-friendly markup, and accessibility (ARIA)",
          tags: ["Semantics", "Accessibility", "SEO"],
          featured: true
        },
        {
          name: "CSS3",
          levelDescription: "Modern Flexbox, CSS Grid, animations, variables, and responsive layouts",
          tags: ["Flexbox", "CSS Grid", "Animations"],
          featured: true
        },
        {
          name: "JavaScript",
          levelDescription: "DOM manipulation, asynchronous fetching (Fetch/Async-Await), ES6+ modular code",
          tags: ["ES6+", "Async/Await", "DOM API"],
          featured: true
        },
        {
          name: "Responsive Web Design",
          levelDescription: "Mobile-first viewports, fluid typography, cross-browser compatibility",
          tags: ["Mobile-First", "Cross-Browser", "Media Queries"],
          featured: true
        },
        {
          name: "UI Implementation",
          levelDescription: "Translating wireframes and UI designs into pixel-accurate, interactive code",
          tags: ["Design Systems", "Component Architecture", "UX Flow"],
          featured: false
        }
      ]
    },
    {
      id: "backend",
      title: "Backend Development",
      description: "Engineering reliable server-side business logic, robust APIs, and secure database interactions.",
      skills: [
        {
          name: "PHP",
          levelDescription: "Object-oriented and procedural server-side architecture, MVC patterns, sessions & cookies",
          tags: ["OOP", "MVC Structure", "Session Management"],
          featured: true
        },
        {
          name: "MySQL",
          levelDescription: "Relational database schema modeling, queries, indexes, and referential integrity",
          tags: ["Relational Schema", "Queries", "Indexing"],
          featured: true
        },
        {
          name: "Database Design",
          levelDescription: "Entity relationship design, normalization, efficient keys, and data optimization",
          tags: ["ERD", "Normalization", "Performance"],
          featured: true
        },
        {
          name: "CRUD Application Development",
          levelDescription: "End-to-end data creation, retrieval, updates, and soft/hard deletion workflows",
          tags: ["Data Pipelines", "Workflow Logic", "RESTful Patterns"],
          featured: false
        },
        {
          name: "Authentication & Authorization",
          levelDescription: "Secure password hashing (bcrypt), token verification, session protection, role-based access",
          tags: ["Password Hashing", "Role-Based Access", "CSRF Protection"],
          featured: true
        },
        {
          name: "Server-Side Validation",
          levelDescription: "Data sanitization, SQL injection prevention via prepared statements, payload inspection",
          tags: ["Sanitization", "Prepared Statements", "Input Filtering"],
          featured: false
        }
      ]
    },
    {
      id: "tools",
      title: "Tools & Technologies",
      description: "Modern developer workflow tools, version control, deployment environments, and third-party integrations.",
      skills: [
        {
          name: "Visual Studio Code",
          levelDescription: "Primary development IDE, extensions, debugging, and productivity workflows",
          tags: ["IDE", "Productivity", "Debugging"],
          featured: true
        },
        {
          name: "Git",
          levelDescription: "Branching strategies, commit hygiene, merge workflows, and local versioning",
          tags: ["Branching", "Version Control", "CLI"],
          featured: true
        },
        {
          name: "GitHub",
          levelDescription: "Remote repository hosting, collaboration, issue tracking, and project showcase",
          tags: ["Repositories", "Code Review", "Collaboration"],
          featured: true
        },
        {
          name: "XAMPP",
          levelDescription: "Local Apache, MySQL, and PHP server stack environment configuration and testing",
          tags: ["Localhost", "Apache", "PHP Environment"],
          featured: true
        },
        {
          name: "Cloudinary",
          levelDescription: "Cloud-based asset hosting, dynamic image transformations, and CDN delivery",
          tags: ["Media CDN", "Image Storage", "API Uploads"],
          featured: false
        },
        {
          name: "Payment Integration Concepts",
          levelDescription: "Paystack & Flutterwave checkout flows, webhook handling, and transaction verification logic",
          tags: ["Paystack", "Flutterwave", "Webhooks"],
          featured: true
        }
      ]
    }
  ] as SkillCategory[],

  projects: [
    {
      id: "china-nigeria-ecommerce",
      title: "China-to-Nigeria E-Commerce Platform",
      subtitle: "1688-Based Product Sourcing & Cross-Border Commerce System",
      category: "ecommerce",
      categoryLabel: "E-Commerce",
      status: "In Development",
      statusType: "in-dev",
      description:
        "A modern e-commerce platform designed to connect Nigerian customers with products sourced from Chinese suppliers through 1688. The platform is being developed to simplify product sourcing, order management, pricing, and fulfillment.",
      features: [
        "Product catalog with structured category hierarchies",
        "Fast product search and multi-criteria filtering",
        "Interactive shopping cart and user wishlist",
        "Customer account management and order dashboard",
        "Centralized administrative dashboard for staff and operators",
        "1688 product sourcing pipeline and supplier mapping",
        "End-to-end order tracking workflow (Ordered > Sourced > In Transit > Delivered)",
        "Cloud-based product image storage via Cloudinary integration",
        "Secure customer & administrator authentication",
        "Payment integration planning (Paystack/Flutterwave)",
        "Intelligent product pricing and landed-cost calculation"
      ],
      technologies: ["PHP", "MySQL", "HTML5", "CSS3", "JavaScript", "Cloudinary", "Git"],
      mockupType: "ecommerce",
      highlights: [
        { label: "Target Market", value: "Nigeria & 1688 Sourcing" },
        { label: "Media Handling", value: "Cloudinary Cloud CDN" },
        { label: "Architecture", value: "Custom PHP MVC & MySQL" },
        { label: "Current Phase", value: "Active Development" }
      ],
      architectureNotes: [
        "Centralized relational database for handling SKU mapping, order items, and user sessions.",
        "Dynamic exchange rate and freight cost calculation module for transparent customer pricing.",
        "Secure admin management interface for updating sourcing milestones and shipment tracking numbers."
      ],
      liveDemoUrl: "", // Available when production ready
      githubUrl: ""    // Kept empty until user specifies public repository
    },
    {
      id: "case-tracking-system",
      title: "Case Tracking Information System",
      subtitle: "Computerized Case File & Record Management System",
      category: "information-system",
      categoryLabel: "Information System",
      status: "Completed",
      statusType: "completed",
      context: "Academic final-year project — Tiger Base, Owerri, Imo State.",
      description:
        "A web-based information system designed to improve the tracking and management of case files. The project focuses on making it easier to retrieve case information using a unique tracking number.",
      features: [
        "Instant case tracking number lookup interface",
        "Comprehensive case information and status management",
        "Database-driven record retrieval with optimized queries",
        "Administrative management interface with role-based restrictions",
        "Structured case-file tracking workflow from initiation to resolution",
        "Audit trail for case updates and administrative actions",
        "Data validation preventing duplicate case records"
      ],
      technologies: ["PHP", "MySQL", "HTML5", "CSS3", "JavaScript"],
      mockupType: "case-tracking",
      highlights: [
        { label: "Project Context", value: "Tiger Base, Owerri, Imo State" },
        { label: "Primary Function", value: "Unique Tracking Number Retrieval" },
        { label: "Core Stack", value: "PHP & Relational MySQL" },
        { label: "System Goal", value: "Eliminate Missing Physical Records" }
      ],
      architectureNotes: [
        "Relational tables linking Case Files, Parties Involved, Officer In-Charge, and Timeline Events.",
        "Server-side prepared statements preventing SQL injection during high-volume query lookups.",
        "Responsive administrative portal for logging updates and printing case summaries."
      ],
      liveDemoUrl: "",
      githubUrl: ""
    },
    {
      id: "business-management-solutions",
      title: "Business Management Web Solutions",
      subtitle: "Administrative Dashboards, CRUD Systems & Information Portals",
      category: "business-solutions",
      categoryLabel: "Business Solutions",
      status: "Capabilities & Examples",
      statusType: "capabilities",
      description:
        "I develop web-based systems designed to support business operations, administrative processes, and information management.",
      features: [
        "Administrative dashboards with real-time operational metrics",
        "Robust CRUD systems for inventories, staff, services, and transactions",
        "Database-driven applications tailored to custom business rules",
        "Secure authentication systems with session safeguards and role access",
        "User-friendly management interfaces that reduce employee training time",
        "Automated report generation and data export capabilities",
        "Data integrity checks and transaction rollback safeguards"
      ],
      technologies: ["PHP", "MySQL", "JavaScript", "HTML5", "CSS3", "Git"],
      mockupType: "business-dashboard",
      highlights: [
        { label: "Specialization", value: "Custom Business Logic" },
        { label: "Security", value: "Role-Based Access Control (RBAC)" },
        { label: "Data Integrity", value: "Relational Normalization & ACID" },
        { label: "Implementation", value: "Customized to Client Workflows" }
      ],
      architectureNotes: [
        "Demonstrated capabilities in engineering reliable business software for enterprises and SMEs.",
        "Clean separation of presentation, business rules, and database persistence layers.",
        "Modular architecture allowing features to be added incrementally without downtime."
      ],
      liveDemoUrl: "",
      githubUrl: ""
    }
  ] as Project[],

  services: [
    {
      id: 1,
      title: "Business Websites",
      description: "Professional, fast, and responsive websites designed to establish a credible online presence and convert visitors into clients.",
      features: ["Custom visual design", "Mobile-responsive layouts", "SEO-optimized structure", "Fast loading speeds"]
    },
    {
      id: 2,
      title: "E-Commerce Development",
      description: "Online stores equipped with intuitive product catalogs, shopping carts, streamlined checkout flows, and admin management.",
      features: ["Product catalog & search", "Cart & order processing", "Payment gateway integration", "Admin inventory management"]
    },
    {
      id: 3,
      title: "Custom Web Applications",
      description: "Tailored web applications designed to solve specific operational bottlenecks and power unique business logic.",
      features: ["Custom business logic", "Scalable web architecture", "Responsive user interface", "Interactive workflows"]
    },
    {
      id: 4,
      title: "Admin Dashboards & Management Systems",
      description: "Functional internal dashboards for managing products, tracking orders, monitoring user activity, and organizing data.",
      features: ["User & role management", "Data analytics & summaries", "Order & status tracking", "Content management controls"]
    },
    {
      id: 5,
      title: "Database-Driven Systems",
      description: "Web applications backed by normalized, secure relational databases that protect data integrity and enable instant queries.",
      features: ["Normalized MySQL schemas", "Optimized search queries", "Secure CRUD operations", "Data backup & recovery planning"]
    },
    {
      id: 6,
      title: "Website Redesign & Optimization",
      description: "Modernizing outdated websites to enhance appearance, improve mobile responsiveness, boost speed, and refine user experience.",
      features: ["Modern UI transformation", "Mobile-first refactoring", "Performance enhancements", "Code cleanup & optimization"]
    },
    {
      id: 7,
      title: "Web Development Training",
      description: "Beginner-friendly HTML, CSS, JavaScript, and backend development lessons through CodeNationz Enterprise to empower future developers.",
      features: ["Beginner-to-intermediate track", "Practical project building", "Mentorship & code review", "Industry fundamentals"],
      badge: "Education"
    }
  ] as ServiceItem[],

  teaching: {
    heading: "Building the Next Generation of Developers.",
    description:
      "Through CodeNationz Enterprise, I teach aspiring developers the fundamentals of web development, helping them understand how websites are structured, styled, and brought to life.",
    ctaText: "Interested in Learning Web Development?",
    modules: [
      {
        number: "01",
        title: "HTML Fundamentals",
        topics: ["Document structure", "Semantic elements", "Forms & input validation", "SEO & accessibility"]
      },
      {
        number: "02",
        title: "CSS Styling & Layouts",
        topics: ["Box model & selectors", "Flexbox & Grid mastery", "Responsive design", "Modern styling best practices"]
      },
      {
        number: "03",
        title: "JavaScript Fundamentals",
        topics: ["Variables & data structures", "DOM manipulation", "Event handling", "Asynchronous programming (Fetch)"]
      },
      {
        number: "04",
        title: "Frontend Development",
        topics: ["Interactive user interfaces", "Component-based mindset", "Form handling", "Cross-browser testing"]
      },
      {
        number: "05",
        title: "Backend Development Introduction",
        topics: ["PHP basics & server flow", "Relational database concepts", "MySQL queries", "Connecting frontend to backend"]
      },
      {
        number: "06",
        title: "Practical Project-Based Learning",
        topics: ["Building real portfolio projects", "Git & GitHub versioning", "Debugging techniques", "Deployment fundamentals"]
      }
    ]
  },

  process: [
    {
      step: "01",
      title: "Discovery",
      description: "Understand the client's business, goals, and requirements through detailed consultation.",
      deliverables: ["Project scope definition", "Target audience analysis", "Feature requirements list"]
    },
    {
      step: "02",
      title: "Planning",
      description: "Define the project structure, user flows, database architecture, and technical roadmap.",
      deliverables: ["Database ERD schema", "Sitemap & wireframe flow", "Tech stack selection"]
    },
    {
      step: "03",
      title: "Design",
      description: "Create a clean, modern, user-friendly interface aligned with the brand's identity.",
      deliverables: ["Modern UI mockups", "Responsive design prototypes", "Design system & typography"]
    },
    {
      step: "04",
      title: "Development",
      description: "Build the frontend interfaces, backend logic, and database schemas with clean, maintainable code.",
      deliverables: ["Responsive frontend code", "Backend logic & APIs", "Database implementation"]
    },
    {
      step: "05",
      title: "Testing",
      description: "Rigorous quality checks for functionality, responsiveness, input validation, and security.",
      deliverables: ["Cross-device testing", "Security & validation checks", "Performance optimization"]
    },
    {
      step: "06",
      title: "Delivery",
      description: "Prepare the completed website or application for deployment and provide operational walkthroughs.",
      deliverables: ["Production deployment", "Source code delivery", "Usage guidance & support"]
    }
  ] as ProcessStep[]
};
