# HealHub – Web-Based Student Wellness and Support Platform

A modern, responsive student wellness and support platform with AI-powered chat support.

## Features

### AI Mental Health Support Page
- 🤖 AI-powered chat interface with multi-language support
- 🌍 Three languages: English, ಕನ್ನಡ (Kannada), हिंदी (Hindi)
- 🔒 Privacy-focused with encrypted conversations
- 📱 Fully responsive design
- ⚡ Quick Start buttons for common mental health concerns
- 💬 Real-time chat interface with smooth animations

### Design Features
- 🎨 Modern gradient color scheme (teal to purple to pink)
- ✨ Smooth animations and hover effects
- 💜 Calming purple/lavender theme
- 🎯 Clean, minimal UI with mental health-focused design
- 🔔 Status indicators and secure badges

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

## Build for Production

```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Main navigation component
│   ├── ChatBox.jsx         # AI chat interface
│   ├── QuickStart.jsx      # Quick start buttons
│   ├── LanguageSelector.jsx # Language switcher
│   ├── CategoryCard.jsx     # Category card component
│   ├── FilterBar.jsx       # Search and filter bar
│   └── ResourceList.jsx    # Resource list component
├── pages/
│   ├── AISupportPage.jsx  # AI support page
│   └── ResourceHub.jsx    # Resource hub page
├── App.jsx                 # Root component
├── index.css              # Global styles
└── main.jsx               # Entry point
```

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- Inter & Poppins fonts

## Components

### Pages
- **AISupportPage.jsx**: AI Mental Health Support page with interactive chatbot
- **ResourceHub.jsx**: Resource Hub page with categories and filters

### AI Support Components
- **Navbar.jsx**: Sticky navigation with logo and menu items
- **MessageBubble.jsx**: User and AI message bubbles with avatars
- **TypingIndicator.jsx**: Animated typing indicator for AI responses
- **QuickStart.jsx**: Quick conversation starters for common mental health topics

### Resource Hub Components
- **CategoryCard.jsx**: Category card with gradient backgrounds
- **FilterBar.jsx**: Search bar, filters, and tabs
- **ResourceList.jsx**: List of resources with filtering

## Design Features

- Soft lavender/beige background
- Gradient teal-to-purple-to-pink buttons
- Smooth hover effects with lift animations
- Fade-in chat messages
- Mobile-responsive navigation
- Mental health-friendly color palette
- Privacy-focused design with secure indicators

