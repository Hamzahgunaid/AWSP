// Feature settings for the public site (Brief 002).
// Change a value here and rebuild; nothing else reads a setting from elsewhere.

/**
 * Invest page and "Partner with Us" button (Product Owner, 2026-12-04: off for now).
 * When true, Invest joins the menu after Projects, and the Partner with Us
 * button appears at the end of the header and in the mobile menu panel.
 */
export const investEnabled = false;

/**
 * Framework PDF (Product Owner, Brief 003 D3b, 2026-12-05: off until the PDF is supplied).
 * While false, every "Download the Framework" button and link is hidden: Home hero,
 * Home call-to-action band, footer Resources (the column hides when empty) and About.
 * When true, they show as built and link to FRAMEWORK_PDF.
 */
export const frameworkPdfAvailable = false;

/** Path of the Framework PDF, served from public/docs/. */
export const FRAMEWORK_PDF = '/docs/AWSP_Development_Framework.pdf';
