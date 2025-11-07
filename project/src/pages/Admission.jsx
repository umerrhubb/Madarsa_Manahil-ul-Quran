import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

const Admission = () => {
  const { t } = useLanguage()
  const [formData, setFormData] = useState({
    fullName: '',
    age: '',
    contact: '',
    email: '',
    course: ''
  })
  const [loading, setLoading] = useState(false)

  // ✅ Only 3 courses
  const courses = [
    "Qur'an with Tajwīd (Beginners)",
    "Qur'an with Tajwīd (Intermediate)",
    'Hifz Program'
  ]

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)

    // ✅ WhatsApp redirection only
    const whatsappMessage = `Assalamu Alaikum! I am ${formData.fullName}, aged ${formData.age}. I would like to enroll in the ${formData.course}. My contact number is ${formData.contact}.`
    const whatsappURL = `https://wa.me/923148599378?text=${encodeURIComponent(whatsappMessage)}`

    window.open(whatsappURL, '_blank')
    setLoading(false)
  }

  return (
    <div className="page-container">
      <motion.div
        className="page-header"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1>{t('admissionTitle') || 'Admission Form'}</h1>
        <div className="header-decoration">
          <span className="decoration-line"></span>
          <span className="decoration-icon">✦</span>
          <span className="decoration-line"></span>
        </div>
      </motion.div>

      <div className="container">
        <motion.form
          className="admission-form"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          onSubmit={handleSubmit}
        >
          <div className="form-group">
            <label htmlFor="fullName">{t('fullName') || 'Full Name'} *</label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
              placeholder="Enter your full name"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="age">{t('age') || 'Age'} *</label>
              <input
                type="number"
                id="age"
                name="age"
                value={formData.age}
                onChange={handleChange}
                required
                placeholder="Your age"
                min="5"
                max="100"
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact">{t('contactNumber') || 'Contact Number'} *</label>
              <input
                type="tel"
                id="contact"
                name="contact"
                value={formData.contact}
                onChange={handleChange}
                required
                placeholder="+92 300 1234567"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="email">{t('email') || 'Email (optional)'}</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="your.email@example.com"
            />
          </div>

          <div className="form-group">
            <label htmlFor="course">{t('selectCourse') || 'Select Course'} *</label>
            <select
              id="course"
              name="course"
              value={formData.course}
              onChange={handleChange}
              required
            >
              <option value="">Select a course</option>
              {courses.map((course) => (
                <option key={course} value={course}>
                  {course}
                </option>
              ))}
            </select>
          </div>

          <motion.button
            type="submit"
            className="submit-btn"
            disabled={loading}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {loading ? 'Opening WhatsApp...' : t('submit') || 'Submit'}
            <Send size={20} />
          </motion.button>
        </motion.form>

        <motion.div
          className="admission-info"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <h3>Admission Process</h3>
          <ol className="process-list">
            <li>Fill out the admission form above</li>
            <li>You’ll be redirected to WhatsApp to complete enrollment</li>
            <li>Schedule a short interview with our Ustaad</li>
            <li>Begin your Qur’an learning journey</li>
          </ol>
        </motion.div>
      </div>
    </div>
  )
}

export default Admission
