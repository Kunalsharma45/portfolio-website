# 🎯 Quick Reference Guide

## Files at a Glance

| File             | Purpose           | Customizable              |
| ---------------- | ----------------- | ------------------------- |
| `App.jsx`        | Main app entry    | No (imports sections)     |
| `Navbar.jsx`     | Navigation bar    | Yes (links, styling)      |
| `Hero.jsx`       | Hero section      | Yes (text, colors)        |
| `About.jsx`      | About section     | Yes (bio, highlights)     |
| `Skills.jsx`     | Skills showcase   | Yes (add your skills)     |
| `Projects.jsx`   | Project portfolio | Yes (replace projects)    |
| `Experience.jsx` | Work history      | Yes (add experience)      |
| `Contact.jsx`    | Contact form      | Yes (email, links)        |
| `Footer.jsx`     | Footer section    | Yes (links, text)         |
| `server.js`      | Backend API       | Optional (port, messages) |

---

## Quick Commands

```bash
# Install dependencies
npm install

# Start frontend (port 5173)
npm run dev

# Start backend (port 5000)
npm run server:dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## File Locations for Customization

### 1. Change Your Name & Title

📍 **src/Hero.jsx** (lines 80-90)

```jsx
<h1 className="text-5xl md:text-7xl font-bold mb-6">
  <span className="text-gradient">Hi, I'm Kunal</span>
</h1>
<p className="text-xl md:text-2xl text-slate-300 mb-8">
  Full Stack Developer | Creative Technologist | Problem Solver
</p>
```

### 2. Update Your Bio

📍 **src/About.jsx** (lines 50-60)

```jsx
<p className="text-lg text-slate-300 leading-relaxed">
  I'm a passionate Full Stack Developer with a keen eye for design...
</p>
```

### 3. Add Your Skills

📍 **src/Skills.jsx** (lines 8-30)

```javascript
const skillCategories = [
  {
    category: 'Frontend',
    skills: ['React', 'JavaScript', 'Tailwind CSS', ...],
  },
  // Add more categories
];
```

### 4. Update Projects

📍 **src/Projects.jsx** (lines 7-50)

```javascript
const projects = [
  {
    id: 1,
    title: "Your Project",
    description: "Your description",
    tech: ["React", "Node.js"],
    github: "https://github.com/yourlink",
    live: "https://yourproject.com",
  },
];
```

### 5. Add Your Experience

📍 **src/Experience.jsx** (lines 6-35)

```javascript
const experiences = [
  {
    role: "Your Job Title",
    company: "Your Company",
    duration: "2023 - Present",
    achievements: ["Achievement 1", "Achievement 2"],
  },
];
```

### 6. Update Contact Email & Links

📍 **src/Contact.jsx** (lines 185-195)

```jsx
<a href="mailto:your@email.com">your.email@example.com</a>
```

📍 **src/Navbar.jsx** (lines 180-200) - Social links
📍 **src/Footer.jsx** (lines 60-80) - Footer links

### 7. Change Colors

📍 **tailwind.config.js** (lines 5-8)

```javascript
colors: {
  'neon-blue': '#00d4ff',
  'neon-purple': '#bc37f7',
  'neon-pink': '#ff006e',
}
```

---

## Environment Variables

📍 **.env** (in root directory)

```env
NODE_ENV=development
PORT=5000
```

---

## API Integration

### Contact Form Endpoint

- **URL**: `http://localhost:5000/api/contact`
- **Method**: POST
- **Body**:

```json
{
  "name": "string",
  "email": "string",
  "subject": "string",
  "message": "string"
}
```

### View Messages (Demo)

```bash
curl http://localhost:5000/api/messages
```

---

## Component Structure

```
App.jsx
├── Navbar.jsx
├── Hero.jsx
├── About.jsx
│   └── GlassCard.jsx
│   └── SectionTitle.jsx
├── Skills.jsx
│   └── GlassCard.jsx
│   └── SectionTitle.jsx
├── Projects.jsx
│   └── GlassCard.jsx
│   └── SectionTitle.jsx
├── Experience.jsx
│   └── GlassCard.jsx
│   └── SectionTitle.jsx
├── Contact.jsx
│   ├── GlassCard.jsx
│   ├── SectionTitle.jsx
│   └── Button.jsx
└── Footer.jsx
```

---

## Styling Guide

### Tailwind Classes Used

- `.glass-card` - Frosted glass effect
- `.text-gradient` - Gradient text color
- `.text-neon-blue` - Primary color
- `.text-neon-purple` - Secondary color
- `.text-neon-pink` - Accent color
- `.backdrop-blur-xl` - Blur effect

### Common Patterns

```jsx
// Animated section reveal
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.3 }}
>
  Content here
</motion.div>

// Glass card
<GlassCard className="p-6">
  Content here
</GlassCard>

// Button
<Button variant="primary" onClick={handleClick}>
  Click Me
</Button>
```

---

## Testing Checklist

- [ ] Hero section displays correctly
- [ ] Navigation scrolls to sections smoothly
- [ ] Hover effects work on buttons and cards
- [ ] Animations play on scroll
- [ ] Contact form validates input
- [ ] Contact form submits successfully
- [ ] Mobile menu opens/closes
- [ ] Social links work
- [ ] Animations are smooth (60 fps)
- [ ] Page loads within 3 seconds

---

## Deployment Checklist

- [ ] Update all personal information
- [ ] Replace placeholder projects
- [ ] Add real social media links
- [ ] Update contact email
- [ ] Test contact form with backend
- [ ] Run `npm run build` successfully
- [ ] Check build output is optimized
- [ ] Test on mobile devices
- [ ] Update CORS origins for production
- [ ] Deploy frontend to Vercel/Netlify
- [ ] Deploy backend to Railway/Render
- [ ] Update domain in README

---

## Troubleshooting

**Frontend won't start?**

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run dev
```

**Backend port in use?**

```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :5000
kill -9 <PID>
```

**Contact form not working?**

1. Check backend is running
2. Check CORS origin in server.js
3. Check email format is valid
4. Check browser console for errors

**Animations not smooth?**

- Reduce number of particles in Hero.jsx
- Use `will-change` CSS property
- Check GPU acceleration is enabled
- Profile in DevTools

---

## Useful Links

- **React**: https://react.dev/
- **Tailwind**: https://tailwindcss.com/
- **Framer Motion**: https://www.framer.com/motion/
- **GSAP**: https://gsap.com/
- **Express**: https://expressjs.com/
- **Vercel**: https://vercel.com/
- **Railway**: https://railway.app/
- **React Icons**: https://react-icons.github.io/react-icons/

---

## Key Concepts

### Glassmorphism

- Semi-transparent background
- Backdrop blur effect
- Subtle borders
- Creates modern, elegant look

### Animations

- **Framer Motion**: React animations (scroll reveals, hover)
- **GSAP**: JavaScript animations (particles, complex sequences)

### Responsive Design

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

---

**Happy Coding! 🚀**
