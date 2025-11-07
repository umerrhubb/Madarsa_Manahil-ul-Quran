import { motion } from 'framer-motion'
import { Target, Eye, Heart } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

const About = () => {
  const { t } = useLanguage()

  const sections = [
    {
      icon: <Target size={40} />,
      title: t('mission'),
      content: t('missionText')
    },
    {
      icon: <Eye size={40} />,
      title: t('vision'),
      content: t('visionText')
    },
    {
      icon: <Heart size={40} />,
      title: t('values'),
      content: t('valuesText')
    }
  ]

  return (
    <div className="page-container">
      <motion.div
        className="page-header"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1>{t('about')}</h1>
        <div className="header-decoration">
          <span className="decoration-line"></span>
          <span className="decoration-icon">✦</span>
          <span className="decoration-line"></span>
        </div>
      </motion.div>

      <div className="container">
        <motion.div
          className="about-intro"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <p className="intro-text">
            Madrasa Manahil-ul-Qur'an is dedicated to spreading the light of Qur'anic knowledge
            and Islamic teachings. We believe in nurturing students with authentic knowledge,
            strong character, and deep spirituality.
          </p>
        </motion.div>

        <div className="about-grid">
          {sections.map((section, index) => (
            <motion.div
              key={index}
              className="about-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
            >
              <div className="about-icon">{section.icon}</div>
              <h2>{section.title}</h2>
              <p>{section.content}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="stats-section"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="stat-item">
            <h3>500+</h3>
            <p>Students Taught</p>
          </div>
          <div className="stat-item">
            <h3>15+</h3>
            <p>Years Experience</p>
          </div>
          <div className="stat-item">
            <h3>50+</h3>
            <p>Huffaz Graduated</p>
          </div>
          <div className="stat-item">
            <h3>6</h3>
            <p>Courses Offered</p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default About
