// Sample activity data
const activities = [
  {
    id: 1,
    title: "Workshop UI UX",
    date: "5 Agustus 2025",
    time: "09:00 - 12:00",
    location: "Lab Jaringan",
    category: "akademik",
    description: "Bingung dari mana belajar UI/UX? Ikuti workshop ini untuk belajar dasar-dasar UI/UX dari ahlinya.",
    image: "/assets/img/workshop-ui.jpg",
  },
  {
    id: 2,
    title: "Pelatihan Sidang",
    date: "22 Desember 2024",
    time: "14:00 - 20:00",
    location: "Kelas C.24",
    category: "organisasi",
    description: "Pelatihan sidang dalam rangka Akhir Masa Jabatan",
    image: "/assets/img/pelatihan-sidang.jpg",
  },
  {
    id: 3,
    title: "Turnamen MLBB",
    date: "5 September 2024",
    time: "10:00 - 18:00",
    location: "Lab Komputer",
    category: "teknologi",
    description: "Kompetisi game online untuk mahasiswa dengan hadiah jutaan rupiah.",
    image: "/assets/img/turnamen-mlbb.jpg",
  },
  {
    id: 4,
    title: "Fun Match Futsal Bareng HIMTI",
    date: "10 September 2024",
    time: "08:00 - 17:00",
    location: "Lapangan Futsal",
    category: "olahraga",
    description: "Anak teknik bukan cuma bisa ngoding & ngitung, tapi juga jago gocek!",
    image: "/assets/img/futsal.jpg",
  },
  {
    id: 5,
    title: "Workshop Flutter",
    date: "19 Oktober 2024",
    time: "13:00 - 16:00",
    location: "Lab Jaringan",
    category: "teknologi",
    description: "Pelatihan hands-on untuk membuat aplikasi mobile dengan Flutter.",
    image: "/assets/img/workshop-flutter.jpg",
  },
  {
    id: 6,
    title: "Seminar Kewirausahaan P2MW",
    date: "30 Agustus 2024",
    time: "09:00 - 12:00",
    location: "Hall Meet",
    category: "akademik",
    description: "Bertemu dengan praktisi wirausaha dan Unggulan P2MW.",
    image: "/assets/img/seminar-p2mw.jpg",
  },
];

// Carousel functionality
let currentSlide = 0;
const carousel = document.getElementById("carousel");
const totalSlides = carousel.children.length;

// Create carousel dots
const dotsContainer = document.getElementById("carouselDots");
for (let i = 0; i < totalSlides; i++) {
  const dot = document.createElement("div");
  dot.className = "dot";
  if (i === 0) dot.classList.add("active");
  dot.addEventListener("click", () => goToSlide(i));
  dotsContainer.appendChild(dot);
}

function goToSlide(slideIndex) {
  currentSlide = slideIndex;
  carousel.style.transform = `translateX(-${slideIndex * 100}%)`;

  // Update dots
  document.querySelectorAll(".dot").forEach((dot, index) => {
    dot.classList.toggle("active", index === slideIndex);
  });
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % totalSlides;
  goToSlide(currentSlide);
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
  goToSlide(currentSlide);
}

// Carousel navigation
document.querySelector(".carousel-next").addEventListener("click", nextSlide);
document.querySelector(".carousel-prev").addEventListener("click", prevSlide);

// Auto-advance carousel
setInterval(nextSlide, 5000);

// Render activities
function renderActivities(activitiesToShow = activities) {
  const grid = document.getElementById("activitiesGrid");
  grid.innerHTML = activitiesToShow
    .map(
      (activity) => `
          <div class="activity-card" data-category="${activity.category}">
              <div class="card-image" style="background-image: url('${activity.image}')">
                  <div class="card-badge">${activity.category}</div>
              </div>
              <div class="card-content">
                  <h3 class="card-title">${activity.title}</h3>
                  <div class="card-date">📅 ${activity.date} • ⏰ ${activity.time}</div>
                  <p class="card-description">${activity.description}</p>
                  <div class="card-footer">
                      <span class="card-location">📍 ${activity.location}</span>
                      <button class="register-btn" onclick="registerActivity('${activity.title}')">Daftar</button>
                  </div>
              </div>
          </div>
      `
    )
    .join("");
}

// Filter functionality
function filterActivities(category) {
  const cards = document.querySelectorAll(".activity-card");

  cards.forEach((card) => {
    const cardCategory = card.dataset.category;
    if (category === "all" || cardCategory === category) {
      card.classList.remove("hidden");
    } else {
      card.classList.add("hidden");
    }
  });
}

// Filter button event listeners
document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    // Update active filter
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    e.target.classList.add("active");

    // Filter activities
    const category = e.target.dataset.filter;
    filterActivities(category);
  });
});

// Register function
function registerActivity(activityTitle) {
  alert(`Terima kasih! Anda telah terdaftar untuk kegiatan: "${activityTitle}"\n\nSilakan cek email untuk konfirmasi lebih lanjut.`);
}

// Mobile menu toggle
document.querySelector(".mobile-menu").addEventListener("click", function () {
  const navLinks = document.querySelector(".nav-links");
  navLinks.style.display = navLinks.style.display === "flex" ? "none" : "flex";
});

// Smooth scrolling for navigation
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

// Initialize
renderActivities();

// Statistics Animation
function animateStats() {
  const statNumbers = document.querySelectorAll(".stat-number");

  statNumbers.forEach((stat) => {
    const target = stat.textContent;
    const isPercentage = target.includes("%");
    const numericValue = parseInt(target.replace(/[^\d]/g, ""));

    let current = 0;
    const increment = numericValue / 50;
    const timer = setInterval(() => {
      current += increment;
      if (current >= numericValue) {
        current = numericValue;
        clearInterval(timer);
      }
      stat.textContent = isPercentage ? `${Math.floor(current)}%` : Math.floor(current);
    }, 30);
  });
}

// Animate chart bars on scroll
function animateCharts() {
  const chartFills = document.querySelectorAll(".chart-fill");

  chartFills.forEach((fill) => {
    const width = fill.style.width;
    fill.style.width = "0%";

    setTimeout(() => {
      fill.style.width = width;
    }, 500);
  });
}

// Intersection Observer for animations
const observerOptions = {
  threshold: 0.5,
  rootMargin: "0px 0px -100px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      if (entry.target.classList.contains("statistics")) {
        animateStats();
        animateCharts();
        observer.unobserve(entry.target);
      }
    }
  });
}, observerOptions);

// Observe statistics section
const statisticsSection = document.querySelector(".statistics");
if (statisticsSection) {
  observer.observe(statisticsSection);
}
