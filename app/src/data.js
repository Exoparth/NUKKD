export const INTERESTS = [
  { id: '1', label: 'Home Services', icon: 'wrench' },
  { id: '2', label: 'Marketplace', icon: 'shopping-bag' },
  { id: '3', label: 'Food & Dining', icon: 'store' },
  { id: '4', label: 'Healthcare', icon: 'heart' },
  { id: '5', label: 'Local Events', icon: 'sparkles' },
  { id: '6', label: 'Communities', icon: 'users' },
  { id: '7', label: 'Nearby Businesses', icon: 'store' },
  { id: '8', label: 'Buy & Sell', icon: 'refresh-cw' },
  { id: '9', label: 'Education', icon: 'book-open' },
  { id: '10', label: 'Fitness & Gyms', icon: 'dumbbell' },
  { id: '11', label: 'Pets Care', icon: 'heart' },
  { id: '12', label: 'Travel & Rides', icon: 'car' }
];

export const HOME_SERVICES_CATALOG = {
  'Home Cleaning': {
    description: 'Professional cleaning of your rooms, kitchens, bathrooms, and upholstery.',
    items: [
      { name: 'Full Home Cleaning', price: 1499, unit: 'Flat', timeMinutes: 240 },
      { name: 'Deep Cleaning', price: 2199, unit: 'Flat', timeMinutes: 300 },
      { name: 'Kitchen Cleaning', price: 599, unit: 'Room', timeMinutes: 90 },
      { name: 'Bathroom Cleaning', price: 299, unit: 'Bathroom', timeMinutes: 60 },
      { name: 'Sofa Cleaning', price: 499, unit: '3-Seater', timeMinutes: 60 },
      { name: 'Carpet Cleaning', price: 399, unit: 'Carpet', timeMinutes: 45 },
      { name: 'Mattress Cleaning', price: 349, unit: 'Single Bed', timeMinutes: 45 },
      { name: 'Curtain Cleaning', price: 199, unit: 'Piece', timeMinutes: 30 },
      { name: 'Balcony Cleaning', price: 249, unit: 'Balcony', timeMinutes: 45 },
      { name: 'Water Tank Cleaning', price: 799, unit: 'Tank', timeMinutes: 120 }
    ]
  },
  'Appliance Repair & Installation': {
    description: 'Expert diagnostics and high-quality repairs for your home electronics.',
    items: [
      { name: 'AC Repair', price: 349, unit: 'AC', timeMinutes: 45 },
      { name: 'AC Installation & Uninstallation', price: 999, unit: 'AC', timeMinutes: 120 },
      { name: 'Refrigerator Repair', price: 299, unit: 'Device', timeMinutes: 60 },
      { name: 'Washing Machine Repair', price: 349, unit: 'Device', timeMinutes: 60 },
      { name: 'Microwave Repair', price: 249, unit: 'Device', timeMinutes: 45 },
      { name: 'Geyser Repair', price: 299, unit: 'Device', timeMinutes: 45 },
      { name: 'Chimney Repair', price: 399, unit: 'Device', timeMinutes: 90 },
      { name: 'Hob Repair', price: 349, unit: 'Device', timeMinutes: 60 },
      { name: 'Water Purifier (RO) Repair', price: 249, unit: 'Device', timeMinutes: 45 },
      { name: 'Dishwasher Repair', price: 399, unit: 'Device', timeMinutes: 90 },
      { name: 'TV Repair & Installation', price: 499, unit: 'TV', timeMinutes: 60 }
    ]
  },
  'Electrical Services': {
    description: 'Licensed home electricians for safe installations, repairs, and wiring.',
    items: [
      { name: 'Electrician', price: 149, unit: 'Visit', timeMinutes: 30 },
      { name: 'Fan Installation', price: 119, unit: 'Fan', timeMinutes: 30 },
      { name: 'Light Installation', price: 79, unit: 'Light', timeMinutes: 15 },
      { name: 'Switch & Socket Repair', price: 99, unit: 'Point', timeMinutes: 20 },
      { name: 'MCB Repair', price: 199, unit: 'MCB', timeMinutes: 30 },
      { name: 'Wiring', price: 499, unit: 'Room', timeMinutes: 120 },
      { name: 'Inverter Installation', price: 599, unit: 'Inverter', timeMinutes: 60 },
      { name: 'Doorbell Installation', price: 149, unit: 'Bell', timeMinutes: 30 }
    ]
  },
  'Plumbing Services': {
    description: 'Professional plumbers for leak repairs, bathroom fittings, and motor fixes.',
    items: [
      { name: 'Plumber', price: 149, unit: 'Visit', timeMinutes: 30 },
      { name: 'Tap Repair', price: 99, unit: 'Tap', timeMinutes: 20 },
      { name: 'Leak Repair', price: 199, unit: 'Leak', timeMinutes: 45 },
      { name: 'Basin Installation', price: 499, unit: 'Basin', timeMinutes: 60 },
      { name: 'Toilet Repair', price: 349, unit: 'Toilet', timeMinutes: 60 },
      { name: 'Flush Repair', price: 199, unit: 'Flush', timeMinutes: 30 },
      { name: 'Shower Installation', price: 249, unit: 'Shower', timeMinutes: 30 },
      { name: 'Water Motor Repair', price: 699, unit: 'Motor', timeMinutes: 90 },
      { name: 'Water Pipeline Repair', price: 599, unit: 'Point', timeMinutes: 120 }
    ]
  },
  'Carpentry': {
    description: 'Door repairs, cabinet alignments, and furniture assembly by master carpenters.',
    items: [
      { name: 'Furniture Assembly', price: 499, unit: 'Item', timeMinutes: 90 },
      { name: 'Bed Assembly', price: 599, unit: 'Bed', timeMinutes: 120 },
      { name: 'Wardrobe Repair', price: 299, unit: 'Wardrobe', timeMinutes: 60 },
      { name: 'Door Repair', price: 199, unit: 'Door', timeMinutes: 45 },
      { name: 'Window Repair', price: 249, unit: 'Window', timeMinutes: 45 },
      { name: 'Lock Installation', price: 299, unit: 'Lock', timeMinutes: 45 },
      { name: 'Shelf Installation', price: 149, unit: 'Shelf', timeMinutes: 30 },
      { name: 'TV Unit Installation', price: 799, unit: 'Unit', timeMinutes: 120 },
      { name: 'Modular Furniture Installation', price: 1499, unit: 'Setup', timeMinutes: 180 }
    ]
  },
  'Painting & Wall Services': {
    description: 'Transform your walls with professional wall painting and wallpaper service.',
    items: [
      { name: 'Wall Painting', price: 1999, unit: 'Room', timeMinutes: 240 },
      { name: 'Texture Painting', price: 2999, unit: 'Wall', timeMinutes: 180 },
      { name: 'Waterproofing', price: 1499, unit: 'Area', timeMinutes: 120 },
      { name: 'Wallpaper Installation', price: 999, unit: 'Wall', timeMinutes: 90 },
      { name: 'Wall Drilling', price: 99, unit: 'Hole', timeMinutes: 15 },
      { name: 'Wall Mount Installation', price: 199, unit: 'Mount', timeMinutes: 30 }
    ]
  },
  'Pest Control': {
    description: 'Safe, odourless treatment against bed bugs, cockroaches, and termites.',
    items: [
      { name: 'Cockroach Control', price: 599, unit: 'Flat', timeMinutes: 60 },
      { name: 'Termite Treatment', price: 1599, unit: 'Room', timeMinutes: 120 },
      { name: 'Mosquito Control', price: 499, unit: 'Flat', timeMinutes: 45 },
      { name: 'Bed Bug Treatment', price: 799, unit: 'Room', timeMinutes: 60 },
      { name: 'Rodent Control', price: 399, unit: 'Flat', timeMinutes: 45 },
      { name: 'General Pest Control', price: 899, unit: 'Flat', timeMinutes: 90 }
    ]
  },
  'Home Maintenance': {
    description: 'General repairs, hanging items, and general handyman services.',
    items: [
      { name: 'Handyman', price: 149, unit: 'Visit', timeMinutes: 30 },
      { name: 'Curtain Rod Installation', price: 129, unit: 'Rod', timeMinutes: 25 },
      { name: 'Mirror Installation', price: 149, unit: 'Mirror', timeMinutes: 30 },
      { name: 'Picture Hanging', price: 79, unit: 'Frame', timeMinutes: 15 },
      { name: 'Shelf Installation', price: 149, unit: 'Shelf', timeMinutes: 30 },
      { name: 'Door Closer Installation', price: 199, unit: 'Closer', timeMinutes: 40 },
      { name: 'Furniture Repair', price: 299, unit: 'Item', timeMinutes: 60 }
    ]
  },
  'Smart Home & Security': {
    description: 'Secure your family with CCTV, Wi-Fi setups, and smart door locks.',
    items: [
      { name: 'CCTV Installation', price: 499, unit: 'Camera', timeMinutes: 60 },
      { name: 'Smart Door Lock Installation', price: 799, unit: 'Lock', timeMinutes: 90 },
      { name: 'Video Doorbell Installation', price: 399, unit: 'Bell', timeMinutes: 45 },
      { name: 'Wi-Fi Setup', price: 249, unit: 'Setup', timeMinutes: 30 },
      { name: 'Smart Home Device Installation', price: 199, unit: 'Device', timeMinutes: 30 }
    ]
  },
  'Beauty at Home': {
    description: 'Salon therapies, bridal services, haircuts, and facials in your living room.',
    items: [
      { name: 'Haircut', price: 299, unit: 'Person', timeMinutes: 30 },
      { name: 'Hair Spa', price: 599, unit: 'Person', timeMinutes: 45 },
      { name: 'Hair Coloring', price: 499, unit: 'Person', timeMinutes: 45 },
      { name: 'Makeup', price: 1499, unit: 'Person', timeMinutes: 60 },
      { name: 'Bridal Makeup', price: 4999, unit: 'Person', timeMinutes: 150 },
      { name: 'Facial', price: 899, unit: 'Person', timeMinutes: 60 },
      { name: 'Cleanup', price: 499, unit: 'Person', timeMinutes: 30 },
      { name: 'Waxing', price: 399, unit: 'Person', timeMinutes: 45 },
      { name: 'Threading', price: 59, unit: 'Person', timeMinutes: 15 },
      { name: 'Manicure', price: 399, unit: 'Person', timeMinutes: 45 },
      { name: 'Pedicure', price: 499, unit: 'Person', timeMinutes: 45 },
      { name: 'Nail Extensions', price: 999, unit: 'Person', timeMinutes: 60 },
      { name: 'Saree Draping', price: 299, unit: 'Person', timeMinutes: 20 },
      { name: 'Mehendi', price: 599, unit: 'Hand', timeMinutes: 60 }
    ]
  },
  'Spa & Wellness at Home': {
    description: 'Relieving massage therapies and foot spa at home.',
    items: [
      { name: 'Body Massage', price: 1299, unit: '60 Mins', timeMinutes: 60 },
      { name: 'Head Massage', price: 299, unit: '20 Mins', timeMinutes: 20 },
      { name: 'Foot Massage', price: 399, unit: '30 Mins', timeMinutes: 30 },
      { name: 'Spa Therapy', price: 1599, unit: '90 Mins', timeMinutes: 90 }
    ]
  },
  'Baby & Elder Care': {
    description: 'Dedicated professional attendants and nursing support at home.',
    items: [
      { name: 'Baby Care Attendant', price: 499, unit: '4 Hours', timeMinutes: 240 },
      { name: 'Elder Care Attendant', price: 599, unit: '4 Hours', timeMinutes: 240 },
      { name: 'Home Nursing Assistant', price: 799, unit: 'Visit', timeMinutes: 120 },
      { name: 'Patient Care Attendant', price: 599, unit: '4 Hours', timeMinutes: 240 }
    ]
  },
  'Healthcare at Home': {
    description: 'Doctors, nurses, lab tests, and ECG/IV support in your house.',
    items: [
      { name: 'Doctor Home Visit', price: 999, unit: 'Visit', timeMinutes: 45 },
      { name: 'Nurse Home Visit', price: 399, unit: 'Visit', timeMinutes: 30 },
      { name: 'Lab Sample Collection', price: 149, unit: 'Visit', timeMinutes: 20 },
      { name: 'ECG at Home', price: 599, unit: 'Test', timeMinutes: 30 },
      { name: 'Injection Service', price: 99, unit: 'Visit', timeMinutes: 15 },
      { name: 'IV Drip Service', price: 299, unit: 'Visit', timeMinutes: 60 },
      { name: 'Medicine Delivery', price: 49, unit: 'Order', timeMinutes: 30 }
    ]
  },
  'Laundry Services': {
    description: 'Doorstep laundry pickup, dry cleaning, and high-quality ironing.',
    items: [
      { name: 'Laundry Pickup', price: 149, unit: '5 kg', timeMinutes: 30 },
      { name: 'Dry Cleaning', price: 199, unit: 'Item', timeMinutes: 30 },
      { name: 'Ironing', price: 99, unit: '10 items', timeMinutes: 30 },
      { name: 'Shoe Cleaning', price: 149, unit: 'Pair', timeMinutes: 30 },
      { name: 'Bag Cleaning', price: 249, unit: 'Bag', timeMinutes: 35 }
    ]
  },
  'Pet Care': {
    description: 'Pamper your pets with grooming, pet sitting, and walking.',
    items: [
      { name: 'Pet Grooming', price: 799, unit: 'Pet', timeMinutes: 90 },
      { name: 'Pet Bath', price: 399, unit: 'Pet', timeMinutes: 45 },
      { name: 'Pet Nail Trimming', price: 149, unit: 'Pet', timeMinutes: 20 },
      { name: 'Pet Sitting', price: 499, unit: 'Hour', timeMinutes: 60 },
      { name: 'Dog Walking', price: 199, unit: 'Walk', timeMinutes: 40 }
    ]
  },
  'Automobile at Home': {
    description: 'Eco car wash, bike shine, detailing, and simple roadside support.',
    items: [
      { name: 'Car Wash', price: 299, unit: 'Car', timeMinutes: 45 },
      { name: 'Car Detailing', price: 1499, unit: 'Car', timeMinutes: 180 },
      { name: 'Bike Wash', price: 149, unit: 'Bike', timeMinutes: 30 },
      { name: 'Battery Jump Start', price: 299, unit: 'Visit', timeMinutes: 20 },
      { name: 'Tyre Replacement', price: 399, unit: 'Tyre', timeMinutes: 40 },
      { name: 'Puncture Repair', price: 149, unit: 'Tyre', timeMinutes: 20 },
      { name: 'Engine Oil Change', price: 499, unit: 'Vehicle', timeMinutes: 45 }
    ]
  },
  'Home Shifting': {
    description: 'Experienced packer & mover teams for seamless furniture shifting.',
    items: [
      { name: 'Packers', price: 2499, unit: 'Room', timeMinutes: 180 },
      { name: 'Movers', price: 1999, unit: 'Trip', timeMinutes: 120 },
      { name: 'Furniture Shifting', price: 999, unit: 'Flat', timeMinutes: 90 },
      { name: 'Loading & Unloading', price: 1499, unit: 'Flat', timeMinutes: 120 }
    ]
  },
  'Event Services at Home': {
    description: 'Decorations, catering, photography, and setups for house parties.',
    items: [
      { name: 'Birthday Decoration', price: 1499, unit: 'Setup', timeMinutes: 120 },
      { name: 'Balloon Decoration', price: 999, unit: 'Setup', timeMinutes: 90 },
      { name: 'Tent Setup', price: 2499, unit: 'Event', timeMinutes: 180 },
      { name: 'Catering', price: 4999, unit: 'Event (10 pax)', timeMinutes: 240 },
      { name: 'DJ Setup', price: 3999, unit: 'Event', timeMinutes: 180 },
      { name: 'Photographer', price: 2999, unit: '4 Hours', timeMinutes: 240 },
      { name: 'Videographer', price: 3499, unit: '4 Hours', timeMinutes: 240 }
    ]
  },
  'Gardening': {
    description: 'Lawn mowing, nursery setup, plant delivery, and yard weeding.',
    items: [
      { name: 'Gardener', price: 199, unit: 'Hour', timeMinutes: 60 },
      { name: 'Lawn Mowing', price: 299, unit: 'Lawn', timeMinutes: 45 },
      { name: 'Plant Maintenance', price: 249, unit: 'Visit', timeMinutes: 45 },
      { name: 'Landscaping', price: 1999, unit: 'Setup', timeMinutes: 240 },
      { name: 'Plant Delivery', price: 99, unit: 'Trip', timeMinutes: 30 }
    ]
  },
  'Miscellaneous': {
    description: 'Key making, lock repairs, glass fittings, and tank/septic cleaning.',
    items: [
      { name: 'Key Maker', price: 199, unit: 'Key', timeMinutes: 30 },
      { name: 'Lock Repair', price: 149, unit: 'Lock', timeMinutes: 30 },
      { name: 'Glass Repair', price: 299, unit: 'Point', timeMinutes: 45 },
      { name: 'Aluminium Work', price: 499, unit: 'Point', timeMinutes: 60 },
      { name: 'Water Tank Cleaning', price: 799, unit: 'Tank', timeMinutes: 120 },
      { name: 'Septic Tank Cleaning', price: 1499, unit: 'Tank', timeMinutes: 150 }
    ]
  }
};

export const SERVICE_EXPERTS = [
  {
    id: 'exp1',
    name: 'Rohan Sharma',
    category: 'Electrical Services',
    experience: 6,
    rating: 4.9,
    reviewsCount: 142,
    pricePerHour: 299,
    avatar: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=150&auto=format&fit=crop&q=80',
    bio: 'Certified master electrician with 6+ years of experience in residential wiring, appliance repairs, and smart home setup. Safe, fast, and reliable service.',
    certificates: ['National Electrical Safety Cert', 'Smart Home Integration Specialist'],
    gallery: [
      'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=500&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=500&auto=format&fit=crop&q=80'
    ],
    availableSlots: ['09:00 AM', '11:30 AM', '02:00 PM', '04:30 PM', '07:00 PM']
  },
  {
    id: 'exp2',
    name: 'Amit Kumar',
    category: 'Plumbing Services',
    experience: 5,
    rating: 4.8,
    reviewsCount: 98,
    pricePerHour: 249,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    bio: 'Professional plumbing expert specializing in leak detection, pipe replacement, sanitary fittings, and high-pressure drain cleaning. Equipped with modern tools.',
    certificates: ['Licensed Master Plumber Council', 'Water Treatment Safety Standard'],
    gallery: [
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=500&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=500&auto=format&fit=crop&q=80'
    ],
    availableSlots: ['08:00 AM', '10:00 AM', '01:00 PM', '03:00 PM', '05:30 PM']
  },
  {
    id: 'exp3',
    name: 'Baldev Singh',
    category: 'Carpentry',
    experience: 8,
    rating: 4.88,
    reviewsCount: 156,
    pricePerHour: 279,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    bio: 'Expert carpenter specializing in modular kitchen installation, wooden furniture repair, custom cabinets, and door/window fittings.',
    certificates: ['National Wood Crafting Certificate', 'Furniture Design Standard Accreditation'],
    gallery: [
      'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=500&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1497366216548-37526070297c?w=500&auto=format&fit=crop&q=80'
    ],
    availableSlots: ['09:00 AM', '12:00 PM', '03:00 PM', '06:00 PM']
  },
  {
    id: 'exp4',
    name: 'Vikram Malhotra',
    category: 'Appliance Repair & Installation',
    experience: 7,
    rating: 4.91,
    reviewsCount: 184,
    pricePerHour: 349,
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80',
    bio: 'Specialist in split & window AC installation, wet washing, gas filling, and complex compressor repairs. Quick resolution and high-quality safety standards.',
    certificates: ['HVAC Systems Master Certification', 'Eco-Friendly Coolant Handling License'],
    gallery: [
      'https://images.unsplash.com/photo-1581094288338-2314dddb7eed?w=500&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1621905252507-b354bc25edac?w=500&auto=format&fit=crop&q=80'
    ],
    availableSlots: ['09:00 AM', '11:00 AM', '02:00 PM', '05:00 PM', '07:30 PM']
  },
  {
    id: 'exp5',
    name: 'Ramesh Verma',
    category: 'Appliance Repair & Installation',
    experience: 9,
    rating: 4.82,
    reviewsCount: 210,
    pricePerHour: 299,
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80',
    bio: 'Professional repair technician for washing machines, microwave ovens, refrigerators, and chimneys. Original spare parts and doorstep diagnostic analysis.',
    certificates: ['Home Appliance Certified Technician', 'Advanced Electronics Repair Specialist'],
    gallery: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=500&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?w=500&auto=format&fit=crop&q=80'
    ],
    availableSlots: ['10:00 AM', '01:00 PM', '04:00 PM', '06:30 PM']
  },
  {
    id: 'exp6',
    name: 'Sunita Das',
    category: 'Home Cleaning',
    experience: 5,
    rating: 4.95,
    reviewsCount: 289,
    pricePerHour: 199,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    bio: 'Deep home cleaning specialist. Experienced in kitchen sanitization, bathroom deep-cleans, sofa shampooing, balcony washing, and carpet dry cleaning using eco-friendly agents.',
    certificates: ['Green Cleaning Certified Practitioner', 'SGS Hygiene Assurance Cert'],
    gallery: [
      'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=500&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1527515637462-cff94fc4727e?w=500&auto=format&fit=crop&q=80'
    ],
    availableSlots: ['08:00 AM', '11:00 AM', '02:00 PM', '05:00 PM']
  },
  {
    id: 'exp7',
    name: 'Suresh Raini',
    category: 'Pest Control',
    experience: 6,
    rating: 4.79,
    reviewsCount: 112,
    pricePerHour: 399,
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80',
    bio: 'Certified pest control professional. Effective odor-free treatment for termites, cockroaches, bedbugs, and rodent control. Safe for kids and pets.',
    certificates: ['National Pest Management License', 'Herbal Treatment Safety Standard'],
    gallery: [
      'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=500&auto=format&fit=crop&q=80'
    ],
    availableSlots: ['09:00 AM', '12:00 PM', '03:00 PM', '06:00 PM']
  },
  {
    id: 'exp8',
    name: 'Priya Mehra',
    category: 'Beauty at Home',
    experience: 8,
    rating: 4.96,
    reviewsCount: 384,
    pricePerHour: 499,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    bio: 'Luxury salon, facials, waxing, manicures, and bridal services in the comfort of your home. We use single-use hygienic kits and premium cosmetics brands.',
    certificates: ['L\'Oréal Academy Professional Makeup', 'CIDESCO Diploma in Beauty'],
    gallery: [
      'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=500&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=500&auto=format&fit=crop&q=80'
    ],
    availableSlots: ['10:00 AM', '01:00 PM', '04:00 PM', '07:00 PM']
  },
  {
    id: 'exp9',
    name: 'Harpreet Singh',
    category: 'Automobile at Home',
    experience: 4,
    rating: 4.85,
    reviewsCount: 145,
    pricePerHour: 229,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    bio: 'Professional doorstep car wash and premium polishing. Vacuuming, dashboard shine, deep seat stain removal, and ceramic wax coatings.',
    certificates: ['Certified Automobile Detailer', 'Premium Paint Protection Specialist'],
    gallery: [
      'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=500&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1552930294-6b595f4c2974?w=500&auto=format&fit=crop&q=80'
    ],
    availableSlots: ['08:00 AM', '11:00 AM', '02:00 PM', '05:00 PM']
  },
  {
    id: 'exp10',
    name: 'Anil Gupta',
    category: 'Laundry Services',
    experience: 6,
    rating: 4.75,
    reviewsCount: 198,
    pricePerHour: 149,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    bio: 'Doorstep laundry pickup and dry cleaning service. Premium washing, stain treatments, steam ironing, and soft folding with rapid 24-48 hr delivery.',
    certificates: ['Fabric Care Standard Certification', 'Eco-Solvent Safe Dry Cleaning License'],
    gallery: [
      'https://images.unsplash.com/photo-1545173168-9f19072f1027?w=500&auto=format&fit=crop&q=80'
    ],
    availableSlots: ['09:00 AM', '12:00 PM', '03:00 PM', '06:00 PM']
  },
  {
    id: 'exp11',
    name: 'Sandeep Sen',
    category: 'Smart Home & Security',
    experience: 7,
    rating: 4.92,
    reviewsCount: 134,
    pricePerHour: 399,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    bio: 'Professional smart home automation consultant. Security CCTV camera installation, video doorbells, smart locks, Wi-Fi router range setup and automation sync.',
    certificates: ['Smart Home Integration Specialist', 'Certified Security Systems Engineer'],
    gallery: [
      'https://images.unsplash.com/photo-1558002038-1055907df827?w=500&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1563770660941-20978e870e26?w=500&auto=format&fit=crop&q=80'
    ],
    availableSlots: ['09:00 AM', '11:30 AM', '02:00 PM', '04:30 PM', '07:00 PM']
  },
  {
    id: 'exp12',
    name: 'Vinod Yadav',
    category: 'Home Maintenance',
    experience: 10,
    rating: 4.89,
    reviewsCount: 320,
    pricePerHour: 179,
    avatar: 'https://images.unsplash.com/photo-1594824813573-246434de83fb?w=150&auto=format&fit=crop&q=80',
    bio: 'Your go-to expert for wall drilling, hanging paintings, curtain brackets, mounting TVs, door latch replacements, shelf fittings, and other small household assembly tasks.',
    certificates: ['Certified Handyman Association India', 'Multi-Craft Home Repairs Certified'],
    gallery: [
      'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=500&auto=format&fit=crop&q=80'
    ],
    availableSlots: ['08:00 AM', '10:30 AM', '01:00 PM', '04:00 PM', '06:30 PM']
  },
  {
    id: 'exp13',
    name: 'Arjun Kumar',
    category: 'Painting & Wall Services',
    experience: 8,
    rating: 4.88,
    reviewsCount: 165,
    pricePerHour: 249,
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80',
    bio: 'Professional wall painter specializing in texture painting, wall drilling, wallpaper installation, and waterproofing.',
    certificates: ['Master of Wall Aesthetics', 'Wall Protection & Sealant Certification'],
    gallery: [
      'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=500&auto=format&fit=crop&q=80'
    ],
    availableSlots: ['09:00 AM', '12:00 PM', '03:00 PM', '05:30 PM']
  },
  {
    id: 'exp14',
    name: 'Maya Rao',
    category: 'Spa & Wellness at Home',
    experience: 6,
    rating: 4.92,
    reviewsCount: 122,
    pricePerHour: 599,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    bio: 'Certified massage therapist providing relaxation, deep tissue, and head & foot massage services right in your bedroom.',
    certificates: ['Ayurvedic Wellness & Massage Council', 'Spa Therapy Professional Certificate'],
    gallery: [
      'https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=500&auto=format&fit=crop&q=80'
    ],
    availableSlots: ['10:00 AM', '01:00 PM', '04:00 PM', '07:00 PM']
  },
  {
    id: 'exp15',
    name: 'Shweta Pathak',
    category: 'Baby & Elder Care',
    experience: 5,
    rating: 4.85,
    reviewsCount: 94,
    pricePerHour: 199,
    avatar: 'https://images.unsplash.com/photo-1548142813-c348350df52b?w=150&auto=format&fit=crop&q=80',
    bio: 'Kind and patient home attendant specialized in baby sitting, elder assistance, and home nursing helper tasks.',
    certificates: ['Geriatric & Pediatric Home Attendant Care', 'Emergency First Aid Standard'],
    gallery: [
      'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=500&auto=format&fit=crop&q=80'
    ],
    availableSlots: ['08:00 AM', '12:00 PM', '03:00 PM', '06:00 PM']
  },
  {
    id: 'exp16',
    name: 'Dr. Alok Verma (PT)',
    category: 'Healthcare at Home',
    experience: 9,
    rating: 4.96,
    reviewsCount: 235,
    pricePerHour: 699,
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=150&auto=format&fit=crop&q=80',
    bio: 'Consultant doctor and home physiotherapy expert. Doorstep medical counseling, lab collections assistance, and nursing care.',
    certificates: ['Indian Medical Council - General Practitioner', 'Advanced Home Health Care Accreditation'],
    gallery: [
      'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=500&auto=format&fit=crop&q=80'
    ],
    availableSlots: ['09:00 AM', '11:30 AM', '02:00 PM', '04:30 PM']
  },
  {
    id: 'exp17',
    name: 'Karan Johar',
    category: 'Pet Care',
    experience: 4,
    rating: 4.78,
    reviewsCount: 78,
    pricePerHour: 149,
    avatar: 'https://images.unsplash.com/photo-1500048993953-d23a436266cf?w=150&auto=format&fit=crop&q=80',
    bio: 'Passionate dog lover. Provides professional pet grooming, bathing, nail trimming, and walking in Noida West.',
    certificates: ['Pet Groomers Guild Certification', 'Canine Behavior Specialist'],
    gallery: [
      'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=500&auto=format&fit=crop&q=80'
    ],
    availableSlots: ['08:00 AM', '11:00 AM', '02:00 PM', '05:00 PM']
  },
  {
    id: 'exp18',
    name: 'Satish Packers',
    category: 'Home Shifting',
    experience: 10,
    rating: 4.90,
    reviewsCount: 450,
    pricePerHour: 999,
    avatar: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=150&auto=format&fit=crop&q=80',
    bio: 'Expert household movers & packers. Safe handling of furniture, electronics, loading & unloading at flat rates.',
    certificates: ['All-India Movers Association Member', 'Transit Damage Protection Guarantee'],
    gallery: [
      'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=500&auto=format&fit=crop&q=80'
    ],
    availableSlots: ['09:00 AM', '01:00 PM', '05:00 PM']
  },
  {
    id: 'exp19',
    name: 'Rhea Kapoor Decors',
    category: 'Event Services at Home',
    experience: 5,
    rating: 4.83,
    reviewsCount: 110,
    pricePerHour: 499,
    avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150&auto=format&fit=crop&q=80',
    bio: 'Premium balloon decorations, birthday setups, party sound systems, and wedding mehendi home helpers.',
    certificates: ['Certified Event Decorator Association', 'House Party Organizers Standard'],
    gallery: [
      'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=500&auto=format&fit=crop&q=80'
    ],
    availableSlots: ['10:00 AM', '02:00 PM', '06:00 PM']
  },
  {
    id: 'exp20',
    name: 'Madan Lal (Mali)',
    category: 'Gardening',
    experience: 12,
    rating: 4.94,
    reviewsCount: 180,
    pricePerHour: 129,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    bio: 'Experienced gardener for lawn mowing, plants health checkups, weeding, and landscape layouts.',
    certificates: ['National Horticulture Institute Helper', 'Organic Fertilization Specialist'],
    gallery: [
      'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=500&auto=format&fit=crop&q=80'
    ],
    availableSlots: ['08:00 AM', '11:00 AM', '02:00 PM', '05:00 PM']
  },
  {
    id: 'exp21',
    name: 'Rajesh Chabhiwala',
    category: 'Miscellaneous',
    experience: 15,
    rating: 4.87,
    reviewsCount: 290,
    pricePerHour: 149,
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80',
    bio: 'Expert locksmith & glass repairer. Lock installations, double-sided duplicate key making, and window pane work.',
    certificates: ['All-Noida Key Makers Guild', 'Safety Hardware Standard Cert'],
    gallery: [
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=500&auto=format&fit=crop&q=80'
    ],
    availableSlots: ['09:00 AM', '12:00 PM', '03:00 PM', '06:00 PM']
  }
];

export const MARKETPLACE_PRODUCTS = [
  {
    id: 'prod1',
    title: 'MacBook Air M1 (8GB / 256GB SSD) Space Gray',
    price: 48500,
    category: 'Electronics',
    location: 'Alpha II, Greater Noida',
    sellerName: 'Raghav Aggarwal',
    sellerRating: 4.8,
    sellerAvatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&auto=format&fit=crop&q=80',
    distance: '1.2 km away',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'Selling my sparingly used MacBook Air M1. Absolutely flawless condition with 92% battery health. Selling because I upgraded to a Pro model. Comes with original box, Apple charger, and a protective sleeve.',
    isWishlisted: false
  },
  {
    id: 'prod2',
    title: 'Samsung Galaxy S22 5G (Phantom Black)',
    price: 32000,
    category: 'Mobiles',
    location: 'Beta I, Greater Noida',
    sellerName: 'Neha Kapoor',
    sellerRating: 4.6,
    sellerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
    distance: '2.5 km away',
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&auto=format&fit=crop&q=80'
    ],
    description: '8GB RAM, 128GB Storage. Used for 10 months. Always kept in a premium case with tempered glass, so there is not a single scratch. Excellent cameras. Charging cable included.',
    isWishlisted: true
  },
  {
    id: 'prod3',
    title: 'Minimalist Ceramic Vase Trio (Matte Dark)',
    price: 1500,
    category: 'Home & Living',
    location: 'Gamma II, Greater Noida',
    sellerName: 'Aarti Sharma',
    sellerRating: 4.9,
    sellerAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80',
    distance: '0.8 km away',
    image: 'https://images.unsplash.com/photo-1581781870027-04212e231e96?w=400&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1581781870027-04212e231e96?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'Set of 3 matte finish dark ceramic vases. Perfect for dry pampas grass or fresh flowers to level up your living room decor. Handmade by a local artisan in Greater Noida.',
    isWishlisted: false
  },
  {
    id: 'prod4',
    title: 'Firefox Target 21-Speed Hybrid Bicycle',
    price: 10800,
    category: 'Sports & Outdoors',
    location: 'Delta III, Greater Noida',
    sellerName: 'Kunal Verma',
    sellerRating: 4.7,
    sellerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
    distance: '3.1 km away',
    image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=400&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'Firefox Target hybrid bike, Frame size medium, 26-inch wheels, Shimano 21-speed gears. Serviced last month with brand new brake pads and lubricated chain. Running perfectly smoothly.',
    isWishlisted: false
  },
  {
    id: 'prod5',
    title: 'Ergonomic Mesh Office Chair with Lumbar Support',
    price: 4500,
    category: 'Furniture',
    location: 'Alpha I, Greater Noida',
    sellerName: 'Deepak Jha',
    sellerRating: 4.5,
    sellerAvatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100&auto=format&fit=crop&q=80',
    distance: '1.7 km away',
    image: 'https://images.unsplash.com/photo-1505797149-43b0069ec26b?w=400&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1505797149-43b0069ec26b?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'High-back mesh office chair. Features 2D adjustable armrests, multi-stage tilt-lock, adjustable headrest and robust lumbar support. Perfect for working from home.',
    isWishlisted: false
  }
];

export const LOCAL_BUSINESSES = [
  {
    id: 'biz1',
    name: 'Noida Sweets & Restaurant',
    category: 'Food & Dining',
    rating: 4.6,
    reviewsCount: 1420,
    distance: '450m away',
    openStatus: 'Open Now',
    timing: '08:00 AM - 10:30 PM',
    address: 'Commercial Belt, Alpha II, Greater Noida',
    logo: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?w=120&auto=format&fit=crop&q=80',
    banner: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&auto=format&fit=crop&q=80',
    phone: '+91 9871543210',
    features: ['Pure Veg', 'Home Delivery', 'Outdoor Seating', 'Live Jalebi Counter'],
    gallery: [
      'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1541532713592-79a0317b6b77?w=600&auto=format&fit=crop&q=80'
    ],
    offers: ['15% off on orders above ₹500', 'Buy 1kg Kaju Katli, get 100g Dhokla free']
  },
  {
    id: 'biz2',
    name: 'The Cozy Cafe & Bakery',
    category: 'Cafe',
    rating: 4.8,
    reviewsCount: 380,
    distance: '900m away',
    openStatus: 'Open Now',
    timing: '10:00 AM - 11:00 PM',
    address: 'Ground Floor, Jagat Farm Market, Greater Noida',
    logo: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=120&auto=format&fit=crop&q=80',
    banner: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&auto=format&fit=crop&q=80',
    phone: '+91 9548772390',
    features: ['Free WiFi', 'Pet Friendly', 'Acres of Books', 'Artisan Coffee'],
    gallery: [
      'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&auto=format&fit=crop&q=80'
    ],
    offers: ['Free chocolate cookie with any Latte', '10% Student Discount with valid ID']
  },
  {
    id: 'biz3',
    name: 'Noida Organic Grocers',
    category: 'Groceries',
    rating: 4.5,
    reviewsCount: 650,
    distance: '1.1 km away',
    openStatus: 'Open Now',
    timing: '07:00 AM - 09:30 PM',
    address: 'Sector 37 Market, Greater Noida',
    logo: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=120&auto=format&fit=crop&q=80',
    banner: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=600&auto=format&fit=crop&q=80',
    phone: '+91 9811099887',
    features: ['Farm Fresh', 'Plastic Free', 'Same Day Delivery', 'Certified Organic'],
    gallery: [
      'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1488459718432-36b57e03072d?w=600&auto=format&fit=crop&q=80'
    ],
    offers: ['Flat ₹50 cashback on bills above ₹800', '10% off on cold-pressed oils']
  }
];

export const COMMUNITY_POSTS = [
  {
    id: 'post1',
    author: {
      name: 'Ravi Teja',
      handle: 'raviteja_62',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80'
    },
    timeAgo: '2 hours ago',
    content: 'Found this friendly Golden Retriever puppy wandering near the Alpha II central park with no collar. He is extremely well-behaved and safe. If he belongs to you or anyone you know, please contact me immediately! Keeping him safe at my flat for now.',
    image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=600&auto=format&fit=crop&q=80',
    likes: 42,
    commentsCount: 14,
    isLiked: false
  },
  {
    id: 'post2',
    author: {
      name: 'Simran Kaur',
      handle: 'simi_kaur',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80'
    },
    timeAgo: '5 hours ago',
    content: 'Which neighborhood internet provider is currently the most stable in Beta I sector? Experiencing massive downtime with my current connection. Appreciate quick recommendations as I work from home!',
    likes: 18,
    commentsCount: 29,
    isLiked: true,
    poll: {
      question: 'Best Broadband in Greater Noida:',
      options: [
        { text: 'Airtel Xstream Fiber', votes: 112 },
        { text: 'JioFiber', votes: 84 },
        { text: 'Excitel Broadband', votes: 42 },
        { text: 'ACT Fibernet', votes: 15 }
      ],
      totalVotes: 253,
      userVotedIndex: 0
    }
  },
  {
    id: 'post3',
    author: {
      name: 'Dr. Mahesh Joshi',
      handle: 'mahesh_joshi',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&fit=crop&q=80'
    },
    timeAgo: '1 day ago',
    content: 'A huge shout-out to Rohan Sharma (the electrician booked via NUKKD app). He arrived within 25 minutes, resolved our electrical circuit trip issues meticulously, and didn\'t overcharge. Highly recommend booking services through the app!',
    likes: 56,
    commentsCount: 8,
    isLiked: false
  }
];

export const LOCAL_EVENTS = [
  {
    id: 'evt1',
    title: 'Sunday Wellness Yoga Fest',
    banner: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&auto=format&fit=crop&q=80',
    date: 'Sunday, July 5, 2026',
    time: '06:00 AM - 08:30 AM',
    location: 'Central Lawn, Alpha II Sector, Greater Noida',
    organizer: {
      name: 'Noida Yoga Federation',
      avatar: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=100&auto=format&fit=crop&q=80'
    },
    attendeesCount: 342,
    attendeeAvatars: [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=50&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50&auto=format&fit=crop&q=80'
    ],
    description: 'Join us for a blissful morning of dynamic Vinyasa yoga, breathwork (Pranayama), and guided meditation led by certified yoga masters. Perfect for all skill levels from beginners to pros. Please bring your own yoga mat and comfortable clothing. Free organic herbal juices will be served post-session!',
    isRegistered: false
  },
  {
    id: 'evt2',
    title: 'Terrace & Balcony Gardening Workshop',
    banner: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=600&auto=format&fit=crop&q=80',
    date: 'Saturday, July 11, 2026',
    time: '04:30 PM - 06:30 PM',
    location: 'The Cozy Cafe Terrace, Jagat Farm, Greater Noida',
    organizer: {
      name: 'Green Thumb Club',
      avatar: 'https://images.unsplash.com/photo-1516253593875-bd7ba052fbc5?w=100&auto=format&fit=crop&q=80'
    },
    attendeesCount: 115,
    attendeeAvatars: [
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=50&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=50&auto=format&fit=crop&q=80'
    ],
    description: 'Learn how to grow organic tomatoes, chillies, microgreens, and ornamental plants in small apartment balcony spaces. Master the secrets of organic potting soil mix, pest control, composting, and self-watering setups. Take home a complimentary organic starter sapling!',
    isRegistered: true
  }
];

export const INITIAL_CHATS = [
  {
    id: 'chat1',
    name: 'Rohan Sharma',
    avatar: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=100&auto=format&fit=crop&q=80',
    role: 'Electrician',
    lastMessage: 'Sure sir, I am starting now. Will reach in 10 minutes.',
    time: '09:42 AM',
    unreadCount: 1,
    isOnline: true,
    messages: [
      { id: 'm1', sender: 'user', text: 'Hi Rohan, are you available for the socket repair booking today?', time: '09:30 AM' },
      { id: 'm2', sender: 'other', text: 'Yes absolutely, I have confirmed your slot for 10:00 AM.', time: '09:35 AM' },
      { id: 'm3', sender: 'user', text: 'Perfect, thank you! Let me know when you start.', time: '09:38 AM' },
      { id: 'm4', sender: 'other', text: 'Sure sir, I am starting now. Will reach in 10 minutes.', time: '09:42 AM' }
    ]
  },
  {
    id: 'chat2',
    name: 'Raghav Aggarwal',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&auto=format&fit=crop&q=80',
    role: 'MacBook Seller',
    lastMessage: 'Is ₹46,000 okay for you? Let\'s meet today.',
    time: 'Yesterday',
    unreadCount: 0,
    isOnline: false,
    messages: [
      { id: 'm5', sender: 'user', text: 'Hey Raghav, interested in the MacBook Air M1. Is the price negotiable?', time: '07:15 PM' },
      { id: 'm6', sender: 'other', text: 'Hi! Yes, slightly negotiable for genuine buyers. What is your offer?', time: '07:22 PM' },
      { id: 'm7', sender: 'user', text: 'Can we do ₹45,000? I can pick it up today itself from Alpha II.', time: '07:30 PM' },
      { id: 'm8', sender: 'other', text: 'Is ₹46,000 okay for you? Let\'s meet today.', time: '07:45 PM' }
    ]
  }
];

export const NOTIFICATIONS = [
  {
    id: 'nt1',
    title: 'Booking Confirmed!',
    body: 'Your booking with Rohan Sharma (Electrician) is scheduled for today at 10:00 AM.',
    time: '30 mins ago',
    category: 'bookings',
    unread: true
  },
  {
    id: 'nt2',
    title: 'New Offer at Noida Sweets!',
    body: 'Flat 15% off on orders above ₹500. Perfect for family evening snacks!',
    time: '2 hours ago',
    category: 'offers',
    unread: true
  },
  {
    id: 'nt3',
    title: 'Post Trending in Community',
    body: 'Your post about "Lost pet found near Alpha II" has 42 likes and 14 comments.',
    time: '4 hours ago',
    category: 'community',
    unread: false
  }
];

export const TRANSACTIONS = [
  { id: 'tx1', title: 'Earned Referral Reward', type: 'credit', amount: 100, date: 'Jun 29, 2026', category: 'Referrals' },
  { id: 'tx2', title: 'Paid for Electrician Services', type: 'debit', amount: 299, date: 'Jun 28, 2026', category: 'Services' },
  { id: 'tx3', title: 'Wallet Top Up via UPI', type: 'credit', amount: 1500, date: 'Jun 27, 2026', category: 'Wallet' },
  { id: 'tx4', title: 'Bought Minimalist Vases', type: 'debit', amount: 1500, date: 'Jun 25, 2026', category: 'Marketplace' }
];
