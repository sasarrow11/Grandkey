# LUXE Properties - Premium Real Estate Website

A sophisticated, high-class real estate website built with pure HTML, CSS, and JavaScript. Features luxury properties including flats, villas, and new launches with smooth animations and elegant design.

## Features

### Design & Aesthetics
- **Premium Color Palette**: Dark Navy, Teal, Purple, Gray, and Light Cream
- **Responsive Design**: Mobile-friendly layout that works on all devices
- **No Icons**: Clean, text-based interface as per requirements
- **Real Images**: High-quality property images throughout
- **Smooth Animations**: Slide-in, fade-in, and scale animations
- **Hover Effects**: Interactive hover states on all elements
- **Professional Typography**: Clean, modern font styling

### Pages Included
1. **Home (Landing Page)** - Hero section with featured properties and CTA
2. **About Us** - Company story, values, and team information
3. **Flats** - Luxury apartment listings with filtering
4. **Villas** - Premium villa collection with categories
5. **New Launches** - Upcoming property releases
7. **Booking** - Property viewing reservation system
8. **Contact Us** - Contact information and inquiry form

### Price Reasoning Panel (NEW)
Every property's "View Details" modal now includes a collapsible
**"Why is this priced this way?"** panel that breaks down:
- A one-line verdict comparing this listing's price to nearby comparables
- 3 comparable properties in the same locality, with price and distance
- A 6-month price trend chart for that locality
- Weighted price drivers (metro connectivity, builder reputation, school
  zone, and a locality-specific standout factor), each with a one-line
  explanation

The data lives in `assets/data/price-reasoning.js`, keyed by exact
property title. See that file's header comment for how to swap in real
market data later — no HTML or other JS needs to change.

If a property has no entry in that data file, the panel shows gracefully
disabled instead of breaking.

### Technical Features
- Pure HTML5, CSS3, and Vanilla JavaScript (no frameworks)
- Intersection Observer API for scroll animations
- Form validation and submission handling
- Property filtering system
- Smooth scroll navigation
- Mobile-responsive grid layouts
- CSS custom properties for easy theming
- Lazy loading support for images

## Project Structure

```
real-estate-website/
├── index.html                 # Landing page
├── assets/
│   ├── css/
│   │   └── style.css         # Main stylesheet (incl. Price Reasoning panel styles)
│   ├── js/
│   │   └── script.js         # JavaScript functionality
│   ├── data/
│   │   └── price-reasoning.js # Price Reasoning data + logic (comps, trends, drivers)
│   └── images/
│       └── properties/       # Per-property photos, organized by listing type
│           ├── flats/
│           ├── villas/
│           └── new-launches/
├── pages/
│   ├── about.html            # About Us page
│   ├── flats.html            # Flats listing
│   ├── villas.html           # Villas listing
│   ├── new-launches.html     # New Launches
│   ├── booking.html          # Booking/Viewing form
│   └── contact.html          # Contact page
└── README.md                 # This file
```

## Color Palette

- **Dark Navy**: #0F1419 (Primary dark color)
- **Teal**: #0D7377 (Accent color)
- **Purple**: #3D3B54 (Secondary color)
- **Gray**: #A8A9AD (Neutral)
- **Light Cream**: #F5F5F0 (Background)
- **White**: #FFFFFF (Text/Backgrounds)

## Getting Started

### Installation
1. Extract the ZIP file to your desired location
2. Open `index.html` in a web browser
3. Navigate through the pages using the navigation menu

### Local Development
For local development with a live server:

```bash
# Using Python 3
python3 -m http.server 8000

# Using Node.js (if installed)
npx http-server

# Using PHP
php -S localhost:8000
```

Then visit `http://localhost:8000` in your browser.

## Customization

### Changing Colors
Edit the CSS custom properties in `assets/css/style.css`:

```css
:root {
  --dark-navy: #0F1419;
  --teal: #0D7377;
  --purple: #3D3B54;
  --gray: #A8A9AD;
  --light-cream: #F5F5F0;
  --white: #FFFFFF;
}
```

### Adding Properties
Edit the property cards in respective pages (flats.html, villas.html, etc.):

```html
<div class="property-card" data-category="3bed">
  <div class="property-image-container">
    <img src="../assets/images/your-image.jpg" alt="Property Name" class="property-image">
    <span class="property-badge">Featured</span>
  </div>
  <!-- Property content -->
</div>
```

If you want the new property to also have a Price Reasoning panel, add a
matching entry to `assets/data/price-reasoning.js`, keyed by the exact
text used in `<h3 class="property-title">`. Each entry needs: `locality`,
3 `comps`, a 7-point `trend` array, and `drivers` whose weights sum to
100. Without an entry, the panel still appears but shows as unavailable
for that listing instead of breaking.

### Updating Contact Information
Edit footer and contact page with your actual details:
- Email addresses
- Phone numbers
- Office addresses
- Business hours

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Optimized CSS with minimal redundancy
- Efficient JavaScript with no external dependencies
- Image optimization ready
- Fast page load times
- Smooth 60fps animations

## Animations Included

1. **Slide In Left** - Elements enter from left
2. **Slide In Right** - Elements enter from right
3. **Slide In Up** - Elements enter from bottom
4. **Fade In** - Subtle opacity transition
5. **Scale In** - Elements grow into view
6. **Hover Effects** - Interactive element responses
7. **Scroll Animations** - Triggered on scroll

## Forms

### Contact Form
- Name, Email, Message validation
- Subject and property type selection
- Newsletter subscription option

### Booking Form
- Property type selection
- Date and time picker
- Budget range selection
- Guest count input
- Special requirements field

## JavaScript Functions

- `initializeNavigation()` - Navigation setup
- `initializeScrollAnimations()` - Scroll-triggered animations
- `initializeFormValidation()` - Form validation
- `filterProperties()` - Property filtering
- `showNotification()` - Toast notifications
- `handleBookingSubmit()` - Booking form handler

## SEO Optimization

- Semantic HTML structure
- Meta tags for each page
- Descriptive alt text for images
- Clear heading hierarchy
- Mobile viewport configuration

## Future Enhancements

- Backend integration for form submissions
- Database for property listings
- User authentication system
- Property search and advanced filtering
- Virtual tours or 360° images
- Blog section
- Testimonials/Reviews section
- Integration with payment gateways

## License

This website template is provided as-is for use by LUXE Properties.

## Support

For any issues or customization needs, please contact the development team.

---

**Created**: 2024
**Version**: 1.0
**Status**: Production Ready
