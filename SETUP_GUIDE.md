# Setup Instructions - Premium Portfolio

## Quick Start Guide

### Step 1: Install Dependencies

```bash
# Navigate to project directory
cd portfoliyo1

# Install all frontend dependencies
npm install
```

This will install:

- React & React DOM
- Tailwind CSS
- Framer Motion (animations)
- GSAP (advanced animations)
- React Icons (icons)
- Axios (HTTP requests)
- Lenis (smooth scrolling)

### Step 2: Install Backend Dependencies

In the same directory (or create a separate backend folder):

```bash
npm install express cors dotenv nodemailer
```

Or copy all dependencies from the main package.json and install both at once.

### Step 3: Create Environment File

```bash
# Copy the example file
cp .env.example .env

# Edit .env (optional - defaults are fine for development)
# NODE_ENV=development
# PORT=5000
```

### Step 4: Run the Application

**Terminal 1 - Frontend (React Dev Server):**

```bash
npm run dev
```

Frontend will be available at: `http://localhost:5173`

**Terminal 2 - Backend (Node.js/Express):**

```bash
node server.js
```

Backend will be available at: `http://localhost:5000`

Or with auto-reload:

```bash
node --watch server.js
```

### Step 5: Test the Contact Form

1. Open your browser to `http://localhost:5173`
2. Scroll to the Contact section
3. Fill out and submit the form
4. You should see a success message
5. Check the backend terminal - it logs received messages

## 🎯 What to Customize

### 1. **Personal Information**

- Edit `src/Hero.jsx` - Change name and tagline
- Edit `src/About.jsx` - Add your bio
- Edit `src/Contact.jsx` - Update email and social links

### 2. **Skills**

- Edit `src/Skills.jsx` - Update your skills and proficiency

### 3. **Projects**

- Edit `src/Projects.jsx` - Replace with your actual projects
- Add images and links to your GitHub/live demos

### 4. **Experience**

- Edit `src/Experience.jsx` - Add your work history and achievements

### 5. **Colors (Optional)**

- Edit `tailwind.config.js` to change the neon color scheme:
  ```javascript
  colors: {
    'neon-blue': '#00d4ff',
    'neon-purple': '#bc37f7',
    'neon-pink': '#ff006e',
  }
  ```

## 📦 Build for Production

```bash
# Build the frontend
npm run build

# This creates a `dist` folder ready for deployment
```

## 🐛 Troubleshooting

### Port Already in Use

```bash
# Find process using port 5173 (frontend)
lsof -i :5173
kill -9 <PID>

# Or change port in vite.config.js
```

### CORS Errors

Make sure both frontend and backend are running:

- Frontend: http://localhost:5173
- Backend: http://localhost:5000

If using different ports, update CORS in `server.js`:

```javascript
app.use(
  cors({
    origin: ["http://localhost:YOUR_PORT"],
  }),
);
```

### Contact Form Not Working

1. Check if backend is running: `curl http://localhost:5000/health`
2. Check browser console for errors (F12)
3. Ensure email is valid format
4. Check backend console for error logs

## 📂 Project Files Overview

- **src/App.jsx** - Main app component, imports all sections
- **src/Navbar.jsx** - Navigation bar with scroll highlighting
- **src/Hero.jsx** - Hero section with animations
- **src/About.jsx** - About section with highlights
- **src/Skills.jsx** - Skills showcase with progress bars
- **src/Projects.jsx** - Project portfolio display
- **src/Experience.jsx** - Timeline of work experience
- **src/Contact.jsx** - Contact form with validation
- **src/Footer.jsx** - Footer with links and copyright
- **src/GlassCard.jsx** - Reusable glass card component
- **src/Button.jsx** - Reusable button component
- **src/SectionTitle.jsx** - Reusable section title component
- **server.js** - Express backend server
- **tailwind.config.js** - Tailwind configuration
- **vite.config.js** - Vite build configuration

## 🌐 Deployment URLs

### Frontend Hosting Options:

- Vercel (recommended for Vite projects)
- Netlify
- GitHub Pages

### Backend Hosting Options:

- Heroku
- Railway.app
- Render.com
- DigitalOcean
- AWS

## 🎨 Design System

### Colors

- Primary: Neon Blue (#00d4ff)
- Secondary: Neon Purple (#bc37f7)
- Accent: Neon Pink (#ff006e)
- Background: Dark Slate (#0f1729)

### Typography

- Headings: Bold sans-serif
- Body: Regular sans-serif
- Font Family: System fonts (optimized for performance)

### Components

- Glass Cards: Frosted glass effect with blur
- Buttons: Primary, Secondary, Ghost variants
- Section Title: Gradient text with subtitle
- Form Inputs: Glass effect with gradient border on focus

## ✨ Features Breakdown

- **Glassmorphism**: Modern glass card design with blur effect
- **Animations**: Scroll reveals, hover effects, page transitions
- **Responsive**: Mobile-first design works on all devices
- **Dark Theme**: Premium dark aesthetic with neon accents
- **Contact Form**: Full validation and backend integration
- **Social Links**: Easy to update social media connections
- **SEO Ready**: Semantic HTML and meta tags
- **Performance**: Optimized components and lazy loading

---

**You're all set! Start customizing your portfolio now! 🚀**
