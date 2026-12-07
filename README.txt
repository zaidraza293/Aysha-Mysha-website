AYSHA MYSHA — WEBSITE
=====================

This is a static, responsive multi-page website for Aysha Mysha's women's ethnic-wear wholesale and manufacturing enquiries.

PAGES
- index.html — brand introduction and featured categories
- products.html — collection catalogue with category filters
- about.html — brand story and garment-making process
- enquiry.html — enquiry form that prepares a WhatsApp message
- thankyou.html — follow-up page

PUBLISHING
Upload the complete contents of this folder to the root of your hosting repository. Keep the images folder alongside the HTML, CSS and JavaScript files. The site uses Google Fonts when internet access is available and falls back to system fonts otherwise.

ENQUIRIES
The enquiry form opens WhatsApp with the visitor's details pre-filled. The visitor must review and press Send in WhatsApp. No third-party form key is required. WhatsApp number is configured near the top of script.js.

BUSINESS DETAILS
MOQ text, where used, is configured in script.js. Review the contact address, telephone, email and opening hours in the page footers before publishing.

IMAGES & COPY
Product images are supplied/generated catalogue visuals. Process and craft images are illustrative visuals, not documentary photographs of the facility. The site avoids unverified facility capacity and staffing figures.
\n\nBRAND WORDMARK FONT\nThe header now uses live text rather than a logo image. The uploaded Makyes files were specimen preview images, not font files. To render the exact Makyes typeface on the website, add a properly licensed Makyes webfont file (WOFF2/WOFF/OTF) to assets/fonts and define it with @font-face. The current wordmark uses an elegant serif fallback until that licensed font file is supplied.\n

Additional page: why-choose.html — reasons to partner with Aysha Mysha.
Navigation order: Home, Collections, About Us, Why Choose Us, Enquire Now.


IMAGE SOURCES (ABOUT / MANUFACTURING)
Two manufacturing photographs are loaded from Pexels and are used once each on the About page:
- Skilled Textile Worker Operating Sewing Machine, EqualStock IN: https://www.pexels.com/photo/skilled-textile-worker-operating-sewing-machine-31199564/
- Textile Worker in Factory Setting Focused on Quality Control, EqualStock IN: https://www.pexels.com/photo/textile-worker-in-factory-setting-focused-on-quality-control-31090813/
These are remote image URLs and therefore require an internet connection when the site is viewed.


MOBILE HOMEPAGE UPDATE
- Homepage mobile hero now places the wide campaign image above the text.
- Featured designs appear in a swipeable horizontal slider. Tap a design to open its larger preview and enquiry link.
- Homepage categories use a two-column image-tile layout on phones.
- Existing desktop styles are retained; mobile-specific rules are added at the end of style.css.
