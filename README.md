# QR Code Generator - Themed Templates

This is a React-based QR code generator application with beautiful themed templates for special occasions.

## Project Overview

Generate QR codes from text with customizable themed templates including:
- 💕 **Love QR** - Romantic QR codes with heart decorations
- 💍 **Marriage QR** - Wedding-themed QR codes
- 🎂 **Birthday QR** - Festive birthday QR codes
- 🎓 **Graduation QR** - Academic achievement QR codes

## Features

- ✨ Generate QR codes from any text or URL
- 🎨 Multiple themed templates with custom styling
- 📥 Download QR codes as PNG images
- 💫 Smooth animations and responsive design
- 🎯 User-friendly interface

## Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Fast build tool and dev server
- **qrcode.react** - QR code generation
- **CSS3** - Animations and styling

## Project Structure

```
src/
├── components/
│   ├── QRCodeGenerator.tsx      # Main generator component
│   └── templates/
│       ├── MarriageTemplate.tsx
│       ├── LoveTemplate.tsx
│       ├── BirthdayTemplate.tsx
│       └── GraduationTemplate.tsx
├── styles/
│   ├── QRCodeGenerator.css
│   ├── MarriageTemplate.css
│   ├── LoveTemplate.css
│   ├── BirthdayTemplate.css
│   └── GraduationTemplate.css
├── App.tsx
├── App.css
├── main.tsx
└── index.css
```

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## Usage

1. Enter the text or URL you want to encode in the QR code
2. Select a template (Love, Marriage, Birthday, or Graduation)
3. Click "Generate QR Code" to create the QR code
4. Click "Download QR Code" to save it as a PNG image

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Customization

You can customize the appearance of each template by modifying the CSS files in the `src/styles/` directory. Each template has:
- Custom color schemes
- Unique decorative elements
- Smooth animations
- Responsive design

## Dependencies

- `react` - React library
- `react-dom` - React DOM rendering
- `qrcode.react` - React component for QR code generation
- `html2canvas` - HTML to canvas conversion (for future enhancements)

## Browser Support

Works on all modern browsers that support ES2020 and React 18.

## License

This project is open source and available for personal and commercial use.

## Future Enhancements

- Add more themed templates
- Custom color selection
- Advanced QR code options (size, error correction level)
- Social media sharing integration
- QR code history/favorites
