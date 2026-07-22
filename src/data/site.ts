export const SITE = {
  name: "Junaid",
  brand: "Sirat Stack",
  title: "Senior React & Laravel Developer",
  role: "Full-Stack Security Engineer",
  email: "jjjj786j@gmail.com",
  github: "https://github.com/jjjj786j-coder",
  linkedin: "https://www.linkedin.com/in/m-junaid-m-junaid-643911301?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  location: "Lahore, Pakistan",
  bio: "Senior Full-Stack Developer and security-focused engineer with 5+ years of experience building secure, high-performance web experiences. Expert in mitigating OWASP Top 10 vulnerabilities in React and Laravel environments.",
};

export const STATS = [
  { value: "15+", label: "Completed Projects" },
  { value: "99.9%", label: "System Uptime" },
  { value: "0", label: "Security Breaches" },
  { value: "5+", label: "Years Experience" },
];

export const PROJECTS = [
  {
    id: "sirat-hrm",
    title: "SiratHRM: Secure Enterprise Portal",
    subtitle: "Enterprise HR Portal with Row-Level Security",
    description: "A secure employee management portal designed to prevent data leaks. Features multi-tenant isolation, role-based access control (RBAC), and bulletproof SQL injection shields using Laravel Eloquent.",
    tech: ["Laravel", "React", "PostgreSQL", "Tailwind CSS", "TypeScript"],
    category: "Laravel",
    features: [
      "Row-Level Database Security (RLS) in PostgreSQL, isolating tenant data.",
      "Strict sanitization using HTMLPurifier to eliminate XSS vectors in employee bios.",
      "100% prepared statements for all dynamic lookups, rendering sqlmap scans ineffective.",
      "Two-factor authentication (2FA) via TOTP."
    ],
    challenges: "Enforcing strict row-level security across 50+ database tables while maintaining fast query latency under 100ms. Solved by implementing optimized PostgreSQL query indexes and Laravel global query scopes.",
    securityHighlight: "Mitigated SQL Injection by enforcing typed query bindings and disabling raw query execution in Laravel Eloquent models.",
    demoLink: "#",
    githubLink: "#",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "eguard-fintech",
    title: "E-Guard: Fintech Payment Gateway",
    subtitle: "PCI-Compliant Microservice",
    description: "A high-performance payment gateway with real-time fraud detection, end-to-end payload encryption, and HMAC-signed webhooks to secure online transactions.",
    tech: ["Laravel", "Redis", "MySQL", "Stripe API", "Docker"],
    category: "Full-Stack",
    features: [
      "AES-256-GCM encryption for all sensitive user credentials at rest.",
      "Idempotency keys on all transaction endpoints to prevent double-charging.",
      "HMAC signature validation on all incoming Stripe webhooks to block replay attacks.",
      "Tokenized card details via Stripe, keeping database outside of PCI-DSS scope."
    ],
    challenges: "Preventing race conditions during checkout under high traffic loads. Resolved by introducing Redis-backed atomic locks to serialize checkout requests per user.",
    securityHighlight: "Formulated strict CORS headers and CORS pre-flight validation preventing cross-origin card interception.",
    demoLink: "#",
    githubLink: "#",
    image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "cryptashare",
    title: "CryptaShare: Encrypted File Vault",
    subtitle: "Zero-Knowledge Cloud Storage",
    description: "A web-based secure vault utilizing client-side cryptography to encrypt files before they reach the server. Zero-knowledge architecture ensures that even server administrators cannot view file contents.",
    tech: ["React", "TypeScript", "Node.js", "Express", "Web Crypto API"],
    category: "React",
    features: [
      "Client-side encryption using PBKDF2 for password hashing and AES-GCM (256-bit) for file encryption.",
      "Shamir's Secret Sharing option to split keys among trusted contacts.",
      "Backend file upload streaming directly to AWS S3 with signed secure URLs.",
      "Express backend fortified with helmet, secure cookies, and double-submit CSRF protection."
    ],
    challenges: "Encrypting multi-gigabyte files inside the browser without freezing the UI. Solved using HTML5 Web Workers to offload cryptographic computations from the main thread.",
    securityHighlight: "Implemented rate-limiting (max 10 uploads/hr per IP) and file type verification at the byte level to prevent malware injection.",
    demoLink: "#",
    githubLink: "#",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "api-shield",
    title: "API-Shield: WAF & Attack Mitigator",
    subtitle: "Middleware for Laravel & Node.js",
    description: "A custom security middleware packet designed to drop sqlmap payloads, inspect request parameters for XSS vectors, and enforce rate limits dynamically based on client behavior.",
    tech: ["PHP", "TypeScript", "Nginx", "SQLite", "Regex Security Rules"],
    category: "Security",
    features: [
      "Dynamic SQL injection signature recognition, auto-banning offending IP addresses in Redis for 24 hours.",
      "Regex-based search query inspection to drop payloads containing UNION SELECT, OR 1=1, etc.",
      "XSS protection headers injection (X-XSS-Protection, CSP, X-Frame-Options).",
      "Dynamic throttling: automatically drops limit from 100 reqs/min to 5 reqs/min under suspicious load."
    ],
    challenges: "Parsing and matching Regex signatures on large JSON payloads without causing overhead latency. Optimized by applying pre-compiled rules in C-level PHP extensions and early Nginx matching.",
    securityHighlight: "Secures forms and query strings against SQLMap, SQLNinja, and Havij by terminating execution immediately upon pattern match.",
    demoLink: "#",
    githubLink: "#",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80"
  }
];

export const TIMELINE = [
  {
    year: "2024 - Present",
    role: "Lead Full-Stack Security Engineer",
    company: "Sirat Solutions",
    description: "Lead developer on cybersecurity SaaS products. Enforced strict security compliance across enterprise products. Designed custom Laravel/React templates with built-in OWASP mitigation layers. Mentored 8 junior developers."
  },
  {
    year: "2022 - 2024",
    role: "Senior Full-Stack Developer",
    company: "Apex Tech Labs",
    description: "Built high-traffic web applications with Laravel APIs and React/TypeScript frontends. Managed database administration and secured vulnerable legacy endpoints from SQL Injection (SQLMap) and cross-site scripting."
  },
  {
    year: "2021 - 2022",
    role: "Full-Stack Web Developer",
    company: "Pixel Craft Agency",
    description: "Designed responsive portfolio, e-commerce, and dashboard websites. Integrated multi-layered authentication systems. Focused on UI animations, responsive styling, and API integration."
  }
];
