import {
  Activity,
  Award,
  BadgeCheck,
  Brain,
  CandlestickChart,
  Clock,
  Eye,
  Landmark,
  Layers,
  ListChecks,
  MonitorPlay,
  Newspaper,
  Scale,
  TrendingUp,
  UserRound,
} from "lucide-react";

export const brand = {
  name: "Elite Forex Institution",
  tagline: "Master the markets with precision",
  owner: "Muhammad Asad",
  title: "Trading Mentor & Market Analyst",
  email: "eliteforexinstitution@gmail.com",
  phone: "+92-334-4446154",
  whatsapp: "+923344446154",
  location: "Askari Corporate Tower, Liberty Roundabout, Main Boulevard, Gulberg III, Lahore",
  mapUrl: "https://maps.app.goo.gl/YHYXx7edLhnTd4jT9",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Askari%20Corporate%20Tower%2C%20Liberty%20Roundabout%20Main%20Boulevard%2C%20Block%20D1%20Gulberg%20III%2C%20Lahore%2054660",
  homeVideo: {
    // A video file in the public folder, such as "/home-video.mp4". It then plays on the page without TikTok.
    file: "",
    id: "7711353530518342930",
    title: "What is forex trading?",
    url: "https://www.tiktok.com/@eliteforexinstitute/video/7711353530518342930",
  },
  youtube: "https://youtube.com/@eliteforexinstitute-d5v?si=V1mLHR7LILYHhAMj",
  instagram: "https://www.instagram.com/eliteforexinstitute?igsh=bWQwMzNpZXNqbGE1",
  linkedin: "https://www.linkedin.com/company/elite-forex-institute/",
  disclaimer:
    "Elite Forex Institution provides educational services only and does not offer financial, investment, or trading advice. Forex trading involves substantial risk, and past performance is not indicative of future results. We do not guarantee profits. Users are fully responsible for their trading decisions.",
};

export const services = [
  { icon: Activity, title: "Real Analysis", description: "Live market analysis and real-time trade setups shared with students." },
  { icon: Newspaper, title: "Fundamental Analysis", description: "Understand economic events and news that drive market movements." },
  { icon: CandlestickChart, title: "Complete Price Action", description: "Master reading charts without indicators using pure price movements." },
  { icon: Layers, title: "Supply & Demand", description: "Identify key supply and demand zones to trade with institutional flow." },
  { icon: Landmark, title: "Smart Money Concept", description: "Trade alongside institutions using smart money trading strategies." },
  { icon: TrendingUp, title: "Structure Based Trading", description: "Understand market structure to identify trend direction and reversals." },
  { icon: Brain, title: "Trading Psychology", description: "Build the right mindset, discipline, and emotional control for trading." },
  { icon: ListChecks, title: "Proven Strategies", description: "Battle-tested strategies with a track record of consistent results." },
  { icon: MonitorPlay, title: "Real Account Trading", description: "Watch live trades executed on real accounts for authentic learning." },
  { icon: Clock, title: "Flexible Timings", description: "Multiple session times available to fit your daily schedule." },
  { icon: UserRound, title: "One to One Session", description: "Personalized coaching sessions tailored to your individual needs." },
  { icon: BadgeCheck, title: "Demo Class First", description: "Attend a demo class before regular classes start. If it is not right for you, ask for a refund before they begin." },
];

export const packages = [
  {
    name: "Group Session",
    originalPrice: "40,000",
    salePrice: "30,000",
    currency: "PKR",
    duration: "30 Days",
    timing: "4pm–5pm OR 6pm–7pm",
    timingType: "Fixed",
    featured: false,
    features: [
      "Basics of Trading",
      "Fundamental Analysis",
      "Technical Analysis",
      "Real Account Trading",
      "Risk Management",
      "Trading Psychology",
      "Trading Group Membership",
    ],
    cta: "Enroll Now",
  },
  {
    name: "Elite Group Session",
    originalPrice: "60,000",
    salePrice: "40,000",
    currency: "PKR",
    duration: "40 Days",
    timing: "12pm–7pm",
    timingType: "Flexible",
    featured: false,
    features: [
      "Basics of Trading",
      "Fundamental Analysis",
      "Technical Analysis",
      "Real Account Trading",
      "Risk Management",
      "Trading Psychology",
      "Trading Group Membership",
      "Direct CEO Support",
    ],
    cta: "Enroll Now",
  },
  {
    name: "Elite One-to-One Session",
    originalPrice: null,
    salePrice: null,
    currency: "PKR",
    duration: "40 Days",
    timing: "12pm–8pm",
    timingType: "Flexible",
    featured: true,
    features: [
      "Basics of Trading",
      "Fundamental Analysis",
      "Technical Analysis",
      "Real Account Trading",
      "Risk Management",
      "Trading Psychology",
      "Trading Group Membership",
      "One-to-One Session",
      "Direct CEO Support",
    ],
    cta: "Book Consultation",
  },
];

export const testimonials = [
  {
    name: "Ahmed Raza",
    location: "Lahore, Pakistan",
    avatar: "AR",
    rating: 5,
    text: "Elite Forex Institution completely transformed my understanding of the markets. Muhammad Asad's teaching style is clear, practical, and results-driven. Within 2 months I was consistently profitable.",
    course: "Elite Group Session",
  },
  {
    name: "Sara Khan",
    location: "Karachi, Pakistan",
    avatar: "SK",
    rating: 5,
    text: "I joined the One-to-One program and it was the best investment I made. The personalized attention and live trade analysis gave me confidence I never had before. Highly recommended!",
    course: "Elite One-to-One",
  },
  {
    name: "Usman Malik",
    location: "Islamabad, Pakistan",
    avatar: "UM",
    rating: 5,
    text: "The Smart Money Concept and Supply & Demand modules were eye-opening. I finally understand why price moves the way it does. The support from the team is outstanding.",
    course: "Group Session",
  },
  {
    name: "Fatima Zahra",
    location: "Faisalabad, Pakistan",
    avatar: "FZ",
    rating: 5,
    text: "Excellent course material and a very supportive mentor. The trading psychology sessions alone were worth it. My win rate has improved dramatically since joining.",
    course: "Elite Group Session",
  },
  {
    name: "Bilal Ahmed",
    location: "Multan, Pakistan",
    avatar: "BA",
    rating: 5,
    text: "Real account trading sessions are invaluable. Watching live trades helps you understand risk management in a way no book can teach. Worth every rupee.",
    course: "Elite One-to-One",
  },
  {
    name: "Zainab Hussain",
    location: "Lahore, Pakistan",
    avatar: "ZH",
    rating: 5,
    text: "The flexible timing was perfect for my work schedule. The group sessions are interactive and Muhammad Asad always ensures every student understands before moving forward.",
    course: "Elite Group Session",
  },
];

export const faqs = [
  {
    question: "What is Elite Forex Institution?",
    answer: "Elite Forex Institution is a premium forex education and trading mentorship platform based in Lahore, Pakistan. We provide structured courses, live market analysis, and one-on-one coaching to help individuals master forex trading.",
  },
  {
    question: "Who can join Elite Forex Institution?",
    answer: "Anyone with a passion for learning financial markets can join — whether you are a complete beginner or have some trading experience. Our courses are designed for all levels.",
  },
  {
    question: "Do I need prior trading experience?",
    answer: "No prior experience is required. Our Group Session starts from absolute fundamentals, covering everything you need to get started from scratch.",
  },
  {
    question: "What services do you offer?",
    answer: "We offer group trading sessions, elite group sessions, and personalized one-to-one mentorship. Our curriculum covers price action, smart money concepts, supply & demand, risk management, and trading psychology.",
  },
  {
    question: "What is a funded trading account?",
    answer: "A funded trading account is an account provided by a proprietary trading firm (prop firm) where you trade their capital after passing an evaluation. We guide students on how to qualify for these opportunities.",
  },
  {
    question: "How can I get a funded account?",
    answer: "Through our mentorship, you will develop the skills and consistency required to pass prop firm evaluations. We share strategies specifically effective for funded account challenges.",
  },
  {
    question: "What markets can I trade?",
    answer: "We focus primarily on Forex (currency pairs) including majors, minors, and exotics. We also cover Gold (XAUUSD), indices, and commodities as part of our advanced curriculum.",
  },
  {
    question: "What trading platforms do you support?",
    answer: "We primarily use MetaTrader 4 (MT4) and MetaTrader 5 (MT5), which are the industry standard platforms. Guidance is provided for both platforms.",
  },
  {
    question: "Is there any risk involved?",
    answer: "Yes. Forex trading involves significant financial risk. We emphasize risk management heavily in our courses. We are an educational institution and do not manage your funds.",
  },
  {
    question: "Do I need to invest my own money?",
    answer: "For the courses, you pay the course fee only. For live trading, you choose how much to invest. We recommend starting with a demo account and progressing to live trading only when you are consistently profitable.",
  },
  {
    question: "How do withdrawals work?",
    answer: "Withdrawals are part of your personal brokerage or prop firm account — Elite Forex Institution does not handle or manage any client funds. We educate you on how the process works.",
  },
  {
    question: "Do you provide training or mentorship?",
    answer: "Yes! Both group training and personalized one-to-one mentorship are available. Our mentor Muhammad Asad has over three years of hands-on forex market experience.",
  },
  {
    question: "Can I trade part-time?",
    answer: "Absolutely. Many of our students trade part-time alongside their jobs or studies. We offer flexible session timings specifically to accommodate different schedules.",
  },
  {
    question: "What makes Elite Forex Institution different?",
    answer: "We combine structured education with real account live trading, personalized mentorship, smart money concepts, and genuine after-course support. You can also attend a demo class before your regular classes begin.",
  },
  {
    question: "How can I get started?",
    answer: "Simply contact us via WhatsApp, email, or our contact form. We will walk you through the enrollment process and answer any questions you have about the right package for you.",
  },
  {
    question: "Is customer support available?",
    answer: "Yes. We aim to respond to all inquiries within 24 hours. You can reach us via WhatsApp, email, or through our social media channels.",
  },
  {
    question: "Can I get a refund?",
    answer: "Yes, after your demo class and before your regular classes start. Once regular classes have started, fees are non-refundable, both during the course and after it ends. The full policy is in our Terms & conditions.",
  },
  {
    question: "Do you guarantee profits?",
    answer: "No. We do not guarantee profits. Forex trading involves risk, and results vary by individual. We provide the best education and tools, but trading outcomes depend on your application, discipline, and market conditions.",
  },
];

export const highlights = [
  { number: "3+", label: "Years Experience" },
  { number: "500+", label: "Students Trained" },
  { number: "12+", label: "Course Modules" },
  { number: "100%", label: "Practical Learning" },
];

export const values = [
  {
    icon: Scale,
    title: "Integrity",
    description: "We teach with honesty and transparency, never overpromising results or misleading our students.",
  },
  {
    icon: Eye,
    title: "Transparency",
    description: "Live account trading, real results, and open communication — what you see is what you get.",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "We continuously refine our curriculum to deliver world-class forex education at every level.",
  },
];
