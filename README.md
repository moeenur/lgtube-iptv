# LGTube IPTV - YouTube-Style IPTV Player for LG WebOS

A modern, feature-rich IPTV player application built for LG WebOS TVs, offering a YouTube-inspired interface for streaming live TV and on-demand content.

## Features

- 🎬 **Video Streaming**: HLS and DASH protocol support
- 📺 **Playlist Management**: M3U playlist import and channel organization
- 🎯 **YouTube-Style UI**: Intuitive, familiar interface optimized for TV
- 🕹️ **Remote Control Navigation**: Full LG remote support with magic remote compatibility
- ⚡ **Performance Optimized**: Smooth playback and responsive navigation
- 🔍 **Search & Discovery**: Find channels and content easily
- 📋 **EPG Support**: Electronic Program Guide integration
- 🎨 **Customizable Themes**: Dark/light mode and accent colors

## Tech Stack

- **Frontend**: React 18+
- **Runtime**: LG WebOS SDK
- **Video Player**: Video.js with HLS.js
- **State Management**: Redux Toolkit
- **Styling**: Tailwind CSS + PostCSS
- **Build Tool**: Webpack 5
- **Package Manager**: npm

## Quick Start

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation

```bash
git clone https://github.com/moeenur/lgtube-iptv.git
cd lgtube-iptv
npm install
```

### Development

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run test     # Run tests
```

## Project Structure

```
lgtube-iptv/
├── src/
│   ├── components/       # React components
│   ├── pages/            # Page layouts
│   ├── store/            # Redux store
│   ├── services/         # Business logic
│   ├── styles/           # Global styles
│   ├── App.jsx
│   └── index.jsx
├── config/               # Build configuration
├── public/               # Static assets
├── package.json
└── README.md
```

## License

MIT
