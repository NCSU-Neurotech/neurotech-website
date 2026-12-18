export const EMAIL = "neurotech-org@ncsu.edu";

export const mailingListHref =
  "https://docs.google.com/forms/d/e/1FAIpQLScnaXyUwomTewNEz4ICqiH-6BddPI9zJFx6KPWanWD3fPyiTg/viewform?usp=dialog";

export const socials = [
  { name: "LinkedIn", href: "https://www.linkedin.com/company/neurotechatncsu/" },
  { name: "Discord", href: "https://discord.gg/duzBPkJcBB" },
  { name: "Instagram", href: "https://www.instagram.com/neurotech.ncsu/" },
];

export const meetings = [
  { day: "Monday", time: "6:00 – 8:00 PM", where: "Engineering Building 3, Room 2240 · Centennial Campus" },
  { day: "Friday", time: "2:00 – 4:00 PM", where: "Engineering Building 3, Room 2220 · Centennial Campus" },
];

export interface Person {
  name: string;
  role: string;
  image: string;
  bio: string;
  email: string;
  linkedin: string;
}

export const officers: Person[] = [

  {
    name: "Armaan Raina",
    role: "Cofounder, President",
    image: "/images/team/armaani.webp",
    bio: "Armaan is a senior double majoring in Computer Science and Statistics. He cofounded the club alongside Rayan and Will, mainly focusing on decoding algorithms, general device design, and grant writing.",
    email: "araina3@ncsu.edu",
    linkedin: "armaanraina/",
  },
  {
    name: "Rayan Rao",
    role: "Cofounder, Co-President, R&D Lead",
    image: "/images/team/obama.webp",
    bio: "Rayan is a junior in Biomedical Engineering and the head of the R&D team. He is focusing on developing novel designs for affordable EEG headsets and adaptive switches to implement in Hilltop Home.",
    email: "rsrao2@ncsu.edu",
    linkedin: "rayan-rao-4737b421a/",
  },
  {
    name: "Will Sammons",
    role: "Cofounder, Treasurer, Hardware Lead",
    image: "/images/team/salmon.webp",
    bio: "Will is a junior in the Electrical and Computer Engineering dual degree program. He is a cofounder and head of hardware for Neurotech, and leads the development and use of the technology behind the club.",
    email: "twsammon@ncsu.edu",
    linkedin: "will-sammons-7196a42b5/",
  },
  {
    name: "Emery Meyer",
    role: "Outreach Chair",
    image: "/images/team/Wemery.jpeg",
    bio: "Emery is a senior in Molecular and Structural Biochemistry and a Caldwell Fellow. As Chair of Operations, he leads outreach and drives the growth of Neurotech, from building partnerships to expanding the club’s reach on campus and beyond. He also co-founded the NeuroAccess Alliance, a 501(c)(3) nonprofit focused on making brain-computer interface technology more accessible.",
    email: "eumeyer@ncsu.edu",
    linkedin: "emery-meyer-50bb81273/",
  },
  {
    name: "Andrew Oliver",
    role: "Coordination Chair",
    image: "/images/team/Wandrew.png",
    bio: "Andrew is a Junior studying integrative physiology and neurobiology. As the coordination chair of Neurotech, he is in charge of aligning the club's operations with our partners and collaborators. He currently works in the Neuromuscular Rehabilitation Engineering Laboratory (NREL) at NC State, and serves as the scholarship chair for his fraternity. As a co-founder of the NeuroAccess Alliance 501(c)(3), he works to pool talent and funding, aiding the wider neuroscience community.",
    email: "alolive3@ncsu.edu",
    linkedin: "andrew-oliver-951666271/",
  },
  {
    name: "Peter Carter",
    role: "Software Engineer Lead",
    image: "/images/team/pdcarter.jfif",
    bio: "Peter is a senior in Computer Science with a minor in Mathematics. He leads software related projects such as the EEG visualizer and maintains the club's website. ",
    email: "pdcarter@ncsu.edu",
    linkedin: "pdcarter726",
  },
];

export const advisors: Person[] = [
  {
    name: "Dr. Alper Bozkurt",
    role: "Faculty Advisor",
    image: "/images/team/boz.webp",
    bio: "Dr. Bozkurt serves as the Neurotech club advisor and guides us in project direction and idea development.",
    email: "aybozkur@ncsu.edu",
    linkedin: "alper-bozkurt-ncsu",
  },
];

export const collaborators = [
  {
    name: "ANT Neuro",
    href: "https://www.ant-neuro.com/",
    kind: "Company",
    logo: "/images/ant-visit/ant-logo.webp",
  },
  {
    name: "g.tec",
    href: "https://www.gtec.at/",
    kind: "Company",
    logo: "/images/collaborations/g-tec-logo.svg",
  },
  {
    name: "NeuroPawn",
    href: "https://www.neuropawn.tech/",
    kind: "Hardware support",
    logo: "/images/collaborations/neuropawn-logo.png",
  },
  {
    name: "IDUN Technologies",
    href: "https://iduntechnologies.com/",
    kind: "Hardware support",
    logo: "/images/collaborations/idun-logo.png",
  },
  {
    name: "Hilltop Home",
    href: "https://hilltophome.org",
    kind: "Community partner",
    logo: "/images/collaborations/hilltop-logo.webp",
  },
  {
    name: "Synaptive",
    href: "https://synaptiveltd.co.uk",
    kind: "Research partner",
    logo: "/images/collaborations/synaptive_logo.jfif",
  },
  {
    name: "NCSU Entrepreneurship Department",
    href: "https://entrepreneurship.ncsu.edu",
    kind: "University partner",
    logo: "/images/collaborations/entrepreneurship.png",
  },
  {
    name: "Brain Vision",
    href: "https://brainvision.com",
    kind: "Company",
    logo: "/images/collaborations/brainvision_logo.jfif",
  },
  {
    name: "NCSU Electrical & Computer Engineering",
    href: "https://ece.ncsu.edu",
    kind: "University partner",
    logo: "/images/collaborations/ece_logo.png",
  },
  {
    name: "NeuroAccess Alliance",
    href: "https://neuroaccessalliance.com",
    kind: "Nonprofit partner",
    logo: "/images/collaborations/naa_logo.png",
  },
];

export interface Project {
  id: string;
  title: string;
  summary: string;
  overview: string;
  image?: string;
  status?: string;
  lead?: string;
  tools?: string;
  features?: string[];
  timeline?: { date: string; title: string; text: string }[];
}

export const projects: Project[] = [
  {
    id: "pong",
    title: "Pong Game",
    summary: "A classic arcade game rebuilt as a neurotechnology demo.",
    overview:
      "The Pong Game team is building a version of the classic arcade game as a hands-on way to explore neurotechnology. Full details on how it works will be posted here soon.",
  },
  {
    id: "hilltop",
    title: "Hilltop Website / Switch",
    summary: "Low-cost Arduino communication switches for children at Hilltop Home.",
    status: "Completed, in use at Hilltop Home",
    lead: "Hardware: Will Sammons",
    tools: "Arduino, custom switches, assistive communication software",
    overview:
      "This project created an affordable, easy-to-use communication device for children with severe physical and cognitive disabilities. Using Arduino microcontrollers and customizable switches that can be programmed to trigger commands, each device can be adapted to a child's specific needs and abilities.",
    features: [
      "A low-cost, reliable switch-based communication system",
      "Customizable software that can be programmed for different communication needs",
      "A device durable enough for extensive daily use, with documentation for caregivers and technicians",
    ],
    timeline: [
      { date: "August 2025", title: "Initial idea development", text: "Goals set for a smaller size, compatibility with the audio cable switch already on children's wheelchairs, changeable input types, debouncing and support for multiple switches." },
      { date: "October 2025", title: "Prototype development", text: "Completed an initial Arduino switch prototype." },
      { date: "November 2025", title: "Breadboard circuit and software integration", text: "Tested the prototype on a breadboard and integrated it with the software design." },
      { date: "December 2025", title: "Testing and feedback", text: "Debugged the software and tested the prototype with the children of Hilltop Home to gather feedback." },
      { date: "January 2026", title: "Development complete", text: "The Arduino communication switch is now used by the children of Hilltop Home to communicate their needs." },
    ],
  },
  {
    id: "prosthetic-hand",
    title: "Prosthetic Hand",
    summary: "A student-built prosthetic hand driven by neurotechnology.",
    overview:
      "The Prosthetic Hand team is designing and prototyping a hand that responds to signals from the body. Full details on the build will be posted here soon.",
  },
  {
    id: "tremor-pen",
    title: "Tremor Pen",
    summary: "A pen designed to help people write steadily despite hand tremors.",
    overview:
      "The Tremor Pen team is developing a writing tool that supports people living with hand tremors. Full details on the design will be posted here soon.",
  },
  {
    id: "eeg-visualizer",
    title: "EEG Visualizer",
    summary: "Live visualization of brain signals recorded with EEG.",
    overview:
      "The EEG Visualizer team is building software that turns raw EEG recordings into something you can see and explore in real time. Full details will be posted here soon.",
  },
];

export interface EventInfo {
  id: string;
  title: string;
  summary: string;
  status: string;
  past?: boolean;
  month: string;
  day: string;
  when: string;
  who: string;
  /** Venue shown under "Who can attend"; leave undefined to hide the row. */
  where?: string;
  image?: string;
  /** Show `image` uncropped at its natural aspect ratio (for posters) instead of a cropped banner. */
  imageFull?: boolean;
  about: string;
  rowNote: string;
  /** When set, the event page shows a "Sign Up" button linking here instead of "Request Details". */
  signupHref?: string;
  /** When true, the event page shows a disabled "Signups Closed" button instead of the sign-up link. */
  signupClosed?: boolean;
  /** Add entries to fill in the schedule section; `[]` shows a "coming soon" state, leave undefined to hide it. */
  schedule?: { time: string; title: string; note?: string }[];
  /** Photos from the event, e.g. { src: "/images/events/fall-hackathon/1.jpg", alt: "..." }; `[]` shows placeholders. */
  gallery?: { src: string; alt: string }[];
  /** Sponsors, e.g. { name: "g.tec", href: "https://www.gtec.at/", logo: "/images/collaborations/g-tec-logo.svg" }; `[]` shows a "become a sponsor" prompt, leave undefined to hide it. */
  sponsors?: { name: string; href?: string; logo?: string }[];
  /** Info cards shown beside the "About this event" text, e.g. { label: "Prize pool", value: "$1,000", note: "Across the top three teams" }. */
  stats?: { label: string; value: string; note?: string }[];
}

export const events: EventInfo[] = [
  {
    id: "acm-showcase",
    title: "End of Year Showcase",
    summary: "Neurotech project teams present a semester of work to faculty and guests, in partnership with the Association for Computing Machinery (ACM) at NC State.",
    status: "Past",
    past: true,
    month: "Nov 2026",
    day: "16",
    when: "Monday, November 16, 2026, 6:00 to 7:30 PM",
    who: "Project teams, faculty and observers",
    where: "Engineering Building 2, Room 3211 · Centennial Campus",
    image: "/images/showcase/room.webp",
    about:
      "Our project teams presented the work they have been building all semester to a room of observers and professors. Held in partnership with the Association for Computing Machinery (ACM) at NC State, the showcase capped off a successful year of ideation.",
    rowNote: "In partnership with the Association for Computing Machinery (ACM)",
    gallery: [
      { src: "/images/showcase/room.webp", alt: "Students, faculty and guests gathered around project demos at the showcase" },
      { src: "/images/showcase/eeg-demo.webp", alt: "A team showing a live EEG demo with a 3D printed EEG cap and the EEG Visualizer on screen" },
      { src: "/images/showcase/robotic-arm.webp", alt: "A team member working on a robotic arm build at the showcase" },
      { src: "/images/showcase/presenter.webp", alt: "A team member presenting their project to two observers" },
    ],
  },
  {
    id: "fall-hackathon",
    title: "Fall Hackathon",
    summary: "The Neurotech at NCSU Hackathon: two days of building with neurotechnology.",
    status: "Past",
    past: true,
    month: "Nov 2026",
    day: "7–8",
    when: "November 7–8, 2026",
    who: "104 confirmed participants from 12 schools",
    where: "Engineering Building 3, Centennial Campus, NC State University",
    image: "/images/fall-hackathon/poster.webp",
    imageFull: true,
    about:
      "Neurotech at NC State hosted its Brain-Computer Interface Hackathon on November 7 and 8, 2026. With 104 confirmed participants from 12 schools and 20 different majors, students built together in one weekend around biosignals, brain-computer interfaces and neurotechnology. Thank you to our sponsors, organizers, mentors and judges, and to every participant who showed up and built. Congratulations to our winners!",
    rowNote: "Neurotech at NCSU Hackathon · 104 participants",
    schedule: [],
    gallery: [
      { src: "/images/fall-hackathon/welcome.webp", alt: "Welcome slide for the Neurotech at NC State Brain-Computer Interface Hackathon, Fall 2026" },
      { src: "/images/fall-hackathon/group.webp", alt: "Participants, organizers and judges gathered for a group photo at the hackathon" },
      { src: "/images/fall-hackathon/eeg-cap.webp", alt: "A participant wearing an EEG cap while teammates look on" },
      { src: "/images/fall-hackathon/eeg-demo.webp", alt: "A participant wearing an EEG headset with live signals on a laptop" },
      { src: "/images/fall-hackathon/presenting.webp", alt: "Organizers presenting to the room during the hackathon" },
    ],
    stats: [
      { label: "Participants", value: "104", note: "Confirmed participants" },
      { label: "Schools", value: "12", note: "Across North Carolina" },
      { label: "Majors", value: "20", note: "Open to every major" },
      { label: "Prizes", value: "$2,400", note: "Awarded to teams" },
    ],
    sponsors: [
      { name: "NeuroPawn", href: "https://www.neuropawn.tech/", logo: "/images/collaborations/neuropawn-logo.png" },
      { name: "ANT Neuro", href: "https://www.ant-neuro.com/", logo: "/images/ant-visit/ant-logo.webp" },
      { name: "Entrepreneurship Department", href: "https://entrepreneurship.ncsu.edu", logo: "/images/collaborations/entrepreneurship.png" },
      { name: "Electrical & Computer Engineering", href: "https://ece.ncsu.edu", logo: "/images/collaborations/ece_logo.png" },
      { name: "Synaptive", href: "https://synaptiveltd.co.uk", logo: "/images/collaborations/synaptive_logo.jfif" },
      { name: "NeuroAccess Alliance", href: "https://neuroaccessalliance.com", logo: "/images/collaborations/naa_logo.png" },
    ],
  },
  {
    id: "spring-hackathon",
    title: "Spring Hackathon",
    summary: "BR41N.IO Hackathon in collaboration with g.tec Medical Engineering and Neuropawn",
    status: "Past",
    past: true,
    month: "Apr 2026",
    day: "25–26",
    when: "April 25–26, 2026",
    who: "5 teams, 47 participants",
    where: "NC State Albright Entrepreneurship Lab",
    image: "/images/spring-hackathon/lecture1.webp",
    about:
      "The Spring School 2026 hackathon was a huge success! We saw a fantastic turnout from students eager to dive into brain-computer interfaces, with teams collaborating late into the night to design, build, and demo creative neurotech projects. Thank you to everyone who participated, mentored, and helped make this weekend possible, we can't wait to do it again!",
    rowNote: "In partnership with g.tec",
    schedule: [],
    gallery: [
      { src: "/images/spring-hackathon/entrance.webp", alt: "Entrance to the spring hackathon" },
      { src: "/images/spring-hackathon/lobby.webp", alt: "The hackathon lobby" },
      { src: "/images/spring-hackathon/lecture1.webp", alt: "A lecture during the hackathon" },
      { src: "/images/spring-hackathon/team1.webp", alt: "A team working during the hackathon" },
      { src: "/images/spring-hackathon/team2.webp", alt: "A team working during the hackathon" },
      { src: "/images/spring-hackathon/team3.webp", alt: "A team working during the hackathon" },
      { src: "/images/spring-hackathon/team4.webp", alt: "A team working during the hackathon" },
      { src: "/images/spring-hackathon/1stplace.webp", alt: "First place team" },
      { src: "/images/spring-hackathon/2ndplace.webp", alt: "Second place team" },
      { src: "/images/spring-hackathon/3rdplace.webp", alt: "Third place team" },
    ],
    stats: [
      { label: "Attendees", value: "47", note: "Students from 3 universities" },
      { label: "Teams", value: "5", note: "Built over two days" },
      { label: "Total prizes", value: "$4000"}
    ],
    sponsors: [
      { name: "g.tec", href: "https://www.gtec.at/", logo: "/images/collaborations/g-tec-logo.svg" },
      { name: "NeuroPawn", href: "https://www.neuropawn.tech/", logo: "/images/collaborations/neuropawn-logo.png" },
      { name: "Entrepreneurship Department", href: "https://entrepreneurship.ncsu.edu", logo: "/images/collaborations/entrepreneurship.png" },
      { name: "Hilltop Home", href: "https://hilltophome.org", logo: "/images/collaborations/hilltop-logo.webp" },
    ],
  },
  {
    id: "card-making",
    title: "Card Making Event",
    summary: "A service event where members make cards for the community.",
    status: "Future",
    month: "Date TBA",
    day: "TBA",
    when: "Date to be announced",
    who: "Open to all NC State students",
    about:
      "A service event that puts our time toward our campus and community. Join the mailing list to hear when we schedule it.",
    rowNote: "A future service event",
  },
];
