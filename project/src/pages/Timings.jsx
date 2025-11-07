import { motion } from 'framer-motion'
import { Clock, Calendar } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

const Timings = () => {
  const { t } = useLanguage()

  // ✅ Only 3 main classes with updated timings
  const schedule = [
    {
      class: "Qur'an with Tajwīd (Beginners)",
      time: '11:00 AM – 12:00 PM',
      days: 'Mon, Wed, Fri',
      icon: '📖'
    },
    {
      class: "Qur'an with Tajwīd (Intermediate)",
      time: '11:00 AM – 12:00 PM',
      days: 'Tue, Thu, Sat',
      icon: '🕌'
    },
    {
      class: 'Hifz Program',
      time: '6:00 PM – 7:30 PM',
      days: 'Daily (Mon–Sat)',
      icon: '🎓'
    }
  ]

  return (
    <div className="page-container">
      {/* Page Header */}
      <motion.div
        className="page-header"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1>{t('timingsTitle') || 'Class Timings'}</h1>
        <div className="header-decoration">
          <span className="decoration-line"></span>
          <span className="decoration-icon">✦</span>
          <span className="decoration-line"></span>
        </div>
      </motion.div>

      <div className="container">
        {/* Note */}
        <motion.div
          className="timings-note"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Clock size={24} />
          <p>
            All timings are flexible and may be adjusted based on student availability
            and time zones for online learners.
          </p>
        </motion.div>

        {/* Timings Table */}
        <div className="timings-table">
          <div className="table-header">
            <div className="header-cell">{t('class') || 'Class'}</div>
            <div className="header-cell">{t('time') || 'Time'}</div>
            <div className="header-cell">{t('days') || 'Days'}</div>
          </div>

          {schedule.map((item, index) => (
            <motion.div
              key={index}
              className="table-row"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ backgroundColor: 'var(--hover-bg)', scale: 1.02 }}
            >
              <div className="table-cell">
                <span className="cell-icon">{item.icon}</span>
                <span className="cell-text">{item.class}</span>
              </div>
              <div className="table-cell">
                <Clock size={18} />
                <span className="cell-text">{item.time}</span>
              </div>
              <div className="table-cell">
                <Calendar size={18} />
                <span className="cell-text">{item.days}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Special Arrangements */}
        <motion.div
          className="timings-footer"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="footer-card">
            <h3>Special Arrangements</h3>
            <ul>
              <li>Weekend-only classes available</li>
              <li>Flexible scheduling for international students</li>
              <li>Online and in-person learning options</li>
              <li>Female-only batches with female instructors</li>
              <li>Private one-on-one sessions on request</li>
            </ul>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Timings
