export const ACTIVITY_CATEGORIES = [
  { name: 'Sports', icon: '🏏', color: 'from-amber-400 to-orange-500', bg: 'bg-amber-50 text-amber-700' },
  { name: 'Fitness', icon: '🧘', color: 'from-emerald-400 to-teal-500', bg: 'bg-emerald-50 text-emerald-700' },
  { name: 'Learning', icon: '🎨', color: 'from-blue-400 to-indigo-500', bg: 'bg-blue-50 text-blue-700' },
  { name: 'Entertainment', icon: '🎸', color: 'from-pink-400 to-rose-500', bg: 'bg-pink-50 text-pink-700' },
  { name: 'Volunteering', icon: '🌳', color: 'from-green-400 to-emerald-600', bg: 'bg-green-50 text-green-700' },
  { name: 'Networking', icon: '🤝', color: 'from-indigo-400 to-purple-500', bg: 'bg-indigo-50 text-indigo-700' },
  { name: 'Community', icon: '🏡', color: 'from-sky-400 to-cyan-500', bg: 'bg-sky-50 text-sky-700' },
  { name: 'Kids', icon: '🧸', color: 'from-violet-400 to-fuchsia-500', bg: 'bg-violet-50 text-violet-700' },
  { name: 'Pets', icon: '🐕', color: 'from-orange-400 to-red-500', bg: 'bg-orange-50 text-orange-700' },
  { name: 'Senior Citizens', icon: '👴', color: 'from-teal-400 to-cyan-600', bg: 'bg-teal-50 text-teal-700' },
  { name: 'Religious', icon: '🛕', color: 'from-yellow-500 to-amber-600', bg: 'bg-yellow-50 text-yellow-800' },
  { name: 'Adventure', icon: '🧗', color: 'from-red-400 to-orange-600', bg: 'bg-red-50 text-red-700' }
];

export const INITIAL_ORGANIZERS = {
  'org1': {
    id: 'org1',
    name: 'Rahul Sharma',
    avatar: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=120&auto=format&fit=crop&q=80',
    isVerified: true,
    rating: 4.9,
    reviewsCount: 142,
    eventsHosted: 48,
    followers: 1240,
    bio: 'Founder of NCR Cricket Guild and active community sports organizer. Love uniting sports enthusiasts across Greater Noida and organizing weekend tournaments!',
    upcomingActivities: ['act1']
  },
  'org2': {
    id: 'org2',
    name: 'Priyana Das',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80',
    isVerified: true,
    rating: 4.8,
    reviewsCount: 96,
    eventsHosted: 32,
    followers: 850,
    bio: 'Certified Hatha & Ashtanga Yoga trainer with 6+ years of practice. Dedicated to making wellness accessible, mindful, and community-driven.',
    upcomingActivities: ['act4']
  },
  'org3': {
    id: 'org3',
    name: 'Rohan Singh',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80',
    isVerified: true,
    rating: 4.7,
    reviewsCount: 64,
    eventsHosted: 18,
    followers: 430,
    bio: 'A passionate endurance cyclist and trekker. Leading morning cycling groups to explore hidden scenic routes around NCR.',
    upcomingActivities: ['act3']
  },
  'org4': {
    id: 'org4',
    name: 'Kabir Mehta',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=120&auto=format&fit=crop&q=80',
    isVerified: true,
    rating: 4.9,
    reviewsCount: 180,
    eventsHosted: 75,
    followers: 2310,
    bio: 'Standup comedian & host. Curates Noida Open Mic events, comedy cafes, and music acoustic jams to promote budding local artists.',
    upcomingActivities: ['act5']
  }
};

export const INITIAL_ACTIVITIES = [
  {
    id: 'act1',
    title: 'Sunday Cricket Tournament Match',
    category: 'Sports',
    description: 'Come join us for our weekly neighborhood leather-ball cricket friendly match! All skill levels are welcome. Teams will be selected on the ground via a fair draw. High-quality cricket kits, balls, mats, and refreshing lemon water will be provided by the host. Bring your shoes and sporting spirit!',
    banner: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=600&auto=format&fit=crop&q=80',
    date: 'Sunday, July 5, 2026',
    time: '08:00 AM - 11:30 AM',
    startHour: '08:00',
    locationName: 'Sector 137 Cricket Ground, Greater Noida',
    coordinates: { x: 35, y: 40 },
    organizerId: 'org1',
    joinedCount: 18,
    maxSpots: 22,
    price: 100,
    genderRestriction: 'Any',
    difficulty: 'Medium',
    ageRestriction: '16-50 years',
    duration: '3.5 hours',
    languages: ['Hindi', 'English'],
    thingsToBring: ['Spikes / sports shoes', 'Personal water bottle', 'White match clothing (optional)'],
    dressCode: 'Sportswear / Cricket whites',
    rules: [
      'Be present on the ground exactly by 7:45 AM for team assignment.',
      'Sledging or unsporting behaviour will lead to immediate disqualification.',
      'Standard T20 local ground rules apply.'
    ],
    weather: 'Sunny',
    cancellationPolicy: 'Refundable if cancelled 24 hours before the match.',
    gallery: [
      'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=300&q=80',
      'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=300&q=80'
    ]
  },
  {
    id: 'act2',
    title: 'Saturday Evening Football Match',
    category: 'Sports',
    description: 'Under-the-lights turf 7v7 football friendly. Friendly environment, fast-paced, high energy. Soft drink cans provided after the match. Turf reservation is booked and paid for.',
    banner: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=600&auto=format&fit=crop&q=80',
    date: 'Saturday, July 4, 2026',
    time: '06:30 PM - 08:00 PM',
    startHour: '18:30',
    locationName: 'City Stadium Turf, Sector 76, Greater Noida',
    coordinates: { x: 65, y: 25 },
    organizerId: 'org1',
    joinedCount: 10,
    maxSpots: 14,
    price: 0,
    genderRestriction: 'Any',
    difficulty: 'Medium',
    ageRestriction: '15+ years',
    duration: '1.5 hours',
    languages: ['Hindi', 'English'],
    thingsToBring: ['Studs or turf shoes', 'Shin guards (recommended)', 'Extra jersey'],
    dressCode: 'Football jersey & shorts',
    rules: [
      'No metal studs allowed on the synthetic turf.',
      '1.5 hours non-stop play with shifts.'
    ],
    weather: 'Perfect',
    cancellationPolicy: 'Free event, please cancel early so waitlisted members can join.',
    gallery: []
  },
  {
    id: 'act3',
    title: 'Morning Cycling & Tea Ride',
    category: 'Fitness',
    description: 'Join Noida Riders Club on our classic morning ride. We will ride at an easy pace (20-22 km/h) from Sector 62 to Greater Noida Expressway and stop at a local tapri for piping hot Ginger Chai & Bun-Makkhan.',
    banner: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=600&auto=format&fit=crop&q=80',
    date: 'Tomorrow, July 1, 2026',
    time: '06:00 AM - 08:00 AM',
    startHour: '06:00',
    locationName: 'Noida Stadium Main Gate, Sector 21',
    coordinates: { x: 20, y: 15 },
    organizerId: 'org3',
    joinedCount: 45,
    maxSpots: 60,
    price: 0,
    genderRestriction: 'Any',
    difficulty: 'Easy',
    ageRestriction: 'All Ages',
    duration: '2 hours',
    languages: ['Hindi', 'English'],
    thingsToBring: ['Working geared bicycle', 'Helmet (MANDATORY)', 'Front and rear safety lights'],
    dressCode: 'Comfortable athletic clothes / Cycling bib',
    rules: [
      'No helmet, no ride. Safety is non-negotiable.',
      'Ride in a single straight file. Do not overtake the lead marshal.'
    ],
    weather: 'Cloudy',
    cancellationPolicy: 'Free, open ride.',
    gallery: [
      'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=300&q=80',
      'https://images.unsplash.com/photo-1541614101331-1a5a3a194e92?w=300&q=80'
    ]
  },
  {
    id: 'act4',
    title: 'Sunset Yoga & Meditation in the Park',
    category: 'Fitness',
    description: 'Immerse yourself in nature with our Sunset Hatha Yoga session, deep pranayama, and sound healing meditation. Designed to dissolve modern urban stress and realign your energy body. Herbal organic cold infusions served free!',
    banner: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=600&auto=format&fit=crop&q=80',
    date: 'Sunday, July 5, 2026',
    time: '05:30 PM - 07:00 PM',
    startHour: '17:30',
    locationName: 'Central Park Amphitheatre, Greater Noida',
    coordinates: { x: 45, y: 55 },
    organizerId: 'org2',
    joinedCount: 32,
    maxSpots: 50,
    price: 0,
    genderRestriction: 'Women Only',
    difficulty: 'Easy',
    ageRestriction: '12+ years',
    duration: '1.5 hours',
    languages: ['Hindi', 'English'],
    thingsToBring: ['Yoga Mat', 'A small towel', 'Water bottle'],
    dressCode: 'Flexible / stretchy yoga wear',
    rules: [
      'Maintain pin-drop silence during sound healing.',
      'Arrive 10 minutes prior to settle your mat.'
    ],
    weather: 'Perfect',
    cancellationPolicy: 'No cancellation fee.',
    gallery: []
  },
  {
    id: 'act5',
    title: 'Acoustic Jam & Open Mic Cafe Night',
    category: 'Entertainment',
    description: 'Calling all bathroom singers, guitarists, poets, and storytellers! An intimate neighborhood evening at Cafe Brew. Unwind, share your talent, or sit back and enjoy. Ticket includes a complimentary Cappuccino and Blueberry Muffin.',
    banner: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&auto=format&fit=crop&q=80',
    date: 'Friday, July 3, 2026',
    time: '08:00 PM - 10:30 PM',
    startHour: '20:00',
    locationName: 'Cafe Brew, Sector 104, Noida',
    coordinates: { x: 50, y: 30 },
    organizerId: 'org4',
    joinedCount: 22,
    maxSpots: 30,
    price: 299,
    genderRestriction: 'Any',
    difficulty: 'None',
    ageRestriction: '18+ years',
    duration: '2.5 hours',
    languages: ['Hindi', 'English', 'Urdu'],
    thingsToBring: ['Your acoustic instruments (optional)', 'Good vibes'],
    dressCode: 'Casual smart',
    rules: [
      'Respect every artist. Standard cafe etiquette.',
      'Maximum performance slot is 6 minutes per artist.'
    ],
    weather: 'Perfect',
    cancellationPolicy: 'Refunds processed up to 12 hours prior.',
    gallery: [
      'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&q=80'
    ]
  },
  {
    id: 'act6',
    title: 'Sunday Morning Pet Social Meetup',
    category: 'Pets',
    description: 'Give your furry buddies a fun-filled play date! Let them socialize, run free, and try out a custom agility obstacle course. A professional dog behaviorist will be present for quick advice. Complimentary pup-cakes & fresh water bowl provided.',
    banner: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=600&auto=format&fit=crop&q=80',
    date: 'Sunday, July 5, 2026',
    time: '05:00 PM - 07:00 PM',
    startHour: '17:00',
    locationName: 'Dog Park, DLF Mall Environs, Sector 18',
    coordinates: { x: 15, y: 60 },
    organizerId: 'org3',
    joinedCount: 16,
    maxSpots: 25,
    price: 0,
    genderRestriction: 'Family Friendly',
    difficulty: 'None',
    ageRestriction: 'All Ages',
    duration: '2 hours',
    languages: ['English', 'Hindi'],
    thingsToBring: ['Pet leash (retractable preferred)', 'Favorite treats', 'Poop scoop/bags'],
    dressCode: 'Casual',
    rules: [
      'Pets must be vaccinated (must show vaccination card/app).',
      'Aggressive dogs must be muzzled for safety.'
    ],
    weather: 'Sunny',
    cancellationPolicy: 'Free event.',
    gallery: []
  },
  {
    id: 'act7',
    title: 'Sector Chess Rapid Championship',
    category: 'Sports',
    description: 'Time to put your thinking caps on! Compete in our neighborhood Rapid Chess Swiss-system tournament. 5 Rounds, 10 min + 5 sec increment. Exciting cash prizes for Top 3 and Best Under-15 player!',
    banner: 'https://images.unsplash.com/photo-1529699211952-734e80c4d42b?w=600&auto=format&fit=crop&q=80',
    date: 'Saturday, July 4, 2026',
    time: '02:00 PM - 06:00 PM',
    startHour: '14:00',
    locationName: 'Community Center, Sector 76, Greater Noida',
    coordinates: { x: 70, y: 75 },
    organizerId: 'org1',
    joinedCount: 18,
    maxSpots: 32,
    price: 50,
    genderRestriction: 'Any',
    difficulty: 'Hard',
    ageRestriction: 'All Ages',
    duration: '4 hours',
    languages: ['English', 'Hindi'],
    thingsToBring: ['Notebook for notation (optional)'],
    dressCode: 'Semi-casual',
    rules: [
      'FIDE rapid rules apply.',
      'Mobile phones must be strictly kept in silent mode in bags.'
    ],
    weather: 'Perfect',
    cancellationPolicy: 'Non-refundable.',
    gallery: []
  },
  {
    id: 'act8',
    title: 'Sector 62 Green Tree Plantation Drive',
    category: 'Volunteering',
    description: 'Let\'s give back to our mother nature. Join us to plant 200 neem, peepal, and gulmohar saplings in Sector 62 Park. Digging tools, gloves, manure, saplings, and breakfast will be provided by NUKKD Green Initiative.',
    banner: 'https://images.unsplash.com/photo-1516253593875-bd7ba052fbc5?w=600&auto=format&fit=crop&q=80',
    date: 'Sunday, July 5, 2026',
    time: '07:00 AM - 10:00 AM',
    startHour: '07:00',
    locationName: 'Sector 62 Central Park, Noida',
    coordinates: { x: 25, y: 70 },
    organizerId: 'org2',
    joinedCount: 38,
    maxSpots: 100,
    price: 0,
    genderRestriction: 'Any',
    difficulty: 'Easy',
    ageRestriction: 'All Ages',
    duration: '3 hours',
    languages: ['Hindi', 'English'],
    thingsToBring: ['Water bottle', 'Old clothes you do not mind getting dirty'],
    dressCode: 'Rugged clothes & closed shoes',
    rules: [
      'Maintain safe distancing and share tools responsibly.',
      'Kids must be accompanied by adults.'
    ],
    weather: 'Light Rain',
    cancellationPolicy: 'Free volunteering drive.',
    gallery: []
  }
];

export const INITIAL_BADGES = [
  {
    id: 'bd1',
    name: 'Top Explorer',
    description: 'Host or join 5 activities of any category',
    iconName: 'Compass',
    color: 'text-blue-500 bg-blue-50 border-blue-200',
    isUnlocked: true,
    progress: 100
  },
  {
    id: 'bd2',
    name: 'Weekend Warrior',
    description: 'Join activities on 3 consecutive Saturdays/Sundays',
    iconName: 'Trophy',
    color: 'text-amber-600 bg-amber-50 border-amber-200',
    isUnlocked: false,
    progress: 66
  },
  {
    id: 'bd3',
    name: 'Sports Lover',
    description: 'Join 3 Sports tournaments or matches',
    iconName: 'Dumbbell',
    color: 'text-rose-500 bg-rose-50 border-rose-200',
    isUnlocked: true,
    progress: 100
  },
  {
    id: 'bd4',
    name: 'Community Hero',
    description: 'Join a volunteering or green plantation drive',
    iconName: 'Heart',
    color: 'text-emerald-500 bg-emerald-50 border-emerald-200',
    isUnlocked: false,
    progress: 0
  }
];

export const LEADERBOARD = [
  { rank: 1, name: 'Sanjay Rawat', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=60&auto=format&fit=crop&q=80', score: 1850 },
  { rank: 2, name: 'Nikita Kapoor', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=60&auto=format&fit=crop&q=80', score: 1620 },
  { rank: 3, name: 'Rohan Malhotra', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&auto=format&fit=crop&q=80', score: 1400 },
  { rank: 4, name: 'Chandra (You)', avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=60&auto=format&fit=crop&q=80', score: 750, isCurrentUser: true },
  { rank: 5, name: 'Amit Saxena', avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=60&auto=format&fit=crop&q=80', score: 620 }
];
