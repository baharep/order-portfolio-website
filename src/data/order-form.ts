// Questions for the "order a portfolio website" brief, in English and Persian.
// Add, remove or reorder questions here; the /order page renders them and builds the summary from them.

type Text = { en: string; fa: string };
// example: an optional web address shown small under the option as "like: …".
type Option = Text & { value: string; example?: string };

export type Field =
  | (Text & { id: string; type: "text" | "email" | "tel" | "url" | "textarea"; required?: boolean; hint?: Text })
  | (Text & { id: string; type: "radio" | "checkbox"; options: Option[]; hint?: Text })
  | (Text & { id: string; type: "palette"; options: (Option & { colors: string[] })[] })
  | (Text & { id: string; type: "font"; options: (Option & { family: string })[] })
  | (Text & { id: string; type: "colors" });

export interface Step extends Text {
  id: string;
  intro?: Text;
  fields: Field[];
}

const opt = (value: string, en: string, fa: string, example?: string): Option => ({ value, en, fa, example });

export const telegramUsername = "baharep92";

export const orderSteps: Step[] = [
  {
    id: "about",
    en: "About you",
    fa: "دربارهٔ شما",
    fields: [
      { id: "name", type: "text", en: "Full name", fa: "نام و نام خانوادگی", required: true },
      { id: "title", type: "text", en: "Profession or title", fa: "حرفه یا عنوان شغلی", hint: { en: "e.g. Architect, Dentist, Graphic designer", fa: "مثلاً معمار، دندان‌پزشک، طراح گرافیک" } },
      { id: "contact", type: "text", en: "Telegram ID, phone or email", fa: "آیدی تلگرام، شماره یا ایمیل", required: true },
      { id: "location", type: "text", en: "City and country", fa: "شهر و کشور" },
      { id: "bio", type: "textarea", en: "Introduce yourself in a few sentences", fa: "خودتان را در چند جمله معرفی کنید", hint: { en: "What you do, what you care about, what makes you different.", fa: "چه کاری می‌کنید، به چه چیزی اهمیت می‌دهید و چه چیزی شما را متمایز می‌کند." } },
      { id: "links", type: "textarea", en: "Links to your profiles or current website", fa: "لینک پروفایل‌ها یا وب‌سایت فعلی", hint: { en: "LinkedIn, Instagram, Behance, GitHub, …", fa: "لینکدین، اینستاگرام، بیهنس، گیت‌هاب و …" } },
    ],
  },
  {
    id: "goal",
    en: "Goal and audience",
    fa: "هدف و مخاطب",
    fields: [
      {
        id: "purpose",
        type: "checkbox",
        en: "What is the website for?",
        fa: "وب‌سایت برای چه هدفی است؟",
        options: [
          opt("job", "Finding a job", "پیدا کردن شغل"),
          opt("clients", "Attracting clients", "جذب مشتری"),
          opt("academic", "Academic or research profile", "رزومهٔ علمی و پژوهشی"),
          opt("showcase", "Showing my creative work", "نمایش کارهای هنری و خلاقانه"),
          opt("brand", "Building my personal brand", "ساختن برند شخصی"),
        ],
      },
      { id: "audience", type: "text", en: "Who should see it?", fa: "چه کسانی باید آن را ببینند؟", hint: { en: "e.g. employers abroad, patients, galleries", fa: "مثلاً کارفرمایان خارجی، بیماران، گالری‌ها" } },
      {
        id: "feeling",
        type: "checkbox",
        en: "How should visitors feel about you? (pick up to three)",
        fa: "بازدیدکننده چه حسی از شما بگیرد؟ (حداکثر سه مورد)",
        options: [
          opt("professional", "Professional", "حرفه‌ای"),
          opt("creative", "Creative", "خلاق"),
          opt("minimal", "Minimal", "مینیمال"),
          opt("warm", "Warm and friendly", "گرم و صمیمی"),
          opt("bold", "Bold", "جسور"),
          opt("elegant", "Elegant", "شیک و ظریف"),
          opt("technical", "Technical", "فنی"),
          opt("playful", "Playful", "شاد و بازیگوش"),
        ],
      },
    ],
  },
  {
    id: "content",
    en: "Sections and content",
    fa: "بخش‌ها و محتوا",
    fields: [
      {
        id: "sections",
        type: "checkbox",
        en: "Which sections do you want?",
        fa: "چه بخش‌هایی می‌خواهید؟",
        options: [
          opt("about", "About me", "دربارهٔ من"),
          opt("education", "Education", "تحصیلات"),
          opt("experience", "Work experience", "سوابق کاری"),
          opt("projects", "Projects / portfolio", "پروژه‌ها و نمونه‌کارها"),
          opt("skills", "Skills", "مهارت‌ها"),
          opt("services", "Services and prices", "خدمات و تعرفه‌ها"),
          opt("testimonials", "Testimonials", "نظر مشتریان"),
          opt("awards", "Awards and certificates", "جوایز و گواهی‌نامه‌ها"),
          opt("publications", "Publications", "مقالات و انتشارات"),
          opt("hobbies", "Hobbies", "سرگرمی‌ها"),
          opt("resume", "Downloadable resume", "دانلود رزومه"),
          opt("contact", "Contact", "تماس"),
          opt("assistant", "AI assistant that answers questions about you", "دستیار هوشمند که به سؤالات دربارهٔ شما پاسخ می‌دهد"),
        ],
      },
      { id: "contentNotes", type: "textarea", en: "Anything specific for these sections?", fa: "نکتهٔ خاصی برای این بخش‌ها دارید؟", hint: { en: "Projects to highlight, things to leave out, the order you prefer.", fa: "پروژه‌هایی که باید برجسته شوند، چیزهایی که نباشند، ترتیب دلخواه." } },
      {
        id: "language",
        type: "radio",
        en: "Website language",
        fa: "زبان وب‌سایت",
        options: [opt("en", "English", "انگلیسی"), opt("fa", "Persian", "فارسی"), opt("both", "Both", "هر دو")],
      },
    ],
  },
  {
    id: "files",
    en: "Photos and files",
    fa: "عکس‌ها و فایل‌ها",
    intro: {
      en: "You will send these in the Telegram chat after the form. Tick what you can send.",
      fa: "این‌ها را بعد از فرم در چت تلگرام می‌فرستید. مواردی را که می‌توانید بفرستید علامت بزنید.",
    },
    fields: [
      {
        id: "materials",
        type: "checkbox",
        en: "I will send",
        fa: "می‌فرستم",
        hint: {
          en: "Send photos as files (not compressed) so they stay sharp.",
          fa: "عکس‌ها را به‌صورت فایل (بدون فشرده‌سازی) بفرستید تا کیفیتشان حفظ شود.",
        },
        options: [
          opt("portrait", "A clear portrait photo, natural light, waist up", "یک عکس پرتره واضح با نور طبیعی، از کمر به بالا"),
          opt("photos", "2–5 more photos (work, events, hobbies)", "۲ تا ۵ عکس دیگر (کار، رویدادها، سرگرمی‌ها)"),
          opt("resume", "My resume (PDF or Word)", "رزومه (PDF یا Word)"),
          opt("logos", "Logos of companies, schools or projects", "لوگوی شرکت‌ها، دانشگاه‌ها یا پروژه‌ها"),
          opt("screens", "Screenshots or images of my work", "تصویر یا اسکرین‌شات از کارهایم"),
          opt("brand", "My existing logo or brand colors", "لوگو یا رنگ‌های برند فعلی‌ام"),
        ],
      },
    ],
  },
  {
    id: "colors",
    en: "Colors",
    fa: "رنگ‌ها",
    fields: [
      {
        id: "palette",
        type: "palette",
        en: "Pick the palette closest to your taste",
        fa: "پالتی را که به سلیقه‌تان نزدیک‌تر است انتخاب کنید",
        options: [
          { ...opt("sky-lemon", "Sky and lemon", "آبی آسمانی و لیمویی"), colors: ["#f6fbfe", "#15648a", "#a6daf2", "#fff44f"] },
          { ...opt("ocean", "Deep ocean", "اقیانوس"), colors: ["#f1f6f9", "#0b3954", "#087e8b", "#bfd7ea"] },
          { ...opt("forest", "Forest and sage", "جنگل و مریم‌گلی"), colors: ["#f4f6f1", "#2f4a3a", "#87a878", "#d9c9a3"] },
          { ...opt("sunset", "Sunset", "غروب"), colors: ["#fff6ef", "#7a2e1d", "#e07a4f", "#f6c28b"] },
          { ...opt("navy-gold", "Navy and gold", "سرمه‌ای و طلایی"), colors: ["#f7f6f2", "#14213d", "#2c3e66", "#d4a843"] },
          { ...opt("lavender", "Lavender", "اسطوخودوسی"), colors: ["#f8f6fc", "#3d2c63", "#9b87c9", "#e6ddf5"] },
          { ...opt("rose", "Rose and clay", "صورتی و کرم"), colors: ["#fdf6f5", "#5c2a33", "#d98f97", "#f1d3c9"] },
          { ...opt("mono", "Black and white", "سیاه و سفید"), colors: ["#ffffff", "#111111", "#6b6b6b", "#e6e6e6"] },
        ],
      },
      { id: "customColors", type: "colors", en: "Or choose your own colors", fa: "یا رنگ‌های خودتان را انتخاب کنید" },
      { id: "avoidColors", type: "text", en: "Colors you do not want", fa: "رنگ‌هایی که نمی‌خواهید" },
      {
        id: "theme",
        type: "radio",
        en: "Light or dark background?",
        fa: "پس‌زمینهٔ روشن یا تیره؟",
        options: [opt("light", "Light", "روشن"), opt("dark", "Dark", "تیره"), opt("either", "Either is fine", "فرقی نمی‌کند")],
      },
    ],
  },
  {
    id: "type",
    en: "Fonts and logo",
    fa: "فونت و لوگو",
    fields: [
      {
        id: "font",
        type: "font",
        en: "Which heading style do you like?",
        fa: "کدام سبک تیتر را می‌پسندید؟",
        options: [
          { ...opt("soft-serif", "Soft serif", "سریف نرم"), family: "'Fraunces Variable', Georgia, serif" },
          { ...opt("classic-serif", "Classic serif", "سریف کلاسیک"), family: "Georgia, 'Times New Roman', serif" },
          { ...opt("modern-sans", "Modern sans", "مدرن بدون سریف"), family: "'Manrope Variable', 'Segoe UI', sans-serif" },
          { ...opt("technical", "Technical mono", "فنی و تایپی"), family: "ui-monospace, Consolas, 'Courier New', monospace" },
        ],
      },
      {
        id: "logo",
        type: "radio",
        en: "Logo",
        fa: "لوگو",
        options: [
          opt("signature", "My name as a signature", "نام من به‌صورت امضا"),
          opt("monogram", "Initials monogram", "مونوگرام حروف اول نام"),
          opt("existing", "I already have a logo", "لوگو دارم"),
          opt("none", "Just my name in text", "فقط نام من به‌صورت متن"),
        ],
      },
    ],
  },
  {
    id: "details",
    en: "References and timing",
    fa: "نمونه‌ها و زمان‌بندی",
    fields: [
      { id: "likes", type: "textarea", en: "Websites you like, and why", fa: "وب‌سایت‌هایی که دوست دارید و دلیلش" },
      { id: "dislikes", type: "textarea", en: "Anything you do not want on your site", fa: "چیزهایی که نمی‌خواهید در سایتتان باشد" },
      {
        id: "domain",
        type: "radio",
        en: "Domain (web address)",
        fa: "دامنه (آدرس سایت)",
        options: [
          opt("have", "I have one", "دارم"),
          opt("need", "I need help getting one", "برای گرفتنش کمک می‌خواهم"),
          opt("vercel", "vercel.app domain", "دامنه‌ی vercel.app", "baharemampour.vercel.app"),
        ],
      },
      { id: "deadline", type: "text", en: "When do you need it?", fa: "تا چه زمانی لازم دارید؟" },
      { id: "notes", type: "textarea", en: "Anything else?", fa: "نکتهٔ دیگری هست؟" },
    ],
  },
];
