# Accessible Employee Self-Service Portal

A comprehensive employee self-service portal built with Angular 14, TypeScript, and Bootstrap 5, designed with WCAG 2.1 AA and Section 508 accessibility standards compliance.

## 🚀 Features

### Core Functionality
- **Employee Dashboard**: Responsive dashboard with statistics, recent activity, and quick actions
- **Profile Management**: Update personal information and contact details
- **Leave Management**: Request, track, and manage leave requests
- **Authentication**: Secure login system with role-based access control

### Accessibility Features
- **WCAG 2.1 AA Compliance**: Full compliance with Web Content Accessibility Guidelines
- **Section 508 Compatible**: Meets federal accessibility requirements
- **Screen Reader Support**: Optimized for JAWS, NVDA, and VoiceOver
- **Keyboard Navigation**: Complete keyboard accessibility with focus management
- **ARIA Implementation**: Comprehensive ARIA labels and landmarks
- **High Contrast Mode**: Support for high contrast display preferences
- **Reduced Motion**: Respects user's motion preferences

### Technical Features
- **Angular 14**: Latest Angular framework with TypeScript
- **Bootstrap 5**: Responsive UI framework with accessibility enhancements
- **SCSS**: Modular and maintainable styling
- **Responsive Design**: Mobile-first approach with breakpoint optimization
- **Cross-browser Compatibility**: Tested on modern browsers
- **Performance Optimized**: Lazy loading and optimized bundles

## 🛠️ Technology Stack

- **Frontend**: Angular 14, TypeScript, HTML5, SCSS
- **UI Framework**: Bootstrap 5
- **Accessibility**: Axe Core, WCAG 2.1 AA guidelines
- **Build Tools**: Angular CLI, Webpack
- **Testing**: Jasmine, Karma, Axe DevTools
- **Code Quality**: ESLint, TypeScript strict mode

## 📦 Installation

### Prerequisites
- Node.js 16.0.0 or higher
- npm 8.0.0 or higher
- Git

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd accessible-employee-portal
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm start
   ```

4. **Open the application**
   Navigate to `http://localhost:4200` in your browser

### Production Build

```bash
# Build for production
npm run build

# Test production build locally
npm run serve:prod
```

## 🧪 Testing

### Unit Tests
```bash
# Run unit tests
npm test

# Run tests with coverage
npm run test:a11y
```

### Accessibility Testing
```bash
# Run Axe accessibility tests
npm run a11y

# Run Lighthouse audit
npm run lighthouse
```

### E2E Tests
```bash
# Run end-to-end tests
npm run e2e
```

## 🎯 Accessibility Guidelines

### WCAG 2.1 AA Compliance

This application follows WCAG 2.1 AA guidelines including:

#### Perceivable
- **Text Alternatives**: All images have descriptive alt text
- **Captions**: Video content includes captions
- **Color Contrast**: Minimum 4.5:1 contrast ratio for text
- **Resizable Text**: Text scales up to 200% without loss of functionality
- **Keyboard Accessible**: All functionality available via keyboard

#### Operable
- **Keyboard Navigation**: Complete keyboard access with visible focus
- **No Seizures**: No flashing content that could trigger seizures
- **Navigable**: Clear navigation structure and skip links
- **Timeouts**: Users can control time limits

#### Understandable
- **Readable**: Text is readable and understandable
- **Predictable**: Functionality is predictable
- **Input Assistance**: Help with avoiding and correcting mistakes

#### Robust
- **Compatible**: Works with assistive technologies
- **Future-proof**: Uses semantic HTML and ARIA correctly

### Keyboard Shortcuts

- `Tab`: Navigate between interactive elements
- `Shift + Tab`: Navigate backwards
- `Enter/Space`: Activate buttons and links
- `Escape`: Close modals and menus
- `Alt + Tab`: Toggle navigation menu

### Screen Reader Support

The application is optimized for screen readers with:
- Semantic HTML5 elements
- Comprehensive ARIA labels and descriptions
- Live regions for dynamic content updates
- Logical reading order
- Form field labels and descriptions

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
API_BASE_URL=http://localhost:3000/api
ENABLE_AXE_LOGGING=true
ENABLE_FOCUS_MANAGEMENT=true
ENABLE_KEYBOARD_NAVIGATION=true
```

### Accessibility Configuration

Accessibility features can be configured in `src/app/core/services/accessibility.service.ts`:

```typescript
// Enable/disable accessibility features
enableFocusManagement: true;
enableKeyboardNavigation: true;
enableAxeLogging: true;
```

## 📁 Project Structure

```
src/
├── app/
│   ├── core/                 # Core services and guards
│   │   ├── services/         # Authentication, API, Accessibility
│   │   ├── guards/           # Route guards
│   │   └── directives/       # Accessibility directives
│   ├── shared/               # Shared components
│   │   └── components/       # Reusable UI components
│   ├── features/             # Feature modules
│   │   ├── dashboard/        # Dashboard module
│   │   ├── profile/          # Profile management
│   │   ├── leave/            # Leave management
│   │   └── auth/             # Authentication
│   └── assets/               # Static assets
├── environments/             # Environment configurations
└── styles/                  # Global styles
```

## 🎨 Component Library

### Accessible Components

The application includes a library of accessible components:

- **AccessibleButton**: WCAG-compliant button with loading states
- **AccessibleForm**: Form with proper labels and error handling
- **AccessibleModal**: Modal with focus trapping and keyboard navigation
- **AccessibleTable**: Data table with sorting and accessibility features
- **LoadingSpinner**: Accessible loading indicators
- **Alert**: Screen reader-friendly alerts

### Usage Example

```typescript
// Accessible Button
<app-accessible-button
  variant="primary"
  [loading]="isLoading"
  ariaLabel="Submit form"
  (click)="onSubmit()">
  Submit
</app-accessible-button>

// Accessible Form
<app-accessible-form
  formTitle="User Profile"
  formDescription="Update your personal information"
  (submit)="onFormSubmit($event)">
  <!-- Form fields -->
</app-accessible-form>
```

## 🔍 Accessibility Testing

### Automated Testing

The project includes automated accessibility testing:

- **Axe Core**: Automated accessibility testing in unit tests
- **Lighthouse**: Performance and accessibility audits
- **ESLint**: Code quality and accessibility rules

### Manual Testing Checklist

#### Keyboard Navigation
- [ ] All interactive elements are keyboard accessible
- [ ] Focus indicators are visible
- [ ] Tab order is logical
- [ ] Escape key closes modals/menus

#### Screen Reader Testing
- [ ] All images have alt text
- [ ] Form fields have proper labels
- [ ] Dynamic content announcements work
- [ ] Navigation landmarks are present

#### Visual Testing
- [ ] Color contrast meets WCAG standards
- [ ] Text scales properly
- [ ] High contrast mode works
- [ ] Reduced motion preferences are respected

## 🚀 Deployment

### Build Process

```bash
# Build for production
npm run build

# The build artifacts will be in the 'dist/' directory
```

### Deployment Options

#### Static Hosting
- **Netlify**: Drag and drop the `dist/` folder
- **Vercel**: Connect GitHub repository for automatic deployment
- **AWS S3**: Upload to S3 bucket with CloudFront CDN

#### Server Deployment
- **Docker**: Use the provided Dockerfile
- **Node.js**: Deploy to any Node.js hosting platform
- **Apache/Nginx**: Serve static files

### Environment Configuration

Configure the appropriate environment file:

- `src/environments/environment.ts` - Development
- `src/environments/environment.prod.ts` - Production

## 🤝 Contributing

### Development Guidelines

1. **Accessibility First**: Always consider accessibility in new features
2. **Test Thoroughly**: Include accessibility tests for new components
3. **Follow WCAG**: Ensure all changes comply with WCAG 2.1 AA
4. **Keyboard Navigation**: Test all functionality with keyboard only
5. **Screen Reader**: Test with screen reader software

### Code Standards

- Use TypeScript strict mode
- Follow Angular style guide
- Include accessibility comments
- Write comprehensive tests
- Document accessibility features

### Pull Request Process

1. Fork the repository
2. Create a feature branch
3. Implement changes with accessibility testing
4. Add tests for new functionality
5. Submit pull request with accessibility checklist

## 📚 Resources

### Accessibility Guidelines
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [Section 508 Standards](https://www.section508.gov/)
- [Axe Core Documentation](https://www.deque.com/axe/core-documentation/)

### Angular Accessibility
- [Angular Accessibility Guide](https://angular.io/guide/accessibility)
- [Angular Material Accessibility](https://material.angular.io/guide/accessibility)

### Testing Tools
- [Axe DevTools](https://www.deque.com/axe/devtools/)
- [Lighthouse](https://developers.google.com/web/tools/lighthouse)
- [WAVE](https://wave.webaim.org/)

## 🐛 Troubleshooting

### Common Issues

#### Accessibility Issues
- **Focus Management**: Check focus trap implementation
- **ARIA Labels**: Verify all interactive elements have labels
- **Color Contrast**: Use contrast checker tools
- **Keyboard Navigation**: Test tab order and focus indicators

#### Performance Issues
- **Bundle Size**: Use `ng build --stats-json` to analyze
- **Lazy Loading**: Implement lazy loading for large modules
- **Image Optimization**: Compress and optimize images

### Getting Help

1. Check the [Issues](../../issues) page
2. Review the [Documentation](../../wiki)
3. Contact the accessibility team
4. Consult the WCAG guidelines

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **W3C**: For WCAG accessibility guidelines
- **Deque Systems**: For Axe Core accessibility testing
- **Angular Team**: For the excellent framework
- **Bootstrap Team**: For the accessible UI components

---

**Built with accessibility in mind ❤️**
