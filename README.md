# Memorial Website Template

A responsive memorial website template featuring a video slideshow and interactive photo gallery.

## 🌟 Features

- **Video Player**: Responsive video with custom thumbnail and controls
- **Photo Gallery**: Interactive lightbox gallery with thumbnails, slideshow, zoom, and download
- **Mobile Responsive**: Optimized for all screen sizes
- **Easy Customization**: Simple color and content customization

## 📁 Project Structure

```
memorial-website/
├── public/
│   ├── photos/           # Place gallery photos here
│   ├── video.mp4         # Main memorial video
│   ├── thumbnail.webp    # Video thumbnail
│   └── ...
├── src/
│   ├── components/
│   │   └── PhotoGrid.tsx # Photo gallery component
│   ├── App.tsx           # Main application
│   └── main.tsx
├── index.html
└── package.json
```

## 🚀 Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn

### Installation

1. Clone or download this template
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```

## 📝 Customization Guide

### 1. Replace the Memorial Video

1. **Replace the video file**: 
   - Add your memorial video as `/public/video.mp4`
   - Supported formats: MP4 (recommended), WebM, OGV

2. **Update the video thumbnail**:
   - Replace `/public/thumbnail.webp` with your custom thumbnail
   - Recommended size: 1920x1080 pixels
   - Supported formats: WebP (recommended), JPEG, PNG

### 2. Add Photos to the Gallery

1. **Add photos to the photos folder**:
   - Place all photos in `/public/photos/`
   - Numbered files will be shown in order: `1.jpg`, `2.jpg`, `3.jpg`, etc.

2. **Supported photo formats**:
   - JPEG, PNG, WebP, HEIC, TIFF
   - Photos are automatically discovered and sorted

### 3. Update Title and Meta Information

Edit `/index.html`:

```html
<!-- Update page title -->
<title>John Doe Memorial</title>

<!-- Update Open Graph meta tags for social sharing -->
<meta property="og:title" content="John Doe Memorial" />
<meta property="og:description" content="In loving memory of John Doe" />
<meta property="og:url" content="https://your-website.com" />
<meta property="og:image" content="https://your-website.com/thumbnail.webp" />
```

### 4. Customize Colors and Styling

#### Background Color
In `/src/App.tsx`, line 34:
```tsx
<div className="h-screen flex items-center justify-center" style={{ backgroundColor: '#bbd0f7' }}>
```
Change `#bbd0f7` to your preferred background color.

#### Button Colors
In `/src/App.tsx`, lines 64 and 103:
```tsx
style={{ backgroundColor: '#13213b' }}
```
Change `#13213b` to your preferred button color.

### 5. Update the Obituary Link

In `/src/App.tsx`, line 60:
```tsx
href="https://www.example.com"
```
Replace with the actual obituary URL.