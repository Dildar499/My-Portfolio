import mongoose from "mongoose";

const FeatureSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      default: "",
      trim: true,
    },
    description: {
      type: String,
      default: "",
      trim: true,
    },
  },
  { _id: false },
);
const AboutDetailSchema = new mongoose.Schema(
  {
    label: { type: String, default: "", trim: true },
    value: { type: String, default: "", trim: true },
  },
  { _id: false },
);

const AboutStatSchema = new mongoose.Schema(
  {
    target: { type: Number, default: 0 },
    suffix: { type: String, default: "", trim: true },
    title: { type: String, default: "", trim: true },
    compact: { type: Boolean, default: false },
  },
  { _id: false },
);

const AboutSchema = new mongoose.Schema(
  {
    heading: { type: String, default: "About Me", trim: true },
    titleLine1: {
      type: String,
      default: "A Passionate Developer Who",
      trim: true,
    },
    titleLine2: { type: String, default: "Loves to Code", trim: true },
    image: { type: String, default: "/pic.png", trim: true },
    imageAlt: { type: String, default: "Dildar Hussain", trim: true },
    description: {
      type: String,
      default:
        "I’m Dildar Hussain, a Computer Science graduate from Khwaja Fareed University of Engineering and IT, where I studied from 2020 to 2024. I’m interested in frontend and software development, and I enjoy building responsive websites using JSON, CSS, JavaScript, React, and Bootstrap. I’m always learning and looking for opportunities to grow as a developer.",
      trim: true,
    },
    details: {
      type: [AboutDetailSchema],
      default: [
        { label: "Name", value: "Dildar Hussain" },
        { label: "Email", value: "webtect754@gmail.com" },
        { label: "Phone", value: "+92 326 650403 5" },
        { label: "Address", value: "Azaan City, Sahiwal" },
        { label: "Degree", value: "Bachelor's" },
        { label: "Freelance", value: "Available" },
      ],
    },
    buttonText: { type: String, default: "Download CV", trim: true },
    cvLink: { type: String, default: "/cv.pdf", trim: true },
    stats: {
      type: [AboutStatSchema],
      default: [
        { target: 50, suffix: "+", title: "Digital Products" },
        { target: 60, suffix: "+", title: "Direct Clients" },
        { target: 100, suffix: "+", title: "Total Projects", compact: true },
        { target: 80, suffix: "+", title: "Awards Win" },
      ],
    },
  },
  { _id: false },
);
const SkillItemSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      default: "",
      trim: true,
    },
    percentage: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
  },
  { _id: false },
);

const SkillsSchema = new mongoose.Schema(
  {
    heading: {
      type: String,
      default: "Skills",
      trim: true,
    },
    titleLine1: {
      type: String,
      default: "I Work Hard to Improve My Skills",
      trim: true,
    },
    titleLine2: {
      type: String,
      default: "Regularly",
      trim: true,
    },
    items: {
      type: [SkillItemSchema],
      default: [
        { name: "HTML", percentage: 100 },
        { name: "CSS", percentage: 95 },
        { name: "Bootstrap", percentage: 85 },
        { name: "JavaScript", percentage: 90 },
        { name: "JSON", percentage: 85 },
        { name: "React", percentage: 90 },
      ],
    },
  },
  { _id: false },
);
const ServiceCardSchema = new mongoose.Schema(
  {
    title: { type: String, default: "", trim: true },
    description: { type: String, default: "", trim: true },
  },
  { _id: false },
);

const TimelineItemSchema = new mongoose.Schema(
  {
    title: { type: String, default: "", trim: true },
    organization: { type: String, default: "", trim: true },
    period: { type: String, default: "", trim: true },
    description: { type: String, default: "", trim: true },
  },
  { _id: false },
);

const ServicesPageSchema = new mongoose.Schema(
  {
    heading: { type: String, default: "Services", trim: true },
    title: {
      type: String,
      default: "What I Do for My Clients",
      trim: true,
    },
    cards: {
      type: [ServiceCardSchema],
      default: [
        {
          title: "Web Design",
          description:
            "I design clean, responsive websites that help businesses present themselves professionally online. I focus on clear layouts, easy navigation, and designs that work smoothly on phones, tablets, and computers.",
        },
        {
          title: "Graphic Design",
          description:
            "I create clear, eye-catching graphics that help your brand communicate with clients. I focus on thoughtful layouts, consistent colors, and designs suited to your needs.",
        },
        {
          title: "Digital Marketing",
          description:
            "I help businesses promote their products and services online with clear, engaging content and a consistent brand presence.",
        },
        {
          title: "Photography",
          description:
            "I capture polished photos that help people, products, and brands make a strong impression. I focus on thoughtful composition, lighting, and edits that fit the intended use.",
        },
        {
          title: "Consultancy",
          description:
            "I help clients plan their websites and digital projects by discussing their goals, reviewing their ideas, and recommending practical next steps.",
        },
        {
          title: "Web Development",
          description:
            "build responsive websites that work smoothly across phones, tablets, and computers. I focus on clean layouts, easy navigation, and reliable functionality to help bring your ideas online.",
        },
      ],
    },
    experienceHeading: { type: String, default: "Experience", trim: true },
    experienceTitle: {
      type: String,
      default: "I Worked for Some Companies",
      trim: true,
    },
    experienceItems: {
      type: [TimelineItemSchema],
      default: [
        {
          title: "Frontend Web Developer",
          organization: "Devicon Software House",
          period: "22, Sept, 2023 - 2, June, 2024",
          description:
            "Doing my job as a frontend developer in React Js in Devicon Software House.",
        },
        {
          title: "MERN Developer",
          organization: "Uni Web Solutions",
          period: "31, October, 2026 - currently Working",
          description:
            "Doing job as a MERN Stack Developer in Uni-Web Solutions.",
        },
      ],
    },
    educationHeading: { type: String, default: "Education", trim: true },
    educationItems: {
      type: [TimelineItemSchema],
      default: [
        {
          title: "BS Computer Science",
          organization: "Khwaja Fareed University of Engineering and IT",
          period: "2020–2024",
          description:
            "Web Programming, Java (OOP), C++, C# and many other programming languages. Last semester completed my Final Year Project (Loan Approval Prediction Portal Using AI).",
        },
        {
          title: "FSc (Pre-Engineering)",
          organization: "Govt. Postgraduate (Boys) College, Muzaffargarh",
          period: "2018–2020",
          description:
            "My major subjects in Pre-Engineering are Mathematics, Chemistry, and Physics.",
        },
      ],
    },
  },
  { _id: false },
);
const ContactSchema = new mongoose.Schema(
  {
    heading: {
      type: String,
      default: "I Want To Hear From You",
      trim: true,
    },
    address: {
      type: String,
      default: "Azaan City, Sahiwal",
      trim: true,
    },
    addressLink: {
      type: String,
      default: "https://maps.app.goo.gl/aeCFerfHN9EBR9DeA",
      trim: true,
    },
    email: {
      type: String,
      default: "webtech754@gmail.com",
      trim: true,
    },
    whatsapp: {
      type: String,
      default: "+92-326650403-5",
      trim: true,
    },
    whatsappLink: {
      type: String,
      default: "https://wa.me/923266504035",
      trim: true,
    },
  },
  { _id: false },
);

const HomePageContentSchema = new mongoose.Schema(
  {
    greeting: {
      type: String,
      default: "Hi! I'm",
      trim: true,
    },
    name: {
      type: String,
      default: "Dildar Hussain",
      trim: true,
    },
    role: {
      type: String,
      default: "Frontend Developer | React Developer",
      trim: true,
    },
    image: {
      type: String,
      default: "/pic.png",
      trim: true,
    },
    buttonText: {
      type: String,
      default: "View My Work",
      trim: true,
    },
    buttonLink: {
      type: String,
      default: "/services",
      trim: true,
    },
    features: {
      type: [FeatureSchema],
      default: [
        {
          title: "Deepar Skillset",
          description:
            "Kobita tumi sopno charini hodsye ersest labo met, consectetur addsipi ctetur adipisicing eod tempor",
        },
        {
          title: "Creative Work",
          description:
            "Kobita tumi sopno charini hodsye ersest labo met, consectetur addsipi ctetur adipisicing eod tempor",
        },
        {
          title: "Strong Dedication",
          description:
            "Kobita tumi sopno charini hodsye ersest labo met, consectetur addsipi ctetur adipisicing eod tempor",
        },
      ],
    },
    about: {
      type: AboutSchema,
      default: () => ({}),
    },
    skills: {
      type: SkillsSchema,
      default: () => ({}),
    },
    servicesPage: {
      type: ServicesPageSchema,
      default: () => ({}),
    },
    contact: {
      type: ContactSchema,
      default: () => ({}),
    },
  },
  { timestamps: true },
);

const HomePageContent = mongoose.model(
  "HomePageContent",
  HomePageContentSchema,
);

export default HomePageContent;
