import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

const Home = () => {
  const [animationComplete, setAnimationComplete] = useState(false)
  const { t } = useLanguage()

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimationComplete(true)
    }, 2500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="home-container">
      <div className="hero-section">
        <div className="quran-animation">
          <motion.div
            className="quran-left"
            initial={{ rotateY: 0, x: 0 }}
            animate={{ rotateY: -15, x: -50 }}
            transition={{ duration: 2, ease: 'easeInOut' }}
          >
            <div className="quran-page">
              <div className="bismillah">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>
              <div className="arabic-text">
                <p>الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ</p>
                <p>الرَّحْمَٰنِ الرَّحِيمِ</p>
                <p>مَالِكِ يَوْمِ الدِّينِ</p>
                <p>إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="quran-right"
            initial={{ rotateY: 0, x: 0 }}
            animate={{ rotateY: 15, x: 50 }}
            transition={{ duration: 2, ease: 'easeInOut' }}
          >
            <div className="quran-page">
              <div className="arabic-text">
                <p>اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ</p>
                <p>صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ</p>
                <p>غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ</p>
                <p>وَلَا الضَّالِّينَ</p>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: animationComplete ? 1 : 0, y: animationComplete ? 0 : 30 }}
          transition={{ duration: 1 }}
        >
          <h1 className="hero-title">{t('welcome')}</h1>
          <p className="hero-subtitle">{t('subtitle')}</p>

          {animationComplete && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
            >
              <Link to="/about" className="hero-btn">
                {t('aboutBtn')}
                <ArrowRight size={20} />
              </Link>
            </motion.div>
          )}
        </motion.div>

        <div className="particles">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="particle"
              initial={{ opacity: 0, y: 0 }}
              animate={{
                opacity: [0, 1, 0],
                y: [0, -100],
                x: Math.random() * 100 - 50
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2
              }}
              style={{
                left: `${Math.random() * 100}%`,
                top: '100%'
              }}
            />
          ))}
        </div>
      </div>

      <section className="features-section">
        <div className="container">
          <div className="features-grid">
            <motion.div
              className="feature-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <div className="feature-icon">📖</div>
              <h3>Authentic Teaching</h3>
              <p>Learn from qualified scholars with Ijazah in Qur'an and Islamic sciences</p>
            </motion.div>

            <motion.div
              className="feature-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <div className="feature-icon">🕌</div>
              <h3>Spiritual Growth</h3>
              <p>Nurture your soul with knowledge that brings you closer to Allah</p>
            </motion.div>

            <motion.div
              className="feature-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <div className="feature-icon">👥</div>
              <h3>Community</h3>
              <p>Join a welcoming community of dedicated students and teachers</p>
            </motion.div>

            <motion.div
              className="feature-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <div className="feature-icon">⏰</div>
              <h3>Flexible Timings</h3>
              <p>Classes scheduled to accommodate students of all ages and backgrounds</p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
