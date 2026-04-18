const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const navAnchors = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("main section");
const revealItems = document.querySelectorAll(".card, .timeline-item, .profile-card, .stat-card, .contact-form");
const typingText = document.getElementById("typing-text");
const skillFills = document.querySelectorAll(".skill-fill");
const progressBar = document.getElementById("scroll-progress");
const statNumbers = document.querySelectorAll(".stat-card h3");


const typingWords = [
  "Front-End Developer",
  "Creative Designer",
  "Problem Solver",
  "Web Enthusiast"
];

let typingWordIndex = 0;
let typingCharIndex = 0;
let isDeleting = false;

const runTypingEffect = () => {
  const currentWord = typingWords[typingWordIndex];

  if (!isDeleting) {
    typingText.textContent = currentWord.slice(0, typingCharIndex + 1);
    typingCharIndex += 1;

    if (typingCharIndex === currentWord.length) {
      isDeleting = true;
      setTimeout(runTypingEffect, 1200);
      return;
    }
  } else {
    typingText.textContent = currentWord.slice(0, typingCharIndex - 1);
    typingCharIndex -= 1;

    if (typingCharIndex === 0) {
      isDeleting = false;
      typingWordIndex = (typingWordIndex + 1) % typingWords.length;
    }
  }

  const speed = isDeleting ? 60 : 110;
  setTimeout(runTypingEffect, speed);
};

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navAnchors.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

window.addEventListener("scroll", () => {
  // 1. Highlight the current section in the menu
  let currentSectionId = "";
  sections.forEach((section) => {
    // 150 is the "sweet spot" for when the next link should light up
    const sectionTop = section.offsetTop - 150; 
    const sectionHeight = section.offsetHeight;

    if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
      currentSectionId = section.getAttribute("id");
    }
  });

  navAnchors.forEach((anchor) => {
    anchor.classList.remove("active");
    if (anchor.getAttribute("href") === `#${currentSectionId}`) {
      anchor.classList.add("active");
    }
  });

  // 2. Progress Bar Logic (Highly Accurate)
  const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
  const totalHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  
  // Prevent division by zero if the page is too short
  const scrolled = totalHeight > 0 ? (winScroll / totalHeight) * 100 : 0;

  if (progressBar) {
    progressBar.style.width = scrolled + "%";
  }
});

revealItems.forEach((item) => item.classList.add("reveal"));

let statsAnimated = false;
let skillsAnimated = false;

const animateCount = (element) => {
  const targetText = element.textContent;
  const targetNumber = parseInt(targetText, 10);
  let current = 0;
  const increment = Math.max(1, Math.ceil(targetNumber / 40));

  const counter = setInterval(() => {
    current += increment;

    if (current >= targetNumber) {
      element.textContent = targetText;
      clearInterval(counter);
    } else {
      element.textContent = `${current}+`;
    }
  }, 35);
};

const revealOnScroll = () => {
  // 1. Reveal hidden cards and timeline items
  revealItems.forEach((item) => {
    const elementTop = item.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    // Trigger when item is 100px from the bottom of the screen
    if (elementTop < windowHeight - 100) {
      item.classList.add("visible");
    }
  });

// 2. Animate Skill Bars (Wait until Skills section is in view)
  const skillsSection = document.getElementById("skills");
  if (skillsSection) {
    const skillsTop = skillsSection.getBoundingClientRect().top;
    if (!skillsAnimated && skillsTop < window.innerHeight - 150) {
      
      skillFills.forEach((fill) => {
        // 1. Animate the bar width
        const targetWidth = fill.dataset.width; // e.g., "92%"
        fill.style.width = targetWidth;

        // 2. Find and animate the percentage text
        const percentageText = fill.closest('.card').querySelector('.skill-percentage');
        if (percentageText) {
          let current = 0;
          const target = parseInt(targetWidth);
          const counter = setInterval(() => {
            if (current >= target) {
              percentageText.textContent = target + "%";
              clearInterval(counter);
            } else {
              current++;
              percentageText.textContent = current + "%";
            }
          }, 15); // Adjust for faster/slower counting
        }
      });
      
      skillsAnimated = true;
    }
  }

  // 3. Animate Stat Numbers
  const heroStats = document.querySelector(".hero-stats");
  if (heroStats) {
    const statsTop = heroStats.getBoundingClientRect().top;
    if (!statsAnimated && statsTop < window.innerHeight - 80) {
      statNumbers.forEach(animateCount);
      statsAnimated = true;
    }
  }
};

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", () => {
  revealOnScroll();
  runTypingEffect();
});
const contactForm = document.getElementById("contact-form");
const successMessage = document.getElementById("success-message");

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();

  const nameError = document.getElementById("name-error");
  const emailError = document.getElementById("email-error");
  const subjectError = document.getElementById("subject-error");
  const messageError = document.getElementById("message-error");

  // Clear previous errors
  [nameError, emailError, subjectError, messageError].forEach(el => el.textContent = "");
  successMessage.textContent = "";

  // Validation
  let isValid = true;
  if (name === "") { nameError.textContent = "Please enter your name."; isValid = false; }
  if (!/^[^ ]+@[^ ]+\.[a-z]{2,}$/i.test(email)) { emailError.textContent = "Enter a valid email."; isValid = false; }
  if (subject === "") { subjectError.textContent = "Enter a subject."; isValid = false; }
  if (message === "") { messageError.textContent = "Enter a message."; isValid = false; }

  if (!isValid) return;

  successMessage.textContent = "Sending...";
  successMessage.style.color = "#124559";

  const formData = new FormData(contactForm);

  try {
    const response = await fetch(contactForm.action, {
      method: 'POST',
      body: formData,
      headers: { 'Accept': 'application/json' }
    });

    if (response.ok) {
      successMessage.textContent = "Thank you! Your message has been sent successfully.";
      successMessage.style.color = "#127445";
      contactForm.reset();
    } else {
      successMessage.textContent = "Oops! Problem sending message.";
      successMessage.style.color = "#b42318";
    }
  } catch (error) {
    successMessage.textContent = "Connection error.";
    successMessage.style.color = "#b42318";
  }
});

