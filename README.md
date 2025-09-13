# Portfolio Template

A modern, responsive portfolio website built with Next.js, TypeScript, Tailwind CSS, shadcn/ui, and Framer Motion. Features a dark theme, smooth animations, and a clean, professional design.

## 🚀 Features

- **Modern Design**: Clean, professional layout with dark theme support
- **Responsive**: Fully responsive design that works on all devices
- **Animations**: Smooth animations powered by Framer Motion
- **Dark Theme**: Toggle between light and dark modes
- **Dynamic Content**: All content is easily customizable through data files
- **SEO Optimized**: Proper meta tags and structured data
- **Accessible**: Built with accessibility best practices

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles and CSS variables
│   ├── layout.tsx           # Root layout with header and footer
│   └── page.tsx             # Main page with all sections
├── components/
│   ├── layout/
│   │   ├── Header.tsx       # Navigation header with theme toggle
│   │   └── Footer.tsx       # Footer with contact info and links
│   ├── sections/
│   │   ├── Hero.tsx         # Hero section with introduction
│   │   ├── About.tsx        # About section with stats and values
│   │   ├── Skills.tsx       # Skills section with progress bars
│   │   ├── Projects.tsx     # Projects showcase with filtering
│   │   ├── Experience.tsx   # Work experience and education timeline
│   │   └── Contact.tsx      # Contact form and information
│   └── ui/                  # shadcn/ui components
└── data/
    ├── personal.ts          # Personal information and social links
    ├── skills.ts            # Technical skills and tools
    ├── projects.ts          # Project portfolio data
    ├── experience.ts        # Work experience data
    └── education.ts         # Education and certifications
```

## 🛠️ Technologies Used

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Beautiful, accessible UI components
- **Framer Motion** - Animation library for React
- **Lucide React** - Beautiful icon library

## 🎨 Sections

### 1. Hero Section
- Personal introduction with animated text
- Call-to-action buttons
- Social media links
- Animated background elements

### 2. About Section
- Personal bio and statistics
- Core values and principles
- Achievement highlights

### 3. Skills Section
- Technical skills with animated progress bars
- Soft skills and tools
- Certifications and continuous learning

### 4. Projects Section
- Featured project showcase
- Project filtering by category
- Live demo and source code links
- Technology tags

### 5. Experience Section
- Work experience timeline
- Education and certifications
- Key achievements and technologies used

### 6. Contact Section
- Contact form with validation
- Contact information
- Social media links
- Availability status

## 🚀 Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎨 Customization

### Personal Information
Edit `src/data/personal.ts` to update:
- Name, title, and bio
- Contact information
- Social media links
- Avatar image

### Skills
Modify `src/data/skills.ts` to update:
- Technical skills and proficiency levels
- Soft skills
- Tools and technologies
- Certifications

### Projects
Update `src/data/projects.ts` to showcase:
- Project details and descriptions
- Technology stacks
- Live demo and GitHub links
- Project categories

### Experience
Edit `src/data/experience.ts` and `src/data/education.ts` to update:
- Work experience timeline
- Education background
- Achievements and responsibilities

### Styling
- Modify `src/app/globals.css` for global styles
- Update `tailwind.config.js` for theme customization
- Customize component styles in individual files

## 🌙 Dark Theme

The portfolio includes a built-in dark theme that:
- Automatically detects system preference
- Remembers user's choice in localStorage
- Can be toggled via the header button
- Uses CSS custom properties for easy customization

## 📱 Responsive Design

The portfolio is fully responsive with:
- Mobile-first approach
- Breakpoints for tablet and desktop
- Optimized layouts for all screen sizes
- Touch-friendly navigation

## ⚡ Performance

- Optimized images and animations
- Lazy loading for better performance
- Minimal bundle size
- Fast page loads

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

## 📞 Support

If you have any questions or need help customizing the portfolio, feel free to reach out!

---

**Happy coding! 🚀**