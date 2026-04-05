import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Check if already seeded
  const existingLanguages = await prisma.language.count();
  if (existingLanguages > 7) {
    console.log("Database already has new languages. Skipping full re-seed.");
    return;
  }

  if (existingLanguages === 0) {

  // ═══════════════════════════════════════════════════════════════════════
  //  LANGUAGES
  // ═══════════════════════════════════════════════════════════════════════

  const html = await prisma.language.create({
    data: {
      name: "HTML",
      slug: "html",
      description:
        "The standard markup language for creating web pages. HTML describes the structure of a web page and tells the browser how to display content.",
      icon: "html5",
      color: "#E34F26",
      difficulty: "beginner",
      order: 1,
      useCases: [
        "Web page structure",
        "Email templates",
        "Web applications",
        "Documentation",
      ],
      strengths: [
        "Universal browser support",
        "Easy to learn",
        "Foundation of the web",
        "Great documentation",
      ],
    },
  });

  const css = await prisma.language.create({
    data: {
      name: "CSS",
      slug: "css",
      description:
        "Cascading Style Sheets is the language used to style and layout web pages. CSS controls colors, fonts, spacing, animations, and responsive design.",
      icon: "css3",
      color: "#1572B6",
      difficulty: "beginner",
      order: 2,
      useCases: [
        "Web page styling",
        "Responsive design",
        "Animations",
        "UI/UX design",
      ],
      strengths: [
        "Separation of concerns",
        "Powerful layout systems",
        "Animation support",
        "Responsive design tools",
      ],
    },
  });

  const javascript = await prisma.language.create({
    data: {
      name: "JavaScript",
      slug: "javascript",
      description:
        "The programming language of the web. JavaScript enables interactive web pages, server-side development, mobile apps, and much more.",
      icon: "javascript",
      color: "#F7DF1E",
      difficulty: "beginner",
      order: 3,
      useCases: [
        "Web development",
        "Server-side (Node.js)",
        "Mobile apps",
        "Desktop apps",
        "Game development",
      ],
      strengths: [
        "Runs everywhere",
        "Huge ecosystem",
        "Full-stack capability",
        "Active community",
        "Versatile",
      ],
    },
  });

  const python = await prisma.language.create({
    data: {
      name: "Python",
      slug: "python",
      description:
        "A versatile, high-level programming language known for its clean syntax and readability. Python is used in web development, data science, AI, automation, and more.",
      icon: "python",
      color: "#3776AB",
      difficulty: "beginner",
      order: 4,
      useCases: [
        "Data science & ML",
        "Web development",
        "Automation & scripting",
        "AI & deep learning",
        "Scientific computing",
      ],
      strengths: [
        "Clean readable syntax",
        "Massive library ecosystem",
        "Great for beginners",
        "Versatile applications",
        "Strong community",
      ],
    },
  });

  const java = await prisma.language.create({
    data: {
      name: "Java",
      slug: "java",
      description:
        "A robust, object-oriented programming language used for enterprise applications, Android development, and large-scale systems. Write once, run anywhere.",
      icon: "java",
      color: "#ED8B00",
      difficulty: "intermediate",
      order: 5,
      useCases: [
        "Enterprise applications",
        "Android development",
        "Web services",
        "Big data",
        "Cloud computing",
      ],
      strengths: [
        "Platform independent",
        "Strong typing",
        "Enterprise-grade",
        "Mature ecosystem",
        "Excellent performance",
      ],
    },
  });

  const csharp = await prisma.language.create({
    data: {
      name: "C#",
      slug: "csharp",
      description:
        "A modern, object-oriented language by Microsoft. C# is used for building Windows applications, games with Unity, web APIs, and enterprise software.",
      icon: "csharp",
      color: "#239120",
      difficulty: "intermediate",
      order: 6,
      useCases: [
        "Game development (Unity)",
        "Windows applications",
        "Web APIs (.NET)",
        "Enterprise software",
        "Cloud services",
      ],
      strengths: [
        "Modern language features",
        "Strong IDE support",
        "Unity game engine",
        ".NET ecosystem",
        "Type safety",
      ],
    },
  });

  const cpp = await prisma.language.create({
    data: {
      name: "C++",
      slug: "cpp",
      description:
        "A powerful, high-performance language used for systems programming, game engines, embedded systems, and performance-critical applications.",
      icon: "cplusplus",
      color: "#00599C",
      difficulty: "intermediate",
      order: 7,
      useCases: [
        "Game engines",
        "Systems programming",
        "Embedded systems",
        "High-performance computing",
        "Operating systems",
      ],
      strengths: [
        "Maximum performance",
        "Hardware-level control",
        "Widely used in industry",
        "Rich standard library",
        "OOP + low-level access",
      ],
    },
  });

  // ═══════════════════════════════════════════════════════════════════════
  //  HTML MODULES, LESSONS & EXERCISES
  // ═══════════════════════════════════════════════════════════════════════

  const htmlM1 = await prisma.module.create({
    data: {
      languageId: html.id,
      title: "HTML Fundamentals",
      description: "Learn the building blocks of every web page",
      order: 1,
    },
  });

  const htmlL1 = await prisma.lesson.create({
    data: {
      moduleId: htmlM1.id,
      title: "Introduction to HTML",
      order: 1,
      type: "theory",
      content: `# Introduction to HTML

HTML stands for **HyperText Markup Language**. It is the standard language used to create and structure content on the web.

## What is HTML?

HTML is not a programming language — it's a *markup language*. It uses **tags** to define elements on a web page such as headings, paragraphs, images, links, and more.

## How HTML Works

Every web page you visit is built with HTML at its core. Your browser reads HTML files and renders them as visual web pages.

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <title>My First Page</title>
  </head>
  <body>
    <h1>Hello, World!</h1>
    <p>This is my first web page.</p>
  </body>
</html>
\`\`\`

## Key Concepts

- **Tags**: HTML uses tags like \`<h1>\`, \`<p>\`, \`<div>\` to define elements
- **Attributes**: Tags can have attributes like \`class\`, \`id\`, \`src\`
- **Nesting**: Elements can contain other elements
- **Document Structure**: Every HTML page has \`<html>\`, \`<head>\`, and \`<body>\`

## Why Learn HTML?

HTML is the **foundation** of all web development. Every website, web app, and email template starts with HTML. It's the first step in becoming a web developer.`,
    },
  });

  await prisma.exercise.createMany({
    data: [
      {
        lessonId: htmlL1.id,
        type: "quiz",
        prompt: "What does HTML stand for?",
        options: JSON.stringify([
          "Hyper Text Markup Language",
          "High Tech Modern Language",
          "Hyper Transfer Markup Language",
          "Home Tool Markup Language",
        ]),
        answer: "Hyper Text Markup Language",
        order: 1,
      },
      {
        lessonId: htmlL1.id,
        type: "quiz",
        prompt: "Which tag is used for the largest heading in HTML?",
        options: JSON.stringify(["<heading>", "<h6>", "<h1>", "<head>"]),
        answer: "<h1>",
        order: 2,
      },
      {
        lessonId: htmlL1.id,
        type: "fill-blank",
        prompt:
          'Complete the HTML tag to create a paragraph: <____>Hello World</____>',
        answer: "p",
        order: 3,
      },
    ],
  });

  const htmlL2 = await prisma.lesson.create({
    data: {
      moduleId: htmlM1.id,
      title: "HTML Tags & Elements",
      order: 2,
      type: "theory",
      content: `# HTML Tags & Elements

## Common HTML Tags

HTML provides many tags for different types of content:

### Text Tags
\`\`\`html
<h1>Main Heading</h1>
<h2>Sub Heading</h2>
<p>A paragraph of text.</p>
<strong>Bold text</strong>
<em>Italic text</em>
<br> <!-- Line break -->
\`\`\`

### Container Tags
\`\`\`html
<div>A generic container</div>
<span>Inline container</span>
<section>A section of content</section>
<article>An article</article>
<header>Page or section header</header>
<footer>Page or section footer</footer>
\`\`\`

### List Tags
\`\`\`html
<ul>
  <li>Unordered list item</li>
</ul>

<ol>
  <li>Ordered list item</li>
</ol>
\`\`\`

### Link & Image Tags
\`\`\`html
<a href="https://example.com">Click here</a>
<img src="photo.jpg" alt="Description">
\`\`\`

## Self-Closing Tags

Some tags don't need a closing tag:
- \`<br>\` — line break
- \`<img>\` — image
- \`<input>\` — form input
- \`<hr>\` — horizontal rule`,
    },
  });

  await prisma.exercise.createMany({
    data: [
      {
        lessonId: htmlL2.id,
        type: "quiz",
        prompt: "Which tag creates an unordered (bulleted) list?",
        options: JSON.stringify(["<ol>", "<ul>", "<list>", "<li>"]),
        answer: "<ul>",
        order: 1,
      },
      {
        lessonId: htmlL2.id,
        type: "fill-blank",
        prompt:
          'Complete the link tag: <a ____="https://example.com">Visit</a>',
        answer: "href",
        order: 2,
      },
    ],
  });

  const htmlL3 = await prisma.lesson.create({
    data: {
      moduleId: htmlM1.id,
      title: "HTML Forms",
      order: 3,
      type: "theory",
      content: `# HTML Forms

Forms allow users to input data and submit it to a server.

## Basic Form Structure

\`\`\`html
<form action="/submit" method="POST">
  <label for="name">Name:</label>
  <input type="text" id="name" name="name">
  
  <label for="email">Email:</label>
  <input type="email" id="email" name="email">
  
  <button type="submit">Submit</button>
</form>
\`\`\`

## Common Input Types

| Type | Description |
|------|------------|
| \`text\` | Single-line text |
| \`email\` | Email address |
| \`password\` | Hidden text |
| \`number\` | Numeric input |
| \`checkbox\` | Check box |
| \`radio\` | Radio button |
| \`submit\` | Submit button |
| \`textarea\` | Multi-line text |

## Form Attributes

- **action**: Where to send the form data
- **method**: HTTP method (GET or POST)
- **name**: Name of the input field
- **placeholder**: Hint text inside the input
- **required**: Makes the field mandatory`,
    },
  });

  await prisma.exercise.createMany({
    data: [
      {
        lessonId: htmlL3.id,
        type: "quiz",
        prompt: "Which input type hides the characters typed by the user?",
        options: JSON.stringify(["hidden", "secret", "password", "encrypted"]),
        answer: "password",
        order: 1,
      },
      {
        lessonId: htmlL3.id,
        type: "quiz",
        prompt: "Which attribute specifies where form data is sent?",
        options: JSON.stringify(["method", "action", "target", "href"]),
        answer: "action",
        order: 2,
      },
    ],
  });

  const htmlL4 = await prisma.lesson.create({
    data: {
      moduleId: htmlM1.id,
      title: "Semantic HTML",
      order: 4,
      type: "theory",
      content: `# Semantic HTML

Semantic HTML uses meaningful tags that describe the *purpose* of the content, not just its appearance.

## Why Semantic HTML?

- **Accessibility**: Screen readers understand the page structure
- **SEO**: Search engines rank semantic pages better
- **Maintainability**: Code is easier to read and maintain
- **Standards**: Following web standards and best practices

## Semantic Tags

\`\`\`html
<header>Site or section header</header>
<nav>Navigation links</nav>
<main>Main content area</main>
<article>Self-contained content</article>
<section>Thematic grouping</section>
<aside>Sidebar or related content</aside>
<footer>Footer information</footer>
<figure>Image with caption</figure>
<figcaption>Caption for a figure</figcaption>
<time>Date/time value</time>
\`\`\`

## Non-Semantic vs Semantic

❌ Non-semantic:
\`\`\`html
<div class="header">
  <div class="nav">...</div>
</div>
\`\`\`

✅ Semantic:
\`\`\`html
<header>
  <nav>...</nav>
</header>
\`\`\`

Both look the same, but the semantic version is more meaningful.`,
    },
  });

  await prisma.exercise.createMany({
    data: [
      {
        lessonId: htmlL4.id,
        type: "quiz",
        prompt: "Which semantic tag represents the main navigation?",
        options: JSON.stringify(["<menu>", "<nav>", "<links>", "<navigation>"]),
        answer: "<nav>",
        order: 1,
      },
    ],
  });

  // ═══════════════════════════════════════════════════════════════════════
  //  CSS MODULES, LESSONS & EXERCISES
  // ═══════════════════════════════════════════════════════════════════════

  const cssM1 = await prisma.module.create({
    data: {
      languageId: css.id,
      title: "CSS Fundamentals",
      description: "Master the art of styling web pages",
      order: 1,
    },
  });

  const cssL1 = await prisma.lesson.create({
    data: {
      moduleId: cssM1.id,
      title: "Introduction to CSS",
      order: 1,
      type: "theory",
      content: `# Introduction to CSS

CSS (Cascading Style Sheets) controls the visual presentation of HTML elements.

## How CSS Works

CSS applies styles to HTML elements using **selectors** and **declarations**:

\`\`\`css
selector {
  property: value;
}
\`\`\`

Example:
\`\`\`css
h1 {
  color: blue;
  font-size: 24px;
}
\`\`\`

## Three Ways to Add CSS

### 1. Inline CSS
\`\`\`html
<p style="color: red;">Red text</p>
\`\`\`

### 2. Internal CSS
\`\`\`html
<style>
  p { color: red; }
</style>
\`\`\`

### 3. External CSS (Recommended)
\`\`\`html
<link rel="stylesheet" href="styles.css">
\`\`\`

## The Cascade

When multiple styles apply to an element, CSS uses specificity and order to determine which wins. This "cascading" behavior is where CSS gets its name.`,
    },
  });

  await prisma.exercise.createMany({
    data: [
      {
        lessonId: cssL1.id,
        type: "quiz",
        prompt: "What does CSS stand for?",
        options: JSON.stringify([
          "Cascading Style Sheets",
          "Computer Style Sheets",
          "Creative Style System",
          "Colorful Style Sheets",
        ]),
        answer: "Cascading Style Sheets",
        order: 1,
      },
      {
        lessonId: cssL1.id,
        type: "quiz",
        prompt: "Which is the recommended way to add CSS to a web page?",
        options: JSON.stringify([
          "Inline styles",
          "Internal <style> tag",
          "External stylesheet",
          "JavaScript",
        ]),
        answer: "External stylesheet",
        order: 2,
      },
    ],
  });

  const cssL2 = await prisma.lesson.create({
    data: {
      moduleId: cssM1.id,
      title: "Selectors",
      order: 2,
      type: "theory",
      content: `# CSS Selectors

Selectors target which HTML elements to style.

## Basic Selectors

\`\`\`css
/* Element selector */
p { color: blue; }

/* Class selector */
.highlight { background: yellow; }

/* ID selector */
#header { font-size: 20px; }

/* Universal selector */
* { margin: 0; }
\`\`\`

## Combinators

\`\`\`css
/* Descendant */
div p { color: red; }

/* Child */
div > p { color: green; }

/* Adjacent sibling */
h1 + p { font-weight: bold; }
\`\`\`

## Pseudo-classes

\`\`\`css
a:hover { color: red; }
li:first-child { font-weight: bold; }
input:focus { border-color: blue; }
\`\`\`

## Specificity (from lowest to highest)

1. Element selectors: \`p\`, \`div\`
2. Class selectors: \`.myClass\`
3. ID selectors: \`#myId\`
4. Inline styles: \`style="..."\``,
    },
  });

  await prisma.exercise.createMany({
    data: [
      {
        lessonId: cssL2.id,
        type: "quiz",
        prompt: "Which selector has the highest specificity?",
        options: JSON.stringify([
          "Element selector",
          "Class selector",
          "ID selector",
          "Universal selector",
        ]),
        answer: "ID selector",
        order: 1,
      },
      {
        lessonId: cssL2.id,
        type: "fill-blank",
        prompt: "To select an element with class 'active', use: ____active { }",
        answer: ".",
        order: 2,
      },
    ],
  });

  const cssL3 = await prisma.lesson.create({
    data: {
      moduleId: cssM1.id,
      title: "Box Model",
      order: 3,
      type: "theory",
      content: `# The CSS Box Model

Every HTML element is treated as a rectangular box with four layers.

## The Four Layers

From inside out:
1. **Content** — The actual content (text, images)
2. **Padding** — Space between content and border
3. **Border** — Line around the padding
4. **Margin** — Space outside the border

\`\`\`css
.box {
  width: 200px;
  padding: 20px;
  border: 2px solid black;
  margin: 10px;
}
\`\`\`

## box-sizing

By default, \`width\` only applies to content. Use \`box-sizing: border-box\` to include padding and border:

\`\`\`css
* {
  box-sizing: border-box;
}
\`\`\`

This is considered a best practice and used in virtually all modern CSS.`,
    },
  });

  const cssL4 = await prisma.lesson.create({
    data: {
      moduleId: cssM1.id,
      title: "Flexbox",
      order: 4,
      type: "theory",
      content: `# CSS Flexbox

Flexbox is a powerful one-dimensional layout system for arranging items in rows or columns.

## Enable Flexbox

\`\`\`css
.container {
  display: flex;
}
\`\`\`

## Key Properties

### Container Properties
\`\`\`css
.container {
  display: flex;
  flex-direction: row;       /* row | column */
  justify-content: center;   /* main axis alignment */
  align-items: center;       /* cross axis alignment */
  gap: 16px;                 /* space between items */
  flex-wrap: wrap;           /* allow wrapping */
}
\`\`\`

### Item Properties
\`\`\`css
.item {
  flex: 1;          /* grow to fill space */
  flex-shrink: 0;   /* don't shrink */
  align-self: end;  /* override align-items for this item */
}
\`\`\`

## Common Patterns

### Center everything
\`\`\`css
.center {
  display: flex;
  justify-content: center;
  align-items: center;
}
\`\`\`

### Space between
\`\`\`css
.spread {
  display: flex;
  justify-content: space-between;
}
\`\`\``,
    },
  });

  await prisma.exercise.createMany({
    data: [
      {
        lessonId: cssL3.id,
        type: "quiz",
        prompt:
          "What is the correct order of the box model from inside to outside?",
        options: JSON.stringify([
          "Content, Padding, Border, Margin",
          "Margin, Border, Padding, Content",
          "Border, Padding, Content, Margin",
          "Content, Border, Padding, Margin",
        ]),
        answer: "Content, Padding, Border, Margin",
        order: 1,
      },
      {
        lessonId: cssL4.id,
        type: "fill-blank",
        prompt:
          "To enable flexbox on a container, set display: ____",
        answer: "flex",
        order: 1,
      },
    ],
  });

  // ═══════════════════════════════════════════════════════════════════════
  //  JAVASCRIPT MODULES, LESSONS & EXERCISES
  // ═══════════════════════════════════════════════════════════════════════

  const jsM1 = await prisma.module.create({
    data: {
      languageId: javascript.id,
      title: "JavaScript Basics",
      description: "Core concepts of JavaScript programming",
      order: 1,
    },
  });

  const jsL1 = await prisma.lesson.create({
    data: {
      moduleId: jsM1.id,
      title: "Variables & Data Types",
      order: 1,
      type: "theory",
      content: `# Variables & Data Types

## Declaring Variables

JavaScript has three ways to declare variables:

\`\`\`javascript
let name = "Alice";     // Can be reassigned
const age = 25;         // Cannot be reassigned
var old = "don't use";  // Old way, avoid
\`\`\`

**Best practice**: Use \`const\` by default, \`let\` when you need to reassign.

## Data Types

### Primitive Types
- **String**: \`"Hello"\` or \`'Hello'\` or \`\\\`Hello\\\`\`
- **Number**: \`42\`, \`3.14\`
- **Boolean**: \`true\`, \`false\`
- **undefined**: Variable declared but no value
- **null**: Intentional absence of value

### Reference Types
- **Object**: \`{ name: "Alice", age: 25 }\`
- **Array**: \`[1, 2, 3]\`

## typeof Operator

\`\`\`javascript
typeof "hello"    // "string"
typeof 42         // "number"
typeof true       // "boolean"
typeof undefined  // "undefined"
typeof null       // "object" (known JS quirk)
typeof [1, 2]     // "object"
\`\`\``,
    },
  });

  await prisma.exercise.createMany({
    data: [
      {
        lessonId: jsL1.id,
        type: "quiz",
        prompt:
          "Which keyword should you prefer for declaring variables that won't be reassigned?",
        options: JSON.stringify(["var", "let", "const", "define"]),
        answer: "const",
        order: 1,
      },
      {
        lessonId: jsL1.id,
        type: "code",
        prompt:
          'Declare a variable called "greeting" and assign it the value "Hello, World!". Then print it using console.log().',
        answer: "Hello, World!",
        starterCode:
          '// Declare a variable and print it\n',
        language: "javascript",
        testCases: JSON.stringify([{ input: "", expectedOutput: "Hello, World!" }]),
        order: 2,
      },
      {
        lessonId: jsL1.id,
        type: "output-predict",
        prompt: 'What will this code output?\n\n```javascript\nlet x = 10;\nx = x + 5;\nconsole.log(x);\n```',
        answer: "15",
        order: 3,
      },
    ],
  });

  const jsL2 = await prisma.lesson.create({
    data: {
      moduleId: jsM1.id,
      title: "Functions",
      order: 2,
      type: "theory",
      content: `# Functions

Functions are reusable blocks of code that perform a specific task.

## Function Declaration

\`\`\`javascript
function greet(name) {
  return "Hello, " + name + "!";
}

console.log(greet("Alice")); // "Hello, Alice!"
\`\`\`

## Arrow Functions

\`\`\`javascript
const greet = (name) => {
  return "Hello, " + name + "!";
};

// Short form (single expression)
const double = (n) => n * 2;
\`\`\`

## Parameters & Arguments

\`\`\`javascript
function add(a, b) {   // a, b are parameters
  return a + b;
}

add(3, 5);              // 3, 5 are arguments → returns 8
\`\`\`

## Default Parameters

\`\`\`javascript
function greet(name = "World") {
  return "Hello, " + name + "!";
}

greet();        // "Hello, World!"
greet("Alice"); // "Hello, Alice!"
\`\`\``,
    },
  });

  await prisma.exercise.createMany({
    data: [
      {
        lessonId: jsL2.id,
        type: "code",
        prompt:
          'Write a function called "multiply" that takes two numbers and returns their product. Print the result of multiply(4, 5).',
        answer: "20",
        starterCode:
          "// Write your multiply function here\n",
        language: "javascript",
        testCases: JSON.stringify([
          { input: "", expectedOutput: "20" },
        ]),
        order: 1,
      },
    ],
  });

  const jsL3 = await prisma.lesson.create({
    data: {
      moduleId: jsM1.id,
      title: "Conditions",
      order: 3,
      type: "theory",
      content: `# Conditions

Conditions let your code make decisions.

## if / else if / else

\`\`\`javascript
const age = 18;

if (age >= 18) {
  console.log("Adult");
} else if (age >= 13) {
  console.log("Teenager");
} else {
  console.log("Child");
}
\`\`\`

## Comparison Operators

| Operator | Meaning |
|----------|---------|
| \`===\` | Strict equality |
| \`!==\` | Strict inequality |
| \`>\` | Greater than |
| \`<\` | Less than |
| \`>=\` | Greater or equal |
| \`<=\` | Less or equal |

**Always use \`===\` instead of \`==\`** to avoid type coercion bugs.

## Ternary Operator

\`\`\`javascript
const status = age >= 18 ? "Adult" : "Minor";
\`\`\`

## Logical Operators

\`\`\`javascript
if (age >= 18 && hasID) { }  // AND
if (isMember || hasPass) { } // OR
if (!isBlocked) { }           // NOT
\`\`\``,
    },
  });

  const jsL4 = await prisma.lesson.create({
    data: {
      moduleId: jsM1.id,
      title: "Loops",
      order: 4,
      type: "theory",
      content: `# Loops

Loops repeat code multiple times.

## for Loop

\`\`\`javascript
for (let i = 0; i < 5; i++) {
  console.log(i);
}
// Output: 0, 1, 2, 3, 4
\`\`\`

## while Loop

\`\`\`javascript
let count = 0;
while (count < 3) {
  console.log(count);
  count++;
}
\`\`\`

## for...of Loop (Arrays)

\`\`\`javascript
const fruits = ["apple", "banana", "cherry"];
for (const fruit of fruits) {
  console.log(fruit);
}
\`\`\`

## Array Methods (Modern Approach)

\`\`\`javascript
const numbers = [1, 2, 3, 4, 5];

// forEach
numbers.forEach(n => console.log(n));

// map — transform each element
const doubled = numbers.map(n => n * 2);

// filter — keep elements that pass test
const even = numbers.filter(n => n % 2 === 0);
\`\`\``,
    },
  });

  await prisma.exercise.createMany({
    data: [
      {
        lessonId: jsL3.id,
        type: "code",
        prompt:
          'Write code that checks if a variable "num" (set to 7) is even or odd, and prints "even" or "odd".',
        answer: "odd",
        starterCode: "const num = 7;\n// Check if even or odd\n",
        language: "javascript",
        testCases: JSON.stringify([{ input: "", expectedOutput: "odd" }]),
        order: 1,
      },
      {
        lessonId: jsL4.id,
        type: "code",
        prompt:
          "Write a for loop that prints numbers from 1 to 5, each on a new line.",
        answer: "1\n2\n3\n4\n5",
        starterCode: "// Print numbers 1 to 5\n",
        language: "javascript",
        testCases: JSON.stringify([{ input: "", expectedOutput: "1\n2\n3\n4\n5" }]),
        order: 1,
      },
    ],
  });

  const jsL5 = await prisma.lesson.create({
    data: {
      moduleId: jsM1.id,
      title: "DOM Basics",
      order: 5,
      type: "theory",
      content: `# DOM Basics

The Document Object Model (DOM) is how JavaScript interacts with HTML.

## What is the DOM?

The DOM is a tree representation of your HTML document. JavaScript can read and modify this tree to change what users see.

## Selecting Elements

\`\`\`javascript
// By ID
const header = document.getElementById("header");

// By class
const items = document.getElementsByClassName("item");

// Modern (recommended)
const header = document.querySelector("#header");
const items = document.querySelectorAll(".item");
\`\`\`

## Modifying Elements

\`\`\`javascript
const title = document.querySelector("h1");

// Change text
title.textContent = "New Title";

// Change HTML
title.innerHTML = "<em>New Title</em>";

// Change styles
title.style.color = "blue";
title.style.fontSize = "24px";

// Add/remove classes
title.classList.add("active");
title.classList.remove("hidden");
title.classList.toggle("visible");
\`\`\`

## Event Listeners

\`\`\`javascript
const button = document.querySelector("button");

button.addEventListener("click", () => {
  alert("Button clicked!");
});
\`\`\``,
    },
  });

  await prisma.exercise.create({
    data: {
      lessonId: jsL5.id,
      type: "quiz",
      prompt: "Which method selects the FIRST element matching a CSS selector?",
      options: JSON.stringify([
        "document.getElementById()",
        "document.querySelector()",
        "document.querySelectorAll()",
        "document.getElement()",
      ]),
      answer: "document.querySelector()",
      order: 1,
    },
  });

  // ═══════════════════════════════════════════════════════════════════════
  //  PYTHON MODULES, LESSONS & EXERCISES
  // ═══════════════════════════════════════════════════════════════════════

  const pyM1 = await prisma.module.create({
    data: {
      languageId: python.id,
      title: "Python Basics",
      description: "Get started with Python programming",
      order: 1,
    },
  });

  const pyL1 = await prisma.lesson.create({
    data: {
      moduleId: pyM1.id,
      title: "Introduction & Variables",
      order: 1,
      type: "theory",
      content: `# Introduction to Python

Python is a high-level, interpreted programming language known for its clean and readable syntax.

## Why Python?

- Easy to learn and read
- Massive ecosystem of libraries
- Used in web dev, data science, AI, automation
- Huge community and job market

## Variables

In Python, you don't need to declare types:

\`\`\`python
name = "Alice"        # String
age = 25              # Integer
height = 5.6          # Float
is_student = True     # Boolean
\`\`\`

## Printing

\`\`\`python
print("Hello, World!")
print(f"My name is {name} and I am {age} years old.")
\`\`\`

## Basic Operations

\`\`\`python
# Math
result = 10 + 5     # 15
result = 10 / 3     # 3.333...
result = 10 // 3    # 3 (integer division)
result = 10 % 3     # 1 (remainder)
result = 2 ** 3     # 8 (power)

# Strings
greeting = "Hello" + " " + "World"
repeated = "ha" * 3  # "hahaha"
\`\`\``,
    },
  });

  await prisma.exercise.createMany({
    data: [
      {
        lessonId: pyL1.id,
        type: "code",
        prompt:
          'Create a variable called "name" with value "Python" and print "Hello, Python!" using an f-string.',
        answer: "Hello, Python!",
        starterCode: "# Create a variable and use f-string\n",
        language: "python",
        testCases: JSON.stringify([{ input: "", expectedOutput: "Hello, Python!" }]),
        order: 1,
      },
      {
        lessonId: pyL1.id,
        type: "output-predict",
        prompt:
          '```python\nx = 10\ny = 3\nprint(x // y)\n```\nWhat is the output?',
        answer: "3",
        order: 2,
      },
    ],
  });

  const pyL2 = await prisma.lesson.create({
    data: {
      moduleId: pyM1.id,
      title: "Conditions",
      order: 2,
      type: "theory",
      content: `# Conditions in Python

## if / elif / else

\`\`\`python
age = 18

if age >= 18:
    print("Adult")
elif age >= 13:
    print("Teenager")
else:
    print("Child")
\`\`\`

**Note**: Python uses indentation (4 spaces) instead of braces.

## Comparison Operators

| Operator | Meaning |
|----------|---------|
| \`==\` | Equal |
| \`!=\` | Not equal |
| \`>\` | Greater than |
| \`<\` | Less than |
| \`>=\` | Greater or equal |
| \`<=\` | Less or equal |

## Logical Operators

\`\`\`python
if age >= 18 and has_id:
    print("Can enter")

if is_member or has_pass:
    print("Access granted")

if not is_blocked:
    print("Welcome")
\`\`\``,
    },
  });

  await prisma.exercise.createMany({
    data: [
      {
        lessonId: pyL2.id,
        type: "code",
        prompt:
          'Write a program that checks if the variable score (set to 85) is >= 90 print "A", >= 80 print "B", >= 70 print "C", otherwise print "F".',
        answer: "B",
        starterCode: "score = 85\n# Write your conditions\n",
        language: "python",
        testCases: JSON.stringify([{ input: "", expectedOutput: "B" }]),
        order: 1,
      },
    ],
  });

  const pyL3 = await prisma.lesson.create({
    data: {
      moduleId: pyM1.id,
      title: "Loops",
      order: 3,
      type: "theory",
      content: `# Loops in Python

## for Loop

\`\`\`python
# Range loop
for i in range(5):
    print(i)  # 0, 1, 2, 3, 4

# Loop over a list
fruits = ["apple", "banana", "cherry"]
for fruit in fruits:
    print(fruit)
\`\`\`

## while Loop

\`\`\`python
count = 0
while count < 5:
    print(count)
    count += 1
\`\`\`

## range() Function

\`\`\`python
range(5)       # 0, 1, 2, 3, 4
range(2, 6)    # 2, 3, 4, 5
range(0, 10, 2) # 0, 2, 4, 6, 8
\`\`\`

## List Comprehensions

\`\`\`python
squares = [x**2 for x in range(5)]
# [0, 1, 4, 9, 16]

evens = [x for x in range(10) if x % 2 == 0]
# [0, 2, 4, 6, 8]
\`\`\``,
    },
  });

  await prisma.exercise.createMany({
    data: [
      {
        lessonId: pyL3.id,
        type: "code",
        prompt: "Print the sum of numbers from 1 to 10 using a for loop.",
        answer: "55",
        starterCode: "# Calculate the sum of 1 to 10\n",
        language: "python",
        testCases: JSON.stringify([{ input: "", expectedOutput: "55" }]),
        order: 1,
      },
    ],
  });

  const pyL4 = await prisma.lesson.create({
    data: {
      moduleId: pyM1.id,
      title: "Functions",
      order: 4,
      type: "theory",
      content: `# Functions in Python

## Defining Functions

\`\`\`python
def greet(name):
    return f"Hello, {name}!"

message = greet("Alice")
print(message)  # "Hello, Alice!"
\`\`\`

## Default Parameters

\`\`\`python
def greet(name="World"):
    return f"Hello, {name}!"

print(greet())         # "Hello, World!"
print(greet("Alice"))  # "Hello, Alice!"
\`\`\`

## Multiple Return Values

\`\`\`python
def get_stats(numbers):
    return min(numbers), max(numbers), sum(numbers)

low, high, total = get_stats([1, 2, 3, 4, 5])
\`\`\`

## Lambda Functions

\`\`\`python
double = lambda x: x * 2
print(double(5))  # 10

# Useful with map/filter
numbers = [1, 2, 3, 4]
doubled = list(map(lambda x: x * 2, numbers))
\`\`\``,
    },
  });

  await prisma.exercise.createMany({
    data: [
      {
        lessonId: pyL4.id,
        type: "code",
        prompt:
          'Write a function called "is_even" that takes a number and returns True if even, False if odd. Print the result of is_even(4).',
        answer: "True",
        starterCode: "# Write your is_even function\n",
        language: "python",
        testCases: JSON.stringify([{ input: "", expectedOutput: "True" }]),
        order: 1,
      },
    ],
  });

  // ═══════════════════════════════════════════════════════════════════════
  //  JAVA MODULES, LESSONS & EXERCISES
  // ═══════════════════════════════════════════════════════════════════════

  const javaM1 = await prisma.module.create({
    data: {
      languageId: java.id,
      title: "Java Fundamentals",
      description: "Learn the core concepts of Java programming",
      order: 1,
    },
  });

  const javaL1 = await prisma.lesson.create({
    data: {
      moduleId: javaM1.id,
      title: "Introduction to Java",
      order: 1,
      type: "theory",
      content: `# Introduction to Java

Java is one of the most popular programming languages in the world. It follows the "Write Once, Run Anywhere" philosophy.

## Your First Java Program

\`\`\`java
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}
\`\`\`

## Key Concepts

- **Class**: Every Java program is organized into classes
- **main method**: The entry point of every Java application
- **System.out.println()**: Prints output to the console
- **Semicolons**: Every statement ends with \`;\`

## Java is Strongly Typed

Unlike Python or JavaScript, Java requires you to declare variable types:

\`\`\`java
String name = "Alice";
int age = 25;
double price = 9.99;
boolean isActive = true;
\`\`\``,
    },
  });

  const javaL2 = await prisma.lesson.create({
    data: {
      moduleId: javaM1.id,
      title: "Variables & Data Types",
      order: 2,
      type: "theory",
      content: `# Variables & Data Types

## Primitive Types

| Type | Size | Example |
|------|------|---------|
| \`int\` | 32-bit | \`42\` |
| \`long\` | 64-bit | \`100000L\` |
| \`double\` | 64-bit | \`3.14\` |
| \`float\` | 32-bit | \`3.14f\` |
| \`boolean\` | 1-bit | \`true\` |
| \`char\` | 16-bit | \`'A'\` |
| \`byte\` | 8-bit | \`127\` |
| \`short\` | 16-bit | \`32000\` |

## Reference Types

\`\`\`java
String name = "Alice";
int[] numbers = {1, 2, 3, 4, 5};
\`\`\`

## Type Casting

\`\`\`java
// Widening (automatic)
int num = 10;
double d = num; // 10.0

// Narrowing (manual)
double pi = 3.14;
int rounded = (int) pi; // 3
\`\`\``,
    },
  });

  await prisma.exercise.createMany({
    data: [
      {
        lessonId: javaL1.id,
        type: "code",
        prompt: 'Write a Java program that prints "Hello, Java!" to the console.',
        answer: "Hello, Java!",
        starterCode:
          'public class Main {\n    public static void main(String[] args) {\n        // Print "Hello, Java!" here\n    }\n}',
        language: "java",
        testCases: JSON.stringify([{ input: "", expectedOutput: "Hello, Java!" }]),
        order: 1,
      },
      {
        lessonId: javaL2.id,
        type: "quiz",
        prompt: "Which Java type would you use for a decimal number like 3.14?",
        options: JSON.stringify(["int", "float", "double", "String"]),
        answer: "double",
        order: 1,
      },
    ],
  });

  const javaL3 = await prisma.lesson.create({
    data: {
      moduleId: javaM1.id,
      title: "Conditions",
      order: 3,
      type: "theory",
      content: `# Conditions in Java

## if / else if / else

\`\`\`java
int age = 18;

if (age >= 18) {
    System.out.println("Adult");
} else if (age >= 13) {
    System.out.println("Teenager");
} else {
    System.out.println("Child");
}
\`\`\`

## Switch Statement

\`\`\`java
String day = "Monday";

switch (day) {
    case "Monday":
        System.out.println("Start of the week");
        break;
    case "Friday":
        System.out.println("Almost weekend!");
        break;
    default:
        System.out.println("Regular day");
}
\`\`\`

## Ternary Operator

\`\`\`java
String status = (age >= 18) ? "Adult" : "Minor";
\`\`\``,
    },
  });

  const javaL4 = await prisma.lesson.create({
    data: {
      moduleId: javaM1.id,
      title: "Loops",
      order: 4,
      type: "theory",
      content: `# Loops in Java

## for Loop

\`\`\`java
for (int i = 0; i < 5; i++) {
    System.out.println(i);
}
\`\`\`

## while Loop

\`\`\`java
int count = 0;
while (count < 5) {
    System.out.println(count);
    count++;
}
\`\`\`

## Enhanced for Loop

\`\`\`java
String[] fruits = {"apple", "banana", "cherry"};
for (String fruit : fruits) {
    System.out.println(fruit);
}
\`\`\`

## do-while Loop

\`\`\`java
int i = 0;
do {
    System.out.println(i);
    i++;
} while (i < 5);
\`\`\``,
    },
  });

  const javaL5 = await prisma.lesson.create({
    data: {
      moduleId: javaM1.id,
      title: "Methods",
      order: 5,
      type: "theory",
      content: `# Methods in Java

## Defining Methods

\`\`\`java
public static int add(int a, int b) {
    return a + b;
}

public static void greet(String name) {
    System.out.println("Hello, " + name + "!");
}
\`\`\`

## Calling Methods

\`\`\`java
int result = add(3, 5); // 8
greet("Alice"); // prints "Hello, Alice!"
\`\`\`

## Method Overloading

You can have multiple methods with the same name but different parameters:

\`\`\`java
public static int add(int a, int b) { return a + b; }
public static double add(double a, double b) { return a + b; }
\`\`\``,
    },
  });

  const javaL6 = await prisma.lesson.create({
    data: {
      moduleId: javaM1.id,
      title: "Classes & OOP Basics",
      order: 6,
      type: "theory",
      content: `# Classes & OOP Basics

## What is a Class?

A class is a blueprint for creating objects.

\`\`\`java
public class Dog {
    String name;
    int age;

    public Dog(String name, int age) {
        this.name = name;
        this.age = age;
    }

    public void bark() {
        System.out.println(name + " says: Woof!");
    }
}
\`\`\`

## Creating Objects

\`\`\`java
Dog myDog = new Dog("Buddy", 3);
myDog.bark(); // "Buddy says: Woof!"
\`\`\`

## Key OOP Principles

- **Encapsulation**: Hide internal details, expose through methods
- **Inheritance**: Classes can extend other classes
- **Polymorphism**: Same method, different behavior
- **Abstraction**: Focus on what, not how`,
    },
  });

  await prisma.exercise.createMany({
    data: [
      {
        lessonId: javaL3.id,
        type: "code",
        prompt:
          'Write a Java program with a variable num set to 15. Print "FizzBuzz" if divisible by both 3 and 5, "Fizz" if by 3, "Buzz" if by 5, otherwise print the number.',
        answer: "FizzBuzz",
        starterCode:
          "public class Main {\n    public static void main(String[] args) {\n        int num = 15;\n        // Your code here\n    }\n}",
        language: "java",
        testCases: JSON.stringify([{ input: "", expectedOutput: "FizzBuzz" }]),
        order: 1,
      },
      {
        lessonId: javaL4.id,
        type: "code",
        prompt: "Write a for loop that prints numbers 1 to 5, each on a new line.",
        answer: "1\n2\n3\n4\n5",
        starterCode:
          "public class Main {\n    public static void main(String[] args) {\n        // Print 1 to 5\n    }\n}",
        language: "java",
        testCases: JSON.stringify([{ input: "", expectedOutput: "1\n2\n3\n4\n5" }]),
        order: 1,
      },
    ],
  });

  // ═══════════════════════════════════════════════════════════════════════
  //  C# MODULES, LESSONS & EXERCISES
  // ═══════════════════════════════════════════════════════════════════════

  const csharpM1 = await prisma.module.create({
    data: {
      languageId: csharp.id,
      title: "C# Fundamentals",
      description: "Learn the basics of C# programming",
      order: 1,
    },
  });

  const csL1 = await prisma.lesson.create({
    data: {
      moduleId: csharpM1.id,
      title: "Variables & Data Types",
      order: 1,
      type: "theory",
      content: `# Variables & Data Types in C#

## Declaring Variables

\`\`\`csharp
string name = "Alice";
int age = 25;
double price = 9.99;
bool isActive = true;
char grade = 'A';
\`\`\`

## var Keyword

Let the compiler infer the type:
\`\`\`csharp
var message = "Hello"; // inferred as string
var count = 42;        // inferred as int
\`\`\`

## Constants

\`\`\`csharp
const double Pi = 3.14159;
\`\`\`

## String Interpolation

\`\`\`csharp
string name = "Alice";
int age = 25;
Console.WriteLine($"Name: {name}, Age: {age}");
\`\`\``,
    },
  });

  const csL2 = await prisma.lesson.create({
    data: {
      moduleId: csharpM1.id,
      title: "Conditions",
      order: 2,
      type: "theory",
      content: `# Conditions in C#

## if / else if / else

\`\`\`csharp
int score = 85;

if (score >= 90)
    Console.WriteLine("A");
else if (score >= 80)
    Console.WriteLine("B");
else if (score >= 70)
    Console.WriteLine("C");
else
    Console.WriteLine("F");
\`\`\`

## Switch Expression (Modern C#)

\`\`\`csharp
string result = score switch
{
    >= 90 => "A",
    >= 80 => "B",
    >= 70 => "C",
    _ => "F"
};
\`\`\``,
    },
  });

  const csL3 = await prisma.lesson.create({
    data: {
      moduleId: csharpM1.id,
      title: "Loops",
      order: 3,
      type: "theory",
      content: `# Loops in C#

## for Loop

\`\`\`csharp
for (int i = 0; i < 5; i++)
{
    Console.WriteLine(i);
}
\`\`\`

## foreach Loop

\`\`\`csharp
string[] fruits = { "apple", "banana", "cherry" };
foreach (string fruit in fruits)
{
    Console.WriteLine(fruit);
}
\`\`\`

## while Loop

\`\`\`csharp
int count = 0;
while (count < 5)
{
    Console.WriteLine(count);
    count++;
}
\`\`\``,
    },
  });

  const csL4 = await prisma.lesson.create({
    data: {
      moduleId: csharpM1.id,
      title: "Methods",
      order: 4,
      type: "theory",
      content: `# Methods in C#

## Defining Methods

\`\`\`csharp
static int Add(int a, int b)
{
    return a + b;
}

static void Greet(string name)
{
    Console.WriteLine($"Hello, {name}!");
}
\`\`\`

## Calling Methods

\`\`\`csharp
int result = Add(3, 5); // 8
Greet("Alice"); // "Hello, Alice!"
\`\`\`

## Optional Parameters

\`\`\`csharp
static void Greet(string name = "World")
{
    Console.WriteLine($"Hello, {name}!");
}
\`\`\``,
    },
  });

  const csL5 = await prisma.lesson.create({
    data: {
      moduleId: csharpM1.id,
      title: "Classes",
      order: 5,
      type: "theory",
      content: `# Classes in C#

## Defining a Class

\`\`\`csharp
public class Person
{
    public string Name { get; set; }
    public int Age { get; set; }

    public Person(string name, int age)
    {
        Name = name;
        Age = age;
    }

    public void Introduce()
    {
        Console.WriteLine($"Hi, I'm {Name} and I'm {Age} years old.");
    }
}
\`\`\`

## Creating Objects

\`\`\`csharp
Person alice = new Person("Alice", 25);
alice.Introduce();
\`\`\``,
    },
  });

  await prisma.exercise.createMany({
    data: [
      {
        lessonId: csL1.id,
        type: "code",
        prompt:
          'Write a C# program that declares a string variable "language" with value "C#" and prints "Learning C#!".',
        answer: "Learning C#!",
        starterCode:
          'using System;\n\nclass Program\n{\n    static void Main()\n    {\n        // Your code here\n    }\n}',
        language: "csharp",
        testCases: JSON.stringify([{ input: "", expectedOutput: "Learning C#!" }]),
        order: 1,
      },
      {
        lessonId: csL3.id,
        type: "code",
        prompt: "Write a for loop that prints numbers 1 to 5.",
        answer: "1\n2\n3\n4\n5",
        starterCode:
          "using System;\n\nclass Program\n{\n    static void Main()\n    {\n        // Your loop here\n    }\n}",
        language: "csharp",
        testCases: JSON.stringify([{ input: "", expectedOutput: "1\n2\n3\n4\n5" }]),
        order: 1,
      },
    ],
  });

  // ═══════════════════════════════════════════════════════════════════════
  //  C++ MODULES, LESSONS & EXERCISES
  // ═══════════════════════════════════════════════════════════════════════

  const cppM1 = await prisma.module.create({
    data: {
      languageId: cpp.id,
      title: "C++ Fundamentals",
      description: "Learn C++ from the ground up",
      order: 1,
    },
  });

  const cppL1 = await prisma.lesson.create({
    data: {
      moduleId: cppM1.id,
      title: "Variables & Data Types",
      order: 1,
      type: "theory",
      content: `# Variables & Data Types in C++

## Basic Types

\`\`\`cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    int age = 25;
    double price = 9.99;
    char grade = 'A';
    bool isActive = true;
    string name = "Alice";

    cout << "Name: " << name << endl;
    cout << "Age: " << age << endl;

    return 0;
}
\`\`\`

## Type Sizes

| Type | Typical Size |
|------|-------------|
| \`int\` | 4 bytes |
| \`double\` | 8 bytes |
| \`char\` | 1 byte |
| \`bool\` | 1 byte |
| \`string\` | varies |`,
    },
  });

  const cppL2 = await prisma.lesson.create({
    data: {
      moduleId: cppM1.id,
      title: "Conditions",
      order: 2,
      type: "theory",
      content: `# Conditions in C++

## if / else if / else

\`\`\`cpp
int age = 18;

if (age >= 18) {
    cout << "Adult" << endl;
} else if (age >= 13) {
    cout << "Teenager" << endl;
} else {
    cout << "Child" << endl;
}
\`\`\`

## Switch Statement

\`\`\`cpp
int day = 1;

switch (day) {
    case 1: cout << "Monday"; break;
    case 2: cout << "Tuesday"; break;
    default: cout << "Other day";
}
\`\`\``,
    },
  });

  const cppL3 = await prisma.lesson.create({
    data: {
      moduleId: cppM1.id,
      title: "Loops",
      order: 3,
      type: "theory",
      content: `# Loops in C++

## for Loop

\`\`\`cpp
for (int i = 0; i < 5; i++) {
    cout << i << endl;
}
\`\`\`

## while Loop

\`\`\`cpp
int count = 0;
while (count < 5) {
    cout << count << endl;
    count++;
}
\`\`\`

## Range-based for (C++11)

\`\`\`cpp
int numbers[] = {1, 2, 3, 4, 5};
for (int n : numbers) {
    cout << n << endl;
}
\`\`\``,
    },
  });

  const cppL4 = await prisma.lesson.create({
    data: {
      moduleId: cppM1.id,
      title: "Functions",
      order: 4,
      type: "theory",
      content: `# Functions in C++

## Defining Functions

\`\`\`cpp
int add(int a, int b) {
    return a + b;
}

void greet(string name) {
    cout << "Hello, " << name << "!" << endl;
}
\`\`\`

## Default Parameters

\`\`\`cpp
void greet(string name = "World") {
    cout << "Hello, " << name << "!" << endl;
}
\`\`\`

## Pass by Reference

\`\`\`cpp
void doubleValue(int& num) {
    num *= 2;
}

int x = 5;
doubleValue(x); // x is now 10
\`\`\``,
    },
  });

  const cppL5 = await prisma.lesson.create({
    data: {
      moduleId: cppM1.id,
      title: "Classes",
      order: 5,
      type: "theory",
      content: `# Classes in C++

## Defining a Class

\`\`\`cpp
class Dog {
public:
    string name;
    int age;

    Dog(string n, int a) : name(n), age(a) {}

    void bark() {
        cout << name << " says Woof!" << endl;
    }
};
\`\`\`

## Using the Class

\`\`\`cpp
Dog myDog("Buddy", 3);
myDog.bark(); // "Buddy says Woof!"
\`\`\`

## Access Modifiers

- \`public\`: Accessible from anywhere
- \`private\`: Only accessible within the class
- \`protected\`: Accessible within class and derived classes`,
    },
  });

  await prisma.exercise.createMany({
    data: [
      {
        lessonId: cppL1.id,
        type: "code",
        prompt:
          'Write a C++ program that prints "Hello, C++!" to the console.',
        answer: "Hello, C++!",
        starterCode:
          '#include <iostream>\nusing namespace std;\n\nint main() {\n    // Your code here\n    return 0;\n}',
        language: "cpp",
        testCases: JSON.stringify([{ input: "", expectedOutput: "Hello, C++!" }]),
        order: 1,
      },
      {
        lessonId: cppL3.id,
        type: "code",
        prompt: "Write a for loop that prints numbers 1 to 5, each on a new line.",
        answer: "1\n2\n3\n4\n5",
        starterCode:
          "#include <iostream>\nusing namespace std;\n\nint main() {\n    // Your loop here\n    return 0;\n}",
        language: "cpp",
        testCases: JSON.stringify([{ input: "", expectedOutput: "1\n2\n3\n4\n5" }]),
        order: 1,
      },
    ],
  });

  console.log("✅ Original languages seeded!");
  } // end if (existingLanguages === 0)

  // ═══════════════════════════════════════════════════════════════════════
  //  NEW LANGUAGES: Ruby, Go, Rust, TypeScript, SQL, AI Prompting
  // ═══════════════════════════════════════════════════════════════════════
  const existingNew = await prisma.language.findFirst({ where: { slug: "ruby" } });
  if (!existingNew) {
    console.log("🌱 Adding new languages...");

    // ── RUBY ──
    const ruby = await prisma.language.create({
      data: {
        name: "Ruby",
        slug: "ruby",
        description: "A dynamic, open-source programming language with a focus on simplicity and productivity. Known for its elegant syntax that is natural to read and easy to write.",
        icon: "ruby",
        color: "#CC342D",
        difficulty: "beginner",
        order: 8,
        useCases: ["Web development", "Scripting", "DevOps", "Prototyping"],
        strengths: ["Elegant syntax", "Rich ecosystem (Rails)", "Developer happiness", "Great for startups"],
      },
    });

    const rubyM1 = await prisma.module.create({
      data: {
        languageId: ruby.id,
        title: "Ruby Fundamentals",
        description: "Core Ruby syntax and concepts",
        order: 1,
      },
    });

    await prisma.lesson.create({
      data: {
        moduleId: rubyM1.id, title: "Getting Started with Ruby", order: 1, type: "theory",
        content: `# Getting Started with Ruby

Ruby is a dynamic, interpreted language designed for programmer happiness.

## Your First Ruby Program

\`\`\`ruby
puts "Hello, World!"
\`\`\`

## Variables

Ruby uses dynamic typing — no need to declare types:

\`\`\`ruby
name = "Alice"
age = 25
pi = 3.14
is_student = true
\`\`\`

## String Interpolation

\`\`\`ruby
name = "World"
puts "Hello, \#{name}!"  # Hello, World!
\`\`\`

## Arrays and Hashes

\`\`\`ruby
fruits = ["apple", "banana", "cherry"]
person = { name: "Alice", age: 25, city: "Paris" }

puts fruits[0]      # apple
puts person[:name]  # Alice
\`\`\`

## Methods

\`\`\`ruby
def greet(name)
  "Hello, \#{name}!"
end

puts greet("Ruby")  # Hello, Ruby!
\`\`\`

Ruby methods return the last expression automatically — no \`return\` needed!`,
        exercises: {
          create: [
            { type: "quiz", prompt: "What method prints output in Ruby?", options: JSON.stringify(["print()", "puts", "echo", "console.log"]), answer: "puts", order: 1 },
            { type: "output-predict", prompt: "What does this output?\n```ruby\nx = 10\nputs x * 3\n```", answer: "30", order: 2 },
          ],
        },
      },
    });

    await prisma.lesson.create({
      data: {
        moduleId: rubyM1.id, title: "Blocks, Procs & Lambdas", order: 2, type: "theory",
        content: `# Blocks, Procs & Lambdas

Ruby's most powerful feature is its block system.

## Blocks

\`\`\`ruby
[1, 2, 3].each do |n|
  puts n * 2
end

# Short form
[1, 2, 3].each { |n| puts n * 2 }
\`\`\`

## Common Iterators

\`\`\`ruby
# map — transform each element
doubled = [1, 2, 3].map { |n| n * 2 }  # [2, 4, 6]

# select — filter elements
evens = (1..10).select { |n| n.even? }  # [2, 4, 6, 8, 10]

# reduce — accumulate
sum = [1, 2, 3, 4].reduce(0) { |total, n| total + n }  # 10
\`\`\`

## Procs and Lambdas

\`\`\`ruby
# Proc
square = Proc.new { |x| x ** 2 }
puts square.call(5)  # 25

# Lambda
greet = ->(name) { "Hello, \#{name}!" }
puts greet.call("World")  # Hello, World!
\`\`\``,
        exercises: {
          create: [
            { type: "quiz", prompt: "Which method transforms each element of an array?", options: JSON.stringify(["each", "select", "map", "reduce"]), answer: "map", order: 1 },
          ],
        },
      },
    });

    await prisma.lesson.create({
      data: {
        moduleId: rubyM1.id, title: "Classes & OOP in Ruby", order: 3, type: "theory",
        content: `# Object-Oriented Ruby

Everything in Ruby is an object — even numbers and strings.

## Classes

\`\`\`ruby
class Dog
  attr_accessor :name, :breed

  def initialize(name, breed)
    @name = name
    @breed = breed
  end

  def bark
    "Woof! I'm \#{@name}!"
  end
end

rex = Dog.new("Rex", "Labrador")
puts rex.bark  # Woof! I'm Rex!
\`\`\`

## Inheritance

\`\`\`ruby
class Animal
  def speak
    "..."
  end
end

class Cat < Animal
  def speak
    "Meow!"
  end
end
\`\`\`

## Modules (Mixins)

\`\`\`ruby
module Swimmable
  def swim
    "\#{self.class} is swimming!"
  end
end

class Fish
  include Swimmable
end

puts Fish.new.swim  # Fish is swimming!
\`\`\``,
        exercises: {
          create: [
            { type: "quiz", prompt: "How do you inherit from a class in Ruby?", options: JSON.stringify(["class Dog extends Animal", "class Dog < Animal", "class Dog : Animal", "class Dog(Animal)"]), answer: "class Dog < Animal", order: 1 },
          ],
        },
      },
    });

    // ── GO ──
    const golang = await prisma.language.create({
      data: {
        name: "Go",
        slug: "go",
        description: "A statically typed, compiled language designed at Google. Known for simplicity, concurrency support, and fast compilation.",
        icon: "go",
        color: "#00ADD8",
        difficulty: "intermediate",
        order: 9,
        useCases: ["Cloud services", "CLI tools", "Microservices", "DevOps tooling"],
        strengths: ["Fast compilation", "Built-in concurrency", "Simple syntax", "Excellent stdlib"],
      },
    });

    const goM1 = await prisma.module.create({
      data: { languageId: golang.id, title: "Go Basics", description: "Fundamentals of Go", order: 1 },
    });

    await prisma.lesson.create({
      data: {
        moduleId: goM1.id, title: "Hello Go", order: 1, type: "theory",
        content: `# Getting Started with Go

Go (Golang) is a statically typed language built for simplicity and performance.

## Hello World

\`\`\`go
package main

import "fmt"

func main() {
    fmt.Println("Hello, World!")
}
\`\`\`

## Variables

\`\`\`go
// Explicit type
var name string = "Alice"
var age int = 25

// Short declaration (most common)
city := "Paris"
score := 99.5
\`\`\`

## Functions

\`\`\`go
func add(a int, b int) int {
    return a + b
}

// Multiple return values
func divide(a, b float64) (float64, error) {
    if b == 0 {
        return 0, fmt.Errorf("division by zero")
    }
    return a / b, nil
}
\`\`\`

## Structs

\`\`\`go
type Person struct {
    Name string
    Age  int
}

p := Person{Name: "Alice", Age: 25}
fmt.Println(p.Name)  // Alice
\`\`\``,
        exercises: {
          create: [
            { type: "quiz", prompt: "What is the short variable declaration operator in Go?", options: JSON.stringify(["var x =", ":=", "let x =", "x ="]), answer: ":=", order: 1 },
          ],
        },
      },
    });

    await prisma.lesson.create({
      data: {
        moduleId: goM1.id, title: "Concurrency in Go", order: 2, type: "theory",
        content: `# Concurrency in Go

Go's killer feature is built-in concurrency with goroutines and channels.

## Goroutines

A goroutine is a lightweight thread managed by Go:

\`\`\`go
func sayHello() {
    fmt.Println("Hello from goroutine!")
}

func main() {
    go sayHello()  // runs concurrently
    fmt.Println("Hello from main!")
    time.Sleep(time.Second)
}
\`\`\`

## Channels

Channels are Go's way to communicate between goroutines:

\`\`\`go
ch := make(chan string)

go func() {
    ch <- "Hello from channel!"
}()

msg := <-ch
fmt.Println(msg)  // Hello from channel!
\`\`\`

## Select

\`\`\`go
select {
case msg := <-ch1:
    fmt.Println("From ch1:", msg)
case msg := <-ch2:
    fmt.Println("From ch2:", msg)
case <-time.After(time.Second):
    fmt.Println("Timeout!")
}
\`\`\``,
        exercises: {
          create: [
            { type: "quiz", prompt: "What keyword starts a goroutine?", options: JSON.stringify(["async", "thread", "go", "spawn"]), answer: "go", order: 1 },
          ],
        },
      },
    });

    // ── RUST ──
    const rust = await prisma.language.create({
      data: {
        name: "Rust",
        slug: "rust",
        description: "A systems programming language focused on safety, speed, and concurrency. Prevents memory errors at compile time without a garbage collector.",
        icon: "rust",
        color: "#CE422B",
        difficulty: "advanced",
        order: 10,
        useCases: ["Systems programming", "WebAssembly", "Game engines", "Embedded systems"],
        strengths: ["Memory safety", "Zero-cost abstractions", "No garbage collector", "Fearless concurrency"],
      },
    });

    const rustM1 = await prisma.module.create({
      data: { languageId: rust.id, title: "Rust Foundations", description: "Core Rust concepts", order: 1 },
    });

    await prisma.lesson.create({
      data: {
        moduleId: rustM1.id, title: "Ownership & Borrowing", order: 1, type: "theory",
        content: `# Ownership & Borrowing

Rust's ownership system is its most unique feature.

## Ownership Rules

1. Each value has exactly one **owner**
2. When the owner goes out of scope, the value is **dropped**
3. There can only be **one mutable reference** OR **many immutable references**

## Examples

\`\`\`rust
fn main() {
    let s1 = String::from("hello");
    let s2 = s1;  // s1 is MOVED to s2 — s1 is no longer valid!
    // println!("{}", s1);  // ERROR!
    println!("{}", s2);  // OK
}
\`\`\`

## Borrowing

\`\`\`rust
fn calculate_length(s: &String) -> usize {
    s.len()  // we borrow s, don't take ownership
}

fn main() {
    let s = String::from("hello");
    let len = calculate_length(&s);
    println!("'{}' has length {}", s, len);  // s is still valid!
}
\`\`\`

## Mutable References

\`\`\`rust
fn add_world(s: &mut String) {
    s.push_str(", world!");
}

fn main() {
    let mut s = String::from("hello");
    add_world(&mut s);
    println!("{}", s);  // hello, world!
}
\`\`\``,
        exercises: {
          create: [
            { type: "quiz", prompt: "How many mutable references to a value can exist at the same time in Rust?", options: JSON.stringify(["Unlimited", "One", "Two", "None"]), answer: "One", order: 1 },
          ],
        },
      },
    });

    await prisma.lesson.create({
      data: {
        moduleId: rustM1.id, title: "Enums & Pattern Matching", order: 2, type: "theory",
        content: `# Enums & Pattern Matching

Rust enums are incredibly powerful — they can hold data!

## Basic Enums

\`\`\`rust
enum Direction {
    North,
    South,
    East,
    West,
}

let dir = Direction::North;
\`\`\`

## Enums with Data

\`\`\`rust
enum Message {
    Quit,
    Text(String),
    Move { x: i32, y: i32 },
    Color(i32, i32, i32),
}
\`\`\`

## Pattern Matching

\`\`\`rust
fn process(msg: Message) {
    match msg {
        Message::Quit => println!("Quitting"),
        Message::Text(t) => println!("Text: {}", t),
        Message::Move { x, y } => println!("Move to ({}, {})", x, y),
        Message::Color(r, g, b) => println!("Color: {r}, {g}, {b}"),
    }
}
\`\`\`

## Option & Result

\`\`\`rust
// No null in Rust! Use Option instead
fn find_user(id: u32) -> Option<String> {
    if id == 1 {
        Some("Alice".to_string())
    } else {
        None
    }
}

match find_user(1) {
    Some(name) => println!("Found: {}", name),
    None => println!("Not found"),
}
\`\`\``,
        exercises: {
          create: [
            { type: "quiz", prompt: "What does Rust use instead of null?", options: JSON.stringify(["None", "nil", "Option<T>", "undefined"]), answer: "Option<T>", order: 1 },
          ],
        },
      },
    });

    // ── TYPESCRIPT ──
    const typescript = await prisma.language.create({
      data: {
        name: "TypeScript",
        slug: "typescript",
        description: "A typed superset of JavaScript that compiles to plain JavaScript. Adds optional static typing and class-based OOP to the language.",
        icon: "typescript",
        color: "#3178C6",
        difficulty: "intermediate",
        order: 11,
        useCases: ["Web apps", "Node.js backends", "React/Angular/Vue", "API development"],
        strengths: ["Type safety", "IDE support", "JavaScript compatible", "Large ecosystem"],
      },
    });

    const tsM1 = await prisma.module.create({
      data: { languageId: typescript.id, title: "TypeScript Essentials", description: "Types, interfaces, and generics", order: 1 },
    });

    await prisma.lesson.create({
      data: {
        moduleId: tsM1.id, title: "Types & Interfaces", order: 1, type: "theory",
        content: `# TypeScript Types & Interfaces

TypeScript adds a type system on top of JavaScript.

## Basic Types

\`\`\`typescript
let name: string = "Alice";
let age: number = 25;
let active: boolean = true;
let items: string[] = ["a", "b", "c"];
let tuple: [string, number] = ["Alice", 25];
\`\`\`

## Interfaces

\`\`\`typescript
interface User {
  id: number;
  name: string;
  email: string;
  age?: number;  // optional
}

function greet(user: User): string {
  return \\\`Hello, \\\${user.name}!\\\`;
}
\`\`\`

## Type Aliases & Union Types

\`\`\`typescript
type ID = string | number;
type Status = "active" | "inactive" | "pending";

function processId(id: ID) {
  if (typeof id === "string") {
    console.log(id.toUpperCase());
  } else {
    console.log(id * 2);
  }
}
\`\`\`

## Generics

\`\`\`typescript
function first<T>(arr: T[]): T | undefined {
  return arr[0];
}

const num = first([1, 2, 3]);      // number
const str = first(["a", "b"]);      // string
\`\`\``,
        exercises: {
          create: [
            { type: "quiz", prompt: "How do you make a property optional in a TypeScript interface?", options: JSON.stringify(["name: string | null", "name?: string", "optional name: string", "@optional name: string"]), answer: "name?: string", order: 1 },
          ],
        },
      },
    });

    await prisma.lesson.create({
      data: {
        moduleId: tsM1.id, title: "Advanced TypeScript", order: 2, type: "theory",
        content: `# Advanced TypeScript

## Utility Types

\`\`\`typescript
interface User {
  id: number;
  name: string;
  email: string;
}

type PartialUser = Partial<User>;      // all props optional
type ReadonlyUser = Readonly<User>;    // all props readonly
type UserPreview = Pick<User, "id" | "name">;
type UserUpdate = Omit<User, "id">;
\`\`\`

## Discriminated Unions

\`\`\`typescript
type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "rectangle"; width: number; height: number };

function area(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    case "rectangle":
      return shape.width * shape.height;
  }
}
\`\`\`

## Template Literal Types

\`\`\`typescript
type Color = "red" | "green" | "blue";
type Size = "sm" | "md" | "lg";
type ClassName = \\\`\\\${Size}-\\\${Color}\\\`;
// "sm-red" | "sm-green" | ... | "lg-blue"
\`\`\`

## Conditional Types

\`\`\`typescript
type IsString<T> = T extends string ? "yes" : "no";

type A = IsString<string>;  // "yes"
type B = IsString<number>;  // "no"
\`\`\``,
        exercises: {
          create: [
            { type: "quiz", prompt: "Which utility type makes all properties optional?", options: JSON.stringify(["Readonly<T>", "Partial<T>", "Required<T>", "Pick<T, K>"]), answer: "Partial<T>", order: 1 },
          ],
        },
      },
    });

    // ── SQL ──
    const sql = await prisma.language.create({
      data: {
        name: "SQL",
        slug: "sql",
        description: "Structured Query Language — the standard language for managing and querying relational databases.",
        icon: "sql",
        color: "#F29111",
        difficulty: "beginner",
        order: 12,
        useCases: ["Data analysis", "Backend development", "Business intelligence", "Data engineering"],
        strengths: ["Universal database language", "Declarative syntax", "Powerful querying", "Industry standard"],
      },
    });

    const sqlM1 = await prisma.module.create({
      data: { languageId: sql.id, title: "SQL Fundamentals", description: "Querying and managing data", order: 1 },
    });

    await prisma.lesson.create({
      data: {
        moduleId: sqlM1.id, title: "SELECT & Filtering", order: 1, type: "theory",
        content: `# SELECT & Filtering

## Basic SELECT

\`\`\`sql
SELECT * FROM users;

SELECT name, email FROM users;

SELECT DISTINCT city FROM users;
\`\`\`

## WHERE Clause

\`\`\`sql
SELECT * FROM users WHERE age > 18;

SELECT * FROM users WHERE city = 'Paris' AND age >= 21;

SELECT * FROM products WHERE price BETWEEN 10 AND 50;

SELECT * FROM users WHERE name LIKE 'A%';  -- starts with A

SELECT * FROM users WHERE city IN ('Paris', 'London', 'Tokyo');
\`\`\`

## Sorting & Limiting

\`\`\`sql
SELECT * FROM users ORDER BY name ASC;

SELECT * FROM users ORDER BY created_at DESC LIMIT 10;
\`\`\`

## Aggregate Functions

\`\`\`sql
SELECT COUNT(*) FROM users;
SELECT AVG(age) FROM users;
SELECT MAX(salary), MIN(salary) FROM employees;
SELECT city, COUNT(*) as user_count
FROM users
GROUP BY city
HAVING COUNT(*) > 5;
\`\`\``,
        exercises: {
          create: [
            { type: "quiz", prompt: "Which clause filters rows in SQL?", options: JSON.stringify(["FILTER", "WHERE", "HAVING", "WHEN"]), answer: "WHERE", order: 1 },
            { type: "fill-blank", prompt: "Complete: SELECT * FROM users _____ age > 18;", answer: "WHERE", order: 2 },
          ],
        },
      },
    });

    await prisma.lesson.create({
      data: {
        moduleId: sqlM1.id, title: "JOINs & Relationships", order: 2, type: "theory",
        content: `# JOINs & Relationships

## Types of JOINs

\`\`\`sql
-- INNER JOIN: only matching rows
SELECT users.name, orders.total
FROM users
INNER JOIN orders ON users.id = orders.user_id;

-- LEFT JOIN: all left rows + matching right
SELECT users.name, orders.total
FROM users
LEFT JOIN orders ON users.id = orders.user_id;

-- RIGHT JOIN: all right rows + matching left
-- FULL OUTER JOIN: all rows from both tables
\`\`\`

## Subqueries

\`\`\`sql
-- Scalar subquery
SELECT name
FROM users
WHERE age > (SELECT AVG(age) FROM users);

-- IN subquery
SELECT name FROM users
WHERE id IN (SELECT user_id FROM orders WHERE total > 100);
\`\`\`

## Common Table Expressions (CTEs)

\`\`\`sql
WITH top_customers AS (
  SELECT user_id, SUM(total) as total_spent
  FROM orders
  GROUP BY user_id
  HAVING SUM(total) > 1000
)
SELECT users.name, tc.total_spent
FROM users
JOIN top_customers tc ON users.id = tc.user_id;
\`\`\``,
        exercises: {
          create: [
            { type: "quiz", prompt: "Which JOIN returns all rows from the left table?", options: JSON.stringify(["INNER JOIN", "LEFT JOIN", "RIGHT JOIN", "CROSS JOIN"]), answer: "LEFT JOIN", order: 1 },
          ],
        },
      },
    });

    // ── AI PROMPTING ──
    const ai = await prisma.language.create({
      data: {
        name: "AI Prompting",
        slug: "ai-prompting",
        description: "Master the art of communicating with AI models. Learn prompt engineering, when to use which AI, and how to get the best results from LLMs.",
        icon: "ai",
        color: "#8B5CF6",
        difficulty: "beginner",
        order: 13,
        useCases: ["Code generation", "Content creation", "Data analysis", "Problem solving"],
        strengths: ["Force multiplier", "Universal skill", "Rapid prototyping", "Future-proof knowledge"],
      },
    });

    const aiM1 = await prisma.module.create({
      data: { languageId: ai.id, title: "Prompt Engineering 101", description: "Fundamentals of working with AI", order: 1 },
    });

    await prisma.lesson.create({
      data: {
        moduleId: aiM1.id, title: "How AI Models Work", order: 1, type: "theory",
        content: `# How AI Models Work

## What is an LLM?

A **Large Language Model** (LLM) is a neural network trained on vast amounts of text. It predicts the most likely next token (word/subword) given the context.

Key insight: **AI doesn't "understand" — it generates statistically likely text.** This means:
- Clear, specific prompts → better results
- Ambiguous prompts → unpredictable results
- The model mimics patterns from training data

## Popular Models (2025–2026)

| Model | Best For | Provider |
|-------|----------|----------|
| **GPT-4o** | General tasks, code, analysis | OpenAI |
| **Claude (Opus/Sonnet)** | Long documents, coding, reasoning | Anthropic |
| **Gemini Pro** | Multimodal (text + images), Google integration | Google |
| **Llama 3** | Open-source, self-hosting, privacy | Meta |
| **GitHub Copilot** | Code completion, IDE integration | GitHub/OpenAI |
| **Cursor** | AI-first code editor | Cursor |

## When to Use Which AI?

- **Coding tasks** → GitHub Copilot or Cursor (integrated in editor)
- **Complex reasoning** → Claude Opus or GPT-4o
- **Quick questions** → Any model (ChatGPT, Claude, Gemini)
- **Image analysis** → GPT-4o or Gemini (multimodal)
- **Privacy-sensitive** → Local Llama 3 or Mistral
- **Long documents** → Claude (200K context window)

## Key Limitation

AI can **hallucinate** — generate confident but wrong information. Always verify critical outputs!`,
        exercises: {
          create: [
            { type: "quiz", prompt: "What does LLM stand for?", options: JSON.stringify(["Large Logic Machine", "Large Language Model", "Linear Learning Model", "Logical Language Module"]), answer: "Large Language Model", order: 1 },
            { type: "quiz", prompt: "Which AI is best for working directly in your code editor?", options: JSON.stringify(["ChatGPT web app", "Google Gemini", "GitHub Copilot / Cursor", "Llama 3"]), answer: "GitHub Copilot / Cursor", order: 2 },
          ],
        },
      },
    });

    await prisma.lesson.create({
      data: {
        moduleId: aiM1.id, title: "Prompt Engineering Techniques", order: 2, type: "theory",
        content: `# Prompt Engineering Techniques

## The Anatomy of a Good Prompt

A great prompt has 4 parts:
1. **Role** — Tell the AI who it is
2. **Context** — Give background info
3. **Task** — Exactly what you want
4. **Format** — How to structure the output

### Example:

> You are a senior Python developer (ROLE).
> I have a FastAPI backend that processes user uploads (CONTEXT).
> Write a function that validates image files are under 5MB and are PNG/JPG format (TASK).
> Include type hints and docstring. Return the code in a single code block (FORMAT).

## Techniques

### 1. Few-Shot Prompting
Give examples of what you want:

> Convert these to Python:
> - "hello world" → \`print("hello world")\`
> - "add 2+3" → \`print(2 + 3)\`
> - "loop 5 times" → ?

### 2. Chain of Thought
Ask the AI to think step by step:

> Solve this problem step by step. Show your reasoning before giving the final answer.

### 3. Constraints
Be specific about what you DON'T want:

> Write a sorting algorithm. Do NOT use built-in sort functions. Use only basic loops and comparisons.

### 4. Iterative Refinement
Don't expect perfection on the first try. Follow up:

> "Good, but make it handle edge cases"
> "Refactor this to use async/await"
> "Add error handling for network failures"

## Common Mistakes

❌ "Write me some code" (too vague)
✅ "Write a Python function that takes a list of integers and returns the two numbers that add up to a target sum"

❌ "Fix this bug" (no context)
✅ "This function should return the sum but returns 0. Here's the code: [paste code]. The input is [1,2,3]"`,
        exercises: {
          create: [
            { type: "quiz", prompt: "What are the 4 parts of a well-structured prompt?", options: JSON.stringify(["Title, Body, Tags, Priority", "Role, Context, Task, Format", "Input, Process, Output, Verify", "Who, What, When, Where"]), answer: "Role, Context, Task, Format", order: 1 },
            { type: "quiz", prompt: "What is 'few-shot prompting'?", options: JSON.stringify(["Asking the AI to be brief", "Giving examples of desired output", "Limiting AI response length", "Using the cheapest model"]), answer: "Giving examples of desired output", order: 2 },
          ],
        },
      },
    });

    await prisma.lesson.create({
      data: {
        moduleId: aiM1.id, title: "AI for Coding — Practical Guide", order: 3, type: "theory",
        content: `# AI for Coding — Practical Guide

## Using GitHub Copilot

Copilot works best when you:
1. **Write clear comments** before code — it uses them as prompts
2. **Name things descriptively** — \`calculateMonthlyRevenue()\` not \`calc()\`
3. **Give context** — import statements help it understand your stack

### Example Workflow:
\`\`\`python
# Function to validate an email address using regex
# Returns True if valid, False otherwise
def validate_email(email: str) -> bool:
    # Copilot will suggest the implementation!
\`\`\`

## Using AI Chat for Debugging

When you hit an error, give the AI:
1. The **error message** (full traceback)
2. The **relevant code**
3. What you **expected** to happen
4. What **actually** happened

### Template:
> I'm getting this error: [paste error]
>
> Here's my code: [paste code]
>
> Expected: The function should return a sorted list
> Actual: It throws a TypeError on line 15
>
> I'm using Python 3.12 with FastAPI.

## Code Review with AI

Paste your code and ask:
> Review this code for:
> 1. Bugs or logic errors
> 2. Security vulnerabilities
> 3. Performance improvements
> 4. Code style / best practices

## Generating Tests

> Write unit tests for this function using pytest:
> [paste function]
> Cover: normal cases, edge cases, error cases

## When NOT to Trust AI

- **Security-critical code** — always have a human review
- **Business logic** — AI doesn't know your requirements
- **Performance-critical paths** — benchmark, don't assume
- **Latest APIs** — AI training data may be outdated`,
        exercises: {
          create: [
            { type: "quiz", prompt: "What should you give AI when debugging?", options: JSON.stringify(["Just the error message", "Error + code + expected vs actual behavior", "Only the file name", "A screenshot"]), answer: "Error + code + expected vs actual behavior", order: 1 },
          ],
        },
      },
    });

    const aiM2 = await prisma.module.create({
      data: { languageId: ai.id, title: "Advanced AI Usage", description: "Power-user techniques", order: 2 },
    });

    await prisma.lesson.create({
      data: {
        moduleId: aiM2.id, title: "System Prompts & Custom Instructions", order: 1, type: "theory",
        content: `# System Prompts & Custom Instructions

## What is a System Prompt?

A system prompt sets the AI's behavior for the entire conversation. It's like giving someone a job description before they start working.

## Custom Instructions (ChatGPT/Claude)

Most AI platforms let you set persistent instructions:

### For Coding:
> I'm a full-stack developer working with TypeScript, React, Node.js, and PostgreSQL.
> When I ask for code:
> - Use TypeScript with strict types
> - Include error handling
> - Use modern ES2024+ syntax
> - Prefer functional components with hooks
> - Add brief comments for complex logic only

### For Learning:
> I'm learning [language]. When I ask questions:
> - Explain concepts simply first, then show code
> - Always provide a runnable example
> - Point out common mistakes beginners make
> - Suggest what to learn next

## Building AI Workflows

### 1. Architecture Planning
> I need to build a [describe app]. Help me plan:
> - Tech stack recommendations
> - Database schema
> - API endpoints
> - File structure

### 2. Implementation
> Based on the plan above, implement the user authentication module.

### 3. Testing
> Write tests for the auth module we just built.

### 4. Documentation
> Write API documentation for these endpoints.

This **iterative, structured approach** gets much better results than one big prompt!`,
        exercises: {
          create: [
            { type: "quiz", prompt: "What does a system prompt do?", options: JSON.stringify(["Fixes bugs automatically", "Sets AI behavior for the conversation", "Translates code between languages", "Speeds up AI responses"]), answer: "Sets AI behavior for the conversation", order: 1 },
          ],
        },
      },
    });

    console.log("✅ New languages seeded: Ruby, Go, Rust, TypeScript, SQL, AI Prompting");
  } else {
    console.log("New languages already exist. Skipping.");
  }

  console.log("✅ Seed completed successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
