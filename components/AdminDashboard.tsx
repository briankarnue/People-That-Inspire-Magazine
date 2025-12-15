
import React, { useState, useEffect } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell
} from 'recharts';
import { 
  Users, BookOpen, Calendar, DollarSign, Plus, FileText, Image as ImageIcon, Tag, Save, Video, Eye, X, 
  Edit, Trash, ArrowLeft, Settings, Globe, Phone, Layout, AlertCircle, Film, Database, Copy, Inbox, Briefcase,
  Menu, Bell, ChevronRight, CheckCircle, XCircle, Search
} from 'lucide-react';
import { AdminDashboardProps, Article, Issue, Video as VideoType, Event, User, Ad, MediaItem, HomepageConfig, StorySubmission, SiteConfig } from '../types';
import { api } from '../services/repository';

type ViewMode = 'dashboard' | 'articles' | 'issues' | 'videos' | 'events' | 'users' | 'ads' | 'media' | 'homepage' | 'settings' | 'submissions' | 'team' | 'database';

// --- Reusable Components ---

const SidebarItem = ({ icon: Icon, label, active, onClick, count }: any) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center justify-between px-4 py-3 rounded-lg mb-1 transition-all duration-200 ${
      active 
        ? 'bg-accent text-white shadow-md' 
        : 'text-beige/70 hover:bg-forest/50 hover:text-white'
    }`}
  >
    <div className="flex items-center space-x-3">
      <Icon size={18} />
      <span className="font-medium text-sm">{label}</span>
    </div>
    {count !== undefined && (
      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${active ? 'bg-forest/30 text-white' : 'bg-black/20 text-beige/70'}`}>
        {count}
      </span>
    )}
  </button>
);

const FileUpload = ({ label, value, onUpload, accept, type = 'image' }: { label: string, value?: string, onUpload: (url: string) => void, accept?: string, type?: 'image' | 'video' | 'file' }) => {
    const [uploading, setUploading] = useState(false);
    
    const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files?.length) return;
        setUploading(true);
        try {
            const url = await api.uploadFile(e.target.files[0]);
            if (url) onUpload(url);
        } catch (error: any) {
             alert(`Upload failed: ${error.message || "Unknown error"}`);
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="mb-4">
            <label className="block text-xs font-bold uppercase text-gray-500 mb-1">{label}</label>
            <div className="flex items-center gap-4 bg-gray-50 p-3 rounded border border-gray-200">
                {value && type === 'image' && (
                    <img src={value} className="h-16 w-16 object-cover rounded border border-gray-200" alt="Preview" />
                )}
                 {value && type === 'video' && (
                    <div className="h-16 w-16 bg-gray-200 flex items-center justify-center border border-gray-300 rounded">
                       <Film size={24} className="text-gray-500" />
                    </div>
                )}
                {value && type === 'file' && (
                    <div className="h-16 w-16 bg-gray-200 flex items-center justify-center border border-gray-300 rounded text-center p-1">
                       <div className="flex flex-col items-center">
                           <FileText size={20} className="text-gray-500 mb-1" />
                           <span className="text-[9px] text-gray-500 break-all leading-tight max-w-full">PDF</span>
                       </div>
                    </div>
                )}
                <div className="flex-1 overflow-hidden">
                     <div className="relative">
                        <input 
                            type="file" 
                            accept={accept}
                            onChange={handleUpload}
                            disabled={uploading}
                            className="block w-full text-sm text-slate-500
                              file:mr-4 file:py-2 file:px-4
                              file:rounded-full file:border-0
                              file:text-xs file:font-semibold
                              file:bg-forest/10 file:text-forest
                              hover:file:bg-forest/20
                              cursor-pointer
                            "
                        />
                        {uploading && <div className="absolute right-0 top-1/2 -translate-y-1/2 text-xs font-bold text-forest animate-pulse pr-4">Uploading...</div>}
                     </div>
                     {value && <div className="text-[10px] text-gray-400 mt-2 truncate max-w-xs" title={value}>{value}</div>}
                </div>
            </div>
        </div>
    )
}

// --- Main Component ---

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ 
  currentUser,
  articles, issues, videos, events, users, ads, media, teamMembers = [],
  siteConfig, homepageConfig,
  onAddArticle, onUpdateArticle, onDeleteArticle,
  onAddIssue, onUpdateIssue, onDeleteIssue,
  onAddVideo, onUpdateVideo, onDeleteVideo,
  onAddEvent, onUpdateEvent, onDeleteEvent,
  onUpdateUser, onAddUser,
  onAddAd, onUpdateAd, onDeleteAd,
  onUploadMedia, onDeleteMedia,
  onUpdateSiteConfig, onUpdateHomepageConfig,
  onAddTeamMember, onUpdateTeamMember, onDeleteTeamMember,
  isDbConnected
}) => {
  const [activeView, setActiveView] = useState<ViewMode>('dashboard');
  const [editingItem, setEditingItem] = useState<any>(null);
  const [submissions, setSubmissions] = useState<StorySubmission[]>([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // Mobile sidebar state

  // Load submissions when viewing that tab
  useEffect(() => {
      if (activeView === 'submissions') {
          api.getSubmissions().then(setSubmissions);
      }
  }, [activeView]);

  // Close sidebar on view change (mobile)
  useEffect(() => {
      setIsSidebarOpen(false);
  }, [activeView]);

  // --- Renderers ---

  const renderDashboard = () => {
    const publishedArticles = articles.filter(a => a.status === 'published').length;
    const totalViewsEstimate = articles.length * 1245; 
    const activeSubscribers = users.filter(u => u.subscriptionActive).length;
    const pendingSubmissions = submissions.filter(s => s.status === 'pending').length;

    const viewsData = [
        { name: 'Mon', views: 4000 }, { name: 'Tue', views: 3000 }, { name: 'Wed', views: 2000 },
        { name: 'Thu', views: 2780 }, { name: 'Fri', views: 1890 }, { name: 'Sat', views: 2390 }, { name: 'Sun', views: 3490 },
    ];
    const categoryData = [
        { name: 'Culture', value: 35 }, { name: 'Tech', value: 25 }, { name: 'Biz', value: 20 }, { name: 'Art', value: 20 },
    ];
    const COLORS = ['#1B3B2F', '#2E5B4E', '#D4AF37', '#E07A5F'];

    return (
      <div className="space-y-6 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col">
            <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><BookOpen size={20}/></div>
                <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full">+4 this week</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-800">{publishedArticles}</h3>
            <p className="text-xs text-gray-500 uppercase font-bold mt-1">Total Stories</p>
          </div>
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col">
            <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-purple-50 text-purple-600 rounded-lg"><Eye size={20}/></div>
                <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full">+12%</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-800">{(totalViewsEstimate/1000).toFixed(1)}k</h3>
            <p className="text-xs text-gray-500 uppercase font-bold mt-1">Total Views</p>
          </div>
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col">
            <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-gold/10 text-gold rounded-lg"><DollarSign size={20}/></div>
            </div>
            <h3 className="text-2xl font-bold text-gray-800">{activeSubscribers}</h3>
            <p className="text-xs text-gray-500 uppercase font-bold mt-1">Subscribers</p>
          </div>
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col">
            <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-orange-50 text-orange-600 rounded-lg"><Inbox size={20}/></div>
                {pendingSubmissions > 0 && <span className="text-xs font-bold text-white bg-red-500 px-2 py-1 rounded-full">{pendingSubmissions} New</span>}
            </div>
            <h3 className="text-2xl font-bold text-gray-800">{submissions.length}</h3>
            <p className="text-xs text-gray-500 uppercase font-bold mt-1">Submissions</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 lg:col-span-2">
                <h3 className="font-bold text-gray-800 mb-6">Traffic Analysis</h3>
                <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={viewsData}>
                            <defs>
                                <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#1B3B2F" stopOpacity={0.1}/>
                                    <stop offset="95%" stopColor="#1B3B2F" stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} />
                            <YAxis axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} />
                            <Tooltip />
                            <Area type="monotone" dataKey="views" stroke="#1B3B2F" fillOpacity={1} fill="url(#colorViews)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-800 mb-6">Categories</h3>
                <div className="h-48">
                     <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie data={categoryData} innerRadius={50} outerRadius={70} paddingAngle={5} dataKey="value">
                                {categoryData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                     </ResponsiveContainer>
                </div>
            </div>
        </div>
      </div>
    );
  };

  const renderGenericList = (
      title: string, 
      data: any[], 
      renderRow: (item: any) => React.ReactNode, 
      onNew: () => void,
      headers: string[]
  ) => (
      <div className="pb-20">
          <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-serif font-bold text-gray-800">{title} ({data.length})</h2>
              <button onClick={onNew} className="bg-forest text-white p-3 rounded-full hover:bg-accent shadow-lg flex items-center justify-center transition-transform hover:scale-105" title="Add New">
                  <Plus size={24} />
              </button>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="grid grid-cols-12 bg-gray-50 p-4 border-b border-gray-100 font-bold text-xs uppercase text-gray-500 tracking-wider">
                  {headers.map((h, i) => (
                      <div key={i} className={`${i === 0 ? 'col-span-6 md:col-span-4' : i === headers.length - 1 ? 'col-span-3 md:col-span-2 text-right' : 'hidden md:block col-span-2'}`}>
                          {h}
                      </div>
                  ))}
              </div>
              <div className="divide-y divide-gray-50">
                  {data.length > 0 ? data.map(renderRow) : <div className="p-8 text-center text-gray-400 italic">No items found. Click + to add one.</div>}
              </div>
          </div>
      </div>
  );

  const renderArticles = () => renderGenericList(
      "Articles", 
      articles,
      (a: Article) => (
          <div key={a.id} className="grid grid-cols-12 p-4 hover:bg-gray-50 items-center transition-colors">
              <div className="col-span-6 md:col-span-4 pr-4">
                  <p className="font-bold text-gray-900 truncate">{a.title}</p>
                  <p className="text-xs text-gray-400 truncate md:hidden">{a.status} • {a.category}</p>
              </div>
              <div className="hidden md:block col-span-2 text-sm text-gray-600">{a.author}</div>
              <div className="hidden md:block col-span-2 text-sm text-gray-600"><span className="bg-gray-100 px-2 py-1 rounded text-xs">{a.category}</span></div>
              <div className="hidden md:block col-span-2">
                  <span className={`text-xs font-bold px-2 py-1 rounded-full uppercase ${a.status === 'published' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                      {a.status}
                  </span>
              </div>
              <div className="col-span-6 md:col-span-2 flex justify-end gap-2">
                  <button onClick={() => setEditingItem(a)} className="p-2 text-gray-400 hover:text-forest hover:bg-forest/5 rounded"><Edit size={16}/></button>
                  <button onClick={() => onDeleteArticle(a.id)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded"><Trash size={16}/></button>
              </div>
          </div>
      ),
      () => setEditingItem({ id: crypto.randomUUID(), title: '', excerpt: '', content: '', author: currentUser.name, category: 'Culture', status: 'draft', tags: [], imageUrl: '', date: new Date().toLocaleDateString() }),
      ['Title', 'Author', 'Category', 'Status', 'Actions']
  );

  const renderIssues = () => renderGenericList(
      "Magazine Issues", 
      issues,
      (i: Issue) => (
          <div key={i.id} className="grid grid-cols-12 p-4 hover:bg-gray-50 items-center transition-colors">
              <div className="col-span-6 md:col-span-4 flex items-center gap-3">
                  <img src={i.coverUrl} className="w-8 h-10 object-cover rounded shadow-sm bg-gray-200" />
                  <div>
                      <p className="font-bold text-gray-900 truncate">{i.title}</p>
                      <p className="text-xs text-gray-400 md:hidden">{i.month} {i.year}</p>
                  </div>
              </div>
              <div className="hidden md:block col-span-2 text-sm text-gray-600">{i.issueNumber}</div>
              <div className="hidden md:block col-span-2 text-sm text-gray-600">{i.month} {i.year}</div>
              <div className="hidden md:block col-span-2">
                   <span className={`text-xs font-bold px-2 py-1 rounded-full uppercase ${i.status === 'published' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                      {i.status}
                  </span>
              </div>
              <div className="col-span-6 md:col-span-2 flex justify-end gap-2">
                  <button onClick={() => setEditingItem(i)} className="p-2 text-gray-400 hover:text-forest hover:bg-forest/5 rounded"><Edit size={16}/></button>
                  <button onClick={() => onDeleteIssue(i.id)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded"><Trash size={16}/></button>
              </div>
          </div>
      ),
      () => setEditingItem({ id: crypto.randomUUID(), title: '', issueNumber: '', month: '', year: new Date().getFullYear(), coverUrl: '', description: '', status: 'draft', articleIds: [] }),
      ['Title', 'Vol #', 'Date', 'Status', 'Actions']
  );

  const renderVideos = () => renderGenericList(
      "Videos", 
      videos,
      (v: VideoType) => (
          <div key={v.id} className="grid grid-cols-12 p-4 hover:bg-gray-50 items-center transition-colors">
              <div className="col-span-6 md:col-span-4 flex items-center gap-3">
                   <div className="w-10 h-6 bg-gray-200 rounded overflow-hidden flex-shrink-0">
                       {v.thumbnailUrl && <img src={v.thumbnailUrl} className="w-full h-full object-cover"/>}
                   </div>
                   <p className="font-bold text-gray-900 truncate">{v.title}</p>
              </div>
              <div className="hidden md:block col-span-2 text-sm text-gray-600">{v.duration}</div>
              <div className="hidden md:block col-span-2 text-sm text-gray-600">{v.category}</div>
              <div className="hidden md:block col-span-2">
                   <span className="text-xs font-bold px-2 py-1 rounded-full uppercase bg-gray-100 text-gray-600">{v.status || 'draft'}</span>
              </div>
              <div className="col-span-6 md:col-span-2 flex justify-end gap-2">
                  <button onClick={() => setEditingItem(v)} className="p-2 text-gray-400 hover:text-forest hover:bg-forest/5 rounded"><Edit size={16}/></button>
                  <button onClick={() => onDeleteVideo(v.id)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded"><Trash size={16}/></button>
              </div>
          </div>
      ),
      () => setEditingItem({ id: crypto.randomUUID(), title: '', description: '', thumbnailUrl: '', duration: '', category: 'Interview', status: 'draft' }),
      ['Title', 'Duration', 'Category', 'Status', 'Actions']
  );

  const renderEvents = () => renderGenericList(
      "Events", 
      events,
      (e: Event) => (
          <div key={e.id} className="grid grid-cols-12 p-4 hover:bg-gray-50 items-center transition-colors">
              <div className="col-span-6 md:col-span-4 font-bold text-gray-900 truncate">{e.title}</div>
              <div className="hidden md:block col-span-2 text-sm text-gray-600">{e.date}</div>
              <div className="hidden md:block col-span-4 text-sm text-gray-600 truncate">{e.location}</div>
              <div className="col-span-6 md:col-span-2 flex justify-end gap-2">
                  <button onClick={() => setEditingItem(e)} className="p-2 text-gray-400 hover:text-forest hover:bg-forest/5 rounded"><Edit size={16}/></button>
                  <button onClick={() => onDeleteEvent(e.id)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded"><Trash size={16}/></button>
              </div>
          </div>
      ),
      () => setEditingItem({ id: crypto.randomUUID(), title: '', date: '', location: '', description: '', imageUrl: '' }),
      ['Event Name', 'Date', 'Location', '', 'Actions']
  );

  const renderSubmissions = () => renderGenericList(
      "Story Submissions", 
      submissions,
      (s: StorySubmission) => (
          <div key={s.id} className="grid grid-cols-12 p-4 hover:bg-gray-50 items-center transition-colors">
              <div className="col-span-6 md:col-span-4 pr-4">
                  <p className="font-bold text-gray-900 truncate">{s.title}</p>
                  <p className="text-xs text-gray-400 truncate">by {s.name}</p>
              </div>
              <div className="hidden md:block col-span-3 text-sm text-gray-600 truncate">{s.email}</div>
              <div className="hidden md:block col-span-2 text-sm text-gray-600">{s.category}</div>
              <div className="hidden md:block col-span-2">
                   <span className={`text-xs font-bold px-2 py-1 rounded-full uppercase ${s.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'}`}>
                      {s.status}
                  </span>
              </div>
              <div className="col-span-6 md:col-span-1 flex justify-end gap-2">
                  <button onClick={() => setEditingItem(s)} className="p-2 text-gray-400 hover:text-forest hover:bg-forest/5 rounded"><Eye size={16}/></button>
              </div>
          </div>
      ),
      () => setEditingItem({ id: crypto.randomUUID(), name: '', email: '', title: '', category: 'Culture', content: '', status: 'pending', submittedAt: new Date().toISOString() }),
      ['Title', 'Email', 'Category', 'Status', 'View']
  );

  const renderMedia = () => (
      <div className="pb-20">
          <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-serif font-bold text-gray-800">Media Library</h2>
              <div className="relative overflow-hidden group">
                  <button className="bg-forest text-white px-4 py-2 rounded-lg font-bold hover:bg-accent flex items-center gap-2">
                      <Plus size={18}/> Upload
                  </button>
                  <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" onChange={async (e) => {
                      if (e.target.files?.[0]) {
                          try {
                              const url = await api.uploadFile(e.target.files[0]);
                              if (url) onUploadMedia({ id: crypto.randomUUID(), name: e.target.files[0].name, url, type: 'image', size: '0kb', uploadDate: new Date().toISOString() });
                          } catch (err: any) { alert(err.message); }
                      }
                  }}/>
              </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {media.map(m => (
                  <div key={m.id} className="group relative aspect-square bg-gray-100 rounded-lg overflow-hidden border border-gray-200">
                      <img src={m.url} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2 p-2">
                          <button onClick={() => { navigator.clipboard.writeText(m.url); alert("URL Copied!"); }} className="text-white text-xs bg-white/20 px-2 py-1 rounded hover:bg-white/40 flex items-center gap-1"><Copy size={12}/> Copy URL</button>
                          <button onClick={() => onDeleteMedia(m.id)} className="text-white bg-red-500/80 p-1 rounded-full hover:bg-red-600"><Trash size={14}/></button>
                      </div>
                  </div>
              ))}
          </div>
      </div>
  );

  const renderSiteSettings = () => {
    const updateConfig = (key: keyof SiteConfig, value: any) => {
        onUpdateSiteConfig({ ...siteConfig, [key]: value });
    };

    return (
        <div className="max-w-4xl pb-20 space-y-8">
            <h2 className="text-2xl font-serif font-bold text-gray-800">Site Configuration</h2>
            
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2"><Globe size={18}/> General Identity</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div><label className="block text-xs font-bold uppercase text-gray-500 mb-1">Site Name</label><input className="w-full p-2 border rounded" value={siteConfig.siteName} onChange={e => updateConfig('siteName', e.target.value)} /></div>
                    <div><label className="block text-xs font-bold uppercase text-gray-500 mb-1">Tagline</label><input className="w-full p-2 border rounded" value={siteConfig.footerTagline} onChange={e => updateConfig('footerTagline', e.target.value)} /></div>
                    <div className="md:col-span-2"><label className="block text-xs font-bold uppercase text-gray-500 mb-1">Site Description</label><textarea className="w-full p-2 border rounded h-20" value={siteConfig.siteDescription} onChange={e => updateConfig('siteDescription', e.target.value)} /></div>
                    <div className="md:col-span-2"><FileUpload label="Logo URL" value={siteConfig.logoUrl} onUpload={url => updateConfig('logoUrl', url)} /></div>
                </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2"><Layout size={18}/> Homepage Hero</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div className="md:col-span-2"><FileUpload label="Hero Background Image" value={siteConfig.heroImageUrl} onUpload={url => updateConfig('heroImageUrl', url)} /></div>
                    <div className="md:col-span-2"><label className="block text-xs font-bold uppercase text-gray-500 mb-1">Hero Headline</label><input className="w-full p-2 border rounded font-serif text-lg" value={siteConfig.heroHeadline} onChange={e => updateConfig('heroHeadline', e.target.value)} /></div>
                    <div className="md:col-span-2"><label className="block text-xs font-bold uppercase text-gray-500 mb-1">Hero Subheadline</label><textarea className="w-full p-2 border rounded h-20" value={siteConfig.heroSubheadline} onChange={e => updateConfig('heroSubheadline', e.target.value)} /></div>
                </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2"><Phone size={18}/> Contact & Social</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div><label className="block text-xs font-bold uppercase text-gray-500 mb-1">Email</label><input className="w-full p-2 border rounded" value={siteConfig.contactEmail} onChange={e => updateConfig('contactEmail', e.target.value)} /></div>
                    <div><label className="block text-xs font-bold uppercase text-gray-500 mb-1">Phone</label><input className="w-full p-2 border rounded" value={siteConfig.contactPhone} onChange={e => updateConfig('contactPhone', e.target.value)} /></div>
                    <div className="md:col-span-2"><label className="block text-xs font-bold uppercase text-gray-500 mb-1">Address</label><input className="w-full p-2 border rounded" value={siteConfig.contactAddress} onChange={e => updateConfig('contactAddress', e.target.value)} /></div>
                </div>
            </div>

            <div className="flex justify-end pt-4">
                <button onClick={() => alert("Settings saved automatically.")} className="bg-forest text-white px-8 py-3 rounded-lg font-bold hover:bg-accent flex items-center gap-2"><Save size={18} /> Save All Changes</button>
            </div>
        </div>
    );
  };

  const renderHomepageConfig = () => (
        <div className="max-w-4xl pb-20 space-y-8">
            <h2 className="text-2xl font-serif font-bold text-gray-800">Homepage Layout</h2>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-center justify-between p-3 border rounded bg-gray-50">
                    <span className="font-bold text-sm">Show Video Section</span>
                    <input type="checkbox" checked={homepageConfig.showVideoSection} onChange={e => onUpdateHomepageConfig({...homepageConfig, showVideoSection: e.target.checked})} className="w-5 h-5 accent-forest"/>
                </div>
                <div className="flex items-center justify-between p-3 border rounded bg-gray-50">
                    <span className="font-bold text-sm">Show Advertisements</span>
                    <input type="checkbox" checked={homepageConfig.showAds} onChange={e => onUpdateHomepageConfig({...homepageConfig, showAds: e.target.checked})} className="w-5 h-5 accent-forest"/>
                </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold mb-4">Hero Article</h3>
                <select className="w-full p-3 border rounded bg-gray-50" value={homepageConfig.heroArticleId} onChange={e => onUpdateHomepageConfig({...homepageConfig, heroArticleId: e.target.value})}>
                    <option value="">-- Select an Article --</option>
                    {articles.map(a => <option key={a.id} value={a.id}>{a.title} ({a.status})</option>)}
                </select>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold mb-4">Featured Articles</h3>
                <div className="space-y-3">
                    {homepageConfig.featuredArticleIds.map((id, index) => (
                        <div key={index} className="flex gap-2 items-center">
                            <span className="text-xs font-bold text-gray-400 w-6">#{index+1}</span>
                            <select className="flex-1 p-2 border rounded" value={id} onChange={e => { const newIds = [...homepageConfig.featuredArticleIds]; newIds[index] = e.target.value; onUpdateHomepageConfig({...homepageConfig, featuredArticleIds: newIds}); }}>
                                <option value="">-- Select Article --</option>
                                {articles.map(a => <option key={a.id} value={a.id}>{a.title}</option>)}
                            </select>
                            <button onClick={() => { const newIds = homepageConfig.featuredArticleIds.filter((_, i) => i !== index); onUpdateHomepageConfig({...homepageConfig, featuredArticleIds: newIds}); }} className="p-2 text-red-500 hover:bg-red-50 rounded"><Trash size={16}/></button>
                        </div>
                    ))}
                    <button onClick={() => onUpdateHomepageConfig({...homepageConfig, featuredArticleIds: [...homepageConfig.featuredArticleIds, '']})} className="text-sm text-forest font-bold flex items-center gap-2 mt-2"><Plus size={16}/> Add Featured Slot</button>
                </div>
            </div>
        </div>
    );

  const renderTeamManagement = () => (
      <div className="max-w-4xl pb-20">
          <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-serif font-bold text-gray-800">Team Management ({teamMembers.length})</h2>
              <button onClick={() => setEditingItem({ name: '', role: '', bio: '', imageUrl: '' })} className="bg-forest text-white p-3 rounded-full hover:bg-accent shadow-lg flex items-center justify-center transition-transform hover:scale-105"><Plus size={24} /></button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {teamMembers.map(member => (
                  <div key={member.id} className="bg-white p-4 rounded-xl border border-gray-100 flex gap-4 items-start shadow-sm">
                      <img src={member.imageUrl || 'https://via.placeholder.com/150'} className="w-16 h-16 rounded-full object-cover bg-gray-100" />
                      <div className="flex-1">
                          <h3 className="font-bold">{member.name}</h3>
                          <p className="text-xs text-accent uppercase font-bold tracking-wider mb-1">{member.role}</p>
                      </div>
                      <div className="flex flex-col gap-1">
                          <button onClick={() => setEditingItem(member)} className="p-2 text-gray-400 hover:text-forest"><Edit size={16}/></button>
                          <button onClick={() => onDeleteTeamMember && onDeleteTeamMember(member.id)} className="p-2 text-gray-400 hover:text-red-500"><Trash size={16}/></button>
                      </div>
                  </div>
              ))}
          </div>
      </div>
  );

  // --- Modal Forms ---
  
  const renderEditModal = () => {
    if (!editingItem) return null;
    
    // Determine type based on properties or active view (simplified check)
    const view = activeView as string;
    const isArticle = view === 'articles';
    const isIssue = view === 'issues';
    const isVideo = view === 'videos';
    const isEvent = view === 'events';
    const isTeam = view === 'team';
    const isSubmission = view === 'submissions';

    const save = () => {
        if (isArticle) onUpdateArticle(editingItem);
        else if (isIssue) onUpdateIssue(editingItem);
        else if (isVideo) onUpdateVideo(editingItem);
        else if (isEvent) onUpdateEvent(editingItem);
        else if (isTeam && onAddTeamMember && onUpdateTeamMember) {
             if (editingItem.id && teamMembers.find(t => t.id === editingItem.id)) onUpdateTeamMember(editingItem);
             else onAddTeamMember({...editingItem, id: crypto.randomUUID()});
        }
        else if (isSubmission) {
             api.saveSubmission(editingItem).then(() => {
                 setSubmissions(prev => prev.map(s => s.id === editingItem.id ? editingItem : s));
             });
        }
        else if (activeView === 'articles' && !articles.find(a => a.id === editingItem.id)) onAddArticle(editingItem); // Add new logic
        else if (activeView === 'issues' && !issues.find(i => i.id === editingItem.id)) onAddIssue(editingItem);
        else if (activeView === 'videos' && !videos.find(v => v.id === editingItem.id)) onAddVideo(editingItem);
        else if (activeView === 'events' && !events.find(e => e.id === editingItem.id)) onAddEvent(editingItem);

        setEditingItem(null);
    };

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
            <div className="bg-white p-6 rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
                <div className="flex justify-between items-center mb-6 pb-4 border-b">
                     <h3 className="font-bold text-xl font-serif">
                        {editingItem.id && (articles.find(a=>a.id===editingItem.id) || issues.find(i=>i.id===editingItem.id) || teamMembers.find(t=>t.id===editingItem.id) || submissions.find(s=>s.id===editingItem.id)) ? 'Edit Item' : 'Create New Item'}
                     </h3>
                     <button onClick={() => setEditingItem(null)} className="p-1 hover:bg-gray-100 rounded-full"><X size={24} className="text-gray-500"/></button>
                </div>
                
                <div className="space-y-4">
                    {/* Common Name/Title */}
                    {(isArticle || isVideo || isEvent || isTeam || isIssue || isSubmission) && (
                        <div>
                            <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Title / Name</label>
                            <input className="w-full border p-3 rounded-lg bg-gray-50 focus:bg-white focus:border-forest outline-none" 
                                value={editingItem.title || editingItem.name || ''} 
                                onChange={e => setEditingItem({...editingItem, [isTeam || isSubmission ? 'name' : 'title']: e.target.value})}
                                readOnly={isSubmission}
                            />
                        </div>
                    )}

                    {/* Type Specific Fields */}
                    {isArticle && (
                        <>
                            <div className="grid grid-cols-2 gap-4">
                                <div><label className="block text-xs font-bold uppercase text-gray-500 mb-1">Category</label>
                                <select className="w-full border p-3 rounded-lg" value={editingItem.category} onChange={e => setEditingItem({...editingItem, category: e.target.value})}>
                                    <option>Culture</option><option>Technology</option><option>Business</option><option>Art</option><option>Politics</option>
                                </select></div>
                                <div><label className="block text-xs font-bold uppercase text-gray-500 mb-1">Status</label>
                                <select className="w-full border p-3 rounded-lg" value={editingItem.status} onChange={e => setEditingItem({...editingItem, status: e.target.value})}>
                                    <option value="draft">Draft</option><option value="published">Published</option>
                                </select></div>
                            </div>
                            <FileUpload label="Cover Image" value={editingItem.imageUrl} onUpload={url => setEditingItem({...editingItem, imageUrl: url})} />
                            <div><label className="block text-xs font-bold uppercase text-gray-500 mb-1">Excerpt</label>
                            <textarea className="w-full border p-3 rounded-lg h-24" value={editingItem.excerpt} onChange={e => setEditingItem({...editingItem, excerpt: e.target.value})}/></div>
                            <div><label className="block text-xs font-bold uppercase text-gray-500 mb-1">Content (HTML)</label>
                            <textarea className="w-full border p-3 rounded-lg h-64 font-mono text-xs" value={editingItem.content} onChange={e => setEditingItem({...editingItem, content: e.target.value})}/></div>
                        </>
                    )}

                    {isIssue && (
                         <>
                            <div className="grid grid-cols-3 gap-4">
                                <div><label className="block text-xs font-bold uppercase text-gray-500 mb-1">Vol #</label><input className="w-full border p-3 rounded-lg" value={editingItem.issueNumber} onChange={e => setEditingItem({...editingItem, issueNumber: e.target.value})}/></div>
                                <div><label className="block text-xs font-bold uppercase text-gray-500 mb-1">Month</label><input className="w-full border p-3 rounded-lg" value={editingItem.month} onChange={e => setEditingItem({...editingItem, month: e.target.value})}/></div>
                                <div><label className="block text-xs font-bold uppercase text-gray-500 mb-1">Year</label><input className="w-full border p-3 rounded-lg" value={editingItem.year} onChange={e => setEditingItem({...editingItem, year: parseInt(e.target.value)})}/></div>
                            </div>
                            <FileUpload label="Cover Image" value={editingItem.coverUrl} onUpload={url => setEditingItem({...editingItem, coverUrl: url})} />
                            <FileUpload label="PDF Document" value={editingItem.pdfUrl} onUpload={url => setEditingItem({...editingItem, pdfUrl: url})} type="file" accept="application/pdf" />
                         </>
                    )}

                    {isVideo && (
                        <>
                             <FileUpload label="Thumbnail" value={editingItem.thumbnailUrl} onUpload={url => setEditingItem({...editingItem, thumbnailUrl: url})} />
                             <div><label className="block text-xs font-bold uppercase text-gray-500 mb-1">Video URL (YouTube/Vimeo)</label><input className="w-full border p-3 rounded-lg" value={editingItem.videoUrl || ''} onChange={e => setEditingItem({...editingItem, videoUrl: e.target.value})}/></div>
                             <div className="grid grid-cols-2 gap-4">
                                <div><label className="block text-xs font-bold uppercase text-gray-500 mb-1">Duration</label><input className="w-full border p-3 rounded-lg" value={editingItem.duration} onChange={e => setEditingItem({...editingItem, duration: e.target.value})}/></div>
                                <div><label className="block text-xs font-bold uppercase text-gray-500 mb-1">Category</label><input className="w-full border p-3 rounded-lg" value={editingItem.category} onChange={e => setEditingItem({...editingItem, category: e.target.value})}/></div>
                            </div>
                        </>
                    )}

                    {isEvent && (
                        <>
                            <FileUpload label="Event Image" value={editingItem.imageUrl} onUpload={url => setEditingItem({...editingItem, imageUrl: url})} />
                            <div className="grid grid-cols-2 gap-4">
                                <div><label className="block text-xs font-bold uppercase text-gray-500 mb-1">Date</label><input className="w-full border p-3 rounded-lg" value={editingItem.date} onChange={e => setEditingItem({...editingItem, date: e.target.value})}/></div>
                                <div><label className="block text-xs font-bold uppercase text-gray-500 mb-1">Location</label><input className="w-full border p-3 rounded-lg" value={editingItem.location} onChange={e => setEditingItem({...editingItem, location: e.target.value})}/></div>
                            </div>
                            <div><label className="block text-xs font-bold uppercase text-gray-500 mb-1">Description</label><textarea className="w-full border p-3 rounded-lg h-24" value={editingItem.description} onChange={e => setEditingItem({...editingItem, description: e.target.value})}/></div>
                            <div><label className="block text-xs font-bold uppercase text-gray-500 mb-1">RSVP Link</label><input className="w-full border p-3 rounded-lg" value={editingItem.rsvpLink || ''} onChange={e => setEditingItem({...editingItem, rsvpLink: e.target.value})}/></div>
                        </>
                    )}

                    {isTeam && (
                        <>
                            <FileUpload label="Photo" value={editingItem.imageUrl} onUpload={url => setEditingItem({...editingItem, imageUrl: url})} />
                            <div><label className="block text-xs font-bold uppercase text-gray-500 mb-1">Role</label><input className="w-full border p-3 rounded-lg" value={editingItem.role} onChange={e => setEditingItem({...editingItem, role: e.target.value})}/></div>
                            <div><label className="block text-xs font-bold uppercase text-gray-500 mb-1">Bio</label><textarea className="w-full border p-3 rounded-lg h-24" value={editingItem.bio} onChange={e => setEditingItem({...editingItem, bio: e.target.value})}/></div>
                        </>
                    )}

                    {isSubmission && (
                        <>
                            <div className="bg-gray-50 p-3 rounded border mb-2">
                                <p className="text-xs font-bold uppercase text-gray-500">Contact</p>
                                <p className="text-sm">{editingItem.email}</p>
                            </div>
                            <div className="bg-gray-50 p-3 rounded border mb-4 h-32 overflow-y-auto">
                                <p className="text-xs font-bold uppercase text-gray-500">Pitch Content</p>
                                <p className="text-sm whitespace-pre-wrap">{editingItem.content}</p>
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Status</label>
                                <select className="w-full border p-3 rounded-lg" value={editingItem.status} onChange={e => setEditingItem({...editingItem, status: e.target.value})}>
                                    <option value="pending">Pending</option>
                                    <option value="reviewed">Reviewed</option>
                                    <option value="accepted">Accepted</option>
                                    <option value="rejected">Rejected</option>
                                </select>
                            </div>
                        </>
                    )}
                </div>

                <div className="flex justify-end gap-3 mt-8 pt-4 border-t">
                    <button onClick={() => setEditingItem(null)} className="px-6 py-2 border rounded-lg hover:bg-gray-50 font-bold text-gray-600">Cancel</button>
                    <button onClick={save} className="px-6 py-2 bg-forest text-white rounded-lg hover:bg-accent font-bold">Save Item</button>
                </div>
            </div>
        </div>
    );
  };

  return (
    <div className="flex h-screen bg-gray-50 font-sans overflow-hidden">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
          <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setIsSidebarOpen(false)}></div>
      )}

      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 w-64 bg-forest text-beige flex flex-col z-50 transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6 border-b border-white/10 flex justify-between items-center">
            <div>
                <h1 className="font-serif font-bold text-lg tracking-wider text-white">PTI Admin</h1>
            </div>
            <button onClick={() => setIsSidebarOpen(false)} className="md:hidden text-white"><X size={24}/></button>
        </div>
        
        <div className="flex-1 overflow-y-auto py-4 px-3 space-y-6">
            <div>
                <p className="px-4 text-xs font-bold uppercase text-accent mb-2 tracking-widest">Content</p>
                <SidebarItem icon={Layout} label="Dashboard" active={activeView === 'dashboard'} onClick={() => setActiveView('dashboard')} />
                <SidebarItem icon={BookOpen} label="Articles" active={activeView === 'articles'} onClick={() => setActiveView('articles')} count={articles.length} />
                <SidebarItem icon={BookOpen} label="Issues" active={activeView === 'issues'} onClick={() => setActiveView('issues')} count={issues.length} />
                <SidebarItem icon={Video} label="Videos" active={activeView === 'videos'} onClick={() => setActiveView('videos')} count={videos.length} />
                <SidebarItem icon={Calendar} label="Events" active={activeView === 'events'} onClick={() => setActiveView('events')} count={events.length} />
                <SidebarItem icon={ImageIcon} label="Media" active={activeView === 'media'} onClick={() => setActiveView('media')} count={media.length} />
            </div>

            <div>
                <p className="px-4 text-xs font-bold uppercase text-accent mb-2 tracking-widest">Management</p>
                <SidebarItem icon={Inbox} label="Submissions" active={activeView === 'submissions'} onClick={() => setActiveView('submissions')} count={submissions.filter(s=>s.status==='pending').length} />
                <SidebarItem icon={Briefcase} label="Team" active={activeView === 'team'} onClick={() => setActiveView('team')} count={teamMembers.length} />
                <SidebarItem icon={Users} label="Subscribers" active={activeView === 'users'} onClick={() => setActiveView('users')} count={users.length} />
            </div>

            <div>
                <p className="px-4 text-xs font-bold uppercase text-accent mb-2 tracking-widest">Settings</p>
                <SidebarItem icon={Layout} label="Homepage" active={activeView === 'homepage'} onClick={() => setActiveView('homepage')} />
                <SidebarItem icon={Settings} label="Configuration" active={activeView === 'settings'} onClick={() => setActiveView('settings')} />
                <SidebarItem icon={Database} label="Database" active={activeView === 'database'} onClick={() => setActiveView('database')} />
            </div>
        </div>

        <div className="p-4 border-t border-white/10 bg-forest-dark">
            <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-xs font-bold text-white">
                    {currentUser.name.charAt(0)}
                </div>
                <div className="flex-1 overflow-hidden">
                    <p className="text-sm font-bold truncate text-white">{currentUser.name}</p>
                    <p className="text-[10px] text-accent truncate uppercase">{currentUser.role.replace('_', ' ')}</p>
                </div>
            </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden w-full relative">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-4 md:px-8 flex-shrink-0 z-30">
             <div className="flex items-center gap-4">
                 <button onClick={() => setIsSidebarOpen(true)} className="md:hidden text-gray-500 hover:text-forest p-1 rounded-md">
                     <Menu size={24} />
                 </button>
                 <h2 className="font-bold text-gray-800 capitalize text-lg">{activeView.replace('_', ' ')}</h2>
             </div>
             <div className="flex items-center gap-4">
                 {!isDbConnected && <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded font-bold">Demo Mode</span>}
                 <button className="p-2 hover:bg-gray-100 rounded-full text-gray-500 relative">
                     <Bell size={20}/>
                     <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                 </button>
             </div>
        </header>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-auto p-4 md:p-8">
            {activeView === 'dashboard' && renderDashboard()}
            {activeView === 'articles' && renderArticles()}
            {activeView === 'issues' && renderIssues()}
            {activeView === 'videos' && renderVideos()}
            {activeView === 'events' && renderEvents()}
            {activeView === 'media' && renderMedia()}
            {activeView === 'settings' && renderSiteSettings()}
            {activeView === 'homepage' && renderHomepageConfig()}
            {activeView === 'team' && renderTeamManagement()}
            {activeView === 'submissions' && renderSubmissions()}
            
            {activeView === 'database' && (
                <div className="max-w-4xl pb-20">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">Database Setup</h2>
                    <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg mb-6 text-sm text-blue-800">
                        <p className="font-bold mb-2">Supabase SQL Init Script</p>
                        <p>Copy this script and run it in your Supabase SQL Editor to create the tables.</p>
                    </div>
                    <div className="relative">
                         <textarea readOnly className="w-full h-96 bg-gray-900 text-gray-300 font-mono text-xs p-4 rounded-lg resize-none" 
                            value={`create extension if not exists "uuid-ossp";

create table if not exists articles (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  slug text,
  excerpt text,
  content text,
  author text,
  author_id uuid references auth.users(id),
  category text,
  date text,
  image_url text,
  is_premium boolean default false,
  tags text[] default '{}',
  status text default 'draft',
  seo_title text,
  seo_description text,
  seo_keywords text,
  scheduled_for timestamp with time zone,
  published_at timestamp with time zone,
  pdf_url text,
  author_url text,
  created_at timestamp with time zone default now()
);

create table if not exists magazine_issues (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  issue_number text,
  month text,
  year integer,
  cover_url text,
  description text,
  pdf_url text,
  toc_json jsonb,
  article_ids uuid[] default '{}',
  status text default 'draft',
  scheduled_for timestamp with time zone,
  published_at timestamp with time zone,
  created_at timestamp with time zone default now()
);

create table if not exists videos (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  description text,
  thumbnail_url text,
  duration text,
  category text,
  video_url text,
  tags text[] default '{}',
  status text default 'draft',
  scheduled_for timestamp with time zone,
  published_at timestamp with time zone,
  created_at timestamp with time zone default now()
);

create table if not exists events (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  date text,
  location text,
  description text,
  image_url text,
  rsvp_link text,
  created_at timestamp with time zone default now()
);

create table if not exists users (
  id uuid primary key references auth.users(id),
  name text,
  email text,
  role text default 'writer',
  avatar_url text,
  status text default 'active',
  last_login timestamp with time zone,
  subscription_plan text,
  subscription_active boolean default false,
  subscription_start_date timestamp with time zone,
  subscription_end_date timestamp with time zone,
  created_at timestamp with time zone default now()
);

create table if not exists ads (
  id uuid primary key default uuid_generate_v4(),
  name text,
  image_url text,
  target_url text,
  placement text,
  impressions integer default 0,
  clicks integer default 0,
  status text default 'active',
  created_at timestamp with time zone default now()
);

create table if not exists media_items (
  id uuid primary key default uuid_generate_v4(),
  name text,
  url text,
  type text,
  size text,
  upload_date timestamp with time zone default now(),
  created_at timestamp with time zone default now()
);

create table if not exists site_config (
  id integer primary key default 1,
  site_name text,
  site_description text,
  logo_url text,
  hero_headline text,
  hero_subheadline text,
  hero_cta_label text,
  hero_image_url text,
  show_announcement boolean default true,
  announcement_text text,
  announcement_link text,
  footer_tagline text,
  footer_about_text text,
  copyright_text text,
  contact_email text,
  contact_phone text,
  contact_address text,
  social_facebook text,
  social_twitter text,
  social_instagram text,
  social_linkedin text,
  about_image_url text,
  mission_text text,
  vision_text text,
  values_text text,
  media_kit_url text,
  seo_title_suffix text,
  seo_default_description text,
  seo_default_keywords text,
  seo_default_image text,
  seo_twitter_handle text,
  enable_json_ld boolean default true,
  created_at timestamp with time zone default now(),
  constraint single_row check (id = 1)
);

create table if not exists homepage_config (
  id integer primary key default 1,
  hero_article_id text,
  featured_article_ids text[],
  spotlight_article_ids text[],
  show_video_section boolean default true,
  show_ads boolean default true,
  categories_to_show text[] default '{}',
  featured_issue_ids text[],
  featured_video_ids text[],
  created_at timestamp with time zone default now(),
  constraint single_row_home check (id = 1)
);

create table if not exists story_submissions (
  id uuid primary key default uuid_generate_v4(),
  name text,
  email text,
  title text,
  category text,
  content text,
  status text default 'pending',
  submitted_at timestamp with time zone default now()
);

create table if not exists team_members (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  role text,
  image_url text,
  bio text,
  "order" integer default 0,
  created_at timestamp with time zone default now()
);

create or replace function public.handle_new_user() 
returns trigger as $$
begin
  insert into public.users (id, email, name, role)
  values (new.id, new.email, new.raw_user_meta_data->>'name', 'writer');
  return new;
end;
$$ language plpgsql security definer;

create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

create policy "Public Read Articles" on articles for select using (true);
create policy "Public Read Issues" on magazine_issues for select using (true);
create policy "Public Read Videos" on videos for select using (true);
create policy "Public Read Events" on events for select using (true);
create policy "Public Read Config" on site_config for select using (true);
create policy "Public Read HomeConfig" on homepage_config for select using (true);
create policy "Public Read Team" on team_members for select using (true);
create policy "Public Read Ads" on ads for select using (true);
`} 
                        />
                         <button onClick={() => { navigator.clipboard.writeText('...'); alert("Script copied!"); }} className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white p-2 rounded backdrop-blur-sm"><Copy size={16} /></button>
                    </div>
                </div>
            )}
        </div>
      </div>
      
      {/* Modals */}
      {renderEditModal()}
    </div>
  );
};
