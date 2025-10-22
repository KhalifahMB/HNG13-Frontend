# HNG13 Frontend Multi-Page Application

A modern, responsive multi-page React application built with Vite, featuring a Profile page, Contact Us form with validation, and an About Me page with reflective content.

## 🚀 Features

### Multi-Page Navigation
- **Profile Page** - Personal information and social links
- **Contact Us Page** - Form with comprehensive validation
- **About Me Page** - Reflective content about goals and journey

### Accessibility & Best Practices
- Semantic HTML structure throughout
- ARIA labels and roles for screen readers
- Keyboard navigation support
- Focus management and visual indicators
- High contrast mode support
- Reduced motion preferences respected

### Responsive Design
- Mobile-first approach
- Tablet and desktop optimized layouts
- Touch-friendly interactions
- Collapsible mobile navigation

### Form Validation
- Real-time field validation
- Email format verification
- Minimum character requirements
- Error state management
- Success confirmation messages

## 🛠️ Technology Stack

- **React 19** - Modern React with latest features
- **React Router DOM** - Client-side routing
- **Vite** - Fast build tool and dev server
- **CSS3** - Custom properties, Grid, Flexbox
- **ESLint** - Code linting and formatting

## 📦 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd "HNG13 Frontend"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## 🗂️ Project Structure

```
HNG13 Frontend/
├── src/
│   ├── Pages/
│   │   ├── Profile.jsx          # Profile page component
│   │   ├── ContactUs.jsx        # Contact form with validation
│   │   └── AboutMe.jsx          # About me reflective content
│   ├── components/
│   │   ├── ProfileCard.jsx      # Profile information card
│   │   └── Navigation.jsx       # Site navigation component
│   ├── styles/
│   │   ├── profile.css          # Global styles and profile page
│   │   ├── contact.css          # Contact page styles
│   │   ├── about.css           # About page styles
│   │   └── navigation.css       # Navigation component styles
│   ├── App.jsx                  # Main app component with routing
│   └── main.jsx                # App entry point
├── public/                      # Static assets
├── package.json                # Dependencies and scripts
└── README.md                   # Project documentation
```

## 🎯 Page Details

### Profile Page (/)
- Personal information display
- Social media links
- Real-time timestamp
- Hobbies and interests
- Responsive avatar image

**Test IDs:**
- `test-profile-card` - Main profile container
- `test-user-avatar` - Profile image
- `test-user-name` - User's name
- `test-user-bio` - Biography text
- `test-user-time` - Current timestamp
- `test-user-social-links` - Social links container
- `test-user-social-twitter` - Twitter/X link
- `test-user-social-github` - GitHub link
- `test-user-hobbies` - Hobbies list
- `test-user-dislikes` - Dislikes list

### Contact Us Page (/contact)
- Comprehensive contact form
- Real-time validation
- Error messaging
- Success confirmation
- Keyboard accessible

**Required Fields:**
- Full Name (required)
- Email (required, valid format)
- Subject (required)
- Message (required, min 10 characters)

**Test IDs:**
- `test-contact-name` - Full name input
- `test-contact-email` - Email input
- `test-contact-subject` - Subject input
- `test-contact-message` - Message textarea
- `test-contact-submit` - Submit button
- `test-contact-error-name` - Name error message
- `test-contact-error-email` - Email error message
- `test-contact-error-subject` - Subject error message
- `test-contact-error-message` - Message error message
- `test-contact-success` - Success message

### About Me Page (/about)
- Personal reflections and goals
- Structured content sections
- Semantic HTML organization
- Inspirational messaging

**Test IDs:**
- `test-about-page` - Main container
- `test-about-bio` - Biography section
- `test-about-goals` - Goals section
- `test-about-confidence` - Confidence areas section
- `test-about-future-note` - Future self note
- `test-about-extra` - Additional thoughts section

## 🎨 Design System

### CSS Custom Properties
```css
:root {
  --bg: #ffffff;
  --card: #f8fafb;
  --muted: #6b7280;
  --accent: #0b7285;
  --text: #0f172a;
  --radius: 12px;
  --gap: 16px;
}
```

### Dark Mode Support
Automatic dark mode detection with `prefers-color-scheme: dark`

### Responsive Breakpoints
- Mobile: < 480px
- Tablet: 480px - 768px
- Desktop: > 768px

## ♿ Accessibility Features

- **Semantic HTML**: Proper use of headings, sections, nav, main
- **ARIA Labels**: Descriptive labels for screen readers
- **Keyboard Navigation**: Full keyboard accessibility
- **Focus Management**: Clear focus indicators
- **Color Contrast**: WCAG AA compliant color ratios
- **Motion Preferences**: Respects reduced motion settings
- **Form Validation**: Clear error messaging with ARIA

## 🧪 Testing

The application includes comprehensive test IDs following the pattern:
- `test-*` for all interactive elements
- `test-*-error-*` for error messages
- Clear, descriptive naming conventions

## 🚀 Deployment

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Preview the build**
   ```bash
   npm run preview
   ```

The built files will be in the `dist/` directory, ready for deployment to any static hosting service.

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is part of the HNG13 Frontend program.

## 🔗 Links

- [Live Demo](#) - Add your deployment URL
- [GitHub Repository](#) - Add your GitHub URL
- [HNG Internship](https://hng.tech) - Learn more about HNG

---

Built with ❤️ as part of the HNG13 Frontend program