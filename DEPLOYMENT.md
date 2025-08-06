# Deploy to Vercel - The Weekend Warrior

## Quick Deployment Steps

### Option 1: Deploy via Vercel Dashboard (Easiest)

1. **Go to [vercel.com](https://vercel.com)**
   - Sign up or log in with GitHub, GitLab, or Bitbucket

2. **Create New Project**
   - Click "New Project"
   - Import your repository or upload files directly

3. **Upload Your Files**
   - Drag and drop all your website files
   - Make sure to include:
     - `index.html`
     - All location pages (kyneton-excavator-hire.html, etc.)
     - `styles.css`
     - `script.js`
     - `vercel.json`
     - `images/` folder (if you have images)

4. **Configure Project**
   - Project Name: `weekend-warrior` (or your preferred name)
   - Framework Preset: Other
   - Root Directory: `./` (leave as default)

5. **Deploy**
   - Click "Deploy"
   - Wait for deployment to complete

### Option 2: Deploy via Vercel CLI (Advanced)

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   vercel
   ```

4. **Follow the prompts**
   - Link to existing project or create new
   - Confirm settings
   - Deploy

## Post-Deployment Steps

### 1. **Set Up Custom Domain (Optional)**
- Go to your project dashboard
- Click "Settings" → "Domains"
- Add your custom domain (e.g., `weekendwarrior.com.au`)
- Update DNS settings with your domain provider

### 2. **Configure Environment Variables**
If you need to add any environment variables later:
- Go to project settings
- Add variables like API keys, contact info, etc.

### 3. **Set Up Analytics**
Add Google Analytics to track visitors:
- Get your Google Analytics tracking ID
- Add the tracking code to your HTML files

### 4. **Test Your Website**
- Check all pages load correctly
- Test the booking forms
- Verify mobile responsiveness
- Test contact links and phone numbers

## File Structure for Deployment

Make sure you have these files in your project:

```
/
├── index.html                    (Main homepage)
├── kyneton-excavator-hire.html   (Location pages)
├── woodend-excavator-hire.html
├── macedon-excavator-hire.html
├── gisborne-excavator-hire.html
├── lancefield-excavator-hire.html
├── romsey-excavator-hire.html
├── riddells-creek-excavator-hire.html
├── daylesford-excavator-hire.html
├── castlemaine-excavator-hire.html
├── malmsbury-excavator-hire.html
├── trentham-excavator-hire.html
├── styles.css                    (Styling)
├── script.js                     (JavaScript)
├── vercel.json                   (Vercel config)
├── images/                       (Image folder)
│   ├── hero/
│   ├── services/
│   ├── locations/
│   ├── projects/
│   └── team/
└── README.md                     (Documentation)
```

## Performance Optimization

The `vercel.json` file includes:
- **Caching headers** for faster loading
- **Security headers** for protection
- **Static file optimization**

## Monitoring Your Site

After deployment:
- **Vercel Analytics**: Built-in performance monitoring
- **Google Analytics**: Track visitors and conversions
- **Google Search Console**: Monitor SEO performance

## Troubleshooting

### Common Issues:
1. **Images not loading**: Check file paths and ensure images are uploaded
2. **Forms not working**: May need backend processing (consider Netlify Forms or similar)
3. **Mobile issues**: Test on different devices

### Support:
- Vercel documentation: [vercel.com/docs](https://vercel.com/docs)
- Vercel community: [github.com/vercel/vercel/discussions](https://github.com/vercel/vercel/discussions)

## Next Steps After Deployment

1. **Update business information** in all HTML files
2. **Add real images** to replace placeholders
3. **Set up Google Business Profile**
4. **Start local marketing** campaigns
5. **Monitor performance** and make improvements

Your website will be live at: `https://your-project-name.vercel.app` 