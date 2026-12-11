export type Course = {
  name: string;
  tag?: string;
  price: number;
  unit: string;
  description: string;
  points: string[];
};

export const courses: Course[] = [
  {
    name: "Car Driving (LMV)",
    tag: "Most popular",
    price: 4500,
    unit: "course",
    description:
      "10 days of daily car driving lessons in a dual-control sedan, covering reverse, parking and real Jodhpur traffic, with learner's licence help.",
    points: [
      "10 days · 45 minutes daily",
      "Dual-control sedan",
      "Reverse, parking & traffic",
      "Learner's licence help",
    ],
  },
  {
    name: "Two-Wheeler",
    price: 2000,
    unit: "course",
    description:
      "Scooter or motorcycle training over 7 days, covering balance, road rules and helmet safety.",
    points: [
      "Scooter or motorcycle",
      "7 days · 40 minutes daily",
      "Balance & road rules",
      "Helmet safety training",
    ],
  },
  {
    name: "Refresher Course",
    price: 2500,
    unit: "course",
    description:
      "Five days of fine-tuning for drivers who already know the basics, focused on highway confidence and tight parking.",
    points: [
      "Already know basics?",
      "5 days of fine-tuning",
      "Highway & city confidence",
      "Parking in tight spots",
    ],
  },
  {
    name: "Licence Assistance",
    price: 1500,
    unit: "service",
    description:
      "Learner's licence and permanent licence support, including medical form, RTO slot booking and test preparation.",
    points: [
      "Learner's licence (LL)",
      "Permanent licence (DL)",
      "Medical & form filling",
      "RTO slot booking",
    ],
  },
];

export type Faq = { question: string; answer: string };

export const faqs: Faq[] = [
  {
    question: "I have never touched a steering wheel. Will I manage?",
    answer:
      "Yes — most of our students start from absolute zero. The first class is only about seating position, pedals and steering control on an empty road. Cars have dual controls, so the trainer can brake or clutch at any moment.",
  },
  {
    question: "How many days does it take to learn car driving?",
    answer:
      "The LMV course is 10 days of daily practice, about 45 minutes each. If you need more time, extra classes can be added at a small per-class charge.",
  },
  {
    question: "Do you help with the learner's licence and permanent licence?",
    answer:
      "Yes. We fill the forms, book your RTO slot, guide the medical certificate and prepare you for the test. Government fees are paid directly at the RTO office.",
  },
  {
    question: "Can women learners get a female trainer?",
    answer:
      "Absolutely. We have women trainers and separate batches. Please mention it in the enquiry form and we will arrange the slot.",
  },
  {
    question: "What are the class timings?",
    answer:
      "We teach all seven days, from 7 AM to 7 PM. You choose a fixed daily slot — morning, afternoon or evening — and keep the same trainer throughout the course.",
  },
  {
    question: "Is pickup and drop available?",
    answer:
      "Yes, doorstep pickup is available for learners in and around Jhalamand, Mandore and Pali Road areas. Share your location while enquiring and we will confirm.",
  },
];

export const reviews = [
  {
    quote:
      "I was terrified of traffic. Guruji never rushed me and within 10 days I was driving to my coaching class myself. Best decision.",
    name: "Anjali Sharma",
    role: "Student · Jhalamand",
  },
  {
    quote:
      "Clear fees, no extra charges, and they handled my learner's licence and DL appointment completely. Very honest people.",
    name: "Rohit Soni",
    role: "Sales Executive · Mandore Road",
  },
  {
    quote:
      "My wife and I joined together for car driving. The lady trainer was very patient with her. We both cleared the test first time.",
    name: "Mohan Lal Purohit",
    role: "Shop Owner · Shastri Nagar",
  },
];

export const steps = [
  {
    title: "Send an enquiry",
    text: "Call or WhatsApp us, or fill the form below. Tell us your preferred course and timing.",
  },
  {
    title: "Free trial class",
    text: "Sit in the car with the instructor once — free. See the teaching style before you pay anything.",
  },
  {
    title: "Daily practice",
    text: "Fixed slot with the same trainer. We record what you learned and plan the next class.",
  },
  {
    title: "Get your licence",
    text: "We prepare you for the RTO test and help with forms, slots and documents until the licence is in your hand.",
  },
];
