// Navigation functionality
document.addEventListener("DOMContentLoaded", function () {
  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.querySelector(".nav-menu");

  // Mobile menu toggle
  hamburger.addEventListener("click", function () {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
  });

  // Close mobile menu when clicking on a link
  document.querySelectorAll(".nav-menu a").forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active");
      navMenu.classList.remove("active");
    });
  });

  // Smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });

  // Navbar background on scroll
  window.addEventListener("scroll", function () {
    const navbar = document.querySelector(".navbar");
    if (window.scrollY > 50) {
      navbar.style.background = "rgba(255, 255, 255, 0.98)";
      navbar.style.boxShadow = "0 2px 20px rgba(0, 0, 0, 0.1)";
    } else {
      navbar.style.background = "rgba(255, 255, 255, 0.95)";
      navbar.style.boxShadow = "none";
    }
  });
});

// Demo chat functionality
class JarvisDemo {
  constructor() {
    this.chatMessages = document.getElementById("chatMessages");
    this.messageInput = document.getElementById("messageInput");
    this.sendBtn = document.getElementById("sendBtn");
    this.voiceBtn = document.getElementById("voiceBtn");
    this.isListening = false;

    this.init();
  }

  init() {
    this.sendBtn.addEventListener("click", () => this.sendMessage());
    this.messageInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        this.sendMessage();
      }
    });

    this.voiceBtn.addEventListener("click", () => this.toggleVoiceInput());

    // Add some demo responses
    this.demoResponses = {
      hello: "Hello! I'm Jarvis AI. How can I assist you today?",
      weather:
        "I can help you get real-time weather information. Just ask me about the weather in any city!",
      open: 'I can help you open applications and websites. Try saying "Open Chrome" or "Open Google".',
      image:
        'I can generate images using DALL-E. Try asking me to "Generate an image of a sunset".',
      volume:
        'I can control your system volume. Try saying "Set volume to 50%" or "Mute audio".',
      search:
        "I can search the web for you. Just ask me to search for anything!",
      help: "I can help you with:\n• Voice commands\n• Web searches\n• System control\n• Image generation\n• Opening applications\nJust ask me anything!",
    };
  }

  sendMessage() {
    const message = this.messageInput.value.trim();
    if (!message) return;

    // Add user message
    this.addMessage(message, "user");
    this.messageInput.value = "";

    // Simulate AI response
    setTimeout(() => {
      this.generateResponse(message);
    }, 1000);
  }

  addMessage(text, sender) {
    const messageDiv = document.createElement("div");
    messageDiv.className = `message ${sender}-message`;

    const avatar = document.createElement("div");
    avatar.className = "message-avatar";
    avatar.innerHTML =
      sender === "ai"
        ? '<i class="fas fa-robot"></i>'
        : '<i class="fas fa-user"></i>';

    const content = document.createElement("div");
    content.className = "message-content";
    content.innerHTML = `<p>${text}</p>`;

    messageDiv.appendChild(avatar);
    messageDiv.appendChild(content);

    this.chatMessages.appendChild(messageDiv);
    this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
  }

  generateResponse(userMessage) {
    const message = userMessage.toLowerCase();
    let response = "";

    // Check for keywords and generate appropriate responses
    if (message.includes("hello") || message.includes("hi")) {
      response = this.demoResponses.hello;
    } else if (message.includes("weather")) {
      response = this.demoResponses.weather;
    } else if (message.includes("open")) {
      response = this.demoResponses.open;
    } else if (message.includes("image") || message.includes("generate")) {
      response = this.demoResponses.image;
    } else if (message.includes("volume") || message.includes("mute")) {
      response = this.demoResponses.volume;
    } else if (message.includes("search")) {
      response = this.demoResponses.search;
    } else if (message.includes("help")) {
      response = this.demoResponses.help;
    } else {
      response =
        'I understand you said: "' +
        userMessage +
        '". In the real Jarvis AI, I would process this command and take appropriate action. This is just a demo interface!';
    }

    this.addMessage(response, "ai");
  }

  toggleVoiceInput() {
    if (!this.isListening) {
      this.startVoiceInput();
    } else {
      this.stopVoiceInput();
    }
  }

  startVoiceInput() {
    this.isListening = true;
    this.voiceBtn.innerHTML = '<i class="fas fa-stop"></i>';
    this.voiceBtn.style.background = "#ef4444";

    // Simulate voice input
    setTimeout(() => {
      const demoVoiceCommands = [
        "What's the weather today?",
        "Open Chrome browser",
        "Generate an image of a sunset",
        "Set volume to 50%",
      ];
      const randomCommand =
        demoVoiceCommands[Math.floor(Math.random() * demoVoiceCommands.length)];
      this.messageInput.value = randomCommand;
      this.sendMessage();
      this.stopVoiceInput();
    }, 2000);
  }

  stopVoiceInput() {
    this.isListening = false;
    this.voiceBtn.innerHTML = '<i class="fas fa-microphone"></i>';
    this.voiceBtn.style.background = "#475569";
  }
}

// Initialize demo when page loads
document.addEventListener("DOMContentLoaded", function () {
  new JarvisDemo();
});

// Scroll to section function
function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (section) {
    section.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
}

// Intersection Observer for animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe elements for animation
document.addEventListener("DOMContentLoaded", function () {
  const animatedElements = document.querySelectorAll(
    ".feature-card, .section-header, .about-text, .code-window"
  );

  animatedElements.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(el);
  });
});
// Typing effect for hero title
function typeWriter(element, text, speed = 50) {
  let i = 0;
  element.innerHTML = "";

  function type() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
      setTimeout(type, speed);
    } else {
      // After typing is complete, add the gradient styling back
      const textContent = element.textContent;
      if (textContent.includes("Jarvis AI")) {
        const beforeJarvis = textContent.split("Jarvis AI")[0];
        const afterJarvis = textContent.split("Jarvis AI")[1] || "";
        element.innerHTML =
          beforeJarvis +
          '<span class="gradient-text">Jarvis AI</span>' +
          afterJarvis;
      }
    }
  }

  type();
}

// Initialize typing effect when page loads
document.addEventListener("DOMContentLoaded", function () {
  const heroTitle = document.querySelector(".hero-title");
  if (heroTitle) {
    // Get the text content without HTML tags
    const originalText = heroTitle.textContent;
    setTimeout(() => {
      typeWriter(heroTitle, originalText, 100);
    }, 1000);
  }
});

// Add some interactive features
document.addEventListener("DOMContentLoaded", function () {
  // Feature card hover effects
  const featureCards = document.querySelectorAll(".feature-card");
  featureCards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-10px) scale(1.02)";
    });

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0) scale(1)";
    });
  });

  // Command item click effects
  const commandItems = document.querySelectorAll(".command-item");
  commandItems.forEach((item) => {
    item.addEventListener("click", function () {
      const command = this.querySelector(".command").textContent;
      document.getElementById("messageInput").value = command;
      document.getElementById("sendBtn").click();
    });

    item.style.cursor = "pointer";
    item.addEventListener("mouseenter", function () {
      this.style.transform = "translateX(5px)";
      this.style.boxShadow = "0 5px 15px rgba(37, 99, 235, 0.2)";
    });

    item.addEventListener("mouseleave", function () {
      this.style.transform = "translateX(0)";
      this.style.boxShadow = "none";
    });
  });
});

// Add loading animation
window.addEventListener("load", function () {
  document.body.style.opacity = "0";
  document.body.style.transition = "opacity 0.5s ease";

  setTimeout(() => {
    document.body.style.opacity = "1";
  }, 100);
});
