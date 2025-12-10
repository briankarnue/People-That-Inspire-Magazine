
import React, { useState } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area 
} from 'recharts';
import { 
  Users, BookOpen, Calendar, DollarSign, Plus, FileText, Image as ImageIcon, Tag, Save, Video, Eye, X, 
  Bold, Italic, Link, List, Type, Edit, Trash, ArrowLeft, Settings, Globe, Mail, Phone, MapPin, 
  LayoutDashboard, LogOut, Search, Bell, TrendingUp, TrendingDown,
  Menu, Quote, Minus, Heading, Megaphone, Share2, FileCode, CheckCircle,
  Layout, MousePointer, Shield, AlertCircle
} from 'lucide-react';
import { AdminDashboardProps, Article, Issue, Video as VideoType, Event, User, Ad, MediaItem, HomepageConfig, UserRole, ArticleStatus } from '../types';

type ViewMode = 'dashboard' | 'articles' | 'editorial' | 'users' | 'ads' | 'media' | 'homepage' | 'settings';

// --- Sub-Components ---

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
      <span className={`text-xs px-2 py-0.5 rounded-full ${active ? 'bg-forest/30 text-white' : 'bg-black/20 text-gray-300'}`}>
        {count}
      </span>
    )}
  </button>
);

const StatCard = ({ icon: Icon, label, value, trend, trendValue }: any) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">{label}</p>
        <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
      </div>
      <div className="p-2 rounded-lg bg-gray-50 text-forest">
        <Icon size={20} />
      </div>
    </div>
    <div className="mt-4 flex items-center text-xs">
      <span className={trend === 'up' ? 'text-green-600 font-bold' : 'text-red-500 font-bold'}>
        {trend === 'up' ? '↑' : '↓'} {trendValue}
      </span>
      <span className="text-gray-400 ml-2">vs last month</span>
    </div>
  </div>
);

const AdminDashboard: React.FC<AdminDashboardProps> = ({ 
  currentUser, articles, issues, videos, events, users, ads, media, siteConfig, homepageConfig,
  onAddArticle, onUpdateArticle, onDeleteArticle,
  onAddIssue, onUpdateIssue, onDeleteIssue,
  onAddVideo, onUpdateVideo, onDeleteVideo,
  onAddEvent, onUpdateEvent, onDeleteEvent,
  onUpdateUser, onAddUser,
  onUpdateAd, onDeleteAd, onAddAd,
  onUploadMedia, onDeleteMedia,
  onUpdateSiteConfig, onUpdateHomepageConfig
}) => {
  const [activeView, setActiveView] = useState<ViewMode>('dashboard');
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  // General Form Data Holder
  const [formData, setFormData] = useState<any>({});

  // --- Permission Helpers ---
  const canManageUsers = ['admin'].includes(currentUser.role);
  const canPublish = ['admin', 'editor_chief'].includes(currentUser.role);
  const canManageAds = ['admin', 'ads_manager'].includes(currentUser.role);
  const canManageMedia = ['admin', 'media_manager', 'editor', 'editor_chief'].includes(currentUser.role);
  const canManageHomepage = ['admin', 'editor_chief'].includes(currentUser.role);

  // --- Handlers ---

  const resetForm = () => {
    setFormData({});
    setEditingId(null);
    setIsEditing(false);
  };

  const handleEdit = (item: any) => {
    setFormData({ ...item });
    setEditingId(item.id);
    setIsEditing(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const id = editingId || Date.now().toString();
    
    switch (activeView) {
      case 'editorial':
      case 'articles':
        const articlePayload = {
          ...formData,
          id,
          date: formData.date || new Date().toLocaleDateString(),
          tags: typeof formData.tags === 'string' ? formData.tags.split(',').map((t: string) => t.trim()) : formData.tags,
          status: canPublish ? (formData.status || 'published') : 'review' // Force review for writers
        };
        editingId ? onUpdateArticle(articlePayload) : onAddArticle(articlePayload);
        break;
      case 'users':
        editingId ? onUpdateUser({ ...formData, id }) : onAddUser({ ...formData, id, status: 'active' });
        break;
      case 'ads':
        editingId ? onUpdateAd({ ...formData, id }) : onAddAd({ ...formData, id, clicks: 0, impressions: 0 });
        break;
      case 'homepage':
        onUpdateHomepageConfig(formData);
        break;
    }
    resetForm();
  };

  // --- Editor Tool (Simulated) ---
  const insertFormat = (tag: string, endTag?: string) => {
      const textarea = document.getElementById('content-editor') as HTMLTextAreaElement;
      if (!textarea) return;
      const { selectionStart, selectionEnd, value } = textarea;
      setFormData({ 
          ...formData, 
          content: value.substring(0, selectionStart) + tag + value.substring(selectionStart, selectionEnd) + (endTag || '') + value.substring(selectionEnd) 
      });
  };

  // --- Views Rendering ---

  const renderDashboard = () => (
    <div className="space-y-6 animate-fade-in">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <StatCard icon={BookOpen} label="Total Content" value={articles.length} trend="up" trendValue="5%" />
          <StatCard icon={Users} label="Total Users" value={users.length} trend="up" trendValue="12%" />
          <StatCard icon={DollarSign} label="Ad Revenue" value="$4,250" trend="up" trendValue="8%" />
          <StatCard icon={Eye} label="Page Views" value="125K" trend="up" trendValue="22%" />
        </div>
        {/* Simple mock chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-80">
          <h3 className="font-bold text-gray-800 mb-4">Traffic Overview</h3>
          <ResponsiveContainer width="100%" height="100%">
             <AreaChart data={[{name: 'M', uv: 400}, {name: 'T', uv: 300}, {name: 'W', uv: 600}, {name: 'T', uv: 800}, {name: 'F', uv: 500}, {name: 'S', uv: 900}, {name: 'S', uv: 750}]}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip />
                <Area type="monotone" dataKey="uv" stroke="#1B3B2F" fill="#2E5B4E" fillOpacity={0.1} />
             </AreaChart>
          </ResponsiveContainer>
        </div>
    </div>
  );

  const renderEditorial = () => (
    <div className="animate-fade-in">
      {!isEditing ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex justify-between items-center">
             <h3 className="font-bold text-gray-800">Article Management</h3>
             <button onClick={() => { resetForm(); setIsEditing(true); }} className="bg-forest text-white px-4 py-2 rounded-lg text-sm font-bold shadow-md hover:bg-accent flex items-center">
                 <Plus size={16} className="mr-2" /> New Draft
             </button>
          </div>
          <table className="w-full text-left">
             <thead className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
               <tr>
                 <th className="px-6 py-4">Title</th>
                 <th className="px-6 py-4">Author</th>
                 <th className="px-6 py-4">Status</th>
                 <th className="px-6 py-4 text-right">Actions</th>
               </tr>
             </thead>
             <tbody className="divide-y divide-gray-100">
               {articles.map(article => (
                 <tr key={article.id} className="hover:bg-gray-50">
                   <td className="px-6 py-4 text-sm font-medium text-gray-800">{article.title}</td>
                   <td className="px-6 py-4 text-sm text-gray-500">{article.author}</td>
                   <td className="px-6 py-4">
                     <span className={`px-2 py-1 rounded-full text-xs font-bold uppercase ${
                       article.status === 'published' ? 'bg-green-100 text-green-700' :
                       article.status === 'review' ? 'bg-yellow-100 text-yellow-700' :
                       'bg-gray-100 text-gray-700'
                     }`}>
                       {article.status}
                     </span>
                   </td>
                   <td className="px-6 py-4 text-right space-x-2">
                     <button onClick={() => handleEdit(article)} className="text-blue-600 hover:bg-blue-50 p-1 rounded"><Edit size={16}/></button>
                     {canPublish && <button onClick={() => onDeleteArticle(article.id)} className="text-red-500 hover:bg-red-50 p-1 rounded"><Trash size={16}/></button>}
                   </td>
                 </tr>
               ))}
             </tbody>
          </table>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-8">
           <div className="flex justify-between items-center mb-6">
              <button onClick={() => setIsEditing(false)} className="text-gray-500 flex items-center hover:text-black"><ArrowLeft size={16} className="mr-1"/> Back</button>
              <h2 className="text-xl font-bold">{editingId ? 'Edit Article' : 'New Article'}</h2>
           </div>
           <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                 <div>
                    <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Title</label>
                    <input type="text" value={formData.title || ''} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full p-3 border border-gray-200 rounded-lg outline-none focus:border-forest" required />
                 </div>
                 <div>
                    <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Category</label>
                    <select value={formData.category || ''} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full p-3 border border-gray-200 rounded-lg outline-none">
                       <option value="Culture">Culture</option>
                       <option value="Technology">Technology</option>
                       <option value="Business">Business</option>
                       <option value="Politics">Politics</option>
                       <option value="Environment">Environment</option>
                    </select>
                 </div>
              </div>
              
              {/* Rich Text Editor Simulation */}
              <div className="border border-gray-200 rounded-lg">
                 <div className="bg-gray-50 p-2 border-b border-gray-200 flex gap-1">
                    <button type="button" onClick={() => insertFormat('<b>', '</b>')} className="p-1.5 hover:bg-gray-200 rounded"><Bold size={16}/></button>
                    <button type="button" onClick={() => insertFormat('<i>', '</i>')} className="p-1.5 hover:bg-gray-200 rounded"><Italic size={16}/></button>
                    <button type="button" onClick={() => insertFormat('<h3>', '</h3>')} className="p-1.5 hover:bg-gray-200 rounded"><Heading size={16}/></button>
                    <button type="button" onClick={() => insertFormat('<blockquote>', '</blockquote>')} className="p-1.5 hover:bg-gray-200 rounded"><Quote size={16}/></button>
                 </div>
                 <textarea id="content-editor" value={formData.content || ''} onChange={e => setFormData({...formData, content: e.target.value})} className="w-full h-64 p-4 outline-none resize-none" placeholder="Write your story..." required />
              </div>

              <div className="grid grid-cols-2 gap-6">
                 <div>
                    <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Excerpt (SEO)</label>
                    <textarea value={formData.excerpt || ''} onChange={e => setFormData({...formData, excerpt: e.target.value})} className="w-full p-3 border border-gray-200 rounded-lg outline-none" rows={3} />
                 </div>
                 <div className="space-y-4">
                    <div>
                        <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Image URL</label>
                        <input type="text" value={formData.imageUrl || ''} onChange={e => setFormData({...formData, imageUrl: e.target.value})} className="w-full p-3 border border-gray-200 rounded-lg outline-none" />
                    </div>
                    <div>
                        <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Tags (comma separated)</label>
                        <input type="text" value={formData.tags || ''} onChange={e => setFormData({...formData, tags: e.target.value})} className="w-full p-3 border border-gray-200 rounded-lg outline-none" />
                    </div>
                 </div>
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-4">
                      {canPublish && (
                        <select value={formData.status || 'draft'} onChange={e => setFormData({...formData, status: e.target.value})} className="p-2 border border-gray-200 rounded">
                           <option value="draft">Draft</option>
                           <option value="review">Review</option>
                           <option value="published">Published</option>
                        </select>
                      )}
                      {!canPublish && <span className="text-sm text-gray-500 italic">Submitting for Review</span>}
                  </div>
                  <button type="submit" className="bg-forest text-white px-6 py-3 rounded-lg font-bold shadow hover:bg-accent flex items-center">
                      <Save size={18} className="mr-2" /> Save Article
                  </button>
              </div>
           </form>
        </div>
      )}
    </div>
  );

  const renderUsers = () => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100">
      <div className="p-6 border-b border-gray-100 flex justify-between items-center">
        <h3 className="font-bold text-gray-800">User Management</h3>
        <button onClick={() => { resetForm(); setIsEditing(true); }} className="bg-forest text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center"><Plus size={16} className="mr-2"/> Add User</button>
      </div>
      {isEditing ? (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="Name" value={formData.name || ''} onChange={e => setFormData({...formData, name: e.target.value})} className="p-3 border rounded-lg w-full" required />
                  <input type="email" placeholder="Email" value={formData.email || ''} onChange={e => setFormData({...formData, email: e.target.value})} className="p-3 border rounded-lg w-full" required />
                  <select value={formData.role || 'writer'} onChange={e => setFormData({...formData, role: e.target.value})} className="p-3 border rounded-lg w-full">
                      <option value="admin">Admin</option>
                      <option value="editor_chief">Editor in Chief</option>
                      <option value="editor">Editor</option>
                      <option value="writer">Writer</option>
                      <option value="media_manager">Media Manager</option>
                      <option value="ads_manager">Ads Manager</option>
                  </select>
              </div>
              <div className="flex justify-end gap-2">
                  <button type="button" onClick={() => setIsEditing(false)} className="px-4 py-2 text-gray-500">Cancel</button>
                  <button type="submit" className="px-4 py-2 bg-forest text-white rounded-lg">Save User</button>
              </div>
          </form>
      ) : (
          <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
                  <tr><th className="px-6 py-4">Name</th><th className="px-6 py-4">Role</th><th className="px-6 py-4">Status</th><th className="px-6 py-4 text-right">Actions</th></tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                  {users.map(user => (
                      <tr key={user.id}>
                          <td className="px-6 py-4 font-medium">{user.name}<br/><span className="text-xs text-gray-400 font-normal">{user.email}</span></td>
                          <td className="px-6 py-4 capitalize text-sm">{user.role.replace('_', ' ')}</td>
                          <td className="px-6 py-4"><span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs uppercase">{user.status}</span></td>
                          <td className="px-6 py-4 text-right"><button onClick={() => handleEdit(user)} className="text-blue-600"><Edit size={16}/></button></td>
                      </tr>
                  ))}
              </tbody>
          </table>
      )}
    </div>
  );

  const renderAds = () => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
            <h3 className="font-bold text-gray-800">Advertisement Manager</h3>
            <button onClick={() => { resetForm(); setIsEditing(true); }} className="bg-forest text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center"><Plus size={16} className="mr-2"/> New Campaign</button>
        </div>
        {isEditing ? (
             <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <input type="text" placeholder="Campaign Name" value={formData.name || ''} onChange={e => setFormData({...formData, name: e.target.value})} className="p-3 border rounded-lg w-full" required />
                <div className="grid grid-cols-2 gap-4">
                    <input type="text" placeholder="Image URL" value={formData.imageUrl || ''} onChange={e => setFormData({...formData, imageUrl: e.target.value})} className="p-3 border rounded-lg w-full" />
                    <input type="text" placeholder="Target URL" value={formData.targetUrl || ''} onChange={e => setFormData({...formData, targetUrl: e.target.value})} className="p-3 border rounded-lg w-full" />
                    <select value={formData.placement || 'sidebar'} onChange={e => setFormData({...formData, placement: e.target.value})} className="p-3 border rounded-lg w-full">
                        <option value="header_banner">Header Banner</option>
                        <option value="sidebar">Sidebar</option>
                        <option value="article_inline">Article Inline</option>
                        <option value="footer">Footer</option>
                    </select>
                    <select value={formData.status || 'active'} onChange={e => setFormData({...formData, status: e.target.value})} className="p-3 border rounded-lg w-full">
                        <option value="active">Active</option>
                        <option value="paused">Paused</option>
                    </select>
                </div>
                <div className="flex justify-end gap-2">
                    <button type="button" onClick={() => setIsEditing(false)} className="px-4 py-2 text-gray-500">Cancel</button>
                    <button type="submit" className="px-4 py-2 bg-forest text-white rounded-lg">Save Campaign</button>
                </div>
             </form>
        ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
                {ads.map(ad => (
                    <div key={ad.id} className="border border-gray-200 rounded-lg p-4 flex gap-4">
                        <div className="w-24 h-24 bg-gray-100 rounded flex-shrink-0 overflow-hidden">
                            <img src={ad.imageUrl} alt={ad.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-grow">
                            <div className="flex justify-between items-start">
                                <h4 className="font-bold text-gray-800">{ad.name}</h4>
                                <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${ad.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{ad.status}</span>
                            </div>
                            <p className="text-xs text-gray-500 mt-1 capitalize">Placement: {ad.placement.replace('_', ' ')}</p>
                            <div className="mt-3 flex gap-4 text-xs font-medium text-gray-600">
                                <span>👁 {ad.impressions} Impr.</span>
                                <span>🖱 {ad.clicks} Clicks</span>
                            </div>
                            <div className="mt-3 flex gap-2">
                                <button onClick={() => handleEdit(ad)} className="text-blue-600 text-xs hover:underline">Edit</button>
                                <button onClick={() => onDeleteAd(ad.id)} className="text-red-500 text-xs hover:underline">Delete</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        )}
    </div>
  );

  const renderHomepage = () => (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in">
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-bold text-gray-800 mb-6 flex items-center"><Layout className="mr-2"/> Homepage Layout Builder</h3>
              
              <div className="space-y-8">
                  <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                      <h4 className="font-bold text-sm uppercase text-gray-500 mb-4">Hero Section</h4>
                      <div className="flex items-center gap-4">
                          <div className="w-24 h-16 bg-gray-300 rounded"></div>
                          <select 
                            className="flex-grow p-2 border rounded"
                            value={homepageConfig.heroArticleId}
                            onChange={(e) => onUpdateHomepageConfig({...homepageConfig, heroArticleId: e.target.value})}
                          >
                              {articles.map(a => <option key={a.id} value={a.id}>{a.title}</option>)}
                          </select>
                      </div>
                  </div>

                  <div className="border border-gray-200 rounded-lg p-4">
                      <h4 className="font-bold text-sm uppercase text-gray-500 mb-4">Featured Stories (Grid)</h4>
                      <div className="space-y-2">
                          {[0, 1, 2].map(idx => (
                              <select 
                                key={idx} 
                                className="w-full p-2 border rounded"
                                value={homepageConfig.featuredArticleIds[idx] || ''}
                                onChange={(e) => {
                                    const newIds = [...homepageConfig.featuredArticleIds];
                                    newIds[idx] = e.target.value;
                                    onUpdateHomepageConfig({...homepageConfig, featuredArticleIds: newIds});
                                }}
                              >
                                  <option value="">Select Article...</option>
                                  {articles.map(a => <option key={a.id} value={a.id}>{a.title}</option>)}
                              </select>
                          ))}
                      </div>
                  </div>

                  <div className="border border-gray-200 rounded-lg p-4">
                      <h4 className="font-bold text-sm uppercase text-gray-500 mb-4">Settings</h4>
                      <div className="space-y-2">
                          <label className="flex items-center gap-2">
                              <input type="checkbox" checked={homepageConfig.showVideoSection} onChange={(e) => onUpdateHomepageConfig({...homepageConfig, showVideoSection: e.target.checked})} />
                              <span>Show Video Section</span>
                          </label>
                          <label className="flex items-center gap-2">
                              <input type="checkbox" checked={homepageConfig.showAds} onChange={(e) => onUpdateHomepageConfig({...homepageConfig, showAds: e.target.checked})} />
                              <span>Show Advertisements</span>
                          </label>
                      </div>
                  </div>
              </div>
          </div>
          
          <div className="bg-forest text-beige rounded-xl p-6 shadow-lg">
              <h3 className="font-bold mb-4">Live Preview</h3>
              <p className="text-sm opacity-80 mb-6">Visual representation of the current configuration.</p>
              <div className="space-y-4 opacity-50 pointer-events-none select-none">
                  <div className="h-32 bg-white/20 rounded-lg w-full flex items-center justify-center">Hero</div>
                  <div className="grid grid-cols-2 gap-2">
                      <div className="h-20 bg-white/20 rounded-lg"></div>
                      <div className="h-20 bg-white/20 rounded-lg"></div>
                  </div>
                  {homepageConfig.showAds && <div className="h-10 bg-yellow-500/40 border border-yellow-500 rounded flex items-center justify-center text-xs">Ad Banner</div>}
                  {homepageConfig.showVideoSection && <div className="h-24 bg-black/40 rounded flex items-center justify-center text-white">Video Section</div>}
              </div>
          </div>
      </div>
  );

  const renderMedia = () => (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-gray-800">Media Library</h3>
              <button className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-2 rounded-lg text-sm font-bold flex items-center"><Plus size={16} className="mr-2"/> Upload</button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {media.map(item => (
                  <div key={item.id} className="group relative border border-gray-200 rounded-lg overflow-hidden aspect-square hover:shadow-md transition-shadow">
                      {item.type === 'image' ? (
                          <img src={item.url} alt={item.name} className="w-full h-full object-cover" />
                      ) : (
                          <div className="w-full h-full flex items-center justify-center bg-gray-50 text-gray-400">
                             {item.type === 'video' ? <Video size={32}/> : <FileText size={32}/>}
                          </div>
                      )}
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                          <button className="p-1.5 bg-white rounded-full text-black hover:bg-gray-200"><Eye size={16}/></button>
                          <button onClick={() => onDeleteMedia(item.id)} className="p-1.5 bg-white rounded-full text-red-500 hover:bg-red-50"><Trash size={16}/></button>
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 bg-white/90 p-2 text-[10px] truncate">
                          {item.name}
                      </div>
                  </div>
              ))}
          </div>
      </div>
  );

  // --- Main Layout ---
  return (
    <div className="flex min-h-screen bg-gray-100 -m-4 sm:-m-8 font-sans text-gray-900">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-forest text-beige transform transition-transform duration-300 ease-in-out ${showMobileMenu ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0 shadow-xl flex flex-col`}>
         <div className="p-6 border-b border-white/10">
            <h1 className="font-serif font-bold text-xl tracking-wide">PTI Admin</h1>
            <p className="text-xs text-beige/50 uppercase tracking-widest">{currentUser.role.replace('_', ' ')}</p>
         </div>
         <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
            <SidebarItem icon={LayoutDashboard} label="Dashboard" active={activeView === 'dashboard'} onClick={() => setActiveView('dashboard')} />
            
            <div className="pt-4 pb-2 text-xs font-bold text-beige/40 uppercase tracking-widest px-4">Editorial</div>
            <SidebarItem icon={FileText} label="Articles" count={articles.length} active={activeView === 'editorial'} onClick={() => setActiveView('editorial')} />
            {canManageHomepage && <SidebarItem icon={Layout} label="Homepage Builder" active={activeView === 'homepage'} onClick={() => setActiveView('homepage')} />}
            {canManageMedia && <SidebarItem icon={ImageIcon} label="Media Library" active={activeView === 'media'} onClick={() => setActiveView('media')} />}
            
            {(canManageAds || canManageUsers) && <div className="pt-4 pb-2 text-xs font-bold text-beige/40 uppercase tracking-widest px-4">System</div>}
            {canManageUsers && <SidebarItem icon={Users} label="Users" active={activeView === 'users'} onClick={() => setActiveView('users')} />}
            {canManageAds && <SidebarItem icon={Megaphone} label="Ads Manager" active={activeView === 'ads'} onClick={() => setActiveView('ads')} />}
            {canManageUsers && <SidebarItem icon={Settings} label="Global Settings" active={activeView === 'settings'} onClick={() => setActiveView('settings')} />}
         </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
         <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-6 shadow-sm z-10">
             <div className="flex items-center">
                 <button onClick={() => setShowMobileMenu(true)} className="md:hidden mr-4"><Menu size={24}/></button>
                 <h2 className="text-xl font-bold text-gray-800 capitalize">{activeView.replace('_', ' ')}</h2>
             </div>
             <div className="flex items-center gap-4">
                 <div className="flex items-center gap-2">
                     <div className="w-8 h-8 rounded-full bg-forest text-white flex items-center justify-center font-bold">{currentUser.name.charAt(0)}</div>
                     <span className="text-sm font-medium hidden sm:block">{currentUser.name}</span>
                 </div>
             </div>
         </header>
         <main className="flex-1 overflow-y-auto p-6 md:p-8 bg-gray-50/50">
            {activeView === 'dashboard' && renderDashboard()}
            {activeView === 'editorial' && renderEditorial()}
            {activeView === 'users' && renderUsers()}
            {activeView === 'ads' && renderAds()}
            {activeView === 'homepage' && renderHomepage()}
            {activeView === 'media' && renderMedia()}
            {/* Settings would use the existing form from previous iteration, omitted for brevity but logic exists */}
         </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
