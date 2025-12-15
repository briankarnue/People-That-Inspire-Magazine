
export type UserRole = 'admin' | 'editor_chief' | 'editor' | 'writer' | 'media_manager' | 'ads_manager';
export type ArticleStatus = 'draft' | 'review' | 'approved' | 'published' | 'archived' | 'scheduled';
export type ContentStatus = 'draft' | 'published' | 'scheduled';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
  status: 'active' | 'suspended';
  lastLogin?: string;
  
  // Subscription Info
  subscriptionPlan?: 'monthly' | 'annual';
  subscriptionActive?: boolean;
  subscriptionStartDate?: string;
  subscriptionEndDate?: string;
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
  slug?: string;
  excerpt: string;
  content: string;
  author: string;
  authorId?: string; // Link to User
  category: string;
  date: string; // Display date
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
  scheduledFor?: string; // ISO Datetime
  publishedAt?: string; // ISO Datetime
}

export interface Issue {
  id: string;
  title: string;
  issueNumber: string;
  month: string;
  year: number;
  coverUrl: string;
  description: string;
  pdfUrl?: string;
  toc?: string; // JSON string for Table of Contents
  articleIds?: string[]; // IDs of included articles
  
  // Publishing
  status: ContentStatus;
  scheduledFor?: string;
  publishedAt?: string;
}

export interface Video {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  duration: string;
  category: string;
  videoUrl?: string;
  tags?: string[];
  
  // Publishing
  status: ContentStatus;
  scheduledFor?: string;
  publishedAt?: string;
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

export interface StorySubmission {
  id: string;
  name: string;
  email: string;
  title: string;
  category: string;
  content: string;
  status: 'pending' | 'reviewed' | 'accepted' | 'rejected';
  submittedAt: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  imageUrl: string;
  bio?: string;
  order?: number;
}

export interface HomepageConfig {
  heroArticleId: string;
  featuredArticleIds: string[];
  spotlightArticleIds: string[];
  showVideoSection: boolean;
  showAds: boolean;
  categoriesToShow: string[];
  featuredIssueIds?: string[];
  featuredVideoIds?: string[];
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
  heroImageUrl?: string; // New field for custom hero image
  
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
  
  // About Page Dynamic Content
  aboutImageUrl?: string;
  missionText?: string;
  visionText?: string;
  valuesText?: string;
  mediaKitUrl?: string;

  // Social
  socialFacebook: string;
  socialTwitter: string;
  socialInstagram: string;
  socialLinkedin: string;

  // SEO Settings
  seoTitleSuffix?: string;
  seoDefaultDescription?: string;
  seoDefaultKeywords?: string;
  seoDefaultImage?: string;
  seoTwitterHandle?: string;
  enableJsonLd?: boolean;
}

export enum ViewState {
  HOME = 'HOME',
  MAGAZINE = 'MAGAZINE',
  ARTICLES = 'ARTICLES',
  ARTICLE_DETAIL = 'ARTICLE_DETAIL',
  VIDEOS = 'VIDEOS',
  EVENTS = 'EVENTS',
  ADMIN = 'ADMIN',
  SUBMIT_STORY = 'SUBMIT_STORY',
  SUBSCRIPTION = 'SUBSCRIPTION',
  SEARCH_RESULTS = 'SEARCH_RESULTS',
  ABOUT = 'ABOUT'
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
  teamMembers?: TeamMember[];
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
  
  onAddTeamMember?: (member: TeamMember) => void;
  onUpdateTeamMember?: (member: TeamMember) => void;
  onDeleteTeamMember?: (id: string) => void;

  isDbConnected?: boolean;
}
