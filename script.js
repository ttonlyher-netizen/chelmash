const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

const body = document.body;
const header = $(".site-header");
const menuToggle = $(".menu-toggle");
const mobileMenu = $(".mobile-menu");

window.addEventListener("load", () => {
  window.setTimeout(() => $(".page-loader").classList.add("is-hidden"), 350);
});

window.addEventListener("scroll", () => {
  header.classList.toggle("is-scrolled", window.scrollY > 24);
}, { passive: true });

menuToggle.addEventListener("click", () => {
  const opening = !body.classList.contains("menu-open");
  body.classList.toggle("menu-open", opening);
  menuToggle.setAttribute("aria-expanded", String(opening));
  mobileMenu.setAttribute("aria-hidden", String(!opening));
});

$$(".mobile-menu a").forEach(link => {
  link.addEventListener("click", () => {
    body.classList.remove("menu-open");
    menuToggle.setAttribute("aria-expanded", "false");
    mobileMenu.setAttribute("aria-hidden", "true");
  });
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: "0px 0px -45px" });

$$(".reveal").forEach((item, index) => {
  item.style.transitionDelay = `${Math.min((index % 4) * 70, 210)}ms`;
  revealObserver.observe(item);
});

const steps = $$(".selector-step");
const nextButton = $("#nextStep");
const prevButton = $("#prevStep");
const result = $("#selectorResult");
const progressBar = $("#progressBar");
const stepNumber = $("#stepNumber");
let currentStep = 1;

const recommendations = {
  compact: {
    title: "ППКП «Варта-1/8»",
    text: "Компактне неадресне рішення для невеликих офісів, магазинів, кафе та приватних об'єктів.",
    image: "assets/varta-832.jpg",
    features: ["Швидкий монтаж і запуск", "Підключення до пульта спостереження", "Зрозуміле керування"]
  },
  cv1500: {
    title: "Адресна система CV1500",
    text: "Гнучка система для комерційних, житлових і громадських об'єктів середнього масштабу.",
    image: "assets/cv1500.jpg",
    features: ["Точна адреса спрацювання", "Гнучке розширення системи", "Підтримка інженерної автоматики"]
  },
  cv2000: {
    title: "Адресна система CV2000",
    text: "Масштабована платформа для великих промислових, інфраструктурних і розподілених об'єктів.",
    image: "assets/cv2000.jpg",
    features: ["Розподілена архітектура", "Централізований моніторинг", "Інтеграція складних сценаріїв"]
  }
};

function updateSelector() {
  steps.forEach(step => step.classList.toggle("is-active", Number(step.dataset.step) === currentStep));
  result.classList.toggle("is-active", currentStep === 4);
  stepNumber.textContent = Math.min(currentStep, 3);
  progressBar.style.width = `${Math.min(currentStep, 3) / 3 * 100}%`;
  prevButton.disabled = currentStep === 1;
  nextButton.innerHTML = currentStep === 3 ? "Показати рішення <span>→</span>" : "Далі <span>→</span>";

  if (currentStep === 4) {
    nextButton.style.display = "none";
    renderRecommendation();
  } else {
    nextButton.style.display = "inline-flex";
  }
}

function renderRecommendation() {
  const object = $('input[name="object"]:checked')?.value;
  const scale = $('input[name="scale"]:checked')?.value;
  let key = "cv1500";

  if (scale === "small" && object !== "critical") key = "compact";
  if (scale === "large" || object === "critical" || object === "industrial") key = "cv2000";

  const data = recommendations[key];
  $("#resultTitle").textContent = data.title;
  $("#resultText").textContent = data.text;
  $("#resultImage").src = data.image;
  $("#resultFeatures").innerHTML = data.features.map(feature => `<li>${feature}</li>`).join("");
}

nextButton.addEventListener("click", () => {
  if (currentStep < 4) currentStep += 1;
  updateSelector();
});

prevButton.addEventListener("click", () => {
  if (currentStep > 1) currentStep -= 1;
  updateSelector();
});

const catalogData = {
  address: {
    code: "CAT / 01", title: "Адресні системи",
    text: "Точне визначення точки спрацювання, масштабування та повний контроль стану кожного пристрою.",
    image: "assets/cv1515.jpg",
    list: ["Контрольні панелі", "Адресні сповіщувачі", "Модулі входів і виходів"]
  },
  control: {
    code: "CAT / 02", title: "Прилади керування",
    text: "Координація пожежогасіння, димовидалення, оповіщення та іншої інженерної автоматики.",
    image: "assets/varta-832.jpg",
    list: ["ППКП серії «Варта»", "Прилади пожежогасіння", "Модулі керування"]
  },
  detectors: {
    code: "CAT / 03", title: "Пожежні сповіщувачі",
    text: "Димові, теплові, комбіновані та ручні сповіщувачі для різних умов експлуатації.",
    image: "assets/cv9.jpg",
    list: ["Димові сповіщувачі", "Теплові сповіщувачі", "Ручні сповіщувачі"]
  },
  voice: {
    code: "CAT / 04", title: "Системи оповіщення",
    text: "Кероване голосове інформування та організація евакуації людей у надзвичайній ситуації.",
    image: "assets/ipk8.jpg",
    list: ["Контролери оповіщення", "Підсилювачі", "Гучномовці"]
  },
  monitoring: {
    code: "CAT / 05", title: "Централізований моніторинг",
    text: "Передавання тривог, диспетчеризація та контроль об'єктів з єдиного робочого місця.",
    image: "assets/production.jpg",
    list: ["Пультове обладнання", "Комунікатори", "Програмне забезпечення"]
  }
};

$$(".catalog-tab").forEach(tab => {
  tab.addEventListener("click", () => {
    $$(".catalog-tab").forEach(item => item.classList.remove("is-active"));
    tab.classList.add("is-active");
    const data = catalogData[tab.dataset.category];
    const visual = $(".catalog-visual");
    visual.classList.add("is-changing");
    window.setTimeout(() => {
      $("#catalogCode").textContent = data.code;
      $("#catalogTitle").textContent = data.title;
      $("#catalogText").textContent = data.text;
      $("#catalogImage").src = data.image;
      $("#catalogList").innerHTML = data.list.map(item => `<li>${item}</li>`).join("");
      visual.classList.remove("is-changing");
    }, 180);
  });
});

const modal = $("#consultationModal");
const systemModal = $("#systemModal");

function openModal(target) {
  $$(".modal").forEach(item => item.setAttribute("aria-hidden", "true"));
  target.setAttribute("aria-hidden", "false");
  body.classList.add("modal-open");
  window.setTimeout(() => $(".modal-close", target).focus(), 80);
}

function closeModal(target) {
  target.setAttribute("aria-hidden", "true");
  if (!$$('.modal[aria-hidden="false"]').length) body.classList.remove("modal-open");
}

$$(".open-consultation").forEach(button => {
  button.addEventListener("click", () => openModal(modal));
});

$$(".modal").forEach(item => {
  $(".modal-close", item).addEventListener("click", () => closeModal(item));
  $(".modal-backdrop", item).addEventListener("click", () => closeModal(item));
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") $$('.modal[aria-hidden="false"]').forEach(closeModal);
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    $("#documentSearch").focus();
    $("#documents").scrollIntoView({ behavior: "smooth" });
  }
});

$("#consultationForm").addEventListener("submit", event => {
  event.preventDefault();
  event.currentTarget.style.display = "none";
  $("#formSuccess").classList.add("is-visible");
});

const systemDetails = {
  CV2000: {
    text: "Флагманська адресна система для об'єктів, де потрібні масштабування, розподілена архітектура та централізований контроль.",
    specs: [["Архітектура", "Масштабована"], ["Сегмент", "Великі об'єкти"], ["Клас", "Адресна"], ["Підтримка", "Виробник"]]
  },
  CV1500: {
    text: "Універсальна адресна платформа, що поєднує точність виявлення, зручне налаштування та оптимальну вартість.",
    specs: [["Архітектура", "Модульна"], ["Сегмент", "Середні об'єкти"], ["Клас", "Адресна"], ["Сертифікація", "UA / CE"]]
  },
  "Варта-Адрес": {
    text: "Перевірене рішення з широкою лінійкою сумісних компонентів для модернізації та нових систем.",
    specs: [["Архітектура", "Універсальна"], ["Сегмент", "Різні об'єкти"], ["Клас", "Адресна"], ["Екосистема", "Варта"]]
  }
};

$$(".system-more").forEach(button => {
  button.addEventListener("click", () => {
    const name = button.dataset.system;
    const data = systemDetails[name];
    $("#systemModalTitle").textContent = name;
    $("#systemModalText").textContent = data.text;
    $("#systemModalSpecs").innerHTML = data.specs
      .map(([label, value]) => `<div><small>${label}</small><strong>${value}</strong></div>`).join("");
    openModal(systemModal);
  });
});

$(".modal-chain").addEventListener("click", () => openModal(modal));

const videoLessons = [
  { id: "24DEFS9C7Cw", title: "Варта-Адрес: програма «Проєктант»", duration: "34:51", category: "varta", label: "Проєктування" },
  { id: "c-MDJf9TOwQ", title: "Демонстрація роботи АСПС «Варта-Адрес» на стенді", duration: "14:50", category: "varta", label: "Демонстрація" },
  { id: "xdgiKEysprg", title: "Коротка інструкція з монтажу «Варта-1/2»", duration: "4:54", category: "varta", label: "Монтаж" },
  { id: "20Bo-Uo6uxQ", title: "Коротка інструкція з керування «Варта-1/2»", duration: "6:02", category: "varta", label: "Керування" },
  { id: "4XmcAWeKgdU", title: "Монтаж і пусконалагодження «Варта-Адрес»", duration: "19:17", category: "varta", label: "Монтаж" },
  { id: "-F8IHziXvj4", title: "Програмне проєктування АСПС «Варта-Адрес»", duration: "39:19", category: "varta", label: "Проєктування" },
  { id: "FfgJqBLI0iU", title: "Поверхневий монтаж друкованих плат для ІПК", duration: "3:37", category: "other", label: "Виробництво" },
  { id: "RKKZPREctxQ", title: "Адресна система «Варта-Адрес». Частина 1", duration: "33:33", category: "varta", label: "Огляд системи" },
  { id: "h0Vvzfqo_fs", title: "Система адресної пожежної сигналізації «Варта-Адрес»", duration: "33:33", category: "varta", label: "Огляд системи" },
  { id: "cz06tRglvX0", title: "Підключення адресного петльового шлейфа CV1500. Частина 2", duration: "20:11", category: "cv1500", label: "Підключення" },
  { id: "Y4Frf9M__pA", title: "Підключення адресного петльового шлейфа CV1500", duration: "8:09", category: "cv1500", label: "Підключення" },
  { id: "BKOdHcddNOk", title: "Монтаж адресного шлейфа CV1500", duration: "4:45", category: "cv1500", label: "Монтаж" },
  { id: "MICROz9eYgs", title: "Пусконалагодження CV1500. Частина 1", duration: "8:48", category: "cv1500", label: "Налагодження" },
  { id: "vq3cL6Q_FvU", title: "Пусконалагодження CV1500. Частина 2", duration: "6:54", category: "cv1500", label: "Налагодження" },
  { id: "ZrsFahCxDOg", title: "Лінійний тепловий сповіщувач CV101-01", duration: "10:32", category: "other", label: "Обладнання" },
  { id: "mmd7hQz-00o", title: "Лінійний тепловий сповіщувач CV101-01 (рос.)", duration: "10:25", category: "other", label: "Обладнання" },
  { id: "FdvbWElJhxM", title: "Програмне забезпечення «Варта-Адрес Моніторинг»", duration: "2:59", category: "varta", label: "Моніторинг" },
  { id: "PzvTLeEyaEE", title: "Монтаж і пусконалагодження «Варта-Адрес» — оновлено", duration: "17:54", category: "varta", label: "Монтаж" },
  { id: "DSVjbBuxXjc", title: "Варта-Адрес: робота у програмі «Проєктант»", duration: "32:40", category: "varta", label: "Проєктування" }
];

const videoGrid = $("#videoGrid");
const playlistId = "PLkSGUmuVD6lxo5mF92yFGJ8-odMpROZDw";

videoGrid.innerHTML = videoLessons.map((video, index) => `
  <button class="video-card${index === 0 ? " is-current" : ""}" type="button" data-video-id="${video.id}" data-video-category="${video.category}">
    <span class="video-thumb">
      <img src="https://i.ytimg.com/vi/${video.id}/hqdefault.jpg" alt="" loading="lazy">
      <span class="video-play">▶</span>
      <span class="video-duration">${video.duration}</span>
    </span>
    <span class="video-card-copy">
      <small>${video.label} / ${String(index + 1).padStart(2, "0")}</small>
      <strong>${video.title}</strong>
    </span>
  </button>
`).join("");

$$(".video-card").forEach((card, index) => {
  card.addEventListener("click", () => {
    const video = videoLessons[index];
    $$(".video-card").forEach(item => item.classList.remove("is-current"));
    card.classList.add("is-current");
    $("#videoPlayer").src = `https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1`;
    $("#currentVideoTitle").textContent = video.title;
    $("#currentVideoMeta").textContent = `${video.label} / ${video.duration}`;
    $("#currentVideoLink").href = `https://www.youtube.com/watch?v=${video.id}&list=${playlistId}&index=${index + 1}`;
    $(".academy-feature").scrollIntoView({ behavior: "smooth", block: "center" });
  });
});

$$(".video-filter").forEach(button => {
  button.addEventListener("click", () => {
    $$(".video-filter").forEach(item => item.classList.remove("is-active"));
    button.classList.add("is-active");
    const filter = button.dataset.videoFilter;
    $$(".video-card").forEach(card => {
      const visible = filter === "all" || card.dataset.videoCategory === filter;
      card.classList.toggle("is-hidden", !visible);
    });
  });
});

const documentSearch = $("#documentSearch");
documentSearch.addEventListener("input", () => {
  const query = documentSearch.value.toLowerCase().trim();
  let visibleCount = 0;
  $$(".document-row").forEach(row => {
    const visible = row.dataset.search.includes(query) || row.textContent.toLowerCase().includes(query);
    row.classList.toggle("is-hidden", !visible);
    if (visible) visibleCount += 1;
  });
  $("#noDocuments").classList.toggle("is-visible", visibleCount === 0);
});

const testimonials = [
  "«Стабільна якість обладнання, надійність у роботі та здатність адаптувати систему під об'єкти різної складності».",
  "«Оперативність, індивідуальний підхід і технічна підтримка роблять співпрацю передбачуваною та ефективною».",
  "«Обладнання має стабільний попит на ринку, а компанія виконує зобов'язання професійно й вчасно»."
];
let quoteIndex = 0;
const quote = $(".testimonial blockquote");
const quoteCounter = $(".quote-nav span");
const quoteButtons = $$(".quote-nav button");

function changeQuote(direction) {
  quoteIndex = (quoteIndex + direction + testimonials.length) % testimonials.length;
  quote.style.opacity = "0";
  window.setTimeout(() => {
    quote.textContent = testimonials[quoteIndex];
    quoteCounter.textContent = `0${quoteIndex + 1} / 0${testimonials.length}`;
    quote.style.opacity = "1";
  }, 180);
}

quote.style.transition = "opacity .18s ease";
quoteButtons[0].addEventListener("click", () => changeQuote(-1));
quoteButtons[1].addEventListener("click", () => changeQuote(1));
