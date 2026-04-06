import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Check if already seeded
  const existingLanguages = await prisma.language.count();
  if (existingLanguages > 7) {
    console.log("Database already has new languages. Skipping full re-seed.");
    // Do NOT return — deep-dive modules are seeded further below.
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

  // ═══════════════════════════════════════════════════════════════════════
  //  DEEP-DIVE MODULES: Loops, Iterators, Arrays, Libraries, Algorithms
  // ═══════════════════════════════════════════════════════════════════════
  const existingDeepDive = await prisma.module.findFirst({
    where: { title: { contains: "Deep Dive" } },
  });

  if (!existingDeepDive) {
    console.log("🌱 Adding deep-dive modules...");

    const jsLang   = await prisma.language.findUnique({ where: { slug: "javascript" } });
    const pyLang   = await prisma.language.findUnique({ where: { slug: "python" } });
    const javaLang = await prisma.language.findUnique({ where: { slug: "java" } });
    const csLang   = await prisma.language.findUnique({ where: { slug: "csharp" } });
    const cppLang  = await prisma.language.findUnique({ where: { slug: "cpp" } });

    // ── JAVASCRIPT DEEP DIVE ──────────────────────────────────────────────
    if (jsLang) {
      const jsM2 = await prisma.module.create({
        data: {
          languageId: jsLang.id,
          title: "JavaScript Deep Dive",
          description: "Loops, iterators, arrays, libraries, and algorithms",
          order: 2,
        },
      });

      // Lesson 1 — Why Use Loops?
      const jsDL1 = await prisma.lesson.create({
        data: {
          moduleId: jsM2.id,
          title: "Why Use Loops & When To Use Each",
          order: 1,
          type: "theory",
          content: `# Why Use Loops — And When To Use Each One

Loops are one of the most fundamental tools in programming. Without them you would have to write the same code hundreds of times. With a loop you say **"do this thing repeatedly until some condition is met."**

## The Problem Loops Solve

Imagine you want to greet 1000 users by name. Without a loop:

\`\`\`javascript
console.log("Hello, Alice!");
console.log("Hello, Bob!");
// ... 998 more lines ...
\`\`\`

With a loop:

\`\`\`javascript
const users = ["Alice", "Bob", "Carol", /* ...997 more */];
for (const user of users) {
  console.log(\`Hello, \${user}!\`);
}
\`\`\`

Same result. Infinite scalability.

---

## The \`for\` Loop — When You Know the Count

Use when you need a **counter** or know exactly how many times to loop.

\`\`\`javascript
for (let i = 0; i < 10; i++) {
  console.log(i);
}
\`\`\`

**Three parts**: \`init ; condition ; increment\`

Best for:
- Counting (0 to N)
- Accessing array elements by index
- Nested loops (e.g. 2D grids)

\`\`\`javascript
// Building a multiplication table
for (let i = 1; i <= 5; i++) {
  for (let j = 1; j <= 5; j++) {
    process.stdout.write(\`\${i * j}\t\`);
  }
  console.log();
}
\`\`\`

---

## The \`while\` Loop — When You Don't Know the Count

Use when you loop **until an unknown condition is met**.

\`\`\`javascript
// Read until user types "quit"
let input = "";
while (input !== "quit") {
  input = getUserInput(); // imaginary function
  processInput(input);
}
\`\`\`

\`\`\`javascript
// Retry until success
let success = false;
let attempts = 0;
while (!success && attempts < 3) {
  success = tryConnectToServer();
  attempts++;
}
\`\`\`

⚠️ **Infinite loop danger**: always make sure the condition can eventually become false.

---

## The \`do...while\` Loop — Always Runs At Least Once

\`\`\`javascript
let password;
do {
  password = prompt("Enter password:");
} while (password.length < 8);
\`\`\`

The body runs **first**, then the condition is checked. Useful for menus and validation.

---

## \`for...of\` — Iterating Values (Modern, Preferred)

Clean syntax for iterating over any **iterable** (arrays, strings, Maps, Sets, generators):

\`\`\`javascript
const scores = [87, 92, 78, 95, 61];
let total = 0;

for (const score of scores) {
  total += score;
}

console.log(\`Average: \${total / scores.length}\`);
\`\`\`

Also works on strings:
\`\`\`javascript
for (const char of "hello") {
  console.log(char); // h e l l o
}
\`\`\`

---

## \`for...in\` — Iterating Object Keys

Use only for **object properties** (not arrays!):

\`\`\`javascript
const config = { host: "localhost", port: 3000, debug: true };

for (const key in config) {
  console.log(\`\${key}: \${config[key]}\`);
}
\`\`\`

⚠️ Avoid \`for...in\` on arrays — use \`for...of\` or array methods instead.

---

## Array Method Loops — The Functional Style

Modern JavaScript prefers **method chaining** over explicit loops:

\`\`\`javascript
const orders = [
  { id: 1, total: 120, status: "paid" },
  { id: 2, total: 45,  status: "pending" },
  { id: 3, total: 300, status: "paid" },
];

// forEach — side effects only (no return value)
orders.forEach(order => console.log(order.id));

// map — transform each item (returns new array)
const totals = orders.map(o => o.total);        // [120, 45, 300]

// filter — keep matching items
const paid = orders.filter(o => o.status === "paid"); // 2 items

// reduce — accumulate a value
const revenue = orders
  .filter(o => o.status === "paid")
  .reduce((sum, o) => sum + o.total, 0);        // 420
\`\`\`

---

## Quick Decision Guide

| Situation | Best Choice |
|-----------|-------------|
| Known iteration count | \`for\` |
| Iterate array values | \`for...of\` or \`.forEach()\` |
| Iterate object keys | \`for...in\` |
| Unknown stop condition | \`while\` |
| Must run at least once | \`do...while\` |
| Transform array | \`.map()\` |
| Filter array | \`.filter()\` |
| Accumulate value | \`.reduce()\` |
| Stop early on condition | \`for...of\` + \`break\` |

---

## Performance Notes

- \`for\` loops are the fastest (minimal overhead)
- \`for...of\` is nearly as fast and more readable
- \`.forEach()\` can't use \`break\` or \`continue\` — use \`for...of\` if you need those
- \`.map()/.filter()\` create new arrays — for very large data, consider streaming or generators`,
        },
      });

      await prisma.exercise.createMany({
        data: [
          {
            lessonId: jsDL1.id,
            type: "quiz",
            prompt: "Which loop should you use when you don't know how many times to iterate?",
            options: JSON.stringify(["for", "for...of", "while", "forEach"]),
            answer: "while",
            order: 1,
          },
          {
            lessonId: jsDL1.id,
            type: "quiz",
            prompt: "Which array method transforms each element and returns a NEW array?",
            options: JSON.stringify([".forEach()", ".filter()", ".map()", ".reduce()"]),
            answer: ".map()",
            order: 2,
          },
          {
            lessonId: jsDL1.id,
            type: "code",
            prompt: "Using a for...of loop, print the sum of all numbers in the array [10, 20, 30, 40]. Print just the final sum.",
            answer: "100",
            starterCode: "const nums = [10, 20, 30, 40];\n// Loop and sum\n",
            language: "javascript",
            testCases: JSON.stringify([{ input: "", expectedOutput: "100" }]),
            order: 3,
          },
        ],
      });

      // Lesson 2 — Iterators & Generators
      const jsDL2 = await prisma.lesson.create({
        data: {
          moduleId: jsM2.id,
          title: "Iterators & Generators",
          order: 2,
          type: "theory",
          content: `# Iterators & Generators

## What Is an Iterator?

An **iterator** is any object that follows the **Iterator Protocol** — it has a \`next()\` method that returns \`{ value, done }\`.

\`\`\`javascript
const arr = [1, 2, 3];
const iter = arr[Symbol.iterator](); // get the iterator

console.log(iter.next()); // { value: 1, done: false }
console.log(iter.next()); // { value: 2, done: false }
console.log(iter.next()); // { value: 3, done: false }
console.log(iter.next()); // { value: undefined, done: true }
\`\`\`

\`for...of\` works on anything that is **iterable** — arrays, strings, Maps, Sets, and more.

---

## What Is Iterable?

An object is **iterable** if it has a \`[Symbol.iterator]()\` method. Built-in iterables:

\`\`\`javascript
// Arrays
for (const x of [1, 2, 3]) { }

// Strings (iterates characters)
for (const ch of "abc") { }

// Map & Set
for (const [key, val] of new Map([["a", 1]])) { }

// Arguments object, NodeLists, etc.
\`\`\`

---

## Custom Iterators

You can make any object iterable:

\`\`\`javascript
const range = {
  from: 1,
  to: 5,
  [Symbol.iterator]() {
    let current = this.from;
    const last = this.to;
    return {
      next() {
        if (current <= last) {
          return { value: current++, done: false };
        }
        return { value: undefined, done: true };
      }
    };
  }
};

for (const n of range) {
  console.log(n); // 1 2 3 4 5
}
\`\`\`

---

## Generators — The Easy Way

**Generator functions** (\`function*\`) produce iterators automatically using \`yield\`:

\`\`\`javascript
function* range(start, end) {
  for (let i = start; i <= end; i++) {
    yield i; // pause and emit a value
  }
}

for (const n of range(1, 5)) {
  console.log(n); // 1 2 3 4 5
}
\`\`\`

Think of \`yield\` as a pauseable \`return\`. The function pauses at each \`yield\`, and resumes when \`next()\` is called.

---

## Infinite Generators (Lazy Sequences)

Generators are **lazy** — they only compute values when needed:

\`\`\`javascript
function* naturals() {
  let n = 1;
  while (true) {       // infinite! But only computes on demand
    yield n++;
  }
}

const gen = naturals();
console.log(gen.next().value); // 1
console.log(gen.next().value); // 2
console.log(gen.next().value); // 3

// Take first 10 natural numbers
function take(gen, n) {
  const result = [];
  for (const val of gen) {
    result.push(val);
    if (result.length >= n) break;
  }
  return result;
}

console.log(take(naturals(), 10)); // [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
\`\`\`

---

## Practical Generator Patterns

### Pagination
\`\`\`javascript
async function* paginate(fetchPage, totalPages) {
  for (let page = 1; page <= totalPages; page++) {
    const data = await fetchPage(page);
    yield* data; // yield each item from the page
  }
}
\`\`\`

### ID Generator
\`\`\`javascript
function* idGenerator(prefix = "id") {
  let count = 1;
  while (true) {
    yield \`\${prefix}-\${count++}\`;
  }
}

const ids = idGenerator("user");
console.log(ids.next().value); // "user-1"
console.log(ids.next().value); // "user-2"
\`\`\`

---

## Key Differences

| Feature | Regular Function | Generator |
|---------|-----------------|-----------|
| Returns | Once | Many times (on demand) |
| Keyword | \`function\` | \`function*\` |
| Values | \`return\` | \`yield\` |
| Restartable | No | Yes (via iterator) |
| Lazy | No | Yes |`,
        },
      });

      await prisma.exercise.createMany({
        data: [
          {
            lessonId: jsDL2.id,
            type: "quiz",
            prompt: "What does a generator function use instead of `return` to produce multiple values?",
            options: JSON.stringify(["emit", "yield", "send", "produce"]),
            answer: "yield",
            order: 1,
          },
          {
            lessonId: jsDL2.id,
            type: "quiz",
            prompt: "What does iter.next() return?",
            options: JSON.stringify(["Just the value", "An object with { value, done }", "An array", "A Promise"]),
            answer: "An object with { value, done }",
            order: 2,
          },
        ],
      });

      // Lesson 3 — Arrays In Depth
      const jsDL3 = await prisma.lesson.create({
        data: {
          moduleId: jsM2.id,
          title: "Arrays In Depth — Every Method You Need",
          order: 3,
          type: "theory",
          content: `# Arrays In Depth — Every Method You Need

Arrays are the most-used data structure in JavaScript. Mastering all their methods makes you dramatically more productive.

## Creating Arrays

\`\`\`javascript
const a = [1, 2, 3];                     // literal (most common)
const b = Array.from({ length: 5 }, (_, i) => i * 2); // [0,2,4,6,8]
const c = Array.from("hello");           // ["h","e","l","l","o"]
const d = [...a, ...b];                  // spread to combine
\`\`\`

---

## Transformation Methods (return new arrays)

\`\`\`javascript
const nums = [1, 2, 3, 4, 5];

// map — transform each element
nums.map(n => n ** 2)          // [1, 4, 9, 16, 25]

// filter — keep matching elements
nums.filter(n => n % 2 === 0)  // [2, 4]

// flatMap — map then flatten one level
[[1,2],[3,4]].flatMap(x => x)  // [1,2,3,4]
[1, 2, 3].flatMap(n => [n, n * 2]) // [1,2,2,4,3,6]

// slice — extract a portion (non-destructive)
nums.slice(1, 3)               // [2, 3]
nums.slice(-2)                 // [4, 5]
\`\`\`

---

## Search Methods

\`\`\`javascript
const fruits = ["apple", "banana", "cherry", "banana"];

// find — first element matching condition
fruits.find(f => f.startsWith("c"))      // "cherry"

// findIndex — index of first match
fruits.findIndex(f => f === "banana")    // 1

// indexOf / lastIndexOf — by equality
fruits.indexOf("banana")                 // 1
fruits.lastIndexOf("banana")             // 3

// includes — boolean check
fruits.includes("cherry")               // true

// some — does ANY element match?
nums.some(n => n > 4)                   // true

// every — do ALL elements match?
nums.every(n => n > 0)                  // true
\`\`\`

---

## Accumulation Methods

\`\`\`javascript
// reduce — fold array into a single value
const sum = [1,2,3,4,5].reduce((acc, n) => acc + n, 0);  // 15

// Build an object from an array
const words = ["hello", "world", "foo"];
const lengths = words.reduce((obj, w) => {
  obj[w] = w.length;
  return obj;
}, {}); // { hello: 5, world: 5, foo: 3 }

// reduceRight — same but right to left
["a","b","c"].reduceRight((acc, x) => acc + x, "") // "cba"
\`\`\`

---

## Sorting & Reversing

\`\`\`javascript
// sort — mutates original array!
[3,1,4,1,5].sort()                    // [1,1,3,4,5] (works for strings)
[3,1,4,1,5].sort((a,b) => a - b)     // [1,1,3,4,5] ascending
[3,1,4,1,5].sort((a,b) => b - a)     // [5,4,3,1,1] descending

// Sort objects by a property
const people = [{ name:"Bob", age:30 }, { name:"Alice", age:25 }];
people.sort((a, b) => a.age - b.age); // sorted by age

// reverse — mutates original
[1,2,3].reverse() // [3,2,1]

// Non-destructive sort (ES2023)
const sorted = [...arr].sort((a,b) => a - b); // copy first!
\`\`\`

---

## Mutation Methods (modify original)

\`\`\`javascript
const arr = [1, 2, 3];

arr.push(4)        // add to end   → [1,2,3,4]
arr.pop()          // remove end   → [1,2,3]
arr.unshift(0)     // add to start → [0,1,2,3]
arr.shift()        // remove start → [1,2,3]

arr.splice(1, 1)   // remove 1 element at index 1
arr.splice(1, 0, 99) // insert 99 at index 1

arr.fill(0, 2, 4)  // fill positions 2–3 with 0
\`\`\`

---

## Flattening

\`\`\`javascript
[1, [2, 3], [4, [5, 6]]].flat()      // [1,2,3,4,[5,6]]  (depth 1)
[1, [2, 3], [4, [5, 6]]].flat(2)     // [1,2,3,4,5,6]    (depth 2)
[1, [2, [3, [4]]]].flat(Infinity)    // [1,2,3,4]
\`\`\`

---

## Utility Methods

\`\`\`javascript
// join — array to string
["a","b","c"].join("-")        // "a-b-c"
["a","b","c"].join("")         // "abc"

// Array.isArray
Array.isArray([1,2,3])        // true
Array.isArray("hello")        // false

// entries, keys, values
for (const [i, v] of ["a","b","c"].entries()) {
  console.log(i, v); // 0 a, 1 b, 2 c
}
\`\`\`

---

## Chaining — The Power Move

\`\`\`javascript
const data = [
  { name: "Alice", score: 92, active: true },
  { name: "Bob",   score: 45, active: false },
  { name: "Carol", score: 78, active: true },
  { name: "Dave",  score: 88, active: true },
];

const topActiveNames = data
  .filter(d => d.active)          // keep active
  .filter(d => d.score >= 75)     // keep high scorers
  .sort((a, b) => b.score - a.score) // sort descending
  .map(d => d.name);              // extract names

console.log(topActiveNames); // ["Alice", "Dave", "Carol"]
\`\`\``,
        },
      });

      await prisma.exercise.createMany({
        data: [
          {
            lessonId: jsDL3.id,
            type: "code",
            prompt: "Given [1, 2, 3, 4, 5, 6], use .filter() and .map() to: keep only even numbers, then double each. Print the result as a comma-separated string with .join(',').",
            answer: "4,8,12",
            starterCode: "const nums = [1, 2, 3, 4, 5, 6];\n// filter evens, double them, join with ,\n",
            language: "javascript",
            testCases: JSON.stringify([{ input: "", expectedOutput: "4,8,12" }]),
            order: 1,
          },
          {
            lessonId: jsDL3.id,
            type: "quiz",
            prompt: "Which method checks if AT LEAST ONE element satisfies a condition?",
            options: JSON.stringify([".every()", ".includes()", ".some()", ".find()"]),
            answer: ".some()",
            order: 2,
          },
          {
            lessonId: jsDL3.id,
            type: "output-predict",
            prompt: 'What is the output?\n```javascript\nconst result = [1,2,3,4].reduce((acc, n) => acc + n, 10);\nconsole.log(result);\n```',
            answer: "20",
            order: 3,
          },
        ],
      });

      // Lesson 4 — Essential Libraries & npm
      const jsDL4 = await prisma.lesson.create({
        data: {
          moduleId: jsM2.id,
          title: "Essential Libraries & the npm Ecosystem",
          order: 4,
          type: "theory",
          content: `# Essential Libraries & the npm Ecosystem

## What is npm?

**npm** (Node Package Manager) is the world's largest software registry. It hosts over 2 million packages you can install and use in your projects.

\`\`\`bash
# Install a package
npm install lodash

# Install as dev dependency
npm install --save-dev jest

# Run a script
npm run build
\`\`\`

## package.json — Your Project's Manifest

\`\`\`json
{
  "name": "my-app",
  "version": "1.0.0",
  "dependencies": {
    "axios": "^1.6.0",
    "dayjs": "^1.11.0"
  },
  "devDependencies": {
    "typescript": "^5.0.0",
    "jest": "^29.0.0"
  },
  "scripts": {
    "start": "node index.js",
    "build": "tsc",
    "test": "jest"
  }
}
\`\`\`

---

## Essential Utility Libraries

### Lodash — The Swiss Army Knife

\`\`\`javascript
import _ from "lodash";

// Deep clone (solves "reference" problems)
const copy = _.cloneDeep(complexObject);

// Grouping
const byStatus = _.groupBy(orders, "status");
// { paid: [...], pending: [...] }

// Chunk an array
_.chunk([1,2,3,4,5], 2); // [[1,2],[3,4],[5]]

// Debounce (delay execution)
const save = _.debounce(() => api.save(data), 500);
\`\`\`

### Day.js — Dates Made Easy

\`\`\`javascript
import dayjs from "dayjs";

dayjs("2025-01-15").format("MMMM D, YYYY"); // "January 15, 2025"
dayjs().add(7, "day").toISOString()          // 7 days from now
dayjs("2025-01-01").diff("2024-01-01", "year") // 1
dayjs("2025-06-15").fromNow()               // "in 2 months"
\`\`\`

### Zod — Runtime Type Validation

\`\`\`javascript
import { z } from "zod";

const UserSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  age: z.number().int().positive().optional(),
});

const result = UserSchema.safeParse({ name: "Alice", email: "alice@example.com" });
if (result.success) {
  console.log(result.data); // typed and validated
} else {
  console.log(result.error.flatten()); // human-readable errors
}
\`\`\`

---

## HTTP Requests

### Axios — HTTP Client

\`\`\`javascript
import axios from "axios";

// GET
const { data } = await axios.get("https://api.example.com/users");

// POST with JSON body
const response = await axios.post("/api/login", {
  email: "alice@example.com",
  password: "secret"
});

// Interceptors (add auth header everywhere)
axios.defaults.headers.common["Authorization"] = \`Bearer \${token}\`;
\`\`\`

---

## Backend Libraries

### Express — Web Framework

\`\`\`javascript
import express from "express";
const app = express();

app.use(express.json());

app.get("/api/users", async (req, res) => {
  const users = await db.getUsers();
  res.json(users);
});

app.listen(3000, () => console.log("Server running"));
\`\`\`

### Prisma — Database ORM

\`\`\`javascript
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// Type-safe database queries
const users = await prisma.user.findMany({
  where: { active: true },
  orderBy: { createdAt: "desc" },
});
\`\`\`

---

## Testing

### Jest

\`\`\`javascript
// math.js
export const add = (a, b) => a + b;

// math.test.js
import { add } from "./math";

test("adds two numbers", () => {
  expect(add(2, 3)).toBe(5);
  expect(add(-1, 1)).toBe(0);
});
\`\`\`

---

## Frontend Frameworks

| Library/Framework | Why Use It |
|-------------------|-----------|
| **React** | Component-based UI, huge ecosystem |
| **Vue.js** | Gentle learning curve, reactive |
| **Svelte** | Compiles away at build time, tiny bundles |
| **Next.js** | React + SSR + routing + API routes |
| **Vite** | Lightning-fast dev/build tool |

---

## Key Rule: Don't Over-Install

Before adding a package, ask:
1. Is it actively maintained? (check GitHub)
2. Does it work with your environment?
3. Could you write 10 lines instead?

Popular choices: **axios** for HTTP, **dayjs** for dates, **zod** for validation, **lodash** for utilities.`,
        },
      });

      await prisma.exercise.createMany({
        data: [
          {
            lessonId: jsDL4.id,
            type: "quiz",
            prompt: "What file defines a JavaScript project's dependencies?",
            options: JSON.stringify(["index.js", "package.json", "config.js", "dependencies.json"]),
            answer: "package.json",
            order: 1,
          },
          {
            lessonId: jsDL4.id,
            type: "quiz",
            prompt: "Which library is best for HTTP requests in JavaScript?",
            options: JSON.stringify(["lodash", "dayjs", "axios", "zod"]),
            answer: "axios",
            order: 2,
          },
        ],
      });

      // Lesson 5 — Algorithms Basics
      const jsDL5 = await prisma.lesson.create({
        data: {
          moduleId: jsM2.id,
          title: "Algorithm Basics & Big O Notation",
          order: 5,
          type: "theory",
          content: `# Algorithm Basics & Big O Notation

## What is an Algorithm?

An **algorithm** is a precise sequence of steps to solve a problem. The same problem can have many algorithms — some much faster than others.

**Example**: Finding a name in a phone book of 10 million entries:
- Check every page: 10 million operations
- Open to the middle, go left or right: ~23 operations (binary search!)

---

## Big O Notation — Measuring Speed

Big O describes how an algorithm **scales** as input size grows (worst case).

| Notation | Name | Example |
|----------|------|---------|
| O(1) | Constant | Array index access |
| O(log n) | Logarithmic | Binary search |
| O(n) | Linear | Loop through array |
| O(n log n) | Log-linear | Merge sort |
| O(n²) | Quadratic | Nested loops |
| O(2ⁿ) | Exponential | Fibonacci (naive) |

### Visualizing Growth

For n = 1000:
- O(1): **1** operation
- O(log n): **~10** operations
- O(n): **1,000** operations
- O(n²): **1,000,000** operations
- O(2ⁿ): won't finish in our lifetime 😱

---

## Linear Search — O(n)

Check every element until found:

\`\`\`javascript
function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) return i;
  }
  return -1;
}

linearSearch([5, 3, 8, 1, 9], 8); // 2 (index)
\`\`\`

**When to use**: Unsorted data, small arrays.

---

## Binary Search — O(log n)

Only works on **sorted** arrays. Check the middle, discard half:

\`\`\`javascript
function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) return mid;
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }

  return -1;
}

binarySearch([1, 3, 5, 7, 9, 11, 13], 7); // 3
\`\`\`

**Why it's fast**: Each step eliminates half the remaining elements. 1 million items → only 20 steps.

---

## Bubble Sort — O(n²)

Repeatedly swap adjacent elements that are out of order:

\`\`\`javascript
function bubbleSort(arr) {
  const a = [...arr]; // don't mutate original
  for (let i = 0; i < a.length; i++) {
    for (let j = 0; j < a.length - i - 1; j++) {
      if (a[j] > a[j + 1]) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]]; // swap
      }
    }
  }
  return a;
}

bubbleSort([5, 3, 8, 1, 9]); // [1, 3, 5, 8, 9]
\`\`\`

Simple but slow. Fine for learning, not for production.

---

## Merge Sort — O(n log n)

Divide, sort each half recursively, then merge:

\`\`\`javascript
function mergeSort(arr) {
  if (arr.length <= 1) return arr;

  const mid = Math.floor(arr.length / 2);
  const left  = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));

  return merge(left, right);
}

function merge(left, right) {
  const result = [];
  let i = 0, j = 0;

  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) result.push(left[i++]);
    else result.push(right[j++]);
  }

  return [...result, ...left.slice(i), ...right.slice(j)];
}
\`\`\`

---

## Common Data Structures

\`\`\`javascript
// Stack — LIFO (Last In, First Out)
const stack = [];
stack.push(1);       // [1]
stack.push(2);       // [1, 2]
stack.pop();         // 2 (removes last)

// Queue — FIFO (First In, First Out)
const queue = [];
queue.push(1);       // [1]
queue.push(2);       // [1, 2]
queue.shift();       // 1 (removes first)

// Set — unique values, O(1) lookup
const seen = new Set();
seen.add(5);
seen.has(5);         // true
seen.size;           // 1

// Map — key-value, any key type, O(1) lookup
const map = new Map();
map.set("score", 100);
map.get("score");    // 100
\`\`\`

---

## Practical Tips

1. **Use built-in \`.sort()\`** for production — it's optimised (typically Timsort, O(n log n))
2. **Use \`Set\` for deduplication** — O(1) lookups vs O(n) for arrays
3. **Use \`Map\` for counting/grouping** — cleaner than object keys
4. **Prefer binary search** when data is sorted
5. **Memoize expensive recursion** to avoid exponential blow-up`,
        },
      });

      await prisma.exercise.createMany({
        data: [
          {
            lessonId: jsDL5.id,
            type: "quiz",
            prompt: "What is the time complexity of binary search?",
            options: JSON.stringify(["O(1)", "O(n)", "O(log n)", "O(n²)"]),
            answer: "O(log n)",
            order: 1,
          },
          {
            lessonId: jsDL5.id,
            type: "code",
            prompt: "Implement linearSearch: loop through arr and return the index of target, or -1 if not found. Search for 8 in [3, 7, 8, 1, 5] and print the result.",
            answer: "2",
            starterCode: "function linearSearch(arr, target) {\n  // your code\n}\n\nconsole.log(linearSearch([3, 7, 8, 1, 5], 8));\n",
            language: "javascript",
            testCases: JSON.stringify([{ input: "", expectedOutput: "2" }]),
            order: 2,
          },
        ],
      });
    }

    // ── PYTHON DEEP DIVE ──────────────────────────────────────────────────
    if (pyLang) {
      const pyM2 = await prisma.module.create({
        data: {
          languageId: pyLang.id,
          title: "Python Deep Dive",
          description: "Loops, iterators, collections, the standard library, and algorithms",
          order: 2,
        },
      });

      const pyDL1 = await prisma.lesson.create({
        data: {
          moduleId: pyM2.id,
          title: "Loops & Iteration Patterns",
          order: 1,
          type: "theory",
          content: `# Loops & Iteration Patterns in Python

Python's loop tools go far beyond basic \`for\` and \`while\`. Learning them makes your code cleaner and more Pythonic.

## The for Loop — Iterating Over Anything

\`\`\`python
# Over a list
for fruit in ["apple", "banana", "cherry"]:
    print(fruit)

# Over a string
for char in "hello":
    print(char)  # h e l l o

# Over a range
for i in range(10):
    print(i)  # 0..9

# range(start, stop, step)
for i in range(0, 20, 5):
    print(i)  # 0 5 10 15
\`\`\`

---

## enumerate() — Index + Value Together

No more \`i = 0\` boilerplate:

\`\`\`python
fruits = ["apple", "banana", "cherry"]
for i, fruit in enumerate(fruits):
    print(f"{i}: {fruit}")
# 0: apple
# 1: banana
# 2: cherry

# Start index at 1
for i, fruit in enumerate(fruits, start=1):
    print(f"{i}. {fruit}")
\`\`\`

---

## zip() — Iterate Multiple Sequences Together

\`\`\`python
names  = ["Alice", "Bob", "Carol"]
scores = [92, 87, 95]

for name, score in zip(names, scores):
    print(f"{name}: {score}")
# Alice: 92
# Bob: 87
# Carol: 95

# Unzip
pairs = [("a", 1), ("b", 2), ("c", 3)]
letters, numbers = zip(*pairs)
\`\`\`

---

## List Comprehensions — The Pythonic Loop

Replace loops with expressive one-liners:

\`\`\`python
# Basic: [expression for item in iterable]
squares = [x**2 for x in range(10)]
# [0, 1, 4, 9, 16, 25, 36, 49, 64, 81]

# With filter: [expression for item in iterable if condition]
even_squares = [x**2 for x in range(10) if x % 2 == 0]
# [0, 4, 16, 36, 64]

# Dict comprehension
word_lengths = {word: len(word) for word in ["hello", "world", "python"]}
# {"hello": 5, "world": 5, "python": 6}

# Set comprehension
unique_lengths = {len(word) for word in ["hi", "hello", "hi", "hey"]}
# {2, 3, 5}
\`\`\`

---

## while Loops — When You Don't Know the Count

\`\`\`python
# Retry logic
attempts = 0
success = False
while not success and attempts < 5:
    success = try_connect()
    attempts += 1

# Game loop
playing = True
while playing:
    action = input("Move (q=quit): ")
    if action == "q":
        playing = False
    else:
        process_move(action)
\`\`\`

---

## break, continue, else

\`\`\`python
# break — exit loop early
for n in range(100):
    if n * n > 50:
        print(f"First square > 50: {n}² = {n**2}")
        break

# continue — skip this iteration
for n in range(10):
    if n % 2 == 0:
        continue  # skip even
    print(n)  # 1 3 5 7 9

# for-else — runs when loop completes WITHOUT break
for user in users:
    if user.id == target_id:
        print("Found!")
        break
else:
    print("User not found")  # only runs if no break
\`\`\`

---

## itertools — Power Iteration Tools

\`\`\`python
import itertools

# chain — combine iterables
list(itertools.chain([1,2], [3,4], [5]))  # [1,2,3,4,5]

# combinations / permutations
list(itertools.combinations("ABC", 2))   # [("A","B"),("A","C"),("B","C")]
list(itertools.permutations("ABC", 2))   # 6 pairs

# groupby — group consecutive equal elements
data = [("a", 1), ("a", 2), ("b", 1), ("b", 2)]
for key, group in itertools.groupby(data, key=lambda x: x[0]):
    print(key, list(group))

# islice — lazy slice of any iterator
for n in itertools.islice(itertools.count(0), 5):
    print(n)  # 0 1 2 3 4

# product — cartesian product
for x, y in itertools.product(range(3), range(3)):
    print(x, y)  # 0,0  0,1  0,2  1,0  ...
\`\`\``,
        },
      });

      await prisma.exercise.createMany({
        data: [
          {
            lessonId: pyDL1.id,
            type: "code",
            prompt: "Use enumerate() to print each item from ['red', 'green', 'blue'] in format '0: red', '1: green', '2: blue'.",
            answer: "0: red\n1: green\n2: blue",
            starterCode: "colors = ['red', 'green', 'blue']\n# Use enumerate\n",
            language: "python",
            testCases: JSON.stringify([{ input: "", expectedOutput: "0: red\n1: green\n2: blue" }]),
            order: 1,
          },
          {
            lessonId: pyDL1.id,
            type: "code",
            prompt: "Use a list comprehension to generate a list of squares of even numbers from 1 to 10. Print the sum.",
            answer: "220",
            starterCode: "# List comprehension: squares of even numbers 1-10\n",
            language: "python",
            testCases: JSON.stringify([{ input: "", expectedOutput: "220" }]),
            order: 2,
          },
        ],
      });

      const pyDL2 = await prisma.lesson.create({
        data: {
          moduleId: pyM2.id,
          title: "Iterators & Generators",
          order: 2,
          type: "theory",
          content: `# Iterators & Generators in Python

## The Iterator Protocol

Python's \`for\` loop works with anything that is **iterable** — anything with an \`__iter__()\` method that returns an **iterator** with a \`__next__()\` method.

\`\`\`python
# What a for loop actually does:
it = iter([1, 2, 3])    # calls __iter__()
next(it)                 # 1
next(it)                 # 2
next(it)                 # 3
next(it)                 # raises StopIteration
\`\`\`

---

## Custom Iterator

\`\`\`python
class CountUp:
    def __init__(self, start, end):
        self.current = start
        self.end = end

    def __iter__(self):
        return self  # the object itself is the iterator

    def __next__(self):
        if self.current > self.end:
            raise StopIteration
        value = self.current
        self.current += 1
        return value

for n in CountUp(1, 5):
    print(n)  # 1 2 3 4 5
\`\`\`

---

## Generators — The Clean Way

Generator functions use \`yield\` instead of \`return\`:

\`\`\`python
def count_up(start, end):
    current = start
    while current <= end:
        yield current       # pause and send value to caller
        current += 1

for n in count_up(1, 5):
    print(n)  # 1 2 3 4 5
\`\`\`

Same result as the class above — far less code!

---

## Generator Expressions

Like list comprehensions, but **lazy** (compute on demand):

\`\`\`python
# List comprehension — creates ALL values in memory immediately
squares_list = [x**2 for x in range(1_000_000)]  # 8MB in memory

# Generator expression — creates values one at a time
squares_gen = (x**2 for x in range(1_000_000))   # almost no memory!

# Use when you only iterate once
total = sum(x**2 for x in range(1_000_000))      # memory efficient
\`\`\`

---

## Infinite Generators

\`\`\`python
def natural_numbers():
    n = 1
    while True:         # runs forever — but lazily!
        yield n
        n += 1

def take(gen, n):
    result = []
    for val in gen:
        result.append(val)
        if len(result) == n:
            break
    return result

print(take(natural_numbers(), 10))  # [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
\`\`\`

---

## yield from — Delegating to Sub-generators

\`\`\`python
def flatten(nested):
    for item in nested:
        if isinstance(item, list):
            yield from flatten(item)   # delegate to recursive call
        else:
            yield item

print(list(flatten([1, [2, 3], [4, [5, 6]]])))
# [1, 2, 3, 4, 5, 6]
\`\`\`

---

## Practical Patterns

### Processing large files without loading them all into memory:

\`\`\`python
def read_chunks(filename, chunk_size=1024):
    with open(filename, "r") as f:
        while chunk := f.read(chunk_size):
            yield chunk

# Each chunk is processed and discarded before loading the next
for chunk in read_chunks("huge_file.txt"):
    process(chunk)
\`\`\`

### Pipeline of generators:

\`\`\`python
def read_lines(filename):
    with open(filename) as f:
        yield from f

def filter_empty(lines):
    return (line for line in lines if line.strip())

def to_upper(lines):
    return (line.upper() for line in lines)

# Compose the pipeline — nothing runs until we consume it!
pipeline = to_upper(filter_empty(read_lines("data.txt")))
for line in pipeline:
    print(line)
\`\`\``,
        },
      });

      await prisma.exercise.createMany({
        data: [
          {
            lessonId: pyDL2.id,
            type: "code",
            prompt: "Write a generator function called fibonacci() that yields the Fibonacci sequence. Print the first 8 numbers separated by spaces (0 1 1 2 3 5 8 13).",
            answer: "0 1 1 2 3 5 8 13",
            starterCode: "def fibonacci():\n    a, b = 0, 1\n    # yield values...\n\n# print first 8 separated by space\n",
            language: "python",
            testCases: JSON.stringify([{ input: "", expectedOutput: "0 1 1 2 3 5 8 13" }]),
            order: 1,
          },
        ],
      });

      const pyDL3 = await prisma.lesson.create({
        data: {
          moduleId: pyM2.id,
          title: "Lists, Dicts & Sets In Depth",
          order: 3,
          type: "theory",
          content: `# Lists, Dicts & Sets In Depth

## List Methods — Complete Reference

\`\`\`python
nums = [3, 1, 4, 1, 5, 9, 2, 6]

# Adding / removing
nums.append(7)          # add to end
nums.insert(0, 0)       # insert at index
nums.extend([8, 9])     # add multiple items
nums.pop()              # remove & return last
nums.pop(0)             # remove & return at index
nums.remove(1)          # remove first occurrence of value
del nums[2]             # remove by index

# Searching
nums.index(5)           # index of first 5
nums.count(1)           # how many 1s?
5 in nums               # True/False

# Sorting
nums.sort()                         # in-place, ascending
nums.sort(reverse=True)             # in-place, descending
nums.sort(key=lambda x: -x)         # custom sort key
sorted_copy = sorted(nums)          # returns new list

# Other
nums.reverse()          # in-place reverse
nums.copy()             # shallow copy
nums.clear()            # remove all elements
len(nums)               # length
\`\`\`

### Slicing

\`\`\`python
lst = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]

lst[2:5]     # [2, 3, 4]
lst[:3]      # [0, 1, 2]
lst[7:]      # [7, 8, 9]
lst[-3:]     # [7, 8, 9]
lst[::2]     # [0, 2, 4, 6, 8]   (every 2nd)
lst[::-1]    # [9, 8, 7, 6, 5, 4, 3, 2, 1, 0]  (reversed!)
\`\`\`

---

## Dictionary Methods — Complete Reference

\`\`\`python
d = {"a": 1, "b": 2, "c": 3}

# Getting values
d["a"]              # 1 (KeyError if missing)
d.get("z", 0)       # 0 (safe default)

# Setting values
d["d"] = 4
d.setdefault("e", 5)  # set only if key doesn't exist

# Removing
del d["a"]
value = d.pop("b")      # remove & return value
d.popitem()             # remove & return last item

# Iterating
d.keys()                # dict_keys(["c", "d", ...])
d.values()              # dict_values([3, 4, ...])
d.items()               # dict_items([("c",3), ...])

for key, value in d.items():
    print(f"{key} -> {value}")

# Updating
d.update({"x": 10, "y": 20})
merged = {**d, **other_dict}   # merge dicts

# Checking
"a" in d            # True/False (checks keys)
len(d)              # number of items
\`\`\`

### defaultdict — Automatic Default Values

\`\`\`python
from collections import defaultdict

# Count occurrences
word_count = defaultdict(int)
for word in "the quick brown fox the fox".split():
    word_count[word] += 1  # no KeyError on first access
# {"the": 2, "quick": 1, "brown": 1, "fox": 2}

# Group items
groups = defaultdict(list)
for item in [("a", 1), ("b", 2), ("a", 3)]:
    groups[item[0]].append(item[1])
# {"a": [1, 3], "b": [2]}
\`\`\`

---

## Set Operations

\`\`\`python
a = {1, 2, 3, 4}
b = {3, 4, 5, 6}

a | b     # union        {1,2,3,4,5,6}
a & b     # intersection {3,4}
a - b     # difference   {1,2}
a ^ b     # symmetric diff {1,2,5,6}
a <= b    # is subset?
a >= b    # is superset?

# Useful for deduplication
unique = list(set([1, 2, 2, 3, 3, 3]))  # [1, 2, 3]
\`\`\`

---

## collections Module

\`\`\`python
from collections import Counter, deque, namedtuple, OrderedDict

# Counter — count hashable items
words = "apple banana apple cherry banana apple".split()
count = Counter(words)           # Counter({"apple":3,"banana":2,"cherry":1})
count.most_common(2)             # [("apple",3), ("banana",2)]

# deque — efficient queue/stack
q = deque([1, 2, 3])
q.appendleft(0)    # [0,1,2,3]
q.popleft()        # 0,  queue is [1,2,3]
q.append(4)        # [1,2,3,4]
q.pop()            # 4

# namedtuple — lightweight object
Point = namedtuple("Point", ["x", "y"])
p = Point(3, 4)
p.x, p.y    # 3, 4 (named access)
\`\`\``,
        },
      });

      await prisma.exercise.createMany({
        data: [
          {
            lessonId: pyDL3.id,
            type: "code",
            prompt: "Count how many times each character appears in 'mississippi'. Print the count of 's' only.",
            answer: "4",
            starterCode: "from collections import Counter\nword = 'mississippi'\n# Count characters and print count of 's'\n",
            language: "python",
            testCases: JSON.stringify([{ input: "", expectedOutput: "4" }]),
            order: 1,
          },
          {
            lessonId: pyDL3.id,
            type: "output-predict",
            prompt: "What is the output?\n```python\na = {1, 2, 3, 4}\nb = {3, 4, 5, 6}\nprint(len(a & b))\n```",
            answer: "2",
            order: 2,
          },
        ],
      });

      const pyDL4 = await prisma.lesson.create({
        data: {
          moduleId: pyM2.id,
          title: "Python Standard Library",
          order: 4,
          type: "theory",
          content: `# Python Standard Library

Python comes with "batteries included" — a massive standard library. Here are the most useful modules.

## os & pathlib — File System

\`\`\`python
import os
from pathlib import Path

# Current directory
os.getcwd()                         # "/home/user/project"

# Path operations (modern pathlib)
p = Path("/home/user/project")
p / "src" / "main.py"               # Path("/home/user/project/src/main.py")
p.exists()                          # True/False
p.is_file()
p.is_dir()
p.stem                              # "main" (name without extension)
p.suffix                            # ".py"

# Read/write files
path = Path("data.txt")
path.write_text("Hello, World!")
content = path.read_text()

# List directory
for f in Path(".").iterdir():
    print(f.name)

# Glob (find files matching pattern)
for path in Path("src").glob("**/*.py"):
    print(path)
\`\`\`

---

## json — Data Serialization

\`\`\`python
import json

# Python dict → JSON string
data = {"name": "Alice", "scores": [92, 87, 95], "active": True}
text = json.dumps(data, indent=2)   # pretty-printed
print(text)
# {
#   "name": "Alice",
#   "scores": [92, 87, 95],
#   "active": true
# }

# JSON string → Python dict
parsed = json.loads(text)
parsed["name"]  # "Alice"

# Read/write JSON files
with open("data.json", "w") as f:
    json.dump(data, f, indent=2)

with open("data.json") as f:
    loaded = json.load(f)
\`\`\`

---

## datetime — Dates & Times

\`\`\`python
from datetime import datetime, date, timedelta

# Current time
now = datetime.now()
today = date.today()

# Creating dates
d = datetime(2025, 6, 15, 10, 30, 0)

# Formatting
d.strftime("%Y-%m-%d %H:%M")        # "2025-06-15 10:30"
d.strftime("%B %d, %Y")             # "June 15, 2025"

# Parsing
dt = datetime.strptime("2025-06-15", "%Y-%m-%d")

# Arithmetic
tomorrow = today + timedelta(days=1)
delta = datetime(2025, 12, 31) - datetime.now()
delta.days                           # days until New Year
\`\`\`

---

## re — Regular Expressions

\`\`\`python
import re

text = "Contact us at support@example.com or sales@company.org"

# Find all emails
emails = re.findall(r"[\\w.+-]+@[\\w-]+\\.[\\w.]+", text)
# ["support@example.com", "sales@company.org"]

# Check if pattern matches
if re.match(r"^\\d{4}-\\d{2}-\\d{2}$", "2025-06-15"):
    print("Valid date format")

# Replace
clean = re.sub(r"<[^>]+>", "", "<h1>Hello</h1>")  # "Hello"

# Split on multiple delimiters
parts = re.split(r"[,;|]", "a,b;c|d")  # ["a","b","c","d"]
\`\`\`

---

## sys — System Access

\`\`\`python
import sys

# Command line arguments
script_name = sys.argv[0]
args = sys.argv[1:]           # arguments after script name

# Python version
sys.version_info              # sys.version_info(major=3, minor=12, ...)

# Exit program
sys.exit(0)                   # exit with code 0 (success)
sys.exit(1)                   # exit with code 1 (error)

# Write to stderr
print("Error!", file=sys.stderr)
\`\`\`

---

## random — Random Numbers

\`\`\`python
import random

random.random()                     # float [0.0, 1.0)
random.randint(1, 10)               # int between 1 and 10 inclusive
random.choice(["a","b","c"])        # random element
random.shuffle(my_list)             # in-place shuffle
random.sample(my_list, k=3)        # 3 unique random elements

# Reproducible results (for testing)
random.seed(42)
\`\`\`

---

## math — Mathematical Functions

\`\`\`python
import math

math.sqrt(16)           # 4.0
math.pow(2, 10)         # 1024.0
math.floor(3.7)         # 3
math.ceil(3.2)          # 4
math.log(100, 10)       # 2.0  (log base 10)
math.log2(1024)         # 10.0
math.pi                 # 3.141592653589793
math.e                  # 2.718281828459045
math.inf                # float("inf")
math.factorial(10)      # 3628800
\`\`\`

---

## functools — Higher-Order Functions

\`\`\`python
from functools import reduce, lru_cache, partial

# reduce — fold (same as JS reduce)
total = reduce(lambda acc, x: acc + x, [1,2,3,4,5], 0)  # 15

# lru_cache — automatic memoization
@lru_cache(maxsize=None)
def fib(n):
    if n <= 1: return n
    return fib(n - 1) + fib(n - 2)

fib(100)  # instant! (without cache: would take forever)

# partial — pre-fill arguments
from functools import partial
def power(base, exp): return base ** exp
square = partial(power, exp=2)
cube   = partial(power, exp=3)
square(5)  # 25
cube(3)    # 27
\`\`\``,
        },
      });

      await prisma.exercise.createMany({
        data: [
          {
            lessonId: pyDL4.id,
            type: "quiz",
            prompt: "Which Python standard library module handles JSON?",
            options: JSON.stringify(["data", "json", "serial", "format"]),
            answer: "json",
            order: 1,
          },
          {
            lessonId: pyDL4.id,
            type: "code",
            prompt: "Import math and print the floor of math.sqrt(50). (Expected: 7)",
            answer: "7",
            starterCode: "import math\n# Print floor of sqrt(50)\n",
            language: "python",
            testCases: JSON.stringify([{ input: "", expectedOutput: "7" }]),
            order: 2,
          },
        ],
      });

      const pyDL5 = await prisma.lesson.create({
        data: {
          moduleId: pyM2.id,
          title: "Algorithms in Python",
          order: 5,
          type: "theory",
          content: `# Algorithms in Python

## Why Algorithms Matter

Choosing the right algorithm is the difference between code that runs in 1ms or 1 hour.

## Big O — What It Is

Big O describes the **worst-case growth rate** of an algorithm:

| Complexity | Name | n=100 | n=10,000 |
|-----------|------|-------|----------|
| O(1) | Constant | 1 | 1 |
| O(log n) | Logarithmic | 7 | 14 |
| O(n) | Linear | 100 | 10,000 |
| O(n log n) | Log-linear | 664 | 132,877 |
| O(n²) | Quadratic | 10,000 | 100,000,000 |

---

## Searching

### Linear Search — O(n)

\`\`\`python
def linear_search(arr, target):
    for i, val in enumerate(arr):
        if val == target:
            return i
    return -1

linear_search([5, 3, 8, 1, 9], 8)  # 2
\`\`\`

### Binary Search — O(log n)

**Requires sorted input.** Cuts search space in half each step:

\`\`\`python
def binary_search(arr, target):
    left, right = 0, len(arr) - 1

    while left <= right:
        mid = (left + right) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1

    return -1

# Python built-in: bisect module
import bisect
sorted_arr = [1, 3, 5, 7, 9, 11]
pos = bisect.bisect_left(sorted_arr, 7)  # 3
\`\`\`

---

## Sorting

### Python's .sort() / sorted() — O(n log n)

Python uses **Timsort** — a hybrid merge sort / insertion sort. Use it!

\`\`\`python
nums = [3, 1, 4, 1, 5, 9]
nums.sort()                    # in-place
sorted_nums = sorted(nums)     # returns new list

# Sort by key
people = [{"name": "Bob", "age": 30}, {"name": "Alice", "age": 25}]
people.sort(key=lambda p: p["age"])

# Sort strings by length
words = ["banana", "fig", "cherry", "apple"]
sorted(words, key=len)          # ["fig", "apple", "banana", "cherry"]
sorted(words, key=len, reverse=True)  # longest first
\`\`\`

### Bubble Sort — O(n²) — Educational Only

\`\`\`python
def bubble_sort(arr):
    a = arr.copy()
    n = len(a)
    for i in range(n):
        for j in range(n - i - 1):
            if a[j] > a[j + 1]:
                a[j], a[j + 1] = a[j + 1], a[j]  # swap
    return a
\`\`\`

### Merge Sort — O(n log n)

\`\`\`python
def merge_sort(arr):
    if len(arr) <= 1:
        return arr
    mid = len(arr) // 2
    left  = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    return merge(left, right)

def merge(left, right):
    result, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i]); i += 1
        else:
            result.append(right[j]); j += 1
    return result + left[i:] + right[j:]
\`\`\`

---

## Recursion & Memoization

\`\`\`python
# Naive fibonacci — exponential O(2^n)
def fib_naive(n):
    if n <= 1: return n
    return fib_naive(n-1) + fib_naive(n-2)

# Memoized — O(n)
from functools import lru_cache

@lru_cache(maxsize=None)
def fib(n):
    if n <= 1: return n
    return fib(n-1) + fib(n-2)

fib(100)  # 354224848179261915075 — instant!
\`\`\`

---

## Two-Pointer Technique — O(n)

Solve many sorted-array problems in one pass:

\`\`\`python
def two_sum_sorted(arr, target):
    """Find two indices that sum to target (arr is sorted)"""
    left, right = 0, len(arr) - 1
    while left < right:
        current_sum = arr[left] + arr[right]
        if current_sum == target:
            return left, right
        elif current_sum < target:
            left += 1
        else:
            right -= 1
    return None

two_sum_sorted([1, 3, 5, 7, 9], 10)  # (1, 3) → 3+7=10
\`\`\`

---

## Sliding Window — O(n)

Efficient for contiguous subarray problems:

\`\`\`python
def max_sum_subarray(arr, k):
    """Maximum sum of k consecutive elements"""
    window_sum = sum(arr[:k])
    max_sum = window_sum

    for i in range(k, len(arr)):
        window_sum += arr[i] - arr[i - k]   # slide window
        max_sum = max(max_sum, window_sum)

    return max_sum

max_sum_subarray([2, 1, 5, 1, 3, 2], 3)  # 9  (5+1+3)
\`\`\``,
        },
      });

      await prisma.exercise.createMany({
        data: [
          {
            lessonId: pyDL5.id,
            type: "code",
            prompt: "Implement binary_search(arr, target) that returns the index of target in sorted arr, or -1. Print binary_search([1,3,5,7,9,11,13], 9).",
            answer: "4",
            starterCode: "def binary_search(arr, target):\n    left, right = 0, len(arr) - 1\n    # your code\n\nprint(binary_search([1,3,5,7,9,11,13], 9))\n",
            language: "python",
            testCases: JSON.stringify([{ input: "", expectedOutput: "4" }]),
            order: 1,
          },
          {
            lessonId: pyDL5.id,
            type: "quiz",
            prompt: "What sorting algorithm does Python's built-in sort use?",
            options: JSON.stringify(["QuickSort", "BubbleSort", "Timsort", "HeapSort"]),
            answer: "Timsort",
            order: 2,
          },
        ],
      });
    }

    // ── JAVA DEEP DIVE ────────────────────────────────────────────────────
    if (javaLang) {
      const javaM2 = await prisma.module.create({
        data: {
          languageId: javaLang.id,
          title: "Java Deep Dive",
          description: "Arrays, ArrayList, String methods, iterators, and collections",
          order: 2,
        },
      });

      const javaDL1 = await prisma.lesson.create({
        data: {
          moduleId: javaM2.id,
          title: "Arrays & ArrayList",
          order: 1,
          type: "theory",
          content: `# Arrays & ArrayList in Java

## Arrays — Fixed Size

\`\`\`java
// Declaration and initialization
int[] nums = {3, 1, 4, 1, 5};
String[] names = new String[5]; // 5 nulls
int[] zeros = new int[10];      // 10 zeros

// Access
System.out.println(nums[0]);    // 3
System.out.println(nums.length); // 5

// Iterate
for (int n : nums) {
    System.out.println(n);
}

// 2D arrays
int[][] grid = {{1,2,3},{4,5,6},{7,8,9}};
System.out.println(grid[1][2]); // 6
\`\`\`

### Arrays Utility Class

\`\`\`java
import java.util.Arrays;

int[] a = {5, 3, 8, 1};
Arrays.sort(a);                          // [1,3,5,8]
System.out.println(Arrays.toString(a)); // [1, 3, 5, 8]
int idx = Arrays.binarySearch(a, 5);   // 2
int[] copy = Arrays.copyOf(a, a.length);
Arrays.fill(copy, 0);                   // [0,0,0,0]
boolean eq = Arrays.equals(a, copy);    // false
\`\`\`

---

## ArrayList — Dynamic Size

\`\`\`java
import java.util.ArrayList;
import java.util.Collections;

ArrayList<String> fruits = new ArrayList<>();
fruits.add("apple");
fruits.add("banana");
fruits.add(1, "cherry"); // insert at index 1

System.out.println(fruits.get(0));      // "apple"
System.out.println(fruits.size());      // 3

fruits.remove("banana");                // by value
fruits.remove(0);                       // by index

// Search
fruits.contains("apple");              // true
fruits.indexOf("apple");               // index or -1

// Sort
Collections.sort(fruits);
Collections.reverse(fruits);

// Iterate
for (String fruit : fruits) {
    System.out.println(fruit);
}

// Iterator
Iterator<String> it = fruits.iterator();
while (it.hasNext()) {
    System.out.println(it.next());
}
\`\`\`

---

## HashMap — Key-Value Store

\`\`\`java
import java.util.HashMap;
import java.util.Map;

HashMap<String, Integer> scores = new HashMap<>();
scores.put("Alice", 92);
scores.put("Bob", 87);

System.out.println(scores.get("Alice"));       // 92
System.out.println(scores.getOrDefault("Dave", 0)); // 0

scores.containsKey("Bob");   // true
scores.size();               // 2

// Iterate entries
for (Map.Entry<String, Integer> entry : scores.entrySet()) {
    System.out.println(entry.getKey() + ": " + entry.getValue());
}
\`\`\`

---

## Collections Framework Overview

| Interface | Impl | Duplicates | Ordered | Sorted |
|-----------|------|-----------|---------|--------|
| List | ArrayList | Yes | Yes | No |
| List | LinkedList | Yes | Yes | No |
| Set | HashSet | No | No | No |
| Set | TreeSet | No | No | Yes |
| Map | HashMap | Keys: No | No | No |
| Map | TreeMap | Keys: No | No | Yes (keys)|
| Queue | PriorityQueue | Yes | Yes | Yes |`,
        },
      });

      await prisma.exercise.createMany({
        data: [
          {
            lessonId: javaDL1.id,
            type: "code",
            prompt: "Create an ArrayList<Integer> with values [5, 2, 8, 1, 9]. Sort it with Collections.sort() and print the first element.",
            answer: "1",
            starterCode: "import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        ArrayList<Integer> nums = new ArrayList<>();\n        // Add 5,2,8,1,9, sort, print first\n    }\n}",
            language: "java",
            testCases: JSON.stringify([{ input: "", expectedOutput: "1" }]),
            order: 1,
          },
        ],
      });

      await prisma.lesson.create({
        data: {
          moduleId: javaM2.id,
          title: "String Methods",
          order: 2,
          type: "theory",
          content: `# String Methods in Java

Strings are immutable in Java. Every method returns a NEW string.

## Essential Methods

\`\`\`java
String s = "  Hello, World!  ";

// Length and access
s.length()              // 18
s.charAt(7)             // 'W'
s.indexOf("World")      // 9
s.lastIndexOf("l")      // 13

// Case conversion  
s.toUpperCase()         // "  HELLO, WORLD!  "
s.toLowerCase()         // "  hello, world!  "

// Trimming
s.trim()                // "Hello, World!"
s.strip()               // "Hello, World!" (Unicode-aware)
s.stripLeading()        // "Hello, World!  "
s.stripTrailing()       // "  Hello, World!"

// Substring
s.trim().substring(7)        // "World!"
s.trim().substring(0, 5)     // "Hello"

// Contains / starts / ends
s.contains("World")     // true
s.startsWith("  H")     // true
s.endsWith("!  ")       // true

// Replace
s.replace("World", "Java")   // "  Hello, Java!  "
s.replaceAll("\\\\s+", " ")    // collapse whitespace

// Split
"a,b,c,d".split(",")    // ["a","b","c","d"]
"hello world".split(" ") // ["hello","world"]

// Join
String.join(", ", "Alice", "Bob", "Carol") // "Alice, Bob, Carol"
String.join("-", List.of("a","b","c"))      // "a-b-c"

// Check
s.isEmpty()             // false (has spaces)
s.isBlank()             // false (has non-space chars)
"".isEmpty()            // true

// Comparison
"hello".equals("hello")            // true
"hello".equalsIgnoreCase("HELLO")  // true
"apple".compareTo("banana")        // negative (a < b)
\`\`\`

## StringBuilder — For Efficient Concatenation

\`\`\`java
// BAD — creates a new String object each iteration: O(n²)
String result = "";
for (int i = 0; i < 1000; i++) {
    result += i;  // don't do this!
}

// GOOD — StringBuilder is mutable: O(n)
StringBuilder sb = new StringBuilder();
for (int i = 0; i < 1000; i++) {
    sb.append(i);
}
String result = sb.toString();

// More StringBuilder methods
StringBuilder sb2 = new StringBuilder("Hello");
sb2.append(", World!");         // "Hello, World!"
sb2.insert(5, " Beautiful");   // insert
sb2.delete(5, 15);             // delete
sb2.reverse();                  // reverse
sb2.length();                   // length
\`\`\`

## String.format() and Formatted Strings

\`\`\`java
String name = "Alice";
int score = 95;

// String.format
String msg = String.format("%-10s scored %d%%", name, score);
// "Alice      scored 95%"

// Formatted (Java 15+)
String msg2 = "Name: %s, Score: %d".formatted(name, score);

// printf (for console output)
System.out.printf("%-10s | %5d%n", name, score);
\`\`\``,
        },
      });

      await prisma.lesson.create({
        data: {
          moduleId: javaM2.id,
          title: "Stream API & Functional Java",
          order: 3,
          type: "theory",
          content: `# Stream API & Functional Java

The Stream API (Java 8+) lets you process collections with a functional, pipeline-based style.

## Creating Streams

\`\`\`java
import java.util.stream.*;

// From collection
List<Integer> nums = List.of(1, 2, 3, 4, 5);
Stream<Integer> stream = nums.stream();

// From array
Arrays.stream(new int[]{1, 2, 3});

// Range
IntStream.range(0, 10);      // 0..9
IntStream.rangeClosed(1, 10); // 1..10
\`\`\`

## Transformations (Intermediate Operations)

These are **lazy** — nothing runs until a terminal operation is called.

\`\`\`java
List<String> words = List.of("hello", "world", "java", "stream");

words.stream()
    .filter(w -> w.length() > 4)        // keep words with length > 4
    .map(String::toUpperCase)           // transform to upper case
    .sorted()                           // sort
    .forEach(System.out::println);
// HELLO
// STREAM
// WORLD
\`\`\`

## Terminal Operations

\`\`\`java
List<Integer> nums = List.of(1, 2, 3, 4, 5, 6);

// Collect to list
List<Integer> evens = nums.stream()
    .filter(n -> n % 2 == 0)
    .collect(Collectors.toList());     // [2, 4, 6]

// Count
long count = nums.stream()
    .filter(n -> n > 3)
    .count();                           // 3

// Sum / Average
int sum     = nums.stream().mapToInt(Integer::intValue).sum(); // 21
double avg  = nums.stream().mapToInt(Integer::intValue).average().getAsDouble(); // 3.5

// Find
Optional<Integer> first = nums.stream()
    .filter(n -> n > 4)
    .findFirst();                       // Optional[5]

// Match
boolean anyAbove5 = nums.stream().anyMatch(n -> n > 5);  // true
boolean allPos    = nums.stream().allMatch(n -> n > 0);  // true

// Reduce
int product = nums.stream()
    .reduce(1, (a, b) -> a * b);      // 720
\`\`\`

## Grouping & Collecting

\`\`\`java
import java.util.stream.Collectors;

List<String> words = List.of("apple", "ant", "banana", "bear", "cherry");

// Group by first letter
Map<Character, List<String>> grouped = words.stream()
    .collect(Collectors.groupingBy(w -> w.charAt(0)));
// {a=[apple, ant], b=[banana, bear], c=[cherry]}

// Count by category
Map<Character, Long> counts = words.stream()
    .collect(Collectors.groupingBy(w -> w.charAt(0), Collectors.counting()));
// {a=2, b=2, c=1}

// Join to string
String joined = words.stream()
    .collect(Collectors.joining(", ", "[", "]"));
// "[apple, ant, banana, bear, cherry]"
\`\`\``,
        },
      });
    }

    // ── C# DEEP DIVE ──────────────────────────────────────────────────────
    if (csLang) {
      const csM2 = await prisma.module.create({
        data: {
          languageId: csLang.id,
          title: "C# Deep Dive",
          description: "LINQ, collections, delegates, async/await, and algorithms",
          order: 2,
        },
      });

      await prisma.lesson.create({
        data: {
          moduleId: csM2.id,
          title: "LINQ — Language Integrated Query",
          order: 1,
          type: "theory",
          content: `# LINQ — Language Integrated Query

LINQ lets you query collections (and databases) with a clean, SQL-like syntax.

## Two Syntaxes

\`\`\`csharp
var numbers = new List<int> { 1, 2, 3, 4, 5, 6 };

// Query syntax (SQL-like)
var evens = from n in numbers
            where n % 2 == 0
            select n;

// Method syntax (Lambda — more common)
var evens2 = numbers.Where(n => n % 2 == 0);
\`\`\`

## Core LINQ Methods

\`\`\`csharp
var nums = new[] { 3, 1, 4, 1, 5, 9, 2, 6 };

// Filtering
nums.Where(n => n > 4)                    // [5, 9, 6]

// Transforming
nums.Select(n => n * 2)                   // [6,2,8,2,10,18,4,12]

// Sorting
nums.OrderBy(n => n)                      // ascending
nums.OrderByDescending(n => n)            // descending

// Aggregate
nums.Count()                             // 8
nums.Sum()                               // 31
nums.Average()                           // 3.875
nums.Min()                               // 1
nums.Max()                               // 9

// Checking
nums.Any(n => n > 8)                     // true
nums.All(n => n > 0)                     // true

// Finding
nums.First(n => n > 4)                   // 5
nums.FirstOrDefault(n => n > 100)        // 0 (default int)
nums.Single(n => n == 9)                 // 9 (throws if != 1 match)

// Transforming collections
nums.ToList()
nums.ToArray()
nums.ToDictionary(n => n, n => n * n)    // {3:9, 1:1, ...}
\`\`\`

## Chaining

\`\`\`csharp
var students = new List<Student>
{
    new("Alice", 92, "A"),
    new("Bob",   45, "F"),
    new("Carol", 78, "B"),
    new("Dave",  88, "B"),
};

var topBStudents = students
    .Where(s => s.Grade == "B")
    .OrderByDescending(s => s.Score)
    .Select(s => s.Name)
    .ToList();
// ["Dave", "Carol"]
\`\`\`

## GroupBy

\`\`\`csharp
var byGrade = students
    .GroupBy(s => s.Grade)
    .ToDictionary(
        g => g.Key,
        g => g.Select(s => s.Name).ToList()
    );
// { "A": ["Alice"], "F": ["Bob"], "B": ["Carol", "Dave"] }
\`\`\`

## SelectMany — Flatten

\`\`\`csharp
var nested = new[] { new[]{1,2,3}, new[]{4,5}, new[]{6} };

var flat = nested.SelectMany(arr => arr).ToArray();
// [1, 2, 3, 4, 5, 6]
\`\`\``,
        },
      });

      await prisma.lesson.create({
        data: {
          moduleId: csM2.id,
          title: "Async/Await & Tasks",
          order: 2,
          type: "theory",
          content: `# Async/Await & Tasks in C#

## The Problem with Synchronous I/O

\`\`\`csharp
// This BLOCKS the thread for 2 seconds
Thread.Sleep(2000);  // nothing else can run

// This doesn't block — other code runs during the wait
await Task.Delay(2000);
\`\`\`

## async/await Basics

\`\`\`csharp
// Mark method with async
// Return Task<T> for methods that return a value
// Return Task for methods that don't
public async Task<string> FetchUserAsync(int id)
{
    // await suspends this method, freeing the thread
    var response = await httpClient.GetAsync($"/api/users/{id}");
    return await response.Content.ReadAsStringAsync();
}

// Call it
string user = await FetchUserAsync(42);
\`\`\`

## Running Tasks in Parallel

\`\`\`csharp
// Sequential — takes 3 seconds total
var a = await FetchDataAsync("a");  // 1s
var b = await FetchDataAsync("b");  // 1s
var c = await FetchDataAsync("c");  // 1s

// Parallel — takes 1 second total
var taskA = FetchDataAsync("a");
var taskB = FetchDataAsync("b");
var taskC = FetchDataAsync("c");
var (a, b, c) = await (taskA, taskB, taskC);

// Or with array
var results = await Task.WhenAll(taskA, taskB, taskC);
\`\`\`

## Error Handling

\`\`\`csharp
try
{
    var data = await FetchDataAsync("http://example.com");
    Process(data);
}
catch (HttpRequestException ex)
{
    Console.WriteLine($"Network error: {ex.Message}");
}
catch (TaskCanceledException)
{
    Console.WriteLine("Request timed out");
}
finally
{
    // Always runs
    Console.WriteLine("Done");
}
\`\`\`

## CancellationToken — Cancel Long Operations

\`\`\`csharp
var cts = new CancellationTokenSource(TimeSpan.FromSeconds(5));

try
{
    var result = await FetchDataAsync("url", cts.Token);
}
catch (OperationCanceledException)
{
    Console.WriteLine("Cancelled or timed out");
}
\`\`\``,
        },
      });
    }

    // ── C++ DEEP DIVE ──────────────────────────────────────────────────────
    if (cppLang) {
      const cppM2 = await prisma.module.create({
        data: {
          languageId: cppLang.id,
          title: "C++ Deep Dive",
          description: "STL containers, iterators, algorithms, and smart pointers",
          order: 2,
        },
      });

      await prisma.lesson.create({
        data: {
          moduleId: cppM2.id,
          title: "STL Containers & Algorithms",
          order: 1,
          type: "theory",
          content: `# STL Containers & Algorithms

The **Standard Template Library** (STL) provides ready-made data structures and algorithms.

## Sequence Containers

### vector — Dynamic Array

\`\`\`cpp
#include <vector>
#include <algorithm>

vector<int> v = {3, 1, 4, 1, 5};

v.push_back(9);          // add to end
v.pop_back();            // remove from end
v.insert(v.begin(), 0); // insert at front
v.erase(v.begin());     // erase first element

cout << v.size();        // length
cout << v[0];            // element access
cout << v.front();       // first
cout << v.back();        // last

// Iterate
for (auto& n : v) cout << n << " ";

// Sort
sort(v.begin(), v.end());                  // ascending
sort(v.begin(), v.end(), greater<int>());  // descending

// Binary search (must be sorted)
bool found = binary_search(v.begin(), v.end(), 5);
\`\`\`

### array — Fixed-Size Array

\`\`\`cpp
#include <array>

array<int, 5> a = {1, 2, 3, 4, 5};
a.size();    // 5
a[2];        // 3
a.at(10);    // throws out_of_range
a.fill(0);   // set all to 0
\`\`\`

## Associative Containers

\`\`\`cpp
#include <map>
#include <set>
#include <unordered_map>

// map — sorted by key, O(log n)
map<string, int> scores;
scores["Alice"] = 92;
scores["Bob"]   = 87;
scores.count("Alice");     // 1 if exists
for (auto& [name, score] : scores) { ... }

// unordered_map — hash map, O(1) average
unordered_map<string, int> fast_scores;
fast_scores["Alice"] = 92;
fast_scores.find("Alice") != fast_scores.end();  // exists check

// set — unique sorted values
set<int> s = {5, 3, 8, 1, 5};  // {1, 3, 5, 8}
s.insert(7);
s.count(5);    // 1 if exists
\`\`\`

## STL Algorithms

\`\`\`cpp
#include <algorithm>
#include <numeric>

vector<int> v = {5, 2, 8, 1, 9, 3};

// Find
auto it = find(v.begin(), v.end(), 8);  // iterator
if (it != v.end()) cout << "Found at " << (it - v.begin());

// Count
count(v.begin(), v.end(), 5);            // 1

// Transform (like map)
vector<int> doubled(v.size());
transform(v.begin(), v.end(), doubled.begin(), [](int n){ return n*2; });

// Accumulate (like reduce)
int sum = accumulate(v.begin(), v.end(), 0);    // 28
int product = accumulate(v.begin(), v.end(), 1, multiplies<int>());

// min/max
*min_element(v.begin(), v.end());    // 1
*max_element(v.begin(), v.end());    // 9

// Reverse
reverse(v.begin(), v.end());

// Remove duplicates (must be sorted)
sort(v.begin(), v.end());
v.erase(unique(v.begin(), v.end()), v.end());
\`\`\`

## Iterators

\`\`\`cpp
vector<int> v = {1, 2, 3, 4, 5};

// Iterator types
auto it = v.begin();      // points to first
auto end = v.end();       // points past last
auto rit = v.rbegin();    // reverse iterator

// Advance
++it;                     // move forward
advance(it, 2);           // move N steps
int n = *it;              // dereference (get value)

// Range (C++20)
for (int n : v | views::filter([](int n){ return n % 2 == 0; })) {
    cout << n;  // 2 4
}
\`\`\``,
        },
      });

      await prisma.lesson.create({
        data: {
          moduleId: cppM2.id,
          title: "Smart Pointers & Memory",
          order: 2,
          type: "theory",
          content: `# Smart Pointers & Memory Management

Manual memory management is error-prone. Smart pointers manage memory automatically.

## Raw Pointers — What Can Go Wrong

\`\`\`cpp
// Memory leak — forgot delete
void bad() {
    int* p = new int(42);
    if (someCondition) return;  // p never deleted!
    delete p;
}

// Dangling pointer — use after delete
int* p = new int(5);
delete p;
*p = 10;  // undefined behavior!

// Double free
delete p;
delete p;  // crash!
\`\`\`

## unique_ptr — Single Ownership

\`\`\`cpp
#include <memory>

// Auto-deleted when goes out of scope
unique_ptr<int> p = make_unique<int>(42);
cout << *p;        // 42
p.reset();         // manually delete and set to nullptr
// p is automatically deleted when function returns

// With classes
unique_ptr<Dog> dog = make_unique<Dog>("Rex");
dog->bark();
// Automatically deleted here — no memory leak!

// Transfer ownership (can't copy, only move)
unique_ptr<Dog> dog2 = move(dog);  // dog is now nullptr
\`\`\`

## shared_ptr — Shared Ownership

\`\`\`cpp
// Reference counted — deleted when last owner is gone
shared_ptr<int> p1 = make_shared<int>(42);
shared_ptr<int> p2 = p1;       // both point to same object
p1.use_count();                // 2

p1.reset();                    // p1 no longer points to it
p2.use_count();                // 1
// Object deleted when p2 goes out of scope
\`\`\`

## weak_ptr — Non-Owning Reference

\`\`\`cpp
// Avoids circular reference memory leaks
shared_ptr<int> strong = make_shared<int>(42);
weak_ptr<int> weak = strong;       // doesn't increase count

weak.use_count();     // doesn't count weak refs
weak.expired();       // true if object is deleted

if (auto locked = weak.lock()) {   // safely get a shared_ptr
    cout << *locked;
} else {
    cout << "Object is gone";
}
\`\`\`

## RAII — Resource Acquisition Is Initialization

The core C++ idiom: tie resource lifetime to object lifetime.

\`\`\`cpp
class FileGuard {
    FILE* file;
public:
    FileGuard(const char* path) {
        file = fopen(path, "r");
    }
    ~FileGuard() {
        if (file) fclose(file);  // always closed, even if exception!
    }
    FILE* get() { return file; }
};

void process() {
    FileGuard f("data.txt");     // opens file
    read_data(f.get());
}  // destructor called here, file always closed
\`\`\`

## Rule of Thumb

- Use \`unique_ptr\` by default (single owner)
- Use \`shared_ptr\` for shared ownership
- Use \`weak_ptr\` to break reference cycles
- Use \`make_unique\` / \`make_shared\` (not \`new\`!)
- **Never use raw \`new\`/\`delete\`** in modern C++`,
        },
      });
    }

    console.log("✅ Deep-dive modules seeded!");
  } else {
    console.log("Deep-dive modules already exist. Skipping.");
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
