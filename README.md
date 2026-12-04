# QuickCab – Online Cab Booking System

A clean, frontend-only prototype of an online cab booking website built with **HTML5**, **CSS3** and **JavaScript**.

Users can enter pickup & destination locations, choose a cab category (Mini / Sedan / SUV), see an estimated fare, review a booking summary and receive a simulated confirmation.

> **Note:** This is a demonstration prototype only.  
> There is no backend, database, live cab tracking, GPS or real payment gateway. All fares and bookings are illustrative.

---

## Live Demo

You can open the project locally by downloading / cloning the repository and opening `index.html` in any modern browser.

```bash
# After cloning
open index.html          # macOS
start index.html         # Windows
xdg-open index.html      # Linux
```

If you host it (for example on **GitHub Pages**), replace this section with your live URL:

```
[https://quickcabbookings.netlify.app/](https://quickcabbookings.netlify.app/)
```

---

## Features

- Responsive homepage with clear call-to-action
- Multi-step booking flow (Trip details → Cab selection → Summary → Confirmation)
- Form validation with accessible error messages
- Three cab categories with illustrative base + per-km pricing
- Deterministic fare estimation
- Mobile-friendly navigation and layout
- Accessible markup (ARIA attributes, labels, focus styles)

---

## Team Members & Roles

| Name                  | Role                                      | Main Contribution                                                                 |
|-----------------------|-------------------------------------------|-----------------------------------------------------------------------------------|
| **Jordan Ranjan**     | Project Leader                            | System Architecture, complete HTML structure (`index.html`), integration, timeline & conclusion |
| **Shreshtha Holkar**  | Requirements & Testing Analyst            | Full Software Requirements Specification (SRS) + complete Testing section (TC-01 to TC-10) |
| **Payal Kagade**      | System Designer                           | All system diagrams (Use Case, DFD Level 0 & 1, Conceptual ERD, Booking Flowchart) |
| **Sanskar Mali**      | Frontend Visual Designer                  | Complete CSS design system (`style.css`) – layout, responsive design & accessibility styling |
| **Suryapratap Patil** | Frontend Logic Developer                  | Complete client-side logic (`script.js`) – validation, fare engine, step control & confirmation |

---

## Project Structure

```
├── index.html          # Complete page structure
├── style.css           # Design system & responsive styles
├── script.js           # All interactive behaviour
└── README.md           # This file
```

---

## Technologies Used

- **HTML5** – Semantic structure & accessibility
- **CSS3** – Flexbox, Grid, custom properties, responsive design
- **JavaScript (Vanilla)** – Form validation, state management, fare calculation, multi-step UI
- **Google Fonts** – Barlow & Barlow Condensed

---

## How to Run Locally

1. Clone the repository  
   ```bash
   git clone https://github.com/your-username/your-repo-name.git
   cd your-repo-name
   ```

2. Open `index.html` in your browser  
   (Double-click the file or use Live Server in VS Code)

No build tools or package installation required.

---

## Functional Requirements Covered

| ID     | Requirement              | Status |
|--------|--------------------------|--------|
| FR-01  | Homepage Display         | ✅     |
| FR-02  | Trip Details Input       | ✅     |
| FR-03  | Input Validation         | ✅     |
| FR-04  | Cab Selection            | ✅     |
| FR-05  | Fare Estimation          | ✅     |
| FR-06  | Booking Summary          | ✅     |
| FR-07  | Booking Confirmation     | ✅     |
| FR-08  | Navigation               | ✅     |
| FR-09  | Responsive Interface     | ✅     |

---

## Licence

This is a student academic project created for learning purposes.
