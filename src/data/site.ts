// All of the site's words live here, so updating the website mostly means
// editing this one file.

import filmshowIgbala from '../assets/images/filmshow-igbala.jpg';
import filmshowStMichael from '../assets/images/filmshow-st-michael.jpg';
import evangelismMeritLand from '../assets/images/evangelism-merit-land.jpg';
import evangelismIgbala from '../assets/images/evangelism-igbala.jpg';
import lucSpeaker from '../assets/images/luc-2025-speaker.jpg';
import lucPrayer from '../assets/images/luc-2025-prayer.jpg';
import lucMinister from '../assets/images/luc-2025-minister.jpg';
import crusadeNight from '../assets/images/crusade-2025-night.jpg';
import crusadePreaching from '../assets/images/crusade-2025-preaching.jpg';
import ministryPrayer from '../assets/images/ministry-prayer.jpg';
import ministryCrowd from '../assets/images/ministry-crowd.jpg';

// 2026 gallery
import g26StBenedictTeaching from '../assets/images/gallery-2026/st-benedict-teaching.jpg';
import g26StBenedictPrayer from '../assets/images/gallery-2026/st-benedict-prayer.jpg';
import g26StBenedictPupils from '../assets/images/gallery-2026/st-benedict-pupils.jpg';
import g26SangoFilm from '../assets/images/gallery-2026/sango-ota-high-film.jpg';
import g26SangoWorship from '../assets/images/gallery-2026/sango-ota-high-worship.jpg';
import g26SangoPrayer from '../assets/images/gallery-2026/sango-ota-high-prayer.jpg';
import g26HandsRaised from '../assets/images/gallery-2026/outreach-hands-raised.jpg';
import g26AltarCall from '../assets/images/gallery-2026/outreach-altar-call.jpg';
import g26Students from '../assets/images/gallery-2026/outreach-students.jpg';
import g26AwardGroup from '../assets/images/gallery-2026/luc-award-group.jpg';
import g26AwardWinner from '../assets/images/gallery-2026/luc-award-winner.jpg';
import g26AwardBoys from '../assets/images/gallery-2026/luc-award-boys.jpg';
import g26Teaching from '../assets/images/gallery-2026/outreach-teaching.jpg';
import g26Ministry from '../assets/images/gallery-2026/outreach-ministry.jpg';
import g26Evening from '../assets/images/gallery-2026/evening-outreach.jpg';
import g26EveningPrayer from '../assets/images/gallery-2026/evening-prayer.jpg';

export const site = {
  name: 'Jesus Lovers Network',
  short: 'JLN',
  motto: 'The world is our parish',
  description:
    'Jesus Lovers Network raises young people to become lovers of Christ through school evangelism, prayer, conferences and crusades.',
};

export const nav = [
  { label: 'About', href: '#about' },
  { label: 'Programmes', href: '#programmes' },
  { label: 'Light-Up', href: '#light-up' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Testimonies', href: '#testimonies' },
  { label: 'Volunteer', href: '#volunteer' },
];

export const vision =
  'To catch them young, and raise young minds to become lovers of Christ (Joel 2:28). Reaching the unreached and reconciling men back to the Father. Establishing the kingdom of God — the gospel, revival, salvation, healings and miracles — through united prayer, worship, evangelism and conferences in all nations.';

export const mission = [
  'Invading communities, schools, campuses, hospitals, prisons, cities and the world at large, fulfilling the mandate of the kingdom through organised outreaches, conferences and crusades.',
  'Organising mentorship structures for adolescents and youth, enabling healthy spiritual and all-round growth so they are fully equipped to take over the world for Christ.',
];

export const values = [
  { title: 'Experiential knowledge of God', ref: '2 Peter 1:3 · John 17:3' },
  { title: 'A life of prayer', ref: 'Luke 18:1 · 1 Thessalonians 5:17' },
  { title: 'Godly conduct', ref: 'Colossians 1:10' },
  { title: 'Standing on the truth of the Word', ref: 'Ephesians 6:14' },
  { title: 'Knowing no man by the flesh', ref: '2 Corinthians 5:16' },
  { title: 'Excellence', ref: 'Philippians 1:10 · Colossians 3:23–24 · Daniel 6:3' },
];

export const setMan = {
  name: 'Evangelist David S. Eze',
  role: 'Visionary Leader, Jesus Lovers Network',
  bio: [
    'Evangelist David S. Eze is passionate to see young souls come to Christ and live a purposeful life according to God’s original order and ordination for their lives.',
    'His desire is to see youths and teenagers set on fire, with hearts burning for Jesus and taking over the world for Christ. He loves to see young souls saved, converted to the kingdom of light and delivered from the oppression of darkness.',
    'He organises outreaches in communities and secondary schools to see the gospel of Christ bring salvation to many lives.',
  ],
};

export const programmes = [
  {
    title: 'Light-Up Conference',
    tag: 'Annual',
    text: 'We gather students from various schools to raise, equip and empower them in the Word of God to face life victoriously. The maiden edition held in April 2025.',
    image: lucSpeaker,
    alt: 'A student speaking at the Light-Up Conference 2025',
  },
  {
    title: 'School Evangelism & Film Shows',
    tag: 'Weekly',
    text: 'Weekly outreaches to schools, sharing the gospel through film shows and messages that bring students into the plan of God for their lives.',
    image: filmshowIgbala,
    alt: 'Students watching a gospel film show in a school hall',
  },
  {
    title: '10-Hour Prayers',
    tag: 'Bi-monthly',
    text: 'A prayer meeting where we intercede for communities, individuals, families and nations — a place where people are forged into God’s purposes for their lives.',
    image: ministryPrayer,
    alt: 'A minister praying for a young person',
  },
  {
    title: 'Annual Crusade',
    tag: 'Yearly',
    text: 'Crusades and outreaches in communities to reach the lost, alongside giving welfare materials to community members.',
    image: crusadeNight,
    alt: 'An evening crowd gathered at the Jesus the Way crusade',
  },
];

export const lightUp = {
  paragraphs: [
    'Light-Up Conference is an annual Christian programme organised by Jesus Lovers Network, dedicated to the spiritual, academic and personal development of secondary school students. Students from different schools gather for a purposeful time focused on faith, character and excellence.',
    'Through sound biblical teaching and carefully planned sessions, facilitators and seasoned speakers engage students on mindset, time management, leadership and personal responsibility — the things that shape how they learn and live. Skill-acquisition sessions open their eyes to practical competencies, creativity and innovation for their future careers.',
  ],
  pillars: ['Spiritual growth', 'Academic excellence', 'Character & leadership', 'Practical skills'],
  maiden:
    'The maiden edition held in 2025 at Merit Land Schools, Sango Ota, with three schools taking part. Sanitary pads were given to the girls and gifts were shared among the students.',
  images: [
    { image: lucPrayer, alt: 'A student in prayer during the Light-Up Conference 2025' },
    { image: lucMinister, alt: 'A minister speaking to students at the Light-Up Conference 2025' },
  ],
};

export const gallery = [
  { image: filmshowIgbala, caption: 'Film show at Igbala Community High School, Ota', wide: true },
  { image: lucSpeaker, caption: 'Light-Up Conference at Merit Land School, 2025', tall: true },
  { image: evangelismMeritLand, caption: 'School evangelism at Merit Land School, Ota' },
  { image: crusadePreaching, caption: 'Jesus the Way Crusade, 2025', tall: true },
  { image: evangelismIgbala, caption: 'School evangelism at Igbala Community High School, Ota' },
  { image: filmshowStMichael, caption: 'Film show at St. Michael High School, Ota' },
  { image: ministryCrowd, caption: 'Prayer and ministry at an outreach', wide: true },
  { image: crusadeNight, caption: 'Jesus the Way Crusade, 2025' },
];

// School names in these captions come from signs and uniforms in the photos.
export const gallery2026 = [
  { image: g26AwardGroup, caption: 'Light-Up Conference 2026 award presentation', wide: true },
  { image: g26AwardWinner, caption: 'Light-Up Conference 2026 award winner, Irinze Victor', tall: true },
  { image: g26SangoFilm, caption: 'Film show at Sango Ota High School' },
  { image: g26StBenedictPrayer, caption: 'Prayer at St. Benedict Schools' },
  { image: g26SangoPrayer, caption: 'Students in prayer at Sango Ota High School', tall: true },
  { image: g26HandsRaised, caption: 'Hands raised in worship during a school outreach', wide: true },
  { image: g26StBenedictPupils, caption: 'Pupils listening at St. Benedict Schools', tall: true },
  { image: g26AltarCall, caption: 'Altar call during a school outreach' },
  { image: g26Evening, caption: 'Evening outreach at God’s Will Lifeline Schools', wide: true },
  { image: g26EveningPrayer, caption: 'Prayer at an evening outreach', tall: true },
  { image: g26StBenedictTeaching, caption: 'Teaching at St. Benedict Schools' },
  { image: g26SangoWorship, caption: 'Worship at Sango Ota High School', tall: true },
  { image: g26Students, caption: 'With students after a school outreach', wide: true },
  { image: g26AwardBoys, caption: 'Celebrating the Light-Up Conference 2026 award', tall: true },
  { image: g26Teaching, caption: 'Sharing the Word in a classroom', tall: true },
  { image: g26Ministry, caption: 'Ministering to students', tall: true },
];

export const volunteer = {
  intro:
    'There is a place for you in what God is doing through Jesus Lovers Network. Bring your gifts, your time and your heart — and serve alongside a family that loves Jesus and loves young people.',
  // The Join button opens WhatsApp with this message ready to send.
  joinLink:
    'https://wa.me/2348139183140?text=' +
    encodeURIComponent('Hello Jesus Lovers Network, I would like to join the volunteer team.'),
};

export const volunteerTeams = [
  { name: 'Media Team', text: 'Photos, videos, design and social media.', icon: 'camera' },
  { name: 'Welfare Team', text: 'Caring for people and running welfare drives.', icon: 'heart' },
  { name: 'Outreach Team', text: 'Taking the gospel to schools and communities.', icon: 'megaphone' },
  { name: 'Logistics & Planning Team', text: 'Planning events and moving the team.', icon: 'calendar' },
] as const;

// Testimonies are shown newest first. `source` is the small label on each card.
// Separate paragraphs inside a quote with a blank line (\n\n).
export const testimonies = [
  {
    source: 'My JLN Story · 2026',
    name: 'Bro. Abraham',
    quote:
      'My life has not been the same. I left the ways I usually behaved in secondary school; my thinking pattern and lifestyle changed. LUC 2026 stood out for me — I saw the way the power of God moved. I was really touched and it stirred my hunger for God.\n\nI usually asked God that I need a place to worship that is near my house, and JLN happened to start a fellowship near my house. God answered my prayer.',
  },
  {
    source: 'My JLN Story · 2026',
    name: 'Bro. Miracle',
    quote:
      'God brought me out from street life and the ways I lived before. God has changed my life. He has ignited my prayer life — from the 24-hour prayers, my prayers changed. God has also taught me to talk to people; I can now give advice to people and proffer solutions.',
  },
  {
    source: 'My JLN Story · 2026',
    name: 'Bro. Gabriel',
    quote:
      'One of the days, Evang. David came to our school and talked to us on being disciplined, and that the act of discipline can change my life. That word stood out for me and I began to work with it. I used to be stubborn before, but because of that word I began to ask God, “How can I be disciplined?” The Holy Spirit made me understand that I can be disciplined by reading the Word and following God’s way.\n\nGradually, I began to see changes in my life that were noticed even in my home, and it was also noticed by my principal. And as God will have it, in SS 3, I have been elected the head boy of my secondary school.',
  },
  {
    source: 'My JLN Story · 2026',
    name: 'Sis. Lydia',
    quote:
      'I’m grateful to God for Jesus Lovers Network. These two years, I can testify that I have not lost my phone — before now, I usually lost my phone. I want to thank God for our Thursday programmes; I always get a word of encouragement and a word of comfort every time I come. I also want to thank God for expanding the vision of my AI tutoring to schools, and for the gift of a mentor for timely direction.',
  },
  {
    source: 'My JLN Story · 2026',
    name: 'Bro. Precious',
    quote:
      'Joining JLN was God-orchestrated. I want to thank God that at every meeting I come for, the atmosphere of God’s presence is constant. Also, I want to thank God for the love that has been shown to me here.',
  },
  {
    source: 'My JLN Story · 2026',
    name: 'Sis. Timmy',
    quote:
      'JLN has really taught me about sacrifice and interceding for people you do not even know or may never meet — and these are the kind of prayers that Jesus values. Also, JLN is that community: I know I have people and I am not alone.\n\nAlso, timely answers to questions that have been on my mind. During meetings, Evang. David could randomly be talking about something, and that brings answers to my questions.',
  },
  {
    source: 'My JLN Story · 2026',
    name: 'Sis. Peace',
    quote:
      'Being part of Jesus Lovers Network in school has impacted my life in a beautiful way. Whenever we host the pastor, there’s always this uplifting spirit I can’t really explain. His teachings and words of impact are things that stay with me long after the gathering is over.\n\nOne major thing the experience has changed in me is my attitude towards worship. Before now, I naturally preferred praise because I love dancing and expressing my joy through it. I didn’t really take worship as seriously as I do now. But through his teachings and the atmosphere during those gatherings, I began to develop a deeper love for worship. I started understanding that worship is more than just singing; it’s a way of connecting deeply with God. I still love praises oo, but the spirit of worship during and after the school fellowship is actually top notch. Today, I genuinely enjoy worship because it helps me feel more connected to God and strengthens my spiritual life. It leads me to the Spirit.\n\nBefore encountering Jesus Lovers Network, I was always stuttering while praying in public, because my worship foundation wasn’t really strong — but now I even volunteer to pray among family and friends. I’m grateful to Jesus Lovers Network for being part of this beautiful transformation in my walk with God. Thank God for using Jesus Lovers Network to bless me too.',
  },
  {
    source: 'Light-Up Conference 2025',
    name: 'Olaranrewaju Aina S.',
    quote:
      'My parents had not been together for a long time. During LUC 2025, I asked God to bring them together again, and He did. Now they are together.',
  },
  {
    source: 'Light-Up Conference 2025',
    name: 'Ogbonna Favour',
    quote:
      'I am thanking God for restoring my sight. I couldn’t see well before LUC 2025, but after the prayers by the pastor I began to see clearly.',
  },
  {
    source: 'Light-Up Conference 2025',
    name: 'Onyema Esther',
    quote:
      'During LUC 2025 my mum was sick. The pastor prayed and she became well. My phone was also stolen around that time — I asked God for a new one and He provided one much better than the former.',
  },
  {
    source: 'Light-Up Conference 2025',
    name: 'David Chukwukadibia',
    quote:
      'I am thanking God for my sister. During the programme she was called out and prayed for. She couldn’t hear in her right ear for many years, but after the prayer she can now hear.',
  },
];

export const partnership = {
  intro:
    'Your partnership and sponsorship play a vital role in making our outreaches a success. We are truly grateful for your commitment to seeing the gospel preached to the younger generation and across communities.',
  needs: [
    { title: 'Generators', text: 'To power film shows in schools and communities.' },
    { title: 'A team bus', text: 'To carry the team to outreach locations, some of them far away.' },
    { title: 'Public address system', text: 'Speakers for school outreaches and crusades.' },
  ],
  whatsapp: [
    { display: '0813 918 3140', link: 'https://wa.me/2348139183140' },
    { display: '0811 605 2976', link: 'https://wa.me/2348116052976' },
  ],
  bank: { bank: 'First Bank', accountName: 'Omeire Mercy Chidera', accountNumber: '3098807319' },
  form: 'https://docs.google.com/forms/d/e/1FAIpQLScnG5BbmvLE389fDpDK1F_DNx9HQjnxVb3XpJfmUEiooFPA8g/viewform',
};

// Platforms are not known yet: add a `url` to each handle to turn it into a link.
export const socials: { handle: string; platform?: string; url?: string }[] = [
  { handle: 'Jesuslovers_network' },
  { handle: 'jesusloversnetwork', platform: 'Instagram', url: 'https://www.instagram.com/jesusloversnetwork/' },
  { handle: 'JesusLoversNetwork_25' },
  { handle: 'JesusLoversNetworkpage' },
];
