# Humanity OS

A comprehensive wellness and environmental awareness platform built with React and modern web technologies. Humanity OS combines mental health tracking, carbon footprint monitoring, and AI-powered assistance to help users maintain both personal well-being and environmental consciousness.

## Live Demo

**[View Live Application](https://humanity-os.netlify.app)**

## Overview

Humanity OS is designed as a holistic platform that addresses two critical aspects of modern life: personal mental health and environmental responsibility. The application provides users with tools to track their emotional well-being, monitor their carbon footprint, and receive personalized guidance through an integrated AI assistant.

## Key Features

### Mental Health & Wellness
- **Mood Tracking**: Comprehensive mood analysis and tracking system with sentiment analysis
- **AI Therapist Assistant**: NeuraCare AI provides empathetic, therapeutic conversations and support
- **Weekly Insights**: Data-driven insights into emotional patterns and well-being trends
- **Personalized Recommendations**: Tailored suggestions based on mood analysis and user behavior

### Environmental Awareness
- **Carbon Footprint Tracking**: Monitor and log daily carbon emissions from various activities
- **Environmental Impact Visualization**: Interactive charts and data representations
- **Sustainability Insights**: Educational content and tips for reducing environmental impact
- **Progress Tracking**: Long-term monitoring of environmental consciousness improvements

### User Experience
- **Modern Interface**: Sleek, glassmorphism design with smooth animations and transitions
- **Responsive Design**: Optimized for desktop and mobile devices
- **Real-time Data**: Live updates and synchronization across sessions
- **Secure Authentication**: User account management with local data storage

## Technology Stack

- **Frontend**: React 19.2.0 with modern hooks and functional components
- **Build Tool**: Vite with Rolldown for fast development and optimized builds
- **Styling**: Custom CSS with advanced backdrop filters and animations
- **AI Integration**: Google Generative AI (Gemini) for intelligent conversations
- **Data Storage**: PouchDB for local data persistence and offline capability
- **Analytics**: Recharts for data visualization and insights
- **Sentiment Analysis**: Built-in sentiment analysis for mood tracking

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   - Copy `.env.example` to `.env`
   - Add your Google AI API key: `VITE_GEMINI_API_KEY=your_api_key_here`
4. Start the development server:
   ```bash
   npm run dev
   ```

## Usage

1. **Account Setup**: Create an account or sign in to access personalized features
2. **Mood Tracking**: Use the mood check-in feature to log emotional states and receive insights
3. **Carbon Logging**: Record daily activities and their environmental impact
4. **AI Assistant**: Interact with NeuraCare for therapeutic conversations and guidance
5. **Dashboard**: View comprehensive analytics and progress tracking
6. **Settings**: Customize profile information and manage account preferences

## Development

The application follows modern React development practices with:
- Component-based architecture for maintainability
- Custom hooks for state management and data fetching
- Responsive design principles for cross-device compatibility
- Performance optimization through efficient rendering and data handling
- Accessibility considerations for inclusive user experience

## Contributing

This project welcomes contributions that enhance user experience, add new features, or improve existing functionality. Please ensure all contributions maintain the application's focus on mental health awareness and environmental consciousness.

## License

This project is licensed under the MIT License - see the LICENSE file for details.
