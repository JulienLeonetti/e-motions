if (window.gsap) {
  gsap.registerPlugin(ScrollTrigger);
}

const revealItems = document.querySelectorAll(".reveal");

revealItems.forEach((item) => {
  gsap.fromTo(
    item,
    { opacity: 0, y: 30 },
    {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: "power2.out",
      scrollTrigger: {
        trigger: item,
        start: "top 80%",
      },
    }
  );
});

const productImages = document.querySelectorAll(".product-image");
if (productImages.length) {
  gsap.to(productImages[0], {
    scrollTrigger: {
      trigger: ".product",
      start: "top center",
      end: "bottom center",
      scrub: true,
      onUpdate: (self) => {
        const progress = self.progress;
        productImages[0].classList.toggle("active", progress < 0.5);
        productImages[1].classList.toggle("active", progress >= 0.5);
      },
    },
  });
}

const sensorCards = document.querySelectorAll(".sensor-card");
if (sensorCards.length) {
  gsap.from(sensorCards, {
    opacity: 0,
    y: 40,
    duration: 0.8,
    stagger: 0.12,
    scrollTrigger: {
      trigger: ".sensor-grid",
      start: "top 80%",
    },
  });
}

const timelineLine = document.querySelector(".timeline-line");
if (timelineLine) {
  gsap.fromTo(
    timelineLine,
    { scaleY: 0, transformOrigin: "top" },
    {
      scaleY: 1,
      duration: 1.2,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".timeline",
        start: "top 80%",
      },
    }
  );
}

const accordions = document.querySelectorAll(".accordion-item");
accordions.forEach((item) => {
  item.addEventListener("click", () => {
    const panel = item.nextElementSibling;
    const isOpen = item.classList.contains("active");
    document.querySelectorAll(".accordion-item").forEach((el) => {
      el.classList.remove("active");
      el.nextElementSibling.style.maxHeight = null;
    });
    if (!isOpen) {
      item.classList.add("active");
      panel.style.maxHeight = panel.scrollHeight + "px";
    }
  });
});

const chartCanvas = document.getElementById("chartCanvas");
if (chartCanvas) {
  const ctx = chartCanvas.getContext("2d");
  const resizeCanvas = () => {
    const parent = chartCanvas.parentElement;
    const w = chartCanvas.clientWidth || parent.clientWidth;
    const h = chartCanvas.clientHeight || parent.clientHeight || 320;
    chartCanvas.width = w;
    chartCanvas.height = h;
  };
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  let t = 0;
  const render = () => {
    ctx.clearRect(0, 0, chartCanvas.width, chartCanvas.height);
    ctx.strokeStyle = "#3A2AAE";
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 0; x < chartCanvas.width; x += 6) {
      const y = chartCanvas.height * 0.55 + Math.sin((x + t) * 0.02) * 30;
      ctx.lineTo(x, y);
    }
    ctx.stroke();

    ctx.strokeStyle = "rgba(58,42,174,0.35)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 0; x < chartCanvas.width; x += 10) {
      const y = chartCanvas.height * 0.45 + Math.cos((x + t) * 0.016) * 18;
      ctx.lineTo(x, y);
    }
    ctx.stroke();

    t += 1.5;
    requestAnimationFrame(render);
  };

  render();
}

const backToTop = document.querySelector(".back-to-top");
if (backToTop) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      backToTop.classList.add("show");
    } else {
      backToTop.classList.remove("show");
    }
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

const insightValues = document.querySelectorAll(".insight-value");
const insightsChart = document.querySelector(".insights-chart");

const countObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.target, 10);
      let current = 0;
      const step = Math.max(1, Math.ceil(target / 40));
      const tick = () => {
        current += step;
        if (current >= target) {
          el.textContent = target;
          return;
        }
        el.textContent = current;
        requestAnimationFrame(tick);
      };
      tick();
      countObserver.unobserve(el);
    });
  },
  { threshold: 0.6 }
);

insightValues.forEach((el) => countObserver.observe(el));

if (insightsChart) {
  const chartObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          insightsChart.classList.add("animate");
          chartObserver.disconnect();
        }
      });
    },
    { threshold: 0.5 }
  );
  chartObserver.observe(insightsChart);
}

const socialSection = document.querySelector(".social");
if (socialSection) {
  const socialObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          socialSection.classList.add("animate");
          socialObserver.disconnect();
        }
      });
    },
    { threshold: 0.4 }
  );
  socialObserver.observe(socialSection);
}

const chartTooltip = document.querySelector(".chart-tooltip");
const chartPoints = document.querySelectorAll(".insights-svg .points circle, .insights-svg .points.secondary circle");
const insightsSvg = document.querySelector(".insights-svg");

if (chartTooltip && chartPoints.length) {
  chartPoints.forEach((pt) => {
    pt.addEventListener("mouseenter", (e) => {
      const label = pt.dataset.label || "Valeur";
      const value = pt.dataset.value || "";
      chartTooltip.textContent = `${label} : ${value}`;
      chartTooltip.classList.add("show");
    });

    pt.addEventListener("mousemove", (e) => {
      const rect = insightsChart.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      chartTooltip.style.left = `${x}px`;
      chartTooltip.style.top = `${y}px`;
    });

    pt.addEventListener("mouseleave", () => {
      chartTooltip.classList.remove("show");
    });
  });
}

if (chartTooltip && insightsSvg) {
  const xPoints = [60, 160, 260, 360, 460, 560, 660, 760, 840];
  const stabY = [240, 190, 220, 160, 210, 130, 160, 120, 150];
  const volY = [210, 220, 185, 200, 170, 190, 140, 170, 130];
  const stabVal = [30, 55, 42, 68, 50, 72, 60, 78, 62];
  const volVal = [58, 46, 65, 52, 70, 55, 76, 62, 80];
  const viewBox = { w: 900, h: 320 };

  const interp = (x, yArr, vArr) => {
    if (x <= xPoints[0]) return { y: yArr[0], v: vArr[0] };
    if (x >= xPoints[xPoints.length - 1]) {
      const last = yArr.length - 1;
      return { y: yArr[last], v: vArr[last] };
    }
    for (let i = 0; i < xPoints.length - 1; i++) {
      const x1 = xPoints[i];
      const x2 = xPoints[i + 1];
      if (x >= x1 && x <= x2) {
        const t = (x - x1) / (x2 - x1);
        const y = yArr[i] + t * (yArr[i + 1] - yArr[i]);
        const v = Math.round(vArr[i] + t * (vArr[i + 1] - vArr[i]));
        return { y, v };
      }
    }
    return { y: yArr[0], v: vArr[0] };
  };

  insightsSvg.addEventListener("mousemove", (e) => {
    const rect = insightsSvg.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * viewBox.w;
    const y = ((e.clientY - rect.top) / rect.height) * viewBox.h;

    const stab = interp(x, stabY, stabVal);
    const vol = interp(x, volY, volVal);

    const distStab = Math.abs(y - stab.y);
    const distVol = Math.abs(y - vol.y);

    if (distVol < distStab) {
      chartTooltip.textContent = `Volatilité : ${vol.v}`;
    } else {
      chartTooltip.textContent = `Stabilité : ${stab.v}`;
    }

    const parentRect = insightsChart.getBoundingClientRect();
    chartTooltip.style.left = `${e.clientX - parentRect.left}px`;
    chartTooltip.style.top = `${e.clientY - parentRect.top}px`;
    chartTooltip.classList.add("show");
  });

  insightsSvg.addEventListener("mouseleave", () => {
    chartTooltip.classList.remove("show");
  });
}

const addToCartBtn = document.getElementById("addToCart");
const clearCartBtn = document.getElementById("clearCart");
const checkoutBtn = document.getElementById("checkoutBtn");
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartConfirmation = document.getElementById("cartConfirmation");
const checkoutPanel = document.getElementById("checkoutPanel");
const checkoutForm = document.getElementById("checkoutForm");
const buyQty = document.getElementById("buyQty");

const cartState = { qty: 0 };
const unitPrice = 150;

const renderCart = () => {
  if (!cartItems || !cartCount || !cartTotal) return;
  cartCount.textContent = cartState.qty;
  cartTotal.textContent = `${cartState.qty * unitPrice} €`;

  cartItems.innerHTML = "";
  if (cartConfirmation) cartConfirmation.classList.remove("show");
  if (checkoutPanel) checkoutPanel.classList.remove("show");
  if (cartState.qty === 0) {
    const empty = document.createElement("p");
    empty.className = "cart-empty";
    empty.textContent = "Votre panier est vide.";
    cartItems.appendChild(empty);
    if (checkoutBtn) checkoutBtn.disabled = true;
    return;
  }

  const item = document.createElement("div");
  item.className = "cart-item";
  item.innerHTML = `
    <div>
      <strong>Bracelet E-motions</strong>
      <span>Quantité : ${cartState.qty}</span>
    </div>
    <div>
      <strong>${cartState.qty * unitPrice} €</strong>
      <span>Livraison 24h</span>
    </div>
  `;
  cartItems.appendChild(item);
  if (checkoutBtn) checkoutBtn.disabled = false;
};

if (addToCartBtn && buyQty) {
  addToCartBtn.addEventListener("click", () => {
    const qty = Math.max(1, parseInt(buyQty.value, 10) || 1);
    cartState.qty += qty;
    buyQty.value = "1";
    renderCart();
  });
}

if (clearCartBtn) {
  clearCartBtn.addEventListener("click", () => {
    cartState.qty = 0;
    renderCart();
  });
}

if (checkoutBtn && cartConfirmation) {
  checkoutBtn.addEventListener("click", () => {
    if (cartState.qty === 0) return;
    if (checkoutPanel) checkoutPanel.classList.add("show");
    if (checkoutForm) checkoutForm.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

if (checkoutForm && cartConfirmation) {
  checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const total = cartState.qty * unitPrice;
    cartConfirmation.innerHTML = `
      <strong>Commande confirmée (simulation)</strong>
      Paiement accepté par carte bancaire. Numéro de commande : EM-${Date.now().toString().slice(-6)}.<br />
      Livraison express 24h. Un email de confirmation a été envoyé.
      <div style="margin-top:8px; font-size:0.85rem; color: rgba(58,42,174,0.75);">
        Total payé : ${total} € • Méthode : Carte Bleue • Statut : Préparation
      </div>
    `;
    cartConfirmation.classList.add("show");
    if (checkoutPanel) checkoutPanel.classList.remove("show");
    checkoutForm.reset();
  });
}

renderCart();
