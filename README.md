# Trimrr - URL Shortener

A full-featured URL shortening service built with React, TypeScript, and Vite. Create short, shareable links with custom aliases and track their performance.

## Features

### Core Functionality
- **URL Shortening** - Convert long URLs into short, memorable links
- **Custom Aliases** - Create custom short URLs instead of random strings
- **Link Management** - View and manage all your shortened links in one place
- **QR Code Generation** - Automatic QR code generation for each shortened URL
- **Click Analytics** - Track total clicks for each link
- **Search & Filter** - Easily find links with the built-in search functionality

### User Management
- **Authentication** - Secure login/signup system
- **User Dashboard** - Personal dashboard showing link statistics
- **Link History** - View creation date and time for all your links

## Tech Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui components
- ESLint

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/PrakharJain345/URL-Shortener.git
cd URL-Shortener

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/       # React components
├── lib/             # Utility functions and helpers
├── App.tsx          # Main application component
└── main.tsx         # Application entry point
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## How It Works

1. **Create a Short Link**
   - Enter your long URL
   - Optionally add a custom alias
   - Click "Shorten" to generate your link

2. **Manage Links**
   - View all your links in the dashboard
   - See click statistics
   - Download QR codes
   - Copy shortened URLs with one click
   - Delete links you no longer need

3. **Track Performance**
   - Monitor total clicks across all links
   - View individual link performance
   - Track link creation dates


## License

MIT

## Author

Prakhar Jain - [@PrakharJain345](https://github.com/PrakharJain345)
