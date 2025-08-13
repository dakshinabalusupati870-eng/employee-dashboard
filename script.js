let completedTasks = 0;
const totalTasks = document.querySelectorAll('.done-btn').length;

document.querySelectorAll('.done-btn').forEach(button => {
    button.addEventListener('click', () => {
        button.disabled = true;
        button.textContent = "Completed";
        completedTasks++;
        updateProgress();
    });
});

function updateProgress() {
    let percentage = Math.round((completedTasks / totalTasks) * 100);
    document.getElementById('progress').style.width = percentage + "%";
    document.getElementById('progress-text').textContent = percentage + "% Completed";
}

// Theme Toggle
document.getElementById('theme-toggle').addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    let btn = document.getElementById('theme-toggle');
    btn.textContent = document.body.classList.contains('dark-mode') ? "☀ Light Mode" : "🌙 Dark Mode";
});
