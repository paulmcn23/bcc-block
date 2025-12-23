# Cloudflare Worker Deployment Guide

This guide will help you deploy the Birmingham City Council blocked page as a Cloudflare Worker, giving you a simple URL to use as a block page in Cloudflare Gateway.

## Prerequisites

1. **Cloudflare Account**: You need a Cloudflare account (free tier works fine)
2. **Node.js**: Install Node.js (version 16 or later)
3. **Wrangler CLI**: Cloudflare's command-line tool

## Step 1: Install Wrangler CLI

```bash
npm install -g wrangler
```

## Step 2: Authenticate with Cloudflare

```bash
wrangler login
```

This will open your browser to authenticate with your Cloudflare account.

## Step 3: Install Dependencies

From the project directory:

```bash
npm install
```

## Step 4: Deploy the Worker

### Option A: Quick Deploy (Recommended)
```bash
npm run deploy
```

### Option B: Deploy with Wrangler directly
```bash
wrangler deploy
```

### Option C: Deploy to staging first (for testing)
```bash
npm run deploy-staging
```

## Step 5: Get Your Worker URL

After deployment, Wrangler will show you the URL where your worker is deployed. It will look like:

```
https://bcc-blocked-page.your-subdomain.workers.dev
```

## Step 6: Configure Cloudflare Gateway

1. Log into your Cloudflare Zero Trust dashboard
2. Go to **Gateway** → **Policies** → **HTTP**
3. Create or edit a blocking policy
4. In the **Block page** settings, enter your Worker URL:
   ```
   https://bcc-blocked-page.your-subdomain.workers.dev
   ```

## Testing Your Deployment

### Local Testing
```bash
npm run dev
```

This starts a local development server at `http://localhost:8787`

### Production Testing
Visit your deployed Worker URL directly to see the blocked page.

## Customization

### Update the Worker Name
Edit `wrangler.toml` and change the `name` field:
```toml
name = "your-custom-name"
```

### Custom Domain (Optional)
If you have a custom domain in Cloudflare, you can configure it in `wrangler.toml`:
```toml
routes = [
  { pattern = "blocked.yourdomain.com", custom_domain = true }
]
```

## Updating the Page

To update the blocked page content:

1. Edit `src/index.js`
2. Modify the `HTML_CONTENT` variable
3. Deploy again: `npm run deploy`

## Troubleshooting

### Authentication Issues
```bash
wrangler whoami  # Check if you're logged in
wrangler login   # Re-authenticate if needed
```

### Deployment Errors
- Ensure your `wrangler.toml` has a unique worker name
- Check that you have the necessary permissions in your Cloudflare account

### Testing the Block Page
- Visit the Worker URL directly in your browser
- The page should load with the Birmingham City Council branding
- Test on mobile devices to ensure responsive design works

## Cost

Cloudflare Workers have a generous free tier:
- 100,000 requests per day (free)
- 10ms CPU time per request (free)

This is more than sufficient for a block page that will only be accessed when users hit blocked content.

## Security Considerations

- The Worker includes appropriate headers (`x-robots-tag`) to prevent search engine indexing
- Content is cached for 1 hour to improve performance
- No sensitive data is exposed in the block page

## Support

If you encounter issues:
1. Check the [Cloudflare Workers documentation](https://developers.cloudflare.com/workers/)
2. Verify your Cloudflare account permissions
3. Test locally first with `npm run dev`
