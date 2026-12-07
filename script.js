document.addEventListener("DOMContentLoaded", function () {
    const texts = [
        "Computer Science Student",
        "Future Software Developer",
        "Web Development Learner",
    ];
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingDelay = 100;

    function type() {
        const currentText = texts[textIndex];
        const typingElement = document.querySelector(".typing-text");

        if (isDeleting) {
            typingElement.textContent = currentText.substring(0, charIndex
                - 1);
                charIndex--;
                typingDelay = 50;
            } else {
                typingElement.textContent = currentText.substring(0, charIndex
                    + 1);
                    charIndex++;
                    typingDelay = 100;
            }

            if ( !isDeleting && charIndex === currentText.length) {
                isDeleting = true;
                typingDelay = 1500;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
                typingDelay = 500;
            }

            setTimeout(type, typingDelay);
        }

        setTimeout(type, 1000);
});
