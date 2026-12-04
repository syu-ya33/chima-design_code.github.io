document.addEventListener('DOMContentLoaded', () => {
    const toggleBtn = document.getElementById('accordionToggle');
    const content = document.getElementById('accordionContent');

    toggleBtn.addEventListener('click', () => {
        toggleBtn.classList.toggle('is-open');
        content.classList.toggle('is-open');

        if (content.classList.contains('is-open')) {
            content.style.maxHeight = content.scrollHeight + "px";
        } else {
            content.style.maxHeight = "0px";
        }
    });
});