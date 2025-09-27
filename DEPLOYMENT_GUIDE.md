# Insurance Calculator - Deployment & Integration Guide

## 🚀 Deployment Options

### Option 1: Static Hosting (Recommended)

#### Deploy to Netlify:
1. Zip the `build` folder
2. Go to [Netlify](https://netlify.com)
3. Drag and drop the zip file
4. Your app will be live at `https://your-app-name.netlify.app`

#### Deploy to Vercel:
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel --prod`
3. Your app will be live at `https://your-app-name.vercel.app`

#### Deploy to GitHub Pages:
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json:
   ```json
   "homepage": "https://yourusername.github.io/insurance-calculator",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d build"
   }
   ```
3. Run: `npm run deploy`

### Option 2: Self-Hosted

1. Copy the `build` folder to your web server
2. Configure your server to serve static files
3. Access via your domain: `https://yourdomain.com/insurance-calculator`

## 🔗 Integration with Another React App

### Method 1: Iframe Integration (Easiest)

```jsx
import React, { useState } from 'react';

const InsuranceCalculatorButton = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <button onClick={() => setIsOpen(true)}>
        🏥 Open Insurance Calculator
      </button>
      
      {isOpen && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <div style={{
            width: '90%',
            maxWidth: '1200px',
            height: '90vh',
            backgroundColor: 'white',
            borderRadius: '20px',
            overflow: 'hidden'
          }}>
            <button onClick={() => setIsOpen(false)}>Close</button>
            <iframe
              src="https://your-deployed-app.netlify.app"
              width="100%"
              height="100%"
              frameBorder="0"
            />
          </div>
        </div>
      )}
    </div>
  );
};
```

### Method 2: Component Integration

If you want to embed the calculator directly:

1. Copy the built files to your public folder
2. Create a route in your React app
3. Use the calculator as a component

### Method 3: NPM Package (Advanced)

1. Create a package.json for the calculator
2. Publish to npm
3. Install in your other React app
4. Import and use as a component

## 📁 File Structure After Build

```
build/
├── static/
│   ├── css/
│   │   └── main.[hash].css
│   └── js/
│       ├── main.[hash].js
│       └── [chunk].[hash].js
├── index.html
├── manifest.json
└── favicon.ico
```

## 🔧 Configuration

### Environment Variables
Create a `.env` file in your root directory:
```
REACT_APP_GEMINI_API_KEY=your_api_key_here
```

### Custom Domain
Update `package.json`:
```json
{
  "homepage": "https://yourdomain.com"
}
```

## 🎯 Features Included

- ✅ Beautiful UI with glass-morphism design
- ✅ AI-powered health recommendations
- ✅ Insurance claims calculator in Indian Rupees
- ✅ Responsive design for all devices
- ✅ Gemini AI integration
- ✅ Professional animations and transitions

## 📱 Mobile Responsive

The app is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones
- All modern browsers

## 🔒 Security

- API keys are handled securely
- No sensitive data is stored
- HTTPS ready for production

## 🚀 Performance

- Optimized build with code splitting
- Compressed assets
- Fast loading times
- SEO friendly

## 📞 Support

For integration help or issues, refer to the React documentation or contact the development team.
