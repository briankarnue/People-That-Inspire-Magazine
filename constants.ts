

import { Article, Issue, Video, Event, SiteConfig, User, Ad, MediaItem, HomepageConfig, TeamMember } from './types';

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

export const DEFAULT_HOMEPAGE_CONFIG: HomepageConfig = {
  heroArticleId: '',
  featuredArticleIds: [],
  spotlightArticleIds: [],
  showVideoSection: true,
  showAds: true,
  categoriesToShow: ['Culture', 'Technology']
};
