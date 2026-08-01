# Palak Mittal — Portfolio

A dark, futuristic single-page portfolio built with vanilla HTML/CSS/JS, GSAP + ScrollTrigger, Three.js, Lenis, Typed.js and VanillaTilt. All content (experience, projects, skills, education, achievements, certifications, contact info) is sourced directly from the attached resume.

## Structure
```
portfolio/
  index.html
  css/
    variables.css   – design tokens (colors, type, spacing)
    style.css        – all component + section styles
    responsive.css    – breakpoints
  js/
    data.js          – skills + typed-role content
    loader.js        – cinematic boot loader
    cursor.js         – custom magnetic cursor
    three-bg.js       – animated particle galaxy background
    main.js            – nav, scroll animations, orbit render, form, counters
  assets/
    Palak_Mittal_Resume.pdf
```

## Run locally
Just open `index.html` in a browser, or serve the folder:
```
npx serve portfolio
```

## Notes
- All external libraries load from CDN (cdnjs / unpkg) — an internet connection is required.
- The contact form validates client-side but does not send anywhere yet; wire it to an email service (e.g. Formspree, EmailJS) or a backend endpoint when ready.
- Replace the "PM" initials in the hero photo ring with a real headshot by swapping the `.hero-photo-ring` markup for an `<img>` in `index.html`.
