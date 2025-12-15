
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
  socialLinkedin: "https://linkedin.com",

  // SEO Defaults
  seoTitleSuffix: " | People That Inspire",
  seoDefaultDescription: "Discover inspiring stories and cultural insights from Sierra Leone.",
  seoDefaultKeywords: "Sierra Leone, Magazine, Culture, Innovation, People That Inspire",
  seoTwitterHandle: "@ptimagazine",
  enableJsonLd: true
};

export const MOCK_USERS: User[] = [
  { id: 'd0f0c6ee-d19e-4a6c-9d66-8c4c66300001', name: 'Brian Karnue', email: 'admin@example.com', role: 'admin', status: 'active', lastLogin: '2023-10-25' },
  { id: 'd0f0c6ee-d19e-4a6c-9d66-8c4c66300002', name: 'Sarah Jones', email: 'editor@example.com', role: 'editor_chief', status: 'active', lastLogin: '2023-10-24' },
];

export const MOCK_ADS: Ad[] = [
  { id: 'd0f0c6ee-d19e-4a6c-9d66-8c4c66300008', name: 'Africell Banner', imageUrl: 'https://via.placeholder.com/728x90/D4AF37/FFFFFF?text=Africell+Promo', targetUrl: '#', placement: 'header_banner', impressions: 4500, clicks: 120, status: 'active' },
];

export const MOCK_MEDIA: MediaItem[] = [
  { id: 'm1', name: 'hero-banner.jpg', url: 'https://picsum.photos/1200/800', type: 'image', size: '2.4 MB', uploadDate: '2023-10-01' },
];

export const MOCK_ARTICLES: Article[] = [
  {
    id: 'd0f0c6ee-d19e-4a6c-9d66-8c4c66300003',
    title: "The Renaissance of Freetown's Art Scene",
    slug: 'freetown-art-renaissance',
    excerpt: "How a new generation of painters and sculptors are redefining Sierra Leonean identity through vibrant colors and bold narratives.",
    content: "Freetown is buzzing with a new energy. From the street art of Lumley Beach to the galleries opening in the city center, a cultural renaissance is underway...",
    author: "Aminata Kamara",
    authorId: 'u3',
    status: 'published',
    authorUrl: "https://twitter.com/aminata_art",
    category: "Culture",
    date: "Oct 15, 2023",
    imageUrl: "https://picsum.photos/800/600?random=1",
    isPremium: false,
    tags: ["Art", "Freetown", "Culture"],
    comments: [],
    publishedAt: '2023-10-15T10:00:00Z'
  },
  {
    id: 'd0f0c6ee-d19e-4a6c-9d66-8c4c66300004',
    title: "Innovators of the Provinces: Tech in Bo",
    slug: 'tech-in-bo',
    excerpt: "Beyond the capital, the city of Bo is becoming a surprising hub for technological innovation and youth entrepreneurship.",
    content: "While Freetown often captures the headlines, Bo is quietly building a digital revolution...",
    author: "Samuel Bangura",
    authorId: 'u3',
    status: 'published',
    category: "Technology",
    date: "Oct 12, 2023",
    imageUrl: "https://picsum.photos/800/600?random=2",
    isPremium: true,
    tags: ["Technology", "Bo", "Innovation"],
    comments: [],
    publishedAt: '2023-10-12T09:00:00Z'
  },
  {
    id: 'd0f0c6ee-d19e-4a6c-9d66-8c4c66300005',
    title: "Sustainable Cocoa: A Sweet Future",
    slug: 'sustainable-cocoa',
    excerpt: "Farmers in Kenema are adopting organic practices that not only save the rainforest but produce some of the world's finest chocolate.",
    content: "Deep in the rainforests of Eastern Sierra Leone, a quiet revolution is taking place...",
    author: "Fatima Sesay",
    authorId: 'u3',
    status: 'published',
    category: "Environment",
    date: "Oct 10, 2023",
    imageUrl: "https://picsum.photos/800/600?random=3",
    isPremium: false,
    tags: ["Agriculture", "Environment", "Kenema"],
    comments: [],
    publishedAt: '2023-10-10T08:00:00Z'
  }
];

export const MOCK_ISSUES: Issue[] = [
  {
    id: 'd0f0c6ee-d19e-4a6c-9d66-8c4c66300006',
    title: "The Diversity Issue",
    issueNumber: "24",
    month: "October",
    year: 2023,
    coverUrl: "https://picsum.photos/600/800?random=10",
    description: "Celebrating the myriad cultures that make up our nation.",
    status: 'published',
    publishedAt: '2023-10-01T00:00:00Z'
  }
];

export const MOCK_VIDEOS: Video[] = [
  {
    id: 'd0f0c6ee-d19e-4a6c-9d66-8c4c66300007',
    title: "A Day in the Life: Salone Market",
    description: "Experience the sights and sounds of the bustling Dove Court Market.",
    thumbnailUrl: "https://picsum.photos/600/400?random=20",
    duration: "10:24",
    category: "Documentary",
    videoUrl: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    status: 'published',
    publishedAt: '2023-10-01T00:00:00Z',
    tags: ["Culture", "Freetown"]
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

export const DEFAULT_HOMEPAGE_CONFIG: HomepageConfig = {
  heroArticleId: 'd0f0c6ee-d19e-4a6c-9d66-8c4c66300003',
  featuredArticleIds: ['d0f0c6ee-d19e-4a6c-9d66-8c4c66300004', 'd0f0c6ee-d19e-4a6c-9d66-8c4c66300005'],
  spotlightArticleIds: ['d0f0c6ee-d19e-4a6c-9d66-8c4c66300003', 'd0f0c6ee-d19e-4a6c-9d66-8c4c66300005'],
  showVideoSection: true,
  showAds: true,
  categoriesToShow: ['Culture', 'Technology']
};
    