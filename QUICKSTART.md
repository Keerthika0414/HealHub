# Quick Start Guide - HealHub Student Wellness Platform

## 🚀 Running the Application

### Option 1: Using React + Vite (Requires Node.js)

If you have Node.js installed:

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Then open your browser to `http://localhost:5173`

### Option 2: Using Standalone HTML (No Node.js Required)

Simply open `standalone.html` in any modern web browser.

## 📋 Prerequisites

### For React Version:
- Node.js v18 or higher
- npm or yarn

### For Standalone:
- Any modern web browser (Chrome, Firefox, Edge, Safari)

## 🎨 What's Included

### Main Features:
1. **Navigation Bar**
   - HealHub logo with heart icon
   - Menu items: Dashboard, AI Support (active), Resources, Book Session, Peer Support, Analytics
   - Profile and notifications
   - Sign out button

2. **AI Support Page**
   - Page title: "AI Mental Health Support"
   - Subtitle: "Confidential • Available 24/7 • English | ಕನ್ನಡ | हिंदी"
   - Privacy notice with shield icon
   - Secure badge in header

3. **Chat Interface**
   - Multi-language greeting (English, Kannada, Hindi)
   - Language selector buttons
   - Online status indicator
   - Chat input field with send button
   - Message history display

4. **Quick Start Panel**
   - 5 quick start buttons for common concerns
   - Hover effects with gradient backgrounds
   - Includes "ನಾನು ಮಾತನಾಡಲು ಬಯಸುತ್ತೇನೆ" (I want to talk)

5. **Floating Action Button**
   - Fixed chat icon button
   - Bottom-right corner
   - Gradient background

## 🎨 Design Theme

- **Colors**: Soft lavender/beige background with teal-to-purple-to-pink gradient accents
- **Fonts**: Inter & Poppins (from Google Fonts)
- **Animations**: Smooth fade-in, hover lift effects
- **Responsive**: Fully mobile-friendly

## 📁 Project Structure

```
project/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Navigation component
│   │   ├── ChatBox.jsx         # AI chat interface
│   │   ├── QuickStart.jsx     # Quick start buttons
│   │   └── LanguageSelector.jsx # Language toggle
│   ├── pages/
│   │   └── AISupportPage.jsx   # Main AI support page
│   ├── App.jsx                 # Root component
│   ├── index.css              # Global styles
│   └── main.jsx               # Entry point
├── standalone.html            # Standalone version (no build needed)
├── package.json
├── vite.config.js
└── tailwind.config.js
```

## 🛠️ Troubleshooting

### If npm install fails:
- Make sure Node.js is installed: https://nodejs.org/
- Try clearing npm cache: `npm cache clean --force`

### If the page doesn't load:
- Check browser console for errors
- Make sure all dependencies are installed
- Try `npm run build` then `npm run preview`

### Browser compatibility:
- Chrome (recommended)
- Firefox
- Safari
- Edge

## 📱 Mobile Testing

The page is fully responsive. To test:
1. Use browser DevTools (F12)
2. Toggle device toolbar (Ctrl+Shift+M)
3. Select a mobile device

## 🎯 Next Steps

1. Customize colors in `tailwind.config.js`
2. Add backend integration for chat functionality
3. Implement user authentication
4. Add more languages
5. Integrate with actual AI API

## 📞 Support

For issues or questions, refer to the main README.md file.

