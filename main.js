const EMAIL = "asadnazir289@gmail.com";
const TITLES = {
  Home: "Asad Nazir — Mobile App Developer",
  Resume: "Resume — Asad Nazir",
  Portfolio: "Portfolio — Asad Nazir",
  Contact: "Contact — Asad Nazir",
};
const LONG = {
  Native: "Native Android",
  KMP: "Kotlin Multiplatform for Android and iOS",
  Flutter: "Flutter",
};

const navButtons = [...document.querySelectorAll(".vc-nav-link")];

function details(title, category) {
  const key = title.toLowerCase();
  if (key.includes("irent")) {
    return {
      title: "iRent – Property Rental & Accommodation Application",
      meta: "Native Android Developer · MVVM",
      summary:
        "iRent is a native Android application designed to simplify property rentals by connecting tenants with available houses, flats, and hostels through a user-friendly mobile platform. It helps users explore rental listings and find suitable accommodation based on their needs.",
      sections: [
        {
          heading: "Key Features",
          points: [
            "Browse houses, apartments, flats, and hostel listings.",
            "View property details, images, and rental information.",
            "Explore available accommodation options.",
            "User-friendly navigation and rental discovery experience.",
            "AI-assisted development to improve implementation efficiency.",
          ],
        },
        {
          heading: "My Contributions",
          points: [
            "Developed the native Android application.",
            "Implemented MVVM architecture for structured and maintainable code.",
            "Designed and developed application UI and navigation.",
            "Implemented property listing and accommodation browsing functionality.",
            "Used AI-powered development tools to assist with coding and problem-solving.",
          ],
        },
      ],
      tech: "Kotlin, Native Android, MVVM Architecture, Android SDK, AI-Assisted Development.",
    };
  }
  if (key.includes("rabita") || key.includes("raabta")) {
    return {
      title: "PTI Raabta – Political Membership & Engagement Application",
      meta: "Android Developer · Android",
      summary:
        "PTI Raabta is a mobile application developed to connect Pakistan Tehreek-e-Insaf (PTI) members and supporters through a centralized digital platform. The application provides access to party updates, announcements, events, membership registration, and volunteer engagement.",
      sections: [
        {
          heading: "Key Features",
          points: [
            "Party news, updates, and official announcements.",
            "Membership and volunteer registration.",
            "Event and activity information.",
            "Push notifications for important updates.",
            "Centralized communication and member engagement.",
            "Location-based functionality and personal information management.",
          ],
        },
        {
          heading: "My Contribution",
          points: [
            "Contributed to Android application development and feature implementation.",
            "Integrated APIs to support dynamic content and application functionality.",
            "Implemented user interface components and app navigation.",
            "Worked on notification integration and application functionality.",
            "Contributed to delivering a reliable mobile experience for a large user base.",
          ],
        },
      ],
      tech: "Android, Java, Kotlin, REST APIs, Firebase, Push Notifications.",
      link: "https://play.google.com/store/apps/details?id=com.syntecx.pti",
      linkLabel: "View on Google Play",
    };
  }
  if (key.includes("auxio") || key.includes("auxo")) {
    return {
      title: "Auxo Asset – Enterprise Asset Tracking & Management Application",
      meta: "Android Developer (Maintenance & Bug Fixing) · Enterprise Asset Management",
      summary:
        "Auxo Asset is an enterprise asset tracking and monitoring solution developed by SyntecX Solutions in partnership with Telenor Pakistan. The platform enables organizations to digitally manage, track, verify, and monitor physical assets using mobile-based scanning and centralized management tools.",
      sections: [
        {
          heading: "Key Features",
          points: [
            "QR code, barcode, and NFC-based asset identification and tracking.",
            "Asset verification and location scanning through mobile devices.",
            "Offline data collection with synchronization when connectivity is restored.",
            "Asset status monitoring and scan history.",
            "Complaint and issue reporting.",
            "OTP-based authentication and secure access.",
            "Integration with centralized web dashboards and reporting systems.",
          ],
        },
        {
          heading: "My Contribution",
          points: [
            "Worked on maintaining and troubleshooting the Android application.",
            "Investigated and resolved reported application bugs and functional issues.",
            "Fixed UI-related issues and improved application stability.",
            "Assisted in resolving API integration and data synchronization issues.",
            "Tested application workflows to ensure reliable asset scanning and tracking functionality.",
            "Supported ongoing maintenance and improvements to the Android application.",
          ],
        },
      ],
      tech: "Android Development, Java/Kotlin, REST API Integration, QR/Barcode Scanning, NFC, Offline Data Synchronization, Mobile Application Debugging.",
    };
  }
  if (key.includes("lucky spinner") || key.includes("luckyspinner")) {
    return {
      title: "Lucky Spinner – Real-Time Contest & Rewards Application",
      meta: "Native Android Developer · MVVM + Clean Architecture",
      summary:
        "Lucky Spinner is a real-time contest and rewards application where users can join live contests, earn points by watching advertisements, participate in timed rounds, and compete for prizes.",
      sections: [
        {
          heading: "Key Features",
          points: [
            "User authentication and registration with 20 initial reward points.",
            "Dynamic contest listings and scheduling managed through the admin panel.",
            "Contest participation using reward points, direct joining, or QR code scanning.",
            "Reward points earned through Google AdMob rewarded ads and timed promotional video/image advertisements.",
            "Live video streaming with shareable QR codes for inviting other participants.",
            "Real-time contest rounds with 30-second countdowns and Red/Blue color selection.",
            "Live round results, score tracking, and final winner announcements.",
            "Automatic contest and round progression based on backend configurations.",
            "Real-time updates through Firebase Realtime Database and REST APIs.",
          ],
        },
        {
          heading: "My Contributions",
          points: [
            "Developed the native Android application using Kotlin.",
            "Implemented MVVM with Clean Architecture for maintainable and scalable code.",
            "Integrated Hilt for dependency injection.",
            "Integrated Firebase Realtime Database for live contest updates, round progress, and results.",
            "Integrated REST APIs for authentication, points management, contest participation, and backend-driven configurations.",
            "Implemented QR code generation and scanning, countdown timers, and contest workflows.",
            "Integrated Google AdMob rewarded ads and dynamic advertisement display.",
            "Implemented real-time UI updates and contest result handling.",
          ],
        },
      ],
      tech: "Kotlin, Native Android, MVVM, Clean Architecture, Hilt, Firebase Realtime Database, REST APIs, Google AdMob, QR Code Scanning, Video Streaming.",
    };
  }
  if (key.includes("kabamax") || key.includes("kabamex")) {
    return {
      title: "Kabamex – Logistics, Shipment Management & Marketplace Platform",
      meta: "Mobile Application Developer (Kotlin Multiplatform) · Android & iOS · Team Project",
      summary:
        "Kabamex is a multi-role logistics and marketplace application designed to simplify shipment management, cargo operations, transportation, warehouse coordination, and product discovery through a unified mobile platform. The application provides dedicated experiences for Merchants, Cargo Branches, Transporters, Warehouses, and Customers, allowing each user type to manage its operations through role-based functionality.",
      sections: [
        {
          heading: "Key Features",
          points: [
            "Multi-role authentication and role-based application workflows.",
            "Shipment creation, management, and delivery tracking.",
            "Merchant product catalogue with variants, stock, and pricing.",
            "Cargo branch shipment acceptance, rejection, and delivery assignment.",
            "Transporter delivery management and shipment status updates.",
            "Warehouse receiving, package verification, and inventory scanning.",
            "QR code generation and scanning for package identification and verification.",
            "Item-level shipment tracking and delivery progress.",
            "Customer marketplace with product search, favourites, and merchant contact.",
            "Push notifications for shipment and delivery status updates.",
            "Multiple authentication options, including OTP, email, and social sign-in.",
          ],
        },
        {
          heading: "My Contributions",
          points: [
            "Worked as a Kotlin Multiplatform Mobile Developer as part of the development team.",
            "Contributed to implementing and maintaining cross-platform mobile application features.",
            "Worked on role-based functionality and mobile application workflows.",
            "Contributed to shipment management and tracking features.",
            "Assisted with API integration and backend-driven data handling.",
            "Worked on mobile UI implementation and functional improvements.",
            "Collaborated with team members to deliver a consistent mobile experience across supported platforms.",
          ],
        },
      ],
      tech: "Kotlin, Kotlin Multiplatform (KMP), Compose Multiplatform, Android, iOS, REST APIs, QR Code Scanning, Mobile Authentication, Push Notifications.",
    };
  }
  if (key.includes("telenor") || key.includes("smart team")) {
    return {
      title: "Telenor Smart Team (TST) – Field Workforce Management Solution",
      meta: "Native Android · Field workforce",
      summary:
        "Worked on a workforce and field-staff management solution designed to streamline field operations and improve team coordination. The platform supports GPS-based staff tracking, geofencing, attendance management, task assignments, and operational reporting, enabling organizations to monitor and manage field teams efficiently.",
      sections: [
        {
          heading: "What the platform supports",
          points: [
            "GPS-based staff tracking",
            "Geofencing",
            "Attendance management",
            "Task assignments",
            "Operational reporting",
          ],
        },
      ],
    };
  }
  if (key.includes("taichi") || key.includes("tai chi") || key.includes("tai chai")) {
    return {
      title: "Tai Chi – Personalized Fitness & Workout Management Application",
      meta: "Mobile Application Developer · Android & iOS · Health & Fitness",
      summary:
        "Tai Chi is a personalized fitness and workout management application designed to help users maintain a healthy lifestyle through structured exercise routines and daily activity tracking. Workout plans and exercises are dynamically tailored based on users' profile information, fitness goals, and preferences.",
      sections: [
        {
          heading: "Key Features",
          points: [
            "Personalized workout plans based on user profile information and fitness goals.",
            "Scheduled workout routines with different exercise programs.",
            "Video-guided exercises with instructions and demonstrations.",
            "Interactive workout sessions with timers and real-time progress tracking.",
            "Premium workout plans and subscription-based access.",
            "Guided breathing exercises and breath control.",
            "Daily water intake tracking and hydration reminders.",
            "Step counting and estimated calories-burned tracking.",
            "Google Fit integration for fitness and activity data synchronization.",
            "Workout history and progress monitoring.",
          ],
        },
        {
          heading: "My Contributions",
          points: [
            "Contributed to mobile application development and feature implementation.",
            "Worked on personalized workout and exercise scheduling functionality.",
            "Implemented video-guided workout experiences and session progress tracking.",
            "Contributed to fitness activity tracking and Google Fit integration.",
            "Worked on subscription and premium workout plan functionality.",
            "Implemented breathing exercises, water intake tracking, and other wellness features.",
            "Collaborated with the development team to improve application usability and functionality.",
          ],
        },
      ],
      tech: "Android, Kotlin, REST APIs, Google Fit, Video Playback, Fitness Tracking, In-App Purchases, Subscription Management.",
    };
  }
  if (key.includes("lokafy") && !key.includes("provider")) {
    return {
      title: "Lokafy – Single-Vendor E-Commerce & Shopping Application",
      meta: "Mobile Application Developer · Android · E-Commerce & Online Shopping",
      summary:
        "Lokafy is a single-vendor e-commerce mobile application that provides users with a convenient online shopping experience. Users can explore products across multiple categories, view detailed product information, manage their shopping carts, place orders, and track order progress in real time.",
      sections: [
        {
          heading: "Key Features",
          points: [
            "Browse products across multiple categories from a centralized store.",
            "View detailed product information and pricing.",
            "Add, update, and remove products from the shopping cart.",
            "Seamless checkout and order placement.",
            "Multiple payment options, including Cash on Delivery (COD) and Stripe card payments.",
            "Google Places integration for selecting delivery addresses and retrieving location details.",
            "Order history with complete order information.",
            "Real-time order status updates: Pending, Accepted, Ongoing, and Completed.",
            "Firebase Realtime Database integration for synchronizing order updates.",
            "Push notifications for new orders and order status changes.",
            "Submit ratings and feedback after successful order completion.",
          ],
        },
        {
          heading: "My Contributions",
          points: [
            "Contributed to developing the Android shopping application and its core features.",
            "Implemented product browsing, category navigation, and shopping cart functionality.",
            "Integrated checkout workflows with COD and Stripe payment options.",
            "Integrated Google Places services for delivery address selection.",
            "Implemented order history and real-time order status tracking.",
            "Integrated Firebase Realtime Database for live order synchronization.",
            "Implemented Firebase push notifications to keep users informed about order updates.",
            "Developed post-order feedback functionality.",
          ],
        },
      ],
      tech: "Android, Kotlin, Firebase Realtime Database, Firebase Cloud Messaging (FCM), REST APIs, Stripe Payment Gateway, Google Places API, Google Maps Services.",
    };
  }
  if (key.includes("tempsap") || key.includes("tempex")) {
    return {
      title: "Tempex – Cooling Management & Service Portal Application",
      meta: "Flutter Mobile Application Developer · Android & iOS · BLoC",
      summary:
        "Tempex is a cooling management and service portal mobile application designed to provide users with a streamlined interface for accessing cooling-related services and managing their interactions through a mobile platform. The application UI was implemented based on the provided Figma designs, focusing on a consistent user experience, maintainable architecture, and structured state management.",
      sections: [
        {
          heading: "Key Development Highlights",
          points: [
            "Implemented mobile application interfaces based on Figma UI/UX designs.",
            "Developed reusable Flutter widgets and responsive layouts.",
            "Applied BLoC architecture for structured business logic and state management.",
            "Organized application functionality into maintainable and reusable components.",
            "Implemented reactive UI updates based on application states and user interactions.",
            "Focused on clean code, maintainability, and consistent UI behavior across screens.",
          ],
        },
        {
          heading: "My Contributions",
          points: [
            "Developed the mobile application using Flutter and Dart.",
            "Translated Figma designs into functional mobile interfaces.",
            "Implemented BLoC architecture for state management.",
            "Developed reusable UI components and application screens.",
            "Integrated application functionality with the relevant data and business logic.",
          ],
        },
      ],
      tech: "Flutter, Dart, BLoC, Figma, Responsive UI Development.",
    };
  }
  if (key.includes("urbanmop") || key.includes("urban mop")) {
    const partner = key.includes("store") || key.includes("partner") || key.includes("vendor");
    if (partner) {
      return {
        title: "UrbanMop Partner – Service Provider & Order Management Application",
        meta: "Mobile Application Developer · DXB APPS · Android",
        summary:
          "UrbanMop Partner is the service-provider application connected to the UrbanMop customer platform. It enables service partners and vendors to access and accept customer orders for different home maintenance and cleaning services across the UAE. The application supports providers offering services such as cleaning, pest control, handyman work, AC cleaning, laundry, painting, carpentry, and other maintenance solutions.",
        sections: [
          {
            heading: "My Contributions",
            points: [
              "Converted Figma UI designs into functional mobile application screens.",
              "Developed application interfaces and reusable UI components.",
              "Integrated backend APIs to connect the application with server-side services.",
              "Implemented UI functionality in collaboration with the DXB APPS development team.",
              "Contributed to application improvements and integration work.",
            ],
          },
          {
            heading: "Key Platform Features",
            points: [
              "Access customer service requests and orders.",
              "Review and accept incoming service orders.",
              "Support multiple home-service and maintenance categories.",
              "Connect service providers with customers through the UrbanMop platform.",
            ],
          },
        ],
        link: "https://play.google.com/store/apps/details?id=com.urbanmop.vendor&hl=en",
        linkLabel: "View on Google Play",
      };
    }
    return {
      title: "UrbanMop – On-Demand Home Services Application",
      meta: "Mobile Application Developer · DXB APPS · Android",
      summary:
        "UrbanMop is a UAE-based home-services booking application that connects customers with professional service providers for residential and commercial maintenance needs. The platform offers services including deep cleaning, general cleaning, disinfection, pest control, handyman services, water tank cleaning, AC cleaning, laundry, painting, and carpentry.",
      sections: [
        {
          heading: "My Contributions",
          points: [
            "Converted Figma designs into responsive and user-friendly mobile application interfaces.",
            "Implemented application screens and UI components based on the approved designs.",
            "Integrated REST APIs to connect application features with backend services.",
            "Worked with the development team to implement and refine application functionality.",
            "Supported UI improvements, API integration, and overall application development.",
          ],
        },
        {
          heading: "Key Platform Features",
          points: [
            "Browse and access multiple home-service categories.",
            "Discover services for residential and commercial properties.",
            "Book professional home maintenance and cleaning services.",
            "Access a range of home and business maintenance solutions.",
          ],
        },
      ],
      link: "https://play.google.com/store/apps/details?id=com.urbanmop&hl=en",
      linkLabel: "View on Google Play",
    };
  }
  if (key.includes("concierge")) {
    const provider = key.includes("store") || key.includes("provider");
    return {
      title: provider ? "La Concierge – Provider App" : "La Concierge – UAE Super App",
      meta: "Android Application Developer · DXB APPS · Customer App & Service Provider App",
      summary:
        "La Concierge is a UAE-based multi-service platform that connects customers with a wide range of on-demand lifestyle and home services. The platform includes a customer-facing super app for discovering and booking services and a dedicated provider application for managing service requests and orders.",
      sections: [
        {
          heading: "My Contributions",
          points: [
            "Contributed to the development of both the La Concierge Customer App and Provider App as part of the DXB APPS development team.",
            "Translated Figma designs into responsive, user-friendly Android interfaces.",
            "Implemented application screens and UI components based on the provided designs.",
            "Integrated REST APIs to connect application interfaces with backend services.",
            "Worked on customer-side and provider-side application workflows.",
            "Collaborated with the development team to deliver features and maintain application functionality.",
          ],
        },
      ],
      tech: "Android Development, Figma, REST API Integration.",
      linksHeading: "Project Links",
      links: [
        {
          href: "https://play.google.com/store/apps/details?id=com.dxb.laconcierge",
          label: "La Concierge – UAE Super App",
        },
        {
          href: "https://play.google.com/store/apps/details?id=com.leconcierge.provider",
          label: "La Concierge – Provider App",
        },
      ],
    };
  }
  const long = LONG[category] || category;
  return {
    summary: `${title} is a ${long} project, structured with MVVM.`,
    points: [long, "MVVM architecture", "AI used while building the project"],
  };
}

function show(name) {
  const html = window.PORTFOLIO_SECTIONS[name];
  const current = document.getElementById("section-root");
  if (!html || !current) return;
  const dialog = document.getElementById("project-dialog");
  if (dialog?.open) dialog.close();
  current.outerHTML = html;
  const next = document.querySelector("article.vc-article");
  next.id = "section-root";
  document.title = TITLES[name];
  navButtons.forEach((button) => {
    const active = button.textContent.trim() === name;
    button.classList.toggle("is-active", active);
    if (active) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
  if (location.hash !== `#${name.toLowerCase()}`) {
    history.replaceState(null, "", `#${name.toLowerCase()}`);
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function fillList(list, points) {
  const items = points || [];
  list.replaceChildren(
    ...items.map((point) => {
      const item = document.createElement("li");
      item.textContent = point;
      return item;
    })
  );
  list.hidden = items.length === 0;
}

function openProject(button) {
  const title = button.querySelector("h3")?.textContent.trim() || "Project";
  const category = button.querySelector("p")?.textContent.trim() || "";
  const info = details(title, category);
  document.getElementById("dialog-title").textContent = info.title || title;
  const meta = document.getElementById("dialog-meta");
  meta.textContent = info.meta || "";
  meta.hidden = !info.meta;
  const summary = document.getElementById("dialog-summary");
  summary.textContent = info.summary || "";
  summary.hidden = !info.summary;
  const sections = document.getElementById("dialog-sections");
  sections.replaceChildren();
  (info.sections || []).forEach((section) => {
    const heading = document.createElement("h4");
    heading.textContent = section.heading;
    const list = document.createElement("ul");
    fillList(list, section.points);
    sections.append(heading, list);
  });
  fillList(document.getElementById("dialog-points"), info.points);
  const tech = document.getElementById("dialog-tech");
  tech.textContent = info.tech ? `Technologies: ${info.tech}` : "";
  tech.hidden = !info.tech;
  const linkWrap = document.getElementById("dialog-link-wrap");
  const links = info.links || (info.link ? [{ href: info.link, label: info.linkLabel || info.link }] : []);
  linkWrap.replaceChildren();
  if (links.length && info.linksHeading) {
    const label = document.createElement("span");
    label.className = "vc-dialog-link-label";
    label.textContent = info.linksHeading;
    linkWrap.append(label);
  }
  links.forEach((item) => {
    const anchor = document.createElement("a");
    anchor.href = item.href;
    anchor.target = "_blank";
    anchor.rel = "noreferrer";
    anchor.textContent = item.label || item.href;
    linkWrap.append(anchor);
  });
  linkWrap.hidden = links.length === 0;
  const dialog = document.getElementById("project-dialog");
  dialog.showModal();
  dialog.querySelector(".vc-modal-body")?.scrollTo(0, 0);
}

document.getElementById("dialog-close")?.addEventListener("click", () => {
  document.getElementById("project-dialog")?.close();
});

function applyPortfolioFilter() {
  const article = document.getElementById("section-root");
  if (!article || article.getAttribute("aria-labelledby") !== "portfolio-title") return;
  const query = (article.querySelector("#project-search")?.value || "").trim().toLowerCase();
  const category =
    article.querySelector("#project-filter")?.value ||
    article.querySelector(".vc-filters button.is-active")?.textContent.trim() ||
    "All";
  let visible = 0;
  article.querySelectorAll(".vc-project").forEach((card) => {
    const title = card.querySelector("h3")?.textContent.toLowerCase() || "";
    const cardCategory = card.querySelector("p")?.textContent.trim() || "";
    const match =
      (category === "All" || cardCategory === category) &&
      (!query || title.includes(query));
    card.classList.toggle("is-hidden", !match);
    if (match) visible += 1;
  });
  const count = article.querySelector(".vc-count");
  if (count) count.textContent = `${visible} project${visible === 1 ? "" : "s"}`;
}

function fieldError(label, message) {
  let error = label.querySelector(".vc-error");
  if (!message) {
    error?.remove();
    label.querySelector("input, textarea")?.setAttribute("aria-invalid", "false");
    return;
  }
  if (!error) {
    error = document.createElement("p");
    error.className = "vc-error";
    label.append(error);
  }
  error.textContent = message;
  label.querySelector("input, textarea")?.setAttribute("aria-invalid", "true");
}

document.querySelector(".vc-navbar").addEventListener("click", (event) => {
  const button = event.target.closest(".vc-nav-link");
  if (!button) return;
  show(button.textContent.trim());
});

document.querySelector(".vc-topbar-contact")?.addEventListener("click", () => show("Contact"));

document.querySelector(".vc-more")?.addEventListener("click", () => {
  const sidebar = document.querySelector(".vc-sidebar");
  const open = sidebar.classList.toggle("is-open");
  const button = document.querySelector(".vc-more");
  button.setAttribute("aria-expanded", String(open));
  button.querySelector(".vc-more-label").textContent = open ? "Hide contacts" : "Show contacts";
});

document.querySelector(".vc-content").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button || button.classList.contains("vc-nav-link")) return;
  const label = button.textContent.trim();
  if (label === "View selected work" || label === "All 50 projects") {
    show("Portfolio");
    return;
  }
  if (label === "Start a conversation" || label === "Contact" || label === "Hire Me") {
    show("Contact");
    return;
  }
  if (button.classList.contains("vc-project")) {
    openProject(button);
    return;
  }
  if (button.closest(".vc-filters")) {
    const article = document.getElementById("section-root");
    article.querySelectorAll(".vc-filters button").forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    const select = article.querySelector("#project-filter");
    if (select) select.value = label;
    applyPortfolioFilter();
  }
});

document.querySelector(".vc-content").addEventListener("input", (event) => {
  if (event.target.id === "project-search") applyPortfolioFilter();
});

document.querySelector(".vc-content").addEventListener("change", (event) => {
  if (event.target.id !== "project-filter") return;
  const article = document.getElementById("section-root");
  article.querySelectorAll(".vc-filters button").forEach((item) => {
    const active = item.textContent.trim() === event.target.value;
    item.classList.toggle("is-active", active);
    item.setAttribute("aria-pressed", String(active));
  });
  applyPortfolioFilter();
});

document.querySelector(".vc-content").addEventListener("submit", (event) => {
  const form = event.target;
  if (!form.classList.contains("vc-form")) return;
  event.preventDefault();
  const name = form.querySelector('input[autocomplete="name"]');
  const email = form.querySelector('input[type="email"]');
  const message = form.querySelector("textarea");
  const nameLabel = name.closest("label");
  const emailLabel = email.closest("label");
  const messageLabel = message.closest("label");
  const nameError = name.value.trim().length < 2 ? "Add your name." : "";
  const emailError = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())
    ? ""
    : "Enter a valid email so I know who to reply to.";
  const messageError =
    message.value.trim().length < 12 ? "Write a short note — at least a sentence." : "";
  fieldError(nameLabel, nameError);
  fieldError(emailLabel, emailError);
  fieldError(messageLabel, messageError);
  if (nameError || emailError || messageError) return;
  const subject = encodeURIComponent(`Portfolio inquiry from ${name.value.trim()}`);
  const body = encodeURIComponent(
    `${message.value.trim()}\n\nFrom: ${name.value.trim()} <${email.value.trim()}>`
  );
  const status = form.querySelector(".vc-status");
  if (status) status.textContent = "Opening your email app…";
  window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
});

const initial = (location.hash || "#home").slice(1);
const start = ["home", "resume", "portfolio", "contact"].includes(initial)
  ? initial[0].toUpperCase() + initial.slice(1)
  : "Home";
show(start);
