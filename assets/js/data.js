/* =====================================================================
   STAIR Lab - site content
   ---------------------------------------------------------------------
   This is the ONLY file you need to edit to keep the site up to date.
   - Add a paper:   copy an entry in `publications` and edit it.
   - Add news:      add an entry at the TOP of `news`.
   - Add a person:  add an entry to `people` (photo optional).
   Names listed in `people` are highlighted automatically in author lists.
   ===================================================================== */

window.STAIR = {

  lab: {
    name: "STAIR Lab",
    tagline: "Software Engineering for Trustworthy AI Research",
    university: "Texas State University",
    department: "Department of Computer Science",
    universityUrl: "https://www.txst.edu/",
    departmentUrl: "https://cs.txst.edu/",
    email: "shibbir@txstate.edu",
    address: ["CMAL 311F, Department of Computer Science", "Texas State University", "601 University Drive, San Marcos, TX 78666"]
  },

  /* ---------------- Research thrusts ---------------- */
  thrusts: [
    {
      id: "agents",
      icon: "bug",
      title: "Reliable LLM Agents & Data Science Code",
      short: "How LLM agents and data science programs fail, and how LLMs can label and reproduce real-world bugs at scale.",
      long: "LLM agents and data science pipelines are now everyday software, and they fail in ways traditional tools were not built to catch. We study real bugs in LLM agents and data science code drawn from developer discussions, evaluate how well LLMs can label such bugs automatically, and turn discussions of buggy code into executable buggy and correct programs that others can reproduce."
    },
    {
      id: "llm4se",
      icon: "spec",
      title: "LLMs for Specification, Testing & Analysis",
      short: "Using LLMs to generate specifications, tests, and code, and to analyze programs, with guarantees developers can check.",
      long: "We study how large language models can take on rigorous software engineering tasks: generating formal specifications for Python programs, guiding code generation with requirements and tests, regenerating legacy requirements documents, slicing concurrent programs to detect deadlocks, and making mutation testing of deep neural networks faster without losing precision."
    },
    {
      id: "trust",
      icon: "shield",
      title: "Trustworthy AI in High-Stakes Domains",
      short: "Safety specifications, hallucination analysis, and robustness evaluation for AI in healthcare and beyond.",
      long: "When AI supports clinical or other high-stakes decisions, \"usually right\" is not good enough. We design safety specifications for clinical AI, measure how often open-source and multimodal LLMs hallucinate on medical text and images, test their robustness to adversarial misinformation, and compare them with specialized vision models."
    }
  ],

  /* ---------------- Open-source tools ---------------- */
  tools: [
    { name: "DeepInfer", desc: "Infers data preconditions from trained deep neural networks and flags predictions that should not be trusted in deployment.", venue: "ICSE 2024", url: "https://github.com/shibbirtanvin/DeepInfer" },
    { name: "DL Contract", desc: "Design by contract for deep learning libraries: specify and check properties of model architecture, data, and training.", venue: "ESEC/FSE 2023", url: "https://github.com/shibbirtanvin/DLContract" },
    { name: "PASS", desc: "Semantics- and anomaly-preserving sampling that shrinks large time series for visualization.", venue: "ACM/IMS TDS 2022", url: "https://github.com/shibbirtanvin/pass" }
  ],

  /* ---------------- People ----------------
     group: "pi" | "phd" | "ms" | "ug" | "alumni"
     photo: path under assets/img/people/ (leave "" to show initials)  */
  people: [
    {
      name: "Shibbir Ahmed",
      aliases: [],
      group: "pi",
      role: "Assistant Professor & Lab Director",
      photo: "assets/img/people/shibbir-ahmed.png",
      bio: "Dr. Shibbir Ahmed is an Assistant Professor in the Department of Computer Science at Texas State University, where he joined in August 2024 and directs STAIR Lab. He received his Ph.D. in Computer Science from Iowa State University in 2024, advised by Dr. Hridesh Rajan. His research spans software engineering, artificial intelligence, and data science, with a focus on making AI-based software trustworthy, safe, and explainable. His Ph.D. work introduced design by contract for deep learning APIs (ESEC/FSE 2023) and data precondition inference for trustworthy deep learning predictions (ICSE 2024). His work has appeared at ICSE, ESEC/FSE, ISSTA, ISSRE, ESEM, EMSE, and TDS.",
      teaching: ["CS 5393 Software Quality", "CS 4398/5394 Advanced Software Engineering"],
      links: {
        website: "https://shibbirtanvin.github.io/",
        scholar: "https://scholar.google.com/citations?hl=en&user=0WiJN4cAAAAJ&view_op=list_works&sortby=pubdate",
        github: "https://github.com/shibbirtanvin",
        linkedin: "https://www.linkedin.com/in/shibbirtanvin/",
        email: "shibbir@txstate.edu",
        cv: "https://shibbirtanvin.github.io/resources/Resume.pdf"
      }
    },
    {
      name: "Ragib Shahariar Ayon",
      aliases: ["Ragib Shahriar Ayon"],
      group: "phd",
      role: "Ph.D. Student",
      since: "2025",
      photo: "",
      interests: "AI for software engineering",
      links: {
        website: "https://www.ragibayon.com/",
        github: "https://github.com/ragibayon",
        linkedin: "https://bd.linkedin.com/in/ragibayon"
      }
    },
    {
      name: "Khairul Azman",
      aliases: ["Md Khairul Azman"],
      group: "phd",
      role: "Ph.D. Student",
      since: "2025",
      photo: "",
      interests: "Software engineering and LLMs; reliability and trustworthiness of AI-generated outputs",
      links: {
        website: "https://azman-i.github.io/",
        scholar: "https://scholar.google.com/citations?user=8SPzljkAAAAJ",
        github: "https://github.com/azman-i",
        linkedin: "https://www.linkedin.com/in/khairul-azman-376bb8181",
        email: "duz19@txstate.edu"
      }
    },
    {
      name: "Aderinko Hussein Adekola",
      aliases: ["Hussein A Aderinko", "Hussein Aderinko"],
      group: "ms",
      role: "M.S. Student",
      since: "2025",
      photo: "",
      links: {}
    },
    {
      name: "Rayed Fahmi",
      aliases: [],
      group: "ug",
      role: "Undergraduate Researcher",
      since: "2025",
      photo: "",
      links: {}
    },
    {
      name: "Alok Kumar Thakur",
      aliases: [],
      group: "ug",
      role: "Undergraduate Researcher",
      since: "2026",
      photo: "",
      links: {}
    },
    {
      name: "Wasay Mohammed Abdul",
      aliases: [],
      group: "alumni",
      role: "M.S. with Thesis, 2025",
      photo: "",
      links: {
        website: "https://www.google.com/search?kgmid=%2Fg%2F11q1jv2d2w&q=wasay+mohammad+abdul+wasay+mohammed+abdul"
      }
    }
  ],

  /* ---------------- Publications (since joining Texas State) ----------------
     type: "conference" | "journal" | "workshop"
     thrust: id from `thrusts` above
     links: any of pdf, arxiv, code, doi, slides  */
  publications: [
    {
      year: 2026, type: "conference", thrust: "trust",
      venue: "BIBM 2026",
      title: "Knowing When to Ask: Multi-Model Disagreement as a Triage Signal for Biomedical Concept-Mapping Quality",
      authors: ["Hussein Aderinko", "Abodunrin Ojetola", "Shibbir Ahmed"],
      venueFull: "IEEE International Conference on Bioinformatics and Biomedicine (BIBM), 2026. Accepted.",
      links: {}
    },
    {
      year: 2026, type: "conference", thrust: "agents",
      venue: "AAAI FSS 2026",
      title: "Uncovering the Security Debt of Machine Unlearning in Agentic Deployment",
      authors: ["Md Khairul Azman", "Shibbir Ahmed"],
      venueFull: "3rd Symposium on AI Trustworthiness and Risk Assessment for Challenged Contexts (ATRACC), AAAI Fall Symposium Series, Proceedings Vol. 10 No. 1, pp. 237–242. Arlington, VA, USA, November 2026.",
      links: {}
    },
    {
      year: 2026, type: "conference", thrust: "llm4se",
      venue: "AAAI FSS 2026",
      title: "Executable Specifications as First-Class Independent Verification and Validation Artifacts for Quantum Information and Machine Learning",
      authors: ["Ragib Shahariar Ayon", "Shibbir Ahmed"],
      venueFull: "2nd Symposium on Quantum Information & Machine Learning, AAAI Fall Symposium Series, Proceedings Vol. 10 No. 1, pp. 704–708. Arlington, VA, USA, November 2026.",
      links: { arxiv: "https://arxiv.org/abs/2611.10023" }
    },
    {
      year: 2026, type: "journal", thrust: "agents",
      venue: "EMSE 2026",
      title: "Evaluating Large Language Models for Automated Bug Labeling from Stack Overflow Posts",
      authors: ["Niful Islam", "Mohammad Wardat", "Shibbir Ahmed"],
      venueFull: "Empirical Software Engineering (EMSE), Springer. Accepted.",
      links: {}
    },
    {
      year: 2026, type: "conference", thrust: "llm4se",
      venue: "ISSTA 2026",
      title: "Provably Lossless Acceleration of DNN Mutation Testing via Memoization",
      authors: ["Ali Ghanbari", "Ben Greenman", "Sasan Tavakkol", "Shibbir Ahmed"],
      venueFull: "35th ACM SIGSOFT International Symposium on Software Testing and Analysis (ISSTA), Proc. ACM Softw. Eng. (PACMSE), Vol. 3, No. ISSTA, Article ISSTA161. Oakland, CA, USA, October 2026.",
      links: {}
    },
    {
      year: 2026, type: "conference", thrust: "agents",
      venue: "ISSRE 2026",
      award: "Distinguished Paper Award",
      title: "When Agents Fail: A Comprehensive Study of Bugs in LLM Agents with Automated Labeling",
      authors: ["Niful Islam", "Ragib Shahariar Ayon", "Deepak George Thomas", "Shibbir Ahmed", "Mohammad Wardat"],
      venueFull: "37th IEEE International Symposium on Software Reliability Engineering (ISSRE), Research Track. Limassol, Cyprus, October 2026.",
      links: {}
    },
    {
      year: 2026, type: "conference", thrust: "agents",
      venue: "ISSRE 2026",
      title: "From Discussion to Execution: Replicating Buggy and Correct Data Science Code",
      authors: ["Ragib Shahariar Ayon", "Mohammad Wardat", "Shibbir Ahmed"],
      venueFull: "37th IEEE International Symposium on Software Reliability Engineering (ISSRE), Research Track. Limassol, Cyprus, October 2026.",
      links: {}
    },
    {
      year: 2026, type: "conference", thrust: "llm4se",
      venue: "ESEM 2026",
      title: "ReqGenX: An Empirical Study of Atomic Decomposition, Artifact Regeneration, and Reconstruction for Legacy SRS Documents",
      authors: ["Ragib Shahariar Ayon", "Rayed Fahmi", "Sumon Biswas", "Shibbir Ahmed"],
      venueFull: "20th ACM/IEEE International Symposium on Empirical Software Engineering and Measurement (ESEM). Munich, Germany, October 2026.",
      links: {}
    },
    {
      year: 2026, type: "conference", thrust: "llm4se",
      venue: "FSE 2026 Comp.",
      title: "SpecPylot: Python Specification Generation using Large Language Models",
      authors: ["Ragib Shahariar Ayon", "Shibbir Ahmed"],
      venueFull: "ACM International Conference on the Foundations of Software Engineering (FSE) Companion. Montreal, Canada, July 2026.",
      links: {}
    },
    {
      year: 2026, type: "conference", thrust: "llm4se",
      venue: "FSE 2026 Comp.",
      title: "Requirement-Guided Test-Driven Development for Modular Code Generation with Large Language Model",
      authors: ["Wasay Mohammed Abdul", "Ragib Shahariar Ayon", "Shibbir Ahmed", "Rodion Podorozhny"],
      venueFull: "ACM International Conference on the Foundations of Software Engineering (FSE) Companion. Montreal, Canada, July 2026.",
      links: {}
    },
    {
      year: 2026, type: "conference", thrust: "llm4se",
      venue: "FORGE 2026",
      title: "AutoReSpec: A Framework for Generating Specification using Large Language Models",
      authors: ["Ragib Shahariar Ayon", "Shibbir Ahmed"],
      venueFull: "3rd ACM International Conference on AI Foundation Models and Software Engineering (FORGE), co-located with ICSE 2026. Rio de Janeiro, Brazil, April 2026.",
      links: {}
    },
    {
      year: 2026, type: "conference", thrust: "llm4se",
      venue: "ICPC 2026",
      title: "Precise LLM-Based Semantic Slicing for Deadlock Detection in Concurrent Java Programs",
      authors: ["Taythir G Martin", "Rodion Podorozhny", "Shibbir Ahmed"],
      venueFull: "34th International Conference on Program Comprehension (ICPC), Early Research Achievements, co-located with ICSE 2026. Rio de Janeiro, Brazil, April 2026.",
      links: {}
    },
    {
      year: 2026, type: "workshop", thrust: "trust",
      venue: "WACV-W 2026",
      title: "On the Evaluation of Multimodal Large Language Models for Agricultural Image Classification across Diverse Tasks",
      authors: ["Anindya Bijoy Das", "Shibbir Ahmed", "Shahnewaz Karim Sakib"],
      venueFull: "IEEE/CVF Winter Conference on Applications of Computer Vision (WACV) Workshops, 2026.",
      links: {}
    },
    {
      year: 2025, type: "conference", thrust: "trust",
      venue: "AAAI Symp. 2025",
      title: "Designing Safety Specifications for Clinical AI: A Case Study",
      authors: ["Shibbir Ahmed"],
      venueFull: "AAAI Symposium Series, vol. 7, no. 1, pp. 294–302, November 2025.",
      links: {}
    },
    {
      year: 2025, type: "workshop", thrust: "trust",
      venue: "ICCV-W 2025",
      title: "Trustworthy Medical Imaging with Large Language Models: A Study of Hallucinations Across Modalities",
      authors: ["Anindya Bijoy Das", "Shahnewaz Karim Sakib", "Shibbir Ahmed"],
      venueFull: "IEEE/CVF International Conference on Computer Vision (ICCV) Workshops, pp. 1265–1272, October 2025.",
      links: {}
    },
    {
      year: 2025, type: "conference", thrust: "trust",
      venue: "ICIP 2025",
      title: "Can Large Language Models Challenge CNNs in Medical Image Analysis?",
      authors: ["Shibbir Ahmed", "Shahnewaz Karim Sakib", "Anindya Bijoy Das"],
      venueFull: "IEEE International Conference on Image Processing (ICIP), pp. 2874–2879. Anchorage, AK, USA, 2025.",
      links: {}
    },
    {
      year: 2025, type: "conference", thrust: "trust",
      venue: "BHI 2025",
      title: "Hallucinations and Key Information Extraction in Medical Texts: A Comprehensive Assessment of Open-Source Large Language Models",
      authors: ["Anindya Bijoy Das", "Shibbir Ahmed", "Shahnewaz Karim Sakib"],
      venueFull: "IEEE EMBS International Conference on Biomedical and Health Informatics (BHI), 2025.",
      links: {}
    },
    {
      year: 2025, type: "workshop", thrust: "trust",
      venue: "TrustNLP 2025",
      title: "Battling Misinformation: An Empirical Study on Adversarial Factuality in Open-Source Large Language Models",
      authors: ["Shahnewaz Karim Sakib", "Anindya Bijoy Das", "Shibbir Ahmed"],
      venueFull: "5th Workshop on Trustworthy NLP (TrustNLP), co-located with NAACL 2025, pp. 432–443. Albuquerque, NM, May 2025.",
      links: { arxiv: "https://arxiv.org/abs/2503.10690" }
    }
  ],

  /* ---------------- News (newest first) ----------------
     tag: "award" | "paper" | "talk" | "people" | "service"  */
  news: [
    { date: "Nov 2026", tag: "paper", text: "Hussein Aderinko&rsquo;s paper <i>Knowing When to Ask: Multi-Model Disagreement as a Triage Signal for Biomedical Concept-Mapping Quality</i> was accepted at <b>IEEE BIBM 2026</b>. Congratulations, Hussein!" },
    { date: "Nov 2026", tag: "paper", text: "Two papers at the <b>AAAI Fall Symposium Series 2026</b> in Arlington, VA: Khairul Azman presented <i>Uncovering the Security Debt of Machine Unlearning in Agentic Deployment</i> at ATRACC, and Ragib Shahariar Ayon&rsquo;s paper on executable specifications for verification and validation in quantum information and machine learning appeared at the Quantum Information &amp; Machine Learning symposium." },
    { date: "2026", tag: "paper", text: "Our paper on evaluating LLMs for automated bug labeling from Stack Overflow posts was accepted at <b>Empirical Software Engineering (EMSE)</b>." },
    { date: "Oct 2026", tag: "award", text: "<i>When Agents Fail: A Comprehensive Study of Bugs in LLM Agents with Automated Labeling</i> received a <b>Distinguished Paper Award at ISSRE 2026</b>!" },
    { date: "Oct 2026", tag: "paper", text: "Two papers at <b>ISSRE 2026</b> in Limassol, Cyprus, on bugs in LLM agents and on replicating buggy and correct data science code." },
    { date: "Oct 2026", tag: "paper", text: "<b>ReqGenX</b>, our study of regenerating legacy requirements documents, appeared at <b>ESEM 2026</b> in Munich." },
    { date: "Oct 2026", tag: "paper", text: "Our paper on provably lossless acceleration of DNN mutation testing appeared at <b>ISSTA 2026</b> in Oakland, CA." },
    { date: "Jul 2026", tag: "service", text: "Dr. Ahmed co-organized <b>LLMTrust 2026</b>, the 1st International Workshop on Software Engineering for and with Trustworthy LLMs, at FSE 2026 in Montreal." },
    { date: "Jul 2026", tag: "paper", text: "Two papers in the <b>FSE 2026 Companion</b>: SpecPylot (Python specification generation with LLMs) and requirement-guided test-driven code generation." },
    { date: "Jun 2026", tag: "talk", text: "Dr. Ahmed gave a talk on using AI for literature reviews and a hands-on tutorial on teaching code generation with GitHub Copilot at ACCESS/NAIRR Pilot <i>AI Unlocked</i> in Denver, CO." },
    { date: "Apr 2026", tag: "paper", text: "<b>AutoReSpec</b> at FORGE 2026 and LLM-based semantic slicing for deadlock detection at <b>ICPC 2026</b> (ERA), both co-located with ICSE 2026 in Rio de Janeiro." },
    { date: "2026", tag: "people", text: "Alok Kumar Thakur joined the lab as an undergraduate researcher. Welcome!" },
    { date: "2026", tag: "paper", text: "Paper on evaluating multimodal LLMs for agricultural image classification at the <b>WACV 2026 Workshops</b>." },
    { date: "Nov 2025", tag: "paper", text: "<i>Designing Safety Specifications for Clinical AI: A Case Study</i> appeared in the <b>AAAI Symposium Series</b>." },
    { date: "Oct 2025", tag: "paper", text: "Our study of LLM hallucinations across medical imaging modalities appeared at the <b>ICCV 2025 Workshops</b>." },
    { date: "Sep 2025", tag: "talk", text: "Dr. Ahmed gave an invited talk, <i>Engineering Trust in AI: Design by Contract for Reliable Predictions</i>, at the Ken Kennedy Institute AI Seminar Series, Rice University." },
    { date: "2025", tag: "paper", text: "Papers at <b>ICIP 2025</b> (can LLMs challenge CNNs in medical image analysis?) and <b>IEEE BHI 2025</b> (hallucinations in medical texts)." },
    { date: "2025", tag: "people", text: "Ragib Shahariar Ayon and Khairul Azman joined the lab as Ph.D. students, along with Aderinko Hussein Adekola (M.S.) and Rayed Fahmi (undergraduate)." },
    { date: "2025", tag: "people", text: "Congratulations to Wasay Mohammed Abdul on completing his M.S. with thesis!" },
    { date: "2025", tag: "service", text: "Dr. Ahmed co-organized <b>IEEE DISTILL 2025</b>, the 1st IEEE Workshop on Distributed, Secure, and Trustworthy Intelligence with LLMs, at IEEE TPS 2025." },
    { date: "May 2025", tag: "paper", text: "Our study of adversarial factuality in open-source LLMs appeared at <b>TrustNLP 2025</b>, co-located with NAACL 2025." },
    { date: "Mar 2025", tag: "talk", text: "Dr. Ahmed gave an invited talk on a prompt-based framework for AI-assisted grading at the AI in Teaching &amp; Learning Symposium 2025, San Marcos, TX." },
    { date: "Aug 2024", tag: "people", text: "Dr. Shibbir Ahmed joined the Department of Computer Science at Texas State University as an Assistant Professor." }
  ]
};
