import { motion } from 'framer-motion'
import { Award, BookOpen, Users, Star, Phone, MapPin } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

const Ustaad = () => {
  const { t } = useLanguage()

  const qualifications = [
    { icon: <Award />, text: 'Certified Ḥāfiẓa — Osman Bin Affan Institute' },
    { icon: <BookOpen />, text: 'Ālima — Specialist in Qur’an, Ḥadīth & Fiqh' },
    { icon: <Users />, text: 'Taught Qur’an and Islamic studies in homes and schools' },
    { icon: <Star />, text: 'Skilled in Tajwīd, Fiqh, and character-building education' },
  ]

  return (
    <div className="page-container">
      <motion.div
        className="page-header"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1>{t('ustaadTitle') || 'Our Teacher'}</h1>
        <div className="header-decoration">
          <span className="decoration-line"></span>
          <span className="decoration-icon">✦</span>
          <span className="decoration-line"></span>
        </div>
      </motion.div>

      <div className="container">
        <div className="ustaad-content">
          <motion.div
            className="ustaad-image"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="image-placeholder">
              <div className="placeholder-icon">🧕</div>
              <p>Ustadha Manahil Kamran</p>
            </div>
          </motion.div>

          <motion.div
            className="ustaad-details"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2>Ustadha Manahil Kamran</h2>
            <p className="ustaad-title">Ālima &nbsp;|  Qur’an Teacher |  Hafizah</p>

            <div className="ustaad-bio">
              <p>
                An <strong>Ālima</strong> devoted to spreading authentic Islamic knowledge with
                compassion and integrity. Ustadha Manahil Kamran is dedicated to guiding others
                through the <strong>wisdom of the Qur’an</strong>, <strong>understanding of Ḥadīth</strong>,
                and the principles of <strong>faith and character building</strong>.
              </p>

              <p>
                Having taught in numerous homes and educational institutions, she brings a
                nurturing approach to Islamic learning—combining academic depth with practical
                understanding of <strong>Tajwīd</strong>, <strong>Fiqh</strong>, and daily worship.
              </p>

              <p>
                Ustadha Manahil also provides <strong>private Qur’an tuitions</strong> and personalized
                mentoring to students of all ages, ensuring each learner connects spiritually and
                intellectually with the teachings of Islam.
              </p>
            </div>

            <div className="qualifications">
              <h3>Qualifications & Experience</h3>
              <div className="qual-grid">
                {qualifications.map((qual, index) => (
                  <motion.div
                    key={index}
                    className="qual-item"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="qual-icon">{qual.icon}</div>
                    <span>{qual.text}</span>
                  </motion.div>
                ))}
              </div>
            </div>

          

            <div className="ustaad-quote">
              <p className="quote-text">
                "The best among you are those who learn the Qur'an and teach it."
              </p>
              <p className="quote-ref">— Prophet Muhammad ﷺ (Sahih Bukhari)</p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Ustaad
