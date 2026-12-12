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
import teamEvent from '../assets/images/team-event.jpg';
import teamField from '../assets/images/team-field.jpg';

export const site = {
  name: 'Jesus Lovers Network',
  short: 'JLN',
  motto: 'The world is our parish',
  description:
    'Jesus Lovers Network raises young people to become lovers of Christ through school evangelism, prayer, conferences and crusades.',
};

// The home page hero fades through these photos in order, about every 6 seconds.
// `position` (optional) moves the crop, e.g. 'center 30%'.
export const heroSlides: { image: ImageMetadata; alt: string; position?: string }[] = [
  { image: teamEvent, alt: 'The Jesus Lovers Network team together at an outreach' },
  { image: crusadeNight, alt: 'An evening crowd gathered at the Jesus the Way crusade', position: 'center 55%' },
  { image: filmshowIgbala, alt: 'Students watching a gospel film show in a school hall', position: 'center 45%' },
  { image: evangelismMeritLand, alt: 'School evangelism at Merit Land School, Ota', position: 'center 45%' },
  { image: ministryCrowd, alt: 'Prayer and ministry at an outreach', position: 'center 40%' },
  { image: teamField, alt: 'Team members standing together on a school field', position: 'center 40%' },
];

export const nav = [
  { label: 'About', href: '#about' },
  { label: 'Programmes', href: '#programmes' },
  { label: 'Light-Up', href: '#light-up' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Testimonies', href: '#testimonies' },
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
  role: 'Set-Man, Jesus Lovers Network',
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

export const testimonies = [
  {
    quote:
      'My parents had not been together for a long time. During LUC 2025, I asked God to bring them together again, and He did. Now they are together.',
    name: 'Olaranrewaju Aina S.',
  },
  {
    quote:
      'I am thanking God for restoring my sight. I couldn’t see well before LUC 2025, but after the prayers by the pastor I began to see clearly.',
    name: 'Ogbonna Favour',
  },
  {
    quote:
      'During LUC 2025 my mum was sick. The pastor prayed and she became well. My phone was also stolen around that time — I asked God for a new one and He provided one much better than the former.',
    name: 'Onyema Esther',
  },
  {
    quote:
      'I am thanking God for my sister. During the programme she was called out and prayed for. She couldn’t hear in her right ear for many years, but after the prayer she can now hear.',
    name: 'David Chukwukadibia',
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
  { handle: 'Jesusloversnetwork' },
  { handle: 'JesusLoversNetwork_25' },
  { handle: 'JesusLoversNetworkpage' },
];
