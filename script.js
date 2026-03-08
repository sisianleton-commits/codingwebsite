
// Mobile menu toggle
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const navMenu = document.getElementById('navMenu');
        
        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            mobileMenuBtn.innerHTML = navMenu.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });
        // Close mobile menu when clicking on a link
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
            });
        });

        // Theme toggle
const themeToggle = document.getElementById('themeToggle');

themeToggle.addEventListener('click', () => {
document.body.classList.toggle('dark-theme');

if (document.body.classList.contains('dark-theme')) {
themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
themeToggle.setAttribute('title', 'Switch to light theme');
} else {
themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
themeToggle.setAttribute('title', 'Switch to dark theme');
}
});

// Code execution functionality
const runCodeBtn = document.getElementById('runCodeBtn');
const resetCodeBtn = document.getElementById('resetCodeBtn');
const editableCode = document.getElementById('editableCode');
const codeOutput = document.getElementById('codeOutput');

// Initial code content
const initialCode = editableCode.innerHTML;

// Function to execute code
function executeCode() {
const codeText = editableCode.innerText;

// Extract console.log statements
const logStatements = codeText.match(/console\.log\([^)]+\)/g) || [];

// Simulate execution by capturing console.log outputs
let output = "<strong>Output:</strong><br>";

// This is a simplified simulation
// in a real app, you'd use a proper JavaScript interpreter
if (codeText.includes('isPrime(7)')) {
output += "Is 7 prime? true<br>";
}
if (codeText.includes('isPrime(10)')) {
output += "Is 10 prime? false<br>";
}
if (codeText.includes('isPrime(23)')) {
output += "Is 23 prime? true<br>";
}

// If user changed the code, show a generic message
if (output === "<strong>Output:</strong><br>") {
output += "Code executed successfully! (Simulated output)<br>";
output += "In a real environment, you would see the actual output of your code.";
}

codeOutput.innerHTML = output;

// Add visual feedback
runCodeBtn.innerHTML = '<i class="fas fa-check"></i> Code Executed';
runCodeBtn.style.backgroundColor = 'var(--success)';

setTimeout(() => {
runCodeBtn.innerHTML = '<i class="fas fa-play"></i> Run Code';
runCodeBtn.style.backgroundColor = '';
}, 2000);
}

// Function to reset code
function resetCode() {
editableCode.innerHTML = initialCode;
codeOutput.innerHTML = '<strong>Output:</strong><br>Is 7 prime? true<br>Is 10 prime? false<br>Is 23 prime? true';

// Add visual feedback
resetCodeBtn.innerHTML = '<i class="fas fa-check"></i> Code Reset';

setTimeout(() => {
resetCodeBtn.innerHTML = '<i class="fas fa-redo"></i> Reset Code';
}, 2000);
}

// Event listeners for code execution
runCodeBtn.addEventListener('click', executeCode);
resetCodeBtn.addEventListener('click', resetCode);

// Make code editor more interactive
editableCode.addEventListener('keydown', function(e) {
// Prevent tab key from moving focus
if (e.key === 'Tab') {
e.preventDefault();

// Insert spaces for tab
const selection = window.getSelection();
const range = selection.getRangeAt(0);

const tabNode = document.createTextNode(' ');
range.insertNode(tabNode);

// Move cursor after the tab
range.setStartAfter(tabNode);
range.setEndAfter(tabNode);
selection.removeAllRanges();
selection.addRange(range);
}
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
anchor.addEventListener('click', function(e) {
e.preventDefault();

const targetId = this.getAttribute('href');
if (targetId === '#') return;

const targetElement = document.querySelector(targetId);
if (targetElement) {
window.scrollTo({
top: targetElement.offsetTop,
behavior: 'smooth'
});
}
});
});

