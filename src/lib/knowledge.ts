// Knowledge section content. Source of truth: allstar-knowledge-base.md (2026-09-30).
// Rules: price only as the $179-$249/month range; no ratings, review or student counts,
// testimonials, results promises, exact kids class times, other locations, or lineage chain.
export interface KSection { h: string; p?: string; items?: string[] }
export interface KFaq { q: string; a: string }
export interface KLink { href: string; label: string }
export interface KItem {
  slug: string;
  navLabel: string;
  title: string;
  description: string;
  q: string;
  a: string; // direct answer, 40-60 words
  sections: KSection[];
  faqs: KFaq[]; // extra Q&As (the main Q/A is added automatically)
  learnMore: KLink[];
  related: string[]; // other knowledge slugs
}

export const knowledge: KItem[] = [
  {
    slug: 'what-is-brazilian-jiu-jitsu',
    navLabel: 'What is Brazilian Jiu-Jitsu?',
    title: 'What Is Brazilian Jiu-Jitsu? Who Is It For? | AllStar',
    description: 'Brazilian Jiu-Jitsu is a grappling art built on leverage, position and submissions. Learn who it suits and how to try it free in Union, NJ.',
    q: 'What is Brazilian Jiu-Jitsu and who is it for?',
    a: 'Brazilian Jiu-Jitsu (BJJ) is a grappling martial art with no striking. It uses leverage, body position and submissions, so technique matters more than strength. At AllStar Martial Arts in Union, NJ, adults 14 and up of every level can train, and beginners are welcome.',
    sections: [
      { h: 'How BJJ works', p: 'You learn to control a partner on the ground, escape bad positions and finish with submissions. Tapping stops the action immediately, so training stays controlled.' },
      { h: 'Who trains at AllStar', items: ['Adults 14 and up, all levels', 'Women train in the same classes as men', 'Students in their 50s and 60s', 'Kids through Cubs (ages 4 to 7) and Lions (ages 7 to 13)'] },
      { h: 'Do I have to compete?', p: 'No. Competing is optional, and most adults never compete.' },
    ],
    faqs: [
      { q: 'Is there striking in BJJ?', a: 'No. BJJ is grappling. It is about leverage, position and control rather than punches or kicks.' },
    ],
    learnMore: [{ href: '/adult-bjj/', label: 'Adult BJJ at AllStar' }, { href: '/kids/', label: 'Kids martial arts' }],
    related: ['bjj-for-beginners', 'bjj-vs-muay-thai-vs-mma', 'first-bjj-class'],
  },
  {
    slug: 'bjj-for-beginners',
    navLabel: 'Is BJJ good for beginners?',
    title: 'Is BJJ Good for Beginners? No Experience Needed',
    description: 'Yes, BJJ suits complete beginners. Most AllStar students in Union, NJ start at zero, with a structured beginner curriculum and new people every week.',
    q: 'Is BJJ good for beginners, and do I need experience?',
    a: 'Yes, BJJ is a good fit for beginners, and you do not need any experience. Most students at AllStar Martial Arts in Union, NJ start at zero. There is a structured beginner curriculum, and new people start every week, so you will not be the only one learning.',
    sections: [
      { h: 'How beginners are handled', items: ['Your first 6 months are in a Fundamentals-style class', 'Beginners are paired with experienced partners who guide rather than test', 'Live rolling is at controlled intensity', 'After about 6 months you can join general classes with open rolling'] },
      { h: 'Do I need to be in shape or flexible?', p: 'No. You get in shape by training, and you set the pace. Technique matters more than strength.' },
      { h: 'Will I get hurt?', p: 'Every sport carries some risk. The gym controls intensity, does not put new students in hard rolling, and tapping stops the action right away. If you have a health concern, check with your doctor first.' },
    ],
    faqs: [
      { q: 'Can I try BJJ before joining?', a: 'Yes. The free trial is 2 weeks of unlimited classes with no credit card and no contract, and a gi is provided.' },
    ],
    learnMore: [{ href: '/adult-bjj/', label: 'Adult BJJ at AllStar' }, { href: '/bjj-over-40/', label: 'BJJ over 40' }],
    related: ['first-bjj-class', 'free-trial', 'what-to-bring-to-bjj'],
  },
  {
    slug: 'bjj-vs-muay-thai-vs-mma',
    navLabel: 'BJJ vs Muay Thai vs MMA',
    title: 'BJJ vs Muay Thai vs MMA: Which Should You Try?',
    description: 'BJJ is grappling, Muay Thai is striking, MMA combines both with wrestling. See how they differ and which fits you at AllStar in Union, NJ.',
    q: 'What is the difference between BJJ, Muay Thai and MMA?',
    a: 'BJJ is grappling with no striking. Muay Thai is striking with fists, elbows, knees and shins, plus the clinch. MMA blends BJJ, Muay Thai and wrestling. AllStar Martial Arts in Union, NJ teaches all three for adults 14 and up, and one free trial covers them.',
    sections: [
      { h: 'Brazilian Jiu-Jitsu', p: 'Leverage, position and submissions on the ground. No striking.' },
      { h: 'Muay Thai', p: 'Pad work, conditioning and technique. AllStar kickboxing is Muay Thai. Sparring is only for experienced members whom the coaches approve.' },
      { h: 'MMA', p: 'Classes connect the clinch to the takedown to the ground. No wrestling background is needed. Sparring is only for experienced members whom the coaches approve.' },
      { h: 'Boxing and Wrestling', p: 'AllStar also offers Boxing and Wrestling. They are not on the full class schedule yet, so the team can tell you when those sessions run.' },
      { h: 'Can I train more than one?', p: 'Yes. Many students cross-train BJJ and Muay Thai. The free trial lets adults sample Adult BJJ, Muay Thai and MMA.' },
    ],
    faqs: [
      { q: 'Is kickboxing different from Muay Thai at AllStar?', a: 'No. AllStar kickboxing is Muay Thai. Muay Thai adds elbows, knees and the clinch to punches and kicks.' },
    ],
    learnMore: [{ href: '/adult-bjj/', label: 'Adult BJJ' }, { href: '/adult-muay-thai/', label: 'Adult Muay Thai' }, { href: '/adult-mma/', label: 'Adult MMA' }],
    related: ['what-is-brazilian-jiu-jitsu', 'free-trial', 'bjj-for-beginners'],
  },
  {
    slug: 'first-bjj-class',
    navLabel: 'What happens in a first BJJ class?',
    title: 'What Happens in Your First BJJ Class? | AllStar',
    description: 'Your first BJJ class: a warm-up, partner technique and light live rolling. See what to expect at AllStar Martial Arts in Union, NJ.',
    q: 'What happens in a first BJJ class?',
    a: 'A beginner class starts with a 10-minute warm-up, then about 35 minutes of technique with a partner, then about 15 minutes of live rolling at controlled intensity. Your partner is an experienced student who guides you. You do not need experience or your own gear for the trial.',
    sections: [
      { h: 'Class outline', items: ['Warm-up, 10 minutes: shrimping and rolls', 'Technique, 35 minutes: learn moves with a partner', 'Live rolling, 15 minutes: controlled intensity'] },
      { h: 'Before class', p: 'Book your free trial first so the team is ready for you. The team then reaches out to confirm your first class. Wear comfortable athletic clothes and bring a water bottle.' },
      { h: 'Adult class times', p: 'Adult classes run weekday evenings at 6, 7 and 8 PM and on Saturday mornings. The team confirms which class fits you.' },
    ],
    faqs: [
      { q: 'Do I have to spar in my first class?', a: 'Live rolling is at controlled intensity, and new students are not put into hard rolling.' },
    ],
    learnMore: [{ href: '/adult-bjj/', label: 'Adult BJJ' }, { href: '/trial/', label: 'Book your free trial' }],
    related: ['what-to-bring-to-bjj', 'free-trial', 'bjj-for-beginners'],
  },
  {
    slug: 'bjj-for-self-defense',
    navLabel: 'Is BJJ good for self-defense?',
    title: 'Is BJJ Good for Self-Defense? | AllStar Union NJ',
    description: 'BJJ teaches practical self-defense: escape bad positions, get on top and control. Learn how AllStar in Union, NJ teaches it, at any size or age.',
    q: 'Is BJJ good for self-defense?',
    a: 'Yes. BJJ teaches practical self-defense on the ground: escape bad positions first, then get on top, then control. It relies on leverage rather than strength, so it suits any size or age. At AllStar in Union, NJ, self-defense is taught through the adult BJJ program.',
    sections: [
      { h: 'How the curriculum is ordered', p: 'Escapes come first, then top control, then submissions. The training is non-competitive.' },
      { h: 'Who it is for', p: 'Adults 14 and up, at any size or age. Technique and leverage matter more than strength.' },
      { h: 'Where to train', p: 'There is no separate self-defense booking. You join adult BJJ classes, and the free trial lets you start.' },
    ],
    faqs: [
      { q: 'Do I need to be strong or athletic?', a: 'No. BJJ rewards technique and leverage over strength, and you get in shape by training.' },
    ],
    learnMore: [{ href: '/self-defense/', label: 'Self-defense at AllStar' }, { href: '/adult-bjj/', label: 'Adult BJJ' }],
    related: ['what-is-brazilian-jiu-jitsu', 'bjj-for-women', 'first-bjj-class'],
  },
  {
    slug: 'self-defense-for-women',
    navLabel: 'Do you teach self-defense for women?',
    title: 'Self-Defense for Women in Union, NJ | AllStar Martial Arts',
    description: 'Women learn self-defense in the adult BJJ classes at AllStar in Union, NJ. Escapes first, careful partner pairing, beginners welcome.',
    q: 'Do you teach self-defense for women?',
    a: 'Yes. At AllStar Martial Arts in Union, NJ, women learn self-defense in the adult BJJ classes, alongside everyone else. The training starts with escapes from bad positions and relies on leverage rather than strength. A separate women\'s self-defense class is planned for the future.',
    sections: [
      { h: 'How it works now', p: 'There is no separate women\'s class yet. Women join the adult BJJ classes, where self-defense is part of the curriculum.' },
      { h: 'What to expect', items: ['Escapes first, then getting on top and controlling', 'Careful partner pairing for beginners', 'No experience or fitness level needed', 'Adults 14 and up'] },
    ],
    faqs: [
      { q: 'Is there a women-only self-defense class?', a: 'Not yet. One is planned. For now, self-defense is taught in the adult BJJ classes.' },
    ],
    learnMore: [{ href: '/self-defense/', label: 'Self-defense at AllStar' }, { href: '/bjj-for-women/', label: 'BJJ for women at AllStar' }],
    related: ['bjj-for-women', 'bjj-for-self-defense', 'free-trial'],
  },
  {
    slug: 'bjj-for-women',
    navLabel: 'Is BJJ good for women?',
    title: 'BJJ for Women in Union, NJ | AllStar Martial Arts',
    description: 'Women train in every AllStar class in Union, NJ. Partners are paired carefully, beginners are welcome, and you can ease in at your own pace.',
    q: 'Is BJJ a good fit for women, and how are classes set up?',
    a: 'Yes. Women train at every belt level at AllStar Martial Arts in Union, NJ. There is no separate women-only class: women train in the same classes as men. Partners are paired carefully, especially for beginners, and the culture is respectful. You can ease in slowly.',
    sections: [
      { h: 'What to expect', items: ['Same classes and same curriculum as everyone else', 'Careful partner pairing for beginners', 'No experience needed', 'Nothing to bring for the free trial except comfortable athletic clothes and water'] },
      { h: 'Is it safe training with men?', p: 'Partners are paired carefully and the gym controls intensity. If you want to ease in slowly, the gym can accommodate that.' },
    ],
    faqs: [
      { q: 'Is there a women-only BJJ class?', a: 'No. Women train in the same classes as men, with careful partner pairing.' },
    ],
    learnMore: [{ href: '/bjj-for-women/', label: 'BJJ for women at AllStar' }, { href: '/adult-bjj/', label: 'Adult BJJ' }],
    related: ['bjj-for-beginners', 'bjj-for-self-defense', 'free-trial'],
  },
  {
    slug: 'bjj-after-40',
    navLabel: 'Can I start BJJ after 40?',
    title: 'Can You Start BJJ After 40? | AllStar Union NJ',
    description: 'Yes, you can start BJJ after 40. Students in their 50s and 60s train at AllStar in Union, NJ. You set the pace, and hard rolling is not for new students.',
    q: 'Can I start BJJ after 40?',
    a: 'Yes. Students in their 50s and 60s train at AllStar Martial Arts in Union, NJ, and many started after 40. BJJ rewards technique over strength, you set the pace, and new students are not put into hard rolling. Two to three classes a week is a suggested rhythm.',
    sections: [
      { h: 'Why it works', p: 'Leverage, timing and position reward technique over strength. You get in shape by training, so you do not need to be fit first.' },
      { h: 'How to start', items: ['Begin with the free 2-week trial', 'Train 2 to 3 times a week', 'Take it at your own pace', 'Check with your doctor if you have health concerns'] },
    ],
    faqs: [
      { q: 'Am I too old or out of shape for BJJ?', a: 'No. Students in their 50s and 60s train here, and you get in shape by training.' },
    ],
    learnMore: [{ href: '/bjj-over-40/', label: 'BJJ over 40 at AllStar' }, { href: '/adult-bjj/', label: 'Adult BJJ' }],
    related: ['bjj-for-beginners', 'first-bjj-class', 'free-trial'],
  },
  {
    slug: 'free-trial',
    navLabel: 'What is the free 2-week trial?',
    title: 'Free 2-Week BJJ Trial in Union, NJ | AllStar',
    description: 'AllStar offers 2 weeks of unlimited classes, free. No credit card, no contract. Adults sample BJJ, Muay Thai and MMA. See how to book.',
    q: 'What is the free 2-week trial at AllStar?',
    a: 'The free trial is 2 weeks of unlimited classes at AllStar Martial Arts in Union, NJ. There is no credit card, no contract and no commitment. A gi and any gear needed are provided. If it is not for you, you owe nothing.',
    sections: [
      { h: 'What you can try', items: ['Adults: Adult BJJ, Muay Thai and MMA', 'Kids: their age group, Cubs (4 to 7) or Lions (7 to 13)'] },
      { h: 'How to book', items: ['Fill out the form on allstarbjj.com, or call (908) 341-1131', 'Pick a date and time on the online calendar', 'The team reaches out to confirm your first class'] },
      { h: 'What to bring', p: 'Comfortable athletic clothes and a water bottle.' },
    ],
    faqs: [
      { q: 'Do I need experience for the trial?', a: 'No. Most students start at zero, and there is a structured beginner curriculum.' },
      { q: 'Can I watch a class first?', a: 'Yes. Call (908) 341-1131 to set it up. Booking first is best so the team is ready for you.' },
    ],
    learnMore: [{ href: '/trial/', label: 'Book your free trial' }, { href: '/adult-bjj/', label: 'Adult BJJ' }],
    related: ['bjj-cost-union-nj', 'what-to-bring-to-bjj', 'first-bjj-class'],
  },
  {
    slug: 'bjj-cost-union-nj',
    navLabel: 'How much does BJJ cost in Union, NJ?',
    title: 'How Much Does BJJ Cost in Union, NJ? | AllStar',
    description: 'AllStar memberships run $179 to $249 a month depending on the program. Start with a free 2-week trial, no card and no contract.',
    q: 'How much does BJJ cost in Union, NJ?',
    a: 'AllStar Martial Arts memberships run $179 to $249 a month depending on the program. The team goes over exact options in person after your free trial. The trial itself is 2 weeks of unlimited classes, free, with no credit card and no contract.',
    sections: [
      { h: 'How to get exact numbers', p: 'Try the free trial first. Afterward the team explains the options that fit your goals. You can also call (908) 341-1131.' },
      { h: 'Uniforms and gear', p: 'You do not need a gi for the trial. The team will tell you about uniforms after.' },
    ],
    faqs: [
      { q: 'Is the trial really free?', a: 'Yes. It is 2 weeks of unlimited classes with no credit card and no contract.' },
    ],
    learnMore: [{ href: '/trial/', label: 'Book your free trial' }, { href: '/adult-bjj/', label: 'Adult BJJ' }],
    related: ['free-trial', 'what-to-bring-to-bjj', 'bjj-for-beginners'],
  },
  {
    slug: 'kids-bjj-classes',
    navLabel: 'Kids BJJ: Cubs and Lions',
    title: 'Kids BJJ in Union, NJ: Cubs (4-7), Lions (7-13)',
    description: 'AllStar kids programs in Union, NJ: Cubs for ages 4 to 7 and Lions for ages 7 to 13. Free 2-week trial, no contract, parents watch from the lobby.',
    q: 'What kids BJJ classes does AllStar offer?',
    a: 'AllStar Martial Arts in Union, NJ offers two kids programs. Cubs is for ages 4 to 7, with games, listening skills and intro grappling. Lions is for ages 7 to 13, with real BJJ technique taught safely. There is no striking in either program. Both start with a free trial.',
    sections: [
      { h: 'Cubs, ages 4 to 7', items: ['Bow in, warm-up games, one technique, a mat game, bow out', 'About 45 minutes', 'No striking and no rough rolling', 'Kids move up to Lions at age 7'] },
      { h: 'Lions, ages 7 to 13', items: ['Takedowns, escapes, positions and submissions taught safely', 'About 45 to 60 minutes', 'Controlled, supervised rolling; coaches decide when a kid is ready for more', 'Belts: white, grey, yellow, orange, green, then adult ranks'] },
      { h: 'Class times', p: 'Kids classes run weekday afternoons and Saturday mornings. Times change by session, so the team confirms your child\'s exact class when you book.' },
      { h: 'Parents', p: 'Parents can watch from the lobby. Free on-site parking is available for drop-off and pick-up.' },
    ],
    faqs: [
      { q: 'What if my child is shy or cries in the first class?', a: 'That is common. Try a few classes. Parents can stay in the lobby, and by class three or week two most kids settle in.' },
      { q: 'Can siblings train?', a: 'Yes. Many families have a Cubs kid and a Lions kid.' },
    ],
    learnMore: [{ href: '/kids/', label: 'Kids martial arts' }, { href: '/preschool/', label: 'Cubs preschool program' }, { href: '/kids-bjj/', label: 'Lions kids BJJ' }],
    related: ['free-trial', 'what-to-bring-to-bjj', 'where-is-allstar-martial-arts'],
  },
  {
    slug: 'what-to-bring-to-bjj',
    navLabel: 'What should I bring to my first class?',
    title: 'What to Bring to Your First BJJ Class | AllStar',
    description: 'For your free BJJ trial at AllStar in Union, NJ, bring comfortable athletic clothes and a water bottle. A gi and gear are provided during the trial.',
    q: 'What should I bring to my first BJJ class?',
    a: 'Bring comfortable athletic clothes and a water bottle. That is all. A gi and any gear you need are provided during the free trial at AllStar Martial Arts in Union, NJ. Kids need nothing extra for the trial either, and beginners are welcome.',
    sections: [
      { h: 'After the trial', p: 'A gi is needed for BJJ once you continue. The team will tell you about uniforms after your trial.' },
      { h: 'Muay Thai gear', p: 'Hand wraps and gloves are always used in Muay Thai. They are provided during the trial.' },
      { h: 'Getting there', p: 'There is a free on-site parking lot at 1166 West Chestnut St.' },
    ],
    faqs: [
      { q: 'Do I need to buy a gi before the trial?', a: 'No. You do not need one for the trial.' },
    ],
    learnMore: [{ href: '/trial/', label: 'Book your free trial' }, { href: '/adult-bjj/', label: 'Adult BJJ' }],
    related: ['first-bjj-class', 'free-trial', 'bjj-cost-union-nj'],
  },
  {
    slug: 'where-is-allstar-martial-arts',
    navLabel: 'Where is AllStar, and where do students come from?',
    title: 'AllStar Martial Arts Location, Hours & Towns Served',
    description: 'AllStar Martial Arts is at 1166 West Chestnut St, Union, NJ 07083, (908) 341-1131. See hours, parking and the towns our students come from.',
    q: 'Where is AllStar Martial Arts, and which towns do students come from?',
    a: 'AllStar Martial Arts is at 1166 West Chestnut St, Union, NJ 07083, phone (908) 341-1131. It has one location, with free on-site parking. Students come from Union and across Union and Essex County, including Springfield, Cranford, Westfield, Maplewood and Millburn.',
    sections: [
      { h: 'Hours', items: ['Monday to Friday: 9:00 AM to 9:00 PM', 'Saturday: 9:00 AM to 1:00 PM', 'Sunday: closed'] },
      { h: 'Getting there', p: 'The gym is off Route 22. From Route 22, head south on West Chestnut. It is about 10 minutes off the Garden State Parkway.' },
      { h: 'Towns students come from', items: ['Union (in town)', 'Springfield, about 5 to 10 minutes', 'Roselle Park, about 6 minutes', 'Kenilworth, about 8 minutes', 'Cranford and Mountainside, about 10 minutes', 'Westfield and Millburn / Short Hills, about 12 minutes', 'Maplewood and Summit, about 15 minutes', 'Chatham and Livingston, about 18 minutes', 'Also Clark, Garwood, Linden, New Providence, Rahway, Scotch Plains and South Orange'] },
    ],
    faqs: [
      { q: 'Is there parking?', a: 'Yes. There is a free on-site lot, and kids drop-off and pick-up use the same lot.' },
      { q: 'Is it worth the drive if I do not live in Union?', a: 'Most students do not live in Union. Drive times from nearby towns run from about 5 to 18 minutes.' },
    ],
    learnMore: [{ href: '/union/', label: 'Martial arts in Union, NJ' }, { href: '/trial/', label: 'Book your free trial' }, { href: '/adult-bjj/', label: 'Adult BJJ' }],
    related: ['free-trial', 'coach-jamal-patterson', 'kids-bjj-classes'],
  },
  {
    slug: 'coach-jamal-patterson',
    navLabel: 'Who is Coach Jamal Patterson?',
    title: 'Who Is Coach Jamal Patterson? | AllStar Union NJ',
    description: 'Coach Jamal Patterson is the founder and head instructor of AllStar Martial Arts in Union, NJ: 5th-degree BJJ black belt under Renzo Gracie.',
    q: 'Who is Coach Jamal Patterson?',
    a: 'Jamal Patterson is the founder and head instructor of AllStar Martial Arts in Union, NJ. He is a 5th-degree Brazilian Jiu-Jitsu black belt under Renzo Gracie and an ADCC veteran. He is a former professional MMA fighter and has coached in Union since 2011.',
    sections: [
      { h: 'Background', items: ['Trained at the Renzo Gracie Academy in New York', 'ADCC veteran, the world championships of submission grappling', 'Former pro MMA fighter in the IFL and Bellator', 'UWC Light Heavyweight Champion', 'Wrestled at Blair Academy; played football and ran track at Colgate University'] },
      { h: 'Coaching', p: 'He has coached fighters from their first amateur fight into the UFC. His motto: coach first, salesperson never.' },
    ],
    faqs: [
      { q: 'How long has AllStar been open?', a: 'AllStar Martial Arts has been coaching in Union since 2011. It is family-owned and not a franchise.' },
    ],
    learnMore: [{ href: '/about-us/', label: 'About AllStar' }, { href: '/adult-bjj/', label: 'Adult BJJ' }],
    related: ['what-is-brazilian-jiu-jitsu', 'where-is-allstar-martial-arts', 'free-trial'],
  },
  {
    slug: 'what-is-muay-thai',
    navLabel: 'What is Muay Thai?',
    title: 'What Is Muay Thai? Who Is It For? | AllStar Union NJ',
    description: 'Muay Thai is the striking art of Thailand: fists, elbows, knees, shins and the clinch. See who it suits and how to try it free in Union, NJ.',
    q: 'What is Muay Thai, and who is it for?',
    a: 'Muay Thai is the striking art of Thailand. It uses fists, elbows, knees and shins, plus the clinch, which is why it is called the art of eight limbs. At AllStar Martial Arts in Union, NJ, teens and adults 14 and up train it for fitness, stand-up self-defense and real skill. Beginners are welcome.',
    sections: [
      { h: 'How a class runs', items: ['Warm-up, 10 to 15 minutes: jump rope, shadowboxing, stretching', 'Technique, 20 to 30 minutes: strikes and combinations with a partner', 'Pad rounds, 15 to 20 minutes: timed rounds on pads with rest between', 'Conditioning and cooldown, 5 to 10 minutes'] },
      { h: 'Who trains at AllStar', p: 'Teens and adults 14 and up. Most start with no combat sports experience. Women train in the same classes, with careful partner pairing. Many students over 45 train too, focusing on pad and bag work.' },
      { h: 'Is it the same as kickboxing?', p: 'At AllStar, kickboxing is Muay Thai. Muay Thai adds elbows, knees and the clinch to punches and kicks.' },
    ],
    faqs: [
      { q: 'Do I have to compete?', a: 'No. Most students never compete.' },
      { q: 'Can I train Muay Thai and BJJ?', a: 'Yes. Many students cross-train, and the free trial covers Adult BJJ, Muay Thai and MMA.' },
    ],
    learnMore: [{ href: '/adult-muay-thai/', label: 'Adult Muay Thai at AllStar' }, { href: '/blog/adult-muay-thai/adult-muay-thai-union-nj-beginners-guide/', label: 'Adult Muay Thai in Union, NJ: a beginner\'s guide' }, { href: '/blog/adult-muay-thai/muay-thai-vs-kickboxing/', label: 'Muay Thai vs kickboxing' }],
    related: ['first-muay-thai-class', 'muay-thai-beginners-sparring', 'bjj-vs-muay-thai-vs-mma'],
  },
  {
    slug: 'first-muay-thai-class',
    navLabel: 'What happens in a first Muay Thai class?',
    title: 'What Happens in Your First Muay Thai Class? | AllStar',
    description: 'Your first Muay Thai class: a warm-up, simple strikes with a partner, pad rounds and a short finish. No sparring. See what to expect in Union, NJ.',
    q: 'What happens in a first Muay Thai class?',
    a: 'Your first Muay Thai class at AllStar in Union, NJ starts with a warm-up, then a simple strike or combination drilled with a partner, then pad rounds and a short conditioning finish. You are paired with an experienced student who guides you rather than tests you. New students do not spar.',
    sections: [
      { h: 'What you will learn on day one', items: ['Stance and footwork', 'Jab and cross', 'Lead-leg round kick', 'Often a basic teep, the front push kick'] },
      { h: 'Before class', p: 'Book your free trial so the team is ready for you. Arrive 10 to 15 minutes early, and the team will show you around and help you wrap your hands. Shoes come off before you step on the mat.' },
      { h: 'Go at your own pace', p: 'Pad work is more cardio than most people expect. Take water breaks when you need them. In the conditioning finish, do what you can and do it well.' },
    ],
    faqs: [
      { q: 'Do I need to be in shape first?', a: 'No. Most students walk in with zero experience, and you get in shape by training.' },
    ],
    learnMore: [{ href: '/blog/adult-muay-thai/first-muay-thai-class-what-to-expect/', label: 'What to expect in your first Muay Thai class' }, { href: '/adult-muay-thai/', label: 'Adult Muay Thai' }, { href: '/trial/', label: 'Book your free trial' }],
    related: ['what-to-bring-to-muay-thai', 'muay-thai-beginners-sparring', 'free-trial'],
  },
  {
    slug: 'what-to-bring-to-muay-thai',
    navLabel: 'What should I bring to Muay Thai?',
    title: 'What to Bring to Your First Muay Thai Class | AllStar',
    description: 'For your first Muay Thai class at AllStar in Union, NJ, bring workout clothes and water. Hand wraps and gloves are provided during the free trial.',
    q: 'What should I bring to my first Muay Thai class?',
    a: 'Bring workout clothes, such as shorts and a T-shirt that are not baggy, and a water bottle. Hand wraps and gloves are always used in Muay Thai, and they are provided during the free trial at AllStar Martial Arts in Union, NJ. Eat a light meal about two hours before class.',
    sections: [
      { h: 'On the day', p: 'Get there 10 to 15 minutes early. The team helps you wrap your hands the first time. It looks tricky for about 30 seconds, then it is easy.' },
      { h: 'After the trial', p: 'The team will tell you which gloves and wraps to get once you continue.' },
      { h: 'Getting there', p: 'There is a free on-site parking lot at 1166 West Chestnut St.' },
    ],
    faqs: [
      { q: 'Do I need my own gloves for the trial?', a: 'No. Gloves and wraps are provided during the trial.' },
    ],
    learnMore: [{ href: '/adult-muay-thai/', label: 'Adult Muay Thai' }, { href: '/blog/adult-muay-thai/first-muay-thai-class-what-to-expect/', label: 'What to expect in your first Muay Thai class' }, { href: '/trial/', label: 'Book your free trial' }],
    related: ['first-muay-thai-class', 'free-trial', 'where-is-allstar-martial-arts'],
  },
  {
    slug: 'muay-thai-beginners-sparring',
    navLabel: 'Do beginners get hit in Muay Thai?',
    title: 'Do Beginners Get Hit in Muay Thai? | AllStar Union NJ',
    description: 'No. New Muay Thai students at AllStar in Union, NJ do not spar. Sparring is only for experienced members the coaches approve. Here is what you do instead.',
    q: 'Do beginners get hit in Muay Thai?',
    a: 'No. New students at AllStar Martial Arts in Union, NJ do not spar. You hit pads and bags with a partner who holds for you, and the coaches control intensity. Sparring is only for experienced members whom the coaches approve, and most adults never spar at all.',
    sections: [
      { h: 'What you do instead', p: 'Technique drills with a partner, pad rounds and bag work. You get the workout and the skill without taking hits.' },
      { h: 'Who spars', p: 'Only experienced members, and only once the coaches approve it.' },
      { h: 'Protecting yourself', p: 'Wrap your hands and wear gloves every time. Go light on the heavy bag at first, because your shins need time to get used to kicking.' },
    ],
    faqs: [
      { q: 'Can I do Muay Thai if I am over 45?', a: 'Yes. Many students over 45 train, skip hard sparring and focus on pad and bag work.' },
      { q: 'Can women train safely with men?', a: 'Yes. Partners are paired carefully, and the culture is respectful.' },
    ],
    learnMore: [{ href: '/adult-muay-thai/', label: 'Adult Muay Thai' }, { href: '/kickboxing/', label: 'Kickboxing at AllStar' }, { href: '/blog/adult-muay-thai/real-muay-thai-vs-mcdojo-kenilworth-nj/', label: 'Real Muay Thai vs McDojo: what to check before you sign' }],
    related: ['what-is-muay-thai', 'first-muay-thai-class', 'which-class-fits-my-goal'],
  },
  {
    slug: 'mma-for-beginners',
    navLabel: 'Do I need experience for MMA?',
    title: 'Do You Need Experience to Start MMA? | AllStar Union NJ',
    description: 'No. Most AllStar MMA students in Union, NJ start with little or no combat sports background, and no wrestling is needed. See how beginners start.',
    q: 'Do I need experience to start MMA?',
    a: 'No. Most people who start MMA at AllStar Martial Arts in Union, NJ have one or no combat sports background, and no wrestling experience is needed. Classes teach BJJ, Muay Thai and wrestling from the ground up, and there is no sparring on day one. Teens and adults 14 and up are welcome.',
    sections: [
      { h: 'How MMA classes work', p: 'MMA classes connect the clinch to the takedown to the ground. Takedowns and takedown defense are taught from scratch.' },
      { h: 'A common path', items: ['Year 1: build a BJJ base, 2 to 3 BJJ classes and 1 Muay Thai class a week', 'Year 2: add full Muay Thai, 2 BJJ and 2 Muay Thai a week', 'Year 3 and on: add MMA classes, where it all comes together', 'Some students move faster and some take longer'] },
      { h: 'Your first class', p: 'Warm-up and movement drills with everyone, then one or two techniques with an experienced partner. No sparring. Wear a T-shirt and shorts; gloves are provided.' },
    ],
    faqs: [
      { q: 'Do I need to be in shape first?', a: 'No. Every fighter at AllStar started out of breath and unsure.' },
      { q: 'Can women train MMA?', a: 'Yes. Women train in BJJ, Muay Thai and MMA, with careful partner pairing.' },
    ],
    learnMore: [{ href: '/adult-mma/', label: 'Adult MMA at AllStar' }, { href: '/blog/adult-mma/first-mma-class-chatham-nj-what-to-expect/', label: 'Your first MMA class: what actually happens' }, { href: '/blog/adult-mma/adult-mma-union-nj-hobbyist-to-competitor/', label: 'Adult MMA: from hobbyist to competitor' }],
    related: ['do-i-have-to-fight-mma', 'bjj-vs-muay-thai-vs-mma', 'free-trial'],
  },
  {
    slug: 'do-i-have-to-fight-mma',
    navLabel: 'Do I have to fight to train MMA?',
    title: 'Do You Have to Fight to Train MMA? | AllStar Union NJ',
    description: 'No. Most MMA students at AllStar in Union, NJ never compete, and sparring is only for experienced members the coaches approve. See how training differs from fighting.',
    q: 'Do I have to fight or spar to train MMA?',
    a: 'No. Most MMA students at AllStar Martial Arts in Union, NJ never compete. New students do not spar, and sparring is only for experienced members whom the coaches approve. You can train MMA for fitness, skill and self-defense. If you do want to compete, the gym has taken fighters from their first amateur bout into the UFC.',
    sections: [
      { h: 'Training vs fighting', p: 'Most students train about 3 to 4 hours a week at moderate effort, with light sparring or none. Fighters preparing for a bout train far more, with hard sparring, under close coaching.' },
      { h: 'If you want to compete', p: 'Tell your coach. AllStar has run the path from first amateur fight to pro since 2011.' },
      { h: 'Your coach', p: 'Jamal Patterson is a 5th-degree Brazilian Jiu-Jitsu black belt under Renzo Gracie, a former pro MMA fighter in the IFL and Bellator, and a UWC Light Heavyweight Champion.' },
    ],
    faqs: [
      { q: 'Is MMA dangerous?', a: 'Every combat sport carries some risk. The gym controls intensity, uses proper gear and does not run a beat-up culture.' },
    ],
    learnMore: [{ href: '/adult-mma/', label: 'Adult MMA' }, { href: '/blog/adult-mma/mma-training-vs-fighting/', label: 'What MMA actually looks like: training vs fighting' }, { href: '/blog/adult-mma/how-long-until-amateur-mma-fight/', label: 'How long until my first amateur MMA fight?' }],
    related: ['mma-for-beginners', 'coach-jamal-patterson', 'free-trial'],
  },
  {
    slug: 'best-age-kids-martial-arts',
    navLabel: 'What is the best age to start?',
    title: 'Best Age for Kids to Start Martial Arts | AllStar Union NJ',
    description: 'Kids can start at 4 at AllStar in Union, NJ: Cubs for ages 4 to 7, Lions for ages 7 to 13, and teens 14 and up train with the adults.',
    q: 'What is the best age for a child to start martial arts?',
    a: 'Children can start at age 4 at AllStar Martial Arts in Union, NJ. Cubs is for ages 4 to 7 and builds listening, coordination and intro grappling through games. Lions is for ages 7 to 13 and teaches real Brazilian Jiu-Jitsu. Teens 14 and up train in the adult classes.',
    sections: [
      { h: 'Cubs, ages 4 to 7', items: ['Classes of about 45 minutes', 'One technique per class, taught through games', 'No striking and no rough rolling'] },
      { h: 'Lions, ages 7 to 13', items: ['Classes of about 45 to 60 minutes', 'Takedowns, escapes, positions and submissions taught safely', 'Belts: white, grey, yellow, orange and green, then adult ranks'] },
      { h: 'Starting later', p: 'No experience is needed. Everyone starts from zero, and teens 14 and up join the adult classes.' },
    ],
    faqs: [
      { q: 'Is 4 too young?', a: 'No. Cubs is built for that age.' },
      { q: 'Is jiu-jitsu safe for kids?', a: 'There is no striking, tapping stops the action right away, and partners are matched carefully.' },
    ],
    learnMore: [{ href: '/preschool/', label: 'Cubs preschool program' }, { href: '/kids/', label: 'Lions kids program' }, { href: '/kids-bjj/', label: 'Kids Brazilian Jiu-Jitsu' }],
    related: ['kids-bjj-classes', 'first-kids-martial-arts-class', 'shy-or-active-child-martial-arts'],
  },
  {
    slug: 'shy-or-active-child-martial-arts',
    navLabel: 'Is it good for a shy or very active child?',
    title: 'Martial Arts for Shy or High-Energy Kids | AllStar Union NJ',
    description: 'Shy kids get a predictable class and high-energy kids get a healthy outlet. See how AllStar in Union, NJ helps both settle in.',
    q: 'Is martial arts good for a shy or very active child?',
    a: 'Yes. At AllStar Martial Arts in Union, NJ, shy kids get a structured, predictable class where they can find their voice, and high-energy kids get a healthy outlet with clear rules. Every class follows the same routine, and coaches meet each child where they are.',
    sections: [
      { h: 'For a shy child', p: 'Cubs class starts and ends the same way every time, so kids know what comes next. Parents can watch from the lobby. Most kids settle in by class three or week two.' },
      { h: 'For a very active child', p: 'Warm-up games and animal walks burn energy first. Cubs classes run in short bursts of structure and play, and Lions learn control through rules and tapping.' },
      { h: 'Kids who need consistency', p: 'Kids with sensory differences often do well with the consistent structure. Talk with the coach before the first class.' },
    ],
    faqs: [
      { q: 'Will martial arts make my child more aggressive?', a: 'No. Coaches teach when not to use what kids learn, and how to calm a situation before it gets physical.' },
      { q: 'What if my child cries the first day?', a: 'Some do. Parents can stay in the lobby, and by week two almost every kid is running in.' },
    ],
    learnMore: [{ href: '/kids/', label: 'Lions kids program' }, { href: '/preschool/', label: 'Cubs preschool program' }, { href: '/bully-prevention/', label: 'Bully prevention' }],
    related: ['best-age-kids-martial-arts', 'first-kids-martial-arts-class', 'kids-bjj-classes'],
  },
  {
    slug: 'first-kids-martial-arts-class',
    navLabel: 'What happens in a first Cubs or Lions class?',
    title: 'Your Child\'s First Martial Arts Class | AllStar Union NJ',
    description: 'What a first Cubs (ages 4 to 7) or Lions (ages 7 to 13) class looks like at AllStar in Union, NJ, and what your child needs to bring.',
    q: 'What happens in a first Cubs or Lions class?',
    a: 'A first Cubs class, for ages 4 to 7, is about 45 minutes: bow in, warm-up games, one technique, a mat game, bow out. A first Lions class, for ages 7 to 13, is about 45 to 60 minutes: warm-up, technique with a partner, controlled live rounds and a game. Both are free during the 2-week trial.',
    sections: [
      { h: 'Lions class outline', items: ['Warm-up, 10 minutes: coordination drills and animal walks', 'Technique, 20 minutes: one or two moves with a partner', 'Live rounds, 15 minutes: controlled positional rounds', 'Game and cooldown, 10 minutes'] },
      { h: 'What to bring', p: 'Comfortable athletic clothes and water. No gi is needed for the trial.' },
      { h: 'For parents', p: 'Watch from the lobby. Free on-site parking makes drop-off and pick-up easy.' },
      { h: 'Class times', p: 'Kids classes run weekday afternoons and Saturday mornings. The team confirms your child\'s exact class when you book.' },
    ],
    faqs: [
      { q: 'Does my child need experience?', a: 'No. Everyone starts from zero.' },
    ],
    learnMore: [{ href: '/preschool/', label: 'Cubs preschool program' }, { href: '/kids/', label: 'Lions kids program' }, { href: '/trial/kids/', label: 'Book a free kids trial' }],
    related: ['best-age-kids-martial-arts', 'shy-or-active-child-martial-arts', 'what-to-bring-to-bjj'],
  },
  {
    slug: 'which-class-fits-my-goal',
    navLabel: 'Which class fits my goal?',
    title: 'Kickboxing, Self-Defense, BJJ or MMA? | AllStar Union NJ',
    description: 'Pick by goal: Muay Thai for striking and fitness, BJJ for self-defense, MMA for both. One free trial in Union, NJ lets you try all three.',
    q: 'Kickboxing, self-defense, BJJ or MMA: which class fits my goal?',
    a: 'At AllStar Martial Arts in Union, NJ, pick by goal. For a hard workout and stand-up striking, take Muay Thai, which is AllStar\'s kickboxing. For self-defense that works at any size, take BJJ. For striking and grappling together, take MMA. One free 2-week trial lets you try all three.',
    sections: [
      { h: 'Match your goal', items: ['Get in shape and hit pads: Muay Thai (kickboxing)', 'Self-defense, especially if you are smaller: BJJ', 'No striking and easier on your joints: BJJ', 'A complete skill set, or a path to competing: MMA', 'Kids: Cubs for ages 4 to 7, Lions for ages 7 to 13'] },
      { h: 'Is there a separate self-defense class?', p: 'No. Self-defense is taught through the BJJ program: escapes first, then top control, then submissions. There is no separate booking.' },
      { h: 'Is kickboxing a separate class?', p: 'No. AllStar kickboxing is Muay Thai, with elbows, knees and the clinch added to punches and kicks.' },
    ],
    faqs: [
      { q: 'Can I train more than one?', a: 'Yes. Many students cross-train BJJ and Muay Thai.' },
    ],
    learnMore: [{ href: '/kickboxing/', label: 'Kickboxing at AllStar' }, { href: '/self-defense/', label: 'Self-defense at AllStar' }, { href: '/adult-bjj/', label: 'Adult BJJ' }, { href: '/adult-mma/', label: 'Adult MMA' }],
    related: ['bjj-vs-muay-thai-vs-mma', 'bjj-for-self-defense', 'free-trial'],
  },
];

export const bySlug: Record<string, KItem> = Object.fromEntries(knowledge.map((k) => [k.slug, k]));

// Knowledge Center index groups, in display order. Every slug above appears at least once.
export interface KGroup { id: string; title: string; programHref: string; programLabel: string; slugs: string[] }
export const groups: KGroup[] = [
  { id: 'start-here', title: 'Start here', programHref: '/trial/', programLabel: 'Book your free 2-week trial', slugs: ['free-trial', 'where-is-allstar-martial-arts', 'coach-jamal-patterson', 'which-class-fits-my-goal'] },
  { id: 'bjj', title: 'Brazilian Jiu-Jitsu', programHref: '/adult-bjj/', programLabel: 'Adult BJJ at AllStar', slugs: ['what-is-brazilian-jiu-jitsu', 'bjj-for-beginners', 'first-bjj-class', 'what-to-bring-to-bjj', 'bjj-for-women', 'bjj-after-40', 'bjj-cost-union-nj'] },
  { id: 'muay-thai', title: 'Muay Thai and kickboxing', programHref: '/adult-muay-thai/', programLabel: 'Adult Muay Thai at AllStar', slugs: ['what-is-muay-thai', 'first-muay-thai-class', 'what-to-bring-to-muay-thai', 'muay-thai-beginners-sparring', 'bjj-vs-muay-thai-vs-mma'] },
  { id: 'mma', title: 'MMA', programHref: '/adult-mma/', programLabel: 'Adult MMA at AllStar', slugs: ['mma-for-beginners', 'do-i-have-to-fight-mma'] },
  { id: 'kids', title: 'Kids', programHref: '/kids/', programLabel: 'Kids martial arts at AllStar', slugs: ['kids-bjj-classes', 'best-age-kids-martial-arts', 'shy-or-active-child-martial-arts', 'first-kids-martial-arts-class'] },
  { id: 'self-defense', title: 'Self-defense and choosing a class', programHref: '/self-defense/', programLabel: 'Self-defense at AllStar', slugs: ['bjj-for-self-defense', 'self-defense-for-women', 'which-class-fits-my-goal'] },
];
