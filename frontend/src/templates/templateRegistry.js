// Template Registry - Centralized configuration for all 35 initial Wishly templates
// Birthday (5)
import { BirthdayTemplate1 as BirthdayMemoriesTemplate } from './birthday/template1/BirthdayTemplate1.jsx';
import { BirthdayTemplate2 as SweetCelebrationTemplate } from './birthday/template2/BirthdayTemplate2.jsx';
import { BirthdayTemplate3 as PhotoStoryTemplate } from './birthday/template3/BirthdayTemplate3.jsx';
import { BirthdayTemplate4 as SurprisePartyTemplate } from './birthday/template4/BirthdayTemplate4.jsx';
import { BirthdayTemplate5 as MinimalBirthdayTemplate } from './birthday/template5/BirthdayTemplate5.jsx';

// Anniversary (5)
import { AnniversaryTemplate1 as OurStoryTemplate } from './anniversary/template1/AnniversaryTemplate1.jsx';
import { AnniversaryTemplate2 as LoveLetterAnniversaryTemplate } from './anniversary/template2/AnniversaryTemplate2.jsx';
import { AnniversaryTemplate3 as ForeverAlwaysTemplate } from './anniversary/template3/AnniversaryTemplate3.jsx';
import { AnniversaryTemplate4 as MemoryTimelineTemplate } from './anniversary/template4/AnniversaryTemplate4.jsx';
import { AnniversaryTemplate5 as OurJourneyTemplate } from './anniversary/template5/AnniversaryTemplate5.jsx';

// Graduation (5)
import { GraduationTemplate1 as ClassOf2026Template } from './graduation/template1/GraduationTemplate1.jsx';
import { GraduationTemplate2 as TheJourneyGradTemplate } from './graduation/template2/GraduationTemplate2.jsx';
import { GraduationTemplate3 as AchievementGradTemplate } from './graduation/template3/GraduationTemplate3.jsx';
import { GraduationTemplate4 as PhotoMemoriesGradTemplate } from './graduation/template4/GraduationTemplate4.jsx';
import { GraduationTemplate5 as FutureBeginsTemplate } from './graduation/template5/GraduationTemplate5.jsx';

// Farewell (5)
import { FarewellTemplate1 as MemoryWallTemplate } from './farewell/template1/FarewellTemplate1.jsx';
import { FarewellTemplate2 as GoodbyeLetterTemplate } from './farewell/template2/FarewellTemplate2.jsx';
import { FarewellTemplate3 as UntilWeMeetAgainTemplate } from './farewell/template3/FarewellTemplate3.jsx';
import { FarewellTemplate4 as TeamMemoriesTemplate } from './farewell/template4/FarewellTemplate4.jsx';
import { FarewellTemplate5 as GoodbyeMemoriesTemplate } from './farewell/template5/FarewellTemplate5.jsx';

// Valentine's (5)
import { ValentinesTemplate1 as LoveLetterValTemplate } from './valentines/template1/ValentinesTemplate1.jsx';
import { ValentinesTemplate2 as ProveYourLoveTemplate } from './valentines/template2/ValentinesTemplate2.jsx';
import { ValentinesTemplate3 as OurStoryValTemplate } from './valentines/template3/ValentinesTemplate3.jsx';
import { ValentinesTemplate4 as OurMomentsValTemplate } from './valentines/template4/ValentinesTemplate4.jsx';
import { ValentinesTemplate5 as ForeverValTemplate } from './valentines/template5/ValentinesTemplate5.jsx';

// Congratulations (5)
import { CongratulationsTemplate1 as YouDidItTemplate } from './congratulations/template1/CongratulationsTemplate1.jsx';
import { CongratulationsTemplate2 as AchievementCelebrationTemplate } from './congratulations/template2/CongratulationsTemplate2.jsx';
import { CongratulationsTemplate3 as ProudMomentTemplate } from './congratulations/template3/CongratulationsTemplate3.jsx';
import { CongratulationsTemplate4 as CelebrateCheerTemplate } from './congratulations/template4/CongratulationsTemplate4.jsx';
import { CongratulationsTemplate5 as SuccessStoryTemplate } from './congratulations/template5/CongratulationsTemplate5.jsx';

// Just Because (5)
import { JustBecauseTemplate1 as JustForYouTemplate } from './justBecause/template1/JustBecauseTemplate1.jsx';
import { JustBecauseTemplate2 as ALittleNoteTemplate } from './justBecause/template2/JustBecauseTemplate2.jsx';
import { JustBecauseTemplate3 as ThinkingOfYouTemplate } from './justBecause/template3/JustBecauseTemplate3.jsx';
import { JustBecauseTemplate4 as YouAreSpecialTemplate } from './justBecause/template4/JustBecauseTemplate4.jsx';
import { JustBecauseTemplate5 as FromMyHeartTemplate } from './justBecause/template5/JustBecauseTemplate5.jsx';

export const TEMPLATES = [
  // ================= INVITATION CARDS (5) =================
  {
    id: 'wedding-invitation',
    occasion: 'invitations',
    name: 'Wedding Invitation',
    description: 'Exquisite wax seal wedding invitation with ceremony details, venue map, dress code, and RSVP card.',
    badge: 'Luxurious',
    previewColor: '#C59B27',
    supportedFields: ['recipientName', 'senderName', 'message', 'photos', 'date', 'venue', 'dressCode'],
    defaultData: {
      recipientName: 'Aarav & Meera',
      senderName: 'The Sharma & Kapoor Families',
      message: 'Together with their families, cordially invite you to celebrate their wedding union in love, joy, and timeless tradition.',
      date: 'Saturday, November 28, 2026 at 5:00 PM',
      venue: 'The Grand Palace Resort & Gardens, Udaipur',
      dressCode: 'Traditional / Formal Evening Attire',
      photos: [
        'https://images.unsplash.com/photo-1519741497674-611481863552?w=1000&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1000&auto=format&fit=crop&q=80'
      ]
    },
    component: OurStoryTemplate
  },
  {
    id: 'birthday-invitation',
    occasion: 'invitations',
    name: 'Birthday Invitation',
    description: 'Festive birthday party invitation with cake highlights, timeline, gift registry info, and guest RSVP.',
    badge: 'Celebration',
    previewColor: '#E05368',
    supportedFields: ['recipientName', 'senderName', 'message', 'photos', 'date', 'venue', 'dressCode'],
    defaultData: {
      recipientName: 'Kian’s 30th Birthday Soirée',
      senderName: 'Hosted by Rhea',
      message: 'Good friends, great music, delicious food, and wonderful company. Come celebrate Kian’s milestone birthday!',
      date: 'Friday, October 16, 2026 at 7:30 PM',
      venue: 'The Glasshouse Rooftop Lounge, Mumbai',
      dressCode: 'Cocktail Attire',
      photos: [
        'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=1000&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1513151233558-d860c5398176?w=1000&auto=format&fit=crop&q=80'
      ]
    },
    component: SweetCelebrationTemplate
  },
  {
    id: 'anniversary-invitation',
    occasion: 'invitations',
    name: 'Anniversary Celebration Invitation',
    description: 'Golden anniversary dinner invitation celebrating years of grace, devotion, and family.',
    badge: 'Milestone',
    previewColor: '#8E44AD',
    supportedFields: ['recipientName', 'senderName', 'message', 'photos', 'date', 'venue', 'dressCode'],
    defaultData: {
      recipientName: 'Dr. Rajesh & Sunita’s 50th Golden Anniversary',
      senderName: 'With love from their children',
      message: 'Fifty years of holding hands, sharing dreams, and building a beautiful legacy together. Join us for a celebratory dinner.',
      date: 'Sunday, December 20, 2026 at 6:00 PM',
      venue: 'The Taj Mahal Palace Banquet Hall, Mumbai',
      dressCode: 'Festive Formal',
      photos: [
        'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=1000&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=1000&auto=format&fit=crop&q=80'
      ]
    },
    component: LoveLetterAnniversaryTemplate
  },
  {
    id: 'party-invitation',
    occasion: 'invitations',
    name: 'Party Invitation',
    description: 'Vibrant party invitation with music lineup, cocktail menu, dress code, and instant RSVP.',
    badge: 'Party',
    previewColor: '#27AE60',
    supportedFields: ['recipientName', 'senderName', 'message', 'photos', 'date', 'venue', 'dressCode'],
    defaultData: {
      recipientName: 'The Annual Autumn Masquerade Ball',
      senderName: 'The Social Committee',
      message: 'Put on your masks and finest evening wear for an enigmatic night of music, dancing, and cocktails under the stars.',
      date: 'Saturday, November 14, 2026 at 8:00 PM',
      venue: 'The Skyline Pavilion, Downtown',
      dressCode: 'Mask & Black Tie',
      photos: [
        'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1000&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1000&auto=format&fit=crop&q=80'
      ]
    },
    component: SurprisePartyTemplate
  },
  {
    id: 'get-together-invitation',
    occasion: 'invitations',
    name: 'Get Together Invitation',
    description: 'Cozy weekend brunch or evening get-together invitation for friends and family.',
    badge: 'Cozy',
    previewColor: '#D35400',
    supportedFields: ['recipientName', 'senderName', 'message', 'photos', 'date', 'venue', 'dressCode'],
    defaultData: {
      recipientName: 'Sunday Garden Brunch & Reunion',
      senderName: 'Hosted by Maya & Rohan',
      message: 'It’s been far too long! Join us for a relaxed Sunday afternoon filled with good food, endless stories, and warm company.',
      date: 'Sunday, October 11, 2026 at 11:30 AM',
      venue: 'The Greenlawn Courtyard Residence',
      dressCode: 'Casual & Comfortable',
      photos: [
        'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1000&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1000&auto=format&fit=crop&q=80'
      ]
    },
    component: MemoryWallTemplate
  },

  // ================= BIRTHDAY (5) =================
  {
    id: 'birthday-memories',
    occasion: 'birthday',
    name: 'Birthday Memories',
    description: 'Hero photo spotlight with warm wishes and a polaroid memory album.',
    badge: 'Popular',
    previewColor: '#FF6B8B',
    supportedFields: ['recipientName', 'senderName', 'message', 'photos', 'date', 'age'],
    defaultData: {
      recipientName: 'Sarah',
      senderName: 'Alex',
      message: 'Wishing you the happiest birthday filled with joy, laughter, and unforgettable moments! May this year bring you closer to all your dreams.',
      date: 'September 12',
      age: '25',
      photos: [
        'https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&auto=format&fit=crop&q=80'
      ]
    },
    component: BirthdayMemoriesTemplate
  },
  {
    id: 'sweet-celebration',
    occasion: 'birthday',
    name: 'Sweet Celebration',
    description: 'Playful confetti card with balloons, birthday cake, and lively party vibes.',
    badge: 'Playful',
    previewColor: '#FF8ED4',
    supportedFields: ['recipientName', 'senderName', 'message', 'photos', 'age'],
    defaultData: {
      recipientName: 'Emma',
      senderName: 'Your Besties',
      message: 'Another year bolder, brighter, and more fabulous! Keep shining like the superstar you are.',
      age: '21',
      photos: [
        'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=800&auto=format&fit=crop&q=80'
      ]
    },
    component: SweetCelebrationTemplate
  },
  {
    id: 'photo-story',
    occasion: 'birthday',
    name: 'A Little Journey Through Us',
    description: 'An emotional 10-chapter digital scrapbook journey with lovely notes, timeline, memories, and self-recorded video message.',
    badge: 'Journey 💌',
    previewColor: '#E07A5F',
    supportedFields: [
      'recipientName',
      'senderName',
      'message',
      'photos',
      'timeline',
      'reasons',
      'videoUrl',
      'letter',
      'rememberCards',
      'moreMemories'
    ],
    defaultData: {
      recipientName: 'Maya',
      senderName: 'Elena',
      message: 'From the quiet little moments to the wild adventures, every single memory with you has made life brighter. You bring warmth, effortless laughter, and genuine kindness wherever you go.',
      videoUrl: '',
      photos: [
        'https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=800&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=800&auto=format&fit=crop&q=80'
      ],
      timeline: [
        { year: '2022', title: 'Where It All Began', description: 'That is when this whole story started. An unexpected meeting that became a lifelong blessing.' },
        { year: '2023', title: 'So Many Random Conversations', description: 'Hours lost talking about everything and nothing.' },
        { year: '2024', title: 'The Year of Unforgettable Moments', description: 'Adventures, road trips, celebrating wins, and being there for each other.' },
        { year: '2025', title: 'More Memories Than We Can Count', description: 'Shared triumphs, quiet comforts, and endless support.' },
        { year: '2026', title: 'And We Are Still Making Them', description: 'Celebrating another milestone birthday for you with so much more ahead.' }
      ],
      reasons: [
        { id: 'love_1', title: 'Your Contagious Laugh', text: 'The kind of wholehearted laugh that makes everyone else in the room start smiling.' },
        { id: 'love_2', title: 'Your Random Conversations', text: 'How we can jump from deep life philosophies to talking about snacks in seconds.' },
        { id: 'love_3', title: 'Making Ordinary Days Memorable', text: 'A grocery run or a simple walk turns into an adventure whenever you are around.' },
        { id: 'love_4', title: 'Your Genuine Kindness', text: 'The thoughtful way you care for people and make everyone feel valued and seen.' }
      ]
    },
    component: PhotoStoryTemplate
  },
  {
    id: 'surprise-party',
    occasion: 'birthday',
    name: 'Surprise Party',
    description: 'Vibrant party popper style with interactive celebration banners.',
    badge: 'Festive',
    previewColor: '#FD79A8',
    supportedFields: ['recipientName', 'senderName', 'message', 'photos', 'surpriseMessage'],
    defaultData: {
      recipientName: 'Lucas',
      senderName: 'The Whole Crew',
      message: 'SURPRISE! Today is all about celebrating the incredible person you are. Grab a slice of cake and let the party begin!',
      surpriseMessage: 'You are getting a weekend getaway trip with everyone! Pack your bags!',
      photos: [
        'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800&auto=format&fit=crop&q=80'
      ]
    },
    component: SurprisePartyTemplate
  },
  {
    id: 'minimal-birthday',
    occasion: 'birthday',
    name: 'Minimal Birthday',
    description: 'Clean aesthetic typography with delicate accents and heartfelt simplicity.',
    badge: 'Minimal',
    previewColor: '#6C5CE7',
    supportedFields: ['recipientName', 'senderName', 'message', 'photos', 'date'],
    defaultData: {
      recipientName: 'Elena',
      senderName: 'Oliver',
      message: 'May your day be peaceful, bright, and surrounded by the things and people you love the most.',
      date: 'October 14',
      photos: [
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop&q=80'
      ]
    },
    component: MinimalBirthdayTemplate
  },

  // ================= ANNIVERSARY (5) =================
  {
    id: 'our-story',
    occasion: 'anniversary',
    name: 'Our Story',
    description: 'A romantic interactive storytelling experience with traditional Bapu art, sacred garlands, and envelope keepsakes.',
    badge: 'Featured',
    previewColor: '#9b4a22',
    supportedFields: ['recipientName', 'senderName', 'message', 'photos', 'years'],
    defaultData: {
      recipientName: 'Ravi & Sindhu',
      senderName: 'With all our love, The Family',
      message: "Some journeys are measured in years. Some are measured in memories.\n\nYours is beautifully measured in both.\n\nThrough ordinary days, celebrations, laughter, little moments and everything in between, you have created something truly special.\n\nHere's to the memories you've made, the love you've shared, and all the beautiful moments still waiting ahead.",
      years: '25',
      photos: [
        'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=800&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800&auto=format&fit=crop&q=80'
      ]
    },
    component: OurStoryTemplate
  },
  {
    id: 'petals-and-us',
    occasion: 'anniversary',
    name: 'Faith & Devotion',
    description: 'A peaceful, elegant Christian wedding anniversary blessing with intertwined wedding rings, white roses, sacred scripture, and prayers.',
    badge: 'Blessed Keepsake',
    previewColor: '#C5A059',
    supportedFields: ['recipientName', 'senderName', 'message', 'photos', 'date', 'years', 'subtitle'],
    defaultData: {
      recipientName: 'David & Sarah',
      senderName: 'With all our love & prayers',
      subtitle: 'Celebrating the beautiful journey of love, faith & togetherness.',
      date: 'September 18 • Blessed in Faith',
      years: 'Years of Grace & Devotion',
      message: 'May God continue to fill your home with love, your hearts with patience, and your journey together with joy.',
      photos: [
        'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=800&auto=format&fit=crop&q=80'
      ]
    },
    component: LoveLetterAnniversaryTemplate
  },
  {
    id: 'forever-always',
    occasion: 'anniversary',
    name: 'Arranged to Soulmates',
    description: 'An intimate, cinematic love story tracing the transformation from an arranged marriage to passionate soulmates.',
    badge: 'Soulmates ♡',
    previewColor: '#8B263E',
    supportedFields: ['recipientName', 'senderName', 'message', 'photos', 'date', 'years'],
    defaultData: {
      recipientName: 'Aditi & Vikram',
      senderName: 'Vikram',
      message: 'Some stories begin with love. Some begin with two people simply meeting. And some begin with an arranged marriage… and become the greatest love story of all.',
      date: 'November 24 • 7 Years Together',
      years: '7 Years of Us',
      photos: [
        'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=1000&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=1000&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=1000&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1000&auto=format&fit=crop&q=80'
      ]
    },
    component: ForeverAlwaysTemplate
  },
  {
    id: 'memory-timeline',
    occasion: 'anniversary',
    name: 'Memory Scrapbook',
    description: 'Photo scrapbook checkpoints commemorating where your journey started.',
    badge: 'Scrapbook',
    previewColor: '#A29BFE',
    supportedFields: ['recipientName', 'senderName', 'message', 'photos'],
    defaultData: {
      recipientName: 'Alex & Taylor',
      senderName: 'Celebrating Us',
      message: 'Looking back on all our memories and looking forward to thousands more together.',
      photos: [
        'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1529636798458-92182e662485?w=800&auto=format&fit=crop&q=80'
      ]
    },
    component: MemoryTimelineTemplate
  },
  {
    id: 'our-journey',
    occasion: 'anniversary',
    name: 'Our Journey',
    description: 'Polaroid travel keepsake celebrating every milestone and memory.',
    badge: 'Adventure',
    previewColor: '#0984E3',
    supportedFields: ['recipientName', 'senderName', 'message', 'photos', 'years'],
    defaultData: {
      recipientName: 'Chris & Sam',
      senderName: 'With Love',
      message: 'Every flight, every road trip, and every cozy quiet evening. Life is an amazing adventure with you.',
      years: '10 Years of Us',
      photos: [
        'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=1000&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=1000&auto=format&fit=crop&q=80'
      ]
    },
    component: OurJourneyTemplate
  },

  // ================= GRADUATION (5) =================
  {
    id: 'class-of-2026',
    occasion: 'graduation',
    name: 'You Did It',
    description: 'An editorial commencement chronicle celebrating milestones, lifelong mentors, and the next chapter.',
    badge: 'Editorial',
    previewColor: '#0B132B',
    supportedFields: ['recipientName', 'senderName', 'message', 'photos', 'degree', 'institution', 'classYear', 'date', 'latinHonors', 'timeline', 'milestones'],
    defaultData: {
      recipientName: 'Marcus Johnson',
      senderName: 'Mom, Dad & The Family',
      message: 'All those early mornings, problem sets, and late nights in the library have led to this proud milestone. The world is waiting for your brilliance!',
      degree: 'Bachelor of Science in Computer Engineering',
      classYear: 'Class of 2026',
      date: 'May 2026',
      photos: [
        'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=800&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1627556704302-624286467c65?w=800&auto=format&fit=crop&q=80'
      ]
    },
    component: ClassOf2026Template
  },
  {
    id: 'the-journey-grad',
    occasion: 'graduation',
    name: 'The Journey',
    description: 'Academic timeline tracing steps from first lecture to graduation.',
    badge: 'Inspiring',
    previewColor: '#54A0FF',
    supportedFields: ['recipientName', 'senderName', 'message', 'photos', 'milestones'],
    defaultData: {
      recipientName: 'Chloe',
      senderName: 'Family & Mentors',
      message: 'From your very first lecture to the graduation stage, you proved resilience, passion, and brilliance at every step.',
      photos: [
        'https://images.unsplash.com/photo-1627556704302-624286467c65?w=800&auto=format&fit=crop&q=80'
      ]
    },
    component: TheJourneyGradTemplate
  },
  {
    id: 'achievement-grad',
    occasion: 'graduation',
    name: 'Achievement',
    description: 'Diploma laurel certificate layout commemorating academic excellence.',
    badge: 'Honors',
    previewColor: '#F39C12',
    supportedFields: ['recipientName', 'senderName', 'message', 'photos', 'degree'],
    defaultData: {
      recipientName: 'Dr. Emily Vance',
      senderName: 'Colleagues & Friends',
      message: 'Congratulations on achieving this remarkable academic pinnacle! The world is waiting for your brilliant contributions.',
      degree: 'Doctor of Medicine',
      photos: [
        'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1000&auto=format&fit=crop&q=80'
      ]
    },
    component: AchievementGradTemplate
  },
  {
    id: 'photo-memories-grad',
    occasion: 'graduation',
    name: 'Yearbook Tribute',
    description: 'Campus photo album with friends, quotes, and ceremony cheers.',
    badge: 'Album',
    previewColor: '#00D2D3',
    supportedFields: ['recipientName', 'senderName', 'message', 'photos', 'classYear'],
    defaultData: {
      recipientName: 'Daniel',
      senderName: 'The Squad',
      message: 'We laughed, we stressed, we studied together, and now we graduate as champions!',
      classYear: 'Class of 2026',
      photos: [
        'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=800&auto=format&fit=crop&q=80'
      ]
    },
    component: PhotoMemoriesGradTemplate
  },
  {
    id: 'future-begins',
    occasion: 'graduation',
    name: 'Future Begins',
    description: 'Compass and starry horizon celebrating ambitious dreams and future paths.',
    badge: 'Future',
    previewColor: '#5F27CD',
    supportedFields: ['recipientName', 'senderName', 'message', 'photos', 'achievement'],
    defaultData: {
      recipientName: 'Jessica',
      senderName: 'Uncle Robert',
      message: 'Your graduation is not the end of a book, but the prologue to an extraordinary adventure. Go chase the stars!',
      achievement: 'The Future is Yours',
      photos: [
        'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&auto=format&fit=crop&q=80'
      ]
    },
    component: FutureBeginsTemplate
  },

  // ================= FAREWELL (5) =================
  {
    id: 'goodbye-memories',
    occasion: 'farewell',
    name: 'Goodbye Memories',
    description: 'Shared chapter milestone timeline with colleagues and friends.',
    badge: 'Warm',
    previewColor: '#F2994A',
    supportedFields: ['recipientName', 'senderName', 'message', 'photos', 'milestones'],
    defaultData: {
      recipientName: 'Samantha',
      senderName: 'Your Friends',
      message: 'Saying goodbye is never easy, but we are so excited for your next great chapter. Thank you for all the laughter and memories!',
      photos: [
        'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800&auto=format&fit=crop&q=80'
      ]
    },
    component: GoodbyeMemoriesTemplate
  },
  {
    id: 'memory-wall',
    occasion: 'farewell',
    name: 'Before We Go',
    description: 'An emotional editorial chronicle of shared memories, candid moments, and heartfelt farewells.',
    badge: 'Editorial',
    previewColor: '#9E583F',
    supportedFields: ['recipientName', 'senderName', 'message', 'photos', 'teamName', 'date', 'classYear', 'timeline', 'milestones'],
    defaultData: {
      recipientName: 'David Kim',
      senderName: 'The Whole Product & Design Team',
      teamName: 'Design & Engineering Studio',
      message: 'Your creativity, relentless dedication, and morning coffee banter made every single workday brighter. The culture and warmth you fostered will remain long after this chapter closes. We will miss you dearly!',
      date: 'March 2026',
      classYear: '2021 – 2026',
      photos: [
        'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&auto=format&fit=crop&q=80'
      ]
    },
    component: MemoryWallTemplate
  },
  {
    id: 'until-we-meet-again',
    occasion: 'farewell',
    name: 'Until We Meet Again',
    description: 'Full-bleed imagery reminding friends that distance can never break true bonds.',
    badge: 'Send-off',
    previewColor: '#10AC84',
    supportedFields: ['recipientName', 'senderName', 'message', 'photos'],
    defaultData: {
      recipientName: 'Hannah',
      senderName: 'Your Best Friends',
      message: 'Distance means so little when people mean so much. No matter where life takes you, you will always have a home here.',
      photos: [
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1000&auto=format&fit=crop&q=80'
      ]
    },
    component: UntilWeMeetAgainTemplate
  },
  {
    id: 'team-memories',
    occasion: 'farewell',
    name: 'Team Memories',
    description: 'Professional and warm team tribute celebrating colleagues moving to new roles.',
    badge: 'Team',
    previewColor: '#EE5253',
    supportedFields: ['recipientName', 'senderName', 'message', 'photos', 'teamName'],
    defaultData: {
      recipientName: 'Alex Mercer',
      senderName: 'The Engineering Team',
      teamName: 'Product & Tech Crew',
      message: 'Your brilliance, patience, and humor made every sprint a pleasure. Wishing you huge success in your next venture!',
      photos: [
        'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&auto=format&fit=crop&q=80'
      ]
    },
    component: TeamMemoriesTemplate
  },
  {
    id: 'goodbye-letter',
    occasion: 'farewell',
    name: 'Goodbye Letter',
    description: 'Heartwarming letter in a vintage envelope style with wax seal.',
    badge: 'Classic',
    previewColor: '#6D214F',
    supportedFields: ['recipientName', 'senderName', 'message', 'photos', 'date'],
    defaultData: {
      recipientName: 'Dear Friend',
      senderName: 'Your Crew',
      date: 'Farewell Gathering',
      message: 'As one journey concludes, another begins. Thank you for making our days brighter with your kindness and positivity.',
      photos: [
        'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800&auto=format&fit=crop&q=80'
      ]
    },
    component: GoodbyeLetterTemplate
  },

  // ================= VALENTINE'S (5) =================
  {
    id: 'love-letter-val',
    occasion: 'valentines',
    name: 'Interactive Love Story',
    description: 'Playful 5-chapter interactive love story with polaroid memories, mischievous YES/NO question, and romantic proposal.',
    badge: 'Interactive ❤️',
    previewColor: '#E05368',
    supportedFields: ['recipientName', 'senderName', 'message', 'photos', 'date', 'timeline'],
    defaultData: {
      recipientName: 'Aria',
      senderName: 'With all my heart, Daniel',
      message: 'You make every normal moment feel magical. You have my whole heart today, tomorrow, and for all the days to come.',
      date: "Valentine's Day 2026",
      proposalHeadline: 'Will you be my Valentine? ❤️',
      proposalSubtext: 'Today, tomorrow, and all the little moments in between.',
      photos: [
        'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=800&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&auto=format&fit=crop&q=80'
      ],
      timeline: [
        { date: 'Chapter 01', title: 'The Spark', description: 'When you smiled, and everything changed forever.' },
        { date: 'Chapter 02', title: 'The Laughter', description: 'From silly late night chats to cozy coffee mornings.' },
        { date: 'Today & Beyond', title: 'Every Heartbeat', description: 'Falling for you a little more with every passing day.' }
      ]
    },
    component: LoveLetterValTemplate
  },
  {
    id: 'prove-your-love',
    occasion: 'valentines',
    name: 'Prove Your Love',
    description: 'Playful interactive Valentine love quiz with Gun Cat wrong-answer interruptions, Flower Cat celebrations, and scrapbook memory gallery.',
    badge: 'Interactive 🐱',
    previewColor: '#7C2942',
    supportedFields: ['recipientName', 'senderName', 'message', 'photos'],
    defaultData: {
      recipientName: 'Sneha',
      senderName: 'Yours, Kabir',
      message: 'Happy Valentine\'s Day! You make every normal moment feel magical, and I love every single second with you.',
      photos: [
        'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=800&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&auto=format&fit=crop&q=80'
      ]
    },
    component: ProveYourLoveTemplate
  },
  {
    id: 'our-story-val',
    occasion: 'valentines',
    name: 'Our Story',
    description: 'Classic Valentine card layout with gentle gradients and milestone timeline.',
    badge: 'Classic',
    previewColor: '#B33771',
    supportedFields: ['recipientName', 'senderName', 'message', 'photos', 'milestones'],
    defaultData: {
      recipientName: 'My One & Only',
      senderName: 'Always',
      message: 'From day one, you have been my dream come true. Happy Valentine’s Day, my love.',
      photos: [
        'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&auto=format&fit=crop&q=80'
      ]
    },
    component: OurStoryValTemplate
  },
  {
    id: 'our-moments-val',
    occasion: 'valentines',
    name: 'Our Moments',
    description: 'Romantic polaroid keepsake with captions and floating love sparkles.',
    badge: 'Polaroids',
    previewColor: '#FF7675',
    supportedFields: ['recipientName', 'senderName', 'message', 'photos'],
    defaultData: {
      recipientName: 'Sweetheart',
      senderName: 'Me',
      message: 'Every memory we create together is my favorite treasure.',
      photos: [
        'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1529636798458-92182e662485?w=800&auto=format&fit=crop&q=80'
      ]
    },
    component: OurMomentsValTemplate
  },
  {
    id: 'forever-val',
    occasion: 'valentines',
    name: 'Forever',
    description: 'Cosmic romance layout celebrating one love in a universe of billions.',
    badge: 'Cosmic',
    previewColor: '#D63031',
    supportedFields: ['recipientName', 'senderName', 'message', 'photos'],
    defaultData: {
      recipientName: 'Aria',
      senderName: 'Leo',
      message: 'In a universe of billions of stars, meeting and loving you is the greatest wonder of my life.',
      photos: [
        'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=800&auto=format&fit=crop&q=80'
      ]
    },
    component: ForeverValTemplate
  },

  // ================= CONGRATULATIONS (5) =================
  {
    id: 'you-did-it',
    occasion: 'congratulations',
    name: 'You Did It',
    description: 'Gold trophy banner celebrating promotions, victories, and hard-earned wins.',
    badge: 'Victory',
    previewColor: '#27AE60',
    supportedFields: ['recipientName', 'senderName', 'message', 'photos', 'achievement'],
    defaultData: {
      recipientName: 'Jordan Smith',
      senderName: 'Friends & Family',
      achievement: 'Senior Promotion',
      message: 'Huge congratulations on this tremendous milestone! Your perseverance and talent shine so bright.',
      photos: [
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop&q=80'
      ]
    },
    component: YouDidItTemplate
  },
  {
    id: 'achievement-celebration',
    occasion: 'congratulations',
    name: 'Achievement Celebration',
    description: 'Sparkling celebration banner with spotlight photo and proud tributes.',
    badge: 'Cheer',
    previewColor: '#2ECC71',
    supportedFields: ['recipientName', 'senderName', 'message', 'photos', 'achievement'],
    defaultData: {
      recipientName: 'Samantha Ray',
      senderName: 'The Whole Team',
      achievement: 'Marathon Finisher',
      message: 'Here is to all your hard work coming to fruition. You earned every bit of this victory!',
      photos: [
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&auto=format&fit=crop&q=80'
      ]
    },
    component: AchievementCelebrationTemplate
  },
  {
    id: 'proud-moment',
    occasion: 'congratulations',
    name: 'Proud Moment',
    description: 'Refined tribute honoring dedication, character, and exceptional milestones.',
    badge: 'Pride',
    previewColor: '#F1C40F',
    supportedFields: ['recipientName', 'senderName', 'message', 'photos'],
    defaultData: {
      recipientName: 'Liam',
      senderName: 'Proud Parents',
      message: 'Seeing how far you have come and the determination you carry fills our hearts with endless pride.',
      photos: [
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&auto=format&fit=crop&q=80'
      ]
    },
    component: ProudMomentTemplate
  },
  {
    id: 'success-story',
    occasion: 'congratulations',
    name: 'Success Story',
    description: 'Modern rocket badge highlighting big breakthroughs and goals smashed.',
    badge: 'Success',
    previewColor: '#16A085',
    supportedFields: ['recipientName', 'senderName', 'message', 'photos', 'achievement'],
    defaultData: {
      recipientName: 'Maya Lin',
      senderName: 'Mentors & Peers',
      achievement: 'First Big Milestone',
      message: 'Success is the sum of small efforts repeated daily. You made it happen through sheer grit and dedication!',
      photos: [
        'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800&auto=format&fit=crop&q=80'
      ]
    },
    component: SuccessStoryTemplate
  },
  {
    id: 'celebrate-cheer',
    occasion: 'congratulations',
    name: 'Celebrate',
    description: 'Champagne toast and confetti party cheer for any victorious occasion.',
    badge: 'Party',
    previewColor: '#E67E22',
    supportedFields: ['recipientName', 'senderName', 'message', 'photos'],
    defaultData: {
      recipientName: 'Ethan',
      senderName: 'Everyone',
      message: 'Raise a glass and let the celebrations begin! Here is to new heights and even greater victories ahead.',
      photos: [
        'https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&auto=format&fit=crop&q=80'
      ]
    },
    component: CelebrateCheerTemplate
  },

  // ================= JUST BECAUSE (5) =================
  {
    id: 'just-for-you',
    occasion: 'just-because',
    name: 'Just For You',
    description: 'Warm sunshine digital hug brightening someone special’s regular day.',
    badge: 'Warm Hug',
    previewColor: '#E056FD',
    supportedFields: ['recipientName', 'senderName', 'message', 'photos', 'reasons'],
    defaultData: {
      recipientName: 'Avery',
      senderName: 'Morgan',
      message: 'You make ordinary days feel a little less ordinary.',
      reasons: [
        { label: 'thinking of you', thought: "I've missed talking to you lately, more than I usually say." },
        { label: 'miss you', thought: "It's been a while, and honestly, I miss you." },
        { label: "I'm proud of you", thought: "Watching you figure things out lately has made me quietly proud." },
        { label: 'thank you', thought: "For being exactly who you are, even on the ordinary days." },
        { label: 'you made today better', thought: "I hope something small went right for you today." },
        { label: 'just wanted to say hi', thought: "No big update, no news. Just wanted to say hi." }
      ],
      photos: [
        'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&auto=format&fit=crop&q=80'
      ]
    },
    component: JustForYouTemplate
  },
  {
    id: 'a-little-note',
    occasion: 'just-because',
    name: 'A Little Note',
    description: 'Minimalist aesthetic postcard note with a gentle reminder of care.',
    badge: 'Postcard',
    previewColor: '#BE2EDD',
    supportedFields: ['recipientName', 'senderName', 'message', 'photos'],
    defaultData: {
      recipientName: 'Taylor',
      senderName: 'Sam',
      message: 'Just a small reminder: you are doing amazing, and having you in my life makes everything brighter.',
      photos: [
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&auto=format&fit=crop&q=80'
      ]
    },
    component: ALittleNoteTemplate
  },
  {
    id: 'thinking-of-you',
    occasion: 'just-because',
    name: 'Thinking Of You',
    description: 'Serene botanical blossom frame offering comfort and warmth from afar.',
    badge: 'Serene',
    previewColor: '#686DE0',
    supportedFields: ['recipientName', 'senderName', 'message', 'photos'],
    defaultData: {
      recipientName: 'Grandma Rose',
      senderName: 'Lucas & Lily',
      message: 'Sending you a warm hug from afar and keeping you in our warmest thoughts today.',
      photos: [
        'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&auto=format&fit=crop&q=80'
      ]
    },
    component: ThinkingOfYouTemplate
  },
  {
    id: 'you-are-special',
    occasion: 'just-because',
    name: 'You Are Special',
    description: 'Positive affirmation deck celebrating how unique and valued they are.',
    badge: 'Affirmation',
    previewColor: '#30336B',
    supportedFields: ['recipientName', 'senderName', 'message', 'photos'],
    defaultData: {
      recipientName: 'Zoe',
      senderName: 'Ben',
      message: 'In case nobody told you today: you are talented, valued, and truly one of a kind.',
      photos: [
        'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=800&auto=format&fit=crop&q=80'
      ]
    },
    component: YouAreSpecialTemplate
  },
  {
    id: 'from-my-heart',
    occasion: 'just-because',
    name: 'From My Heart',
    description: 'Heartfelt gratitude keepsake with soft ambient glow and pure appreciation.',
    badge: 'Heartfelt',
    previewColor: '#FF7979',
    supportedFields: ['recipientName', 'senderName', 'message', 'photos'],
    defaultData: {
      recipientName: 'Dear Friend',
      senderName: 'Forever Grateful',
      message: 'Thank you for being such an extraordinary presence in my life. You make every day better just by being you.',
      photos: [
        'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=800&auto=format&fit=crop&q=80'
      ]
    },
    component: FromMyHeartTemplate
  }
];

// Helper functions for template querying
export const getTemplateById = (templateId) => {
  if (
    templateId === 'photo-story' ||
    templateId === 'birthday-3' ||
    templateId === 'birthday-template-3' ||
    templateId === 'a-little-journey' ||
    templateId === 'journey-through-us' ||
    templateId === 'a-little-journey-through-us'
  ) {
    return TEMPLATES.find((t) => t.id === 'photo-story') || TEMPLATES[2];
  }
  if (
    templateId === 'reasons-i-love-you' ||
    templateId === 'prove-your-love' ||
    templateId === 'valentine-2' ||
    templateId === 'valentines-2'
  ) {
    return TEMPLATES.find((t) => t.id === 'prove-your-love') || TEMPLATES[1];
  }
  if (
    templateId === 'petals-and-us' ||
    templateId === 'petals-us' ||
    templateId === 'love-letter-anniversary' ||
    templateId === 'anniversary-2'
  ) {
    return TEMPLATES.find((t) => t.id === 'petals-and-us') || TEMPLATES.find((t) => t.id === 'love-letter-anniversary') || TEMPLATES[1];
  }
  if (
    templateId === 'arranged-to-soulmates' ||
    templateId === 'forever-always' ||
    templateId === 'anniversary-3'
  ) {
    return TEMPLATES.find((t) => t.id === 'forever-always') || TEMPLATES[2];
  }
  return TEMPLATES.find((t) => t.id === templateId) || TEMPLATES[0];
};

export const getTemplatesByOccasion = (occasionId) => {
  if (!occasionId || occasionId === 'all') return TEMPLATES;
  return TEMPLATES.filter((t) => t.occasion === occasionId);
};
