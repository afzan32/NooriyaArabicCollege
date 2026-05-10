# Nooriya Arabic College Website

A full multi-page React website for Nooriya Arabic College, Sri Lanka.

## 🚀 Quick Start

### Step 1 — Install Node.js
If you don't have Node.js installed, download it from: https://nodejs.org (choose LTS version)

### Step 2 — Set up the project
Open Terminal (Mac/Linux) or Command Prompt (Windows) and run:

```bash
# Navigate to this folder
cd nooriya-college

# Install all dependencies
npm install
```

### Step 3 — Run the website
```bash
npm start
```

The website will open automatically at: **http://localhost:3000**

---

## 📁 Project Structure

```
src/
├── App.js                        ← Main app with all routes
├── App.css                       ← All styles
├── index.js                      ← Entry point
├── components/
│   ├── Navbar.js                 ← Top navigation with dropdowns
│   ├── Footer.js                 ← Site footer
│   ├── PageHeader.js             ← Reusable page header
│   └── PhotoPlaceholder.js       ← Placeholder until real photos added
└── pages/
    ├── Home.js                   ← Home page
    ├── Contact.js                ← Contact page
    ├── about/AboutPages.js       ← All About subpages
    ├── academic/AcademicPages.js ← All Academic subpages
    ├── administration/AdminPages.js
    ├── students/StudentPages.js
    └── divisions/DivisionPages.js
```

---

## 🖼️ Replacing Placeholder Photos

All placeholder images have a TODO comment. To replace a photo:

1. Add your image to `src/assets/` folder (create it if it doesn't exist)
2. Find the `<PhotoPlaceholder />` component in the relevant page file
3. Replace it with:
   ```jsx
   <img src={require('./assets/your-photo.jpg')} alt="Description" style={{ width: '100%', height: 260, objectFit: 'cover' }} />
   ```

---

## ✏️ Updating Content

- **Staff names / Board members**: Edit `src/pages/about/AboutPages.js`
- **Prefects list**: Edit `src/pages/students/StudentPages.js`  
- **Google Maps location**: Edit `src/pages/Contact.js` — replace the iframe `src` URL
- **Social media links**: Edit `src/components/Footer.js` and `src/pages/Contact.js`
- **Phone / Address**: Search for `075 260 9911` and `Thoppur` to find and update

---

## 🎨 Colour Theme

Edit CSS variables in `src/App.css` at the top:
```css
--green: #1a5c3a;
--gold: #c9a84c;
--cream: #f9f5ee;
```

---

## 📞 Support
**TPR Tech | 075 260 9911**
