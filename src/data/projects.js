export const projects = [
  {
    slug: "causal-analysis-bias-mitigation-llms",
    title: "Causal Analysis & Bias Mitigation of LLMs",
    category: "AI / Machine Learning · Responsible AI",
    semantic: "intelligence",
    oneLiner:
      "A system to identify and reduce bias in large language models using causal inference instead of correlation-based metrics.",
    problem:
      "Large Language Models can exhibit hidden biases that correlation-based fairness metrics fail to detect, leading to superficial or ineffective mitigation strategies.",
    approach: [
      "Used causal inference to model how sensitive attributes influence LLM outputs",
      "Applied DoWhy to analyze true causal relationships rather than correlations",
      "Implemented targeted interventions to reduce unfair predictions",
      "Used SHAP explanations to validate which factors were driving biased behavior",
      "Ensured fairness improvements did not significantly degrade model performance"
    ],
    tech: [
      "HuggingFace Transformers",
      "DoWhy",
      "NumPy",
      "Pandas",
      "Matplotlib",
      "SHAP"
    ],
    outcome:
      "Achieved measurable bias reduction while maintaining model accuracy with minimal performance trade-off."
  },

  {
    slug: "eventizer",
    title: "Eventizer",
    category: "Full-Stack Web Platform",
    semantic: "execution",
    oneLiner:
      "A full-stack event management platform with real-time virtual event integration and automated notifications.",
    problem:
      "Managing events across multiple platforms is fragmented, inefficient, and lacks real-time coordination for participants and organizers.",
    approach: [
      "Designed a full-stack architecture using React for the frontend and Node.js with Express for the backend",
      "Optimized MongoDB schemas for scalable event storage and retrieval",
      "Integrated Zoom SDK to enable real-time virtual event hosting",
      "Implemented Discord Webhooks for instant notifications and updates"
    ],
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Zoom SDK",
      "Discord Webhooks"
    ],
    outcome:
      "Delivered a scalable event management system with real-time integrations, improving event coordination and participant engagement."
  },

  {
    slug: "ls-reborn-community-portal",
    title: "LS-Reborn Community Portal",
    category: "Automation & Systems Engineering",
    semantic: "architecture",
    oneLiner:
      "A full-stack automation platform that streamlines community onboarding, access control, and in-game workflows.",
    problem:
      "Manual community onboarding and role management created delays, security risks, and inconsistent access control.",
    approach: [
      "Architected a full-stack web portal using React, Node.js, and MySQL",
      "Implemented role-based access control (RBAC) using Discord OAuth2 and JSON Web Tokens (JWT)",
      "Engineered a real-time, multi-tier priority queue synchronized between frontend and backend",
      "Integrated a Python-based Discord bot to automate application-to-in-game workflows"
    ],
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "MySQL",
      "Discord API",
      "JWT",
      "Python"
    ],
    outcome:
      "Automated critical community workflows, significantly reducing manual intervention while improving security and user experience."
  },

  {
    slug: "codemon",
    title: "Codemon",
    category: "Educational Web Application",
    semantic: "execution",
    oneLiner:
      "A gamified learning platform for quiz creation, participation, and performance tracking.",
    problem:
      "Traditional learning tools lack engagement and provide limited insight into individual performance trends.",
    approach: [
      "Built a backend using Flask to handle quiz logic and result processing",
      "Used Jinja templates to dynamically render quizzes and personalized results",
      "Designed a responsive and accessible UI using HTML, CSS, JavaScript, and Bootstrap",
      "Implemented score tracking and result analysis for performance monitoring"
    ],
    tech: [
      "Flask",
      "Python",
      "HTML",
      "CSS",
      "JavaScript",
      "Jinja",
      "Bootstrap"
    ],
    outcome:
      "Created an engaging learning experience with clear performance insights, improving usability and student participation."
  }
];
