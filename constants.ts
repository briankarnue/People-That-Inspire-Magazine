
import { Article, Issue, Video, Event, SiteConfig, User, Ad, MediaItem, HomepageConfig } from './types';

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  siteName: "People That Inspire",
  siteDescription: "A digital platform for the Sierra Leonean magazine featuring inspiring stories, culture, and multimedia.",
  logoUrl: "", // Empty default means use text
  
  heroHeadline: "Inspiring the Nation, One Story at a Time.",
  heroSubheadline: "People That Inspire Magazine, more than just a publication, it is a witness of the transformative potential of diversity.",
  heroCtaLabel: "Read The Latest Issue",
  
  showAnnouncement: true,
  announcementText: "🚀 Subscribe to our Premium Edition today and get 20% off!",
  announcementLink: "#subscribe",

  footerTagline: "More than just a publication, it is a witness of the transformative potential of diversity.",
  footerAboutText: "People That Inspire Magazine is an African publication based in Sierra Leone, founded by Brian Karnue in 2021. We are dedicated to telling the authentic stories of changemakers and innovators.",
  copyrightText: "All rights reserved. People That Inspire Magazine — Sierra Leone.",
  
  contactEmail: "peoplethatinspire.info@gmail.com",
  contactPhone: "(034) 876065",
  contactAddress: "123 Pademba Road, Freetown, Sierra Leone",
  
  socialFacebook: "https://facebook.com",
  socialTwitter: "https://twitter.com",
  socialInstagram: "https://instagram.com",
  socialLinkedin: "https://linkedin.com"
};

export const MOCK_USERS: User[] = [
  { id: 'u1', name: 'Brian Karnue', email: 'admin@pti.sl', role: 'admin', status: 'active', lastLogin: '2023-10-25' },
  { id: 'u2', name: 'Sarah Jones', email: 'editor@pti.sl', role: 'editor_chief', status: 'active', lastLogin: '2023-10-24' },
  { id: 'u3', name: 'David Smith', email: 'writer@pti.sl', role: 'writer', status: 'active', lastLogin: '2023-10-20' },
  { id: 'u4', name: 'Jenny Camera', email: 'media@pti.sl', role: 'media_manager', status: 'active', lastLogin: '2023-10-22' },
];

export const MOCK_ADS: Ad[] = [
  { id: 'ad1', name: 'Africell Banner', imageUrl: 'https://via.placeholder.com/728x90/D4AF37/FFFFFF?text=Africell+Promo', targetUrl: '#', placement: 'header_banner', impressions: 4500, clicks: 120, status: 'active' },
  { id: 'ad2', name: 'Orange Sidebar', imageUrl: 'https://via.placeholder.com/300x250/000000/FFFFFF?text=Orange+Data', targetUrl: '#', placement: 'sidebar', impressions: 3200, clicks: 85, status: 'active' },
];

export const MOCK_MEDIA: MediaItem[] = [
  { id: 'm1', name: 'hero-banner.jpg', url: 'https://picsum.photos/1200/800', type: 'image', size: '2.4 MB', uploadDate: '2023-10-01' },
  { id: 'm2', name: 'interview-clip.mp4', url: '#', type: 'video', size: '45 MB', uploadDate: '2023-10-05' },
  { id: 'm3', name: 'press-kit.pdf', url: '#', type: 'pdf', size: '1.2 MB', uploadDate: '2023-10-10' },
];

export const DEFAULT_HOMEPAGE_CONFIG: HomepageConfig = {
  heroArticleId: '1',
  featuredArticleIds: ['2', '3'],
  spotlightArticleIds: ['1', '3'],
  showVideoSection: true,
  showAds: true,
  categoriesToShow: ['Culture', 'Technology']
};

export const MOCK_ARTICLES: Article[] = [
  {
    id: '1',
    title: "The Renaissance of Freetown's Art Scene",
    excerpt: "How a new generation of painters and sculptors are redefining Sierra Leonean identity through vibrant colors and bold narratives.",
    content: "Freetown is buzzing with a new energy. From the street art of Lumley Beach to the galleries opening in the city center, a cultural renaissance is underway. This article explores the lives of three young artists who are using their work to challenge stereotypes and celebrate the resilience of their communities. We delve into their studios, smell the oil paint, and hear their stories of hope and transformation...",
    author: "Aminata Kamara",
    authorId: 'u3',
    status: 'published',
    authorUrl: "https://twitter.com/aminata_art",
    category: "Culture",
    date: "Oct 15, 2023",
    imageUrl: "https://picsum.photos/800/600?random=1",
    isPremium: false,
    tags: ["Art", "Freetown", "Culture"],
    comments: [
      {
        id: 'c1',
        author: 'John Doe',
        content: 'This is such an inspiring read! I had no idea the art scene was growing so fast.',
        date: 'Oct 16, 2023'
      }
    ]
  },
  {
    id: '2',
    title: "Innovators of the Provinces: Tech in Bo",
    excerpt: "Beyond the capital, the city of Bo is becoming a surprising hub for technological innovation and youth entrepreneurship.",
    content: "While Freetown often captures the headlines, Bo is quietly building a digital revolution. Solar-powered coding camps and mobile money integrations are changing how business is done. We interview the founders of 'BoTech', a startup incubator that has launched five successful apps in the last year alone. Their mission? To bridge the digital divide and bring global opportunities to local talent...",
    author: "Samuel Bangura",
    authorId: 'u3',
    status: 'published',
    category: "Technology",
    date: "Oct 12, 2023",
    imageUrl: "https://picsum.photos/800/600?random=2",
    isPremium: true,
    tags: ["Technology", "Bo", "Innovation"],
    comments: []
  },
  {
    id: '3',
    title: "Sustainable Cocoa: A Sweet Future",
    excerpt: "Farmers in Kenema are adopting organic practices that not only save the rainforest but produce some of the world's finest chocolate.",
    content: "Deep in the rainforests of Eastern Sierra Leone, a quiet revolution is taking place. Cocoa farmers are turning away from industrial fertilizers and embracing traditional, organic farming methods. The result is a premium bean that is sought after by chocolatiers in Europe and America. But more importantly, it's preserving the biodiversity of the region...",
    author: "Fatima Sesay",
    authorId: 'u3',
    status: 'published',
    category: "Environment",
    date: "Oct 10, 2023",
    imageUrl: "https://picsum.photos/800/600?random=3",
    isPremium: false,
    tags: ["Agriculture", "Environment", "Kenema"],
    comments: []
  },
  {
    id: '4',
    title: "DRAFT: The Future of Mining",
    excerpt: "An investigation into new mining laws.",
    content: "Draft content pending review...",
    author: "David Smith",
    authorId: 'u3',
    status: 'draft',
    category: "Business",
    date: "Oct 26, 2023",
    imageUrl: "https://picsum.photos/800/600?random=4",
    isPremium: true,
    tags: ["Mining", "Policy"],
    comments: []
  },
  {
    id: '5',
    title: "REVIEW: Education Reform",
    excerpt: "Changes in the 2024 syllabus.",
    content: "Content waiting for Editor approval...",
    author: "David Smith",
    authorId: 'u3',
    status: 'review',
    category: "Education",
    date: "Oct 27, 2023",
    imageUrl: "https://picsum.photos/800/600?random=5",
    isPremium: false,
    tags: ["Education", "Reform"],
    comments: []
  }
];

export const MOCK_ISSUES: Issue[] = [
  {
    id: 'vol-24',
    title: "The Diversity Issue",
    month: "October",
    year: 2023,
    coverUrl: "https://picsum.photos/600/800?random=10",
    description: "Celebrating the myriad cultures that make up our nation."
  },
  {
    id: 'vol-23',
    title: "Women in Leadership",
    month: "September",
    year: 2023,
    coverUrl: "https://picsum.photos/600/800?random=11",
    description: "Profiling the women steering the country's future."
  },
   {
    id: 'vol-22',
    title: "The Green Edition",
    month: "August",
    year: 2023,
    coverUrl: "https://picsum.photos/600/800?random=12",
    description: "Focusing on environmental sustainability and eco-tourism."
  }
];

export const MOCK_VIDEOS: Video[] = [
  {
    id: 'v1',
    title: "A Day in the Life: Salone Market",
    description: "Experience the sights and sounds of the bustling Dove Court Market.",
    thumbnailUrl: "https://picsum.photos/600/400?random=20",
    duration: "10:24",
    category: "Documentary",
    videoUrl: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
  },
  {
    id: 'v2',
    title: "Cooking Cassava Leaves with Chef Binta",
    description: "A masterclass in preparing Sierra Leone's favorite dish.",
    thumbnailUrl: "https://picsum.photos/600/400?random=21",
    duration: "15:30",
    category: "Food",
    videoUrl: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4"
  }
];

export const MOCK_EVENTS: Event[] = [
  {
    id: 'e1',
    title: "Annual Charity Gala",
    date: "Nov 20, 2023 - 7:00 PM",
    location: "Bintumani Hotel, Freetown",
    description: "A night of elegance to raise funds for rural education initiatives. Black tie optional.",
    imageUrl: "https://picsum.photos/800/400?random=30"
  },
  {
    id: 'e2',
    title: "Poetry & Jazz Night",
    date: "Dec 05, 2023 - 6:00 PM",
    location: "The Balcony, Aberdeen",
    description: "Spoken word artists meet smooth jazz for a relaxing evening by the ocean.",
    imageUrl: "https://picsum.photos/800/400?random=31"
  }
];
