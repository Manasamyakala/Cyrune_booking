export interface CookieAssistant {
  id: 'nila' | 'ori' | 'milo' | 'luma' | 'tavi';
  name: string;
  job: string;
  color: string;
  onDarkTint: string;
  onLightText: string;
  oneLine: string;
  detailLine: string;
  conversation: {
    channel: string;
    time: string;
    customerName: string;
    customerMessage: string;
    assistantDraft: string;
    ownerApprovalNote: string;
  };
}

export interface IndustryItem {
  id: string;
  name: string;
  example: string;
  leadCookie: CookieAssistant['id'];
  summary: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const BRAND = {
  name: 'Cyrune',
  legalName: 'Cyrune Creative',
  email: 'cyrunecreative.team1@gmail.com',
  phone: '9908221370',
  phoneHref: 'tel:+919908221370',
  domain: 'https://cyrunecreative.com',
  oneLiner:
    'A team of five AI assistants, called Cookies, that reply to every customer enquiry within about a minute, book appointments and follow up, while the owner stays in control from their phone.',
  hbrStat: {
    headline: '7× more likely',
    text: 'Companies that respond to an enquiry within an hour are nearly seven times more likely to qualify the lead than those that wait.',
    sourceLabel: 'Harvard Business Review — The Short Life of Online Leads',
    sourceUrl: 'https://hbr.org/2011/03/the-short-life-of-online-leads',
  },
} as const;

export const NAV_LINKS = [
  { label: 'How it works', to: '/how-it-works' },
  { label: 'The Cookies', to: '/cookies' },
  { label: 'Industries', to: '/industries' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'About', to: '/about' },
] as const;

export const COOKIES: CookieAssistant[] = [
  {
    id: 'nila',
    name: 'Nila',
    job: 'Enquiries',
    color: '#2FD4BD',
    onDarkTint: 'rgba(47, 212, 189, 0.14)',
    onLightText: '#0D7A6B',
    oneLine: 'Replies to every enquiry within about a minute and finds out what the customer needs',
    detailLine:
      'Whether a message arrives at 11 am or 9:47 pm, Nila greets the customer politely, asks the right clarifying question, and prepares a clear brief for you.',
    conversation: {
      channel: 'WhatsApp Enquiry',
      time: '9:47 pm',
      customerName: 'Ananya R.',
      customerMessage: 'Hi, do you have consultation slots available tomorrow evening for a dental check-up?',
      assistantDraft:
        'Good evening Ananya! Yes, we have evening consultation slots open tomorrow. Would 6:00 pm or 7:15 pm work better for you?',
      ownerApprovalNote: 'Approved on Telegram with 1 tap at 9:48 pm',
    },
  },
  {
    id: 'ori',
    name: 'Ori',
    job: 'Scheduling',
    color: '#62B6EA',
    onDarkTint: 'rgba(98, 182, 234, 0.14)',
    onLightText: '#146296',
    oneLine: 'Offers free slots, books the appointment and sends reminders',
    detailLine:
      'Ori shares open times that match your real calendar, confirms the booking once approved, and sends calm reminders so customers actually show up.',
    conversation: {
      channel: 'Appointment Booking',
      time: '10:04 pm',
      customerName: 'Rohan M.',
      customerMessage: '6:30 pm tomorrow works. Please confirm my haircut and beard trim.',
      assistantDraft:
        'You are booked for tomorrow at 6:30 pm with our senior stylist. I will send you a quick reminder two hours before your visit.',
      ownerApprovalNote: 'Slot reserved • Reminder scheduled for 4:30 pm',
    },
  },
  {
    id: 'milo',
    name: 'Milo',
    job: 'Follow-ups',
    color: '#E9C88F',
    onDarkTint: 'rgba(233, 200, 143, 0.15)',
    onLightText: '#85601E',
    oneLine: 'Checks in with quiet leads so no customer is forgotten',
    detailLine:
      'When a customer asks for details and goes quiet, Milo follows up gently at the right moment—never pushy, always helpful.',
    conversation: {
      channel: 'Lead Follow-up',
      time: '11:15 am',
      customerName: 'Vikram S.',
      customerMessage: 'Thanks for the showroom brochure on Tuesday, let me check with my family.',
      assistantDraft:
        'Hi Vikram, just checking in—would you like us to keep a test-drive or showroom visit slot open for you this weekend?',
      ownerApprovalNote: 'Owner tapped Approve • Customer booked Saturday 11 am',
    },
  },
  {
    id: 'luma',
    name: 'Luma',
    job: 'Customer care',
    color: '#E59BE6',
    onDarkTint: 'rgba(229, 155, 230, 0.14)',
    onLightText: '#863B88',
    oneLine: 'Answers questions and sends complaints straight to the owner',
    detailLine:
      'Luma handles everyday questions about timings, location, and services, and immediately escalates sensitive issues or complaints directly to you.',
    conversation: {
      channel: 'Customer Support',
      time: '2:18 pm',
      customerName: 'Meera K.',
      customerMessage: 'My AC technician has not arrived yet—the slot was for 2:00 pm.',
      assistantDraft:
        'I am very sorry for the wait, Meera. I have flagged this directly to our owner right now so we can share an exact arrival update within minutes.',
      ownerApprovalNote: 'Escalated immediately to owner on Telegram with Take over option',
    },
  },
  {
    id: 'tavi',
    name: 'Tavi',
    job: 'Operations',
    color: '#9D90F2',
    onDarkTint: 'rgba(157, 144, 242, 0.15)',
    onLightText: '#4F42A3',
    oneLine: 'Watches every Cookie, flags anything stuck and sends daily reports',
    detailLine:
      'Tavi keeps your whole team coordinated, alerts you if a conversation needs your attention, and sends one clean summary at the end of every day.',
    conversation: {
      channel: 'Daily Summary',
      time: '8:30 pm',
      customerName: 'Owner Daily Report',
      customerMessage: 'Daily summary for your business today',
      assistantDraft:
        'Today: 19 enquiries answered in under 1 minute, 7 appointments confirmed by Ori, 3 quiet leads followed up by Milo, 0 stuck conversations.',
      ownerApprovalNote: 'Delivered to owner on Telegram every evening',
    },
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'clinics',
    name: 'Clinics',
    example: 'Clinic: patient asks for an appointment at 10 pm, Ori books it.',
    leadCookie: 'ori',
    summary: 'Capture late-night patient enquiries, share doctor timings, and cut missed appointments with reminders.',
  },
  {
    id: 'salons',
    name: 'Salons',
    example: 'Salon: client asks for weekend availability while stylists are busy, Nila replies in a minute.',
    leadCookie: 'nila',
    summary: 'Answer service questions while your team is with clients and keep chairs filled across the week.',
  },
  {
    id: 'coaching',
    name: 'Coaching institutes',
    example: 'Coaching institute: parent asks about batch timings and fees, Nila collects details and books a counselling call.',
    leadCookie: 'milo',
    summary: 'Reply quickly during admission peaks and follow up with undecided parents before they join elsewhere.',
  },
  {
    id: 'real-estate',
    name: 'Real estate',
    example: 'Real estate: buyer enquires about a property listing on Sunday night, Ori schedules a site visit.',
    leadCookie: 'ori',
    summary: 'Respond first to high-intent property leads and confirm site visits with zero manual back-and-forth.',
  },
  {
    id: 'travel',
    name: 'Travel',
    example: 'Travel: family asks for a custom holiday itinerary, Nila gathers dates and budget in minutes.',
    leadCookie: 'nila',
    summary: 'Qualify trip dates, group size, and destinations immediately so enquiries turn into bookings.',
  },
  {
    id: 'showrooms',
    name: 'Showrooms',
    example: 'Showroom: customer checks stock availability and Milo follows up to book a visit.',
    leadCookie: 'milo',
    summary: 'Turn casual enquiries into confirmed showroom visits with polite, timely follow-ups.',
  },
  {
    id: 'home-services',
    name: 'Home services',
    example: 'Home services: homeowner messages about an urgent repair, Luma alerts the owner straight away.',
    leadCookie: 'luma',
    summary: 'Confirm job slots, handle urgent customer updates, and keep every technician schedule clear.',
  },
];

export const HOW_IT_WORKS_FAQ: FaqItem[] = [
  {
    question: 'Is my data safe?',
    answer:
      'Yes. Your business conversations and customer details belong strictly to your business. Nothing risky is sent without your approval, and we only collect what is needed to run your assistants.',
  },
  {
    question: 'Do I need technical skills?',
    answer:
      'None at all. Our team handles the full setup for your business. Once live, you manage everything from Telegram on your phone using simple Approve, Edit, or Take over taps.',
  },
  {
    question: 'Can I turn a Cookie off?',
    answer:
      'Yes. You stay in complete control. You can pause any Cookie, switch to manual replies, or take over any conversation yourself with one tap.',
  },
  {
    question: 'How fast do the Cookies reply to customers?',
    answer:
      'Nila and Ori acknowledge new enquiries within seconds, day or night. If a reply needs your confirmation first, your Telegram draft arrives immediately so customers never wait hours for an update.',
  },
  {
    question: 'What happens if a Cookie is not sure how to reply?',
    answer:
      'It never guesses on pricing, medical advice, or special promises. Whenever a question is outside what you approved, it holds the reply and pings you on Telegram with a suggested draft for your tap.',
  },
  {
    question: 'Can I start with just one or two Cookies?',
    answer:
      'Yes. Many owners begin with Nila for incoming enquiries and Ori for bookings and reminders, then switch on Milo, Luma, or Tavi as their workflow grows.',
  },
  {
    question: 'How does Luma handle unhappy customers or bad reviews?',
    answer:
      'Luma checks satisfaction quietly before anyone posts publicly. If a customer feels upset, she flags you privately right away with the full context so you can fix it before it becomes a public complaint.',
  },
  {
    question: 'How long does setup take for my business?',
    answer:
      'We set everything up with you on a short onboarding call—connecting your channels, calendar hours, and reply tone—so your Cookies are ready to assist without disrupting your daily routine.',
  },
];

export const FOUNDERS = [
  {
    name: 'John Kothapalli',
    role: 'Founder',
  },
  {
    name: 'Prudvini Naidu',
    role: 'Co-founder',
  },
] as const;

export const INDUSTRY_DROPDOWN_OPTIONS = [
  'Clinics',
  'Salons',
  'Coaching institutes',
  'Real estate',
  'Travel',
  'Showrooms',
  'Home services',
  'Other',
] as const;
