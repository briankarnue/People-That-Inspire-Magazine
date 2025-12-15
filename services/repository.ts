
import { supabase, isSupabaseConfigured } from './supabase';
import { Article, Issue, Video, Event, User, Ad, MediaItem, SiteConfig, HomepageConfig, StorySubmission, TeamMember } from '../types';
import { 
  DEFAULT_SITE_CONFIG, 
  DEFAULT_HOMEPAGE_CONFIG,
  MOCK_ARTICLES,
  MOCK_ISSUES,
  MOCK_VIDEOS,
  MOCK_EVENTS,
  MOCK_USERS,
  MOCK_ADS,
  MOCK_MEDIA
} from '../constants';

// --- HELPER ---
const handleSupabaseError = (error: any, mockData: any, context: string) => {
  if (error?.code === 'PGRST205') {
    // PGRST205 = Relation (table) does not exist
    console.warn(`⚠️ Table missing in Supabase for '${context}'. Please run the provided database.sql script in your Supabase SQL Editor to create the necessary tables.`);
  } else if (error?.code === 'PGRST116') {
     // Row not found (expected for empty configs sometimes)
     console.warn(`Config missing for '${context}', using default.`);
  } else {
    console.error(`Database error in ${context}:`, error);
  }
  // Fallback to mock data so the app doesn't crash or show empty state during setup
  return mockData;
};

const tryParse = (str: string) => {
    try {
        return JSON.parse(str);
    } catch (e) {
        console.warn("Failed to parse JSON field", e);
        return null;
    }
};

// --- FETCHERS ---

export const api = {
  getArticles: async (): Promise<Article[]> => {
    if (!isSupabaseConfigured() || !supabase) return MOCK_ARTICLES;
    try {
      const { data, error } = await supabase.from('articles').select('*').order('created_at', { ascending: false });
      if (error) throw error;
      return data.map((d: any) => ({
        ...d,
        id: d.id,
        authorId: d.author_id,
        imageUrl: d.image_url,
        isPremium: d.is_premium,
        seoTitle: d.seo_title,
        seoDescription: d.seo_description,
        seoKeywords: d.seo_keywords,
        scheduledFor: d.scheduled_for,
        publishedAt: d.published_at,
        authorUrl: d.author_url,
        pdfUrl: d.pdf_url,
        // Ensure tags is array
        tags: Array.isArray(d.tags) ? d.tags : [] 
      }));
    } catch (error) {
      return handleSupabaseError(error, MOCK_ARTICLES, 'getArticles');
    }
  },

  getIssues: async (): Promise<Issue[]> => {
    if (!isSupabaseConfigured() || !supabase) return MOCK_ISSUES;
    try {
      const { data, error } = await supabase.from('magazine_issues').select('*').order('year', { ascending: false }).order('month', { ascending: false });
      if (error) throw error;
      return data.map((d: any) => ({
        ...d,
        id: d.id,
        issueNumber: d.issue_number,
        coverUrl: d.cover_url,
        pdfUrl: d.pdf_url,
        toc: d.toc_json ? JSON.stringify(d.toc_json) : undefined,
        articleIds: d.article_ids || [],
        scheduledFor: d.scheduled_for,
        publishedAt: d.published_at
      }));
    } catch (error) {
      return handleSupabaseError(error, MOCK_ISSUES, 'getIssues');
    }
  },

  getVideos: async (): Promise<Video[]> => {
    if (!isSupabaseConfigured() || !supabase) return MOCK_VIDEOS;
    try {
      const { data, error } = await supabase.from('videos').select('*').order('created_at', { ascending: false });
      if (error) throw error;
      return data.map((d: any) => ({
        ...d,
        id: d.id,
        thumbnailUrl: d.thumbnail_url,
        videoUrl: d.video_url,
        scheduledFor: d.scheduled_for,
        publishedAt: d.published_at,
        tags: Array.isArray(d.tags) ? d.tags : []
      }));
    } catch (error) {
      return handleSupabaseError(error, MOCK_VIDEOS, 'getVideos');
    }
  },

  getEvents: async (): Promise<Event[]> => {
    if (!isSupabaseConfigured() || !supabase) return MOCK_EVENTS;
    try {
      const { data, error } = await supabase.from('events').select('*');
      if (error) throw error;
      return data.map((d: any) => ({
        ...d,
        id: d.id,
        imageUrl: d.image_url,
        rsvpLink: d.rsvp_link
      }));
    } catch (error) {
      return handleSupabaseError(error, MOCK_EVENTS, 'getEvents');
    }
  },

  getUserProfile: async (id: string): Promise<User | null> => {
      if (!isSupabaseConfigured() || !supabase) return null;
      
      // Retry logic: When a user signs up, the trigger might take a few hundred ms to create the public profile.
      // We retry a few times to ensure we don't return null prematurely.
      let attempts = 0;
      const maxAttempts = 5; // 2.5 seconds max wait
      
      while (attempts < maxAttempts) {
        try {
            const { data, error } = await supabase.from('users').select('*').eq('id', id).single();
            
            if (data) {
                return {
                    id: data.id,
                    name: data.name,
                    email: data.email,
                    role: data.role,
                    status: data.status,
                    avatarUrl: data.avatar_url,
                    lastLogin: data.last_login,
                    subscriptionPlan: data.subscription_plan,
                    subscriptionActive: data.subscription_active,
                    subscriptionStartDate: data.subscription_start_date,
                    subscriptionEndDate: data.subscription_end_date
                };
            }
            
            if (error) {
                // PGRST205: Table missing. Stop retrying immediately.
                if (error.code === 'PGRST205') {
                    console.warn("⚠️ 'users' table missing. Please run the database setup script in Admin Dashboard.");
                    return null;
                }
                
                // PGRST116: Row not found. This is expected if the trigger hasn't run yet.
                // We will retry.
                if (error.code !== 'PGRST116') {
                    console.error("Error fetching user profile:", JSON.stringify(error));
                    return null;
                }
            }
        } catch (error) {
            console.error("Exception fetching user profile:", error);
        }
        
        // Wait 500ms before retrying if profile wasn't found
        await new Promise(resolve => setTimeout(resolve, 500));
        attempts++;
      }
      
      return null;
  },

  getUsers: async (): Promise<User[]> => {
    if (!isSupabaseConfigured() || !supabase) return MOCK_USERS;
    try {
      const { data, error } = await supabase.from('users').select('*');
      if (error) throw error;
      return data.map((d: any) => ({
          ...d,
          id: d.id,
          avatarUrl: d.avatar_url,
          lastLogin: d.last_login,
          subscriptionPlan: d.subscription_plan,
          subscriptionActive: d.subscription_active,
          subscriptionStartDate: d.subscription_start_date,
          subscriptionEndDate: d.subscription_end_date
      }));
    } catch (error) {
      return handleSupabaseError(error, MOCK_USERS, 'getUsers');
    }
  },

  getAds: async (): Promise<Ad[]> => {
    if (!isSupabaseConfigured() || !supabase) return MOCK_ADS;
    try {
      const { data, error } = await supabase.from('ads').select('*');
      if (error) throw error;
      return data.map((d: any) => ({
          ...d,
          id: d.id,
          imageUrl: d.image_url,
          targetUrl: d.target_url
      }));
    } catch (error) {
      return handleSupabaseError(error, MOCK_ADS, 'getAds');
    }
  },

  getMedia: async (): Promise<MediaItem[]> => {
    if (!isSupabaseConfigured() || !supabase) return MOCK_MEDIA;
    try {
      const { data, error } = await supabase.from('media_items').select('*').order('created_at', { ascending: false });
      if (error) throw error;
      return data.map((d: any) => ({
          ...d,
          id: d.id,
          name: d.name,
          url: d.url,
          type: d.type,
          size: d.size,
          uploadDate: d.upload_date || d.created_at
      }));
    } catch (error) {
      return handleSupabaseError(error, MOCK_MEDIA, 'getMedia');
    }
  },

  getTeamMembers: async (): Promise<TeamMember[]> => {
      if (!isSupabaseConfigured() || !supabase) return [];
      try {
          const { data, error } = await supabase.from('team_members').select('*').order('order', { ascending: true });
          if (error) throw error;
          return data.map((d: any) => ({
              id: d.id,
              name: d.name,
              role: d.role,
              imageUrl: d.image_url,
              bio: d.bio,
              order: d.order
          }));
      } catch (error) {
          return handleSupabaseError(error, [], 'getTeamMembers');
      }
  },

  getSiteConfig: async (): Promise<SiteConfig> => {
    if (!isSupabaseConfigured() || !supabase) return DEFAULT_SITE_CONFIG;
    try {
      const { data, error } = await supabase.from('site_config').select('*').single();
      if (error) {
        // PGRST116 is "Row not found", implying table exists but is empty. Return default.
        if (error.code === 'PGRST116') return DEFAULT_SITE_CONFIG; 
        throw error;
      }
      return {
         siteName: data.site_name,
         siteDescription: data.site_description,
         logoUrl: data.logo_url,
         heroHeadline: data.hero_headline,
         heroSubheadline: data.hero_subheadline,
         heroCtaLabel: data.hero_cta_label,
         heroImageUrl: data.hero_image_url,
         showAnnouncement: data.show_announcement,
         announcementText: data.announcement_text,
         announcementLink: data.announcement_link,
         footerTagline: data.footer_tagline,
         footerAboutText: data.footer_about_text,
         copyrightText: data.copyright_text,
         contactEmail: data.contact_email,
         contactPhone: data.contact_phone,
         contactAddress: data.contact_address,
         socialFacebook: data.social_facebook,
         socialTwitter: data.social_twitter,
         socialInstagram: data.social_instagram,
         socialLinkedin: data.social_linkedin,
         
         // About Page Customization
         aboutImageUrl: data.about_image_url,
         missionText: data.mission_text,
         visionText: data.vision_text,
         valuesText: data.values_text,
         mediaKitUrl: data.media_kit_url,

         // SEO Mappings
         seoTitleSuffix: data.seo_title_suffix,
         seoDefaultDescription: data.seo_default_description,
         seoDefaultKeywords: data.seo_default_keywords,
         seoDefaultImage: data.seo_default_image,
         seoTwitterHandle: data.seo_twitter_handle,
         enableJsonLd: data.enable_json_ld
      };
    } catch (error) {
      return handleSupabaseError(error, DEFAULT_SITE_CONFIG, 'getSiteConfig');
    }
  },

  getHomepageConfig: async (): Promise<HomepageConfig> => {
    if (!isSupabaseConfigured() || !supabase) return DEFAULT_HOMEPAGE_CONFIG;
    try {
      const { data, error } = await supabase.from('homepage_config').select('*').single();
      if (error) {
        if (error.code === 'PGRST116') return DEFAULT_HOMEPAGE_CONFIG;
        throw error;
      }
      return {
          heroArticleId: data.hero_article_id,
          featuredArticleIds: data.featured_article_ids || [],
          spotlightArticleIds: data.spotlight_article_ids || [],
          showVideoSection: data.show_video_section,
          showAds: data.show_ads,
          categoriesToShow: data.categories_to_show || [],
          featuredIssueIds: data.featured_issue_ids || [],
          featuredVideoIds: data.featured_video_ids || []
      };
    } catch (error) {
      return handleSupabaseError(error, DEFAULT_HOMEPAGE_CONFIG, 'getHomepageConfig');
    }
  },

  getSubmissions: async (): Promise<StorySubmission[]> => {
      if (!isSupabaseConfigured() || !supabase) return [];
      try {
          const { data, error } = await supabase.from('story_submissions').select('*').order('submitted_at', { ascending: false });
          if (error) throw error;
          return data.map((d: any) => ({
              id: d.id,
              name: d.name,
              email: d.email,
              title: d.title,
              category: d.category,
              content: d.content,
              status: d.status,
              submittedAt: d.submitted_at
          }));
      } catch (error) {
          return handleSupabaseError(error, [], 'getSubmissions');
      }
  },

  // --- UPLOAD ---
  uploadFile: async (file: File): Promise<string | null> => {
    if (!isSupabaseConfigured() || !supabase) throw new Error("Database not connected");
    
    // Create a unique file name
    const fileExt = file.name.split('.').pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 15)}.${fileExt}`;
    const filePath = `${fileName}`;

    try {
        const { error: uploadError } = await supabase.storage
            .from('media') // Assumes a 'media' bucket exists
            .upload(filePath, file);

        if (uploadError) {
            console.error("Error uploading file:", uploadError);
            
            // Check specifically for bucket errors
            if (uploadError.message.includes("Bucket not found") || (uploadError as any).error === "Bucket not found") {
                throw new Error("The 'media' storage bucket does not exist. Please go to Admin Dashboard > Database Setup and run the SQL script.");
            }
            
            throw uploadError;
        }

        const { data } = supabase.storage.from('media').getPublicUrl(filePath);
        return data.publicUrl;
    } catch (error: any) {
        console.error("Upload exception:", error);
        throw error; // Propagate error for UI handling
    }
  },

  // --- SAVERS / UPDATERS ---
  
  saveArticle: async (article: Article): Promise<void> => {
    if (!isSupabaseConfigured() || !supabase) throw new Error("Database not connected");
    const payload = {
        id: article.id,
        title: article.title,
        slug: article.slug,
        excerpt: article.excerpt,
        content: article.content,
        author: article.author,
        author_id: article.authorId,
        category: article.category,
        date: article.date,
        image_url: article.imageUrl,
        is_premium: article.isPremium,
        tags: article.tags,
        status: article.status,
        seo_title: article.seoTitle,
        seo_description: article.seoDescription,
        seo_keywords: article.seoKeywords,
        scheduled_for: article.scheduledFor,
        published_at: article.publishedAt,
        pdf_url: article.pdfUrl,
        author_url: article.authorUrl
    };
    const { error } = await supabase.from('articles').upsert(payload);
    if (error) throw error;
  },

  deleteArticle: async (id: string): Promise<void> => {
      if (!isSupabaseConfigured() || !supabase) throw new Error("Database not connected");
      const { error } = await supabase.from('articles').delete().eq('id', id);
      if (error) throw error;
  },

  saveIssue: async (issue: Issue): Promise<void> => {
      if (!isSupabaseConfigured() || !supabase) throw new Error("Database not connected");
      const payload = {
          id: issue.id,
          title: issue.title,
          issue_number: issue.issueNumber,
          month: issue.month,
          year: issue.year,
          cover_url: issue.coverUrl,
          description: issue.description,
          pdf_url: issue.pdfUrl,
          toc_json: issue.toc ? JSON.parse(issue.toc) : null,
          article_ids: issue.articleIds,
          status: issue.status,
          scheduled_for: issue.scheduledFor,
          published_at: issue.publishedAt
      };
      const { error } = await supabase.from('magazine_issues').upsert(payload);
      if (error) throw error;
  },

  deleteIssue: async (id: string): Promise<void> => {
      if (!isSupabaseConfigured() || !supabase) throw new Error("Database not connected");
      const { error } = await supabase.from('magazine_issues').delete().eq('id', id);
      if (error) throw error;
  },

  saveVideo: async (video: Video): Promise<void> => {
      if (!isSupabaseConfigured() || !supabase) throw new Error("Database not connected");
      const payload = {
          id: video.id,
          title: video.title,
          description: video.description,
          thumbnail_url: video.thumbnailUrl,
          duration: video.duration,
          category: video.category,
          video_url: video.videoUrl,
          tags: video.tags,
          status: video.status,
          scheduled_for: video.scheduledFor,
          published_at: video.publishedAt
      };
      const { error } = await supabase.from('videos').upsert(payload);
      if (error) throw error;
  },

  deleteVideo: async (id: string): Promise<void> => {
      if (!isSupabaseConfigured() || !supabase) throw new Error("Database not connected");
      const { error } = await supabase.from('videos').delete().eq('id', id);
      if (error) throw error;
  },

  saveEvent: async (event: Event): Promise<void> => {
      if (!isSupabaseConfigured() || !supabase) throw new Error("Database not connected");
      const payload = {
          id: event.id,
          title: event.title,
          date: event.date,
          location: event.location,
          description: event.description,
          image_url: event.imageUrl,
          rsvp_link: event.rsvpLink
      };
      const { error } = await supabase.from('events').upsert(payload);
      if (error) throw error;
  },

  deleteEvent: async (id: string): Promise<void> => {
      if (!isSupabaseConfigured() || !supabase) throw new Error("Database not connected");
      const { error } = await supabase.from('events').delete().eq('id', id);
      if (error) throw error;
  },

  saveUser: async (user: User): Promise<void> => {
      if (!isSupabaseConfigured() || !supabase) throw new Error("Database not connected");
      const payload = {
          id: user.id,
          name: user.name,
          role: user.role,
          status: user.status,
          avatar_url: user.avatarUrl,
          subscription_plan: user.subscriptionPlan,
          subscription_active: user.subscriptionActive
      };
      const { error } = await supabase.from('users').upsert(payload);
      if (error) throw error;
  },
  
  updateUserSubscription: async (userId: string, plan: 'monthly' | 'annual'): Promise<User> => {
      if (!isSupabaseConfigured() || !supabase) throw new Error("Database not connected");
      
      const startDate = new Date();
      const endDate = new Date();
      if (plan === 'monthly') endDate.setMonth(endDate.getMonth() + 1);
      else endDate.setFullYear(endDate.getFullYear() + 1);

      const payload = {
          subscription_plan: plan,
          subscription_active: true,
          subscription_start_date: startDate.toISOString(),
          subscription_end_date: endDate.toISOString()
      };
      
      const { data, error } = await supabase.from('users').update(payload).eq('id', userId).select().single();
      if (error) throw error;
      
      return {
          id: data.id,
          name: data.name,
          email: data.email,
          role: data.role,
          status: data.status,
          avatarUrl: data.avatar_url,
          lastLogin: data.last_login,
          subscriptionPlan: data.subscription_plan,
          subscriptionActive: data.subscription_active,
          subscriptionStartDate: data.subscription_start_date,
          subscriptionEndDate: data.subscription_end_date
      };
  },

  saveAd: async (ad: Ad): Promise<void> => {
      if (!isSupabaseConfigured() || !supabase) throw new Error("Database not connected");
      const payload = {
          id: ad.id,
          name: ad.name,
          image_url: ad.imageUrl,
          target_url: ad.targetUrl,
          placement: ad.placement,
          status: ad.status,
          impressions: ad.impressions,
          clicks: ad.clicks
      };
      const { error } = await supabase.from('ads').upsert(payload);
      if (error) throw error;
  },

  deleteAd: async (id: string): Promise<void> => {
      if (!isSupabaseConfigured() || !supabase) throw new Error("Database not connected");
      const { error } = await supabase.from('ads').delete().eq('id', id);
      if (error) throw error;
  },

  saveMedia: async (item: MediaItem): Promise<void> => {
      if (!isSupabaseConfigured() || !supabase) throw new Error("Database not connected");
      const payload = {
          id: item.id,
          name: item.name,
          url: item.url,
          type: item.type,
          size: item.size,
          upload_date: item.uploadDate
      };
      const { error } = await supabase.from('media_items').upsert(payload);
      if (error) throw error;
  },

  deleteMedia: async (id: string): Promise<void> => {
      if (!isSupabaseConfigured() || !supabase) throw new Error("Database not connected");
      const { error } = await supabase.from('media_items').delete().eq('id', id);
      if (error) throw error;
  },

  saveSiteConfig: async (config: SiteConfig): Promise<void> => {
      if (!isSupabaseConfigured() || !supabase) throw new Error("Database not connected");
      const payload = {
          id: 1, // Singleton row
          site_name: config.siteName,
          site_description: config.siteDescription,
          logo_url: config.logoUrl,
          hero_headline: config.heroHeadline,
          hero_subheadline: config.heroSubheadline,
          hero_cta_label: config.heroCtaLabel,
          hero_image_url: config.heroImageUrl,
          show_announcement: config.showAnnouncement,
          announcement_text: config.announcementText,
          announcement_link: config.announcementLink,
          footer_tagline: config.footerTagline,
          footer_about_text: config.footerAboutText,
          copyright_text: config.copyrightText,
          contact_email: config.contactEmail,
          contact_phone: config.contactPhone,
          contact_address: config.contactAddress,
          social_facebook: config.socialFacebook,
          social_twitter: config.socialTwitter,
          social_instagram: config.socialInstagram,
          social_linkedin: config.socialLinkedin,
          about_image_url: config.aboutImageUrl,
          mission_text: config.missionText,
          vision_text: config.visionText,
          values_text: config.valuesText,
          media_kit_url: config.mediaKitUrl,
          seo_title_suffix: config.seoTitleSuffix,
          seo_default_description: config.seoDefaultDescription,
          seo_default_keywords: config.seoDefaultKeywords,
          seo_default_image: config.seoDefaultImage,
          seo_twitter_handle: config.seoTwitterHandle,
          enable_json_ld: config.enableJsonLd
      };
      const { error } = await supabase.from('site_config').upsert(payload);
      if (error) throw error;
  },

  saveHomepageConfig: async (config: HomepageConfig): Promise<void> => {
      if (!isSupabaseConfigured() || !supabase) throw new Error("Database not connected");
      const payload = {
          id: 1, // Singleton row
          hero_article_id: config.heroArticleId,
          featured_article_ids: config.featuredArticleIds,
          spotlight_article_ids: config.spotlightArticleIds,
          show_video_section: config.showVideoSection,
          show_ads: config.showAds,
          categories_to_show: config.categoriesToShow,
          featured_issue_ids: config.featuredIssueIds,
          featured_video_ids: config.featuredVideoIds
      };
      const { error } = await supabase.from('homepage_config').upsert(payload);
      if (error) throw error;
  },

  saveSubmission: async (sub: StorySubmission): Promise<void> => {
      if (!isSupabaseConfigured() || !supabase) throw new Error("Database not connected");
      const payload = {
          id: sub.id,
          name: sub.name,
          email: sub.email,
          title: sub.title,
          category: sub.category,
          content: sub.content,
          status: sub.status,
          submitted_at: sub.submittedAt
      };
      const { error } = await supabase.from('story_submissions').upsert(payload);
      if (error) throw error;
  },

  deleteSubmission: async (id: string): Promise<void> => {
      if (!isSupabaseConfigured() || !supabase) throw new Error("Database not connected");
      const { error } = await supabase.from('story_submissions').delete().eq('id', id);
      if (error) throw error;
  },

  saveTeamMember: async (member: TeamMember): Promise<void> => {
      if (!isSupabaseConfigured() || !supabase) throw new Error("Database not connected");
      const payload = {
          id: member.id,
          name: member.name,
          role: member.role,
          image_url: member.imageUrl,
          bio: member.bio,
          order: member.order
      };
      const { error } = await supabase.from('team_members').upsert(payload);
      if (error) throw error;
  },

  deleteTeamMember: async (id: string): Promise<void> => {
      if (!isSupabaseConfigured() || !supabase) throw new Error("Database not connected");
      const { error } = await supabase.from('team_members').delete().eq('id', id);
      if (error) throw error;
  }
};
