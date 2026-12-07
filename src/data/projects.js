import rentivaImg from "../assets/rentiva.webp";
import qaidaImg from "../assets/qaida.webp";
import nobleSalahImg from "../assets/noble_salah.webp";
import msdImg from "../assets/msd_project.jpg";
import pdfWorkshopImg from "../assets/pdf_workshop.webp";

// To add a project: drop a thumbnail in src/assets, import it above and add an
// entry here. Leave `live`, `github` or `playStore` as "" to hide that button.
// category: "Web" | "Mobile". `featured: true` makes a card full-width.
export const projects = [
  {
    title: "Rentiva",
    subtitle: "Rent management app",
    category: "Mobile",
    image: rentivaImg,
    description:
      "Offline-first Android/iOS app for landlords to manage houses, apartments and shops. Includes a bill wizard for electricity (separate, shared, mixed and whole-property metering), carry-forward of dues, TDS for shop rent, shareable PDF bills and receipts, and reports for collections, arrears and profit & loss.",
    tags: ["React Native", "Expo", "TypeScript", "SQLite", "Drizzle ORM", "Zustand", "i18next"],
    live: "https://rentiva.noble-wave.com/",
    playStore:
      "https://play.google.com/store/apps/details?id=com.noblewave.rentiva&hl=en_IN",
    github: "",
  },
  {
    title: "Qaida",
    subtitle: "Learning app for children",
    category: "Mobile",
    image: qaidaImg,
    description:
      "Letters and numbers learning app for children in Arabic, Urdu, Hindi and English, rebuilt from a legacy Angular app in Flutter (Web + Android). Features a game engine with mastery tracking, practice games, audio and text-to-speech, a voice recording studio and a parents area with per-child progress.",
    tags: ["Flutter", "Dart", "Riverpod", "Drift (SQLite)", "go_router", "AI-assisted Dev"],
    live: "https://qaida.noble-wave.com/learn",
    playStore: "",
    github: "",
  },
  {
    title: "Noble Salah",
    subtitle: "Islamic mobile app",
    category: "Mobile",
    image: nobleSalahImg,
    description:
      "Feature-rich Islamic app with real-time prayer timings and Athan notifications based on location and time zone. Includes Quran reading and audio, Qibla compass, Tasbih counter, prayer tracker, Hijri calendar, multilingual support and a statistics dashboard.",
    tags: ["Flutter", "Dart", "SQLite (Drift)", "Location Services", "Notifications"],
    live: "https://salah.noble-wave.com/",
    playStore:
      "https://play.google.com/store/apps/details?id=com.noblewave.noblesalah",
    github: "",
  },
  {
    title: "MetalWorks Detailing",
    subtitle: "Company website",
    category: "Web",
    image: msdImg,
    description:
      "Corporate website for a structural steel detailing company, with a hero slider and dedicated pages for services, projects, samples and contact.",
    tags: ["React.js", "Responsive UI"],
    live: "",
    playStore: "",
    github: "https://github.com/rehanraza8090/",
  },
  {
    title: "PDF Workspace",
    subtitle: "Online PDF and image tools",
    category: "Web",
    image: pdfWorkshopImg,
    featured: true,
    description:
      "Browser-based PDF and image toolkit that runs entirely on your own device. Merge, edit, sign and OCR PDFs, and compress, resize and convert pictures, with no account, no upload and no watermarks.",
    tags: ["Web App", "PDF Tools", "OCR", "Image Processing", "Privacy-first"],
    live: "https://pdf-workshop.noble-wave.com/",
    playStore: "",
    github: "",
  },
];
