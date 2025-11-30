<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

## QR Code Generator - Project Guidelines

This is a themed QR code generation application built with React and TypeScript.

### Project Structure
- `src/components/` - React components including template components
- `src/styles/` - CSS files for styling templates
- `src/main.tsx` - Application entry point
- Configuration files: `vite.config.ts`, `tsconfig.json`, `package.json`

### Key Technologies
- React 18 with TypeScript
- Vite for fast development and building
- qrcode.react for QR code generation
- CSS3 for animations and styling

### When Adding Features
1. Create components in `src/components/`
2. Keep templates in `src/components/templates/`
3. Add corresponding CSS in `src/styles/`
4. Use TypeScript interfaces for type safety
5. Maintain responsive design with media queries

### Available Templates
- Marriage (red/gold theme with romantic elements)
- Love (pink theme with hearts)
- Birthday (colorful theme with balloons)
- Graduation (green/gold theme with academic elements)

### Styling Conventions
- Use CSS modules or component-scoped CSS
- Include animations for visual appeal
- Ensure mobile responsiveness
- Follow color schemes per template

### Development Commands
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### File Naming
- Components: PascalCase (e.g., `QRCodeGenerator.tsx`)
- CSS files: Match component name (e.g., `QRCodeGenerator.css`)
- Variables: camelCase
