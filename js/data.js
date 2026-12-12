/* ==========================================================
   PORTFOLIO CONTENT
   Edit only this file to update your portfolio, then run: node scripts/prerender.js
   (Netlify also runs it on deploy) so search engines see the new text.
   - Add a project: copy one object inside `projects` and edit it.
   - Add a skill: add a string to an `items` list.
   - Leave a project `links` list empty ([]) if it has no public link.
   ========================================================== */
const PORTFOLIO = {
  name: "Mubeen Yousaf",
  role: "Frontend & Shopify Developer",
  location: "Lahore, Pakistan",
  photo: "assets/profile-400.jpg", // shown in the About panel and on the badge
  status: "Open to remote jobs and freelance work worldwide",
  repo: "https://github.com/mubeendhudi/my-portfolio", // "View source" link in the footer

  heroTitle: "I build Shopify storefronts and fast, responsive interfaces",
  heroIntro:
    "I'm a frontend developer working with HTML, CSS, JavaScript, React and Liquid. I'm open to remote jobs and freelance projects from the US, UK, Europe, the Gulf and anywhere else, and I'm learning full-stack development next.",

  about: [
    "I turn Figma designs into clean, production-ready code. At Fixelcloud I customized Shopify theme sections, fixed UI bugs and tuned pages for speed and cross-browser consistency.",
    "I like readable code, reusable sections and layouts that work on every screen size. Right now I'm extending my skills beyond the frontend: Node.js, databases, Shopify apps and cloud tools."
  ],

  skills: [
    { group: "Working with", items: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "Shopify themes", "Liquid", "Responsive layouts", "Figma to code", "Git and GitHub"] },
    { group: "Learning next", items: ["Node.js and Express", "PostgreSQL and MongoDB", "Shopify app development (Remix, GraphQL)", "AWS and Docker", "AI workflows and automation"] }
  ],

  /* Products: shown in the Product tab only (not in About). Each has its own case study page.
     links: first link is the main button. */
  products: [
    {
      title: "Store Audit Checker",
      badge: "Original idea, designed and built solo",
      year: "2026",
      tagline: "A free audit tool that tells Shopify store owners what is slowing their store down and how to fix it.",
      summary:
        "Enter a Shopify store URL and the tool tests the whole store, not just the homepage: products, collections, content pages, a blog post and the cart. In a few minutes it returns a score out of 100, section scores and a prioritised list of fixes.",
      features: [
        "Whole-store audit: reads the sitemap and samples about a dozen pages across every theme template",
        "Speed and Core Web Vitals from Google PageSpeed Insights (Lighthouse 13)",
        "Checks for render-blocking scripts and app bloat, images, SEO, mobile and accessibility",
        "Weighted scoring across six sections, with a clear pass, warn or fail for every check",
        "Safe server-side fetching: blocks private networks and DNS rebinding, with rate limits and caching",
        "Exports the report to a clean A4 PDF"
      ],
      stack: ["React 19", "Vite", "Node.js", "Express 5", "Cheerio", "PageSpeed Insights API", "Vercel"],
      links: [
        { label: "Try the live tool", url: "https://store-audit-checker.vercel.app/", external: true },
        { label: "Read the case study", url: "/store-audit-checker/" }
      ]
    },
    {
      title: "Quran Habit",
      badge: "Android app, designed and built solo",
      year: "2026",
      tagline: "A mobile app that turns Quran reading into a daily habit.",
      summary:
        "Tiny daily goals, a live progress ring, streaks that forgive a missed day with freezes, and a weekly leaderboard with friends. Offline-first with Hive, Supabase Auth and Postgres with Row Level Security, and an installable Android APK.",
      features: [
        "Daily goals from 5 verses, with a live progress ring and hasanat counter",
        "Streak freezes so one missed day does not reset your streak",
        "Distraction-free reader with audio recitation, translations and offline use",
        "Friends with invite codes and a weekly leaderboard"
      ],
      stack: ["Flutter", "Dart", "Riverpod", "Hive", "Supabase", "Android"],
      links: [
        { label: "Read the case study", url: "/quran-habit/" },
        { label: "Download the APK", url: "/quran-habit/#download" }
      ]
    }
  ],

  projects: [
    {
      title: "Custom Shopify store development",
      year: "2026",
      summary: "Custom theme sections and interactive components for e-commerce storefronts.",
      points: [
        "Wrote Liquid sections with schema settings so store owners can edit content in the theme editor.",
        "Built CSS keyframe animations, a sticky hero scroll feature and dynamic product sections."
      ],
      stack: ["Liquid", "CSS", "JavaScript"],
      links: [] // e.g. { label: "Live store", url: "https://..." }
    },
    {
      title: "AI Flower Health Advisor",
      year: "2025 – May 2026",
      summary: "Final year project. A web app that detects plant diseases from photos and suggests preventive measures.",
      points: [
        "Led the frontend and designed the workflows for image upload, detection results and advice screens.",
        "Ran manual testing and bug tracking to keep navigation smooth and layouts responsive."
      ],
      stack: ["Frontend", "UI workflows", "Testing"],
      links: [] // e.g. { label: "Source code", url: "https://github.com/..." }
    }
  ],

  /* Live project cards.
     preview: "live"                       -> shows the real site as a small preview (works for GitHub Pages)
     preview: "assets/previews/name.webp"  -> shows a screenshot (needed for Shopify, which blocks embedding; keep it a ~960px wide WebP)
     password: only for password-protected Shopify stores. Remove the line if none. */
  liveProjects: [
    {
      title: "Kiln & Crema",
      type: "Concept",
      summary: "Concept landing page for a fictional specialty coffee roaster, built as a design and front-end showcase (not a real business). Warm editorial style with an original SVG latte-art illustration, animated React Bits components, and an accessible Light / Medium / Dark roast selector with arrow-key, Home and End support. Responsive from 360px up and respects prefers-reduced-motion.",
      stack: ["React", "Vite", "CSS", "React Bits", "GSAP", "Motion"],
      url: "https://kiln-and-crema.mubeenyousaf577.workers.dev",
      source: "https://github.com/mubeendhudi/kiln-and-crema",
      preview: "assets/previews/kiln-and-crema-hd.webp"
    },
    {
      title: "OFFSTAGE",
      type: "Shopify",
      summary: "Custom Shopify OS 2.0 fashion theme built from scratch. \"Try the Look\" is a shoppable runway: six models rotate on a 3D ring and every piece they wear can be added to the bag from the sidebar. A Luma Optics eyewear capsule reuses the same section in a face-focused portrait mode.",
      stack: ["Shopify Liquid", "OS 2.0", "CSS", "JavaScript (Web Components)", "Ajax Cart API", "Python"],
      url: "https://offstage-fzix7vvc.myshopify.com/",
      password: "0000",
      preview: "assets/previews/offstage-hd.webp"
    },
    {
      title: "Agency Website",
      type: "Frontend",
      summary: "Responsive agency website built with HTML, CSS and JavaScript.",
      stack: ["HTML", "CSS", "JavaScript"],
      url: "https://agency-website.mubeenyousaf577.workers.dev/",
      preview: "assets/previews/agency-website-v2.webp"
    },
    {
      title: "She In Style",
      type: "Shopify",
      summary: "Shopify storefront with custom theme sections.",
      stack: ["Shopify", "Liquid", "CSS"],
      url: "https://store-872lahl8.myshopify.com/",
      password: "0000",
      preview: "assets/previews/she-in-style.webp"
    },
    {
      title: "Spine & Static",
      type: "Shopify",
      summary: "Custom Shopify OS 2.0 theme for a fictional VHS film label. The hero is an endless 3D tape shelf in CSS 3D with spring physics (drag, wheel, keyboard, decade filters); the active tape turns to show its cover and can be added to the cart without leaving the page. Every section is editable in the theme editor and passes Theme Check with 0 offenses.",
      stack: ["Shopify Liquid", "OS 2.0", "CSS 3D", "JavaScript", "SVG filters", "Shopify CLI"],
      url: "https://spine-and-static.myshopify.com/",
      password: "0000",
      preview: "assets/previews/spine-and-static-hd.webp"
    },
    {
      title: "Naho Trading",
      type: "Frontend",
      summary: "Responsive business website for a trading company.",
      stack: ["HTML", "CSS", "JavaScript"],
      url: "https://mubeendhudi.github.io/naho-trading/",
      preview: "assets/previews/naho-trading-hd.webp"
    }
  ],

  experience: [
    { title: "Frontend Developer Intern", place: "Fixelcloud", period: "2026", text: "Built responsive interfaces with HTML, CSS, JavaScript and Liquid, turned Figma designs into production code, and customized Shopify theme sections for speed and compatibility." },
    { title: "BS in Information Technology", place: "The Islamia University of Bahawalpur", period: "2022 – 2026", text: "" }
  ],

  contact: {
    email: "mubeenyousaf577@gmail.com",
    phone: "+92 303 6994048",
    linkedin: "https://www.linkedin.com/in/mubeen-yousaf/",
    github: "https://github.com/mubeendhudi",
    fiverr: "https://www.fiverr.com/mubeenusaf",
    cv: "assets/Mubeen Yousaf Dev.pdf", // put your CV PDF in the assets folder with this name
    formKey: "514031c6-f51a-479a-bde9-2ad550df5b59",
    // Optional: Google Ads conversion, e.g. "AW-123456789/AbCdEfGh". Leave "" until Ads is set up.
    adsConversion: ""
  }
};

if (typeof module !== "undefined") module.exports = PORTFOLIO;
