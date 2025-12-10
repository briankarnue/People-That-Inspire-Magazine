
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ArticleCard from './components/ArticleCard';
import AdminDashboard from './components/AdminDashboard';
import { CardSkeleton, DetailSkeleton, VideoSkeleton, EventSkeleton } from './components/Loading';
import { ViewState, Article, Issue, Video, Event, Comment, SiteConfig, User, Ad, MediaItem, HomepageConfig } from './types';
import { MOCK_ARTICLES, MOCK_ISSUES, MOCK_VIDEOS, MOCK_EVENTS, DEFAULT_SITE_CONFIG, MOCK_USERS, MOCK_ADS, MOCK_MEDIA, DEFAULT_HOMEPAGE_CONFIG } from './constants';
import { summarizeArticle } from './services/geminiService';
import { 
  ArrowRight, Calendar, Play, Lock, Sparkles, MapPin, 
  Send, Check, Filter, ChevronLeft, ChevronRight, 
  Twitter, Facebook, Linkedin, Share2, Link as LinkIcon, MessageSquare, Trash2, Phone,
  BookOpen, ArrowDown, MessageCircle, Upload, User as UserIcon, Mail, Globe, Search
} from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setView] = useState<ViewState>(ViewState.HOME);
  const [isLoading, setIsLoading] = useState(false);
  
  // --- Global State ---
  const [articles, setArticles] = useState<Article[]>(MOCK_ARTICLES);
  const [issues, setIssues] = useState<Issue[]>(MOCK_ISSUES);
  const [videos, setVideos] = useState<Video[]>(MOCK_VIDEOS);
  const [events, setEvents] = useState<Event[]>(MOCK_EVENTS);
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [ads, setAds] = useState<Ad[]>(MOCK_ADS);
  const [media, setMedia] = useState<MediaItem[]>(MOCK_MEDIA);
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(DEFAULT_SITE_CONFIG);
  const [homepageConfig, setHomepageConfig] = useState<HomepageConfig>(DEFAULT_HOMEPAGE_CONFIG);

  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // UI State
  const [summary, setSummary] = useState<string>('');
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);

  const ITEMS_PER_PAGE = 9;

  useEffect(() => { window.scrollTo(0, 0); }, [currentView, selectedArticle]);
  useEffect(() => { document.title = `${siteConfig.siteName} — Digital Platform`; }, [siteConfig.siteName]);

  const handleViewChange = (view: ViewState) => {
    if (view === currentView) return;
    setIsLoading(true);
    setView(view);
    setTimeout(() => setIsLoading(false), 500);
  };

  // --- Auth Simulation ---
  const handleUserLogin = () => {
    // Simulating login as Admin for demo purposes
    // In real app, this would be a form
    const user = users.find(u => u.role === 'admin') || users[0];
    setCurrentUser(user);
    alert(`Logged in as ${user.name} (${user.role})`);
  };

  // --- CRUD Handlers (Simplified for Redux-like updates) ---
  const updateState = <T extends { id: string }>(
      items: T[], 
      setItems: React.Dispatch<React.SetStateAction<T[]>>, 
      newItem: T, 
      isUpdate: boolean
  ) => {
      setItems(prev => isUpdate ? prev.map(i => i.id === newItem.id ? newItem : i) : [newItem, ...prev]);
  };

  const deleteState = <T extends { id: string }>(
      setItems: React.Dispatch<React.SetStateAction<T[]>>, 
      id: string
  ) => {
      setItems(prev => prev.filter(i => i.id !== id));
  };

  // --- Render Helpers ---

  const renderAd = (placement: string) => {
      if (!homepageConfig.showAds) return null;
      const ad = ads.find(a => a.placement === placement && a.status === 'active');
      if (!ad) return null;
      return (
          <div className="w-full flex justify-center py-8 bg-gray-50 my-8">
              <a href={ad.targetUrl} className="block relative group">
                  <span className="absolute top-0 right-0 bg-gray-200 text-[9px] px-1 text-gray-500">Advertisement</span>
                  <img src={ad.imageUrl} alt={ad.name} className="max-h-[90px] object-contain" />
              </a>
          </div>
      );
  };

  const renderHome = () => {
    const heroArticle = articles.find(a => a.id === homepageConfig.heroArticleId) || articles[0];
    const featuredArticles = homepageConfig.featuredArticleIds.map(id => articles.find(a => a.id === id)).filter(Boolean) as Article[];
    const spotlightArticles = homepageConfig.spotlightArticleIds.map(id => articles.find(a => a.id === id)).filter(Boolean) as Article[];
    const categories = homepageConfig.categoriesToShow;

    return (
      <div className="pb-20 bg-white">
        
        {/* HERO SECTION - CLEAN EDITORIAL STYLE */}
        {heroArticle && (
        <section className="relative w-full border-b border-gray-100">
             <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">
                <div className="relative h-[400px] lg:h-auto overflow-hidden order-1 lg:order-2">
                    <img src={heroArticle.imageUrl} alt={heroArticle.title} className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105 grayscale-[10%]" />
                </div>
                <div className="flex flex-col justify-center p-8 lg:p-20 order-2 lg:order-1 bg-white">
                    <span className="text-xs font-bold uppercase tracking-[0.2em] mb-6 text-gray-400">Featured Story</span>
                    <h1 className="text-4xl lg:text-6xl font-serif font-bold text-gray-900 mb-8 leading-tight">
                        {heroArticle.title}
                    </h1>
                    <p className="text-lg lg:text-xl text-gray-500 font-sans font-light mb-10 leading-relaxed line-clamp-3">
                        {heroArticle.excerpt}
                    </p>
                    <button 
                        onClick={() => { setSelectedArticle(heroArticle); setView(ViewState.ARTICLE_DETAIL); }}
                        className="self-start text-xs font-bold uppercase tracking-widest border-b-2 border-black pb-1 hover:text-gray-600 hover:border-gray-600 transition-colors"
                    >
                        Read Full Story
                    </button>
                </div>
             </div>
        </section>
        )}

        {renderAd('header_banner')}

        {/* LATEST / FEATURED GRID */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="text-center mb-16">
                <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">Latest Stories</h2>
                <div className="w-12 h-1 bg-black mx-auto"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-16">
                {featuredArticles.length > 0 ? featuredArticles.map(a => (
                    <ArticleCard key={a.id} article={a} onClick={(a) => { setSelectedArticle(a); setView(ViewState.ARTICLE_DETAIL); }} />
                )) : articles.slice(0, 3).map(a => (
                    <ArticleCard key={a.id} article={a} onClick={(a) => { setSelectedArticle(a); setView(ViewState.ARTICLE_DETAIL); }} />
                ))}
            </div>
        </section>

        {/* SPOTLIGHT SECTION */}
        <section className="bg-gray-50 py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                     <h2 className="text-4xl font-serif font-bold text-gray-900">In The Spotlight</h2>
                     <button onClick={() => setView(ViewState.ARTICLES)} className="text-xs font-bold uppercase tracking-widest border-b border-gray-300 pb-1 mt-4 md:mt-0">View Archive</button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {spotlightArticles.map(article => (
                        <div key={article.id} className="group cursor-pointer flex gap-6 items-start" onClick={() => { setSelectedArticle(article); setView(ViewState.ARTICLE_DETAIL); }}>
                            <div className="w-1/3 aspect-[3/4] overflow-hidden bg-gray-200">
                                <img src={article.imageUrl} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                            </div>
                            <div className="w-2/3 pt-4">
                                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2 block">{article.category}</span>
                                <h3 className="text-2xl font-serif font-bold mb-4 group-hover:underline decoration-1 underline-offset-4">{article.title}</h3>
                                <p className="text-sm text-gray-500 line-clamp-3 mb-4">{article.excerpt}</p>
                                <span className="text-xs font-bold uppercase tracking-wider text-black">Read More</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {homepageConfig.showVideoSection && videos.length > 0 && (
            <section className="bg-black text-white py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-6 block">Multimedia</span>
                    <h2 className="text-4xl font-serif font-bold mb-12">Visual Storytelling</h2>
                    <div className="max-w-4xl mx-auto aspect-video bg-gray-900 relative group overflow-hidden">
                        {playingVideoId === videos[0].id ? (
                             <video src={videos[0].videoUrl} controls autoPlay className="w-full h-full object-cover" />
                        ) : (
                             <>
                                <img src={videos[0].thumbnailUrl} className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity" />
                                <button onClick={() => setPlayingVideoId(videos[0].id)} className="absolute inset-0 m-auto w-20 h-20 border border-white rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-all">
                                    <Play size={24} fill="currentColor" />
                                </button>
                                <div className="absolute bottom-8 left-8 text-left">
                                    <h3 className="text-2xl font-serif font-bold">{videos[0].title}</h3>
                                    <p className="text-gray-300 mt-2">{videos[0].description}</p>
                                </div>
                             </>
                        )}
                    </div>
                </div>
            </section>
        )}
      </div>
    );
  };

  const renderArticleDetail = () => {
      if (!selectedArticle) return null;
      return (
          <div className="bg-white min-h-screen pb-20 animate-fade-in">
              {/* Clean Header */}
              <div className="max-w-3xl mx-auto px-6 pt-24 pb-12 text-center">
                  <div className="flex justify-center gap-3 mb-6 text-xs font-bold uppercase tracking-widest text-gray-400">
                      <span>{selectedArticle.category}</span>
                      <span>•</span>
                      <span>{selectedArticle.date}</span>
                  </div>
                  <h1 className="text-4xl md:text-6xl font-serif font-bold text-gray-900 mb-8 leading-tight">{selectedArticle.title}</h1>
                  <p className="text-xl text-gray-500 font-serif font-light leading-relaxed mb-8">{selectedArticle.excerpt}</p>
                  
                  <div className="flex items-center justify-center gap-3 border-t border-b border-gray-100 py-6">
                       <span className="font-bold text-sm">By {selectedArticle.author}</span>
                       {selectedArticle.authorUrl && <a href={selectedArticle.authorUrl} target="_blank" className="text-gray-400 hover:text-black"><Twitter size={16}/></a>}
                  </div>
              </div>

              {/* Full Width Image */}
              <div className="w-full h-[60vh] md:h-[80vh] mb-16 overflow-hidden">
                  <img src={selectedArticle.imageUrl} className="w-full h-full object-cover" />
              </div>

              {/* Content Body */}
              <div className="max-w-2xl mx-auto px-6">
                  {/* Share Side (Desktop) or Top (Mobile) */}
                  <div className="flex justify-center gap-6 mb-12 text-gray-400">
                      <button className="hover:text-black transition-colors"><Facebook size={20}/></button>
                      <button className="hover:text-black transition-colors"><Twitter size={20}/></button>
                      <button className="hover:text-black transition-colors"><Linkedin size={20}/></button>
                      <button className="hover:text-black transition-colors"><LinkIcon size={20}/></button>
                  </div>

                  {renderAd('article_inline')}

                  <div className="prose prose-lg prose-headings:font-serif prose-p:font-serif prose-p:text-gray-600 prose-p:leading-loose prose-a:text-black prose-img:rounded-none prose-img:grayscale hover:prose-img:grayscale-0 transition-all">
                      <div dangerouslySetInnerHTML={{ __html: selectedArticle.content }} />
                  </div>

                  {/* Comments Section */}
                  <div className="mt-20 pt-10 border-t border-gray-100">
                      <h3 className="font-serif font-bold text-2xl mb-8">Comments</h3>
                      {selectedArticle.comments?.map(c => (
                          <div key={c.id} className="mb-6 pb-6 border-b border-gray-50">
                              <div className="flex justify-between mb-2">
                                  <span className="font-bold text-sm">{c.author}</span>
                                  <span className="text-xs text-gray-400">{c.date}</span>
                              </div>
                              <p className="text-gray-600 text-sm">{c.content}</p>
                          </div>
                      ))}
                      {!currentUser && <div className="bg-gray-50 p-6 text-center text-sm text-gray-500">Please login to comment.</div>}
                  </div>
              </div>
          </div>
      );
  };

  // --- Main Render ---

  if (currentUser && currentView === ViewState.ADMIN) {
    return (
      <AdminDashboard 
        currentUser={currentUser}
        articles={articles} issues={issues} videos={videos} events={events} users={users} ads={ads} media={media}
        siteConfig={siteConfig} homepageConfig={homepageConfig}
        onAddArticle={(a) => updateState(articles, setArticles, a, false)}
        onUpdateArticle={(a) => updateState(articles, setArticles, a, true)}
        onDeleteArticle={(id) => deleteState(setArticles, id)}
        onAddIssue={(i) => updateState(issues, setIssues, i, false)}
        onUpdateIssue={(i) => updateState(issues, setIssues, i, true)}
        onDeleteIssue={(id) => deleteState(setIssues, id)}
        onAddVideo={(v) => updateState(videos, setVideos, v, false)}
        onUpdateVideo={(v) => updateState(videos, setVideos, v, true)}
        onDeleteVideo={(id) => deleteState(setVideos, id)}
        onAddEvent={(e) => updateState(events, setEvents, e, false)}
        onUpdateEvent={(e) => updateState(events, setEvents, e, true)}
        onDeleteEvent={(id) => deleteState(setEvents, id)}
        onAddUser={(u) => updateState(users, setUsers, u, false)}
        onUpdateUser={(u) => updateState(users, setUsers, u, true)}
        onAddAd={(a) => updateState(ads, setAds, a, false)}
        onUpdateAd={(a) => updateState(ads, setAds, a, true)}
        onDeleteAd={(id) => deleteState(setAds, id)}
        onUploadMedia={(m) => updateState(media, setMedia, m, false)}
        onDeleteMedia={(id) => deleteState(setMedia, id)}
        onUpdateSiteConfig={setSiteConfig}
        onUpdateHomepageConfig={setHomepageConfig}
      />
    );
  }

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans text-gray-900 selection:bg-gray-200">
      <Navbar 
        currentView={currentView} 
        setView={handleViewChange} 
        isAdmin={!!currentUser} 
        toggleAdmin={() => setView(ViewState.ADMIN)}
        currentUser={currentUser}
        onLogin={handleUserLogin}
        onLogout={() => setCurrentUser(null)}
        siteConfig={siteConfig}
      />

      <main className="flex-grow">
        {currentView === ViewState.HOME && renderHome()}
        {currentView === ViewState.ARTICLE_DETAIL && renderArticleDetail()}
        
        {/* Simplified View Logic for other sections (would expand in full app) */}
        {currentView === ViewState.ARTICLES && (
            <div className="max-w-7xl mx-auto px-6 py-20">
                <h1 className="text-5xl font-serif font-bold mb-12">All Stories</h1>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {articles.map(a => <ArticleCard key={a.id} article={a} onClick={(a) => { setSelectedArticle(a); setView(ViewState.ARTICLE_DETAIL); }} />)}
                </div>
            </div>
        )}
      </main>

      <Footer siteConfig={siteConfig} setView={handleViewChange} />
    </div>
  );
};

export default App;
