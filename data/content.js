const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const therapist = {
  name: 'Prerna Dubey',
  title: 'Clinical Psychologist',
  heroPortrait: `${basePath}/images/prerna-tree.jpg`,
  portrait: `${basePath}/images/prerna-outdoors.jpg`,
  heroPortraitAlt: 'Prerna Dubey smiling beside a tree',
  portraitAlt: 'Prerna Dubey outdoors with a city landscape behind her',
  biography: 'A little about Prerna will live here. Her approved biography, approach and the details of the work she offers are being prepared for review.',
  credentials: 'Qualifications, registration and experience to be verified before publication.',
};

export const concerns = [
  ['Academic & Exam Pressure', 'When expectations, deadlines or exams start to feel like too much.'],
  ['Friendships & Peer Pressure', 'Making sense of belonging, boundaries and changing friendships.'],
  ['Identity & Self-Esteem', 'Exploring who you are, at your own pace.'],
  ['Anxiety & Panic', 'Finding room to understand worry and what it feels like for you.'],
  ['Low Mood & Emptiness', 'A place to talk about feeling flat, low or disconnected.'],
  ['Family Conflict', 'Working through difficult conversations and relationships at home.'],
  ['ADHD & Executive Function', 'Exploring focus, planning and getting started.'],
  ['Psychological Testing', 'Assessment information to be confirmed with the clinician.'],
  ['Somatic Regulation', 'Noticing how stress and feelings show up in the body.'],
];

export const plans = [
  {name:'Single Session',price:'₹1,200',units:'per session',duration:'50 minutes',tone:'paper',features:['1:1 psychotherapy','Personalized roadmap','Reflection worksheet','Flexible rescheduling']},
  {name:'Growth Journey',price:'₹4,200',units:'for 4 sessions',duration:'4 × 50-minute sessions',tone:'lilac',features:['Weekly progress / habit tracking','Priority WhatsApp check-ins*','Psychoeducation toolkit / PDF guides']},
  {name:'Complete Transformation',price:'₹7,800',units:'for 8 sessions',duration:'8 × 50-minute sessions',tone:'plum',features:['CBT / neurodivergence toolkit*','Priority scheduling*','Ongoing WhatsApp therapist support*']},
];

export const faqItems = [
  ['Is Safe Space private?', 'The check-in runs in this page and its responses are not sent to Prerna or saved by this site. Avoid entering identifying or highly sensitive details. The page cannot guarantee privacy on a shared device or explain third-party browser/network processing. A full privacy notice is a launch requirement.'],
  ['How does online therapy work?', 'Online video (Google Meet) and voice call are listed as enquiry preferences. Availability and practical details need confirmation.'],
  ['How do I choose a Safe Space mode?', 'Choose whichever tone feels comfortable, or use the neutral check-in. These labels and prompts are configurable and await clinician review.'],
  ['Will a parent or guardian be involved?', 'The right arrangements depend on age, safety and professional obligations. Age eligibility and parent/guardian boundaries need to be confirmed before bookings open to minors.'],
  ['What session formats are available?', 'The enquiry prototype lists online video, online voice call and in-person (Pune clinic). Confirm availability and location before publication.'],
  ['How long is a session?', 'The indicative plans list 50 minutes per session; pricing and duration need owner confirmation.'],
  ['What about pricing and policies?', 'Prices shown are indicative and for confirmation. Package validity, cancellation, refunds, rescheduling and inclusions also need approval.'],
  ['How do I enquire?', 'Choose a format, concern and preferred name in the booking form. When contact details are confirmed, you can review your choices and continue to WhatsApp.'],
];

export const checkInPrompts = [
  {question:'What would feel helpful to check in about today?', options:['School or work','People in my life','How I have been feeling','Something else']},
  {question:'What has been taking up the most space in your mind?', options:['A lot of things','One particular thing','I am not sure yet']},
  {question:'How has your energy been lately?', options:['Running low','Up and down','About the same','Hard to tell']},
  {question:'Is there anything that has felt a little supportive?', options:['Someone I trust','A small routine','A place or activity','Nothing comes to mind']},
  {question:'What do you wish others understood right now?', options:['I am trying','I need some space','I could use support','I am still figuring it out']},
  {question:'What might make the next little while feel more manageable?', options:['Taking a pause','Talking to someone','One small next step','I do not know yet']},
  {question:'What would you like to carry with you from this check-in?', options:['A little more clarity','Permission to take my time','A next step','Just the fact that I checked in']},
];

export const safeSpaceModes = [
  {key:'buddy',symbol:'✳',title:'Buddy check-in',description:'A steady, low-key tone'},
  {key:'bestie',symbol:'✿',title:'Bestie check-in',description:'A warm, chatty tone'},
  {key:'neutral',symbol:'◌',title:'Neutral check-in',description:'No character or gender label'},
];

export const testimonialPlaceholders = [
  'Permissioned testimonials will appear here after review.',
  'Real words, shared with permission, belong in this space.',
  'Client experiences are not included until verified and approved.',
];

export const contact = { whatsappNumber: '', email: '', telephone: '', location: 'Pune (clinic details to be confirmed)' };
