# Spandan Super Speciality Clinic - Setup Guide

## 🚀 Quick Start

### Prerequisites
- Node.js 18 or higher
- npm or yarn package manager
- Git (optional, for version control)

### Installation Steps

1. **Install Dependencies**
   ```bash
   npm install
   ```
   or
   ```bash
   yarn install
   ```

2. **Environment Setup**
   - Copy `.env.local.example` to `.env.local`
   - Update the environment variables with your actual values:
     ```
     # Google Maps API Key
     NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here
     
     # Email Configuration
     SMTP_HOST=smtp.gmail.com
     SMTP_PORT=587
     SMTP_USER=your-email@gmail.com
     SMTP_PASS=your-app-password
     ```

3. **Run Development Server**
   ```bash
   npm run dev
   ```
   or
   ```bash
   yarn dev
   ```

4. **Open in Browser**
   Visit `http://localhost:3000`

## 📁 Project Structure Overview

```
spandan/
├── app/                     # Next.js App Router pages
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   ├── services/           # Services pages
│   ├── team/               # Team page
│   ├── resources/          # Blog and gallery
│   ├── contact/            # Contact page
│   └── api/                # API routes
├── components/             # React components
│   ├── layout/             # Header, Footer
│   ├── ui/                 # UI components
│   └── forms/              # Form components
├── data/                   # Static data modules
│   ├── tests.ts            # Lab tests data
│   ├── packages.ts         # Health packages data
│   └── team.ts             # Team members data
├── lib/                    # Utilities and helpers
├── public/                 # Static assets
│   └── images/             # Images and logos
└── styles/                 # CSS styles
```

## 🛠️ Next Steps

### 1. Complete Missing Components
Some components referenced in the home page need to be created:
- `components/ServicesPreview.tsx`
- `components/FeaturedPackages.tsx`
- `components/Testimonials.tsx`
- `components/QuickActions.tsx`

### 2. Add More Pages
Create the remaining pages mentioned in the README:
- Services overview page
- Individual package detail pages
- Test catalog with search
- Team profiles page
- Blog and gallery pages
- Contact page with appointment form

### 3. Configure Email Service
Set up your SMTP credentials for the appointment system:
- Gmail: Use App Passwords
- Other providers: Configure SMTP settings
- Test the appointment API at `/api/appointment`

### 4. Add Images
Place appropriate images in the `public/images/` directory:
- Team member photos
- Clinic photos for gallery
- Package illustrations
- Logo and branding assets

### 5. Customize Branding
Update colors and fonts in `tailwind.config.js`:
- Clinic brand colors
- Typography settings
- Custom design tokens

## 🚀 Deployment

### Vercel Deployment (Recommended)
1. Push code to GitHub repository
2. Connect repository in Vercel dashboard
3. Set environment variables in Vercel settings
4. Deploy automatically on push to main branch

### Environment Variables for Production
```
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_production_api_key
SMTP_HOST=your_smtp_host
SMTP_PORT=587
SMTP_USER=your_production_email
SMTP_PASS=your_production_password
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

## 📝 Development Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript checks

## 🔧 Customization Tips

1. **Add More Tests**: Edit `data/tests.ts` to add more lab tests
2. **Modify Packages**: Update `data/packages.ts` for your health packages
3. **Team Updates**: Edit `data/team.ts` with actual team member information
4. **Styling**: Customize colors in `tailwind.config.js`
5. **Content**: Update text content throughout the components

## 📞 Need Help?

If you encounter any issues:
1. Check the console for error messages
2. Ensure all dependencies are installed
3. Verify environment variables are set correctly
4. Check Next.js documentation for App Router

Happy coding! 🎉
