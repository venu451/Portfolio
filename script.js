const caseStudies = {
  migration: {
    label: "INFRASTRUCTURE / MIGRATION",
    index: "CASE 01",
    title: "A careful move.<br>A clean landing.",
    description: "Migrated three on-premises OpenStack data centers across availability zones. Before traffic switched, I checked routing, DNS, backend connectivity and load balancers, helping each migration reach a 100% successful cutover with no rollback.",
    result: "3 data centers migrated <span>·</span> zero post-cutover rollbacks",
    tags: ["OPENSTACK", "AVAILABILITY ZONES", "DNS & NETWORKING"]
  },
  delivery: {
    label: "PLATFORM / CI/CD",
    index: "CASE 02",
    title: "One path from commit<br>to confident release.",
    description: "Built modular, reusable GitHub Actions workflows as Java application pipelines moved from GoCD. Standardized build, test and deployment steps across Dev, QA, Pre-Prod, Canary and Production environments.",
    result: "200+ pipelines supported <span>·</span> four release environments",
    tags: ["GITHUB ACTIONS", "GOCD", "DOCKER", "JAVA"]
  },
  observability: {
    label: "OPERATIONS / OBSERVABILITY",
    index: "CASE 03",
    title: "Turn operational noise<br>into useful signals.",
    description: "Created Grafana dashboards for application and infrastructure health, maintained ELK/Logstash ingestion pipelines, and used operational metrics to make system behavior easier to understand and investigate.",
    result: "Centralized monitoring <span>·</span> clearer incident visibility",
    tags: ["GRAFANA", "ELASTICSEARCH", "LOGSTASH", "KIBANA"]
  },
  certificates: {
    label: "SECURITY / CERTIFICATE MANAGEMENT",
    index: "CASE 04",
    title: "Prevent expiry surprises.<br>Keep trust intact.",
    description: "Managed the SSL certificate lifecycle for GSLB VIPs, NGINX and Java services, coordinating renewals and validation to reduce availability risk and keep production traffic secure.",
    result: "Managed renewal workflows <span>·</span> reduced certificate risk",
    tags: ["SSL / TLS", "GSLB VIPS", "NGINX", "JAVA"]
  }
};

const tabs = [...document.querySelectorAll(".work-tab")];
const detail = document.querySelector("#work-detail");
const toast = document.querySelector(".toast");
let toastTimer;

function showCase(key) {
  const study = caseStudies[key];
  if (!study) return;
  const activeTab = tabs.find((tab) => tab.dataset.case === key);
  tabs.forEach((tab) => {
    const active = tab === activeTab;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
  });
  detail.setAttribute("aria-labelledby", activeTab.id);
  detail.classList.remove("is-changing");
  void detail.offsetWidth;
  detail.classList.add("is-changing");
  document.querySelector("#detail-label").textContent = study.label;
  document.querySelector("#detail-index").textContent = study.index;
  document.querySelector("#detail-title").innerHTML = study.title;
  document.querySelector("#detail-description").textContent = study.description;
  document.querySelector("#detail-result").innerHTML = study.result;
  document.querySelector("#detail-tags").replaceChildren(...study.tags.map((tag) => {
    const element = document.createElement("span");
    element.textContent = tag;
    return element;
  }));
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => showCase(tab.dataset.case));
  tab.addEventListener("keydown", (event) => {
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const nextIndex = event.key === "Home" ? 0 : event.key === "End" ? tabs.length - 1 : (index + (event.key === "ArrowDown" ? 1 : -1) + tabs.length) % tabs.length;
    tabs[nextIndex].focus();
    showCase(tabs[nextIndex].dataset.case);
  });
});

const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  siteNav.classList.toggle("is-open", !isOpen);
});
siteNav.addEventListener("click", (event) => {
  if (!event.target.closest("a")) return;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
  siteNav.classList.remove("is-open");
});

const copyEmailButton = document.querySelector(".copy-email");
if (copyEmailButton) {
  copyEmailButton.addEventListener("click", async (event) => {
    try {
      await navigator.clipboard.writeText(event.currentTarget.dataset.email);
      toast.textContent = "Email address copied";
    } catch {
      toast.textContent = "Email: " + event.currentTarget.dataset.email;
    }
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2400);
  });
}

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-in-view");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".skill-group, .about-heading, .about-copy, .section-heading, .toolkit-intro, .deployment-intro, .deployment-step, .deployment-stack").forEach((element, index) => {
    element.classList.remove("reveal");
    element.style.animationDelay = `${Math.min(index % 4, 3) * 90}ms`;
    observer.observe(element);
  });
  const style = document.createElement("style");
  style.textContent = ".is-in-view { animation: reveal .65s both; }";
  document.head.append(style);
}