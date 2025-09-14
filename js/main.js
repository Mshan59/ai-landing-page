const search = document.querySelector(".search");
  const icon = document.querySelector("#searchIcon");

  icon.addEventListener("click", () => {
    search.classList.toggle("active");
  });

  // Optional: close when clicking outside
  document.addEventListener("click", (e) => {
    if (!search.contains(e.target) && search.classList.contains("active")) {
      search.classList.remove("active");
    }
  });




  document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll(".success-projects .grid > div");
    const dotContainer = document.querySelector(".dot");
    const cardsPerPage = 3;
    const totalPages = Math.ceil(cards.length / cardsPerPage);
    let currentPage = 0;

    // Clear existing dots
    dotContainer.innerHTML = "";

    // Create dots dynamically based on pages
    for (let i = 0; i < totalPages; i++) {
      const dot = document.createElement("span");
      if (i === 0) dot.classList.add("active");
      dot.addEventListener("click", () => showPage(i));
      dotContainer.appendChild(dot);
    }

    const dots = dotContainer.querySelectorAll("span");

    function showPage(pageIndex) {
      // Hide all cards
      cards.forEach(card => {
        card.style.display = "none";
      });

      // Show only the cards for this page
      const start = pageIndex * cardsPerPage;
      const end = start + cardsPerPage;
      for (let i = start; i < end && i < cards.length; i++) {
        cards[i].style.display = "block";
      }

      // Update active dot
      dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === pageIndex);
      });

      currentPage = pageIndex;
    }

    // Auto-slide (optional)
    if (totalPages > 1) {
      setInterval(() => {
        let nextPage = (currentPage + 1) % totalPages;
        showPage(nextPage);
      }, 5000);
    }

    // Initialize
    showPage(0);
  });










  document.addEventListener("DOMContentLoaded", () => {
    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach((item) => {
      const header = item.querySelector(".faq-item-header");

      header.addEventListener("click", () => {
        // Close all other FAQ items
        faqItems.forEach((faq) => {
          if (faq !== item) faq.classList.remove("active");
        });

        // Toggle current one
        item.classList.toggle("active");
      });
    });
  });











   const plans = {
    starter: {
      features: [
        "Market sizing and share analysis",
        "Product value proposition analysis",
        "Identify strategic partnership",
      ],
      approach: "Starter plan focuses on essential growth strategies.",
      approachList: [
        "Getting to know your business basics.",
        "Initial strategic drivers understanding.",
      ],
    },
    basic: {
      features: [
        "Market sizing and share analysis",
        "Product value proposition analysis",
        "Identify strategic partnership",
        "Implementation milestone review",
        "Innovation opportunities",
      ],
      approach: "Our experts follow the business strategy to grow up your business.",
      approachList: [
        "Getting to know your business vision.",
        "Understand key strategic drivers.",
      ],
    },
    advanced: {
      features: [
        "Market sizing and share analysis",
        "Product value proposition analysis",
        "Identify strategic partnership",
        "Implementation milestone review",
        "Innovation opportunities",
        "Distribution channel opportunities",
        "Market sizing & analysis",
      ],
      approach: "Advanced plan helps scale your business globally.",
      approachList: [
        "Global market expansion opportunities.",
        "Long-term strategic partnerships.",
      ],
    },
  };

  const planCards = document.querySelectorAll(".plan-card");
  const planFeatures = document.getElementById("plan-features");
  const planApproach = document.getElementById("plan-approach");
  const planApproachList = document.getElementById("plan-approach-list");

  function updatePlan(planKey) {
    const plan = plans[planKey];

    // Update features
    planFeatures.innerHTML = "";
    plan.features.forEach((feature) => {
      planFeatures.innerHTML += `<li><i class="fa-regular fa-circle-check text-blue-600 mr-2"></i> ${feature}</li>`;
    });

    // Update approach
    planApproach.textContent = plan.approach;

    // Update approach list
    planApproachList.innerHTML = "";
    plan.approachList.forEach((item) => {
      planApproachList.innerHTML += `<li><i class="fa-regular fa-circle-check text-blue-600 mr-2"></i> ${item}</li>`;
    });
  }

  // Default load (Basic Plan)
  updatePlan("basic");

  // Add click event listeners
  planCards.forEach((card) => {
    card.addEventListener("click", () => {
      // Remove active class from all
      planCards.forEach((c) => c.classList.remove("bg-blue-600", "text-white", "shadow-xl", "active"));
      planCards.forEach((c) => c.classList.add("border", "text-blue-600"));

      // Add active to clicked one
      card.classList.add("bg-blue-600", "text-white", "shadow-xl", "active");
      card.classList.remove("border", "text-blue-600");

      // Update details
      updatePlan(card.dataset.plan);
    });
  });






 const carousel = document.getElementById("carousel");
  const dots = document.querySelectorAll(".dot");
  const items = carousel.children.length;
  let index = 0;

  function updateCarousel() {
    carousel.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((dot, i) => {
      dot.classList.toggle("bg-blue-600", i === index);
      dot.classList.toggle("bg-gray-500", i !== index);
    });
  }

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      index = i;
      updateCarousel();
    });
  });

  // Auto-slide
  setInterval(() => {
    index = (index + 1) % items;
    updateCarousel();
  }, 5000);

  updateCarousel();







// FAQ Accordion 
$(document).ready(function () {
  $(".faq-question").on("click", function () {
    const $faqItem = $(this).parent();
    const $answer = $faqItem.find(".faq-answer");
    const $icon = $(this).find("i");

    // Check if current answer is already open
    const isCurrentlyOpen = !$answer.hasClass("hidden");

    // Close all answers and reset icons
    $(".faq-answer").addClass("hidden");
    $(".faq-question i")
      .removeClass("fa-chevron-up")
      .addClass("fa-chevron-down");

    // If it wasn't open before, open it now
    if (!isCurrentlyOpen) {
      $answer.removeClass("hidden");
      $icon.removeClass("fa-chevron-down").addClass("fa-chevron-up");
    }
  });
});
