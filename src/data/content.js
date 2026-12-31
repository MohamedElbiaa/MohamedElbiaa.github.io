export const SITE_DATA = {
  metrics: [
    {
      id: "students",
      target: 4000,
      prefix: "+",
      suffix: "",
      en: "University Students Trained",
      ar: "طالب جامعي تم تدريبهم"
    },
    {
      id: "literacy",
      target: 1000,
      prefix: "+",
      suffix: "",
      en: "AI Literacy Initiative Enrollees",
      ar: "مسجل بمبادرة محو أمية الـ AI"
    },
    {
      id: "faculties",
      target: 9,
      prefix: "+",
      suffix: "",
      en: "Sohag University Faculties",
      ar: "كليات بجامعة سوهاج"
    },
    {
      id: "media",
      target: 20,
      prefix: "+",
      suffix: "",
      en: "National Media & Press Outlets",
      ar: "منصة وجريدة وقناة مصرية"
    },
    {
      id: "experience",
      target: 4,
      prefix: "",
      suffix: "+",
      en: "Years Applied AI & Training",
      ar: "سنوات خبرة في الـ AI والتدريب"
    }
  ],

  pillars: [
    {
      num: "01",
      title: {
        en: "Applied AI Systems Engineering",
        ar: "هندسة أنظمة الذكاء الاصطناعي التطبيقية"
      },
      desc: {
        en: "Designing deterministic, browser-native AI tools—from Arabic BM25 RAG pipelines and code security auditors to multi-stage workflow orchestrators.",
        ar: "تصميم وبناء أنظمة ذكاء اصطناعي حتمية وعملية؛ من محركات البحث الدلالي العربي RAG ومدققات أمان الكود إلى منسّقات خطوط الإنتاج متعددة المراحل."
      }
    },
    {
      num: "02",
      title: {
        en: "Graduation & Technical Mentorship",
        ar: "الإشراف على مشاريع التخرج والفرق التقنية"
      },
      desc: {
        en: "Guiding university teams across Computers & AI, Engineering, and Technology & Education to deliver defense-ready production projects.",
        ar: "توجيه فرق التخرج في كليات الحاسبات والذكاء الاصطناعي والهندسة والتكنولوجيا والتعليم لبناء مشاريع جاهزة للمناقشة وسوق العمل."
      }
    },
    {
      num: "03",
      title: {
        en: "Institutional AI Education",
        ar: "التدريب المؤسسي والأكاديمي"
      },
      desc: {
        en: "Delivering structured workshops with Bibliotheca Alexandrina Knowledge Embassies, Sohag University faculties, and Ministry of Youth & Sports entities, plus official keynotes at national innovation and employment forums.",
        ar: "تنفيذ برامج وورش عملية بالتعاون مع سفارات المعرفة بمكتبة الإسكندرية وكليات جامعة سوهاج وكيانات وزارة الشباب والرياضة، بجانب التحدث الرسمي في مؤتمرات الابتكار وملتقيات التوظيف الوطنية."
      }
    },
    {
      num: "04",
      title: {
        en: "Zero-Hype Engineering Rigor",
        ar: "منهجية هندسية بعيدة عن التهويل"
      },
      desc: {
        en: "Focusing on measurable accuracy, anti-hallucination guardrails, strict security hygiene, and clear documentation rather than fragile demos.",
        ar: "التركيز على الدقة القابلة للقياس، وبوابات منع الهلوسة، وأمان التطبيقات، والتوثيق الهندسي الرصين بدلاً من النماذج السطحية."
      }
    }
  ],

  institutions: [
    { en: "Sohag University (+9 Faculties)", ar: "جامعة سوهاج (+9 كليات)" },
    { en: "Bibliotheca Alexandrina — Knowledge Embassies", ar: "سفارات المعرفة — مكتبة الإسكندرية" },
    { en: "1st Sohag Innovation & Entrepreneurship Festival", ar: "مهرجان سوهاج الأول للابتكار وريادة الأعمال" },
    { en: "Employment Forum — Patronage of Minister Dr. Ashraf Sobhy", ar: "ملتقى التوظيف برعاية وزير الشباب د. أشرف صبحي" },
    { en: "Ministry of Youth & Sports Entities", ar: "كيانات ومؤسسات وزارة الشباب والرياضة" },
    { en: "Cambridge Certified", ar: "اعتماد كامبريدج الدولي" },
    { en: "American Board Certified", ar: "اعتماد البورد الأمريكي" }
  ],

  projects: [
    {
      index: "01",
      name: "VibeCode Audit",
      category: {
        en: "AI CODE SECURITY & QUALITY AUDITOR",
        ar: "مدقق أمان وجودة الأكواد المولّدة بالذكاء الاصطناعي"
      },
      liveUrl: "https://mohamedelbiaa.github.io/vibecode-audit/",
      repoUrl: "https://github.com/MohamedElbiaa/vibecode-audit",
      problem: {
        en: "AI-assisted web apps ('vibe-coded' prototypes) frequently ship with exposed API keys, unsafe innerHTML XSS sinks, broken RTL layouts, and missing accessibility attributes that go unnoticed before deployment.",
        ar: "التطبيقات المطوّرة سريعاً بمساعدة الذكاء الاصطناعي غالباً ما تحتوي على مفاتيح API مكشوفة، وثغرات حقن XSS عبر innerHTML، وأخطاء في اتجاه اللغة العربية RTL، وضعف في إتاحة الوصول قبل النشر."
      },
      solution: {
        en: "A browser-native static analysis workbench that inspects HTML/JS/CSS in milliseconds across 4 severity tiers, calculates a deterministic 0–100 security & engineering grade, and exports actionable JSON and printable audit reports.",
        ar: "بيئة فحص ثابتة تعمل محلياً داخل المتصفح لتحليل ملفات HTML/JS/CSS خلال أجزاء من الثانية عبر 4 مستويات خطورة، وحساب تقييم هندسي وأمني حتمي من 100، مع تصدير تقارير JSON وتقارير جاهزة للطباعة."
      },
      highlights: {
        en: [
          "19+ deterministic security, RTL, and accessibility inspection rules running locally in under 10 ms.",
          "Detects hardcoded secrets, eval/innerHTML XSS sinks, missing meta/ARIA, and CSS logical-property gaps.",
          "Split-pane Dark Security IDE interface with instant JSON & Print/PDF report export."
        ],
        ar: [
          "أكثر من 19 قاعدة فحص حتمية للأمان ودعم العربية RTL وإتاحة الوصول بزمن تنفيذ أقل من 10 مللي ثانية.",
          "رصد المفاتيح المكشوفة وثغرات eval/innerHTML ونواقص الخصائص المنطقية في CSS.",
          "واجهة IDE أمنية داكنة مقسمة مع تصدير فوري لتقارير JSON وطباعة PDF."
        ]
      },
      stack: ["Vanilla ES6", "Static AST/Regex Engine", "XSS & Secret Detection", "JSON/PDF Export", "AR/EN"]
    },
    {
      index: "02",
      name: "SpecGuard AI",
      category: {
        en: "MULTI-FACULTY GRADUATION PROJECT AUDITOR",
        ar: "مدقق ومقيّم مشاريع التخرج لجميع الكليات والمعاهد"
      },
      liveUrl: "https://mohamedelbiaa.github.io/specguard-ai/",
      repoUrl: "https://github.com/MohamedElbiaa/specguard-ai",
      problem: {
        en: "Graduation teams across Computers & AI, Engineering, Technology & Education, and Higher Institutes often enter defense day with unverified requirement gaps, missing safety/BOM documentation, and weak jury preparation.",
        ar: "تصل كثير من فرق التخرج في كليات الحاسبات والهندسة والتكنولوجيا والتعليم والمعاهد العليا إلى يوم المناقشة بمتطلبات غير مكتملة أو ثغرات في جداول الخامات والسلامة دون استعداد كافٍ لأسئلة لجنة التحكيم."
      },
      solution: {
        en: "A multi-faculty project readiness engine supporting 4 academic tracks with Arabic morphological stemming, automated Requirement Coverage Matrix, gap severity detection, and tailored defense-jury interrogation questions.",
        ar: "محرك تقييم جاهزية يدعم 4 مسارات أكاديمية مختلفة مع معالجة جذور الكلمات العربية، ومصفوفة تغطية المتطلبات الآلية، ورصد الفجوات الهندسية، وتوليد أسئلة مخصصة للجنة المناقشة."
      },
      highlights: {
        en: [
          "Supports 4 distinct academic tracks: Technology & Education, Engineering, Computers & AI, and Business/Higher Institutes.",
          "Custom Arabic light prefix stemmer matching project specifications against code, CAD, and thesis deliverables.",
          "Generates Readiness Score (0–100), Coverage Matrix, Track-Specific Gaps, and Jury Defense Questions."
        ],
        ar: [
          "يدعم 4 مسارات أكاديمية: التكنولوجيا والتعليم، الهندسة، الحاسبات والذكاء الاصطناعي، والمعاهد العليا.",
          "محلل صرفي عربي خفيف لمطابقة توصيف المشروع مع ملفات الكود أو الرسومات الهندسية والرسالة.",
          "يُصدر درجة الجاهزية من 100 ومصفوفة التغطية والفجوات وأسئلة لجنة المناقشة."
        ]
      },
      stack: ["Multi-Track NLP", "Arabic Stemmer", "Coverage Matrix", "Blueprint UI", "AR/EN"]
    },
    {
      index: "03",
      name: "Arabic RAG Exam Engine",
      category: {
        en: "ZERO-HALLUCINATION ARABIC RAG & EXAM GENERATOR",
        ar: "محرك استرجاع أكاديمي عربي RAG ومولّد اختبارات موثّق"
      },
      liveUrl: "https://mohamedelbiaa.github.io/arabic-rag-exam-engin/",
      repoUrl: "https://github.com/MohamedElbiaa/arabic-rag-exam-engin",
      problem: {
        en: "Generic AI chatbots frequently hallucinate facts when answering Arabic university lectures or generating exam questions, offering zero verifiable citation to the actual source paragraph.",
        ar: "تميل نماذج المحادثة العامة إلى الهلوسة عند الإجابة عن المحاضرات العربية أو إعداد أسئلة الامتحانات دون ربط الإجابة بالفقرة المصدرية الحقيقية."
      },
      solution: {
        en: "A browser-native Okapi BM25 Arabic retrieval engine equipped with a strict Anti-Hallucination Refusal Gate that rejects out-of-scope queries, highlights exact cited lecture chunks live, and generates grounded MCQ exams.",
        ar: "محرك استرجاع عربي بخوارزمية Okapi BM25 يعمل محلياً مع بوابة صارمة لمنع الهلوسة ترفض الأسئلة خارج المصدر، وتظلّل الفقرة المرجعية لحظياً، وتولّد أسئلة اختيار من متعدد موثّقة."
      },
      highlights: {
        en: [
          "Real Okapi BM25 ranking (k1=1.5, b=0.75) with Arabic normalization and prefix stemming.",
          "Strict Anti-Hallucination Refusal Gate blocks unsupported external questions with 0% fabrication.",
          "Interactive source-chunk highlighting and grounded MCQ exam generator with answer keys."
        ],
        ar: [
          "خوارزمية Okapi BM25 فعلية (k1=1.5, b=0.75) مع توحيد الحروف العربية وتجريد البوادي.",
          "بوابة رفض صارمة تمنع الهلوسة وتصد الأسئلة خارج نطاق المحاضرة بنسبة اختلاق 0%.",
          "تظليل تفاعلي للمقطع المرجعي داخل النص وتوليد امتحانات MCQ موثّقة بنموذج إجابة."
        ]
      },
      stack: ["Okapi BM25", "Arabic NLP", "Anti-Hallucination Gate", "Grounded MCQ Engine", "AR/EN"]
    },
    {
      index: "04",
      name: "Digital Academy Lab Ops",
      category: {
        en: "RBAC TRAINING OPS & ANTI-CHEAT LAB PLATFORM",
        ar: "منصة إدارة معامل التدريب والصلاحيات ومكافحة الغش"
      },
      liveUrl: "https://mohamedelbiaa.github.io/digital-academy-lab-ops/",
      repoUrl: "https://github.com/MohamedElbiaa/digital-academy-lab-ops",
      problem: {
        en: "Large university AI cohorts suffer from identical copy-pasted lab submissions, lack of role separation between students, instructors, and faculty leadership, and zero visibility into weak cohort concepts.",
        ar: "تعاني الدفعات الجامعية الكبيرة من نسخ وتكرار حلول المعامل العملية، وغياب فصل الصلاحيات بين الطالب والمحاضر وعميد الكلية، وعدم وضوح المفاهيم الضعيفة لدى الفوج."
      },
      solution: {
        en: "An enterprise SaaS control room featuring a 3-role RBAC policy matrix, FNV-1a deterministic anti-cheat task seeding (unique parameters per student ID), cohort mastery analytics, and UTF-8 Excel-safe CSV reporting.",
        ar: "غرفة تحكم مؤسسية بمصفوفة صلاحيات RBAC لثلاثة أدوار، ومولّد مهام فريد لكل طالب ببصمة FNV-1a لمنع النسخ، وتحليلات إتقان المفاهيم وتنبيهات الضعف، مع تصدير CSV متوافق مع Excel العربي."
      },
      highlights: {
        en: [
          "3-tier Role-Based Access Control (Faculty Dean, Instructor, Student) with strict permission enforcement.",
          "Deterministic FNV-1a cryptographic-style seed generator assigning unique lab datasets & thresholds per student.",
          "Cohort mastery analytics flagging weak concepts (<65%) plus UTF-8 BOM Excel-compatible CSV export."
        ],
        ar: [
          "فصل كامل للصلاحيات بين 3 أدوار (مسؤول الكلية، المحاضر، الطالب).",
          "توليد بصمة فريدة لكل رقم جامعي (SEED-XXXXXXXX) تمنح كل طالب بيانات ومعايير مختلفة.",
          "تحليلات إتقان الفوج مع تنبيه تلقائي للمفاهيم الأقل من 65% وتصدير CSV بترميز UTF-8 BOM."
        ]
      },
      stack: ["RBAC Architecture", "FNV-1a Anti-Cheat", "Cohort Analytics", "UTF-8 BOM CSV", "AR/EN"]
    },
    {
      index: "05",
      name: "AI Content Pipeline",
      category: {
        en: "MULTI-STAGE WORKFLOW ORCHESTRATOR & QUALITY GATE",
        ar: "منسّق خطوط إنتاج المحتوى متعدد المراحل وبوابة الجودة"
      },
      liveUrl: "https://mohamedelbiaa.github.io/ai-content-pipeline/",
      repoUrl: "https://github.com/MohamedElbiaa/ai-content-pipeline",
      problem: {
        en: "One-shot AI prompting produces inconsistent educational scripts and slide decks with no stage visibility, no recovery checkpoints, and no automated quality verification before publishing.",
        ar: "توليد المحتوى التعليمي بأمر واحد ينتج سكربتات وعروضاً غير متسقة بدون تتبّع للمراحل أو نقاط استعادة أو فحص جودة آلي قبل النشر."
      },
      solution: {
        en: "A 5-stage deterministic State Machine (Analyze → Extract → Script → Slides → Quality Gate) with localStorage checkpoint hashing, 5 automated QA checks (QG-01..05), token/latency telemetry, and JSON/Markdown bundle export.",
        ar: "محرك حالات من 5 مراحل متسلسلة (التحليل ← الاستخراج ← السكربت ← الشرائح ← بوابة الجودة) مع حفظ نقاط استعادة مشفّرة، و5 فحوصات جودة آلية (QG-01..05)، ومؤشرات قياس الأداء، وتصدير JSON وMarkdown."
      },
      highlights: {
        en: [
          "Visual 5-node horizontal workflow graph executing end-to-end state transitions with full audit logs.",
          "Automated Checkpointer (CHK-XXXXXXXX) persisting stage outputs safely in browser storage.",
          "5-rule Quality Gate scoring 0–100 with token/latency telemetry and dual JSON + Markdown export."
        ],
        ar: [
          "مخطط عقد أفقي من 5 مراحل يعرض تقدم التنفيذ وسجل العمليات لحظياً.",
          "نظام حفظ نقاط استعادة تلقائي (CHK-XXXXXXXX) لحفظ مخرجات كل مرحلة بأمان.",
          "بوابة جودة من 5 معايير بدرجة من 100 مع قياس الرموز والزمن وتصدير مزدوج JSON وMarkdown."
        ]
      },
      stack: ["5-Stage State Machine", "Checkpointer", "Automated Quality Gate", "Telemetry", "AR/EN"]
    }
  ],

  credentials: [
    {
      kicker: { en: "INTERNATIONAL ACCREDITATION", ar: "اعتماد دولي" },
      title: { en: "Certified International Lecturer — Cambridge", ar: "محاضر دولي معتمد من كامبريدج" },
      sub: { en: "Accredited instructional methodology and executive technical training delivery.", ar: "اعتماد دولي في منهجيات التدريس والتدريب التقني الاحترافي." }
    },
    {
      kicker: { en: "INTERNATIONAL ACCREDITATION", ar: "اعتماد دولي" },
      title: { en: "Certified International Lecturer — American Board", ar: "محاضر دولي معتمد من البورد الأمريكي" },
      sub: { en: "International certification in structured curriculum design and professional lecturing.", ar: "اعتماد البورد الأمريكي في تصميم البرامج التدريبية والإلقاء الأكاديمي." }
    },
    {
      kicker: { en: "ACADEMIC DEGREE", ar: "المؤهل الأكاديمي" },
      title: { en: "B.Sc. in Technology & Education", ar: "بكالوريوس التكنولوجيا والتعليم" },
      sub: { en: "Faculty of Technology & Education — Sohag University, Egypt.", ar: "كلية التكنولوجيا والتعليم — جامعة سوهاج، مصر." }
    },
    {
      kicker: { en: "NATIONAL INITIATIVE", ar: "مبادرة مجتمعية وأكاديمية" },
      title: { en: "AI Literacy Initiative (+1,000 Enrolled Students)", ar: "مبادرة «محو أمية الذكاء الاصطناعي» (+1,000 طالب)" },
      sub: { en: "Equipping university students across disciplines with practical Applied AI literacy.", ar: "تمكين طلاب الجامعات من مختلف التخصصات بمهارات وتطبيقات الذكاء الاصطناعي العملية." }
    }
  ],

  galleryFilters: [
    { id: "all", en: "All Field Presence", ar: "جميع الفعاليات" },
    { id: "leadership", en: "University Leadership", ar: "قيادات جامعية" },
    { id: "auditoriums", en: "Auditoriums & Keynotes", ar: "مدرجات ومحاضرات كبرى" },
    { id: "cohorts", en: "Cohorts & Workshops", ar: "دفعات وورش عمل" }
  ],

  gallery: [
    {
      src: "./assets/images/gallery-president-handshake.jpg",
      category: "leadership",
      catLabel: { en: "UNIVERSITY LEADERSHIP", ar: "قيادات جامعية" },
      caption: {
        en: "With the President of Sohag University during an official university innovation showcase.",
        ar: "مع الأستاذ الدكتور رئيس جامعة سوهاج خلال إحدى الفعاليات والمعارض الابتكارية الرسمية بالجامعة."
      }
    },
    {
      src: "./assets/images/gallery-president-demo.jpg",
      category: "leadership",
      catLabel: { en: "LIVE AI PROJECT DEMO", ar: "عرض تقني مباشر" },
      caption: {
        en: "Presenting a live Applied AI demonstration directly to the President of Sohag University and academic leadership.",
        ar: "عرض وشرح عملي مباشر لأحد مشاريع الذكاء الاصطناعي أمام رئيس جامعة سوهاج وقيادات الجامعة."
      }
    },
    {
      src: "./assets/images/gallery-bibalex-hall.jpg",
      category: "auditoriums",
      catLabel: { en: "BIBLIOTHECA ALEXANDRINA · KNOWLEDGE EMBASSY", ar: "سفارة المعرفة — مكتبة الإسكندرية" },
      caption: {
        en: "Interactive AI seminar at Sohag University in collaboration with Bibliotheca Alexandrina Knowledge Embassy.",
        ar: "ندوة تفاعلية حول الذكاء الاصطناعي بجامعة سوهاج بالتعاون مع سفارة المعرفة التابعة لمكتبة الإسكندرية."
      }
    },
    {
      src: "./assets/images/gallery-auditorium-wide.jpg",
      category: "auditoriums",
      catLabel: { en: "SOHAG UNIVERSITY AUDITORIUM", ar: "مدرج جامعة سوهاج" },
      caption: {
        en: "Full-capacity university auditorium session training hundreds of undergraduate students on Applied AI.",
        ar: "محاضرة جماهيرية في مدرج ممتلئ بمئات الطلاب الجامعيين حول تطبيقات وهندسة الذكاء الاصطناعي."
      }
    },
    {
      src: "./assets/images/gallery-creativa-keynote.jpg",
      category: "auditoriums",
      catLabel: { en: "APPLIED AI KEYNOTE", ar: "محاضرة ذكاء اصطناعي" },
      caption: {
        en: "Delivering a technical keynote session on Applied AI engineering workflows and project architecture.",
        ar: "إلقاء محاضرة تقنية متخصصة حول منهجيات هندسة وتطبيقات مشاريع الذكاء الاصطناعي."
      }
    },
    {
      src: "./assets/images/gallery-speaking-bokeh.jpg",
      category: "auditoriums",
      catLabel: { en: "TECHNICAL LECTURE", ar: "محاضرة أكاديمية" },
      caption: {
        en: "Engaging directly with university students during an Applied AI faculty seminar.",
        ar: "تفاعل مباشر مع طلاب الجامعة خلال إحدى الندوات العلمية المتخصصة في الذكاء الاصطناعي."
      }
    },
    {
      src: "./assets/images/gallery-seminar-crimson.jpg",
      category: "cohorts",
      catLabel: { en: "EXECUTIVE SEMINAR", ar: "ندوة تدريبية كبرى" },
      caption: {
        en: "Large-scale youth training seminar covering AI career readiness and practical project engineering.",
        ar: "لقاء تدريبي موسّع للشباب حول جاهزية سوق العمل وهندسة مشاريع الذكاء الاصطناعي."
      }
    },
    {
      src: "./assets/images/gallery-certificates.jpg",
      category: "cohorts",
      catLabel: { en: "COHORT GRADUATION", ar: "تخريج دفعة تدريبية" },
      caption: {
        en: "Certificate ceremony celebrating graduating trainees after completing an intensive Digital Academy program.",
        ar: "حفل تسليم الشهادات لتخريج إحدى دفعات البرامج التدريبية المكثفة."
      }
    },
    {
      src: "./assets/images/gallery-podium.jpg",
      category: "auditoriums",
      catLabel: { en: "FACULTY KEYNOTE", ar: "منصة المحاضرات" },
      caption: {
        en: "Addressing faculty auditorium attendees during an intensive AI literacy and technology event.",
        ar: "من منصة المدرج الجامعي خلال إحدى فعاليات التوعية والتدريب العملي على الذكاء الاصطناعي."
      }
    },
    {
      src: "./assets/images/gallery-roundtable.jpg",
      category: "cohorts",
      catLabel: { en: "YOUTH LEADERSHIP ROUNDTABLE", ar: "مائدة مستديرة وجلسة نقاشية" },
      caption: {
        en: "Leading a focused technical discussion session with student leaders and young innovators.",
        ar: "قيادة جلسة حوارية وتدريبية متخصصة مع القيادات الطلابية والمبتكرين الشباب."
      }
    }
  ],

  press: [
    {
      outlet: { en: "Sohag University Official Portal", ar: "الموقع الرسمي لجامعة سوهاج" },
      topic: { en: "AI Seminar with 250+ Students", ar: "بمشاركة 250 طالباً: ندوة عن الذكاء الاصطناعي" },
      url: "https://www.sohag-univ.edu.eg/ar/%D8%A8%D9%85%D8%B4%D8%A7%D8%B1%D9%83%D8%A9-%D9%A2%D9%A5%D9%A0-%D8%B7%D8%A7%D9%84%D8%A8-%D9%86%D8%AF%D9%88%D8%A9-%D8%B9%D9%86-%D8%A7%D9%84%D8%B0%D9%83%D8%A7%D8%A1-%D8%A7%D9%84%D8%A7%D8%B5%D8%B7%D9%86/"
    },
    {
      outlet: { en: "Al-Ahram Gate", ar: "بوابة الأهرام" },
      topic: { en: "National Press Coverage", ar: "تغطية صحفية قومية" },
      url: "https://gate.ahram.org.eg/News/4808834.aspx"
    },
    {
      outlet: { en: "Al-Gomhuria Online", ar: "بوابة الجمهورية أونلاين" },
      topic: { en: "University AI Seminar Feature", ar: "تغطية ندوة الذكاء الاصطناعي" },
      url: "https://m.gomhuriaonline.com/Gomhuria/1458853.html"
    },
    {
      outlet: { en: "El-Aosboa Newspaper", ar: "جريدة الأسبوع" },
      topic: { en: "AI Education & Youth Impact", ar: "تغطية مبادرات الذكاء الاصطناعي" },
      url: "https://www.elaosboa.com/1587835/"
    },
    {
      outlet: { en: "El-Yom News", ar: "جريدة اليوم" },
      topic: { en: "Press Feature", ar: "خبر وتغطية صحفية" },
      url: "https://el-yom.com/news/archives/1057548"
    },
    {
      outlet: { en: "Extera News", ar: "إكسترا نيوز (Extera News)" },
      topic: { en: "Profile: From Sohag to Applied AI", ar: "تقرير: المهندس محمد سمير البياع من سوهاج" },
      url: "https://exteranews.com/%d8%a7%d9%84%d9%85%d9%87%d9%86%d8%af%d8%b3-%d9%85%d8%ad%d9%85%d8%af-%d8%b3%d9%85%d9%8a%d8%b1-%d8%a7%d9%84%d8%a8%d9%8a%d8%a7%d8%b9-%d9%85%d9%86-%d8%b3%d9%88%d9%87%d8%a7%d8%ac-%d8%a5%d9%84%d9%89/"
    },
    {
      outlet: { en: "Maashahir", ar: "منصة مشاهير" },
      topic: { en: "Media Spotlight", ar: "تغطية إعلامية" },
      url: "https://maashahir.com/archives/5803"
    },
    {
      outlet: { en: "Llamha News", ar: "منصة لمحة" },
      topic: { en: "Press Article", ar: "مقال وتغطية صحفية" },
      url: "https://llamha.com/?p=1674"
    }
  ],

  socials: [
    {
      name: "GitHub",
      handle: "@MohamedElbiaa",
      url: "https://github.com/MohamedElbiaa"
    },
    {
      name: "LinkedIn",
      handle: "Eng- Mohamed Elbiaa",
      url: "https://www.linkedin.com/in/eng-mohamed-elbiaa-56ab8940b"
    },
    {
      name: "Digital Academy",
      handle: "fb.com/DigitalAcademyAI",
      url: "https://www.facebook.com/DigitalAcademyAI"
    },
    {
      name: "Facebook",
      handle: "Personal Profile",
      url: "https://www.facebook.com/profile.php?id=100010121144954"
    },
    {
      name: "Instagram",
      handle: "@eng_mohamedelbiaa",
      url: "https://www.instagram.com/eng_mohamedelbiaa"
    },
    {
      name: "TikTok",
      handle: "@engmohamed.elbiaa",
      url: "https://www.tiktok.com/@engmohamed.elbiaa"
    }
  ]
};

export const I18N = {
  en: {
    "nav.brandName": "Mohamed ELbiaa",
    "nav.brandRole": "Applied AI Engineer",
    "nav.about": "Profile",
    "nav.projects": "Systems",
    "nav.leadership": "Digital Academy",
    "nav.impact": "Field Impact",
    "nav.media": "Press & TV",
    "nav.contact": "Contact",
    "nav.cv": "Download CV",

    "hero.eyebrow": "FOUNDER & CEO, DIGITAL ACADEMY · APPLIED AI ENGINEER",
    "hero.name": "Eng. Mohamed Samir ELbiaa",
    "hero.headline": "Engineering Production AI Systems & Leading Applied AI Education.",
    "hero.lead": "Certified International Lecturer (Cambridge & American Board) specializing in Applied AI Project Engineering. Over 4 years building deterministic browser-native AI tools and training 4,000+ university students across Egyptian academic and national institutions.",
    "hero.exploreProjects": "Explore Live AI Systems",
    "hero.downloadCv": "Download Executive CV",
    "hero.cred1": "Cambridge Certified Lecturer",
    "hero.cred2": "American Board Certified",
    "hero.cred3": "B.Sc. Technology & Education",
    "hero.metaLocationLabel": "BASE",
    "hero.metaLocationVal": "Egypt",
    "hero.metaExpLabel": "EXPERIENCE",
    "hero.metaExpVal": "4+ Years",

    "about.tag": "EXECUTIVE PROFILE",
    "about.title": "Bridging Applied AI Engineering with Real-World Academic Impact",
    "about.photoCaption": "Technical Keynote · Applied AI Engineering Session",
    "about.statement": "I focus on engineering practical, reliable AI software systems—from automated security auditing and Arabic RAG pipelines to academic lab governance—and transferring that production discipline directly to university students and institutional teams.",
    "about.institutionsLabel": "KEY INSTITUTIONS & ECOSYSTEM",

    "projects.tag": "PRODUCTION PORTFOLIO",
    "projects.title": "Five Live Applied AI Systems",
    "projects.subtitle": "Each system solves a concrete engineering, academic, or operational bottleneck—built with zero-build modular ES6 architecture, deterministic local engines, and full Arabic/English support.",
    "projects.problemLabel": "THE PROBLEM",
    "projects.solutionLabel": "ENGINEERING SOLUTION",
    "projects.liveDemo": "Live System",
    "projects.sourceCode": "GitHub Repo",
    "projects.brief": "Architecture Brief",

    "leadership.tag": "ENTREPRENEURSHIP & ACCREDITATIONS",
    "leadership.title": "Digital Academy & Institutional Leadership",
    "leadership.roleBadge": "FOUNDER & CHIEF EXECUTIVE OFFICER",
    "leadership.academyDesc": "Founded to close the gap between university curricula and modern Applied AI production standards. Through intensive bootcamps, graduation-project mentorship, and the 'AI Literacy Initiative' (+1,000 enrolled students), Digital Academy empowers graduates across Engineering, Computers & AI, and Technology faculties.",
    "leadership.visitAcademy": "Digital Academy Official Page",

    "impact.tag": "VERIFIED FIELD PRESENCE",
    "impact.title": "University Keynotes, Institutional Leadership & Cohorts",
    "impact.subtitle": "Documented field sessions across Sohag University, Bibliotheca Alexandrina Knowledge Embassies, the 1st Sohag Innovation & Entrepreneurship Festival, and national youth employment forums.",

    "media.tag": "MEDIA & NATIONAL PRESS",
    "media.title": "Television Appearances & Press Coverage (+20 Outlets)",
    "media.subtitle": "Verified coverage across Egyptian television channels, national newspapers, and official university portals documenting AI education initiatives.",
    "media.tvBadge": "TELEVISION INTERVIEW",
    "media.tvTitle": "Al-Hadath Al-Youm TV Channel",
    "media.tvDesc": "Televised interview discussing Artificial Intelligence adoption, preparing Egyptian university youth for the AI job market, and bridging academic education with practical AI project engineering.",
    "media.watchInterview": "Watch TV Interview on YouTube",

    "contact.tag": "DIRECT CHANNELS",
    "contact.title": "Let's Build High-Impact AI Systems or Academic Programs",
    "contact.desc": "Available for university AI training programs, technical workshops, Applied AI engineering collaborations, and executive speaking engagements.",
    "contact.emailLabel": "OFFICIAL EMAIL",
    "contact.phoneLabel": "PERSONAL PHONE / WHATSAPP",
    "contact.copy": "Copy",
    "contact.call": "Call",
    "contact.socialLabel": "VERIFIED PROFILES",

    "cvModal.title": "Executive Curriculum Vitae",
    "cvModal.desc": "Select your preferred language to download the 1-page, 100% ATS-compliant Executive CV in PDF format.",
    "cvModal.enBtn": "Download English CV (PDF)",
    "cvModal.arBtn": "Download Arabic CV (PDF)",

    "footer.copy": "© 2026 Eng. Mohamed Samir ELbiaa · Digital Academy. All rights reserved.",
    "footer.backTop": "Back to top ↑",
    "toast.copied": "Email copied to clipboard",
    "theme.light": "Theme: Editorial Light",
    "theme.obsidian": "Theme: Obsidian Dark",
    "theme.cobalt": "Theme: Midnight Cobalt"
  },

  ar: {
    "nav.brandName": "م. محمد سمير البياع",
    "nav.brandRole": "هندسة مشاريع الذكاء الاصطناعي",
    "nav.about": "النبذة التنفيذية",
    "nav.projects": "الأنظمة المباشرة",
    "nav.leadership": "Digital Academy",
    "nav.impact": "الأثر الميداني",
    "nav.media": "الإعلام والصحافة",
    "nav.contact": "التواصل",
    "nav.cv": "تحميل السيرة الذاتية",

    "hero.eyebrow": "مؤسس ومدير تنفيذي لـ Digital Academy · متخصص هندسة مشاريع الذكاء الاصطناعي",
    "hero.name": "المهندس محمد سمير البياع",
    "hero.headline": "هندسة أنظمة ذكاء اصطناعي تطبيقية وقيادة التعليم التقني الجامعي.",
    "hero.lead": "محاضر دولي معتمد من كامبريدج والبورد الأمريكي، متخصص في هندسة وتطبيقات مشاريع الذكاء الاصطناعي. أكثر من 4 سنوات من الخبرة في بناء أنظمة AI عملية داخل المتصفح وتدريب أكثر من 4,000 طالب جامعي عبر المؤسسات الأكاديمية والوطنية.",
    "hero.exploreProjects": "استعرض الأنظمة المباشرة",
    "hero.downloadCv": "تحميل السيرة الذاتية (CV)",
    "hero.cred1": "محاضر دولي معتمد من كامبريدج",
    "hero.cred2": "معتمد من البورد الأمريكي",
    "hero.cred3": "بكالوريوس التكنولوجيا والتعليم",
    "hero.metaLocationLabel": "المقر",
    "hero.metaLocationVal": "مصر",
    "hero.metaExpLabel": "الخبرة العملية",
    "hero.metaExpVal": "+4 سنوات",

    "about.tag": "الملف التنفيذي",
    "about.title": "الربط بين هندسة الذكاء الاصطناعي التطبيقية والأثر الأكاديمي الميداني",
    "about.photoCaption": "محاضرة تقنية · هندسة وتطبيقات مشاريع الذكاء الاصطناعي",
    "about.statement": "أركّز على هندسة أنظمة ذكاء اصطناعي عملية وموثوقة — بدءاً من مدققات أمان الكود ومحركات البحث الدلالي العربي RAG حتى منصات حوكمة معامل التدريب — ونقل هذه المعايير الإنتاجية مباشرة إلى طلاب الجامعات والفرق المؤسسية.",
    "about.institutionsLabel": "أبرز الجهات والشراكات الميدانية",

    "projects.tag": "معرض الأنظمة الإنتاجية",
    "projects.title": "خمسة أنظمة ذكاء اصطناعي تطبيقية تعمل مباشرة",
    "projects.subtitle": "كل نظام يعالج مشكلة هندسية أو أكاديمية أو تشغيلية حقيقية؛ مبني بمعمارية ES6 معيارية خالية من التبعيات الثقيلة ومحركات محلية حتمية مع دعم كامل للعربية والإنجليزية.",
    "projects.problemLabel": "المشكلة الفعلية",
    "projects.solutionLabel": "الحل الهندسي",
    "projects.liveDemo": "تشغيل النظام",
    "projects.sourceCode": "الكود على GitHub",
    "projects.brief": "التفاصيل المعمارية",

    "leadership.tag": "ريادة الأعمال والاعتمادات",
    "leadership.title": "شركة Digital Academy والاعتمادات الدولية",
    "leadership.roleBadge": "المؤسس والمدير التنفيذي",
    "leadership.academyDesc": "تأسست لسد الفجوة بين المناهج الجامعية ومعايير بناء مشاريع الذكاء الاصطناعي الحديثة. من خلال المعسكرات التطبيقية والإشراف على مشاريع التخرج ومبادرة «محو أمية الذكاء الاصطناعي» (+1,000 طالب مسجل)، تسهم الشركة في تأهيل طلاب كليات الهندسة والحاسبات والتكنولوجيا والتعليم لسوق العمل.",
    "leadership.visitAcademy": "الصفحة الرسمية لـ Digital Academy",

    "impact.tag": "التوثيق الميداني",
    "impact.title": "المحاضرات الجامعية والقيادات الأكاديمية والدفعات التدريبية",
    "impact.subtitle": "لقطات موثّقة من الفعاليات الميدانية في جامعة سوهاج وسفارات المعرفة بمكتبة الإسكندرية ومهرجان سوهاج الأول للابتكار وريادة الأعمال وملتقيات التوظيف الشبابية.",

    "media.tag": "الإعلام والصحافة الوطنية",
    "media.title": "اللقاءات التلفزيونية والتغطية الصحفية (+20 منصة وجريدة)",
    "media.subtitle": "تغطية إعلامية وصحفية موثّقة عبر القنوات الفضائية المصرية والصحف القومية والبوابة الرسمية لجامعة سوهاج حول مبادرات الذكاء الاصطناعي.",
    "media.tvBadge": "لقاء تلفزيوني",
    "media.tvTitle": "ظهور على قناة الحدث اليوم الفضائية",
    "media.tvDesc": "لقاء تلفزيوني حول توظيف الذكاء الاصطناعي وتأهيل شباب الجامعات المصرية لسوق العمل التكنولوجي، والربط بين التعليم الأكاديمي وهندسة مشاريع الـ AI التطبيقية.",
    "media.watchInterview": "مشاهدة اللقاء التلفزيوني على يوتيوب",

    "contact.tag": "قنوات التواصل المباشر",
    "contact.title": "لنبني معاً أنظمة ذكاء اصطناعي مؤثرة أو برامج تدريبية جامعية",
    "contact.desc": "متاح لتنفيذ البرامج التدريبية الجامعية، وورش العمل التقنية، والتعاون في هندسة مشاريع الذكاء الاصطناعي، واللقاءات والندوات الرسمية.",
    "contact.emailLabel": "البريد الإلكتروني الرسمي",
    "contact.phoneLabel": "الرقم الشخصي / واتساب",
    "contact.copy": "نسخ",
    "contact.call": "اتصال",
    "contact.socialLabel": "الحسابات الرسمية الموثّقة",

    "cvModal.title": "السيرة الذاتية التنفيذية (ATS CV)",
    "cvModal.desc": "اختر اللغة المناسبة لتحميل السيرة الذاتية التنفيذية المتوافقة 100% مع أنظمة ATS بصيغة PDF (صفحة واحدة فقط).",
    "cvModal.enBtn": "تحميل السيرة الذاتية — إنجليزي (PDF)",
    "cvModal.arBtn": "تحميل السيرة الذاتية — عربي (PDF)",

    "footer.copy": "© 2026 المهندس محمد سمير البياع · Digital Academy. جميع الحقوق محفوظة.",
    "footer.backTop": "العودة للأعلى ↑",
    "toast.copied": "تم نسخ البريد الإلكتروني بنجاح",
    "theme.light": "المظهر: الأبيض الاحترافي",
    "theme.obsidian": "المظهر: الأسود التنفيذي",
    "theme.cobalt": "المظهر: الأزرق الليلي"
  }
};
