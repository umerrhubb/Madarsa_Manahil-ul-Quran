import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

const Contact = () => {
  const { t } = useLanguage()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const contactInfo = [
    {
      icon: <Phone />,
      title: t('phone'),
      content: '923148599378',
      link: 'tel:+923148599378'
    },
    {
      icon: <Mail />,
      title: t('emailAddress'),
      content: 'madarsamanahilulquran@gmail.com',
      link: 'madarsamanahilulquran@gmail.com'
    },
    {
      icon: <MapPin />,
      title: t('location'),
      content: 'Dilawar figr road, Karachi, Pakistan',
      link: null
    }
  ]

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const whatsappMessage = `Name: ${formData.name}\nEmail: ${formData.email}\nMessage: ${formData.message}`
    const whatsappURL = `https://wa.me/923148599378?text=${encodeURIComponent(whatsappMessage)}`

    window.open(whatsappURL, '_blank')
    setSubmitted(true)
    setFormData({ name: '', email: '', message: '' })

    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <div className="page-container">
      <motion.div
        className="page-header"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1>{t('contactTitle')}</h1>
        <div className="header-decoration">
          <span className="decoration-line"></span>
          <span className="decoration-icon">✦</span>
          <span className="decoration-line"></span>
        </div>
      </motion.div>

      <div className="container">
        <div className="contact-layout">
          <motion.div
            className="contact-info-section"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h2>Get In Touch</h2>
            <p className="contact-intro">
              Have questions about our courses or admission process? Feel free to reach out
              to us. We're here to help you on your journey of Islamic learning.
            </p>

            <div className="contact-cards">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  className="contact-card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  <div className="contact-icon">{info.icon}</div>
                  <h4>{info.title}</h4>
                  {info.link ? (
                    <a href={info.link} className="contact-link">
                      {info.content}
                    </a>
                  ) : (
                    <p>{info.content}</p>
                  )}
                </motion.div>
              ))}
            </div>

            <motion.a
              href="https://wa.me/923148599378"
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-btn"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <MessageCircle size={24} />
              Chat on WhatsApp
            </motion.a>
          </motion.div>

          <motion.div
            className="contact-form-section"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h2>{t('sendMessage')}</h2>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">{t('yourName')} *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter your name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">{t('email')} *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="your.email@example.com"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">{t('yourMessage')} *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  placeholder="Write your message here..."
                />
              </div>

              <motion.button
                type="submit"
                className="submit-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {t('sendMessage')}
                <Send size={20} />
              </motion.button>

              {submitted && (
                <motion.div
                  className="success-message"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  ✓ Redirecting to WhatsApp...
                </motion.div>
              )}
            </form>
          </motion.div>
        </div>

        <motion.div
          className="map-section"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3>Visit Us</h3>
<div className="map-placeholder">
  <iframe
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3620.000000000000!2d67.000000000000!3d24.900000000000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33f0000000001%3A0x000000000000000!2sAllah%20Tawakal%20Store%20North%20Nazimabad!5e0!3m2!1sen!2s!4v0000000000000"
    width="100%"
    height="400"
    style={{ border: 0, borderRadius: '12px' }}
    allowFullScreen=""
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
    title="Madrasa Location in North Nazimabad"
  />
</div>

        </motion.div>
      </div>
    </div>
  )
}

export default Contact
