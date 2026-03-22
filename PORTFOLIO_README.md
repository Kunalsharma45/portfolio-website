# Premium Portfolio Website

A modern, interactive personal portfolio built with React, Tailwind CSS, and Node.js/Express featuring glassmorphism design, smooth animations, and a fully functional contact system.

## 🎨 Design Features

- **Glassmorphism Aesthetic**: Frosted glass cards with backdrop blur effects
- **Animated Hero Section**: Particles, gradient blobs, and smooth parallax
- **Smooth Animations**: Framer Motion + GSAP for cinematic effects
- **Responsive Design**: Mobile-first approach, works on all devices
- **Dark Theme with Neon Accents**: Cyberpunk-inspired color palette
- **Interactive Elements**: Hover effects, scroll animations, smooth transitions

## 🛠️ Tech Stack

### Frontend

- React 19.2.4
- Tailwind CSS 4.2.2
- Framer Motion 11.0.0
- GSAP 3.12.2
- React Icons 5.0.1
- Axios 1.6.0
- Lenis 1.1.9

### Backend

- Node.js (ES Modules)
- Express 4.18.2
- CORS 2.8.5
- Dotenv 16.3.1

## 📁 Project Structure

```
portfolio/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Experience.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── GlassCard.jsx
│   │   ├── Button.jsx
│   │   └── SectionTitle.jsx
│   ├── App.jsx
│   ├── index.css (global styles)
│   └── main.jsx
├── tailwind.config.js
├── vite.config.js
├── package.json
├── server.js (Express backend)
├── .env.example
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone or navigate to the project**

```bash
cd portfoliyo1
```

2. **Install frontend dependencies**

```bash
npm install
```

3. **Install backend dependencies**

```bash
# Create a separate terminal/directory for backend or install globally
npm install express cors dotenv
```

### Configuration

1. **Create environment file**

```bash
cp .env.example .env
```

2. **Update `.env` if needed**

```
NODE_ENV=development
PORT=5000
```

## 🏃 Running the Project

### Frontend (Development)

```bash
npm run dev
```

The frontend will start at `http://localhost:5173`

### Backend (Development)

In a separate terminal:

```bash
node server.js
```

Or with auto-reload:

```bash
node --watch server.js
```

The backend will start at `http://localhost:5000`

## 📝 Customization

### Update Personal Information

Edit the components to add your actual information:

- **Navbar.jsx**: Navigation links
- **Hero.jsx**: Name, title, and intro text
- **About.jsx**: Bio and highlights
- **Skills.jsx**: Add your skills and expertise
- **Projects.jsx**: Replace with your actual projects
- **Experience.jsx**: Add your work experience
- **Contact.jsx**: Update email and social links
- **Footer.jsx**: Social media links

### Modify Colors

Edit `tailwind.config.js` to customize the neon colors:

```javascript
colors: {
  'neon-blue': '#00d4ff',
  'neon-purple': '#bc37f7',
  'neon-pink': '#ff006e',
}
```

### Add Projects

In `Projects.jsx`, update the `projects` array with your own projects:

```javascript
const projects = [
  {
    id: 1,
    title: "Your Project",
    description: "Project description",
    tech: ["React", "Node.js"],
    image: "🎨",
    featured: true,
    github: "https://github.com/yourlink",
    live: "https://yourproject.com",
  },
  // Add more projects...
];
```

### Contact Form Backend

The contact form submits to `http://localhost:5000/api/contact`. Messages are stored in memory (replace with database in production).

To view submitted messages:

```bash
curl http://localhost:5000/api/messages
```

## 🎯 Features

### Implemented

- ✅ Responsive navigation with scroll highlighting
- ✅ Animated hero section with particles
- ✅ About section with highlights
- ✅ Interactive skills cards
- ✅ Project showcase with hover effects
- ✅ Experience timeline
- ✅ Functional contact form
- ✅ Footer with social links
- ✅ Smooth scroll behavior
- ✅ Mobile-responsive design
- ✅ Glass card components
- ✅ Gradient animations
- ✅ Form validation

### Optional Enhancements

- [ ] Dark/Light theme toggle
- [ ] Spotlight cursor effect
- [ ] Blog section
- [ ] Testimonials slider
- [ ] MongoDB integration
- [ ] Email notifications
- [ ] Animations on click
- [ ] 3D elements with Three.js

## 🔧 API Endpoints

### POST `/api/contact`

Submit a contact form message

**Request:**

```json
{
  "name": "string",
  "email": "string",
  "subject": "string",
  "message": "string"
}
```

**Response:**

```json
{
  "success": true,
  "message": "Message received! I'll get back to you soon.",
  "data": {
    "id": 1,
    "name": "string",
    "email": "string",
    "subject": "string",
    "message": "string",
    "timestamp": "ISO 8601 date"
  }
}
```

### GET `/api/messages`

Get all submitted messages (for demo/admin purposes)

### DELETE `/api/messages`

Clear all messages (for demo/admin purposes)

### GET `/health`

Health check endpoint

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🎬 Animation Libraries

### Framer Motion

Used for:

- Component entrance/exit animations
- Scroll-triggered reveals
- Hover effects
- Interactive interactions

### GSAP

Used for:

- Particle animations
- Complex motion paths
- Timeline-based animations

## 🚀 Deployment

### Frontend (Vercel/Netlify)

1. Build the project: `npm run build`
2. Deploy the `dist` folder
3. Set environment variables if needed

### Backend (Heroku/Railway/Render)

1. Push code to Git repository
2. Connect to deployment platform
3. Set `NODE_ENV=production`
4. Update CORS origins in `server.js`

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to fork, modify, and customize this portfolio for your own use!

## 📧 Support

For questions or issues, please create an issue or contact the project owner.

---

**Built with ❤️ using React, Tailwind CSS, and Node.js**
