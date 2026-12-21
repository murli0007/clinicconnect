# ClinicConnect

A modern, responsive multispecialty clinic landing page and patient appointment intake website built for the **3SVK Cohort 6 Web Development Internship Screening Assignment (Track A – Local Service / Clinic Landing Page + Intake)**.

> **Live Website:** https://murli0007.github.io/clinicconnect/  
> **GitHub Repository:** https://github.com/murli0007/clinicconnect

---

## Features

- **Responsive Healthcare Design:** Mobile-first layout with a calm white, light-blue, and medical teal color palette, modern typography (`Plus Jakarta Sans` & `Inter`), rounded cards, and subtle scroll animations.
- **Sticky Navigation Bar:** Brand SVG logo, smooth section navigation, active-section highlighting, click-to-call button, and auto-closing mobile menu.
- **Complete Clinic Sections:**
  1. Hero (`Your Health, Our Priority`) with custom clinic photography and call-to-action buttons
  2. About Us with mission, vision, care pillars, and clinic interior photography
  3. Six Medical Services (`General Consultation`, `Cardiology`, `Dermatology`, `Pediatrics`, `Dental Care`, `Diagnostic Services`) with quick-book buttons
  4. Three Fictional Sample Doctors (`Dr. Ananya Sharma`, `Dr. Rohan Mehta`, `Dr. Priya Nair`) with pre-filled booking buttons
  5. Why Choose Us feature highlights
  6. Functional Appointment Booking / Patient Intake Form
  7. Contact Section with address, phone, email, opening hours, and embedded OpenStreetMap
  8. Footer with quick links, department buttons, contact info, and social icons
- **Smart Client-Side Intake Form:**
  - Validates required fields, name format, email syntax, and 10–15 digit phone numbers.
  - Prevents past dates, Sunday clinic closures, and Saturday evening slots after closing hours.
  - Syncs preferred doctor selection automatically with the matching medical department.
  - Displays clear accessible inline errors and an error summary banner on invalid submit.
  - Displays an honest **Request Received — Pending Confirmation** summary with a generated reference ID on valid submit (does **not** falsely claim an appointment is confirmed or send data externally).

---

## Technology Stack

- **HTML5** — semantic, accessible markup
- **CSS3** — custom properties (CSS variables), Flexbox/Grid, responsive breakpoints, smooth transitions & reduced-motion support
- **JavaScript (ES6+)** — form validation, scrollspy, intersection-observer reveal animations, toast notifications, doctor/department syncing
- **Bootstrap 5.3.3 (CDN)** — responsive grid, navbar collapse, spacing utilities
- **Font Awesome 6.5.2 (CDN)** — crisp healthcare and UI icons
- **Google Fonts** — `Plus Jakarta Sans` (headings) and `Inter` (body)
- **OpenStreetMap Embed** — free interactive clinic map without API keys

No backend server, database, or paid service is required—making it 100% compatible with **GitHub Pages**.

---

## Project Folder Structure

```text
clinicconnect/
├── index.html          # Main semantic HTML page with all website sections
├── css/
│   └── style.css       # Custom theme variables, layout styles & responsive rules
├── js/
│   └── script.js       # Interactive behaviors & appointment form validation
├── assets/
│   └── images/
│       ├── favicon.svg
│       ├── hero-clinic.jpg
│       ├── about-clinic.jpg
│       ├── doctor-ananya.jpg
│       ├── doctor-rohan.jpg
│       └── doctor-priya.jpg
├── README.md           # Project documentation & editing guide
└── .gitignore          # Files ignored by Git
```

---

## Running Locally

You can open `index.html` directly in any modern browser, or serve it with a lightweight local HTTP server:

```bash
# Option 1: Using Python 3
cd clinicconnect
python3 -m http.server 8080
# Open http://localhost:8080 in your browser

# Option 2: Using VS Code Live Server
# Right-click index.html -> "Open with Live Server"
```

---

## Deployment (GitHub Pages)

1. Push the repository contents (with `index.html` in the repository root) to `https://github.com/murli0007/clinicconnect` on the `main` branch.
2. In the GitHub repository, go to **Settings → Pages**.
3. Under **Build and deployment**:
   - **Source:** Deploy from a branch
   - **Branch:** `main`
   - **Folder:** `/ (root)`
4. Click **Save**. GitHub Pages builds and publishes the site at:
   `https://murli0007.github.io/clinicconnect/`

---

## How a Clinic Owner Can Update the Website

Every editable section in `index.html`, `css/style.css`, and `js/script.js` is labeled with `HOW TO UPDATE:` comments.

1. **Clinic Name & Headline Text:** Open `index.html` and search for `HOW TO UPDATE: CLINIC NAME` to replace `ClinicConnect`, `<title>`, navbar wordmark, and hero text.
2. **Services & Descriptions:** In `index.html`, edit the cards inside `<section id="services">`. Keep each button's `data-book-service` value identical to the matching `<option>` inside the booking form dropdown.
3. **Doctors & Photos:** Replace the image files inside `assets/images/` (`doctor-ananya.jpg`, `doctor-rohan.jpg`, `doctor-priya.jpg`) with real staff portraits (portrait 4:5 ratio works best). Update names, credentials, schedules, and button attributes in `index.html` **and** update the matching `DOCTOR_TO_DEPARTMENT` object at the top of `js/script.js`.
4. **Contact Details, Opening Hours & Map:** Edit `<section id="contact">` and the `<footer>` in `index.html` to update address, phone (`tel:`), email (`mailto:`), opening hours, and the OpenStreetMap coordinates.
5. **Social Media Links:** Replace the `<button class="social-btn">` tags in the footer of `index.html` with `<a href="https://...">` tags pointing to your clinic's real social media accounts.
6. **Colors & Branding:** Edit the CSS custom properties (`--cc-teal`, `--cc-sky`, etc.) inside `:root` at the top of `css/style.css`.

### Publishing Future Updates

After saving your edits:

```bash
git add .
git commit -m "Update clinic details"
git push origin main
```

GitHub Pages will automatically rebuild and redeploy your updated website within 1–2 minutes.

---

## Note on Demo Content

All clinic metrics, addresses, contact details, doctor profiles, and form submissions in this repository are **sample/fictional demonstration data**. Because GitHub Pages hosts static files only, the appointment form performs client-side validation and does not transmit, store, or officially confirm patient appointments. To receive live submissions in production, connect the form to a backend endpoint or a trusted HIPAA/privacy-appropriate form/booking service.
