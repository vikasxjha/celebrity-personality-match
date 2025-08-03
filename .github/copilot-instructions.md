<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# Celebrity Personality Match - Copilot Instructions

This is a client-side web application that matches users with celebrities based on personality traits through an interactive quiz.

## Project Context

- **Type**: Interactive web application (HTML, CSS, JavaScript)
- **Framework**: Vanilla JavaScript with Tailwind CSS
- **Target**: Mobile-first responsive design
- **No Backend**: Pure client-side application

## Code Style Guidelines

### JavaScript

- Use ES6+ features (arrow functions, destructuring, template literals)
- Prefer `const` and `let` over `var`
- Use meaningful variable names that describe the data
- Follow camelCase naming convention
- Add JSDoc comments for complex functions
- Keep functions small and focused on single responsibilities

### CSS

- Use Tailwind CSS utility classes for styling
- Custom CSS should be in `/css/styles.css`
- Use CSS Grid and Flexbox for layouts
- Implement mobile-first responsive design
- Use CSS custom properties for theme colors
- Prefer transform and opacity for animations (better performance)

### HTML

- Use semantic HTML5 elements
- Include proper ARIA labels for accessibility
- Ensure proper heading hierarchy (h1, h2, h3)
- Use descriptive `alt` attributes for images
- Include proper meta tags for mobile and SEO

## Architecture Patterns

### Quiz Logic

- Store quiz data in structured objects with consistent schemas
- Use array methods (map, filter, reduce) for data processing
- Implement state management for current question and user answers
- Separate data from presentation logic

### Celebrity Matching Algorithm

- Use trait-based scoring system
- Implement weighted matching based on trait frequency
- Return percentage-based matches
- Include fallback matches for edge cases

### Animation and UX

- Use CSS animations over JavaScript for better performance
- Implement smooth transitions between states
- Add loading states for better perceived performance
- Use progressive disclosure for complex interfaces

## Key Features to Maintain

1. **Responsive Design**: Mobile-first approach with Tailwind breakpoints
2. **Accessibility**: Keyboard navigation, screen reader support
3. **Performance**: Optimized animations, minimal dependencies
4. **User Experience**: Smooth transitions, clear feedback
5. **Code Quality**: Clean, maintainable, well-documented code

## Common Patterns

### Event Handling

```javascript
// Prefer this pattern for event listeners
element.addEventListener("click", handleClick);

function handleClick(event) {
  // Handle event logic
}
```

### State Updates

```javascript
// Update UI state consistently
function updateUIState() {
  // Update multiple UI elements
  // Trigger animations
  // Update progress indicators
}
```

### Data Validation

```javascript
// Always validate user input
function validateAnswer(answer) {
  return answer !== undefined && answer >= 0 && answer < options.length;
}
```

## File Organization

- `/index.html` - Main application entry point
- `/css/styles.css` - Custom CSS and animations
- `/js/script.js` - Main application logic
- Keep related functionality together
- Use clear, descriptive file names

## Testing Considerations

When suggesting changes:

- Ensure cross-browser compatibility
- Test responsive behavior on different screen sizes
- Verify accessibility with keyboard navigation
- Check animation performance on slower devices
- Validate HTML semantics

## Performance Best Practices

- Minimize DOM manipulations
- Use event delegation where appropriate
- Optimize image loading and sizing
- Use CSS animations over JavaScript when possible
- Implement efficient algorithms for trait matching

## Future Enhancement Areas

- Social sharing functionality
- Additional quiz categories
- More sophisticated matching algorithms
- Progressive Web App features
- Internationalization support
