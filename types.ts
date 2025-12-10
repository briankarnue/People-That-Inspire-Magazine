
export type UserRole = 'admin' | 'editor_chief' | 'editor' | 'writer' | 'media_manager' | 'ads_manager';
export type ArticleStatus = 'draft' | 'review' | 'approved' | 'published' | 'archived';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
  status: 'active' | 'suspended';
  lastLogin?: string;
}

export interface Comment {
  id: string;
  author: string;
  content: string;
  date: string;
}

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  authorId?: string; // Link to User
  category: string;
  date: string; // Publish date
  imageUrl: string;
  isPremium: boolean;
  tags: string[];
  pdfUrl?: string;
  authorUrl?: string;
  comments?: Comment[];
  
  // Editorial Fields
  status: ArticleStatus;
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string;
  version?: number;
  lastModified?: string;
}

export interface Issue {
  id: string;
  title: string;
  month: string;
  year: number;
  coverUrl: string;
  description: string;
  pdfUrl?: string;
}

export interface Video {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  duration: string;
  category: string;
  videoUrl?: string;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  location: string;
  description: string;
  imageUrl: string;
  rsvpLink?: string;
}

export interface Ad {
  id: string;
  name: string;
  imageUrl: string;
  targetUrl: string;
  placement: 'header_banner' | 'sidebar' | 'article_inline' | 'footer';
  impressions: number;
  clicks: number;
  status: 'active' | 'paused';
}

export interface MediaItem {
  id: string;
  name: string;
  url: string;
  type: 'image' | 'video' | 'pdf';
  size: string;
  uploadDate: string;
}

export interface HomepageConfig {
  heroArticleId: string;
  featuredArticleIds: string[];
  spotlightArticleIds: string[];
  showVideoSection: boolean;
  showAds: boolean;
  categoriesToShow: string[];
}

export interface SiteConfig {
  // Identity
  siteName: string;
  siteDescription: string;
  logoUrl: string; 
  
  // Hero / Landing
  heroHeadline: string;
  heroSubheadline: string;
  heroCtaLabel: string;
  
  // Announcement Bar
  showAnnouncement: boolean;
  announcementText: string;
  announcementLink: string;

  // Footer & Contact
  footerTagline: string;
  footerAboutText: string;
  copyrightText: string;
  contactEmail: string;
  contactPhone: string;
  contactAddress: string;
  
  // Social
  socialFacebook: string;
  socialTwitter: string;
  socialInstagram: string;
  socialLinkedin: string;
}

export enum ViewState {
  HOME = 'HOME',
  MAGAZINE = 'MAGAZINE',
  ARTICLES = 'ARTICLES',
  ARTICLE_DETAIL = 'ARTICLE_DETAIL',
  VIDEOS = 'VIDEOS',
  EVENTS = 'EVENTS',
  ADMIN = 'ADMIN',
  CONTACT = 'CONTACT',
  SUBMIT_STORY = 'SUBMIT_STORY'
}

export interface AdminDashboardProps {
  // Data
  currentUser: User;
  articles: Article[];
  issues: Issue[];
  videos: Video[];
  events: Event[];
  users: User[];
  ads: Ad[];
  media: MediaItem[];
  siteConfig: SiteConfig;
  homepageConfig: HomepageConfig;
  
  // Handlers
  onAddArticle: (article: Article) => void;
  onUpdateArticle: (article: Article) => void;
  onDeleteArticle: (id: string) => void;
  
  onAddIssue: (issue: Issue) => void;
  onUpdateIssue: (issue: Issue) => void;
  onDeleteIssue: (id: string) => void;
  
  onAddVideo: (video: Video) => void;
  onUpdateVideo: (video: Video) => void;
  onDeleteVideo: (id: string) => void;
  
  onAddEvent: (event: Event) => void;
  onUpdateEvent: (event: Event) => void;
  onDeleteEvent: (id: string) => void;

  onUpdateUser: (user: User) => void;
  onAddUser: (user: User) => void;

  onUpdateAd: (ad: Ad) => void;
  onDeleteAd: (id: string) => void;
  onAddAd: (ad: Ad) => void;

  onUploadMedia: (item: MediaItem) => void;
  onDeleteMedia: (id: string) => void;

  onUpdateSiteConfig: (config: SiteConfig) => void;
  onUpdateHomepageConfig: (config: HomepageConfig) => void;
}
