# Developer Portfolio

A full-stack developer portfolio built with React + Vite. Black, navy blue & white themed with Framer Motion animations.

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open http://localhost:5173
```

## Customization Checklist

### 1. Personal Info
Edit these files and replace placeholder text:

- **`src/components/Hero.jsx`** — Your name, description, GitHub link
- **`src/components/About.jsx`** — Bio, degree, location, LinkedIn/GitHub links
- **`src/components/Footer.jsx`** — Your name, social links, email
- **`src/components/Contact.jsx`** — Email address, social links

### 2. Projects
Edit **`src/data/projects.js`**:
- Replace all 6 projects with your real ones
- Set `featured: true` on your 2 best projects
- Add real GitHub and live demo links

### 3. Skills
Edit **`src/data/projects.js`** (the `skills` object):
- Adjust skill levels (0–100) to match your actual proficiency
- Add or remove technologies

### 4. Contact Form (EmailJS)
1. Sign up free at https://www.emailjs.com
2. Create a service (Gmail recommended)
3. Create an email template with these variables:
   - `{{from_name}}`, `{{from_email}}`, `{{subject}}`, `{{message}}`
4. Copy your credentials into **`src/components/Contact.jsx`**:
```js
const EMAILJS_SERVICE_ID  = 'your_service_id'
const EMAILJS_TEMPLATE_ID = 'your_template_id'
const EMAILJS_PUBLIC_KEY  = 'your_public_key'
```

### 5. Navbar Logo
Change `<YN />` to your own initials in:
- `src/components/Navbar.jsx` (logo button)
- `src/components/Footer.jsx`
- `public/favicon.svg`

### 6. Resume
Add your resume PDF as `public/resume.pdf`

## Deploying to Vercel (Free)

```bash
npm run build
```
Then drag the `dist/` folder to https://vercel.com/new
OR connect your GitHub repo for automatic deploys.

## File Structure

```
src/
├── components/
│   ├── Navbar.jsx + .module.css
│   ├── Hero.jsx + .module.css
│   ├── About.jsx + .module.css
│   ├── Skills.jsx + .module.css
│   ├── Projects.jsx + .module.css
│   ├── ProjectCard.jsx + .module.css
│   ├── Contact.jsx + .module.css
│   ├── Footer.jsx + .module.css
│   └── Cursor.jsx
├── data/
│   └── projects.js       ← Edit your projects & skills here
├── hooks/
│   ├── useScrollSpy.js
│   └── useTypewriter.js
├── App.jsx
├── main.jsx
└── index.css             ← Design tokens & global styles
```

## Tech Stack

- **React 18** + **Vite**
- **Framer Motion** — animations
- **EmailJS** — contact form (no backend needed)
- **CSS Modules** — scoped styles
- **JetBrains Mono** + **Syne** + **DM Sans** — fonts
