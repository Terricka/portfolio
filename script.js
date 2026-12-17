/* ====== EDIT YOUR CONTENT HERE ====== */
const G = "https://goodrepository.com/";
const ME = {
  name: "TJ Johnson",
  role: "Interactive developer & engineer",
  bio: [
    "My work centers on the internet and its effects on human experience in music and media: present, past and future. I draw inspiration from utopian reflections on 1980s–2000s pop culture, re-contextualizing the objects and media of that era into future scenarios.",
    "When I’m not imagining the future, I’m collecting vinyl, with a soft spot for jazz.",
  ],
  loves:
    "Lover of: music, photography, streetwear, skating, art of all forms, and vintage track bikes, cameras and music technologies.",
  resume: G + "s/TJ-Johnson-Creative-Product-Engineer-Resume.pdf",
  cv: [
    [
      "Education",
      [
        "Howard University, 2012, B.A. in Radio, Television and Film",
        "Parsons School of Design, 2017, M.F.A. in Design & Technology",
      ],
    ],
    [
      "Residencies",
      ["2017: Digital Artist in Residence, Con Artist Gallery, New York, NY"],
    ],
    [
      "Juried Exhibitions",
      [
        "2017: Viewpoints: Migration, Displacement & Mobility, The New School, New York, NY",
        "2017: Digital Residency Showcase, Con Artist Gallery, New York, NY",
      ],
    ],
    [
      "Group Exhibitions",
      [
        "2016: PhotoFeast, Parsons School of Design, New York, NY",
        "2016: Impact! A Conversation Celebrating the Fusion of Technology and Design, South Street Seaport, New York, NY",
      ],
    ],
    [
      "Publications",
      [
        "2016: Fashion and Technology: A Guide to Materials and Applications (Katherine Moriwake & Aneta Genova), videographer and editor",
      ],
    ],
  ],
  links: [
    ["Contact form", G + "contact-me"],
    ["GitHub", "https://github.com/Terricka"],
    ["SoundCloud", "http://soundcloud.com/djkumbaya"],
    ["Blog", "http://www.terrickaj.com/"],
    ["Resume (PDF)", G + "./TJ-Johnson-Creative-Product-Engineer-Resume.pdf"],
  ],
};
const V = (id) => "https://vimeo.com/" + id;
const projectInfo = {
  "sonic-graf": {
    desc: "Music helps people say what is otherwise hard to say. Building on hip-hop culture, cyborgism and activism, Sonic Graffiti speculates on the social significance of music in the near future and its effect on how people interact with technology.",
    sections: [
      [
        "Concept & ideation",
        "Set in the year 2043, Sonic Graffiti gathers its musical lineage from a culture immersed in the remnants of a hip-hop generation: the “boom bap”, the “retro”, Ed Koch and subway graffiti, vinyl, radios and blaring boom boxes that once relayed untold stories down a city block.",
      ],
      [
        "Initial collage",
        "Overlaid in orange, a photo of the South Bronx projects in the 1970s is the backdrop for the cyborg. The architecture of the boombox is personified in human form to show how close people are to music and tech.",
      ],
      [
        "Moodboard",
        "Hip-hop is the quintessential musical child of the relationship between people and technology. From the Technics 1200 and Roland 808 to LL Cool J’s JVC RC-M90 and the Akai MPC 2000 XL, technology has been hip-hop’s lifeline through production and distribution.",
      ],
      [
        "Interviews",
        "I interviewed DJ Rob Swift, turntablist with The X-Ecutioners, and Deltron 3030, the rapper behind the album of the same name.",
      ],
      [
        "Prototyping",
        "The gas mask carries social meaning from graffiti writers in American urban enclaves to present-day protests. Replacing each side of the mask with a speaker captures the stereo listening experience within a survival instinct. Early synth prototypes made sound but not the social experience of music, so I moved to two Raspberry Pis per mask that act as mini turntables, controlled on the mask and later from an iPhone through mobile Terminal apps.",
      ],
    ],
    links: [
      [
        "Rob Swift interview",
        "https://soundcloud.com/trck/rob-swift-thesis-interview",
      ],
      [
        "Deltron 3030 interview",
        "http://terrickaj.com/thesis-interview-with-deltron-3030-2/",
      ],
      ["Prototype video 1", V(207147492)],
      ["Prototype video 2", V(215451740)],
      ["Prototype video 3", V(215133389)],
    ],
  },
  "mirror-echo-tilt-work-in-progress": {
    desc: "An exhibition website built in WordPress, with front-end and back-end development. The work includes mock-ups and mobile wireframes for the index, menu, page, post and projects templates.",
    link: "http://www.mirrorechotilt.com/",
  },
  cray: {
    desc: "Childhood memories altered for the digital age. Crayon Box is a Crayola color visualizer: users scroll over tiles to reveal each color’s name, hex code and RGB values.",
    code: "https://github.com/Terricka/Crayola-Visualizer",
    link: "http://terrickaj.com/crayola/",
  },
  "sonic-radio-1": {
    desc: "A speculative and critical reflection on society’s reliance on media and “more”.",
    code: "https://github.com/Terricka/Sonic-Radio",
    link: "http://terrickaj.com/radio/",
    stack: "Rap Genius API",
    sections: [
      [
        "Concept",
        "The internet offers unlimited access to books, speeches, video and music, yet the average person can only consume a fraction of what is available.",
      ],
      [
        "Technology",
        "Sonic Radio uses the Rap Genius API as a media suggestion outlet for a generation so connected that it has already watched everything on Netflix. Each page reload generates a new suggestion.",
      ],
      [
        "Prototype 1",
        "User feedback said the interface was clean and minimal but hard to understand, and that the text was too big for the page.",
      ],
      [
        "Prototype 2",
        "Revisions added an information and instructions box and a redesigned layout. The type is set in Pixel Operator Bold.",
      ],
    ],
  },
  beatbox: {
    year: "2017",
    client: "Con Artist Gallery, New York (Digital Artist in Residence)",
    desc: "BeatBox reframes the African and ceremonial roots of hip-hop into the context of making music for the future. Like the West African griots who gathered drummers and instrumentalists as the “band” for their narrative, hip-hop unites people through story and rhythm.",
    sections: [
      [
        "Concept",
        "Backed by samples of James Brown’s “Funky Drummer”, BeatBox asks audiences to treat music as a collaborative experience. It reaches back through the practice of sampling and looks ahead to new ways of building community around music in the technological era.",
      ],
    ],
    links: [["Watch the video", V(225054900)]],
  },
  "cnn-audio-podcasts": {
    title: "CNN Audio: Podcast Homepage",
    role: "Software Engineer II",
    link: "http://cnn.com/audio",
    stack: "HTML5, CSS3, JavaScript, AWS (S3, API Gateway, Lambda)",
    desc: "A centralized hub for CNN’s podcast offerings, developed with mobile and streaming optimization in mind.",
  },
  "cnn-before-the-bell": {
    title: "CNN Business: Before The Bell",
    role: "Software Engineer II",
    stack: "React, TypeScript, AWS (Polly, Lambda)",
    desc: "CNN’s first daily text-to-speech email newsletter for financial market enthusiasts.",
    notes: [
      "Collaborated with the business editorial team to optimize content",
      "Sponsored by and built in collaboration with E-Trade",
      "More than 1,000,000 listeners weekly",
      "Focused on high availability and lower audio streaming latency",
    ],
  },
  "cnn-finance-site-remodel": {
    title: "CNN Business: Site Redevelopment",
    role: "Software Engineer II",
    link: "https://www.cnn.com/markets",
    stack: "Svelte, TypeScript, AWS",
    desc: "Overhauling CNN Money into the modern CNN Business, with a move to AWS cloud services and a Svelte front end.",
    notes: [
      "Configured the advertising spec with infrastructure as code for responsive, relevant advertising",
    ],
  },
  "microsoft-vizio": {
    title: "Microsoft & VIZIO",
    client: "DEPT & Basic Agency",
    role: "Senior Developer",
    link: "http://vizio.com",
    stack: "Next.js, React, TypeScript, Sanity.io CMS",
    desc: "A digital catalog for Vizio’s product offerings.",
    notes: [
      "Responsive design",
      "Ease of use for the CMS team",
      "Component-driven development",
    ],
  },
  "jeff-koons-moon-phases": {
    title: "Jeff Koons: Moon Phases",
    client: "DEPT and BASIC Agency",
    role: "Senior Developer",
    link: "http://jeffkoonsmoonphases.com",
    stack: "Next.js, React, Three.js, GSAP",
    desc: "Prototypes and animations for the Jeff Koons collaboration NFT project with Pace Verso Gallery.",
    notes: [
      "Clean, smooth animations",
      "High-quality image handling and loading",
      "Artist collaboration, quality control and testing",
    ],
  },
  "illustrations-stickers": {
    desc: "A short portfolio of illustrations, stickers and logos that I’ve drawn.",
  },
  sonicbox: {
    title: "Sonic Graffiti Exhibition Design",
    desc: "For the Sonic Graffiti exhibition I imagined the mask inside a museum in the same fictional future. There the mask is an archaeological discovery, and the museum protects and celebrates its ideals. The device reaches the world outside its box only through speakers, which shows how much audio and music matter in that future.",
    sections: [
      [
        "Panasonic RX-3940",
        "Each museum speaker box, which I designed, takes four speakers on the outside front, with the wiring exposed but contained within the case. A Raspberry Pi controls the sound from all eight speakers and features an interactive playlist.",
      ],
      [
        "Sanyo MW-200",
        "Each case also holds two retrofitted speakers from vintage boomboxes (a Sanyo MW-200 and a Panasonic RX-3940) that play output from the installation’s integrated radio and Technics 1200 turntable. A 3.5mm aux jack lets visitors play music from their phones over the sound system.",
      ],
    ],
    notes: [
      "8 speakers at 10 watts per channel RMS",
      "2 Sanyo MW-200 30-watt speakers",
      "2 Panasonic RX-3940 50-watt speakers",
      "1 Technics 1200 MK2",
      "1 Raspberry Pi",
    ],
  },
  "training-wheels": {
    desc: "A mobile application for connecting cyclists to their community. By linking cyclists to each other, local bicycle shops and community-based organizations, Training Wheels aims to build a more powerful and informed community of riders around a shared hobby and athletic activity.",
  },
  "nielsen-affinity": {
    title: "Nielsen Affinity",
    client: "Nielsen",
    role: "Product Designer",
    stack: "HTML, CSS, JavaScript, D3.js, Python",
    desc: "Media planners sift through large data sets and rely on intuition to target customers, which can be hard and often inaccurate. Nielsen asked how we might discover and present the unique story behind a target audience to better empower media planners.",
    links: [
      [
        "Pitch deck (PDF)",
        "http://www.terrickaj.com/cornell-tech/Final-Presentation.pdf",
      ],
    ],
    sections: [
      [
        "Team",
        "Ciera Gills (Cornell Tech MBA) was product manager, Jessie Gao and Howard Chen (Cornell Tech Computer Engineering) were the engineers, and I was product designer. Together we built a platform that helps media planners develop stories around the personalities and interests of their target audience.",
      ],
      [
        "Process & prototyping",
        "We started with a visually intuitive design that kept the information in Nielsen’s dashboard, and worked iteratively with an agile workflow.",
      ],
      [
        "Prototype 1",
        "Testing with media planners and non-planners showed the design looked good but left users more confused. Learning the media planner’s workflow, we broke planning into three phases: Demographic, Finding Attributes and Profile Building.",
      ],
      [
        "Prototype 2",
        "The second iteration organized the process into phases of discovery. One tester understood the process and liked the search but wanted to select items. Another liked stepping through the process but needed clearer profile facts and trends and more visual representation of selected attributes.",
      ],
      [
        "Prototype 3",
        "The final iteration improved the relationship between the visuals and the stats around selected attributes. A media planner’s feedback: the stories tend to get generic, so it takes imagination and digging to find a good one.",
      ],
      [
        "Technology",
        "Clustering identified key populations and their associations with the world around them.",
      ],
    ],
  },
  "play-cloths": {
    title: "Play Cloths",
    desc: "Mobile music for the active listener. Play Cloths is a wearable music experience for runners and others on the go. It brings the Previous-Play-Next button layout of the Walkman and iPhone into wearable form to streamline music control while you move.",
    links: [
      [
        "Pitch deck (PDF)",
        "http://www.terrickaj.com/PlayCloths-Presentation.pdf",
      ],
      ["Prototype video 1", V(229493466)],
      ["Prototype video 2", V(229493926)],
      ["Materials video", V(229496462)],
    ],
    sections: [
      [
        "Precedent",
        "The Levi’s Philips ICD+ jacket, an early jacket with a built-in MP3 player, phone and microphone.",
      ],
      [
        "Playtesting: prototype 1",
        "Users worried the buttons would be hard to touch while running with the controls on the arms. They felt more comfortable hitting the chest, which is more stable and fixed.",
      ],
      [
        "Playtesting: prototypes 2 to 4",
        "I focused on the upper chest. Users said play/pause mattered most, and felt confused and unable to hit the buttons accurately when all of them were in one line at the same size.",
      ],
      [
        "Design + technology = making",
        "One layout was selected and developed after market and materials research. Competitors reviewed included the Nike Tech Knit Windrunner, Rains and the Adidas x Palace Tech Jacket. Weather and humidity were a major concern, so materials were tested for resistance, and the headphones and control buttons were embedded and hidden in the jacket.",
      ],
    ],
  },
  dreamr: {
    title: "DREAMR.",
    desc: "A mobile visual microblogging platform for creating and sharing collages inspired by everyday thoughts, ideas and dreams. Users combine audio and text input to pull imagery from image engines such as Google Images, Bing and Instagram.",
    links: [
      ["Pitch deck (PDF)", "http://terrickaj.com/dreamr/Dreamr.pdf"],
      [
        "User interviews (PDF)",
        "http://terrickaj.com/dreamr/DREAMRResearch.pdf",
      ],
      ["Demo video", V(226089147)],
    ],
    sections: [
      [
        "Precedents",
        "Early-2000s web journaling platforms like Xanga and LiveJournal, plus Dreammoods, a dream symbol dictionary.",
      ],
      [
        "User research",
        "Dreams are hard to remember, and objects in a dream may have personal meanings a general dream dictionary misses. Users preferred imagery to audio and text journals: 4 of 6 interviewees thought visual imagery was a cool way to reframe their dreams, and 3 of 6 said they would struggle to remember or write about their dreams.",
      ],
      [
        "Re-evaluating the concept",
        "Feedback changed the app from keyword-based dream storage into a photographic content generator that uses keywords and search. It became less serious and less focused on being factual, so users feel less pressure to remember dreams perfectly and can share thought collages instead of dream journals.",
      ],
      [
        "Prototype 2",
        "Users enter keywords by voice or text. The keywords source images through API-based image search, and each returned image is layered on the last to produce a collage.",
      ],
      ["Design", "Typefaces are Fredoka One and Neue Black."],
    ],
  },
};
const PK = [
  "Developed with input and approval from the Parkwood creative team",
  "High traffic across multiple days, with over 500k visitors in a day",
  "Coordinated with the branding team and Ticketmaster to keep ticket availability updated",
];
const MORE = "See the full project page for images and details.";
// [cat, slug, title, caption, year, role, built with, description, extras]
const PROJECTS = [
  [
    "code",
    "tourbeyoncecom-cowboy-carter",
    "Cowboy Carter Tour Website",
    "Tour website",
    "",
    "",
    "HTML5, CSS3, JavaScript/JSON, Next.js, React, Sanity.io",
    "Tour website for Beyoncé’s Cowboy Carter tour, with a simple, minimal UI built to load fast worldwide on desktop and mobile.",
    { notes: PK },
  ],
  [
    "code",
    "tourbeyoncecom",
    "Renaissance World Tour Ticketing Website",
    "Tour announcement & ticketing",
    "",
    "",
    "AWS (CloudFront, S3, Route 53), HTML5, CSS3, JavaScript/JSON, Next.js, React, Sanity.io",
    "Tour announcement website for Beyoncé’s Renaissance album tour, with a minimal UI built to load fast worldwide.",
    { notes: PK, link: "https://tour.beyonce.com/" },
  ],
  [
    "code",
    "club-renaissance",
    "Club Renaissance Ticketing & Event Website",
    "Amazon Music + Parkwood Entertainment",
    "December 2022",
    "Software Engineering Consultant",
    "Shopify theme CLI, Event Manager API (RSVP and tickets), Real ID API (21+ verification), HTML5, CSS3, jQuery, JavaScript",
    "A celebration of Beyoncé’s act i : Renaissance, with a private commerce gateway for Amazon Music’s exclusive guest list.",
    {
      notes: [
        "Limited availability: 700 tickets in total",
        "Over 300K visitors within 2 hours of launch",
        "Developed with input and approval from the Parkwood and Amazon Music teams",
      ],
      link: "https://clubrenaissance.com/",
    },
  ],
  [
    "code",
    "musicbeyoncecom",
    "MUSIC.BEYONCE.COM",
    "Lyrics & streaming site",
    "",
    "Software Engineering Consultant",
    "AWS (CloudFront, S3, Route 53), Next.js, React, TypeScript",
    "Music and lyrics site in line with the beyonce.com brand. The template is still used by the Parkwood team.",
    {
      notes: [
        "Developed with input and approval from the Parkwood creative and digital teams",
        "Coordinated with the branding and music teams to keep content and credits updated",
      ],
      link: "http://music.beyonce.com",
    },
  ],
  [
    "code",
    "sonic-graf",
    "Sonic Graffiti",
    "IoT & Physical Computing",
    "2017",
    "Back-End Dev",
    "Raspberry Pi, speakers, mobile Terminal apps",
    "A speculative project set in 2043, built on hip-hop culture, cyborgism and activism. Gas masks carry a speaker on each side and two Raspberry Pis that act as mini turntables, controlled from the mask or a phone.",
    { code: "https://github.com/Terricka/Sonic-Graffiti" },
  ],
  [
    "code",
    "mirror-echo-tilt-work-in-progress",
    "Mirror / Echo / Tilt",
    "Exhibition WordPress website",
    "",
    "Front-End & Back-End Dev",
    "WordPress",
    "Exhibition website, marked as a work in progress on the original site. " +
      MORE,
    {},
  ],
  [
    "code",
    "cray",
    "Crayon Box",
    "Front end & API development",
    "",
    "Front-End Dev",
    "",
    "Front-end and API development. " + MORE,
    {},
  ],
  [
    "code",
    "sonic-radio-1",
    "Sonic Radio",
    "YouTube video generator",
    "",
    "Front-End Dev",
    "",
    "A YouTube video generator. " + MORE,
    {},
  ],
  [
    "code",
    "beatbox",
    "Beat Box",
    "IoT & Physical Computing",
    "",
    "Back-End Dev",
    "",
    "IoT and physical computing project. " + MORE,
    {},
  ],
  [
    "code",
    "cnn-audio-podcasts",
    "CNN Audio: Podcasts",
    "Podcasts home",
    "",
    "",
    "",
    "Podcasts home for CNN Audio. " + MORE,
    {},
  ],
  [
    "code",
    "cnn-before-the-bell",
    "CNN Business: Before The Bell",
    "Text-to-speech daily newsletter",
    "",
    "",
    "",
    "Daily text-to-speech newsletter for CNN Business. " + MORE,
    {},
  ],
  [
    "code",
    "cnn-finance-site-remodel",
    "CNN Finance: Site Remodel",
    "Site redevelopment",
    "",
    "",
    "",
    "Site redevelopment for CNN Finance. " + MORE,
    {},
  ],
  [
    "code",
    "microsoft-vizio",
    "Microsoft: VIZIO Website",
    "Product site",
    "",
    "",
    "",
    "Product site for Microsoft Vizio. " + MORE,
    {},
  ],
  [
    "code",
    "jeff-koons-moon-phases",
    "Jeff Koons: Moon Phases",
    "Moon Phases website",
    "",
    "",
    "",
    "Moon Phases website for Jeff Koons. " + MORE,
    {},
  ],
  [
    "code",
    "parfum",
    "Parfum by Beyoncé",
    "E-commerce site",
    "",
    "",
    "",
    "E-commerce site for Parfum by Beyoncé.",
    { page: null, link: "http://parfum.beyonce.com" },
  ],
  [
    "art",
    "illustrations-stickers",
    "Illustrations & Logos",
    "Illustrations & stickers",
    "",
    "",
    "",
    "Illustrations, stickers and logos. " + MORE,
    {},
  ],
  [
    "art",
    "sonicbox",
    "Sonic Graffiti Exhibition Display",
    "Exhibition display",
    "",
    "",
    "",
    "The exhibition display for Sonic Graffiti. " + MORE,
    {},
  ],
  [
    "art",
    "training-wheels",
    "Training Wheels",
    "Art / design",
    "",
    "",
    "",
    MORE,
    {},
  ],
  [
    "art",
    "nielsen-affinity",
    "Nielsen: Affinity",
    "Art / design",
    "",
    "",
    "",
    MORE,
    {},
  ],
  ["art", "play-cloths", "Play Cloths", "Art / design", "", "", "", MORE, {}],
  ["art", "dreamr", "DREAMR.", "Art / design", "", "", "", MORE, {}],
].map((a) => ({
  cat: a[0],
  id: a[1],
  page: G + a[1],
  title: a[2],
  cap: a[3],
  year: a[4],
  role: a[5],
  stack: a[6],
  desc: a[7],
  ...a[8],
  ...(projectInfo[a[1]] || {}),
}));
/* ==================================== */

const $ = (s) => document.querySelector(s),
  desk = $("#desktop"),
  tasks = $("#tasks"),
  smenu = $("#smenu");
const ico = (n) => `<svg><use href="#i-${n}"/></svg>`;
const esc = (s) =>
  String(s).replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
  );
const wins = {};
let z = 10,
  offset = 0;
const mobile = () => matchMedia("(max-width:640px)").matches;

function open(id, title, icon, html, w = 420, status = "", h = 0) {
  if (wins[id]) {
    if (wins[id].min) restore(id);
    focus(id);
    return;
  }
  const el = document.createElement("div");
  el.className = "win raised opening welcome-container";
  el.setAttribute("role", "dialog");
  el.setAttribute("aria-label", title);
  const maxW = Math.min(w, innerWidth - 8);
  el.style.height = 300 + "px";
  el.style.width = maxW + "px";
  if (h) el.style.height = 400 + "px";
  const n = Object.keys(wins).length;
  el.style.left = 300 + "px";
  el.style.top = 200 + "px";
  el.innerHTML = `<div class="title"><svg><use href="#i-${icon}"/></svg><span class="t">${esc(title)}</span>
   <button class="tb" data-a="min" aria-label="Minimize">_</button><button class="tb" data-a="max" aria-label="Maximize">▫</button><button class="tb" data-a="min" aria-label="Close">✕</button></div>
   <div class="menu"><span>File</span><span>Edit</span><span>View</span><span>Help</span></div>
   <div class="body sunken">${html}</div>${status ? `<div class="status"><div>${esc(status)}</div></div>` : ""}${["n", "s", "e", "w", "nw", "ne", "sw", "se"].map((d) => `<i class="rz" data-d="${d}"></i>`).join("")}`;
  desk.appendChild(el);
  offset++;
  const tbtn = document.createElement("button");
  tbtn.className = "btn task";
  tbtn.textContent = title;
  tbtn.onclick = () => {
    const w = wins[id];
    if (w.min) restore(id);
    else if (w.el.classList.contains("inactive")) focus(id);
    else minimize(id);
  };
  tasks.appendChild(tbtn);
  wins[id] = { el, tbtn, min: false, max: false };
  el.addEventListener("pointerdown", () => focus(id));
  el.querySelectorAll(".tb").forEach(
    (b) =>
      (b.onclick = (e) => {
        // e.stopPropagation();
        const a = b.dataset.a;
        a === "close" ? close(id) : a === "min" ? minimize(id) : toggleMax(id);
      }),
  );
  el.querySelector(".title").addEventListener("dblclick", (e) => {
    if (!e.target.closest(".tb")) toggleMax(id);
  });
  // drag(el, id);
  resize(el, id);
  focus(id);
  el.querySelectorAll("[data-open]").forEach(
    (b) => (b.onclick = () => openProject(b.dataset.open)),
  );
  el.querySelectorAll("[data-close]").forEach(
    (b) => (b.onclick = () => close(id)),
  );
}
function focus(id) {
  Object.entries(wins).forEach(([k, w]) => {
    const a = k === id;
    w.el.classList.toggle("inactive", !a);
    w.tbtn.classList.toggle("on", a && !w.min);
  });
  const w = wins[id];
  if (w) {
    w.el.style.zIndex = ++z;
  }
}
function close(id) {
  const w = wins[id];
  if (!w) return;
  w.el.remove();
  w.tbtn.remove();
  delete wins[id];
  const last = Object.keys(wins).pop();
  if (last) focus(last);
}
function minimize(id) {
  const w = wins[id];
  w.min = true;
  w.el.style.display = "none";
  w.tbtn.classList.remove("on");
}
function restore(id) {
  const w = wins[id];
  w.min = false;
  w.el.style.display = "flex";
  focus(id);
}
function toggleMax(id) {
  const w = wins[id],
    e = w.el;
  if (w.max) {
    Object.assign(e.style, w.prev);
    w.max = false;
  } else {
    w.prev = {
      left: e.style.left,
      top: e.style.top,
      width: e.style.width,
      height: e.style.height,
    };
    Object.assign(e.style, {
      left: "50%",
      top: "50%",
      width: "50vw",
      height: "50vh",
    });
    w.max = true;
  }
  focus(id);
}
function resize(el, id) {
  el.querySelectorAll(".rz").forEach((h) =>
    h.addEventListener("pointerdown", (e) => {
      if (wins[id].max || mobile()) return;
      e.preventDefault();
      e.stopPropagation();
      focus(id);
      const d = h.dataset.d,
        r = {
          x: e.clientX,
          y: e.clientY,
          l: el.offsetLeft,
          t: el.offsetTop,
          w: el.offsetWidth,
          h: el.offsetHeight,
        },
        minW = 280,
        minH = 180;
      h.setPointerCapture(e.pointerId);
      const mv = (ev) => {
        const dx = ev.clientX - r.x,
          dy = ev.clientY - r.y;
        let L = r.l,
          T = r.t,
          W = r.w,
          H = r.h;
        if (d.includes("e")) W = Math.max(minW, r.w + dx);
        if (d.includes("s")) H = Math.max(minH, r.h + dy);
        if (d.includes("w")) {
          W = Math.max(minW, r.w - dx);
          L = r.l + r.w - W;
        }
        if (d.includes("n")) {
          T = Math.max(0, Math.min(r.t + dy, r.t + r.h - minH));
          H = r.t + r.h - T;
        }
        Object.assign(el.style, {
          left: L + "px",
          top: T + "px",
          width: W + "px",
          height: H + "px",
        });
      };
      const up = () => {
        h.removeEventListener("pointermove", mv);
        h.removeEventListener("pointerup", up);
      };
      h.addEventListener("pointermove", mv);
      h.addEventListener("pointerup", up);
    }),
  );
}
function drag(el, id) {
  const bar = el.querySelector(".title");
  bar.addEventListener("pointerdown", (e) => {
    if (e.target.closest(".tb") || wins[id].max || e.button > 0) return;
    e.preventDefault();
    focus(id);
    const sx = e.clientX - el.offsetLeft,
      sy = e.clientY - el.offsetTop;
    bar.setPointerCapture(e.pointerId);
    const mv = (ev) => {
      el.style.left =
        Math.max(
          60 - el.offsetWidth,
          Math.min(innerWidth - 60, ev.clientX - sx),
        ) + "px";
      el.style.top =
        Math.max(0, Math.min(desk.clientHeight - 30, ev.clientY - sy)) + "px";
    };
    const up = () => {
      bar.removeEventListener("pointermove", mv);
      bar.removeEventListener("pointerup", up);
      bar.removeEventListener("pointercancel", up);
    };
    bar.addEventListener("pointermove", mv);
    bar.addEventListener("pointerup", up);
    bar.addEventListener("pointercancel", up);
  });
}

/* Windows */
// const CATS = { code: "Code", art: "Art / Design" };
const lnk = (u, t) =>
  `<a class="btn" style="text-decoration:none;color:#000" href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`;
// function openProject(pid) {
//   const p = PROJECTS.find((x) => x.id === pid);
//   const rows = [
//     ["Year", p.year],
//     ["Role", p.role],
//     ["Client", p.client],
//     ["Built with", p.stack],
//   ]
//     .filter((r) => r[1])
//     .map((r) => `<b>${r[0]}:</b><span>${esc(r[1])}</span>`)
//     .join("");
//   open(
//     "proj-" + pid,
//     p.title + ".exe",
//     "pc",
//     `<h2>${esc(p.title)}</h2><div class="shot" aria-hidden="true">${esc(p.cap)}</div>
//     ${rows ? `<div class="meta">${rows}</div>` : ""}<p>${esc(p.desc)}</p>
//     ${(p.sections || []).map((s) => `<h3>${esc(s[0])}</h3><p>${esc(s[1])}</p>`).join("")}${p.notes ? `<h3>Project notes</h3><ul>${p.notes.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>` : ""}
//     <div class="row">${p.link ? lnk(p.link, "Visit site") : ""}${p.code ? lnk(p.code, "View code") : ""}${(p.links || []).map((l) => lnk(l[1], l[0])).join("")}${p.page ? lnk(p.page, "Full project page") : ""}<button class="btn" data-close>Close</button></div>`,
//     560,
//     CATS[p.cat],
//     540,
//   );
// }
// function openFolder(cat) {
//   const list = PROJECTS.filter((p) => p.cat === cat);
//   open(
//     "folder-" + cat,
//     CATS[cat],
//     "folder",
//     `<div class="list">${list.map((p) => `<button class="item" data-open="${p.id}">${ico("pc")}<span><b>${esc(p.title)}</b><br>${esc(p.cap)}</span></button>`).join("")}</div>`,
//     400,
//     list.length + " object(s)",
//   );
// }
// function openAbout() {
//   open(
//     "about",
//     "About / CV – Notepad",
//     "doc",
//     `<h2>${esc(ME.name)}</h2><p><b>${esc(ME.role)}</b></p>${ME.bio.map((t) => `<p>${esc(t)}</p>`).join("")}<p>${esc(ME.loves)}</p>
//     <h2>CV</h2>${ME.cv.map((s) => `<p><b>${esc(s[0])}</b><br>${s[1].map(esc).join("<br>")}</p>`).join("")}
//     <div class="row">${lnk(ME.resume, "Resume (PDF)")}</div>`,
//     480,
//     "About / CV",
//   );
// }

function openResume () {
  window.open('./TJ-Johnson-Creative-Product-Engineer-Resume.pdf', '_blank', 'noopener,noreferrer');
}

function openContact() {
  open(
    "contact",
    "New Message",
    "mail",
    `<div class="meta"><b>To:</b><span>${esc(ME.name)}</span><b>Subject:</b><span>Let’s work together</span></div>
    <p>Use the contact form, or find me here:</p>
    <div class="row">${ME.links.map((l) => `<a class="btn" style="text-decoration:none;color:#000" href="${esc(l[1])}" target="_blank" rel="noopener">${esc(l[0])}</a>`).join("")}</div>`,
    400,
    "Ready",
  );
}
function openRecycle() {
  open(
    "bin",
    "Recycle Bin",
    "bin",
    "<p>The Recycle Bin is empty.</p><p>All my projects are in the Code and Art / Design folders.</p>",
    320,
    "0 object(s)",
  );
}

/* Desktop icons */
const ICONS = [
  // ["Code", "folder", () => openFolder("code")],
  // ["Art / Design", "folder", () => openFolder("art")],
  // ["Resume", "doc", openResume],
  // ["Contact", "mail", openContact],
  // ["Recycle Bin", "bin", openRecycle],
];
const iconContainer = document.getElementById("desktop-icons")
ICONS.forEach(([label, ic, fn]) => {
  const b = document.createElement("button");
  b.className = "icon";
  b.innerHTML = ico(ic) + `<span>${label}</span>`;
  b.addEventListener("dblclick", fn);
  b.addEventListener("keydown", (e) => {
    if (e.key === "Enter") fn();
  });
  b.addEventListener("click", () => {
    document
      .querySelectorAll(".icon")
      .forEach((i) => i.classList.remove("sel"));
    b.classList.add("sel");
    if (mobile() || matchMedia("(pointer:coarse)").matches) fn();
  });
  iconContainer.appendChild(b);
});
desk.addEventListener("pointerdown", (e) => {
  if (e.target === desk) {
    document
      .querySelectorAll(".icon")
      .forEach((i) => i.classList.remove("sel"));
    Object.values(wins).forEach((w) => w.el.classList.add("inactive"));
  }
});

/* Start menu */
const SM = [
  // ["Code", "folder", () => openFolder("code")],
  // ["Art / Design", "folder", () => openFolder("art")],
  // ["Resume / CV", "doc", openResume],
  // ["Contact", "mail", openContact],
  null,
  [
    "Shut Down…",
    "pc",
    () => {
      $("#shut").classList.add("on");
    },
  ],
];
smenu.innerHTML =
  '<div class="side"><b>TJ</b><i>95</i></div><ul>' +
  SM.map((m, i) =>
    m
      ? `<li><button role="menuitem" data-i="${i}">${ico(m[1])}${m[0]}</button></li>`
      : "<hr>",
  ).join("") +
  "</ul>";
smenu.querySelectorAll("button").forEach(
  (b) =>
    (b.onclick = () => {
      toggleMenu(false);
      SM[b.dataset.i][2]();
    }),
);
function toggleMenu(f) {
  const o = f ?? !smenu.classList.contains("open");
  smenu.classList.toggle("open", o);
  $("#start").classList.toggle("on", o);
  $("#start").setAttribute("aria-expanded", o);
}
$("#start").onclick = (e) => {
  e.stopPropagation();
  toggleMenu();
};
document.addEventListener("pointerdown", (e) => {
  if (!e.target.closest("#smenu,#start")) toggleMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") toggleMenu(false);
});
$("#shut").onclick = () => $("#shut").classList.remove("on");

/* Clock */
const tick = () => {
  $("#clock").textContent = new Date().toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
  });
};
tick();
setInterval(tick, 15000);

/* Greeting window on load */
open(
  "welcome",
  "Welcome.txt – Notepad",
  "doc",
  `<h2>TJ Johnson</h2>
    <p><b>Software & Design Engineer</b></p>
    <div class="row">
      <a class="btn" style="text-decoration:none;color:#000" href="./TJ-Johnson-Creative-Product-Engineer-Resume.pdf" target="_blank" rel="noopener">RESUME (PDF)</a>
      <a class="btn" style="text-decoration:none;color:#000" href="http://github.com/terricka" target="_blank" rel="noopener">Github</a>
      <a class="btn" style="text-decoration:none;color:#000" href="http://linkedin.com/in/tjknowscode" target="_blank" rel="noopener">LinkedIn</a>
      <a class="btn" style="text-decoration:none;color:#000" href="mailto:hello@tjjohnson.studio" target="_blank" rel="noopener">Contact</a>
    </div>
    <br/>
    <p>
      <strong>TJ Johnson is an interactive developer/engineer whose work centers around the internet and its effects on the human experiences in music and media, present, past and future.</strong> 
      <br/><br/>
      She gathers inspiration for projects from utopic reflections on pop culture from the 1980s-2000s by re-contextualizing the objects and media from this time period into future scenarios.
      <br/><br/>
      When not imagining the future, TJ is an avid vinyl collector with an affection for Jazz
      <br/><br/>
      She received her B.A. in Radio, Television and Film from Howard University in Washington, D.C. and her M.F.A. in Design & Technology from the Parsons School of Design in New York City
    </p>
    `,
  400,
  "Welcome",
);
