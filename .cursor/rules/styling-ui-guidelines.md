---
type: Always
---

# Styling and UI Guidelines

## Technology Requirements
- **ALWAYS use Tailwind CSS** for styling (NOT Sass/SCSS)
- Use Tailwind utility classes for all styling
- Leverage Tailwind's responsive utilities for mobile-first design

## Design System
Based on LinkedIn's Zip game design from screenshots:

### Color Scheme
- **Primary Colors**: LinkedIn-inspired blue/green color scheme from screenshots
- **Grid**: Clean, minimal design with clear cell boundaries
- **Path**: Smooth, colorful line connecting cells (use gradient colors)
- **Numbers**: High contrast, prominent display in cells
- **Walls**: Bold borders between cells using Tailwind border utilities

### Grid Layout
```css
/* Example Tailwind classes for grid cells */
.grid-cell {
  @apply w-12 h-12 border border-gray-300 flex items-center justify-center relative cursor-pointer;
}

.numbered-cell {
  @apply bg-white text-black font-bold text-lg rounded-full w-8 h-8 flex items-center justify-center;
}

.wall-top { @apply border-t-4 border-gray-800; }
.wall-right { @apply border-r-4 border-gray-800; }
.wall-bottom { @apply border-b-4 border-gray-800; }
.wall-left { @apply border-l-4 border-gray-800; }
```

### Responsive Design
- **Mobile-first**: Start with mobile design, then scale up
- **Touch-friendly**: Minimum 44px touch targets for mobile
- **Breakpoints**: Use Tailwind's responsive prefixes (sm:, md:, lg:, xl:)
- **Grid scaling**: Ensure grid adapts to different screen sizes

### Interactive States
```css
/* Hover effects */
.grid-cell:hover { @apply bg-gray-50; }

/* Active path segment */
.path-active { @apply bg-blue-200; }

/* Invalid move feedback */
.path-invalid { @apply bg-red-200; }

/* Valid move feedback */
.path-valid { @apply bg-green-200; }

/* Button states */
.btn-primary { @apply bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors; }
.btn-secondary { @apply bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-lg transition-colors; }
```

## Component Styling Patterns

### Game Board
- Use CSS Grid or Flexbox for layout
- Ensure consistent spacing between cells
- Add subtle shadows for depth
- Responsive grid sizing

### Control Buttons
- Large, accessible buttons (minimum 44px height)
- Clear visual hierarchy
- Consistent spacing and alignment
- Hover and active states

### Path Visualization
- Smooth curves using CSS or SVG
- Color transitions for visual appeal
- Clear start/end indicators
- Real-time visual feedback

## Accessibility Requirements
- **Color Contrast**: Ensure WCAG AA compliance
- **Focus Indicators**: Visible focus rings for keyboard navigation
- **Screen Readers**: Proper ARIA labels and descriptions
- **Touch Targets**: Minimum 44px for mobile interactions

## Animation Guidelines
Use Tailwind's transition utilities:
- `transition-colors` for color changes
- `transition-transform` for hover effects
- `transition-all` for complex animations
- Keep animations subtle and performant (< 300ms)

## Layout Patterns
```javascript
// Main game layout structure
<div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
  <div className="bg-white rounded-xl shadow-lg p-6 max-w-md w-full">
    <GameBoard className="mb-6" />
    <Controls className="flex justify-center space-x-4" />
  </div>
</div>
```

## Mobile Considerations
- Touch event handling for path drawing
- Prevent zoom/scroll during gameplay
- Optimized grid sizing for small screens
- Thumb-friendly control placement
