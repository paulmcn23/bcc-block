# Birmingham City Council - Access Blocked Page

This is a simple, professional "Access Blocked" notification page that users see when Cloudflare Gateway blocks their web request. It follows Birmingham City Council's official branding and provides clear information about why access was denied.

## Features

- **Official BCC Branding**: Uses Birmingham City Council's official logo and color scheme
- **Clear Messaging**: Professional notification explaining why access was blocked
- **User Guidance**: Instructions on what to do if access is needed for legitimate purposes
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Clean Layout**: Simple, focused design without distractions

## Purpose

This page serves as the user-facing notification when Cloudflare Gateway's web filtering blocks access to:
- Malicious websites
- Inappropriate content
- Policy-violating sites
- Security threats

## Technical Implementation

- **HTML5**: Clean, semantic structure
- **CSS3**: Modern styling with Birmingham City Council color scheme
- **Responsive Design**: Mobile-first approach ensuring accessibility on all devices
- **External Logo**: Uses official BCC logo from citysave.org.uk

## Color Scheme (Birmingham City Council)

- Primary Blue: `#003d7a`
- Secondary Blue: `#0066cc`
- Light Blue: `#e6f2ff`
- Danger Red: `#dc3545` (for blocked message)
- Text Dark: `#333333`
- Text Light: `#666666`

## Files Structure

```
bcc-cloudflare-demo/
├── index.html          # Main blocked access page
├── styles.css          # CSS styling with BCC branding
└── README.md           # This documentation
```

## Usage

This page would typically be configured as the block page in Cloudflare Gateway settings. When a user attempts to access blocked content, they are redirected to this page instead of the requested site.

## Browser Compatibility

- Chrome 70+
- Firefox 65+
- Safari 12+
- Edge 79+

## Customization

The page can be easily customized by:
- Modifying the contact information in the HTML
- Adjusting the messaging for specific organizational needs
- Adding additional branding elements if required
