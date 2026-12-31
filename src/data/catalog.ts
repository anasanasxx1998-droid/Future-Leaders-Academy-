export const platformUrl = process.env.NEXT_PUBLIC_THINKIFIC_URL;
export const tel = "+967776630201";
export const topics = [
  "training",
  "learning",
  "services",
  "projects",
  "news",
  "about",
  "experts",
  "students",
  "partners",
  "contact",
  "request",
  "privacy",
  "terms",
];
export type T = (ar: string, en: string) => string;
export type Entry = {
  id: string;
  name: string;
  img: string;
  intro: string;
  group: string;
  category: string;
  items: string[];
  target: string;
  kind?: string;
  mode?: string;
  status?: string;
  req?: string;
  date?: string;
};
export const regions = (t: T) =>
  t(
    "عدن|لحج|تعز|الحديدة|حضرموت|مأرب",
    "Aden|Lahj|Taiz|Al Hudaydah|Hadhramaut|Marib",
  ).split("|");
export function catalog(t: T) {
  const fields = t(
    "الحاسوب والتقنية|اللغة الإنجليزية|الإدارة والمحاسبة|الصحة|القيادة والتخطيط|ريادة الأعمال|التدريب المهني|المهارات الشخصية|بناء القدرات",
    "Digital skills|English|Management & accounting|Health|Leadership & planning|Entrepreneurship|Vocational training|Personal skills|Capacity building",
  ).split("|");
  const course = t("دورة", "Course"),
    diploma = t("دبلوم", "Diploma"),
    online = t("عن بُعد", "Online"),
    onsite = t("حضوري", "In person"),
    interest = t("تسجيل الاهتمام", "Register interest"),
    inquiry = t("للاستفسار", "Enquiries");
  const courses: Entry[] = [
    [
      "excel",
      0,
      t("الإكسل المتقدم", "Advanced Excel"),
      t(
        "حوّل جداول البيانات إلى تقارير تفاعلية تكشف اتجاهات الأداء وتساعدك على اتخاذ القرار.",
        "Turn spreadsheets into interactive reports that reveal trends and guide your decisions.",
      ),
      t(
        "تنظيف البيانات والتحقق منها|الدوال الشرطية ودوال البحث|الجداول المحورية ولوحات المؤشرات",
        "Data cleaning and validation|Conditional formulas and lookups|Pivot tables and dashboards",
      ),
      t(
        "محلّلو البيانات والعاملون في الإدارة والمالية",
        "Analysts, administrators and finance teams",
      ),
      t(
        "إلمام بأساسيات إكسل وحاسوب مثبّت عليه البرنامج",
        "Basic Excel skills and a computer with Excel installed",
      ),
    ],
    [
      "english",
      1,
      t("دروس خصوصية في اللغة الإنجليزية", "Private English lessons"),
      t(
        "طوّر لغتك من المنزل في 12 جلسة فردية مباشرة شهريًا، مع تمارين تفاعلية ومتابعة لتقدّمك في أوقات تناسبك.",
        "Study from home in 12 live one-to-one lessons a month, with flexible scheduling, interactive exercises and personal feedback.",
      ),
      t(
        "تحديد مستواك واختيار هدف للمحادثة|الاستماع والنطق في مواقف يومية|تطبيق ما تعلّمته في الحوار والكتابة",
        "Assess your level and set a speaking goal|Practise listening and pronunciation in everyday situations|Use new expressions in conversation and writing",
      ),
      t(
        "من يفضّلون تعلّم الإنجليزية مع مدرّب خاص",
        "Learners who prefer one-to-one coaching",
      ),
      t(
        "اتصال بالإنترنت وسماعة وميكروفون",
        "Internet access, headphones and a microphone",
      ),
    ],
    [
      "accounts",
      2,
      t("دبلوم المحاسبة", "Accounting diploma"),
      t(
        "تعلّم المحاسبة عبر زوم في مواعيد مرنة، من تسجيل المعاملات اليومية إلى إعداد القوائم المالية وقراءتها.",
        "Study accounting on Zoom with a flexible schedule. Follow a transaction from its journal entry to the financial statements.",
      ),
      t(
        "تمييز الأصول والالتزامات وحقوق الملكية|تسجيل القيود وترحيلها إلى دفتر الأستاذ|إعداد ميزان المراجعة وقراءة القوائم المالية",
        "Identify assets, liabilities and equity|Record entries and post them to the ledger|Prepare a trial balance and read financial statements",
      ),
      t(
        "المبتدئون وأصحاب المشاريع الصغيرة",
        "Beginners and small business owners",
      ),
      t(
        "معرفة العمليات الحسابية الأساسية وجهاز متصل بالإنترنت يدعم زوم",
        "Basic arithmetic and an internet-connected device that supports Zoom",
      ),
    ],
    [
      "lab",
      0,
      t("مهارات الحاسوب وICDL", "Computer skills and ICDL"),
      t(
        "نظّم ملفاتك واكتب مستندات العمل وشاركها بأمان.",
        "Organise your files, write documents and share them securely.",
      ),
      t(
        "تنظيم المجلدات والنسخ الاحتياطي|كتابة التقارير وتنسيقها|عرض الأرقام في جداول وشرائح",
        "Organise folders and back up files|Write and format reports|Present figures in spreadsheets and slides",
      ),
      t("المبتدئون والباحثون عن عمل", "Beginners and job seekers"),
    ],
    [
      "firstaid",
      3,
      t("الإسعافات الأولية وأسس التمريض", "First aid and nursing basics"),
      t(
        "تعرّف إلى دور المسعف وحدود التدخّل الآمن، وتدرّب على وصف الحالة عند طلب المساعدة.",
        "Explore the limits of first aid and practise describing a casualty’s condition when calling for help.",
      ),
      t(
        "تقييم سلامة المكان|التعرّف إلى علامات الخطر وطلب المساعدة|مبادئ الرعاية وتوثيق الملاحظات",
        "Assess scene safety|Recognise warning signs and call for help|Explore basic care and record observations",
      ),
      t("المتطوعون وفرق العمل الميدانية", "Volunteers and field teams"),
    ],
    [
      "strategy",
      4,
      t("القيادة والتخطيط", "Leadership and planning"),
      t(
        "حوّل هدف الفريق إلى خطة عمل واضحة لها مسؤوليات ومؤشرات متابعة.",
        "Translate team goals into an action plan with clear owners and indicators.",
      ),
      t(
        "صياغة أهداف قابلة للقياس|توزيع المسؤوليات وتفويض المهام|مراجعة الأداء وتعديل الخطة",
        "Set measurable goals|Assign responsibilities and delegate tasks|Review progress and adjust the plan",
      ),
      t("قادة الفرق والمشرفون", "Team leads and supervisors"),
    ],
    [
      "business",
      5,
      t("إدارة المشاريع الصغيرة", "Small business management"),
      t(
        "اختبر فكرة منتجك مع عملاء محتملين، ثم احسب تكلفة الوحدة وحدّد سعرًا يغطي مصروفاتك.",
        "Test a product idea with potential customers, calculate the cost per unit and set a price that covers your expenses.",
      ),
      t(
        "فهم احتياجات العملاء|تقدير التكاليف الثابتة والمتغيّرة|تجربة أسعار وقنوات بيع مختلفة",
        "Understand customer needs|Estimate fixed and variable costs|Test prices and sales channels",
      ),
      t(
        "أصحاب الأفكار والمشاريع الناشئة",
        "Aspiring founders and early-stage businesses",
      ),
    ],
    [
      "welding",
      6,
      t("مهارات اللحام الأساسية", "Welding fundamentals"),
      t(
        "تعرّف على أدوات الورشة وطرق فحص جودة الوصلات في بيئة تدريب عملي.",
        "Learn about workshop tools and joint inspection through practical sessions.",
      ),
      t(
        "التعرّف إلى وسائل الوقاية|اختيار أدوات الورشة وتجهيز المواد|فحص الوصلات ورصد العيوب الظاهرة",
        "Identify protective equipment|Select tools and prepare materials|Inspect joints for visible defects",
      ),
      t("الراغبون في تعلم حرفة", "Adults exploring skilled trades"),
      t(
        "استفسر عن اشتراطات السلامة ومعدّات الوقاية قبل المشاركة",
        "Check safety and protective equipment requirements before attending",
      ),
    ],
    [
      "speaking",
      7,
      t("مهارات العرض والتواصل", "Presentation and communication"),
      t(
        "ابنِ عرضًا موجزًا وقدّمه أمام مجموعة وتعلّم من ملاحظاتها.",
        "Build a concise presentation and refine it through audience feedback.",
      ),
      t(
        "تحديد ما يحتاج الجمهور إلى معرفته|ترتيب الأفكار ودعمها بأمثلة|الإجابة عن الأسئلة وإدارة الحوار",
        "Identify what the audience needs to know|Structure ideas and support them with examples|Answer questions and guide discussion",
      ),
      t("الطلاب والمهنيون", "Students and professionals"),
    ],
    [
      "planning",
      8,
      t("تقييم الاحتياجات التدريبية", "Training needs assessment"),
      t(
        "حدّد سبب تعثّر العمل في فريقك، وميّز المهارات التي تحتاج إلى تدريب عن الإجراءات التي تحتاج إلى تعديل.",
        "Find out what slows your team down and distinguish skills that need training from processes that need to change.",
      ),
      t(
        "مقابلة الفريق ومراجعة عيّنات العمل|تحليل أسباب الفجوة بين الأداء الفعلي والمطلوب|ترتيب الأولويات واختيار مؤشرات التحسّن",
        "Interview colleagues and review work samples|Identify why performance falls short of expectations|Rank priorities and choose ways to measure improvement",
      ),
      t("فرق الموارد البشرية والتطوير", "HR and development teams"),
    ],
  ].map(([img, f, name, intro, units, target, req], i) => ({
    id: "training/" + img,
    img: String(img),
    category: fields[Number(f)],
    group: "training",
    name: String(name),
    intro: String(intro),
    target: String(target),
    items: String(units).split("|"),
    req: req
      ? String(req)
      : t(
          "تحديد المستوى والهدف عند تقديم الطلب",
          "Describe your current level and goal when applying",
        ),
    kind: i === 2 ? diploma : course,
    mode: [1, 2].includes(i) ? online : onsite,
    status: i < 3 ? interest : inquiry,
  }));
  const services: Entry[] = [
    [
      "capacity",
      "team",
      t("التدريب وبناء القدرات", "Institutional training"),
      t(
        "نحدّد مع فريقك المهام التي يصعب إنجازها، ونصمّم برنامجًا للتدرّب عليها وقياس التحسّن بعد العودة إلى العمل.",
        "We identify tasks your team finds difficult, design practice around them and measure progress back at work.",
      ),
      t(
        "المنظمات المحلية والدولية والجهات الممولة وشركات القطاع الخاص",
        "Local and international organisations, donors and companies",
      ),
      t(
        "تقييم الاحتياجات مع مديري الفرق|تصميم برنامج إداري أو قيادي بأهداف قابلة للقياس|تنفيذ ورش تطبيقية على مهام من العمل|مقارنة الأداء قبل التدريب وبعده",
        "Assess needs with team leads|Set measurable goals for management or leadership training|Run workshops using tasks from the workplace|Compare performance before and after training",
      ),
    ],
    [
      "vocational",
      "solar",
      t(
        "التدريب المهني والتمكين الاقتصادي",
        "Vocational training and livelihoods",
      ),
      t(
        "يتعلّم المشاركون حرفة بالممارسة، ثم يحسبون تكاليف الإنتاج ويبحثون عن فرص للعمل أو تأسيس مشروع صغير.",
        "Participants practise a trade, calculate production costs and explore employment and self-employment.",
      ),
      t(
        "الشباب والنساء والباحثون عن فرص دخل والمشروعات الداعمة لهم",
        "Young adults, women, job seekers and livelihood programmes",
      ),
      t(
        "دراسة الطلب المحلي على الحرف|تحديد مسارات التأهيل كالخياطة والأعمال الفنية|التدريب الميداني بإشراف مهني|حساب تكلفة المنتج واختيار طريقة تسويقه",
        "Study local demand for trades|Select skills such as tailoring and technical work|Supervise field practice|Calculate product costs and choose a sales channel",
      ),
    ],
    [
      "consulting",
      "meeting",
      t("الخدمات الاستشارية", "Consulting"),
      t(
        "نراجع مع فريقك تحديًا محددًا في الأداء أو تنفيذ المشروع، ونترجم نتائج التحليل إلى خطة قابلة للمتابعة.",
        "Review a specific delivery or performance challenge and turn the findings into a plan your team can monitor.",
      ),
      t(
        "إدارات المنظمات والمشاريع ووحدات التدريب",
        "Management teams, project offices and training units",
      ),
      t(
        "تحديد السؤال الاستشاري|مراجعة الاحتياجات والقدرات|تصميم خطة التدريب أو تطوير المشروع|تسليم التوصيات ومؤشرات المتابعة",
        "Define the question|Review needs and capacity|Design a training or project improvement plan|Deliver recommendations and indicators",
      ),
    ],
    [
      "equipment",
      "warehouse",
      t("تأجير المعدات والتجهيزات", "Equipment rental"),
      t(
        "حدّد نوع النشاط وعدد المتدربين للبحث عن التجهيزات المناسبة لقاعتك أو ورشتك.",
        "Plan equipment for a classroom or workshop around your activities and group size.",
      ),
      t(
        "منظمو الدورات والجهات المنفذة للمشاريع",
        "Course organisers and project delivery teams",
      ),
      t(
        "حصر الكميات والمواصفات|مراجعة التوفر والمدة|تنسيق التوصيل والتركيب|الفحص والاستلام والإرجاع",
        "List quantities and specifications|Check availability and duration|Coordinate delivery and installation|Inspect, receive and return",
      ),
    ],
    [
      "venues",
      "hall",
      t("القاعات والتجهيزات التدريبية", "Training venues"),
      t(
        "اختر توزيع المقاعد وأدوات العرض بما يلائم جلساتك، من الاجتماعات الصغيرة حتى ورش العمل الجماعية.",
        "Choose seating and presentation tools to support small meetings or group workshops.",
      ),
      t(
        "فرق التدريب ومنظمو الاجتماعات والفعاليات",
        "Training teams, meeting and event organisers",
      ),
      t(
        "تحديد عدد الحضور والموقع|توزيع المقاعد ومساحات العمل|تجربة العرض والصوت والاتصال|تنسيق الاستقبال والدعم الفني",
        "Confirm attendance and location|Plan seating and work areas|Test projection, audio and connectivity|Coordinate reception and support",
      ),
    ],
    [
      "logistics",
      "trucks",
      t("الخدمات اللوجستية والتشغيلية", "Logistics and operations"),
      t(
        "نسّق وصول التجهيزات والمواد ومواعيد الفرق الميدانية ضمن خطة تشغيل واحدة للفعالية.",
        "Coordinate supplies, equipment and field team schedules in one event plan.",
      ),
      t(
        "المنظمات وفرق التوريد ومنظّمو الفعاليات",
        "NGOs, procurement teams and event coordinators",
      ),
      t(
        "تحديد الكميات والمواصفات ومواعيد التوريد|جدولة النقل وتحديد نقاط التسليم|تجهيز الموقع وتنسيق عمل الفرق|مراجعة التسليم واستعادة التجهيزات",
        "Confirm quantities, specifications and supply dates|Schedule transport and delivery points|Set up the site and coordinate teams|Review deliveries and collect equipment",
      ),
    ],
    [
      "centres",
      "field",
      t("تجهيز وتشغيل مراكز التدريب المؤقتة", "Temporary training centres"),
      t(
        "عندما يبعد مقر التدريب عن المشاركين، يمكن دراسة تجهيز مركز مؤقت في منطقتهم وتنسيق تشغيله طوال فترة المشروع.",
        "When training is far from participants, a temporary local centre can bring equipment and instruction closer to them.",
      ),
      t(
        "المنظمات والجهات الممولة والمؤسسات التي تنفذ أنشطة ميدانية",
        "Organisations and donors delivering field programmes",
      ),
      t(
        "دراسة المنطقة وأعداد المستفيدين وإمكانية الوصول|معاينة الموقع والتحقق من السلامة والطاقة|توفير الأثاث والأجهزة والاتصال|تنسيق الإمداد وتشغيل الجلسات ميدانيًا|متابعة تشغيل المركز وتسليم الموقع بعد انتهاء المشروع",
        "Assess location, group size and access|Survey safety and power|Install furniture, devices and connectivity|Coordinate supplies and sessions on site|Monitor operations and hand back the site when the project ends",
      ),
    ],
  ].map(([id, img, name, intro, target, items]) => ({
    id: "services/" + id,
    img,
    name,
    intro,
    target,
    items: items.split("|"),
    group: "services",
    category: name,
  }));
  const equipment: Entry[] = [
    [
      "laptop",
      t("حاسوب محمول", "Laptop"),
      t("أجهزة الحاسوب", "Computers"),
      t(
        "التدريب على التطبيقات المكتبية وتحليل البيانات",
        "Office software and data workshops",
      ),
      "Core i5|8 GB RAM|256 GB SSD",
    ],
    [
      "projector",
      t("جهاز عرض", "Projector"),
      t("أجهزة العرض", "Projection"),
      t(
        "عرض المواد التعليمية في قاعات التدريب",
        "Presenting course material in classrooms",
      ),
      "Full HD|HDMI|3500 lm",
    ],
    [
      "audio",
      t("نظام صوت للفعاليات", "Event sound system"),
      t("الصوت والصورة", "Audiovisual"),
      t(
        "إدارة النقاش في القاعات والفعاليات",
        "Panel discussions and large events",
      ),
      t(
        "ميكروفون لاسلكي|وحدة مزج|سماعات",
        "Wireless microphone|Mixer|Speakers",
      ),
    ],
    [
      "chairs",
      t("كرسي بسطح للكتابة", "Chair with writing tablet"),
      t("الأثاث التدريبي", "Furniture"),
      t(
        "الجلسات الفردية وتدوين الملاحظات",
        "Individual seating and note taking",
      ),
      t("مسند ظهر|سطح جانبي|هيكل معدني", "Backrest|Tablet arm|Metal frame"),
    ],
    [
      "sewing",
      t("ماكينة خياطة", "Sewing machine"),
      t("المعدات المهنية", "Vocational equipment"),
      t("تطبيقات الخياطة وإنتاج العينات", "Tailoring and sample production"),
      t(
        "طاولة عمل|تحكم بالقدم|محرك كهربائي",
        "Work table|Foot control|Electric motor",
      ),
    ],
    [
      "tools",
      t("حقيبة أدوات يدوية", "Tool kit"),
      t("الأدوات التطبيقية", "Practical tools"),
      t("تمارين الفك والتركيب والصيانة", "Assembly and repair practice"),
      t("مفكات|كماشات|شريط قياس", "Screwdrivers|Pliers|Measuring tape"),
    ],
  ].map(([img, name, category, intro, spec]) => ({
    id: "equipment/" + img,
    img,
    name,
    category,
    intro,
    target: intro,
    items: spec.split("|"),
    group: "equipment",
  }));
  const venues: Entry[] = ["hall", "board"].map((img, i) => ({
    id: "venues/" + img,
    img,
    name: i
      ? t("قاعة الاجتماعات", "Meeting room")
      : t("قاعة التدريب", "Training room"),
    intro: i
      ? t(
          "طاولة مشتركة لتيسير النقاش ومراجعة الخطط.",
          "Group seating for discussion and planning.",
        )
      : t(
          "صفوف مرنة للدروس وورش العمل التطبيقية.",
          "Flexible rows for classes and workshops.",
        ),
    group: "venues",
    target: i
      ? t("اجتماعات الفرق وجلسات التخطيط", "Team meetings and planning")
      : t("الدورات وورش العمل", "Courses and workshops"),
    items: [
      t("شاشة عرض", "Projection screen"),
      t("طاولات ومقاعد", "Desks and seating"),
      t("توصيلات كهربائية", "Power outlets"),
    ],
    category: t("نموذج قاعة", "Sample layout"),
  }));
  const specialisms = [
    {
      course: courses[0],
      intro: t(
        "تدريب الفرق على تنظيم البيانات في إكسل وبناء تقارير دورية يمكن تحديثها عند وصول أرقام جديدة.",
        "Helping teams organise Excel data and build recurring reports they can update as new figures arrive.",
      ),
    },
    {
      course: courses[1],
      intro: t(
        "تصميم تمارين محادثة فردية تناسب مستوى المتعلّم والمواقف التي يستخدم فيها الإنجليزية يوميًا.",
        "Designing one-to-one speaking exercises around the learner’s level and the situations where they use English.",
      ),
    },
    {
      course: courses[2],
      intro: t(
        "شرح الدورة المحاسبية من خلال فواتير ومشتريات ومبيعات افتراضية لمشروع صغير.",
        "Teaching the accounting cycle using sample invoices, purchases and sales from a small business.",
      ),
    },
    {
      course: courses[7],
      intro: t(
        "التدريب على اختيار وسائل الوقاية وفحص وصلات اللحام في الورشة.",
        "Guiding learners through protective equipment selection and weld inspection in a workshop.",
      ),
    },
    {
      course: courses[9],
      intro: t(
        "تحليل أداء الفرق وتصميم خطط تدريب تعالج احتياجات محدّدة في بيئة العمل.",
        "Assessing team performance and designing training plans for specific workplace needs.",
      ),
    },
  ];
  const experts: Entry[] = specialisms.map(({ course, intro }) => ({
    id: "experts/" + course.img,
    img: course.img,
    name: t("مدرّب في مجال ", "Trainer in ") + course.category,
    intro,
    category: course.category,
    group: "experts",
    items: course.items,
    target: course.id,
  }));
  const project: Entry = {
    id: "projects/food-for-training",
    name: t("المساعدات الغذائية مقابل التدريب", "Food Assistance for Training"),
    img: "business",
    group: "projects",
    category: t("التمكين الاقتصادي", "Economic empowerment"),
    date: "2023",
    intro: t(
      "جمع المشروع بين المساعدات الغذائية والتأهيل المهني، وشمل 21 برنامجًا تدريبيًا في 20 مديرية موزعة على ست محافظات يمنية.",
      "The project combined food assistance and vocational skills, covering 21 training programmes in 20 districts across six Yemeni governorates.",
    ),
    items: t(
      "التدريب المهني|التنمية|التمكين الاقتصادي|بناء القدرات",
      "Vocational training|Development|Economic empowerment|Capacity building",
    ).split("|"),
    target: t(
      "3,800 مستفيد ومستفيدة في المناطق المستهدفة",
      "3,800 participants in the targeted areas",
    ),
  };
  const insight = t("مقالات معرفية", "Insights");
  const articles: Entry[] = [
    {
      id: "news/work",
      img: "welding",
      group: "news",
      name: t(
        "التأهيل المهني يصل إلى 20 مديرية يمنية",
        "Vocational training across 20 Yemeni districts",
      ),
      category: t("مشاريع وفعاليات", "Projects and events"),
      intro: t(
        "استفاد 3,800 شخص من مشروع المساعدات الغذائية مقابل التدريب خلال عام 2023.",
        "In 2023, the Food Assistance for Training project reached 3,800 people.",
      ),
      items: [
        t(
          "جمع المشروع بين تلبية احتياجات الأسر من الغذاء وإتاحة الفرصة للمشاركين لتعلّم حرفة يمكنهم الاستفادة منها في العمل.",
          "The project paired food assistance for families with opportunities for participants to learn a trade they could use at work.",
        ),
        t(
          "تواصل التدريب على مدى 44 يومًا. وفي الحفل الختامي عرض المشاركون نماذج من إنتاجهم الحرفي في بازار خصّص لأعمالهم.",
          "Training ran for 44 days. The closing event included a market where participants exhibited crafts they made during the programme.",
        ),
        t(
          "شملت أنشطة المشروع 21 برنامجًا للتدريب المهني في 20 مديرية، وتوزّعت على ست محافظات يمنية هي عدن ولحج وتعز والحديدة وحضرموت ومأرب.",
          "The project covered 21 vocational training programmes in 20 districts across six governorates of Yemen. Activities took place in Aden, Lahj, Taiz, Al Hudaydah, Hadhramaut and Marib.",
        ),
      ],
      target: project.id,
      date: t("مارس 2023", "March 2023"),
    },
    {
      id: "news/language",
      img: "online",
      group: "news",
      name: t(
        "كيف تستفيد من دروس الإنجليزية الفردية؟",
        "Making the most of one-to-one English lessons",
      ),
      category: t("أنشطة الدورات", "Course activities"),
      intro: t(
        "تضمّ دروس الإنجليزية الفردية 12 جلسة مباشرة شهريًا. إليك خطة مقترحة لاستثمارها في الاستعداد لمقابلة عمل.",
        "Private English tuition includes 12 live lessons a month. Here is one way to use them to prepare for a job interview.",
      ),
      items: [
        t(
          "قبل الدرس الأول، سجّل إجابة قصيرة عن سؤال «حدّثني عن نفسك». استمع إليها ودوّن المواضع التي توقّفت فيها بحثًا عن كلمة. احتفظ بالتسجيل إلى نهاية الشهر.",
          "Before your first lesson, record a short answer to “Tell me about yourself.” Listen for places where you paused to find a word. Keep the recording until the end of the month.",
        ),
        t(
          "خصّص الجلسات الثلاث الأولى للتعريف بنفسك وشرح خبرتك. اختر مع مدرّبك عبارات يسهل عليك استخدامها، وجرّب وصف مهمة واحدة أنجزتها بدل سرد مسمّيات وظيفية.",
          "Use the first three sessions to introduce yourself and explain your experience. Choose expressions that feel natural with your tutor and describe one task you completed instead of listing job titles.",
        ),
        t(
          "في الجلسات من الرابعة إلى التاسعة، تدرّب على سرد مواقف من عملك أو دراستك. ما المشكلة التي واجهتك؟ ماذا فعلت؟ وماذا تغيّر بعدها؟ اطلب من المدرّب أن يغيّر صيغة السؤال في كل مرة.",
          "In lessons four to nine, tell short stories from work or study. What problem did you face? What did you do? What changed as a result? Ask your tutor to vary the wording each time.",
        ),
        t(
          "اختم بثلاث مقابلات تجريبية من دون قراءة الإجابات. سجّل التعريف بنفسك مرة أخرى وقارنه بالتسجيل الأول. اختر موضعًا تحسّن فيه وضوحك وموضعًا يحتاج إلى مزيد من التدريب.",
          "Finish with three mock interviews without reading from a script. Record your introduction again and compare it with your first attempt. Identify one improvement in clarity and one point to practise next.",
        ),
      ],
      target: "training/english",
    },
    {
      id: "news/data",
      img: "excel",
      group: "news",
      name: t("من جدول إكسل إلى قرار واضح", "From spreadsheet to decision"),
      category: insight,
      intro: t(
        "في سجلّين للحضور، تكرّر الغياب ست مرات في كل دورة. هل تحتاج الدورتان إلى القدر نفسه من المتابعة؟",
        "Two courses each recorded six absences. Do they need the same level of follow-up?",
      ),
      items: [
        t(
          "تخيّل أن الدورة الأولى تضم عشرة متدرّبين، والثانية ثلاثين، وأن كل دورة عقدت ثلاث جلسات. في الأولى نتوقّع 30 حالة حضور، وفي الثانية 90 حالة.",
          "Imagine the first course has ten learners and the second has thirty. Each course ran three sessions. That gives 30 expected attendances for the first course and 90 for the second.",
        ),
        t(
          "قسمة عدد حالات الغياب على عدد مرات الحضور المتوقّعة تعطي نسبة غياب 20٪ في الدورة الأولى، ونحو 6.7٪ في الثانية. تساوى العدد واختلفت دلالته.",
          "Divide absences by expected attendances. The first course has an absence rate of 20% and the second about 6.7%. The same count tells two different stories.",
        ),
        t(
          "لتطبيق ذلك في إكسل، خصّص صفًا لكل متدرّب في كل جلسة مطلوبة منه. أضف اسم الدورة وتاريخ الجلسة ورمز المتدرّب وعمودًا للغياب. اكتب 1 للغائب و0 للحاضر، وراجع الخانات الفارغة قبل الحساب.",
          "In Excel, create one row per learner for each session they were expected to attend. Include the course, date, learner ID and an absence column. Enter 1 for absent and 0 for present. Check any blanks before calculating.",
        ),
        t(
          "أنشئ جدولًا محوريًا وضع اسم الدورة في الصفوف. اختر متوسّط عمود الغياب ضمن القيم واعرضه كنسبة مئوية. بعدها أضف تاريخ الجلسة لتعرف إن كان الغياب يتركّز في يوم محدّد قبل اقتراح تغيير الموعد.",
          "Create a pivot table with course names in rows. Average the absence column in the values area and format it as a percentage. Add the session date to see whether absences cluster on one day before suggesting a schedule change.",
        ),
      ],
      target: "training/excel",
    },
    {
      id: "news/academy",
      img: "laptop",
      group: "news",
      name: t(
        "التعلّم عن بُعد في برامج الأكاديمية",
        "Remote study at the Academy",
      ),
      category: t("أخبار الأكاديمية", "Academy news"),
      intro: t(
        "أعلنت الأكاديمية عن دبلوم المحاسبة عبر زوم ودروس فردية في اللغة الإنجليزية للدراسة من المنزل.",
        "The Academy has advertised an accounting diploma on Zoom and one-to-one English lessons for learners studying from home.",
      ),
      items: [
        t(
          "يتيح دبلوم المحاسبة حضور الجلسات عبر زوم مع مرونة في الوقت. إذا كنت توفّق بين عملك والدراسة، فاستفسر عن مواعيد اللقاءات والوقت اللازم للتطبيق بين الجلسات.",
          "The accounting diploma offers flexible scheduling on Zoom. If you are balancing work and study, ask about meeting times and how much time to set aside for practice between sessions.",
        ),
        t(
          "أمّا دروس الإنجليزية فتضمّ 12 جلسة فردية مباشرة شهريًا، مع مواد تعليمية وتمارين تفاعلية ومتابعة من المدرّب. يمكنك بدء النقاش معه بموقف محدّد تحتاج فيه إلى استخدام اللغة.",
          "English tuition includes 12 live one-to-one lessons a month, learning materials, interactive exercises and tutor feedback. Start by discussing one situation where you need to use English.",
        ),
        t(
          "قبل الالتحاق، تواصل مع الأكاديمية لتأكيد توفّر البرنامج ومواعيده ومتطلّبات المشاركة من جهازك.",
          "Before enrolling, contact the Academy to confirm availability, dates and device requirements.",
        ),
      ],
      target: "learning",
    },
    {
      id: "news/ledger",
      img: "accounts",
      group: "news",
      name: t(
        "لماذا يختلف الربح عن رصيد الصندوق؟",
        "Why profit and cash can differ",
      ),
      category: insight,
      intro: t(
        "قد تنهي شهرًا مربحًا وتجد أن النقد المتاح لا يكفي لتغطية مصروف الغد. لفهم السبب، تتبّع موعد البيع وموعد التحصيل.",
        "A profitable month can still leave you short of cash for tomorrow’s bills. The difference often comes down to when you sell and when you collect.",
      ),
      items: [
        t(
          "لنفترض أن ورشة بدأت الشهر وفي صندوقها 100 وحدة نقدية. اشترت مواد بقيمة 60 نقدًا، واستخدمتها كلها في طلبية سلّمتها للعميل مقابل 90. اتّفق الطرفان على السداد الشهر المقبل.",
          "Suppose a workshop starts the month with 100 in cash. It pays 60 for materials, uses them all on a single order and delivers it for 90. The customer will pay next month.",
        ),
        t(
          "وفق أساس الاستحقاق، تسجّل الورشة إيرادًا قدره 90 عند تسليم الطلبية وتكلفة قدرها 60. يبلغ مجمل الربح 30 وحدة، حتى لو لم يدفع العميل بعد.",
          "Under accrual accounting, the workshop recognises revenue of 90 on delivery and a cost of 60. Gross profit is 30 even though the customer has yet to pay.",
        ),
        t(
          "أمّا الصندوق ففيه 40 وحدة فقط. خرجت منه 60 لشراء المواد وبقيت قيمة الفاتورة ضمن المبالغ المستحقّة على العملاء. عند التحصيل يرتفع رصيد الصندوق إلى 130 وتُقفل الفاتورة من دون تسجيل إيراد جديد.",
          "Only 40 remains in cash because 60 went towards materials. The invoice sits in accounts receivable. When the customer pays, cash rises to 130 and the invoice clears without creating new revenue.",
        ),
        t(
          "جرّب إعداد قائمة بالفواتير غير المحصّلة وتواريخ استحقاقها. ضع بجانبها تواريخ سداد التزاماتك. إذا حلّ موعد الدفع قبل التحصيل، فستعرف متى تحتاج إلى سيولة وكم تحتاج منها.",
          "List unpaid invoices and their due dates alongside the dates when your own bills fall due. If a bill comes first, you can work out when you will need cash and how much.",
        ),
      ],
      target: "training/accounts",
    },
    {
      id: "news/pricing",
      img: "sewing",
      group: "news",
      name: t(
        "كيف تُسعّر أول طلبية خياطة؟",
        "How to price your first sewing order",
      ),
      category: insight,
      intro: t(
        "قبل أن تعرض سعرًا على العميل، احسب قيمة وقتك ونصيب القطعة من تكاليف الورشة إلى جانب القماش والخيط.",
        "Before quoting a price, include your time and a share of workshop costs alongside fabric and thread.",
      ),
      items: [
        t(
          "ابدأ بقطعة تجريبية وسجّل ما استهلكته من مواد، بما في ذلك ما يتبقى من القص ولا يمكن استخدامه. احسب الوقت من أخذ القياسات حتى الكيّ والتغليف.",
          "Make a sample and note how much material it takes, including offcuts you cannot reuse. Time the work from taking measurements to pressing and packing.",
        ),
        t(
          "لنفترض أن المواد تكلّف 8 وحدات نقدية للقطعة، وأن خياطتها تستغرق ساعتين بقيمة 3 وحدات للساعة. تصبح التكلفة المباشرة 14 وحدة.",
          "Suppose materials cost 8 per piece and the work takes two hours at 3 per hour. That gives a direct cost of 14.",
        ),
        t(
          "إذا بلغت مصروفات الورشة الثابتة 120 وحدة شهريًا وتوقّعت بيع 30 قطعة متماثلة، تتحمّل كل قطعة 4 وحدات إضافية. تصبح التكلفة التقديرية للقطعة 18 وحدة.",
          "If the workshop has monthly fixed costs of 120 and you expect to sell 30 identical pieces, each piece needs to cover another 4. Estimated cost per piece is now 18.",
        ),
        t(
          "اختبر ما يحدث لو بعت 20 قطعة فقط. سيرتفع نصيب القطعة من التكاليف الثابتة إلى 6 وحدات، ويصبح إجمالي تكلفتها 20. قارن الحالتين قبل تحديد سعر البيع، واتّفق مع العميل على تكلفة التعديلات والتوصيل.",
          "Try the calculation with only 20 sales. Fixed costs per piece rise to 6, bringing the cost to 20. Compare both scenarios before setting a price and agree on charges for alterations and delivery with the customer.",
        ),
      ],
      target: "training/business",
    },
    {
      id: "news/team",
      img: "meeting",
      group: "news",
      name: t(
        "متى يحتاج فريقك إلى تدريب؟",
        "When does your team need training?",
      ),
      category: insight,
      intro: t(
        "يتأخّر التقرير الشهري كل مرة. هل تنظم ورشة في إعداد التقارير أم تغيّر طريقة جمع البيانات؟ ابدأ بمراجعة تقرير واحد.",
        "The monthly report keeps arriving late. Should you run a writing workshop or change how the data is collected? Start by tracing one report.",
      ),
      items: [
        t(
          "اطلب من الفريق تسجيل وقت وصول البيانات، وبدء إعداد المسوّدة، وإرسالها للمراجعة، واعتمادها. حدّد أين استغرق الانتظار أطول وقت.",
          "Ask the team to record when the data arrived, when drafting began, when the draft went for review and when it was approved. Find the longest wait.",
        ),
        t(
          "إذا كانت الأرقام تصل بعد الموعد المتّفق عليه، فجرّب تحديد مسؤول عن كل مصدر للبيانات وموعد واضح لتسليمها. راقب أثر هذا التغيير في التقرير التالي.",
          "If figures arrive late, give each data source a named contact and a clear deadline. Check what changes in the next reporting cycle.",
        ),
        t(
          "إذا وصلت البيانات في وقتها وتكرّر إرجاع المسوّدة بسبب أخطاء في حساب النسب، فاطلب من الفريق تجربة الحساب على عيّنة صغيرة. ستعرف من خطوات الحل أي مهارة تحتاج إلى تدريب.",
          "If the figures arrive on time but reviewers keep finding errors in percentages, ask the team to repeat the calculation on a small sample. Their working will reveal the specific skill to practise.",
        ),
        t(
          "بعد التدريب، قارن عدد التصحيحات ومدة المراجعة في تقارير متقاربة في حجمها. اتّفق مع الفريق على المؤشّر الذي تريدون تحسينه قبل البدء لتعرفوا ما الذي تغيّر في العمل.",
          "Agree on a measure of success before training begins. Afterwards, compare corrections and review time across reports of similar size to see what changed at work.",
        ),
      ],
      target: "training/planning",
    },
  ];
  return {
    courses,
    services,
    equipment,
    venues,
    experts,
    project,
    articles,
    online,
    all: [
      ...courses,
      ...services,
      ...equipment,
      ...venues,
      ...experts,
      project,
      ...articles,
    ],
  };
}
export type Catalog = ReturnType<typeof catalog>;
