 // Year in footer
 document.getElementById("year").textContent = new Date().getFullYear();

 // Mobile panel open/close
 const openBtn = document.getElementById("openMobile");
 const closeBtn = document.getElementById("closeMobile");
 const mobilePanel = document.getElementById("mobilePanel");
 const overlay = document.getElementById("overlay");

 function openPanel() {
   mobilePanel.classList.add("open");
   overlay.classList.add("visible");
   mobilePanel.setAttribute("aria-hidden", "false");
 }
 function closePanel() {
   mobilePanel.classList.remove("open");
   overlay.classList.remove("visible");
   mobilePanel.setAttribute("aria-hidden", "true");
 }

 openBtn.addEventListener("click", openPanel);
 closeBtn.addEventListener("click", closePanel);
 overlay.addEventListener("click", closePanel);

 // close when clicking a mobile link
 Array.from(document.querySelectorAll(".mobile-link")).forEach((a) => {
   a.addEventListener("click", closePanel);
 });

 // Intersection Observer for reveal animations
 const reveals = document.querySelectorAll(".reveal");
 const obsOptions = { threshold: 0.12 };
 const revealObserver = new IntersectionObserver((entries, obs) => {
   entries.forEach((entry) => {
     if (entry.isIntersecting) {
       entry.target.classList.add("visible");
       obs.unobserve(entry.target);
     }
   });
 }, obsOptions);

 reveals.forEach((el) => revealObserver.observe(el));

 // Improve mobile parallax: disable background-attachment fixed behaviors on iOS by using transform (above)
 // Smooth scroll offset fix for anchor links (header is sticky)
 const headerHeight = document.querySelector("header").offsetHeight;
 document.querySelectorAll('a[href^="#"]').forEach((a) => {
   a.addEventListener("click", function (e) {
     const targetId = this.getAttribute("href").slice(1);
     if (!targetId) return;
     const target = document.getElementById(targetId);
     if (target) {
       e.preventDefault();
       const top =
         target.getBoundingClientRect().top +
         window.scrollY -
         headerHeight -
         14;
       window.scrollTo({ top, behavior: "smooth" });
       closePanel();
     }
   });
 });

 // small accessibility: escape closes mobile panel
 document.addEventListener("keydown", (e) => {
   if (e.key === "Escape") {
     closePanel();
   }
 });

 // optional: reduce motion respect
 const prefersReduced = window.matchMedia(
   "(prefers-reduced-motion: reduce)"
 );
 if (prefersReduced.matches) {
   // disable transforms/animations
   document.documentElement.style.scrollBehavior = "auto";
   document.querySelectorAll(".reveal").forEach((r) => {
     r.classList.add("visible");
   });
 }

 const fadeElements = document.querySelectorAll(
   ".fade-in, .fade-left, .fade-right"
 );

 const appearOnScroll = new IntersectionObserver(
   (entries, observer) => {
     entries.forEach((entry) => {
       if (entry.isIntersecting) {
         entry.target.classList.add("visible");
         observer.unobserve(entry.target); // run once
       }
     });
   },
   { threshold: 0.2 } // triggers when 20% of the element is visible
 );

 fadeElements.forEach((el) => appearOnScroll.observe(el));


window.addEventListener("scroll", () => {
const header = document.querySelector("header");
if (window.scrollY > 50) {
 header.style.background = "rgba(255, 255, 255, 0.25)";
 header.style.backdropFilter = "blur(35px) saturate(160%)";
 header.style.webkitBackdropFilter = "blur(35px) saturate(160%)";
} else {
 header.style.background = "rgba(255, 255, 255, 0.15)";
 header.style.backdropFilter = "blur(25px) saturate(150%)";
 header.style.webkitBackdropFilter = "blur(25px) saturate(150%)";
}
});

document.querySelectorAll('nav a').forEach(link => {
link.addEventListener('click', e => {
event.preventDefault();
const target = document.querySelector(link.getAttribute('href'));
target.scrollIntoView({ behavior: 'smooth' });
});
});
document.querySelectorAll('a[href^="#"]').forEach(link => {
link.addEventListener('click', function(e) {
e.preventDefault();
const target = document.querySelector(this.getAttribute('href'));
if (target) {
 window.scrollTo({
   top: target.offsetTop - 80, // adjust for header height
   behavior: 'smooth'
 });
}
});
});
const getStarted = document.getElementById('getStartedBtn');
  const learnMore = document.getElementById('learnMoreBtn');
  const contact = document.getElementById('contact');

  // Smooth scroll for both
  [getStarted, learnMore].forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault(); // Prevent default jump
      contact.scrollIntoView({ behavior: 'smooth' });
    });
  });
  const learnMoreBtn = document.getElementById('learnMoreBtn');
  const aboutSection = document.getElementById('about');

  learnMoreBtn.addEventListener('click', (e) => {
    e.preventDefault(); // Prevent any default behavior
    aboutSection.scrollIntoView({ behavior: 'smooth' }); // Smooth scroll to About Us
  });
