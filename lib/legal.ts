import { site } from "@/lib/site";

export type LegalSection = {
  id: string;
  title: string;
  body: string[];
  list?: string[];
};

export type LegalDoc = {
  slug: string;
  title: string;
  navLabel: string;
  description: string;
  updated: string;
  updatedISO: string;
  intro: string;
  sections: LegalSection[];
};

const updatedISO = "2026-12-11";
const updated = "11 December 2026";

const contactLine = `${site.name}, ${site.address.full}. Phone / WhatsApp: ${site.phoneDisplay}. Email: ${site.email}.`;

export const terms: LegalDoc = {
  slug: "/terms",
  title: "Terms & Conditions",
  navLabel: "Terms",
  description:
    "The rules for joining a car or two-wheeler course at Shiv Shakti Driving School, Jodhpur — fees, scheduling, safety and licence assistance.",
  updated,
  updatedISO,
  intro: `These terms govern your use of this website and any training, trial class or licence assistance you book with ${site.name} at Jhalamand Circle, Jodhpur. By sending an enquiry or paying a course fee you agree to them.`,
  sections: [
    {
      id: "admissions",
      title: "Admissions and eligibility",
      body: [
        "Admission is confirmed only after we acknowledge your slot on WhatsApp or by phone. Filling the website form is an enquiry, not a confirmed booking.",
        "Learners must meet the legal age requirements for the licence they are applying for, and must hold a valid learner's licence before driving on public roads as part of training.",
      ],
      list: [
        "Car (LMV): 18 years or older.",
        "Two-wheeler up to 50cc without gear: 16 years or older, with a guardian's consent.",
        "Two-wheeler with gear: 18 years or older.",
        "Aadhaar or another address/identity proof accepted by the RTO.",
      ],
    },
    {
      id: "fees",
      title: "Fees and payments",
      body: [
        "Course fees are the amounts published in the Courses section of this website. They cover driving instruction, the training vehicle and our guidance with RTO paperwork.",
        "Government charges — learner's licence fee, permanent licence fee, medical certificate, test fees and any late or re-test charges — are paid by you directly to the RTO or the medical centre. They are not included in our course fee.",
        "We do not charge a registration fee. Any additional class beyond the course duration is billed separately at the rate quoted to you before the class.",
      ],
    },
    {
      id: "scheduling",
      title: "Trial class and scheduling",
      body: [
        "The first trial class is free of charge and carries no obligation to join. It is limited to one trial per learner.",
        "Course classes are scheduled in a fixed daily slot between 7:00 AM and 7:00 PM, all seven days, subject to trainer and vehicle availability.",
        "Please reach the pickup point or the school on time. Repeated late arrivals may shorten the practical driving time for that day.",
      ],
    },
    {
      id: "cancellation",
      title: "Cancellation, rescheduling and refunds",
      body: [
        "If you cancel before your course begins, you are entitled to a refund as described in our Refund & Cancellation Policy.",
        "To reschedule a class, inform us at least four hours in advance on WhatsApp or by phone. Classes cancelled with less notice may be counted as attended.",
        "After the course has started, refunds are limited as set out in the Refund & Cancellation Policy.",
      ],
    },
    {
      id: "learner-responsibilities",
      title: "Learner responsibilities",
      body: [
        "You agree to follow every safety instruction given by the trainer, to drive only when the trainer is present, and never to drive under the influence of alcohol or drugs.",
        "You are responsible for carrying a valid learner's licence and the documents required by the RTO, and for the accuracy of the details you give us.",
      ],
      list: [
        "Attend classes regularly; missed classes are not automatically replaced free of cost.",
        "Treat the training vehicle, trainer and other learners with respect.",
        "Do not attempt manoeuvres the trainer has not taught you.",
        "Inform us about any medical condition that may affect your driving.",
      ],
    },
    {
      id: "vehicle-and-damage",
      title: "Training vehicles and damage",
      body: [
        "Our cars carry dual controls and are maintained for learner use. Normal wear from training is our responsibility.",
        "If damage results from deliberately ignoring a trainer's instruction, driving without supervision, or using the vehicle outside the agreed class, the learner may be asked to bear the actual repair cost.",
      ],
    },
    {
      id: "licence-assistance",
      title: "Licence assistance and no guarantee",
      body: [
        "We help with learner's licence forms, RTO slot booking, medical guidance and test preparation. This is assistance — the licence itself is issued by the Regional Transport Office.",
        "We cannot guarantee a pass in the RTO test, a specific test date, or any outcome decided by a government authority. Government rules and fees may change without notice.",
      ],
    },
    {
      id: "liability",
      title: "Limitation of liability",
      body: [
        "Training is provided with reasonable care and skill. To the extent permitted by law, we are not liable for indirect losses, missed appointments, or delays caused by government offices, weather, traffic restrictions or events outside our control.",
        "Nothing in these terms limits your rights under applicable Indian consumer protection law.",
      ],
    },
    {
      id: "website-use",
      title: "Using this website",
      body: [
        "The content, photos and course details on this site belong to us and are provided for information. Do not copy or reuse them commercially without permission.",
        "Course prices, timings and availability may change; the details confirmed on WhatsApp or at the school at the time of admission apply.",
      ],
    },
    {
      id: "changes",
      title: "Changes to these terms",
      body: [
        "We may update these terms when our courses, fees or processes change. The latest version always appears on this page with the date it was last updated.",
        "These terms are governed by the laws of India, and disputes are subject to the jurisdiction of the courts at Jodhpur, Rajasthan.",
      ],
    },
    {
      id: "contact",
      title: "Contact us",
      body: [contactLine],
    },
  ],
};

export const privacy: LegalDoc = {
  slug: "/privacy",
  title: "Privacy Policy",
  navLabel: "Privacy",
  description:
    "How Shiv Shakti Driving School collects, uses and protects the name, phone number and course details you share through the enquiry form or WhatsApp.",
  updated,
  updatedISO,
  intro: `This policy explains what information ${site.name} collects when you enquire, book a trial class or join a course, and how we keep it safe. We collect only what we need to teach you and help with your licence.`,
  sections: [
    {
      id: "who-we-are",
      title: "Who we are",
      body: [
        `${site.name} is a driving school operating from ${site.address.full}, run by ${site.owner}. For any privacy question you can reach us on ${site.phoneDisplay} or at ${site.email}.`,
      ],
    },
    {
      id: "what-we-collect",
      title: "Information we collect",
      body: [
        "We collect the details you type into the enquiry form or send us on WhatsApp and by phone. We do not create accounts and we do not take payments on this website.",
      ],
      list: [
        "Your name and mobile number.",
        "The course and preferred class time you select.",
        "Any note you add, such as your experience level or a request for a female trainer.",
        "Documents you share for licence assistance (identity, address proof, medical certificate, photos) — only when you ask us to help with RTO paperwork.",
        "Basic technical information your browser sends when it loads the page, such as your device type and approximate location, kept by our hosting provider in standard server logs.",
      ],
    },
    {
      id: "how-we-use-it",
      title: "How we use your information",
      body: ["We use the information only for running the driving school."],
      list: [
        "To reply to your enquiry and confirm a trial class slot.",
        "To schedule classes, assign a trainer and manage attendance.",
        "To prepare and submit learner's licence or permanent licence forms when you ask us to.",
        "To send you updates about your course, such as a changed timing or a batch reminder.",
      ],
    },
    {
      id: "whatsapp",
      title: "WhatsApp and third-party services",
      body: [
        "The enquiry form does not send data to our server. When you press send, your phone opens WhatsApp with a pre-filled message that you can review and send yourself.",
        "Messages you send through WhatsApp are delivered through WhatsApp (Meta Platforms), which has its own privacy policy. We see and store the messages in the chat so we can answer you.",
        "The embedded Google Map on the contact section is loaded from Google and may set its own cookies or receive your IP address. We do not control Google's data practices.",
      ],
    },
    {
      id: "cookies",
      title: "Cookies and local storage",
      body: [
        "This website does not set advertising or analytics cookies, and we do not track you across other sites. The map embed and WhatsApp links are the only third-party elements on the page.",
      ],
    },
    {
      id: "sharing",
      title: "How we share information",
      body: [
        "We do not sell, rent or trade your details. We share them only when it is needed to deliver the service you asked for.",
      ],
      list: [
        "With the RTO or a medical centre, when you ask us to handle licence paperwork.",
        "With our trainers, so they can contact you about your class schedule.",
        "With a hosting or messaging provider that helps us run the site, limited to what they need to provide that service.",
        "With a government authority or court, if we are legally required to do so.",
      ],
    },
    {
      id: "retention",
      title: "How long we keep your details",
      body: [
        "Enquiries that do not become admissions are kept for up to 12 months so we can follow up. Learner records and licence documents are kept for the period required for RTO paperwork and our accounting, and then deleted or securely disposed of.",
      ],
    },
    {
      id: "security",
      title: "Keeping your information safe",
      body: [
        "We limit access to learner records to the owner and the trainers handling your course, keep paperwork in a locked office, and use a password-protected device for WhatsApp. No method of transmission is completely secure, so please share only what we need.",
      ],
    },
    {
      id: "your-rights",
      title: "Your rights",
      body: [
        `You can ask us to show you the details we hold, correct something that is wrong, or delete information we no longer need. Call or message ${site.phoneDisplay} or email ${site.email} and we will respond within a reasonable time.`,
        "Withdrawing consent for marketing messages is easy — tell us to stop and we will not send them again. We will still contact you about an active course or licence work you asked for.",
      ],
    },
    {
      id: "children",
      title: "Learners under 18",
      body: [
        "Learners aged 16 or 17 applying for a gearless two-wheeler licence need a parent or guardian's consent. We ask the guardian to provide the consent and contact details, and we address enquiries to them.",
      ],
    },
    {
      id: "changes",
      title: "Changes to this policy",
      body: [
        "If the way we handle information changes, we will update this page and the date shown above. Please check back when you share new details with us.",
      ],
    },
    {
      id: "contact",
      title: "Contact us",
      body: [contactLine],
    },
  ],
};

export const refund: LegalDoc = {
  slug: "/refund-policy",
  title: "Refund & Cancellation Policy",
  navLabel: "Refunds",
  description:
    "When and how Shiv Shakti Driving School, Jodhpur refunds course fees, reschedules classes and handles government RTO charges.",
  updated,
  updatedISO,
  intro: `We keep our fees simple and transparent. This policy explains what happens if you change your mind about a course, miss classes, or need to cancel. It applies to every course booked with ${site.name}.`,
  sections: [
    {
      id: "trial",
      title: "The free trial class",
      body: [
        "Your first trial class is free and you pay nothing to book it. If you decide not to join after the trial, simply tell us — there is nothing to cancel and nothing to pay.",
      ],
    },
    {
      id: "before-start",
      title: "Cancelling before the course starts",
      body: [
        "If you cancel before your first paid class, we refund the full course fee. If we have already paid or booked a government service on your behalf, such as a learner's licence slot or medical fee, that amount is deducted and the rest is refunded.",
        "Please cancel in writing on WhatsApp or by phone so we have a record of the date.",
      ],
    },
    {
      id: "after-start",
      title: "Cancelling after the course has started",
      body: [
        "Once training has begun, the fee for classes already taken is not refundable. Because trainers and vehicles are reserved for your slot, the following applies:",
      ],
      list: [
        "More than half the classes remaining: the unused portion is refunded after deducting a 10% administration charge.",
        "Half or fewer classes remaining: the unused portion can be credited towards a future course or transferred to a family member, but is not refunded in cash.",
        "Classes missed by the learner without notice are treated as attended.",
      ],
    },
    {
      id: "reschedule",
      title: "Rescheduling classes",
      body: [
        "Life happens. Tell us at least four hours before your class and we will move it to another slot at no charge, subject to availability.",
        "A course can be paused for up to 30 days for travel, illness or exams if you tell us in advance. After that, the remaining classes may be treated as expired.",
      ],
    },
    {
      id: "non-refundable",
      title: "Charges that cannot be refunded",
      body: [
        "These are paid to government or third parties on your behalf and are outside our control:",
      ],
      list: [
        "RTO learner's licence and permanent licence fees.",
        "Medical certificate fees.",
        "RTO test, re-test and slot booking charges.",
        "Any courier or document-handling cost already incurred.",
      ],
    },
    {
      id: "transfer",
      title: "Transferring your course",
      body: [
        "A paid course can be transferred once to a spouse, sibling, parent or child before the first paid class, at no charge. After classes have started, tell us and we will confirm what remains transferable.",
      ],
    },
    {
      id: "how-to-request",
      title: "How to request a refund",
      body: [
        `Message or call us on ${site.phoneDisplay} with your name, the course, the approximate date of payment and the reason for cancelling. You can also email ${site.email}.`,
        "We acknowledge requests within two working days. Approved refunds are returned to the same UPI, bank account or payment method used for the original payment within 7–10 working days.",
      ],
    },
    {
      id: "disputes",
      title: "If something is not right",
      body: [
        "If you are unhappy with a class, a trainer or a charge, speak to us first. We will review the matter with the owner, Shiv Prakash Gaur, and try to resolve it fairly — usually with a free replacement class where that is the right fix.",
        "This policy does not take away any right you have under the Consumer Protection Act, 2019 or other applicable Indian law.",
      ],
    },
    {
      id: "contact",
      title: "Contact us",
      body: [contactLine],
    },
  ],
};

export const legalDocs: LegalDoc[] = [terms, privacy, refund];

export function legalDocBySlug(slug: string) {
  return legalDocs.find((doc) => doc.slug === slug);
}
