console.log('Hello World!');

const myName = prompt("Please enter your name:"); 
let hasDownloadedResume = false;

function showGreeting(name) {
    const hour = new Date().getHours();
    let timeGreeting = "Hello";
    if (hour < 12) timeGreeting = "Good Morning";
    else if (hour < 18) timeGreeting = "Good Afternoon";
    else timeGreeting = "Good Evening";
    const displayName = name ? name : "Guest";
    return timeGreeting + ", my name is " + displayName + "! Welcome to my portfolio!";
}

function daysUntilDeadline(deadlineStr) {
    const today = new Date();
    const deadline = new Date(deadlineStr);
    const diffInMs = deadline.getTime() - today.getTime();
    const diffInDays = Math.ceil(diffInMs / (1000 * 60 * 60 * 24));
    return diffInDays;
}

window.onload = () => {
    const greetingElement = document.getElementById('greeting-section');
    if (greetingElement) {
        greetingElement.innerText = showGreeting(myName);
    }
    const projectDate = "2026-06-06";
    const remaining = daysUntilDeadline(projectDate);
    const deadlineDisplay = document.getElementById('deadline-display');
    if (deadlineDisplay) {
        deadlineDisplay.innerText = "Days remaining: " + remaining;
    }
};

const downloadBtn = document.getElementById('download-resume-btn');
if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
        if (!hasDownloadedResume) {
            setTimeout(() => {
                alert("Your resume is downloaded successfully!");
                hasDownloadedResume = true; 
            }, 2000);
        }
    });
}
