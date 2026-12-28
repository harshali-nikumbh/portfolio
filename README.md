<div align="center">

# Harshali Nikumbh

### Beyond the Code

**Personal Portfolio · Creative Frontend Development · Software Engineering**

A space where engineering meets creativity — built to showcase my work, document my journey, and turn a traditional portfolio into an interactive web experience.

[**Explore the live portfolio ↗**](https://portfolio-sigma-eight-hf2iihifno.vercel.app/)

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-18181b?style=flat-square&logo=vercel&logoColor=white)](https://portfolio-sigma-eight-hf2iihifno.vercel.app/)

**17 projects · 4 certifications · No external animation libraries**

</div>

---

## About

This portfolio is a personal collection of my projects, technical skills, certifications, and experiences as an Electronics & Telecommunication Engineering student with an interest in software development, AI, and embedded systems.

Rather than building a conventional static résumé website, I wanted to explore how thoughtful design, native browser APIs, and interactive motion can make a portfolio more engaging and memorable.

The result is a responsive, dependency-free frontend with custom animations, a muted visual palette, and a focus on both functionality and creative expression.

## Features

| Feature                     | Description                                                                          |
| :-------------------------- | :----------------------------------------------------------------------------------- |
| **Interactive 3D effects**  | Pointer-responsive cards with subtle perspective transforms and varied motion.       |
| **Custom sparkle cursor**   | A glowing cursor with a fading particle trail, rendered using the Canvas API.        |
| **Scroll-based animations** | Staggered content reveals, animated counters, and a reading progress indicator.      |
| **Dynamic project gallery** | Filter projects by domain, explore additional work, and open detailed project views. |
| **Responsive navigation**   | Layouts for desktop, tablet, and mobile, with active section indicators.             |
| **Professional journey**    | Education, internship experience, certifications, skills, and a downloadable résumé. |
| **Motion preferences**      | Reduced-motion support and pointer effects adapted for touch devices.                |
| **Direct deployment**       | Static hosting through Vercel with GitHub integration.                               |

## Selected Projects

The portfolio brings together work across multiple engineering and software domains.

| Project                         | Domain                             | Overview                                                                       |
| :------------------------------ | :--------------------------------- | :----------------------------------------------------------------------------- |
| **HarWi**                       | AI / Full Stack                    | An AI companion exploring supportive conversations and multi-agent workflows.  |
| **Rift Courier**                | Creative Coding / Game Development | A sci-fi browser arcade game with procedural visuals and interactive gameplay. |
| **PlacePrep**                   | Full Stack                         | A platform for organizing placement preparation and tracking progress.         |
| **InterviewIQ**                 | AI / Full Stack                    | An AI-powered interview practice and feedback platform.                        |
| **Sales Dashboard**             | Frontend / Data Visualization      | An interactive interface for exploring sales analytics.                        |
| **E-Waste Toxicity Prediction** | Embedded Systems / IoT             | A sensor-based environmental monitoring and toxicity prediction project.       |

Explore all projects, individual technology stacks, and available source code or demo links on the [live portfolio](https://portfolio-sigma-eight-hf2iihifno.vercel.app/#work).

## Technical Implementation

The portfolio itself is developed using native web technologies rather than a frontend framework.

| Technology                     | Role                                                                             |
| :----------------------------- | :------------------------------------------------------------------------------- |
| HTML5                          | Semantic page structure and native project dialogs                               |
| CSS3                           | Responsive layouts, custom properties, transitions, keyframes, and 3D transforms |
| JavaScript (ES6+)              | DOM rendering, event handling, project filtering, and interactive functionality  |
| Canvas API                     | Custom cursor particle rendering                                                 |
| Intersection Observer API      | Viewport-triggered reveals and visibility-aware animations                       |
| requestAnimationFrame          | Frame-synchronized animation updates                                             |
| Pointer Events & Media Queries | Pointer-driven interactions and device-specific behavior                         |
| Git & GitHub                   | Version control and source code management                                       |
| Vercel                         | Static hosting and automated deployments                                         |

### How the interactions work

- **Scroll reveals:** Intersection Observer detects elements entering the viewport and triggers CSS transitions with staggered delays.
- **3D hover effects:** Pointer coordinates are translated into rotation and position values to create subtle depth.
- **Sparkle cursor:** Canvas draws short-lived particles that follow pointer movement; animation work stops when the trail has faded.
- **Project details:** Project metadata is stored in JavaScript and dynamically rendered into the gallery and native HTML dialogs.
- **Performance:** Off-screen decorative animations are paused, and frame-based updates are used for interactive effects.

No npm dependencies, build tools, React, GSAP, or Three.js are required to run this portfolio.

## Project Structure

```text
portfolio/
├── assets/
│   ├── fonts/                    # Locally hosted typography and font licenses
│   ├── favicon.svg              # Website icon
│   ├── portrait.webp             # Profile photograph
│   └── Harshali_Nikumbh_Resume.pdf
├── index.html                    # Page structure and content
├── style.css                     # Layout, styling, responsiveness and motion
├── app.js                        # Project data, rendering and interactions
├── vercel.json                   # Static deployment configuration
├── .gitignore
└── README.md
```

## Run Locally

Clone the repository:

```bash
git clone https://github.com/harshali-nikumbh/portfolio.git
cd portfolio
```

Open the folder in VS Code and launch `index.html` using the **Live Server** extension.

No dependency installation or build command is needed.

Alternatively, if Python is installed, start a local server:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Deployment

The portfolio is hosted on **Vercel** and connected to this GitHub repository. Changes pushed to the `main` branch trigger a production deployment, keeping the public portfolio URL consistent across updates.

## Connect

I'm interested in building meaningful software, exploring new technologies, and collaborating on creative engineering projects.

- **Portfolio:** [Live Website](https://portfolio-sigma-eight-hf2iihifno.vercel.app/)
- **GitHub:** [harshali-nikumbh](https://github.com/harshali-nikumbh)
- **LinkedIn:** [Harshali Nikumbh](https://www.linkedin.com/in/harshali-nikumbh/)

---

<div align="center">

**Harshali Nikumbh**

Engineering with curiosity. Building with purpose.

</div>
