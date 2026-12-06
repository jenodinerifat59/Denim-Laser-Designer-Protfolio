import { getAsset } from './media'

/* ================================================================
   SINGLE SOURCE OF TRUTH
   ----------------------------------------------------------------
   Edit all portfolio content here. Components only read this file.

   TODO before going live — replace the placeholder values marked
   "PLACEHOLDER" with your real details:
   • bio / years of experience / stats
   • education entries
   • email, phone, WhatsApp, Facebook, LinkedIn, location
   • video titles
   • design project descriptions (if you want to personalise them)
   ================================================================ */

export const profile = {
  name: 'Shahidar',
  title: 'Professional Denim Laser Designer',
  // Used by the hero heading to colour the middle phrase.
  titleParts: {
    lead: 'Professional',
    accent: 'Denim Laser',
    tail: 'Designer',
  },
  greeting: "Hello, I'm Shahidar",
  description:
    'Specializing in Denim Laser Artwork, Photoshop Design and Direct Laser Printing for factories and fashion brands.',
  bio: [
    "I'm a denim laser designer with hands-on experience turning wash concepts into production-ready laser artwork. I work in Adobe Photoshop to build precise whisker, grinding and 3D texture files, then run them on Jenologia denim laser machines for consistent results.",
    'I partner with garment factories, laundries and fashion brands to deliver cleaner washes, faster sampling and repeatable bulk production.',
  ],
  yearsOfExperience: 5, // PLACEHOLDER — update to your real experience
  yearsLabel: '5+',
  specialization: [
    'Denim Laser Artwork',
    'Whisker & 3D Texture',
    'Wash Effect Development',
    'Direct Laser Printing',
  ],
  portrait: getAsset('shahidar-portrait.jpg'),
  portraitAlt: 'Shahidar, professional denim laser designer',
  machineImage: getAsset('jenologia-machine.jpg'),
  machineAlt: 'Jenologia denim laser machine used for direct laser printing',
  cvUrl: '/Shahidar-CV.pdf',
}

// PLACEHOLDER — update these numbers to your real experience and output.
export const stats = [
  { value: '5+', label: 'Years of Experience' },
  { value: '500+', label: 'Designs Created' },
  { value: '40+', label: 'Clients Served' },
]

export const skills = [
  { name: 'Adobe Photoshop', percent: 95 },
  { name: 'Denim Laser Artwork', percent: 93 },
  { name: 'Jenologia Laser Machine Operation', percent: 90 },
  { name: 'Direct Laser Printing', percent: 91 },
  { name: 'Whisker Design', percent: 94 },
  { name: 'Denim Wash Effects', percent: 87 },
  { name: 'Creative Pattern Design', percent: 88 },
]

export const services = [
  {
    title: 'Laser Artwork',
    description:
      'Production-ready artwork built in Photoshop with clean layers, accurate grayscale values and repeatable laser output.',
    icon: 'Zap',
  },
  {
    title: 'Whisker Design',
    description:
      'Natural whiskering, chevrons and moustache details placed to match the fit, wash and fabric character.',
    icon: 'Wind',
  },
  {
    title: 'Wash Effects',
    description:
      'Grinding, vintage fading, tags and 3D texture effects designed to translate cleanly from sample to bulk.',
    icon: 'Droplets',
  },
  {
    title: 'Laser File Preparation',
    description:
      'Files prepared and optimised for Jenologia laser machines with correct scale, resolution and laser-safe contrast.',
    icon: 'FileCheck2',
  },
]

export const designs = [
  {
    id: 'whisker',
    title: 'Whisker Design',
    description:
      'Hand-drawn whisker placement with natural chevron flow, tuned for the fit and the finished wash.',
    image: getAsset('design-whisker.jpg'),
    alt: 'Photoshop whisker design for denim jeans',
    link: null, // optional external project URL
  },
  {
    id: 'vintage-wash',
    title: 'Vintage Wash Design',
    description:
      'Layered fading and abrasion artwork that recreates an authentic, worn-in vintage look.',
    image: getAsset('design-vintage-wash.jpg'),
    alt: 'Vintage wash denim design sample made in Photoshop',
    link: null,
  },
  {
    id: '3d-texture',
    title: '3D Texture Design',
    description:
      'High-contrast texture files that add depth, grain and dimension to denim without over-processing.',
    image: getAsset('design-3d-texture.jpg'),
    alt: '3D texture denim design created in Adobe Photoshop',
    link: null,
  },
]

export const videos = [
  {
    id: 'laser-print-1',
    title: 'Direct Laser Print — Sample 01',
    description:
      'Close-up of a direct laser print on denim, showing line clarity and repeatability.',
    src: getAsset('laser-print-1.mp4'),
    thumbnail: getAsset('laser-print-1-thumb.jpg'),
  },
  {
    id: 'laser-print-2',
    title: 'Direct Laser Print — Sample 02',
    description:
      'Production test with detailed artwork lasered onto a denim panel.',
    src: getAsset('laser-print-2.mp4'),
    thumbnail: getAsset('laser-print-2-thumb.jpg'),
  },
  {
    id: 'laser-print-3',
    title: 'Direct Laser Print — Sample 03',
    description:
      'Final wash result after laser printing, checked for contrast and hand-feel.',
    src: getAsset('laser-print-3.mp4'),
    thumbnail: getAsset('laser-print-3-thumb.jpg'),
  },
]

export const education = [
  // PLACEHOLDER — replace degree, institution and year with your real details.
  {
    degree: 'B.Sc. in Textile Engineering',
    institution: 'Your University',
    year: '20XX',
    training: [
      'Denim Laser Design',
      'Adobe Photoshop for Denim',
      'Textile Wash Technology',
    ],
  },
  {
    degree: 'Professional Training — Denim Laser & Wash',
    institution: 'Your Training Institute',
    year: '20XX',
    training: [
      'Jenologia Laser Machine Operation',
      'Whisker & 3D Texture Design',
      'Direct Laser Printing',
    ],
  },
]

export const contact = {
  // PLACEHOLDER — replace every value below with your real contact details.
  email: 'shahidar.design@gmail.com',
  phone: '+880 1712 345678',
  whatsapp: '8801712345678',
  whatsappMessage: "Hello Shahidar, I'd like to discuss a denim laser project.",
  facebook: 'https://www.facebook.com/shahidar',
  linkedin: 'https://www.linkedin.com/in/shahidar',
  location: 'Dhaka, Bangladesh',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Dhaka%2C%20Bangladesh',
}

export const social = [
  { label: 'Facebook', icon: 'facebook', href: contact.facebook },
  { label: 'LinkedIn', icon: 'linkedin', href: contact.linkedin },
  {
    label: 'WhatsApp',
    icon: 'whatsapp',
    href: `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(contact.whatsappMessage)}`,
  },
  { label: 'Email', icon: 'mail', href: `mailto:${contact.email}` },
]

export const sections = {
  about: {
    eyebrow: 'About Me',
    title: 'Denim craft, engineered with laser precision.',
    description:
      'From the first artwork layer to the final lasered panel, I focus on clean files, accurate washes and results that repeat in bulk.',
    servicesEyebrow: 'What I Do',
    servicesTitle: 'Services built for denim production.',
  },
  skills: {
    eyebrow: 'Skills & Tools',
    title: 'The toolkit behind every clean wash.',
    description:
      'Seven core skills I use daily to take a denim wash from concept to a production-ready laser file.',
    note: 'Every file is prepared with production in mind — correct scale, clean grayscale values and laser-safe contrast.',
  },
  portfolio: {
    eyebrow: 'Portfolio',
    title: 'Selected denim work.',
    description:
      'A sample of Photoshop designs and direct laser print tests created for denim development.',
    designsTitle: 'Photoshop Design Samples',
    designsDescription:
      'Artwork developed for whiskering, vintage washes and 3D texture.',
    videosTitle: 'Direct Laser Print Videos',
    videosDescription:
      'Short clips from the laser machine — real output, not renders.',
  },
  education: {
    eyebrow: 'Education & Training',
    title: 'Built on textile knowledge and hands-on training.',
    description:
      'Formal textile education backed by practical, machine-side experience.',
  },
  contact: {
    eyebrow: 'Contact',
    title: "Let's build your next denim wash.",
    description:
      'Send your wash reference, quantity or sample requirement. I usually reply within one business day.',
  },
  footer: {
    description:
      'Professional denim laser designer helping factories and fashion brands turn wash concepts into clean, repeatable production.',
  },
}
