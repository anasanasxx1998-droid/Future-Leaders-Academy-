// Public route labels are shared by static generation, navigation and the form pages.
export const requestPages: Record<string, [string, string]> = {
  "request/training": ["التسجيل في الدورات والبرامج", "Course registration"],
  "request/general": ["استفسار عام", "General enquiry"],
  "request/capacity": ["طلب تدريب وبناء قدرات", "Training for organisations"],
  "request/equipment": ["طلب تأجير معدات وتجهيزات", "Equipment rental"],
  "request/venues": ["طلب قاعة وخدمات لوجستية", "Venues and logistics"],
  "request/centres": [
    "طلب تجهيز وتشغيل مركز تدريبي مؤقت",
    "Temporary training centre",
  ],
  "request/quote": ["طلب عرض سعر", "Request a quote"],
};
