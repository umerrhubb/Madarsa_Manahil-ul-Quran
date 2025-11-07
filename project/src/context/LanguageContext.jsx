import { createContext, useContext, useState } from 'react'

const LanguageContext = createContext()

export const translations = {
  en: {
    home: 'Home',
    about: 'About Us',
    courses: 'Courses',
    ustaad: 'About Ustaad',
    timings: 'Class Timings',
    admission: 'Admission',
    feedback: 'Feedback',
    contact: 'Contact Us',
    welcome: 'Welcome to Madrasa Manahil-ul-Qur\'an',
    subtitle: 'Springs of Qur\'anic Knowledge',
    aboutBtn: 'About Us',
    mission: 'Mission',
    vision: 'Vision',
    values: 'Values',
    missionText: 'To provide authentic Islamic education rooted in the Qur\'an and Sunnah, nurturing students with knowledge, character, and spiritual growth.',
    visionText: 'To become a leading institution that inspires a generation of knowledgeable, righteous Muslims who contribute positively to society.',
    valuesText: 'Excellence in teaching, commitment to Islamic values, respect for all students, and continuous spiritual development.',
    coursesTitle: 'Our Courses',
    coursesList: [
      { name: 'Qur\'an with Tajwīd', duration: '6-12 months', desc: 'Learn to recite the Qur\'an with proper pronunciation and rules' },
      { name: 'Hifz Program', duration: '2-4 years', desc: 'Complete memorization of the Holy Qur\'an with revision' },
      { name: 'Tafsir Studies', duration: '1-2 years', desc: 'Deep understanding of Qur\'anic interpretation and meanings' },
      { name: 'Fiqh (Islamic Jurisprudence)', duration: '1 year', desc: 'Learn the rulings of Islamic law and daily practices' },
      { name: 'Arabic Grammar', duration: '8-10 months', desc: 'Master classical Arabic to understand Islamic texts' },
      { name: 'Islamic Studies', duration: '1 year', desc: 'Comprehensive study of Islamic history, beliefs, and ethics' }
    ],
    ustaadTitle: 'About Our Teacher',
    admissionTitle: 'Admission Form',
    fullName: 'Full Name',
    age: 'Age',
    contactNumber: 'Contact Number',
    email: 'Email',
    selectCourse: 'Select Course',
    submit: 'Submit Application',
    feedbackTitle: 'Student Feedback',
    yourName: 'Your Name',
    rating: 'Rating',
    yourFeedback: 'Your Feedback',
    submitFeedback: 'Submit Feedback',
    contactTitle: 'Contact Us',
    phone: 'Phone',
    emailAddress: 'Email Address',
    location: 'Location',
    sendMessage: 'Send Message',
    yourMessage: 'Your Message',
    timingsTitle: 'Class Schedule',
    class: 'Class',
    time: 'Time',
    days: 'Days'
  },
  ur: {
    home: 'گھر',
    about: 'ہمارے بارے میں',
    courses: 'کورسز',
    ustaad: 'استاد کے بارے میں',
    timings: 'کلاس کے اوقات',
    admission: 'داخلہ',
    feedback: 'رائے',
    contact: 'رابطہ',
    welcome: 'مدرسہ منہل القرآن میں خوش آمدید',
    subtitle: 'قرآنی علم کے چشمے',
    aboutBtn: 'ہمارے بارے میں',
    mission: 'مشن',
    vision: 'وژن',
    values: 'اقدار',
    missionText: 'قرآن و سنت میں جڑے ہوئے مستند اسلامی تعلیم فراہم کرنا، طلباء کو علم، کردار اور روحانی ترقی سے آراستہ کرنا۔',
    visionText: 'ایک معروف ادارہ بننا جو علم والے، نیک مسلمانوں کی نسل کو متاثر کرے جو معاشرے میں مثبت کردار ادا کریں۔',
    valuesText: 'تدریس میں بہترین کارکردگی، اسلامی اقدار کے ساتھ عہد، تمام طلباء کا احترام، اور مسلسل روحانی ترقی۔',
    coursesTitle: 'ہمارے کورسز',
    coursesList: [
      { name: 'تجوید کے ساتھ قرآن', duration: '6-12 ماہ', desc: 'صحیح تلفظ اور اصولوں کے ساتھ قرآن پڑھنا سیکھیں' },
      { name: 'حفظ پروگرام', duration: '2-4 سال', desc: 'قرآن مجید کی مکمل حفظ اور نظرثانی' },
      { name: 'تفسیر کی تعلیم', duration: '1-2 سال', desc: 'قرآنی تشریح اور معانی کی گہری سمجھ' },
      { name: 'فقہ (اسلامی قانون)', duration: '1 سال', desc: 'اسلامی قانون اور روزمرہ کے احکام سیکھیں' },
      { name: 'عربی گرامر', duration: '8-10 ماہ', desc: 'اسلامی متون کو سمجھنے کے لیے کلاسیکی عربی میں مہارت حاصل کریں' },
      { name: 'اسلامیات', duration: '1 سال', desc: 'اسلامی تاریخ، عقائد اور اخلاقیات کا جامع مطالعہ' }
    ],
    ustaadTitle: 'ہمارے استاد کے بارے میں',
    admissionTitle: 'داخلہ فارم',
    fullName: 'پورا نام',
    age: 'عمر',
    contactNumber: 'رابطہ نمبر',
    email: 'ای میل',
    selectCourse: 'کورس منتخب کریں',
    submit: 'درخواست جمع کروائیں',
    feedbackTitle: 'طلباء کی رائے',
    yourName: 'آپ کا نام',
    rating: 'درجہ بندی',
    yourFeedback: 'آپ کی رائے',
    submitFeedback: 'رائے جمع کروائیں',
    contactTitle: 'رابطہ کریں',
    phone: 'فون',
    emailAddress: 'ای میل ایڈریس',
    location: 'مقام',
    sendMessage: 'پیغام بھیجیں',
    yourMessage: 'آپ کا پیغام',
    timingsTitle: 'کلاس کا شیڈول',
    class: 'کلاس',
    time: 'وقت',
    days: 'دن'
  },
  ar: {
    home: 'الرئيسية',
    about: 'عن المدرسة',
    courses: 'الدورات',
    ustaad: 'عن الأستاذ',
    timings: 'مواعيد الفصول',
    admission: 'التسجيل',
    feedback: 'التقييمات',
    contact: 'اتصل بنا',
    welcome: 'أهلاً بكم في مدرسة مناهل القرآن',
    subtitle: 'ينابيع العلم القرآني',
    aboutBtn: 'عن المدرسة',
    mission: 'الرسالة',
    vision: 'الرؤية',
    values: 'القيم',
    missionText: 'تقديم التعليم الإسلامي الأصيل المتجذر في القرآن والسنة، ورعاية الطلاب بالعلم والأخلاق والنمو الروحي.',
    visionText: 'أن نصبح مؤسسة رائدة تلهم جيلاً من المسلمين الصالحين الذين يساهمون إيجابياً في المجتمع.',
    valuesText: 'التميز في التدريس، والالتزام بالقيم الإسلامية، واحترام جميع الطلاب، والتطوير الروحي المستمر.',
    coursesTitle: 'دوراتنا',
    coursesList: [
      { name: 'القرآن مع التجويد', duration: '6-12 شهر', desc: 'تعلم تلاوة القرآن بالنطق الصحيح والقواعد' },
      { name: 'برنامج الحفظ', duration: '2-4 سنوات', desc: 'حفظ كامل للقرآن الكريم مع المراجعة' },
      { name: 'دراسات التفسير', duration: '1-2 سنة', desc: 'فهم عميق لتفسير القرآن ومعانيه' },
      { name: 'الفقه الإسلامي', duration: '1 سنة', desc: 'تعلم أحكام الشريعة الإسلامية والممارسات اليومية' },
      { name: 'النحو العربي', duration: '8-10 أشهر', desc: 'إتقان العربية الفصحى لفهم النصوص الإسلامية' },
      { name: 'الدراسات الإسلامية', duration: '1 سنة', desc: 'دراسة شاملة للتاريخ الإسلامي والعقيدة والأخلاق' }
    ],
    ustaadTitle: 'عن أستاذنا',
    admissionTitle: 'استمارة التسجيل',
    fullName: 'الاسم الكامل',
    age: 'العمر',
    contactNumber: 'رقم الاتصال',
    email: 'البريد الإلكتروني',
    selectCourse: 'اختر الدورة',
    submit: 'إرسال الطلب',
    feedbackTitle: 'آراء الطلاب',
    yourName: 'اسمك',
    rating: 'التقييم',
    yourFeedback: 'رأيك',
    submitFeedback: 'إرسال التقييم',
    contactTitle: 'اتصل بنا',
    phone: 'الهاتف',
    emailAddress: 'البريد الإلكتروني',
    location: 'الموقع',
    sendMessage: 'إرسال رسالة',
    yourMessage: 'رسالتك',
    timingsTitle: 'جدول الفصول',
    class: 'الفصل',
    time: 'الوقت',
    days: 'الأيام'
  }
}

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en')

  const t = (key) => {
    return translations[language][key] || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return context
}
