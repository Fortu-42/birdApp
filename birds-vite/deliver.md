# Birds App - Take Home Assignment

A modern React application for browsing and managing bird information with advanced image viewing capabilities and note-taking functionality.

## Overview

This application provides an intuitive interface for exploring a collection of birds, featuring detailed views, image zoom functionality, and the ability to add personal notes. Built with modern web technologies and following best practices for user experience and performance.

## Features

### 🐦 Bird Collection Browser

- **Grid Layout**: Responsive card-based display of bird collection
- **Search Functionality**: Real-time search across English and Latin names
- **Loading States**: Skeleton loading animations for smooth user experience
- **Error Handling**: Graceful error states with user-friendly messages

### 🔍 Advanced Image Viewing

- **Interactive Zoom**: Click-to-zoom with mouse wheel and keyboard controls
- **Image Watermarking**: Automatic watermarking of all displayed images
- **Keyboard Shortcuts**:
  - `+` / `=` to zoom in
  - `-` to zoom out
  - `R` to reset zoom
  - `Esc` to close modal
- **Touch-Friendly**: Optimized for both desktop and mobile interactions

### 📝 Note Management

- **Add Notes**: Create timestamped notes for any bird
- **Persistent Storage**: Notes are saved via GraphQL mutations
- **Real-time Updates**: Immediate reflection of new notes in the UI

### 🎨 Modern UI/UX

- **Responsive Design**: Works seamlessly across all device sizes
- **Clean Interface**: Minimalist design with focus on content
- **Smooth Animations**: Subtle transitions and hover effects
- **Accessibility**: Keyboard navigation and screen reader support

## Technical Implementation

### Architecture

```
src/
├── components/          # Reusable UI components
│   ├── BirdCard.tsx    # Individual bird display card
│   ├── BirdDetail.tsx  # Detailed bird view with notes
│   ├── ImageZoom.tsx   # Advanced image zoom component
│   ├── NoteModal.tsx   # Note creation modal
│   ├── SearchBar.tsx   # Search input component
│   └── Layout.tsx      # Main app layout
├── pages/              # Page components
│   └── HomePage.tsx    # Main bird collection page
├── lib/                # Utility libraries
│   ├── apollo.ts       # GraphQL client configuration
│   ├── queries.ts      # GraphQL queries and mutations
│   └── watermark.ts    # Image watermarking service
├── types/              # TypeScript type definitions
└── providers/          # React context providers
```

### Key Technologies

- **React 18** with TypeScript for type-safe development
- **Apollo Client** for GraphQL data management
- **React Router** for client-side routing
- **Tailwind CSS** for utility-first styling
- **Vite** for fast development and building

### GraphQL Integration

The app integrates with a GraphQL API providing:

```graphql
# Fetch all birds
query GetBirds {
  birds {
    id
    english_name
    latin_name
    image_url
    thumb_url
    notes {
      id
      comment
      timestamp
    }
  }
}

# Add a new note
mutation AddNote($birdId: ID!, $comment: String!, $timestamp: Int!) {
  addNote(birdId: $birdId, comment: $comment, timestamp: $timestamp)
}
```

### Image Watermarking

All images are automatically watermarked using a cloud function:

```typescript
export const watermarkImage = async (imageUrl: string): Promise<string> => {
  const response = await fetch(imageUrl);
  const imageBlob = await response.blob();

  const watermarkResponse = await fetch(
    "https://us-central1-copilot-take-home.cloudfunctions.net/watermark",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/octet-stream",
        "Content-Length": imageBlob.size.toString(),
      },
      body: imageBlob,
    }
  );

  return URL.createObjectURL(await watermarkResponse.blob());
};
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:

   ```bash
   npm install
   ```

3. Set up environment variables:

   ```bash
   cp .env.example .env
   # Add your GraphQL access token to VITE_ACCESS_TOKEN
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:5173](http://localhost:5173) in your browser

### Building for Production

```bash
npm run build
npm run preview
```

## Code Examples

### Responsive Bird Grid

```tsx
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
  {filteredBirds.map((bird) => (
    <BirdCard key={bird.id} bird={bird} />
  ))}
</div>
```

### Advanced Image Zoom Component

```tsx
const ImageZoom = ({ src, alt, className, children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scale, setScale] = useState(1);

  const handleWheel = (e) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    const newScale = Math.max(0.5, Math.min(5, scale * delta));
    setScale(newScale);
  };

  return (
    <div className="cursor-pointer" onClick={() => setIsOpen(true)}>
      {children}
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-50">
          <img
            src={src}
            alt={alt}
            style={{ transform: `scale(${scale})` }}
            onWheel={handleWheel}
          />
        </div>
      )}
    </div>
  );
};
```

### Search Implementation

```tsx
const filteredBirds = birds.filter((bird) => {
  if (!searchTerm.trim()) return true;

  const searchLower = searchTerm.toLowerCase();
  return (
    bird.english_name.toLowerCase().includes(searchLower) ||
    bird.latin_name.toLowerCase().includes(searchLower)
  );
});
```

## Performance Considerations

- **Lazy Loading**: Images are loaded on demand
- **Memoization**: React components are optimized to prevent unnecessary re-renders
- **Error Boundaries**: Graceful error handling prevents app crashes
- **Loading States**: Skeleton screens provide immediate feedback
- **Responsive Images**: Optimized image sizes for different screen sizes

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Future Enhancements

- **Offline Support**: Service worker implementation for offline browsing
- **Image Caching**: Local storage for improved performance
- **Advanced Search**: Filter by bird characteristics
- **Export Notes**: Download notes as PDF or text files
- **Social Features**: Share bird discoveries

---

_This application demonstrates modern React development practices, including component composition, state management, API integration, and responsive design principles._
