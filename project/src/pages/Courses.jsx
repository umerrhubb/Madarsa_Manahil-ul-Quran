import { motion } from 'framer-motion'
import { BookOpen, Clock } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

const Courses = () => {
  const { t } = useLanguage()

  // Define the three courses directly
  const courses = [
    {
      name: "Qur'an with Tajwīd (Beginners)",
      duration: "3 months",
      desc: "Learn the foundational rules of Tajwīd and proper recitation for beginners."
    },
    {
      name: "Qur'an with Tajwīd (Intermediate)",
      duration: "4 months",
      desc: "Enhance your recitation with advanced Tajwīd rules and fluency training."
    },
    {
      name: "Hifz Program",
      duration: "12+ months",
      desc: "A guided memorization journey of the Qur’an with focus on accuracy and consistency."
    }
  ]

  const icons = ['📖', '📚', '🎓']

  return (
    <div className="page-container">
      <motion.div
        className="page-header"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1>{t('coursesTitle') || 'Our Courses'}</h1>
        <div className="header-decoration">
          <span className="decoration-line"></span>
          <span className="decoration-icon">✦</span>
          <span className="decoration-line"></span>
        </div>
      </motion.div>

      <div className="container">
        <div className="courses-grid">
          {courses.map((course, index) => (
            <motion.div
              key={index}
              className="course-card"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{
                y: -10,
                boxShadow: '0 25px 50px rgba(16, 185, 129, 0.2)',
              }}
            >
              <div className="course-icon">{icons[index]}</div>
              <h3 className="course-name">{course.name}</h3>
              <div className="course-duration">
                <Clock size={16} />
                <span>{course.duration}</span>
              </div>
              <p className="course-desc">{course.desc}</p>
              <motion.div
                className="course-glow"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            </motion.div>
          ))}
        </div>

        <motion.div
          className="course-info"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="info-card">
            <BookOpen size={40} className="info-icon" />
            <h3>Course Features</h3>
            <ul className="info-list">
              <li>One-on-one attention for each student</li>
              <li>Regular progress assessments</li>
              <li>Flexible class timings</li>
              <li>Online and in-person options</li>
              <li>Certificate upon completion</li>
            </ul>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Courses
