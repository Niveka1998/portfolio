export const projects = [
  {
    id: 1,
    title: 'Inventory Management System',
    description:
      'Full-stack inventory platform with role-based access control, real-time stock alerts, and PDF report generation. REST API built with Spring Boot, React dashboard.',
    tags: ['Spring Boot', 'React', 'MySQL', 'JWT', 'REST API'],
    github: 'https://github.com/yourusername/inventory-system',
    live: '',
    featured: true,
    year: '2024',
  },
  {
    id: 2,
    title: 'E-Commerce API',
    description:
      'Scalable RESTful API for an online store with product catalog, cart management, order processing, and Stripe payment integration.',
    tags: ['Spring Boot', 'MySQL', 'Stripe', 'Docker', 'Swagger'],
    github: 'https://github.com/yourusername/ecommerce-api',
    live: '',
    featured: true,
    year: '2024',
  },
  {
    id: 3,
    title: 'Task Manager App',
    description:
      'Kanban-style task management app with drag-and-drop boards, team collaboration, and deadline tracking. React frontend with local state management.',
    tags: ['React', 'JavaScript', 'CSS Modules', 'LocalStorage'],
    github: 'https://github.com/yourusername/task-manager',
    live: 'https://task-manager-demo.vercel.app',
    featured: false,
    year: '2023',
  },
  {
    id: 4,
    title: 'Student Portal',
    description:
      'Academic management portal for students and staff. Features course enrollment, grade tracking, timetable management, and notification system.',
    tags: ['Spring Boot', 'React', 'MySQL', 'Spring Security'],
    github: 'https://github.com/yourusername/student-portal',
    live: '',
    featured: false,
    year: '2023',
  },
  {
    id: 5,
    title: 'Weather Dashboard',
    description:
      'Real-time weather dashboard consuming OpenWeatherMap API. Location search, 7-day forecast, animated weather icons, and unit toggling.',
    tags: ['React', 'JavaScript', 'REST API', 'Chart.js'],
    github: 'https://github.com/yourusername/weather-dashboard',
    live: 'https://weather-dash-demo.vercel.app',
    featured: false,
    year: '2023',
  },
  {
    id: 6,
    title: 'Blog CMS',
    description:
      'Headless CMS for a personal blog. Markdown editor, tag filtering, comment system, and admin dashboard built with Spring Boot and React.',
    tags: ['Spring Boot', 'React', 'MySQL', 'Markdown'],
    github: 'https://github.com/yourusername/blog-cms',
    live: '',
    featured: false,
    year: '2024',
  },
]

export const skills = {
  backend: [
    { name: 'Spring Boot', level: 88 },
    { name: 'Java', level: 85 },
    { name: 'REST API Design', level: 90 },
    { name: 'Spring Security', level: 78 },
    { name: 'Hibernate / JPA', level: 80 },
  ],
  frontend: [
    { name: 'React', level: 85 },
    { name: 'JavaScript (ES6+)', level: 88 },
    { name: 'HTML & CSS', level: 92 },
    { name: 'Framer Motion', level: 70 },
    { name: 'Responsive Design', level: 88 },
  ],
  database: [
    { name: 'MySQL', level: 85 },
    { name: 'SQL Query Optimization', level: 75 },
    { name: 'Database Design', level: 80 },
  ],
  tools: [
    { name: 'Git & GitHub', level: 88 },
    { name: 'Postman', level: 90 },
    { name: 'Maven', level: 80 },
    { name: 'VS Code / IntelliJ', level: 92 },
  ],
}
