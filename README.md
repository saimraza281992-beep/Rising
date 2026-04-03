# RisingPak Spotlight 🌟

A vibrant Progressive Web App (PWA) for emerging Pakistani and South Asian artists.

## How to run locally

1. Ensure you have Node.js installed.
2. Clone or download this repository.
3. Run `npm install` to install dependencies.
4. Run `npm run dev` to start the development server.
5. Open `http://localhost:3000` in your browser.

## How to deploy (Vercel/Netlify)

**Vercel:**
1. Push your code to a GitHub repository.
2. Go to [Vercel](https://vercel.com/) and click "Add New Project".
3. Import your repository. Vercel will automatically detect Vite and configure the build settings (`npm run build`, `dist` folder).
4. Click "Deploy".

**Netlify:**
1. Push your code to a GitHub repository.
2. Go to [Netlify](https://www.netlify.com/) and click "Add new site" -> "Import an existing project".
3. Connect your GitHub and select the repository.
4. Set Build Command to `npm run build` and Publish directory to `dist`.
5. Click "Deploy site".

## How to convert to Android APK using PWABuilder

1. Deploy your app to a live URL (e.g., via Vercel or Netlify).
2. Go to [PWABuilder](https://www.pwabuilder.com/).
3. Enter your live app URL and click "Start".
4. PWABuilder will analyze your `manifest.json` and service worker.
5. Once the analysis is complete, click "Package For Stores".
6. Select "Android" and click "Generate Package".
7. Download the generated ZIP file, which contains your APK and AAB files ready for the Google Play Store.

## How to customize

**Colors:**
Open `src/index.css` and modify the CSS variables under `@theme` and `:root` / `.dark`.
```css
--color-rp-teal: #006D77;
--color-rp-magenta: #E91E63;
--color-rp-orange: #FF6B00;
```

**Templates (Marketing Kit):**
Open `src/pages/MarketingKit.tsx`.
Find the `TEMPLATES` array at the top to add or modify canvas dimensions and names.
Modify the `drawTemplate` function to change how the canvas is drawn (colors, fonts, layout).

**Caption Templates:**
Open `src/pages/MarketingKit.tsx`.
Find the `CAPTIONS` array at the top and add your own Urdu/English mix captions.
