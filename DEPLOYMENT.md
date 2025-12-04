# Deployment Guide 🚀

This guide will help you deploy your ATS Resume Builder to production.

## Quick Deploy Options

### Option 1: Vercel (Recommended) ⭐

Vercel is the creators of Next.js and offers the best integration.

**Steps:**

1. **Install Vercel CLI** (optional)
   ```powershell
   npm install -g vercel
   ```

2. **Deploy via GitHub** (easiest)
   - Push your code to GitHub
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your repository
   - Add environment variables:
     - `AIPIPE_API_KEY`
   - Click "Deploy"

3. **Deploy via CLI**
   ```powershell
   cd d:\projects\project_1\ats-resume-builder
   vercel
   ```

**Environment Variables:**
```
AIPIPE_API_KEY=your_actual_key
GITHUB_TOKEN=optional_token
```

### Option 2: Netlify

1. Install Netlify CLI
   ```powershell
   npm install -g netlify-cli
   ```

2. Build the project
   ```powershell
   npm run build
   ```

3. Deploy
   ```powershell
   netlify deploy --prod
   ```

**Build Settings:**
- Build command: `npm run build`
- Publish directory: `.next`

### Option 3: AWS Amplify

1. Go to AWS Amplify Console
2. Connect your Git repository
3. Configure build settings:
   ```yaml
   version: 1
   frontend:
     phases:
       preBuild:
         commands:
           - npm install
       build:
         commands:
           - npm run build
     artifacts:
       baseDirectory: .next
       files:
         - '**/*'
     cache:
       paths:
         - node_modules/**/*
   ```

### Option 4: Docker

**Dockerfile:**
```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:18-alpine AS runner
WORKDIR /app
ENV NODE_ENV production
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

EXPOSE 3000
ENV PORT 3000

CMD ["node", "server.js"]
```

**Build and run:**
```powershell
docker build -t ats-resume-builder .
docker run -p 3000:3000 -e AIPIPE_API_KEY=your_key ats-resume-builder
```

## Environment Variables Setup

For all deployment platforms, set these environment variables:

### Required
- `AIPIPE_API_KEY` - Your AIPipe API key

### Optional
- `GITHUB_TOKEN` - GitHub personal access token (for higher rate limits)
- `NODE_ENV` - Set to "production" for production builds

## Pre-Deployment Checklist

- [ ] Test the app locally: `npm run dev`
- [ ] Build succeeds: `npm run build`
- [ ] Environment variables configured
- [ ] API keys are valid and have credits
- [ ] Remove any test/debug code
- [ ] Update README with deployment URL
- [ ] Test on multiple browsers
- [ ] Check mobile responsiveness

## Production Optimizations

### 1. Enable Caching
Add to `next.config.ts`:
```typescript
const nextConfig = {
  // ... existing config
  images: {
    unoptimized: false,
  },
  compress: true,
};
```

### 2. Add Analytics (Optional)
```powershell
npm install @vercel/analytics
```

Add to `app/layout.tsx`:
```typescript
import { Analytics } from '@vercel/analytics/react';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

### 3. Add Error Monitoring (Optional)
Consider services like:
- Sentry
- LogRocket
- Datadog

## Domain Setup

### Custom Domain on Vercel
1. Go to your project settings
2. Navigate to "Domains"
3. Add your custom domain
4. Update DNS records as instructed

### SSL Certificate
Most platforms (Vercel, Netlify, Amplify) provide free SSL automatically.

## Performance Tips

1. **Enable compression** - Already configured in Next.js
2. **Use CDN** - Vercel/Netlify provide this automatically
3. **Optimize images** - Next.js Image component handles this
4. **Lazy load components** - For future enhancements

## Monitoring

### Check Deployment Health
- Response times
- Error rates
- API usage (AIPipe credits)
- Build success rate

### Recommended Tools
- Vercel Analytics (built-in)
- Google Analytics
- Uptime monitoring (UptimeRobot, Pingdom)

## Cost Considerations

### Vercel Free Tier
- 100GB bandwidth/month
- Unlimited websites
- Automatic SSL
- Serverless functions

**Sufficient for:**
- Personal use
- Small teams
- Portfolio projects

### Paid Hosting
Consider upgrading if you need:
- More bandwidth
- Team collaboration
- Advanced features
- Priority support

## Rollback Strategy

### Vercel
- Every deployment is saved
- One-click rollback in dashboard
- Or redeploy previous commit

### General
```powershell
# Revert to previous commit
git revert HEAD
git push origin main
```

## Security Checklist

- [ ] API keys in environment variables (not in code)
- [ ] HTTPS enabled
- [ ] CORS configured properly
- [ ] Rate limiting on API routes (if needed)
- [ ] Input validation on all forms
- [ ] Error messages don't expose sensitive info

## Post-Deployment Testing

1. **Test all features:**
   - [ ] API configuration step
   - [ ] LinkedIn data parsing
   - [ ] GitHub integration
   - [ ] Resume generation
   - [ ] DOCX download

2. **Test edge cases:**
   - [ ] Invalid API key
   - [ ] Malformed JSON
   - [ ] Missing required fields
   - [ ] Network errors

3. **Cross-browser testing:**
   - [ ] Chrome
   - [ ] Firefox
   - [ ] Safari
   - [ ] Edge

4. **Mobile testing:**
   - [ ] iOS Safari
   - [ ] Android Chrome
   - [ ] Responsive design

## Continuous Deployment

### GitHub Actions (Example)
Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy to Vercel
on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Install Vercel CLI
        run: npm install --global vercel@latest
      - name: Deploy to Vercel
        run: vercel --prod --token=${{ secrets.VERCEL_TOKEN }}
```

## Troubleshooting Deployment Issues

### Build Fails
```powershell
# Clear cache and rebuild locally
Remove-Item -Recurse -Force .next
npm run build
```

### API Routes Not Working
- Check environment variables are set
- Verify API route paths match
- Check server logs

### DOCX Download Fails
- Ensure docx package is in dependencies (not devDependencies)
- Check browser console for errors

## Support & Updates

### Keeping Dependencies Updated
```powershell
# Check for updates
npm outdated

# Update packages
npm update

# Update Next.js
npm install next@latest react@latest react-dom@latest
```

### Security Updates
```powershell
# Check for vulnerabilities
npm audit

# Fix automatically
npm audit fix
```

## Scaling Considerations

If your app grows popular:
1. **API Rate Limiting** - Add rate limiting to prevent abuse
2. **Caching** - Cache GitHub API responses
3. **Queue System** - For heavy AI processing
4. **Database** - Store user preferences (optional)
5. **Load Balancing** - For high traffic

## Backup Strategy

1. **Code** - Always in Git repository
2. **Environment Variables** - Document in password manager
3. **Deployment Config** - Export from platform settings

---

## Quick Deploy Commands

**Vercel:**
```powershell
vercel --prod
```

**Netlify:**
```powershell
netlify deploy --prod
```

**Manual:**
```powershell
npm run build
npm start
```

---

**Ready to deploy? Start with Vercel for the smoothest experience!** 🚀
