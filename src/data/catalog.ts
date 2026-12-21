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
    "Digital skills|English|Business & accounting|Health|Leadership & planning|Entrepreneurship|Vocational training|Personal skills|Capacity building",
  ).split("|");
  const course = t("دورة", "Course"),
    diploma = t("دبلوم", "Diploma"),
    online = t("عن بُعد", "Online"),
    onsite = t("حضوري", "On campus"),
    interest = t("تسجيل اهتمام", "Register interest"),
    inquiry = t("للاستفسار", "Enquiries");
  const courses: Entry[] = [
    [
      "excel",
      0,
      t("الإكسل المتقدم", "Advanced Excel"),
      t(
        "حوّل جداول البيانات إلى تقارير تفاعلية تساعدك على فهم الأداء واتخاذ القرار.",
        "Turn raw spreadsheets into interactive reports that guide your decisions.",
      ),
      t(
        "تنظيف البيانات والتحقق منها|الدوال الشرطية ودوال البحث|الجداول المحورية ولوحات المؤشرات",
        "Data cleaning and validation|Conditional formulas and lookups|Pivot tables and dashboards",
      ),
      t(
        "العاملون في التحليل والإدارة والمالية",
        "Analysts, administrators and finance teams",
      ),
      t(
        "معرفة أساسيات Excel وجهاز عليه البرنامج",
        "Basic Excel skills and a device running Excel",
      ),
    ],
    [
      "english",
      1,
      t("دروس خصوصية في اللغة الإنجليزية", "Private English lessons"),
      t(
        "تدرّب على المحادثة في مواقف من حياتك اليومية وعملك، مع شرح فردي ومتابعة لتقدمك.",
        "Practise speaking in everyday and workplace situations with individual guidance and feedback.",
      ),
      t(
        "تحديد المستوى والأهداف|الاستماع والنطق|القراءة والكتابة والمحادثة",
        "Level and goals|Listening and pronunciation|Reading, writing and speaking",
      ),
      t(
        "الراغبون في تطوير لغتهم بوتيرة فردية",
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
        "تتبّع حركة الأموال من تسجيل العملية اليومية حتى إعداد القوائم المالية وقراءتها.",
        "Follow money from daily journal entries to preparing and interpreting financial statements.",
      ),
      t(
        "المعادلة المحاسبية|القيود ودفتر الأستاذ|ميزان المراجعة والقوائم المالية",
        "Accounting equation|Journals and ledgers|Trial balance and financial statements",
      ),
      t(
        "المبتدئون وأصحاب المشاريع الصغيرة",
        "Beginners and small business owners",
      ),
      t(
        "أساسيات الحساب وجهاز يدعم Zoom",
        "Basic arithmetic and a Zoom-compatible device",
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
        "إدارة الملفات|معالجة النصوص|العروض والجداول",
        "File management|Word processing|Presentations and spreadsheets",
      ),
      t("المبتدئون والباحثون عن عمل", "Beginners and job seekers"),
    ],
    [
      "firstaid",
      3,
      t("الإسعافات الأولية وأسس التمريض", "First aid and nursing basics"),
      t(
        "تعرّف على دور المسعف وحدود التدخل الآمن من خلال محاكاة بإشراف مختص.",
        "Explore the role and limits of first aid through supervised simulations.",
      ),
      t(
        "سلامة المكان|طلب المساعدة|مبادئ الرعاية الأولية",
        "Scene safety|Calling for help|Basic care principles",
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
        "صياغة الأهداف|تفويض المهام|مراجعة الأداء",
        "Setting goals|Delegation|Performance reviews",
      ),
      t("قادة الفرق والمشرفون", "Team leads and supervisors"),
    ],
    [
      "business",
      5,
      t("إدارة المشاريع الصغيرة", "Small business management"),
      t(
        "اختبر فكرة منتجك مع العملاء قبل الاستثمار في تنفيذه.",
        "Test a product idea with customers before investing in production.",
      ),
      t(
        "دراسة العميل|حساب التكلفة|التسعير والتسويق",
        "Customer research|Costing|Pricing and marketing",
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
        "الوقاية المهنية|تجهيز المواد|فحص الوصلات",
        "Workplace safety|Material preparation|Joint inspection",
      ),
      t("الراغبون في تعلم حرفة", "Adults exploring skilled trades"),
      t(
        "تُحدّد اشتراطات السلامة قبل المشاركة",
        "Safety requirements are confirmed before attendance",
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
        "تحليل الجمهور|بناء الحجة|إدارة الحوار",
        "Audience analysis|Building an argument|Facilitation",
      ),
      t("الطلاب والمهنيون", "Students and professionals"),
    ],
    [
      "planning",
      8,
      t("تقييم الاحتياجات التدريبية", "Training needs assessment"),
      t(
        "اربط فجوات الأداء بخطة تطوير تتناسب مع احتياجات المؤسسة.",
        "Link performance gaps to a development plan tailored to the organisation.",
      ),
      t(
        "المقابلات|تحليل الفجوات|ترتيب الأولويات",
        "Interviews|Gap analysis|Prioritisation",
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
        "من تحديات الأداء اليومية إلى برنامج مخصص يدرّب الفريق على مهام عمله ويقيس ما تغيّر بعد التطبيق.",
        "Build a programme around real tasks and measure what changes when teams apply their training.",
      ),
      t(
        "المنظمات المحلية والدولية والجهات الممولة وشركات القطاع الخاص",
        "Local and international organisations, donors and companies",
      ),
      t(
        "تحديد الفجوات مع مديري الفرق|تصميم مسار إداري أو قيادي|تأهيل الكوادر بورش تطبيقية|متابعة الأداء وقياس النتائج",
        "Identify gaps with team leads|Design a management or leadership pathway|Facilitate practical workshops|Follow up and measure performance",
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
        "دراسة الطلب المحلي على الحرف|تحديد مسارات التأهيل كالخياطة والأعمال الفنية|التدريب الميداني بإشراف مهني|تقدير التكلفة وتسويق المنتج",
        "Study local demand for trades|Select skills such as tailoring and technical work|Supervise field practice|Cost and market the product",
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
        "المنظمات وفرق التوريد ومنسقو الفعاليات",
        "NGOs, procurement teams and event coordinators",
      ),
      t(
        "تخطيط الاحتياج والتوريد|جدولة النقل والتسليم|تجهيز الموقع وتنظيم الفعالية|متابعة التنفيذ والإغلاق",
        "Plan supplies and procurement|Schedule transport and delivery|Set up and run the event|Monitor delivery and close out",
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
        "دراسة المنطقة وأعداد المستفيدين وإمكانية الوصول|معاينة الموقع والتحقق من السلامة والطاقة|توفير الأثاث والأجهزة والاتصال|تنسيق الإمداد وتشغيل الجلسات ميدانيًا|متابعة الجاهزية وتسليم الموقع",
        "Assess location, group size and access|Survey safety and power|Install furniture, devices and connectivity|Coordinate supplies and sessions on site|Review readiness and hand back the site",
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
      "Core i5 | 8 GB RAM | SSD 256 GB",
    ],
    [
      "projector",
      t("جهاز عرض", "Projector"),
      t("أجهزة العرض", "Projection"),
      t(
        "عرض المواد التعليمية في قاعات التدريب",
        "Presenting course material in classrooms",
      ),
      "Full HD | HDMI | 3500 lm",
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
      t("كرسي بسطح للكتابة", "Tablet chair"),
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
  const experts: Entry[] = [0, 1, 2, 7, 9].map((i) => ({
    id: "experts/" + courses[i].img,
    img: courses[i].img,
    name: t("مدرّب في مجال ", "Trainer in ") + courses[i].category,
    intro:
      t("نموذج لملف تخصص تدريبي في مجال ", "Sample training profile in ") +
      courses[i].category,
    category: courses[i].category,
    group: "experts",
    items: courses[i].items,
    target: courses[i].id,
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
  const articles: Entry[] = [
    [
      "work",
      "welding",
      t(
        "التأهيل المهني يصل إلى 20 مديرية يمنية",
        "Vocational training across 20 Yemeni districts",
      ),
      t("مشاريع وفعاليات", "Projects and events"),
      project.intro,
      t(
        "شارك 3,800 مستفيد ومستفيدة في البرنامج خلال عام 2023. وتوزع نشاط التدريب على عدن ولحج وتعز والحديدة وحضرموت ومأرب.|يمثل الانتشار بين المحافظات جزءًا من تجربة الجمع بين دعم الاحتياجات الغذائية وتطوير مهارات يمكن توظيفها في العمل. وترتبط هذه النتائج بالمشروع وحده.",
        "In 2023, 3,800 people took part across Aden, Lahj, Taiz, Al Hudaydah, Hadhramaut and Marib.|The geographic reach illustrates how a project can address food needs while developing skills for work. The figures refer only to this project.",
      ),
    ],
    [
      "language",
      "online",
      t(
        "كيف تستفيد من دروس الإنجليزية الفردية؟",
        "Making the most of individual English lessons",
      ),
      t("أنشطة الدورات", "Course activities"),
      t(
        "يقترح إعلان دروس الإنجليزية مسارًا فرديًا من 12 جلسة مباشرة شهريًا. كيف توزّع أهدافك بينها؟",
        "The English course announcement describes 12 live sessions a month. How can you divide your goals across them?",
      ),
      t(
        "اختر موقفًا تتكرر فيه حاجتك للإنجليزية، مثل تقديم نفسك في مقابلة. سجّل إجابتك قبل الجلسة الأولى وحدد الكلمات التي يصعب عليك تذكّرها.|اطلب من المدرّب محاكاة اللقاء، وكرّر المحادثة بعد أسبوع وقارن التسجيلين من حيث وضوح الفكرة والتوقفات.",
        "Choose a situation such as a job interview. Record your introduction before the first session and identify words you struggle to recall.|Practise a mock interview with your tutor. Repeat a week later and compare the clarity and pauses in both recordings.",
      ),
    ],
    [
      "data",
      "excel",
      t("من جدول إكسل إلى قرار واضح", "From spreadsheet to decision"),
      t("مقالات معرفية", "Insights"),
      t(
        "تبدأ لوحة المؤشرات الجيدة بسؤال واحد يمكن الإجابة عنه بالبيانات المتاحة.",
        "A useful dashboard starts with one question the available data can answer.",
      ),
      t(
        "لنفرض أنك تحتاج إلى معرفة أي الدورات ترتفع فيها نسبة الغياب. وحّد أسماء الدورات أولًا وافصل تاريخ الجلسة عن اسم المتدرب.|استخدم جدولًا محوريًا لحساب عدد مرات الغياب بجانب عدد الجلسات لكل دورة. اعرض النسبة مع حجم المجموعة حتى لا تعطي العينة الصغيرة انطباعًا مضللًا.",
        "Suppose you need to identify courses with high absence rates. Standardise course names and separate session dates from learner names.|Use a pivot table to count absences alongside expected attendance. Show the rate with group size so small samples do not mislead.",
      ),
    ],
    [
      "academy",
      "accounts",
      t("التعلّم عن بُعد في برامج الأكاديمية", "Remote study at the Academy"),
      t("أخبار الأكاديمية", "Academy news"),
      t(
        "تعرض مواد الأكاديمية خيارين للتعلّم عن بُعد في المحاسبة واللغة الإنجليزية.",
        "Academy materials describe two remote pathways in accounting and English.",
      ),
      t(
        "يشير إعلان دبلوم المحاسبة إلى جلسات عبر زوم، بينما تركز دروس الإنجليزية على الشرح الفردي والمتابعة الشخصية.|يمكن للراغبين في أحد المسارين مراجعة المتطلبات وسؤال الأكاديمية عن الدفعة القادمة قبل اتخاذ قرار الالتحاق.",
        "The accounting diploma announcement refers to Zoom sessions. English lessons focus on individual tuition and personal feedback.|Learners can review each course and ask about the next intake before deciding whether to enrol.",
      ),
    ],
  ].map(([slug, img, name, category, intro, body], i) => ({
    id: "news/" + slug,
    img,
    name,
    category,
    intro,
    group: "news",
    items: body.split("|"),
    target: [
      "projects/food-for-training",
      "training/english",
      "training/excel",
      "learning",
    ][i],
    date: i === 0 ? t("عام النشاط 2023", "Activity year 2023") : undefined,
  }));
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
