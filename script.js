const lessons = [
    {
        title: "Introduction to JavaScript",
        part: "PART 1 — INTRODUCTION, SYNTAX, AND COMMENTS",
        description: "JavaScript is a programming language used to make websites interactive and dynamic. It works together with HTML and CSS to create functional websites.",
        code: `let name = "John";

function greet() {
    console.log("Hello, " + name);
}

greet();`,
        output: "Hello, John"
    },
    {
        title: "JavaScript Variables",
        part: "PART 2 — JAVASCRIPT VARIABLES",
        description: "Variables are containers used to store data. JavaScript uses let, const, and var to declare variables.",
        code: `let carName = "Volvo";
carName = "Toyota";

const age = 20;

console.log(carName);
console.log(age);`,
        output: "Toyota\n20"
    },
    {
        title: "JavaScript Operators",
        part: "PART 3 — JAVASCRIPT OPERATORS",
        description: "Operators are symbols used to perform calculations, assign values, compare information, and make decisions.",
        code: `let x = 10;
let y = 5;

console.log(x + y);
console.log(x - y);
console.log(x * y);
console.log(x / y);`,
        output: "15\n5\n50\n2"
    },
    {
        title: "JavaScript Data Types",
        part: "PART 4 — JAVASCRIPT DATA TYPES",
        description: "Data types determine the kind of information stored in a variable. Examples include String, Number, Boolean, Undefined, and Null.",
        code: `let name = "John";
let age = 20;
let isStudent = true;

console.log(typeof name);
console.log(typeof age);
console.log(typeof isStudent);`,
        output: "string\nnumber\nboolean"
    },
    {
        title: "JavaScript Arrays",
        part: "PART 5 — JAVASCRIPT ARRAYS",
        description: "Arrays store multiple values in one variable. Each element has an index starting from zero.",
        code: `const fruits = [
    "Apple",
    "Mango",
    "Banana"
];

console.log(fruits[0]);
console.log(fruits[1]);`,
        output: "Apple\nMango"
    },
    {
        title: "JavaScript Array Methods",
        part: "PART 6 — JAVASCRIPT ARRAY METHODS",
        description: "Array methods are built-in functions used to add, remove, access, combine, and modify array elements.",
        code: `const fruits = ["Apple", "Mango"];

fruits.push("Banana");
fruits.pop();

console.log(fruits);`,
        output: '["Apple", "Mango"]'
    }
];

let currentLesson = 0;

const navigation = document.getElementById("navigation");
const lessonArea = document.getElementById("lesson");

function createNavigation() {
    navigation.innerHTML = "";

    lessons.forEach((lesson, index) => {
        const button = document.createElement("button");

        button.className = "nav-item";
        button.textContent = `${index + 1}. ${lesson.title}`;

        button.onclick = () => showLesson(index);

        navigation.appendChild(button);
    });
}

function showLesson(index) {
    currentLesson = index;

    const lesson = lessons[index];

    lessonArea.innerHTML = `
        <p style="color:#2563eb;font-weight:600">
            ${lesson.part}
        </p>

        <h1>${lesson.title}</h1>

        <p>${lesson.description}</p>

        <h2>Code Example</h2>

        <pre><code>${lesson.code}</code></pre>

        <h2>Expected Output</h2>

        <div class="output">
            <pre>${lesson.output}</pre>
        </div>
    `;

    document.getElementById("progress").textContent =
        `Lesson ${index + 1} of ${lessons.length}`;

    document.querySelectorAll(".nav-item").forEach(
        (button, i) => {
            button.classList.toggle(
                "active",
                i === index
            );
        }
    );

    document.getElementById("prevBtn").disabled =
        index === 0;

    document.getElementById("nextBtn").disabled =
        index === lessons.length - 1;
}

function nextLesson() {
    if (currentLesson < lessons.length - 1) {
        showLesson(currentLesson + 1);
    }
}

function previousLesson() {
    if (currentLesson > 0) {
        showLesson(currentLesson - 1);
    }
}

function toggleMenu() {
    document.getElementById("sidebar")
        .classList.toggle("show");
}

createNavigation();
showLesson(0);