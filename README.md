
# Clarivo — Learning, made clearer.

An accessibility-first learning reader designed to make digital learning more comfortable, understandable and inclusive.

## Live Demo

[Visit Clarivo](https://clarivo-kappa.vercel.app/)

## Screenshots

### Desktop — Light Mode
![Desktop Light Mode](Screenshots/desktop-light.png)

### Mobile Layout
![Mobile Layout](Screenshots/mobile.png)

### Tablet Layout
![Tablet Layout](Screenshots/tablet.png)

### Dark Mode
![Dark Mode](Screenshots/dark-mode.png)

### High Contrast Mode
![High Contrast Mode](Screenshots/high-contrast.png)

### Reading Assistant
![Reading Assistant](Screenshots/reading-assistant.png)

### Glossary
![Glossary](Screenshots/glossary.png)

### Reading Progress
![Reading Progress](Screenshots/reading-progress.png)

### Font Controls
![Font Controls](Screenshots/font-controls.png)

## About the Project

Clarivo is a frontend capstone project focused on improving the digital reading and learning experience.

It provides learners with a clean reading environment and accessibility features that allow them to customise how they interact with learning materials.

The project explores how thoughtful interface design and frontend functionality can make educational content easier to access and understand.

## Features

- **Lesson Viewer:** Navigate between four sample web development lessons.
- **Reading Customisation:** Increase or decrease reading font size.
- **Reading Themes:** Switch between light, dark and high-contrast modes.
- **Dynamic Glossary:** View relevant learning terms and definitions for each lesson.
- **Reading Progress Tracker:** Mark lessons as complete and track progress.
- **Persistent Settings:** Save reading preferences and progress using browser local storage.
- **Reading Assistant:** Access curated simplified explanations and learning hints.
- **Keyboard Navigation:** Navigate lessons using arrow keys, Home and End.
- **Responsive Layout:** Adapt the interface for desktop, tablet and mobile screens.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Browser Local Storage
- Git and GitHub
- Vercel

## Project Structure

```text
clarivo/
├── css/
│   └── style.css
├── js/
│   └── script.js
├── Screenshots/
├── index.html
└── README.md
```

## Getting Started

To run Clarivo locally:

1. Clone the repository:

   `git clone https://github.com/Vigz1/clarivo.git`

2. Open the project folder:

   `cd clarivo`

3. Open `index.html` in your browser, or use the Live Server extension in Visual Studio Code.

No additional dependencies or API keys are required.

## Accessibility Considerations

Clarivo incorporates accessibility-focused features, including:

- Keyboard-accessible lesson navigation.
- Visible keyboard focus indicators.
- Adjustable reading font size.
- High-contrast reading mode.
- Reduced-motion support.
- Persistent user reading preferences.

## Project Decisions

- **Frontend-only implementation:** HTML, CSS and JavaScript were used to keep the application lightweight and easy to run.
- **Rule-based Reading Assistant:** Curated explanations and hints were used instead of an external AI API.
- **Local Storage:** Reading progress, font size and theme preferences persist between visits.
- **Responsive Design:** CSS Grid and media queries adapt the interface to different screen sizes.


## AI Use & Reflection

AI tools were used as development support throughout the Clarivo project. I used ChatGPT to help interpret the project requirements, plan the application structure, understand HTML, CSS and JavaScript concepts, troubleshoot errors, review implementation decisions and improve the user interface.

I remained involved in the development process by implementing changes, testing features, reviewing suggested code and checking that the application behaved as expected.

### AI Feature Implementation

Clarivo's Reading Assistant uses a rule-based approach rather than an external AI API. It displays curated simplified explanations and learning hints corresponding to the selected lesson.

This approach was chosen to keep the application lightweight, avoid external API dependencies and provide predictable learning support.

### Verification & Learning

I tested the main application features, including lesson navigation, reading themes, font-size controls, glossary updates, keyboard navigation and reading-progress persistence. I also reviewed and corrected implementation issues during development.

The project helped me strengthen my understanding of frontend development, debugging, responsive design, browser storage and accessibility-focused interface design.

## Demo Video

[Watch the Clarivo Project Demonstration](https://drive.google.com/file/d/12JD8jzfuKwlbx3AiWPN5yEY4qltxyIKC/view?usp=sharing)

## Design Resources

Colour palette: [View Colour Palette](https://coolors.co/17243a-24344f-7866d8-efedfc-f7f8fc-ffffff-263247-8490a3-27866a)

![Clarivo Colour Palette](Screenshots/clarivo-colour-palette.png)


Presentation: [View Project Presentation](Presentation/Clarivo_Capstone_Presentation.pdf)

## Author

Francis Akabogu

Graphic Designer | Frontend Developer

GitHub: [Vigz1](https://github.com/Vigz1)

---

Built as a frontend capstone project.
