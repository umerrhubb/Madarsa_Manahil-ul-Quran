# Madrasa Manahil-ul-Qur'an Website

A beautiful, modern Islamic educational website featuring elegant animations, multi-language support, and interactive features.

## Features

### 🌟 Core Features
- **Beautiful Qur'an Opening Animation** - Animated hero section with Qur'an pages opening
- **Multi-Language Support** - Toggle between English, Urdu (اردو), and Arabic (العربية)
- **Dark/Light Mode** - Theme toggle with crescent moon icon
- **Smooth Animations** - Framer Motion animations throughout
- **Fully Responsive** - Works beautifully on all devices

### 📄 Pages

1. **Home** - Hero section with Qur'an animation and features overview
2. **About Us** - Mission, vision, values, and statistics
3. **Courses** - Six courses with animated cards (Qur'an with Tajweed, Hifz, Tafsir, Fiqh, Arabic Grammar, Islamic Studies)
4. **About Ustaad** - Teacher profile with qualifications
5. **Class Timings** - Interactive schedule table
6. **Admission** - Form with WhatsApp integration
7. **Feedback** - Student testimonials and rating system
8. **Contact Us** - Contact form, map, and WhatsApp button

### 🎨 Design
- **Colors**: Cream, emerald green, and gold (Islamic & peaceful tones)
- **Fonts**: Amiri (Arabic-inspired) for headings, Poppins for body
- **Animations**: Hover effects, fade transitions, particle effects
- **Islamic Patterns**: Subtle geometric background textures

### 🗄️ Database (Supabase)
Two tables with Row Level Security enabled:
- **admissions** - Stores student admission applications
- **feedback** - Stores student feedback and ratings

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Configure Supabase:
   - The `.env` file already contains your Supabase credentials
   - Database tables are already created and configured

3. Update WhatsApp Number:
   - Search for `923001234567` in the code
   - Replace with your actual WhatsApp number
   - Files to update: `src/pages/Admission.jsx`, `src/pages/Contact.jsx`

### Development

Start the development server:
```bash
npm run dev
```

The website will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The optimized build will be in the `dist` folder.

## Customization

### Changing Colors
Edit CSS variables in `src/index.css`:
```css
:root {
  --cream: #FDF8F3;
  --emerald: #10B981;
  --gold: #D4AF37;
  /* ... */
}
```

### Adding Content
- **Courses**: Edit `src/context/LanguageContext.jsx` → `coursesList`
- **Schedule**: Edit `src/pages/Timings.jsx` → `schedule` array
- **Teacher Info**: Edit `src/pages/Ustaad.jsx`
- **Contact Details**: Edit `src/pages/Contact.jsx` → `contactInfo`

### Translations
All translations are in `src/context/LanguageContext.jsx`. Add or modify text for English, Urdu, and Arabic.

## Key Technologies

- **React 18** - UI framework
- **Vite** - Build tool
- **React Router** - Navigation
- **Framer Motion** - Animations
- **Supabase** - Database and backend
- **Lucide React** - Icons

## Database Schema

### Admissions Table
- `id` - UUID primary key
- `full_name` - Text
- `age` - Integer (5-100)
- `contact` - Text
- `email` - Text (optional)
- `course` - Text
- `created_at` - Timestamp

### Feedback Table
- `id` - UUID primary key
- `name` - Text
- `rating` - Integer (1-5)
- `feedback` - Text
- `created_at` - Timestamp

## Features in Detail

### Qur'an Animation
The homepage features a beautiful 3D Qur'an opening animation using CSS transforms and Framer Motion.

### WhatsApp Integration
- Admission form redirects to WhatsApp after submission
- Contact page has direct WhatsApp chat button
- Pre-filled messages for easy communication

### Multi-Language System
- Context-based translation system
- Supports RTL for Arabic and Urdu
- Smooth transitions when switching languages

### Dark Mode
- Automatic theme switching
- Persists user preference in localStorage
- Smooth color transitions

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## License

This project is created for Madrasa Manahil-ul-Qur'an.

---

Built with ❤️ for Islamic education
