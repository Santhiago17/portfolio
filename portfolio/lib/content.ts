export type Lang = "pt" | "en";

export const profile = {
  name: "Santhiago Santos",
  email: "santhiagosantos7@gmail.com",
  github: "https://github.com/Santhiago17",
  linkedin: "https://www.linkedin.com/in/santhiago-goncalves-santos",
};

export const content = {
  pt: {
    nav: { about: "Sobre", projects: "Cases", journey: "Trajetória", contact: "Contato" },
    hero: {
      badge: "Senior Data Engineer · João Pessoa / São Paulo",
      hi: "Olá, eu sou",
      role: "Engenheiro de dados especialista em modernização de Lakehouse e migração de workloads legados (SAS/Hadoop) para a nuvem, com foco em governança, qualidade e performance.",
      cta1: "Ver cases",
      cta2: "Fale comigo",
    },
    about: {
      title: "Sobre mim",
      text: [
        "Desenvolvo pipelines ELT/ETL em Medallion Architecture em ambientes regulados, como mineração e setor bancário, com foco em governança, qualidade de dados e performance.",
        "Recentemente criei um processo de ingestão reutilizável que otimizou em 30% o desenvolvimento da equipe em um projeto de Data Lakehouse na Vale S.A. Também liderei tecnicamente um time de 7 engenheiros de dados.",
      ],
      skills: "Tecnologias",
      certs: "Certificações",
    },
    projects: {
      title: "Cases",
      sub: "Alguns dos projetos de dados em que atuei.",
      items: [
        {
          name: "Lakehouse · Vale S.A.",
          desc: "Líder técnico de 7 engenheiros. Pipelines ELT em Azure Databricks para migrar e governar dezenas de milhões de registros de múltiplas fontes, com motor de ingestão reutilizável que ganhou 30% de eficiência.",
          tags: ["Databricks", "Delta Lake", "Medallion", "PySpark"],
        },
        {
          name: "Migração SAS → AWS · Itaú",
          desc: "Migração de workloads analíticos de SAS para AWS em um dos maiores bancos da América Latina, com jobs PySpark e SQL no Glue e rotinas de DataOps no Data Mesh.",
          tags: ["AWS Glue", "PySpark", "SQL", "Data Mesh"],
        },
        {
          name: "ERP e automações · Gráfica JB",
          desc: "Integração do ERP GPrint com sistemas internos, bots para Telegram em Node.js, otimização de queries MySQL/SQL Server e CI com GitHub Actions.",
          tags: ["Node.js", "Laravel", "React", "MySQL"],
        },
      ],
    },
    journey: {
      title: "Trajetória",
      items: [
        { when: "Out 2026 — Atual", title: "Senior Data Engineer", place: "Solar Coca-Cola", desc: "João Pessoa, PB." },
        { when: "Ago 2025 — Out 2026", title: "Mid-Level Data Engineer", place: "Accenture", desc: "Projetos Vale S.A. (Databricks) e Itaú (migração SAS → AWS)." },
        { when: "Jun 2024 — Ago 2025", title: "AWS Cloud Data Engineer / Data Engineer Jr", place: "Compass UOL", desc: "Formação intensiva em Data & Analytics com pipelines em AWS, Spark, Docker e Linux." },
        { when: "Abr 2024 — Mai 2025", title: "Desenvolvedor Full-Stack", place: "Gráfica JB", desc: "Integrações de ERP, APIs com JWT, bots e otimização de bancos de dados." },
        { when: "Jun 2023 — Mar 2024", title: "Suporte técnico", place: "Virtus Sistemas", desc: "Servidores Linux/Windows, VPN, bancos de dados e helpdesk." },
        { when: "2023 — 2025", title: "Sistemas para Internet", place: "UNIESP Centro Universitário", desc: "Graduação tecnológica." },
      ],
    },
    contact: {
      title: "Vamos conversar?",
      text: "Tem um projeto de dados, uma vaga ou só quer trocar uma ideia? Me manda uma mensagem.",
      btn: "Enviar e-mail",
    },
    footer: "Feito com Next.js e Tailwind.",
  },
  en: {
    nav: { about: "About", projects: "Cases", journey: "Journey", contact: "Contact" },
    hero: {
      badge: "Senior Data Engineer · João Pessoa / São Paulo",
      hi: "Hi, I'm",
      role: "Data engineer specialized in Lakehouse modernization and migrating legacy workloads (SAS/Hadoop) to the cloud, focused on governance, quality and performance.",
      cta1: "View cases",
      cta2: "Get in touch",
    },
    about: {
      title: "About me",
      text: [
        "I build ELT/ETL pipelines in Medallion Architecture for regulated environments such as mining and banking, focused on governance, data quality and performance.",
        "Recently I built a reusable ingestion process that improved team development speed by 30% on a Data Lakehouse project at Vale S.A. I also technically led a team of 7 data engineers.",
      ],
      skills: "Tech stack",
      certs: "Certifications",
    },
    projects: {
      title: "Cases",
      sub: "Some of the data projects I've worked on.",
      items: [
        {
          name: "Lakehouse · Vale S.A.",
          desc: "Tech lead of 7 engineers. ELT pipelines on Azure Databricks to migrate and govern tens of millions of records from multiple sources, with a reusable ingestion engine that boosted team efficiency by 30%.",
          tags: ["Databricks", "Delta Lake", "Medallion", "PySpark"],
        },
        {
          name: "SAS → AWS migration · Itaú",
          desc: "Migration of analytical workloads from SAS to AWS at one of Latin America's largest banks, with PySpark and SQL jobs on Glue and DataOps routines across the Data Mesh.",
          tags: ["AWS Glue", "PySpark", "SQL", "Data Mesh"],
        },
        {
          name: "ERP & automation · Gráfica JB",
          desc: "Integrated the GPrint ERP with internal systems, built Telegram bots in Node.js, optimized MySQL/SQL Server queries and set up CI with GitHub Actions.",
          tags: ["Node.js", "Laravel", "React", "MySQL"],
        },
      ],
    },
    journey: {
      title: "Journey",
      items: [
        { when: "Oct 2026 — Present", title: "Senior Data Engineer", place: "Solar Coca-Cola", desc: "João Pessoa, Brazil." },
        { when: "Aug 2025 — Oct 2026", title: "Mid-Level Data Engineer", place: "Accenture", desc: "Vale S.A. (Databricks) and Itaú (SAS → AWS migration) projects." },
        { when: "Jun 2024 — Aug 2025", title: "AWS Cloud Data Engineer / Data Engineer Jr", place: "Compass UOL", desc: "Intensive Data & Analytics program with AWS pipelines, Spark, Docker and Linux." },
        { when: "Apr 2024 — May 2025", title: "Full-Stack Developer", place: "Gráfica JB", desc: "ERP integrations, JWT-secured APIs, bots and database optimization." },
        { when: "Jun 2023 — Mar 2024", title: "Technical Support", place: "Virtus Sistemas", desc: "Linux/Windows servers, VPN, databases and helpdesk." },
        { when: "2023 — 2025", title: "Internet Systems", place: "UNIESP University Center", desc: "Technology degree." },
      ],
    },
    contact: {
      title: "Let's talk?",
      text: "Got a data project, a role, or just want to chat? Send me a message.",
      btn: "Send email",
    },
    footer: "Built with Next.js and Tailwind.",
  },
};

export const skills = [
  "Databricks", "Delta Lake", "PySpark", "Python", "SQL", "Apache Airflow",
  "AWS Glue", "Redshift", "Athena", "Lambda", "S3", "Azure", "Docker", "Git",
];

export const certs = [
  "Databricks Certified Data Engineer Associate",
  "Databricks Certified Data Analyst Associate",
  "Databricks Lakehouse Fundamentals",
  "Microsoft Azure AI-900",
  "Microsoft Azure DP-900",
  "AWS Cloud Quest: Cloud Practitioner",
  "Knowledge Badge · Lakeflow Jobs",
  "Knowledge Badge · Lakeflow Connect",
];
