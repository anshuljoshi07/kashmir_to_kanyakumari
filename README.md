# Kashmir to Kanyakumari — India's Hidden Gems

An elite, high-fidelity travel editorial dashboard showcasing the uncharted, surreal, and forgotten wonders of India from Kashmir to Kanyakumari. 

Featuring interactive routes mapped through night trains and buses, curated ratings, and detailed cultural highlights of India's most extraordinary destinations.

👉 **Live Site:** [https://anshuljoshi07.github.io/kashmir_to_kanyakumari/](https://anshuljoshi07.github.io/kashmir_to_kanyakumari/)

---

## ✨ Features

- **Interactive glowing SVG Map of India:** Dynamic visual path tracing, pulsing route stop points, and coordinated spotlight overlays.
- **Glassmorphic Travel Editorial Design:** Premium dark mode styling using tailored HSL color tokens, thin glowing boundaries, and custom web typography (`Outfit` and `Inter`).
- **Off-Grid Route Itineraries:** Curated travel plans from Kashmir to Kanyakumari using buses and night trains (History + Geology, Tribal Arc, Coastlines, Monasteries, Deserts).
- **Comprehensive Place Summaries:** Rating breakdown, best seasons to visit, travel notes, and a spotlight on why each destination is unique.
- **Mobile-Responsive Layout:** Engineered to scale flawlessly from small mobile devices up to large desktop screens.

---

## 🛠️ Technology Stack

- **Core:** React 19 + Vite (Fast HMR compilation)
- **Styling:** Vanilla CSS (Glassmorphic variables & custom keyframe animations)
- **Deployment:** GitHub Actions CI/CD to GitHub Pages

---

## 🚀 Local Development

Follow these steps to run the project locally on your machine:

1. **Clone the repository:**
   ```bash
   git clone git@github.com:anshuljoshi07/kashmir_to_kanyakumari.git
   cd kashmir_to_kanyakumari
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the local development server:**
   ```bash
   npm run dev
   ```
   Open **[http://localhost:5173/](http://localhost:5173/)** in your browser.

4. **Compile production bundle:**
   ```bash
   npm run build
   ```

---

## ⚙️ Automated Deployment

This project uses **GitHub Actions** for fully automated deployment:
- Pushing to the `main` branch automatically triggers the `.github/workflows/deploy.yml` pipeline.
- The action builds the minified React/Vite assets and pushes them directly to GitHub Pages.
