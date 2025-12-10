
# ✅ **FINAL COPILOT PROJECT INSTRUCTION — Restaurant/Café Website (FULL SPEC)**

## 📌 **Project Overview**

Build a **responsive, multi-page Restaurant/Coffee Shop website** using **React + Vite** with:

* Modern, clean, cozy aesthetic
* Smooth scroll animations
* Reversible counters
* Auto-adjusting text contrast
* Fully responsive layouts
* Pages: **Home, Menu, Gallery, Reservations, About, Contact**

---

# 🧱 **Technologies Copilot Must Use**

* React + Vite
* React Router
* CSS Modules **OR** TailwindCSS
* Framer Motion
* Intersection Observer (custom hooks)
* Lightbox (for gallery)
* Google Fonts (Serif for headings, Sans-serif for body)

---

# 🎨 **Complete Color Palette**

Use these EXACT colors across the project:

| Token                      | Hex       |
| -------------------------- | --------- |
| background                 | `#faf5ee` |
| foreground                 | `#2b2b28` |
| input                      | `#fff9f2` |
| primary                    | `#c85a3a` |
| primary-foreground         | `#ffffff` |
| secondary                  | `#e9e2d7` |
| secondary-foreground       | `#3a352f` |
| muted                      | `#f4eee6` |
| muted-foreground           | `#8a8176` |
| success                    | `#3e7a4a` |
| success-foreground         | `#ffffff` |
| accent                     | `#9aa77a` |
| accent-foreground          | `#ffffff` |
| destructive                | `#b93a2b` |
| destructive-foreground     | `#ffffff` |
| warning                    | `#d19a3a` |
| warning-foreground         | `#1f1a16` |
| card                       | `#ffffff` |
| card-foreground            | `#2b2723` |
| sidebar                    | `#f7f1e9` |
| sidebar-foreground         | `#3a352f` |
| sidebar-primary            | `#c85a3a` |
| sidebar-primary-foreground | `#ffffff` |

---

# 🏗️ **Pages to Build**

Copilot MUST generate these pages:

* **Home**
* **Menu**
* **Gallery**
* **Reservations**
* **About**
* **Contact**

---

# 🧭 **Global Layout Requirements**

### Navbar:

* Logo left
* Nav centered/right
* Highlighted button: **“Reserve a Table”**

### Footer:

* Address
* Opening hours
* Email + phone
* Social icons
* Newsletter signup

---

# 🏡 **Home Page Structure**

### 1. Hero Section

* Full-width background image
* Restaurant name
* Short tagline
* Primary CTA: **Reserve a table**
* Secondary CTA: **View Menu**
* Auto-contrast text

### 2. Highlights Section

3–4 cards:

* Cuisine
* Café
* Ambiance
* Location

### 3. Featured Dishes

Horizontal scroll cards:

* Image
* Name
* Short description
* Price

### 4. Testimonials Preview

3 cards with button “See all reviews”.

### 5. Quick Info Strip

Icons + text:

* Opening hours
* Location
* Phone

---

# 🍽️ **Menu Page**

* Category filters:

  * Breakfast
  * Lunch
  * Dinner
  * Drinks
  * Desserts
* Each item:

  * Name
  * Short description
  * Price
  * Dietary tags: V, VG, GF
* Optional “Chef’s Suggestions”

---

# 📸 **Gallery Page**

* Masonry grid
* Lightbox on click
* Filters:

  * Interior
  * Dishes
  * Coffee
  * Events

---

# 📆 **Reservations Page**

Form fields:

* Date picker
* Time
* Number of people
* Name
* Phone
* Email
* Notes
* Time slot selector
* Confirmation area

---

# 🧑‍🍳 **About Page**

Sections:

* Story
* Chef/team cards
* Values with icons
* Timeline / milestones

---

# 📍 **Contact Page**

* Map embed
* Full address
* Contact form
* Opening hours table
* Parking/transport info

---

# ✨ **Scroll Animations (MANDATORY)**

Copilot MUST animate **ALL cards** across ALL pages:

### Components requiring animation:

* Hero elements
* Feature cards
* Menu category cards
* Menu item cards
* Dish cards
* Gallery images
* Testimonial cards
* Statistic counters
* CTA section

### Animation Rules:

* Trigger animation **when entering viewport**
* **Reverse / reset** when leaving viewport
* Animate again when scrolling back
* Use custom IntersectionObserver hook
* Use Framer Motion for:

  * fade-up
  * slide-in
  * scale-in

---

# 🔢 **Reversible Counters (Stats Section)**

Copilot MUST implement counters that:

* Animate from 0 → final value
* Reset back to 0 when leaving viewport
* Play again when re-entering

Examples:

* “Years of Experience”
* “Daily Visitors”
* “Served Customers”
* “Monthly Reservations”

---

# 👁️ **Auto-Contrast Text System (MANDATORY)**

Copilot must implement a reusable helper:

### `useAutoTextContrast()`

Receives:

* hex color **OR** DOM element with background image

Returns:

* `#ffffff` if background is dark
* `#2b2b28` if background is light
* `#111111` for mid-brightness

Used in:

* Hero section
* CTA section
* Cards with images
* Any dynamic background

### Rules:

* NEVER use white text on light backgrounds
* Auto-adjust text for readability

---

# 🎯 **Final CTA Section**

Copilot must ensure:

* Text color auto-adjusts
* High contrast
* Background responsive
* Animated buttons
* Soft shadows
* Full-width layout

---

# 📱 **Responsiveness Requirements**

### Mobile:

* Collapsible nav
* Stacked sections
* Full-width images
* Cards become 1-per-row

### Tablet:

* 2-column grids

### Desktop:

* 3–4 columns
* Full hero height

---

# 💫 **Micro-Interactions**

Copilot must include:

* Hover effects on cards & buttons
* Smooth scrolling
* Light parallax on hero
* Animated gallery opening
* Button ripple effect (optional)

---

# 🧩 **Reusable Utilities Copilot Must Implement**

* `useInViewAnimation.js`
* `useCounterOnView.js`
* `useAutoTextContrast.js`
* `ScrollAnimationWrapper.jsx`

---

# 🗂️ **Component Structure (REQUIRED)**

```
src/
  components/
    Navbar.jsx
    Footer.jsx
    Hero.jsx
    Highlights.jsx
    DishCard.jsx
    FeaturedDishes.jsx
    Testimonials.jsx
    Stats.jsx
    FinalCTA.jsx
    MenuCategories.jsx
    MenuList.jsx
    MenuItemCard.jsx
    GalleryGrid.jsx
    Lightbox.jsx
    ReservationForm.jsx
    Story.jsx
    TeamSection.jsx
    ContactForm.jsx

  hooks/
    useInViewAnimation.js
    useCounterOnView.js
    useAutoTextContrast.js

  pages/
    Home.jsx
    Menu.jsx
    Gallery.jsx
    Reservations.jsx
    About.jsx
    Contact.jsx

  assets/
    images/
```

---


