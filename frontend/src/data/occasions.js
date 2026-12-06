export const OCCASIONS = [
  {
    id: 'invitations',
    name: 'Invitation Cards',
    icon: '✉️',
    tagline: 'Set the tone for your special gathering.',
    description: 'Exquisite digital invitations with wax seals, RSVP tracking, and gorgeous stationery designs.',
    hoverPreview: 'You are cordially invited ✉️',
    color: '#C59B27',
    bgLight: '#FAF6F0',
    featuredBadge: 'Featured Collection',
    heroTag: 'STATIONERY INVITATIONS'
  },
  {
    id: 'birthday',
    name: 'Birthday',
    icon: '🎂',
    tagline: 'Make their day unforgettable.',
    description: 'Balloons, cakes, joyful memories, and heartfelt birthday wishes crafted for someone special.',
    hoverPreview: 'Happy Birthday, Ananya! 🎂✨',
    color: '#E05368',
    bgLight: '#FFF5F6',
    featuredBadge: 'Most Popular',
    heroTag: 'BIRTHDAY CELEBRATION'
  },
  {
    id: 'anniversary',
    name: 'Anniversary',
    icon: '💍',
    tagline: 'Celebrate your story.',
    description: 'Romantic timelines, love notes, and cherished photo memories celebrating your journey together.',
    hoverPreview: 'Our story continues... 💍',
    color: '#8E44AD',
    bgLight: '#F9F5FC',
    featuredBadge: 'Romantic',
    heroTag: 'ANNIVERSARY KEEPSAKE'
  },
  {
    id: 'graduation',
    name: 'Graduation',
    icon: '🎓',
    tagline: "Celebrate how far they've come.",
    description: 'Class celebrations, achievement highlights, cap-toss memories, and future aspirations.',
    hoverPreview: 'Class of 2026 🎓 Future Begins',
    color: '#2980B9',
    bgLight: '#F2F8FC',
    featuredBadge: 'Milestone',
    heroTag: 'ACADEMIC ACHIEVEMENT'
  },
  {
    id: 'farewell',
    name: 'Farewell',
    icon: '👋',
    tagline: 'Goodbyes deserve memories.',
    description: 'Warm send-offs, memory walls, team wishes, and heartfelt notes for a bittersweet parting.',
    hoverPreview: 'Until we meet again 👋 With love',
    color: '#D35400',
    bgLight: '#FDF6F0',
    featuredBadge: 'Memorable',
    heroTag: 'FOND FAREWELL'
  },
  {
    id: 'valentines',
    name: "Valentine's",
    icon: '❤️',
    tagline: 'Say what your heart feels.',
    description: 'Passionate letters, romantic countdowns, photo keepsakes, and reasons why they mean the world.',
    hoverPreview: 'Forever yours, my heart ❤️',
    color: '#C0392B',
    bgLight: '#FDF3F2',
    featuredBadge: 'Love',
    heroTag: "VALENTINE'S ROMANCE"
  },
  {
    id: 'congratulations',
    name: 'Congratulations',
    icon: '🎉',
    tagline: 'Celebrate their moment.',
    description: 'Golden badges, confetti banners, proud moments, and cheering celebrations for victories won.',
    hoverPreview: 'You did it! Cheers to success 🎉',
    color: '#27AE60',
    bgLight: '#F2FAF5',
    featuredBadge: 'Joyful',
    heroTag: 'BIG CELEBRATION'
  },
  {
    id: 'just-because',
    name: 'Just Because',
    icon: '💌',
    tagline: 'No reason needed.',
    description: 'Gentle reminders, thinking-of-you notes, encouragement cards, and sweet spontaneous love.',
    hoverPreview: 'Thinking of you today 💌 Just because',
    color: '#9B59B6',
    bgLight: '#FAF4FC',
    featuredBadge: 'Thoughtful',
    heroTag: 'SPONTANEOUS LOVE'
  }
];

export const INVITATION_TYPES = [
  {
    id: 'wedding-invitation',
    name: 'Wedding Invitation',
    occasion: 'invitations',
    icon: '💒',
    tagline: 'Two hearts, one lifelong journey.',
    description: 'Elegant wax seal wedding invitation with ceremony details, venue map, dress code, and RSVP card.',
    badge: 'Luxurious',
    previewColor: '#C59B27',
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
    }
  },
  {
    id: 'birthday-invitation',
    name: 'Birthday Invitation',
    occasion: 'invitations',
    icon: '🎂',
    tagline: 'Time to celebrate another wonderful year!',
    description: 'Festive birthday party invitation with cake highlights, timeline, gift registry info, and guest RSVP.',
    badge: 'Celebration',
    previewColor: '#E05368',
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
    }
  },
  {
    id: 'anniversary-invitation',
    name: 'Anniversary Celebration Invitation',
    occasion: 'invitations',
    icon: '💍',
    tagline: 'Decades of love, laughter, and timeless memories.',
    description: 'Golden anniversary dinner invitation celebrating years of grace, devotion, and family.',
    badge: 'Milestone',
    previewColor: '#8E44AD',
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
    }
  },
  {
    id: 'party-invitation',
    name: 'Party Invitation',
    occasion: 'invitations',
    icon: '🎉',
    tagline: 'Let’s make tonight unforgettable.',
    description: 'Vibrant party invitation with music lineup, cocktail menu, dress code, and instant RSVP.',
    badge: 'Party',
    previewColor: '#27AE60',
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
    }
  },
  {
    id: 'get-together-invitation',
    name: 'Get Together Invitation',
    occasion: 'invitations',
    icon: '☕',
    tagline: 'Good food, warm conversations, and cherished company.',
    description: 'Cozy weekend brunch or evening get-together invitation for friends and family.',
    badge: 'Cozy',
    previewColor: '#D35400',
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
    }
  }
];

export const getOccasionById = (id) => OCCASIONS.find((occ) => occ.id === id);
