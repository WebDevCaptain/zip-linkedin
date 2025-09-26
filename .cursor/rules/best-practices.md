---
type: Always
---

# Development Best Practices

## Git Workflow
- **Main branch**: `main`
- **Feature branches**: `feature/component-name`
- **Commit format**: `feat: add game board component` or `fix: path validation bug`
- **Pull requests**: Use descriptive titles and include screenshots for UI changes

## Code Quality
- Write clean, readable code with meaningful variable names
- Add comments for complex game logic (especially path validation)
- Use TypeScript interfaces for better type safety
- Implement error boundaries for graceful error handling

## Testing Strategy
- Unit tests for game logic (path validation, grid calculations)
- Integration tests for component interactions
- E2E tests for complete game flow
- Test touch interactions on mobile devices

## Performance Optimization
- Memoize expensive calculations (path validation, grid rendering)
- Use React.memo for components that don't need frequent re-renders
- Implement virtual scrolling for large grids (future enhancement)
- Optimize Canvas/SVG rendering for smooth path drawing

## Browser Support
- Modern browsers with ES6+ support
- Mobile Safari and Chrome (priority)
- Desktop Chrome, Firefox, Safari, Edge
- Graceful degradation for older browsers

## Future Backend Considerations
- Design localStorage schema to be easily migratable to API
- Keep game logic separate from persistence layer
- Plan for eventual multiplayer and leaderboard features
- Use environment variables for API endpoints when backend is added

## Security Considerations
- Validate all user inputs (even though it's client-side)
- Sanitize any user-generated content
- Use secure localStorage practices
- Prepare for CORS handling when backend is added

## Deployment Strategy
- Use static site hosting (Vercel, Netlify, GitHub Pages)
- Implement proper error tracking (Sentry)
- Use analytics for game completion rates
- Set up CI/CD pipeline for automated testing and deployment

## Accessibility Standards
- Follow WCAG 2.1 AA guidelines
- Test with screen readers
- Ensure keyboard navigation works for all interactions
- Use semantic HTML elements
- Provide alternative text for visual elements

## Code Organization Principles
- Keep components small and focused (< 200 lines)
- Separate business logic from UI components
- Use custom hooks for reusable logic
- Create utility functions for common operations
- Maintain consistent file structure across the project
