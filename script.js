// HEADER IMAGE POPUP
const header_image = document.getElementById("header-img");
const header_image_popup_container = document.getElementById("header-image-popup");
header_image.addEventListener("click", function() {
  if(header_image_popup_container.style.display === "none" || header_image_popup_container.style.display === "") {
    header_image_popup_container.style.display = "block";
    const rect = header_image.getBoundingClientRect();
    header_image_popup_container.style.top = rect.bottom + "px";
    header_image_popup_container.style.left = rect.left + "px";
  } else {
    header_image_popup_container.style.display = "none";
  }
});

// HEADER PLACEHOLDER CHANGE
document.addEventListener("DOMContentLoaded", function () {
  const searchBox = document.querySelector("#header-placeholder-change input");
  if (searchBox) {
    const container = document.querySelector("#header-placeholder-change");
    container.addEventListener("click", function () {
      setTimeout(() => {
        searchBox.placeholder = "Weight Loss Program";
      }, 1000);
    });
  }
});


// HEADER ICON
document.addEventListener("DOMContentLoaded", function() {
  const header_icon = document.getElementById("header-icon");
  const header_container = document.getElementById("header-icon-container");
  const header_closeBtn = document.getElementById("header-icon-container-close-btn");
  header_icon.addEventListener("click", function() {
    header_container.style.display = "block";
  });
  header_closeBtn.addEventListener("click", function() {
    header_container.style.display = "none";
  });
});

// HEART ICON BACKGROUND
document.addEventListener("DOMContentLoaded", function () {
  const hearts = document.querySelectorAll(".heart_background_change");
  hearts.forEach((heart) => {
    heart.addEventListener("click", function () {
      heart.classList.toggle("active-heart");
    });
  });
});

// TRACKING CONTAINER
function showContainer(activeClass) {
  document.querySelectorAll(".tracking_section_1_content").forEach(box => {
    box.style.display = "none";
  });
  document.querySelector("." + activeClass).style.display = "block";
}
document.querySelectorAll(".open-weekly-progress-container").forEach(btn => {
  btn.addEventListener("click", () => {
    showContainer("weekly_progress_container");
  });
});
document.querySelectorAll(".open-daily-works-container").forEach(btn => {
  btn.addEventListener("click", () => {
    showContainer("daily_works_container");
  });
});
document.querySelectorAll(".open-nutrition-container").forEach(btn => {
  btn.addEventListener("click", () => {
    showContainer("nutrition_container");
  });
});
document.querySelectorAll(".open-motivational-container").forEach(btn => {
  btn.addEventListener("click", () => {
    showContainer("motivational_container");
  });
});
document.querySelectorAll(".open-expert-tip-container").forEach(btn => {
  btn.addEventListener("click", () => {
    showContainer("expert_tip_container");
  });
});

// TRACKING CHART
const ctx = document.getElementById('weeklyChart').getContext('2d');
new Chart(ctx, {
    type: 'line',
    data: {
        labels: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
        datasets: [{
            data: [900, 1800, 2100, 1500, 2600, 2400, 2300],
            borderColor: "#ffb03a",
            backgroundColor: "#ffb03a",
            tension: 0.4,
            pointRadius: 6,
            pointBackgroundColor: "#ffb03a",
            pointBorderColor: "#ffb03a"
        }]
    },
    options: {
        plugins:{legend:{display:false}},
        scales:{
            y:{beginAtZero:true, ticks:{stepSize:1000},font: { size: 20 } },
            x:{ticks:{color:"#000"},font: { size: 20 } }
        }
    }
});