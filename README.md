# Course Finder 🎓

A modern, responsive React application for discovering and filtering programming courses with inspirational quotes and futuristic design. Built with React 18, Vite, and modern CSS animations.


## ✨ Features

### 🎯 Core Functionality
- **Real-time Search**: Instant course filtering with live search results
- **Category Filters**: Interactive filter chips for programming categories
- **Course Display**: Grid/list view toggle with detailed course cards
- **Dynamic Quotes**: Auto-refreshing inspirational quotes every 5 minutes

### 🎨 UI/UX Design
- **Futuristic Theme**: Gradient backgrounds with glass-morphism effects
- **3D Animations**: Floating geometric shapes and particle effects
- **Responsive Design**: Optimized for all screen sizes (320px - 1920px+)
- **Mobile Sidebar**: Slide-in navigation menu for mobile devices

### 🚀 Performance
- **Fast Loading**: Instant quote display with background API updates
- **Smooth Animations**: Hardware-accelerated CSS transitions
- **Optimized Build**: Vite bundling for production deployment

## 🏗️ Project Structure

```
course-finder/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Responsive navigation with mobile sidebar
│   │   ├── SearchBar.jsx       # Real-time search functionality
│   │   ├── CourseList.jsx      # Course grid/list display
│   │   ├── CourseCard.jsx      # Individual course cards
│   │   ├── Quote.jsx           # Dynamic inspirational quotes
│   │   ├── SplineBackground.jsx # 3D animated background
│   │   └── Footer.jsx          # Complete footer with social links
│   ├── data/
│   │   └── courses.js          # Course data
│   ├── App.jsx                 # Main application component
│   ├── App.css                 # Global styles and animations
│   └── main.jsx                # Application entry point
├── public/
│   └── favicon.ico             # Custom graduation cap favicon
└── package.json
```

## 🛠️ Tech Stack

- **Frontend**: React 18 with Hooks (useState, useEffect, useMemo)
- **Build Tool**: Vite for fast development and optimized builds
- **Styling**: CSS3 with advanced animations, gradients, and responsive design
- **API**: Quotable API for dynamic inspirational quotes
- **JavaScript**: Modern ES6+ with async/await patterns

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Harsola-Bhavik/Course-Finder.git
   cd course-finder
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

## 📱 Responsive Breakpoints

- **Mobile Portrait**: 320px - 479px
- **Mobile Landscape**: 480px - 639px
- **Tablet Portrait**: 640px - 767px
- **Tablet Landscape**: 768px - 1023px
- **Desktop**: 1024px - 1439px
- **Large Desktop**: 1440px - 1919px
- **Ultra-wide**: 1920px+

## 🎨 Key Features Demo

### Navigation
- **Desktop**: Horizontal navigation with hover effects
- **Mobile**: Hamburger menu with slide-in sidebar
- **Brand Logo**: Clickable logo returns to top

### Search & Filter
- **Live Search**: Results update as you type
- **Category Chips**: Click to filter by programming language
- **View Toggle**: Switch between grid and list layouts

### Quotes System
- **Instant Display**: Shows fallback quote immediately
- **API Integration**: Fetches new quotes from Quotable API
- **Auto-refresh**: Updates every 5 minutes
- **Random Rotation**: Different quote on each page refresh

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
```bash
npm i -g vercel
vercel --prod
```

### Deploy to Netlify
```bash
npm run build
# Upload dist/ folder to Netlify
```

## 🎯 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📄 License

MIT License - feel free to use this project for learning or commercial purposes.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Contact

Project Link: [https://github.com/yourusername/course-finder](https://github.com/Harsola-Bhavik/Course-Finder)

---

⭐ **Star this repository if you found it helpful!**
