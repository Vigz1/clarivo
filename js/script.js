
// 1. LESSON CONTENT
const lessons = [
    {
        title: "Understanding the Web",
        intro: "Learn how websites work and how the internet connects people to information around the world.",
        body: `
            <h2>What is the World Wide Web?</h2>
            <p>The World Wide Web is a collection of interconnected pages and resources that people can access through the internet using a web browser.</p>
            <p>When you visit a website, your browser requests information from a web server and displays the content it receives.</p>

            <h2>How does it work?</h2>
            <p>Websites are commonly built using three core technologies: HTML, CSS and JavaScript.</p>
            <ul>
                <li>HTML provides the structure of a webpage.</li>
                <li>CSS controls its appearance and layout.</li>
                <li>JavaScript adds interaction and functionality.</li>
            </ul>

            <h2>Why is this important?</h2>
            <p>Understanding these technologies provides the foundation for building websites and interactive applications.</p>
        `,
        glossary: [
            ["Internet", "A global network connecting computers and devices."],
            ["Browser", "An application used to access and view websites."],
            ["Web Server", "A computer that stores and delivers website content."]
        ]
    },
    {
        title: "Introduction to HTML",
        intro: "Discover how HTML gives structure and meaning to the content displayed on a webpage.",
        body: `
            <h2>What is HTML?</h2>
            <p>HTML stands for HyperText Markup Language. It is the standard language used to structure content on the web.</p>

            <h2>Understanding HTML elements</h2>
            <p>HTML uses elements to organise content. These elements are usually written using opening and closing tags.</p>
            <ul>
                <li>Headings organise titles and sections.</li>
                <li>Paragraphs contain blocks of text.</li>
                <li>Links connect one page to another.</li>
                <li>Images display visual content.</li>
            </ul>

            <h2>Why does HTML matter?</h2>
            <p>Without HTML, browsers would not have a structured way to understand and display webpage content.</p>
        `,
        glossary: [
            ["HTML", "The markup language used to structure web content."],
            ["Element", "A building block of an HTML document."],
            ["Tag", "The markup used to define an HTML element."]
        ]
    },
    {
        title: "Understanding CSS",
        intro: "Learn how CSS controls the appearance, layout and visual presentation of websites.",
        body: `
            <h2>What is CSS?</h2>
            <p>CSS stands for Cascading Style Sheets. It is used to style HTML elements and control how webpages look.</p>

            <h2>What can CSS do?</h2>
            <p>CSS allows developers to control colours, typography, spacing, borders and page layouts.</p>
            <ul>
                <li>Colours establish visual identity.</li>
                <li>Typography improves readability.</li>
                <li>Spacing creates visual balance.</li>
                <li>Layouts organise webpage content.</li>
            </ul>

            <h2>Responsive design</h2>
            <p>CSS media queries help websites adapt to different screen sizes, including phones, tablets and desktop computers.</p>
        `,
        glossary: [
            ["CSS", "The language used to style and arrange webpage content."],
            ["Selector", "A pattern used to target HTML elements for styling."],
            ["Responsive Design", "An approach that adapts layouts to different screen sizes."]
        ]
    },
    {
        title: "JavaScript Fundamentals",
        intro: "Explore how JavaScript makes websites interactive and responsive to user actions.",
        body: `
            <h2>What is JavaScript?</h2>
            <p>JavaScript is a programming language that allows developers to add functionality and interactivity to websites.</p>

            <h2>What can JavaScript do?</h2>
            <p>JavaScript can respond to user actions, update webpage content and work with stored information.</p>
            <ul>
                <li>Variables store information.</li>
                <li>Functions organise reusable instructions.</li>
                <li>Events respond to user actions.</li>
                <li>The DOM allows JavaScript to interact with webpage elements.</li>
            </ul>

            <h2>JavaScript in action</h2>
            <p>When you click a button and something changes on a webpage, JavaScript may be responsible for that interaction.</p>
        `,
        glossary: [
            ["JavaScript", "A programming language used to add interactivity to websites."],
            ["Function", "A reusable block of code that performs a task."],
            ["DOM", "A representation of a webpage that JavaScript can access and modify."]
        ]
    }
];


// 2. READING ASSISTANT RESPONSES
const assistantResponses = [
    {
        explanation: "The web is a collection of pages you can open using a browser. When you visit a website, your browser requests information from a web server and displays it for you.",
        hint: "Think of your browser as the window you use to view websites, and the web server as the computer that sends the website to your browser."
    },
    {
        explanation: "HTML organises the content on a webpage. It tells the browser which parts are headings, paragraphs, images, links and other elements.",
        hint: "Think of HTML as the skeleton of a webpage. It gives the content its structure."
    },
    {
        explanation: "CSS controls how a webpage looks. It changes colours, fonts, spacing and layout, and helps a page fit different screen sizes.",
        hint: "If HTML is the skeleton, CSS is the appearance. It determines how the webpage looks."
    },
    {
        explanation: "JavaScript makes webpages interactive. It can respond to clicks, change content and remember information.",
        hint: "Think of JavaScript as the part that makes a webpage respond to what you do."
    }
];


// 3. SELECT PAGE ELEMENTS
const lessonButtons = document.querySelectorAll(".lesson-link");
const lessonTitle = document.getElementById("lesson-title");
const lessonIntro = document.getElementById("lesson-intro");
const lessonBody = document.getElementById("lesson-body");
const lessonNumber = document.querySelector(".lesson-number");
const glossaryList = document.getElementById("glossary-list");

const simplifyButton = document.getElementById("simplify-button");
const assistantResult = document.getElementById("assistant-result");
const simpleExplanation = document.getElementById("simple-explanation");
const learningHint = document.getElementById("learning-hint");

const completeButton = document.getElementById("complete-lesson");
const progressText = document.getElementById("progress-text");
const progressFill = document.getElementById("progress-fill");

const increaseFontButton = document.getElementById("increase-font");
const decreaseFontButton = document.getElementById("decrease-font");
const fontSizeValue = document.getElementById("font-size-value");

const themeButton = document.getElementById("theme-toggle");


// 4. READING PROGRESS TRACKER
function loadCompletedLessons() {
    try {
        const savedProgress = JSON.parse(
            localStorage.getItem("clarivoProgress") || "[]"
        );

        if (!Array.isArray(savedProgress)) {
            return [];
        }

        return [...new Set(
            savedProgress.filter(
                index => Number.isInteger(index) &&
                index >= 0 &&
                index < lessons.length
            )
        )];
    } catch {
        return [];
    }
}

let completedLessons = loadCompletedLessons();
let currentLessonIndex = 0;

function updateProgress() {
    const completedCount = completedLessons.length;
    const percentage = (completedCount / lessons.length) * 100;

    progressText.textContent =
        `${completedCount} of ${lessons.length} lessons completed`;

    progressFill.style.width = `${percentage}%`;
}

function updateCompleteButton() {
    const isCompleted = completedLessons.includes(currentLessonIndex);

    completeButton.textContent = isCompleted
        ? "Completed ✓"
        : "Mark lesson as complete";

    completeButton.disabled = isCompleted;
}

completeButton.addEventListener("click", () => {
    if (!completedLessons.includes(currentLessonIndex)) {
        completedLessons.push(currentLessonIndex);

        localStorage.setItem(
            "clarivoProgress",
            JSON.stringify(completedLessons)
        );

        updateProgress();
        updateCompleteButton();
    }
});


// 5. DISPLAY A SELECTED LESSON
function displayLesson(index) {
    if (index < 0 || index >= lessons.length) return;

    currentLessonIndex = index;

    const lesson = lessons[index];

    // Reset the Reading Assistant
    assistantResult.hidden = true;
    simplifyButton.textContent = "Explain this lesson simply";

    // Update lesson content
    lessonTitle.textContent = lesson.title;
    lessonIntro.textContent = lesson.intro;
    lessonBody.innerHTML = lesson.body;

    lessonNumber.textContent =
        `LESSON ${String(index + 1).padStart(2, "0")}`;

    // Update glossary
    glossaryList.innerHTML = lesson.glossary.map(([term, definition]) => `
        <div class="glossary-item">
            <h3>${term}</h3>
            <p>${definition}</p>
        </div>
    `).join("");

    // Highlight selected lesson
    lessonButtons.forEach((button, buttonIndex) => {
        button.classList.toggle("active", buttonIndex === index);
    });

    updateCompleteButton();
}


// 6. LESSON NAVIGATION
lessonButtons.forEach(button => {
    button.addEventListener("click", () => {
        const lessonIndex = Number(button.dataset.lesson);
        displayLesson(lessonIndex);
    });
});


// 7. FONT SIZE CONTROLS
let currentFontSize = Number(
    localStorage.getItem("clarivoFontSize")
) || 16;

currentFontSize = Math.min(24, Math.max(12, currentFontSize));

function updateFontSize() {
    lessonBody.style.fontSize = `${currentFontSize}px`;
    fontSizeValue.textContent = `${currentFontSize}px`;

    localStorage.setItem(
        "clarivoFontSize",
        currentFontSize
    );
}

increaseFontButton.addEventListener("click", () => {
    if (currentFontSize < 24) {
        currentFontSize += 2;
        updateFontSize();
    }
});

decreaseFontButton.addEventListener("click", () => {
    if (currentFontSize > 12) {
        currentFontSize -= 2;
        updateFontSize();
    }
});


// 8. READING THEME CONTROLS
const themes = ["light", "dark", "high-contrast"];

let currentTheme = localStorage.getItem("clarivoTheme") || "light";

if (!themes.includes(currentTheme)) {
    currentTheme = "light";
}

function updateTheme() {
    document.body.classList.remove("dark-mode", "high-contrast");

    if (currentTheme === "dark") {
        document.body.classList.add("dark-mode");
    }

    if (currentTheme === "high-contrast") {
        document.body.classList.add("high-contrast");
    }

    const nextTheme = themes[
        (themes.indexOf(currentTheme) + 1) % themes.length
    ];

    themeButton.textContent =
        nextTheme === "dark" ? "Dark mode" :
        nextTheme === "high-contrast" ? "High contrast" :
        "Light mode";

    themeButton.setAttribute(
        "aria-label",
        `Switch to ${nextTheme} reading mode`
    );

    localStorage.setItem("clarivoTheme", currentTheme);
}

themeButton.addEventListener("click", () => {
    const currentIndex = themes.indexOf(currentTheme);

    currentTheme = themes[
        (currentIndex + 1) % themes.length
    ];

    updateTheme();
});


// 9. KEYBOARD NAVIGATION
lessonButtons.forEach((button, index) => {
    button.addEventListener("keydown", event => {
        let nextIndex = index;

        if (event.key === "ArrowDown") {
            nextIndex = (index + 1) % lessonButtons.length;
        } else if (event.key === "ArrowUp") {
            nextIndex = (index - 1 + lessonButtons.length) % lessonButtons.length;
        } else if (event.key === "Home") {
            nextIndex = 0;
        } else if (event.key === "End") {
            nextIndex = lessonButtons.length - 1;
        } else {
            return;
        }

        event.preventDefault();

        lessonButtons[nextIndex].focus();
        lessonButtons[nextIndex].click();
    });
});


// 10. READING ASSISTANT
simplifyButton.addEventListener("click", () => {
    if (assistantResult.hidden) {
        const response = assistantResponses[currentLessonIndex];

        simpleExplanation.textContent = response.explanation;
        learningHint.textContent = response.hint;

        assistantResult.hidden = false;
        simplifyButton.textContent = "Hide explanation";
    } else {
        assistantResult.hidden = true;
        simplifyButton.textContent = "Explain this lesson simply";
    }
});


// 11. INITIALISE CLARIVO
displayLesson(0);
updateProgress();
updateFontSize();
updateTheme();
