import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Star, Send } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { supabase } from '../lib/supabase'

const Feedback = () => {
  const { t } = useLanguage()
  const [formData, setFormData] = useState({
    name: '',
    rating: 0,
    feedback: ''
  })
  const [hoveredStar, setHoveredStar] = useState(0)
  const [testimonials, setTestimonials] = useState([])
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    fetchTestimonials()
  }, [])

  const fetchTestimonials = async () => {
    try {
      const { data, error } = await supabase
        .from('feedback')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(6)

      if (error) throw error
      setTestimonials(data || [])
    } catch (error) {
      console.error('Error fetching testimonials:', error)
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (formData.rating === 0) {
      alert('Please select a rating')
      return
    }

    setLoading(true)

    try {
      const { error } = await supabase
        .from('feedback')
        .insert([formData])

      if (error) throw error

      setSubmitted(true)
      setFormData({ name: '', rating: 0, feedback: '' })
      fetchTestimonials()

      setTimeout(() => setSubmitted(false), 3000)
    } catch (error) {
      console.error('Error submitting feedback:', error)
      alert('There was an error submitting your feedback. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page-container">
      <motion.div
        className="page-header"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1>{t('feedbackTitle')}</h1>
        <div className="header-decoration">
          <span className="decoration-line"></span>
          <span className="decoration-icon">✦</span>
          <span className="decoration-line"></span>
        </div>
      </motion.div>

      <div className="container">
        <div className="feedback-layout">
          <motion.div
            className="feedback-form-section"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h2>Share Your Experience</h2>
            <form className="feedback-form" onSubmit={handleSubmit}>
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
                <label>{t('rating')} *</label>
                <div className="star-rating">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={32}
                      className={`star ${star <= (hoveredStar || formData.rating) ? 'filled' : ''}`}
                      onMouseEnter={() => setHoveredStar(star)}
                      onMouseLeave={() => setHoveredStar(0)}
                      onClick={() => setFormData({ ...formData, rating: star })}
                    />
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="feedback">{t('yourFeedback')} *</label>
                <textarea
                  id="feedback"
                  name="feedback"
                  value={formData.feedback}
                  onChange={handleChange}
                  required
                  rows="5"
                  placeholder="Share your thoughts about the madrasa..."
                />
              </div>

              <motion.button
                type="submit"
                className="submit-btn"
                disabled={loading}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {loading ? 'Submitting...' : t('submitFeedback')}
                <Send size={20} />
              </motion.button>

              {submitted && (
                <motion.div
                  className="success-message"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  ✓ Thank you for your feedback!
                </motion.div>
              )}
            </form>
          </motion.div>

          <motion.div
            className="testimonials-section"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h2>What Our Students Say</h2>
            <div className="testimonials-grid">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.id}
                  className="testimonial-card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="testimonial-header">
                    <h4>{testimonial.name}</h4>
                    <div className="testimonial-stars">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={16}
                          className={i < testimonial.rating ? 'filled' : ''}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="testimonial-text">{testimonial.feedback}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Feedback
