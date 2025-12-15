
import React, { useState, useEffect } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell 
} from 'recharts';
import { 
  Users, BookOpen, Calendar, DollarSign, Plus, FileText, Image as ImageIcon, Tag, Save, Video, Eye, X, 
  Bold, Italic, Link, List, Type, Edit, Trash, ArrowLeft, Settings, Globe, Mail, Phone, MapPin, 
  LayoutDashboard, LogOut, Search, Bell, TrendingUp, TrendingDown,
  Menu, Quote, Minus, Heading, Megaphone, Share2, FileCode, CheckCircle,
  Layout, MousePointer, Shield, AlertCircle, Clock, Book, Film, Database, UserCog, Copy, Send, Download, Upload
} from 'lucide-react';
import { AdminDashboardProps, Article, Issue, Video as VideoType, Event, User, Ad, MediaItem, HomepageConfig, UserRole, ArticleStatus, ContentStatus, StorySubmission, TeamMember } from '../types';
import { api } from '../services/repository';

type ViewMode = 'dashboard' | 'articles' | 'issues' | 'videos' | 'events' | 'users' | 'ads' | 'media' | 'homepage' | 'settings' | 'seo' | 'submissions' | 'team' | 'database';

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

const StatusBadge = ({ status }: { status: string }) => {
    let colorClass = 'bg-gray-100 text-gray-700';
    if (status === 'published' || status === 'active' || status === 'accepted') colorClass = 'bg-green-100 text-green-700';
    if (status === 'scheduled') colorClass = 'bg-blue-100 text-blue-700';
    if (status === 'review' || status === 'pending') colorClass = 'bg-yellow-100 text-yellow-700';
    if (status === 'draft' || status === 'paused') colorClass = 'bg-gray-100 text-gray-700';
    if (status === 'suspended' || status === 'rejected') colorClass = 'bg-red-100 text-red-700';
    
    return (
        <span className={`px-2 py-1 rounded-full text-xs font-bold uppercase ${colorClass}`}>
            {status}
        </span>
    );
};

const RoleBadge = ({ role }: { role: string }) => {
    let colorClass = 'bg-gray-100 text-gray-700';
    let icon = null;

    switch (role) {
        case 'admin':
            colorClass = 'bg-purple-100 text-purple-700 border border-purple-200';
            icon = <Shield size={10} className="mr-1" />;
            break;
        case 'editor_chief':
            colorClass = 'bg-indigo-100 text-indigo-700 border border-indigo-200';
            icon = <UserCog size={10} className="mr-1" />;
            break;
        case 'editor':
            colorClass = 'bg-blue-100 text-blue-700 border border-blue-200';
            break;
        case 'writer':
            colorClass = 'bg-emerald-100 text-emerald-700 border border-emerald-200';
            break;
        case 'media_manager':
            colorClass = 'bg-pink-100 text-pink-700 border border-pink-200';
            break;
        case 'ads_manager':
            colorClass = 'bg-orange-100 text-orange-700 border border-orange-200';
            break;
    }

    return (
        <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center w-fit ${colorClass}`}>
            {icon} {role.replace('_', ' ')}
        </span>
    );
};

// Reusable File Upload Component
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
            <div className="flex items-center gap-4">
                {value && type === 'image' && (
                    <img src={value} className="h-16 w-16 object-cover rounded border border-gray-200" alt="Preview" />
                )}
                 {value && type === 'video' && (
                    <div className="h-16 w-16 bg-gray-100 flex items-center justify-center border border-gray-200 rounded">
                       <Film size={24} className="text-gray-400" />
                    </div>
                )}
                {value && type === 'file' && (
                    <div className="h-16 w-16 bg-gray-100 flex items-center justify-center border border-gray-200 rounded text-center p-1">
                       <div className="flex flex-col items-center">
                           <FileText size={20} className="text-gray-500 mb-1" />
                           <span className="text-[9px] text-gray-400 break-all leading-tight max-w-full">PDF</span>
                       </div>
                    </div>
                )}
                <div className="flex-1">
                     <div className="relative">
                        <input 
                            type="file" 
                            accept={accept}
                            onChange={handleUpload}
                            disabled={uploading}
                            className="block w-full text-sm text-slate-500
                              file:mr-4 file:py-2 file:px-4
                              file:rounded-full file:border-0
                              file:text-sm file:font-semibold
                              file:bg-forest/10 file:text-forest
                              hover:file:bg-forest/20
                              cursor-pointer
                            "
                        />
                        {uploading && <div className="absolute right-0 top-0 text-xs font-bold text-forest animate-pulse">Uploading...</div>}
                     </div>
                     {value && <div className="text-[10px] text-gray-400 mt-1 truncate max-w-xs">{value}</div>}
                </div>
            </div>
        </div>
    )
}

// Safe date parser helper
const safeDateValue = (dateStr?: string) => {
    if (!dateStr) return '';
    try {
        const date = new Date(dateStr);
        if (isNaN(date.getTime())) return '';
        return date.toISOString().slice(0, 16);
    } catch (e) {
        return '';
    }
};

const PublishControls = ({ 
    status, 
    scheduledFor, 
    onStatusChange, 
    onScheduleChange,
    canPublish
}: {
    status: string,
    scheduledFor?: string,
    onStatusChange: (s: any) => void,
    onScheduleChange: (d: string) => void,
    canPublish: boolean
}) => {
    return (
        <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-lg border border-gray-200">
            <div className="flex-1">
                <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Status</label>
                <select 
                    value={status || 'draft'} 
                    onChange={e => onStatusChange(e.target.value)} 
                    className="p-2 border border-gray-200 rounded w-full bg-white text-gray-900"
                    disabled={!canPublish && status !== 'draft' && status !== 'review'}
                >
                    <option value="draft">Draft</option>
                    <option value="review">Review (Submit)</option>
                    {canPublish && <option value="published">Published</option>}
                    {canPublish && <option value="scheduled">Scheduled</option>}
                </select>
            </div>
            
            {status === 'scheduled' && (
                <div className="flex-1 animate-fade-in">
                    <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Schedule Date</label>
                    <input 
                        type="datetime-local" 
                        value={safeDateValue(scheduledFor)}
                        onChange={e => {
                            try {
                                const d = new Date(e.target.value);
                                if (!isNaN(d.getTime())) {
                                    onScheduleChange(d.toISOString());
                                }
                            } catch(err) {
                                // Ignore invalid dates during typing
                            }
                        }}
                        className="p-2 border border-gray-200 rounded w-full bg-white text-gray-900"
                    />
                </div>
            )}
        </div>
    );
};

interface ExtendedAdminProps extends AdminDashboardProps {
    isDbConnected?: boolean;
}

export const AdminDashboard: React.FC<ExtendedAdminProps> = ({ 
  currentUser, articles, issues, videos, events, users, ads, media, teamMembers = [], siteConfig, homepageConfig, isDbConnected = false,
  onAddArticle, onUpdateArticle, onDeleteArticle,
  onAddIssue, onUpdateIssue, onDeleteIssue,
  onAddVideo, onUpdateVideo, onDeleteVideo,
  onAddEvent, onUpdateEvent, onDeleteEvent,
  onUpdateUser, onAddUser,
  onUpdateAd, onDeleteAd, onAddAd,
  onUploadMedia, onDeleteMedia,
  onUpdateSiteConfig, onUpdateHomepageConfig,
  onAddTeamMember, onUpdateTeamMember, onDeleteTeamMember
}) => {
  const [activeView, setActiveView] = useState<ViewMode>('dashboard');
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [submissions, setSubmissions] = useState<StorySubmission[]>([]);
  
  // Deletion State
  const [deleteTarget, setDeleteTarget] = useState<{type: string, id: string} | null>(null);

  // General Form Data Holder
  const [formData, setFormData] = useState<any>({});

  // --- Permission Helpers ---
  const canManageUsers = ['admin'].includes(currentUser.role);
  const canPublish = ['admin', 'editor_chief'].includes(currentUser.role);
  const canManageAds = ['admin', 'ads_manager'].includes(currentUser.role);
  const canManageMedia = ['admin', 'media_manager', 'editor', 'editor_chief'].includes(currentUser.role);
  const canManageHomepage = ['admin', 'editor_chief'].includes(currentUser.role);

  // --- Effects for initializing config forms ---
  useEffect(() => {
    if (activeView === 'homepage' && !isEditing) {
        setFormData(homepageConfig);
    }
    if ((activeView === 'settings' || activeView === 'seo') && !isEditing) {
        setFormData(siteConfig);
    }
    if (activeView === 'submissions') {
        api.getSubmissions().then(setSubmissions);
    }
  }, [activeView, homepageConfig, siteConfig, isEditing]);

  // --- Handlers ---

  const resetForm = () => {
    setFormData({});
    setEditingId(null);
    setIsEditing(false);
  };

  const handleViewSwitch = (view: ViewMode) => {
    if (activeView !== view) {
        resetForm();
        setActiveView(view);
    }
    setShowMobileMenu(false);
  };

  const handleEdit = (item: any) => {
    setFormData({ ...item });
    setEditingId(item.id);
    setIsEditing(true);
  };

  // --- Deletion Logic ---
  const requestDelete = (type: string, id: string) => {
      setDeleteTarget({ type, id });
  };

  const confirmDelete = async () => {
      if (!deleteTarget) return;
      const { type, id } = deleteTarget;

      switch (type) {
          case 'article': onDeleteArticle(id); break;
          case 'issue': onDeleteIssue(id); break;
          case 'video': onDeleteVideo(id); break;
          case 'event': onDeleteEvent(id); break;
          case 'ad': onDeleteAd(id); break;
          case 'media': onDeleteMedia(id); break;
          case 'team': onDeleteTeamMember?.(id); break;
          case 'submission': 
              await api.deleteSubmission(id); 
              setSubmissions(prev => prev.filter(s => s.id !== id));
              break;
      }
      setDeleteTarget(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const id = editingId || crypto.randomUUID();
    
    const now = new Date().toISOString();

    switch (activeView) {
      case 'articles':
        const articlePayload: Article = {
          ...formData,
          id,
          // Ensure arrays are arrays
          tags: Array.isArray(formData.tags) ? formData.tags : (formData.tags || '').split(',').map((t: string) => t.trim()).filter(Boolean),
          date: formData.date || new Date().toLocaleDateString(),
          // Default logic for publishing dates
          publishedAt: formData.status === 'published' && !formData.publishedAt ? now : formData.publishedAt,
          version: (formData.version || 1) + 1,
          lastModified: now
        };
        editingId ? onUpdateArticle(articlePayload) : onAddArticle(articlePayload);
        break;
        
      case 'issues':
          const issuePayload: Issue = {
              ...formData,
              id,
              toc: formData.toc, // Assuming simple string or handled JSON string
              articleIds: formData.articleIds || [],
              publishedAt: formData.status === 'published' && !formData.publishedAt ? now : formData.publishedAt
          };
          editingId ? onUpdateIssue(issuePayload) : onAddIssue(issuePayload);
          break;

      case 'videos':
          const videoPayload: VideoType = {
              ...formData,
              id,
              tags: Array.isArray(formData.tags) ? formData.tags : (formData.tags || '').split(',').map((t: string) => t.trim()).filter(Boolean),
              publishedAt: formData.status === 'published' && !formData.publishedAt ? now : formData.publishedAt
          };
          editingId ? onUpdateVideo(videoPayload) : onAddVideo(videoPayload);
          break;
      
      case 'events':
          const eventPayload: Event = { ...formData, id };
          editingId ? onUpdateEvent(eventPayload) : onAddEvent(eventPayload);
          break;

      case 'users':
        editingId ? onUpdateUser({ ...formData, id }) : onAddUser({ ...formData, id, status: 'active' });
        break;
      case 'ads':
        editingId ? onUpdateAd({ ...formData, id }) : onAddAd({ ...formData, id, clicks: 0, impressions: 0 });
        break;
      case 'team':
        editingId ? onUpdateTeamMember?.({ ...formData, id }) : onAddTeamMember?.({ ...formData, id, order: teamMembers.length });
        break;
      case 'homepage':
        onUpdateHomepageConfig(formData);
        break;
      case 'settings':
      case 'seo':
        onUpdateSiteConfig(formData);
        break;
    }
    // Only reset if we are not in a config view (which stays open)
    if (activeView !== 'homepage' && activeView !== 'settings' && activeView !== 'seo' && activeView !== 'database') {
        resetForm();
    }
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

  // --- Helper to safely render tags array as comma string ---
  const renderTagsInput = (tags: string[] | string) => {
      if (!tags) return '';
      if (Array.isArray(tags)) return tags.join(', ');
      return tags;
  };

  // --- Views Rendering ---

  const renderDashboard = () => {
    // 1. Realtime Aggregations
    const publishedCount = articles.filter(a => a.status === 'published').length;
    const draftCount = articles.filter(a => a.status === 'draft').length;
    const scheduledCount = articles.filter(a => a.status === 'scheduled').length;
    
    const userCount = users.length;
    const activeSubscribers = users.filter(u => u.subscriptionActive).length;
    const monthlyPlanCount = users.filter(u => u.subscriptionActive && u.subscriptionPlan === 'monthly').length;
    const annualPlanCount = users.filter(u => u.subscriptionActive && u.subscriptionPlan === 'annual').length;

    // Ad Analytics
    const totalImpressions = ads.reduce((acc, curr) => acc + (curr.impressions || 0), 0);
    const totalAdClicks = ads.reduce((acc, curr) => acc + (curr.clicks || 0), 0);
    const ctr = totalImpressions > 0 ? ((totalAdClicks / totalImpressions) * 100).toFixed(2) : '0.00';

    // 2. Chart Data Preparation
    
    // Category Distribution
    const categoryCounts: Record<string, number> = {};
    articles.forEach(a => {
        const cat = a.category || 'Uncategorized';
        categoryCounts[cat] = (categoryCounts[cat] || 0) + 1;
    });
    const categoryData = Object.entries(categoryCounts)
        .map(([name, value]) => ({ name, value }))
        .sort((a, b) => b.value - a.value)
        .slice(0, 5);

    // Content Status Pie Data
    const statusData = [
        { name: 'Published', value: publishedCount, color: '#1B3B2F' },
        { name: 'Draft', value: draftCount, color: '#9CA3AF' },
        { name: 'Scheduled', value: scheduledCount, color: '#D4AF37' }
    ].filter(d => d.value > 0);

    // Mock Growth Data (since we might not have historical dates for all users in mock)
    // In a real scenario, bucket `users.created_at` by month
    const growthData = [
        { name: 'Jan', users: Math.floor(userCount * 0.2) },
        { name: 'Feb', users: Math.floor(userCount * 0.35) },
        { name: 'Mar', users: Math.floor(userCount * 0.5) },
        { name: 'Apr', users: Math.floor(userCount * 0.65) },
        { name: 'May', users: Math.floor(userCount * 0.8) },
        { name: 'Jun', users: userCount },
    ];

    return (
        <div className="space-y-8 animate-fade-in pb-12">
            <div className="flex flex-col md:flex-row justify-between items-end md:items-center gap-4 mb-2">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">Overview</h2>
                    <p className="text-sm text-gray-500">Real-time platform insights and performance.</p>
                </div>
                <div className="flex gap-2 text-sm">
                    <span className="px-3 py-1 bg-white border rounded-full text-gray-600 shadow-sm flex items-center gap-2">
                        <Calendar size={14} /> Last 30 Days
                    </span>
                </div>
            </div>

            {/* Top Level Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Subscribers Card */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 relative overflow-hidden group">
                    <div className="absolute right-0 top-0 w-24 h-24 bg-forest/5 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110" />
                    <div className="relative z-10">
                        <div className="flex items-center gap-2 mb-4 text-forest">
                            <div className="p-2 bg-forest/10 rounded-lg"><Users size={20} /></div>
                            <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Community</span>
                        </div>
                        <h3 className="text-3xl font-bold text-gray-900">{userCount}</h3>
                        <p className="text-sm text-gray-500 mt-1">Total Registered Users</p>
                        <div className="mt-4 pt-4 border-t border-gray-50 flex items-center gap-4 text-xs">
                            <span className="flex items-center gap-1 text-green-600 font-medium">
                                <TrendingUp size={12} /> {activeSubscribers} Paid
                            </span>
                            <span className="text-gray-400">
                                {((activeSubscribers/userCount)*100 || 0).toFixed(0)}% Conversion
                            </span>
                        </div>
                    </div>
                </div>

                {/* Content Card */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 relative overflow-hidden group">
                    <div className="absolute right-0 top-0 w-24 h-24 bg-gold/10 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110" />
                    <div className="relative z-10">
                        <div className="flex items-center gap-2 mb-4 text-yellow-600">
                            <div className="p-2 bg-yellow-50 rounded-lg"><BookOpen size={20} /></div>
                            <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Content</span>
                        </div>
                        <h3 className="text-3xl font-bold text-gray-900">{articles.length}</h3>
                        <p className="text-sm text-gray-500 mt-1">Total Articles</p>
                        <div className="mt-4 pt-4 border-t border-gray-50 flex items-center gap-3 text-xs">
                            <span className="px-2 py-0.5 bg-green-100 text-green-700 rounded-full">{publishedCount} Live</span>
                            <span className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full">{draftCount} Drafts</span>
                        </div>
                    </div>
                </div>

                {/* Engagement Card */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 relative overflow-hidden group">
                    <div className="absolute right-0 top-0 w-24 h-24 bg-blue-50 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110" />
                    <div className="relative z-10">
                        <div className="flex items-center gap-2 mb-4 text-blue-600">
                            <div className="p-2 bg-blue-50 rounded-lg"><MousePointer size={20} /></div>
                            <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Ad Engagement</span>
                        </div>
                        <h3 className="text-3xl font-bold text-gray-900">{ctr}%</h3>
                        <p className="text-sm text-gray-500 mt-1">Click Through Rate</p>
                        <div className="mt-4 pt-4 border-t border-gray-50 flex justify-between text-xs text-gray-500">
                            <span>{totalImpressions.toLocaleString()} Views</span>
                            <span>{totalAdClicks.toLocaleString()} Clicks</span>
                        </div>
                    </div>
                </div>

                {/* System Card */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 relative overflow-hidden group">
                    <div className="absolute right-0 top-0 w-24 h-24 bg-red-50 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110" />
                    <div className="relative z-10">
                        <div className="flex items-center gap-2 mb-4 text-gray-600">
                            <div className="p-2 bg-gray-100 rounded-lg"><Database size={20} /></div>
                            <span className="text-xs font-bold uppercase tracking-wider text-gray-500">System</span>
                        </div>
                        <h3 className="text-3xl font-bold text-gray-900">{isDbConnected ? 'Healthy' : 'Offline'}</h3>
                        <p className="text-sm text-gray-500 mt-1">Database Status</p>
                        <div className="mt-4 pt-4 border-t border-gray-50 text-xs text-gray-400">
                            Last checked: Just now
                        </div>
                    </div>
                </div>
            </div>

            {/* Analytics Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Growth Chart */}
                <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <div className="flex justify-between items-center mb-6">
                        <h4 className="font-bold text-gray-900">User Growth Trend</h4>
                        {/* <button className="text-xs text-forest font-bold hover:underline">View Report</button> */}
                    </div>
                    <div className="h-72 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={growthData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#1B3B2F" stopOpacity={0.1}/>
                                        <stop offset="95%" stopColor="#1B3B2F" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#9CA3AF'}} />
                                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#9CA3AF'}} />
                                <CartesianGrid vertical={false} stroke="#f3f4f6" />
                                <Tooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}} />
                                <Area type="monotone" dataKey="users" stroke="#1B3B2F" strokeWidth={3} fillOpacity={1} fill="url(#colorUsers)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Breakdown Charts */}
                <div className="space-y-8">
                    {/* Content Status */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <h4 className="font-bold text-gray-900 mb-4">Content Status</h4>
                        <div className="h-48 relative">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie 
                                        data={statusData} 
                                        innerRadius={50} 
                                        outerRadius={70} 
                                        paddingAngle={5} 
                                        dataKey="value"
                                    >
                                        {statusData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                </PieChart>
                            </ResponsiveContainer>
                            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                                <span className="text-2xl font-bold text-gray-900">{articles.length}</span>
                                <span className="text-xs text-gray-500 uppercase">Total</span>
                            </div>
                        </div>
                        <div className="flex justify-center gap-4 text-xs mt-2">
                            {statusData.map(d => (
                                <div key={d.name} className="flex items-center gap-1">
                                    <div className="w-2 h-2 rounded-full" style={{backgroundColor: d.color}}></div>
                                    <span className="text-gray-600">{d.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Top Categories */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <h4 className="font-bold text-gray-900 mb-4">Top Categories</h4>
                        <div className="space-y-3">
                            {categoryData.map((cat, idx) => (
                                <div key={cat.name} className="flex items-center justify-between text-sm">
                                    <span className="text-gray-600 flex items-center gap-2">
                                        <span className="text-xs font-mono text-gray-300">0{idx + 1}</span> {cat.name}
                                    </span>
                                    <div className="flex items-center gap-2">
                                        <div className="w-24 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                            <div className="h-full bg-forest rounded-full" style={{width: `${(cat.value / articles.length) * 100}%`}}></div>
                                        </div>
                                        <span className="text-xs font-bold">{cat.value}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Recent Activity Table */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                    <h3 className="font-bold text-gray-900">Recent Articles</h3>
                    <button onClick={() => setActiveView('articles')} className="text-sm text-forest font-bold hover:underline">View All</button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50 text-xs text-gray-500 uppercase">
                                <th className="px-6 py-3 font-bold">Article</th>
                                <th className="px-6 py-3 font-bold">Category</th>
                                <th className="px-6 py-3 font-bold">Status</th>
                                <th className="px-6 py-3 font-bold text-right">Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {articles.slice(0, 5).map(article => (
                                <tr key={article.id} className="border-b border-gray-100 hover:bg-gray-50 text-sm last:border-0">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <img src={article.imageUrl} className="w-10 h-10 rounded object-cover bg-gray-200" />
                                            <span className="font-medium text-gray-900 truncate max-w-xs">{article.title}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-gray-500">{article.category}</td>
                                    <td className="px-6 py-4"><StatusBadge status={article.status} /></td>
                                    <td className="px-6 py-4 text-right text-gray-500">{new Date(article.date).toLocaleDateString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
  };

  const renderDatabaseSetup = () => {
    const sqlScript = `-- 1. Enable Extensions
create extension if not exists "uuid-ossp";

-- 2. Storage Bucket Setup (Idempotent & Fix Permissions)
insert into storage.buckets (id, name, public) 
values ('media', 'media', true)
on conflict (id) do nothing;

-- Ensure storage policies exist for public viewing and authenticated uploading
-- DROP existing policies to ensure clean slate (avoids duplication errors if ran multiple times)
drop policy if exists "Public Access" on storage.objects;
drop policy if exists "Auth Upload" on storage.objects;
drop policy if exists "Auth Delete" on storage.objects;
drop policy if exists "Auth Update" on storage.objects;

-- Create correct policies
create policy "Public Access" on storage.objects for select using ( bucket_id = 'media' );
create policy "Auth Upload" on storage.objects for insert with check ( bucket_id = 'media' and auth.role() = 'authenticated' );
create policy "Auth Delete" on storage.objects for delete using ( bucket_id = 'media' and auth.role() = 'authenticated' );
create policy "Auth Update" on storage.objects for update using ( bucket_id = 'media' and auth.role() = 'authenticated' );

-- 3. Users Table (Public Profile sync with Auth)
create table if not exists public.users (
  id uuid references auth.users not null primary key,
  email text,
  name text,
  role text default 'writer',
  status text default 'active',
  avatar_url text,
  last_login timestamp with time zone,
  subscription_plan text,
  subscription_active boolean default false,
  subscription_start_date timestamp with time zone,
  subscription_end_date timestamp with time zone,
  created_at timestamp with time zone default timezone('utc'::text, now())
);
alter table public.users enable row level security;
drop policy if exists "Public profiles are viewable by everyone" on public.users;
create policy "Public profiles are viewable by everyone" on public.users for select using (true);
drop policy if exists "Users can update own profile" on public.users;
create policy "Users can update own profile" on public.users for update using (auth.uid() = id);

-- 4. Articles Table
create table if not exists public.articles (
  id text primary key default uuid_generate_v4(),
  title text not null,
  slug text,
  excerpt text,
  content text,
  author text,
  author_id text,
  category text,
  date text,
  image_url text,
  is_premium boolean default false,
  tags text[],
  status text default 'draft',
  seo_title text,
  seo_description text,
  seo_keywords text,
  scheduled_for timestamp with time zone,
  published_at timestamp with time zone,
  pdf_url text,
  author_url text,
  created_at timestamp with time zone default timezone('utc'::text, now())
);
alter table public.articles enable row level security;
drop policy if exists "Articles viewable by everyone" on public.articles;
create policy "Articles viewable by everyone" on public.articles for select using (true);
drop policy if exists "Authenticated can insert articles" on public.articles;
create policy "Authenticated can insert articles" on public.articles for insert with check (auth.role() = 'authenticated');
drop policy if exists "Authenticated can update articles" on public.articles;
create policy "Authenticated can update articles" on public.articles for update using (auth.role() = 'authenticated');
drop policy if exists "Authenticated can delete articles" on public.articles;
create policy "Authenticated can delete articles" on public.articles for delete using (auth.role() = 'authenticated');

-- 5. Magazine Issues Table
create table if not exists public.magazine_issues (
  id text primary key default uuid_generate_v4(),
  title text not null,
  issue_number text,
  month text,
  year integer,
  cover_url text,
  description text,
  pdf_url text,
  toc_json jsonb,
  article_ids text[],
  status text default 'draft',
  scheduled_for timestamp with time zone,
  published_at timestamp with time zone,
  created_at timestamp with time zone default timezone('utc'::text, now())
);
alter table public.magazine_issues enable row level security;
drop policy if exists "Issues viewable by everyone" on public.magazine_issues;
create policy "Issues viewable by everyone" on public.magazine_issues for select using (true);
drop policy if exists "Authenticated can manage issues" on public.magazine_issues;
create policy "Authenticated can manage issues" on public.magazine_issues for all using (auth.role() = 'authenticated');

-- 6. Videos Table
create table if not exists public.videos (
  id text primary key default uuid_generate_v4(),
  title text,
  description text,
  thumbnail_url text,
  duration text,
  category text,
  video_url text,
  tags text[],
  status text default 'draft',
  scheduled_for timestamp with time zone,
  published_at timestamp with time zone,
  created_at timestamp with time zone default timezone('utc'::text, now())
);
alter table public.videos enable row level security;
drop policy if exists "Videos viewable by everyone" on public.videos;
create policy "Videos viewable by everyone" on public.videos for select using (true);
drop policy if exists "Authenticated can manage videos" on public.videos;
create policy "Authenticated can manage videos" on public.videos for all using (auth.role() = 'authenticated');

-- 7. Events Table
create table if not exists public.events (
  id text primary key default uuid_generate_v4(),
  title text,
  date text,
  location text,
  description text,
  image_url text,
  rsvp_link text,
  created_at timestamp with time zone default timezone('utc'::text, now())
);
alter table public.events enable row level security;
drop policy if exists "Events viewable by everyone" on public.events;
create policy "Events viewable by everyone" on public.events for select using (true);
drop policy if exists "Authenticated can manage events" on public.events;
create policy "Authenticated can manage events" on public.events for all using (auth.role() = 'authenticated');

-- 8. Ads Table
create table if not exists public.ads (
  id text primary key default uuid_generate_v4(),
  name text,
  image_url text,
  target_url text,
  placement text,
  impressions integer default 0,
  clicks integer default 0,
  status text default 'active',
  created_at timestamp with time zone default timezone('utc'::text, now())
);
alter table public.ads enable row level security;
drop policy if exists "Ads viewable by everyone" on public.ads;
create policy "Ads viewable by everyone" on public.ads for select using (true);
drop policy if exists "Authenticated can manage ads" on public.ads;
create policy "Authenticated can manage ads" on public.ads for all using (auth.role() = 'authenticated');

-- 9. Media Items Table (Metadata)
create table if not exists public.media_items (
  id text primary key default uuid_generate_v4(),
  name text,
  url text,
  type text,
  size text,
  upload_date timestamp with time zone default timezone('utc'::text, now()),
  created_at timestamp with time zone default timezone('utc'::text, now())
);
alter table public.media_items enable row level security;
drop policy if exists "Media viewable by everyone" on public.media_items;
create policy "Media viewable by everyone" on public.media_items for select using (true);
drop policy if exists "Authenticated can manage media" on public.media_items;
create policy "Authenticated can manage media" on public.media_items for all using (auth.role() = 'authenticated');

-- 10. Story Submissions Table
create table if not exists public.story_submissions (
  id text primary key default uuid_generate_v4(),
  name text,
  email text,
  title text,
  category text,
  content text,
  status text default 'pending',
  submitted_at timestamp with time zone default timezone('utc'::text, now())
);
alter table public.story_submissions enable row level security;
drop policy if exists "Admins can view submissions" on public.story_submissions;
create policy "Admins can view submissions" on public.story_submissions for select using (auth.role() = 'authenticated');
drop policy if exists "Public can insert submissions" on public.story_submissions;
create policy "Public can insert submissions" on public.story_submissions for insert with check (true);
drop policy if exists "Admins can delete submissions" on public.story_submissions;
create policy "Admins can delete submissions" on public.story_submissions for delete using (auth.role() = 'authenticated');

-- 11. Site Config Table
create table if not exists public.site_config (
  id integer primary key check (id = 1),
  site_name text,
  site_description text,
  logo_url text,
  hero_headline text,
  hero_subheadline text,
  hero_cta_label text,
  hero_image_url text,
  show_announcement boolean,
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
  enable_json_ld boolean
);
alter table public.site_config enable row level security;
drop policy if exists "Config viewable by everyone" on public.site_config;
create policy "Config viewable by everyone" on public.site_config for select using (true);
drop policy if exists "Authenticated can manage config" on public.site_config;
create policy "Authenticated can manage config" on public.site_config for all using (auth.role() = 'authenticated');

-- 12. Homepage Config Table
create table if not exists public.homepage_config (
  id integer primary key check (id = 1),
  hero_article_id text,
  featured_article_ids text[],
  spotlight_article_ids text[],
  show_video_section boolean,
  show_ads boolean,
  categories_to_show text[],
  featured_issue_ids text[],
  featured_video_ids text[]
);
alter table public.homepage_config enable row level security;
drop policy if exists "Homepage config viewable by everyone" on public.homepage_config;
create policy "Homepage config viewable by everyone" on public.homepage_config for select using (true);
drop policy if exists "Authenticated can manage homepage config" on public.homepage_config;
create policy "Authenticated can manage homepage config" on public.homepage_config for all using (auth.role() = 'authenticated');

-- 13. Team Members Table
create table if not exists public.team_members (
  id text primary key default uuid_generate_v4(),
  name text not null,
  role text,
  image_url text,
  bio text,
  "order" integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now())
);
alter table public.team_members enable row level security;
drop policy if exists "Team viewable by everyone" on public.team_members;
create policy "Team viewable by everyone" on public.team_members for select using (true);
drop policy if exists "Authenticated can manage team" on public.team_members;
create policy "Authenticated can manage team" on public.team_members for all using (auth.role() = 'authenticated');

-- 14. User Sync Trigger
create or replace function public.handle_new_user() 
returns trigger as $$
begin
  insert into public.users (id, email, name, role, status)
  values (new.id, new.email, new.raw_user_meta_data->>'name', 'writer', 'active')
  on conflict (id) do nothing;
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
`;

    return (
        <div className="animate-fade-in bg-white rounded-xl shadow-sm border border-gray-100 p-8">
            <h3 className="font-bold text-gray-800 mb-6 border-b pb-4 flex items-center gap-2">
                <Database className="text-forest" size={24} />
                Database Setup & Troubleshooting
            </h3>
            
            <div className="bg-blue-50 border border-blue-100 p-4 rounded-lg mb-6">
                <h4 className="font-bold text-blue-800 mb-2 flex items-center"><AlertCircle size={16} className="mr-2"/> Database Initialization</h4>
                <p className="text-sm text-blue-700 mb-2">
                    To make this app fully functional (Articles, Videos, Configs, Team, etc.), you must initialize your Supabase database schema.
                </p>
                <div className="bg-white/50 p-2 rounded text-xs text-blue-900 border border-blue-200 mt-2">
                    <strong>Note:</strong> Run this script in the Supabase SQL Editor. It handles table creation and <strong>Storage Policy fixes</strong> for file uploads.
                </div>
            </div>

            <div className="relative">
                <div className="absolute top-2 right-2">
                    <button 
                        onClick={() => { navigator.clipboard.writeText(sqlScript); alert("SQL copied to clipboard!"); }}
                        className="bg-gray-800 text-white text-xs font-bold px-3 py-1 rounded hover:bg-black transition-colors flex items-center gap-1"
                    >
                        <Copy size={12} /> Copy SQL
                    </button>
                </div>
                <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-xs font-mono leading-relaxed border border-gray-700 h-[400px] overflow-y-auto">
                    {sqlScript}
                </pre>
            </div>
        </div>
    );
  };

  const renderSubmissions = () => (
      <div className="animate-fade-in bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex justify-between items-center">
             <h3 className="font-bold text-gray-800">Story Submissions</h3>
             <span className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full">{submissions.length} items</span>
          </div>
          {submissions.length === 0 ? (
              <div className="p-12 text-center text-gray-500">No submissions found.</div>
          ) : (
              <div className="divide-y divide-gray-100">
                  {submissions.map(sub => (
                      <div key={sub.id} className="p-6 hover:bg-gray-50 transition-colors">
                          <div className="flex justify-between items-start mb-2">
                              <div>
                                  <h4 className="font-bold text-lg text-gray-900">{sub.title}</h4>
                                  <div className="text-sm text-gray-500 mb-1">
                                      By <span className="font-semibold text-gray-800">{sub.name}</span> ({sub.email})
                                  </div>
                                  <div className="text-xs text-gray-400">
                                      {new Date(sub.submittedAt).toLocaleDateString()} • {sub.category}
                                  </div>
                              </div>
                              <div className="flex flex-col items-end gap-2">
                                  <StatusBadge status={sub.status} />
                                  <button onClick={() => requestDelete('submission', sub.id)} className="text-red-400 hover:text-red-600 p-1">
                                      <Trash size={16} />
                                  </button>
                              </div>
                          </div>
                          <div className="bg-white p-4 rounded border border-gray-100 text-sm text-gray-600 mt-4 leading-relaxed whitespace-pre-wrap">
                              {sub.content}
                          </div>
                          <div className="mt-4 flex justify-end">
                             <button onClick={() => {
                                 // Convert to draft
                                 const draftArticle: Article = {
                                     id: crypto.randomUUID(),
                                     title: sub.title,
                                     content: sub.content,
                                     excerpt: sub.content.slice(0, 150) + '...',
                                     author: sub.name,
                                     category: sub.category,
                                     status: 'draft',
                                     date: new Date().toLocaleDateString(),
                                     tags: [],
                                     isPremium: false,
                                     imageUrl: "https://picsum.photos/800/600", // placeholder
                                     publishedAt: new Date().toISOString()
                                 };
                                 onAddArticle(draftArticle);
                                 alert(`Story converted to draft article: ${draftArticle.title}`);
                             }} className="text-xs font-bold bg-forest text-white px-3 py-2 rounded hover:bg-accent flex items-center gap-1">
                                 <FileText size={12} /> Convert to Draft Article
                             </button>
                          </div>
                      </div>
                  ))}
              </div>
          )}
      </div>
  );

  const renderTeam = () => (
      <div className="animate-fade-in bg-white rounded-xl shadow-sm border border-gray-100 p-6">
           <div className="flex justify-between items-center mb-6">
               <h3 className="font-bold text-gray-800">Team Members</h3>
               <button onClick={() => { resetForm(); setIsEditing(true); }} className="bg-forest text-white px-4 py-2 rounded-lg text-sm font-bold shadow-md hover:bg-accent flex items-center">
                   <Plus size={16} className="mr-2" /> New Member
               </button>
           </div>
           
           {isEditing && (
               <form onSubmit={handleSubmit} className="bg-gray-50 p-6 rounded-lg mb-6 border border-gray-200">
                   <div className="flex justify-between mb-4"><h4 className="font-bold">Add/Edit Team Member</h4><button type="button" onClick={() => setIsEditing(false)}><X size={16}/></button></div>
                   <div className="grid grid-cols-2 gap-4">
                       <input type="text" placeholder="Full Name" value={formData.name || ''} onChange={e => setFormData({...formData, name: e.target.value})} className="p-2 border rounded bg-white text-gray-900" required />
                       <input type="text" placeholder="Role/Title" value={formData.role || ''} onChange={e => setFormData({...formData, role: e.target.value})} className="p-2 border rounded bg-white text-gray-900" required />
                       <div className="col-span-2">
                           <FileUpload 
                                label="Profile Photo"
                                value={formData.imageUrl}
                                onUpload={(url) => setFormData({...formData, imageUrl: url})}
                                accept="image/*"
                            />
                       </div>
                       <div className="col-span-2">
                           <textarea placeholder="Short Bio (Optional)" value={formData.bio || ''} onChange={e => setFormData({...formData, bio: e.target.value})} className="w-full p-2 border rounded bg-white text-gray-900" rows={2} />
                       </div>
                       <div className="col-span-2">
                           <label className="block text-xs text-gray-500 mb-1">Display Order</label>
                           <input type="number" value={formData.order || 0} onChange={e => setFormData({...formData, order: parseInt(e.target.value)})} className="w-24 p-2 border rounded bg-white text-gray-900" />
                       </div>
                   </div>
                   <button type="submit" className="mt-4 bg-forest text-white px-4 py-2 rounded">Save Member</button>
               </form>
           )}

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
               {teamMembers.map(member => (
                   <div key={member.id} className="border border-gray-200 rounded-lg p-4 flex gap-4 items-center bg-white">
                       <img src={member.imageUrl || 'https://via.placeholder.com/150'} className="w-16 h-16 rounded-full object-cover bg-gray-100" />
                       <div className="flex-1">
                           <h4 className="font-bold text-gray-900">{member.name}</h4>
                           <p className="text-xs text-accent uppercase tracking-wider">{member.role}</p>
                           <div className="flex gap-2 mt-2">
                               <button onClick={() => handleEdit(member)} className="text-blue-600 text-xs font-bold hover:underline">Edit</button>
                               <button onClick={() => requestDelete('team', member.id)} className="text-red-500 text-xs font-bold hover:underline">Delete</button>
                           </div>
                       </div>
                   </div>
               ))}
           </div>
      </div>
  );

  const renderSettings = () => {
    return (
        <div className="animate-fade-in bg-white rounded-xl shadow-sm border border-gray-100 p-8">
            <h3 className="font-bold text-gray-800 mb-6 border-b pb-4">General Site Settings</h3>
            <form onSubmit={handleSubmit} className="space-y-8">
                {/* Hero Section Configuration */}
                <div className="border-b border-gray-100 pb-6">
                    <h4 className="font-bold text-gray-800 mb-4 flex items-center gap-2"><ImageIcon size={18} className="text-forest"/> Home Page Hero</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="col-span-2">
                            <FileUpload 
                                label="Hero Background Image"
                                value={formData.heroImageUrl}
                                onUpload={(url) => setFormData({...formData, heroImageUrl: url})}
                                accept="image/*"
                            />
                            <p className="text-[10px] text-gray-400 mt-1">
                                Uploading an image here enables the full-width Hero Banner layout on the homepage, replacing the standard Featured Article header.
                            </p>
                        </div>
                        <div className="col-span-2">
                            <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Hero Headline</label>
                            <input type="text" value={formData.heroHeadline || ''} onChange={e => setFormData({...formData, heroHeadline: e.target.value})} className="w-full p-2 border rounded bg-white text-gray-900" />
                        </div>
                         <div className="col-span-2">
                            <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Hero Sub-headline</label>
                            <textarea value={formData.heroSubheadline || ''} onChange={e => setFormData({...formData, heroSubheadline: e.target.value})} className="w-full p-2 border rounded bg-white text-gray-900" rows={2} />
                        </div>
                        <div>
                             <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Hero CTA Label</label>
                            <input type="text" value={formData.heroCtaLabel || ''} onChange={e => setFormData({...formData, heroCtaLabel: e.target.value})} className="w-full p-2 border rounded bg-white text-gray-900" />
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Site Name</label>
                        <input type="text" value={formData.siteName || ''} onChange={e => setFormData({...formData, siteName: e.target.value})} className="w-full p-2 border rounded bg-white text-gray-900" />
                    </div>
                    <div>
                        <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Contact Email</label>
                        <input type="email" value={formData.contactEmail || ''} onChange={e => setFormData({...formData, contactEmail: e.target.value})} className="w-full p-2 border rounded bg-white text-gray-900" />
                    </div>
                    <div className="col-span-2">
                        <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Announcement Bar Text</label>
                        <input type="text" value={formData.announcementText || ''} onChange={e => setFormData({...formData, announcementText: e.target.value})} className="w-full p-2 border rounded bg-white text-gray-900" />
                        <label className="flex items-center mt-2 space-x-2">
                            <input type="checkbox" checked={formData.showAnnouncement || false} onChange={e => setFormData({...formData, showAnnouncement: e.target.checked})} />
                            <span className="text-xs">Show Announcement Bar</span>
                        </label>
                    </div>
                </div>

                <div className="border-t border-gray-100 pt-6">
                    <h4 className="font-bold text-gray-800 mb-4">Social Media Links</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input type="text" placeholder="Facebook URL" value={formData.socialFacebook || ''} onChange={e => setFormData({...formData, socialFacebook: e.target.value})} className="w-full p-2 border rounded bg-white text-gray-900" />
                        <input type="text" placeholder="Twitter URL" value={formData.socialTwitter || ''} onChange={e => setFormData({...formData, socialTwitter: e.target.value})} className="w-full p-2 border rounded bg-white text-gray-900" />
                        <input type="text" placeholder="Instagram URL" value={formData.socialInstagram || ''} onChange={e => setFormData({...formData, socialInstagram: e.target.value})} className="w-full p-2 border rounded bg-white text-gray-900" />
                        <input type="text" placeholder="LinkedIn URL" value={formData.socialLinkedin || ''} onChange={e => setFormData({...formData, socialLinkedin: e.target.value})} className="w-full p-2 border rounded bg-white text-gray-900" />
                    </div>
                </div>

                <div className="border-t border-gray-100 pt-6">
                    <h4 className="font-bold text-gray-800 mb-4">About Page Configuration</h4>
                    <div className="grid grid-cols-1 gap-6">
                        <FileUpload 
                            label="Our Story - Main Image"
                            value={formData.aboutImageUrl}
                            onUpload={(url) => setFormData({...formData, aboutImageUrl: url})}
                            accept="image/*"
                        />
                        <div>
                            <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Mission Statement</label>
                            <textarea value={formData.missionText || ''} onChange={e => setFormData({...formData, missionText: e.target.value})} className="w-full p-2 border rounded bg-white text-gray-900" rows={2} />
                        </div>
                        <div>
                            <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Vision Statement</label>
                            <textarea value={formData.visionText || ''} onChange={e => setFormData({...formData, visionText: e.target.value})} className="w-full p-2 border rounded bg-white text-gray-900" rows={2} />
                        </div>
                        <div>
                            <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Values Statement</label>
                            <textarea value={formData.valuesText || ''} onChange={e => setFormData({...formData, valuesText: e.target.value})} className="w-full p-2 border rounded bg-white text-gray-900" rows={2} />
                        </div>
                        
                        <div className="bg-gray-50 p-4 rounded border border-gray-200">
                            <h5 className="font-bold text-sm mb-2">Media Kit Download</h5>
                            <FileUpload 
                                label="Upload PDF File"
                                value={formData.mediaKitUrl}
                                onUpload={(url) => setFormData({...formData, mediaKitUrl: url})}
                                accept="application/pdf"
                                type="file"
                            />
                        </div>
                    </div>
                </div>

                <div className="flex justify-end pt-4">
                    <button type="submit" className="bg-forest text-white px-6 py-3 rounded-lg font-bold shadow hover:bg-accent flex items-center">
                        <Save size={18} className="mr-2" /> Save Settings
                    </button>
                </div>
            </form>
        </div>
    );
  };

  const renderSEOSettings = () => (
      <div className="animate-fade-in bg-white rounded-xl shadow-sm border border-gray-100 p-8">
          <h3 className="font-bold text-gray-800 mb-6 border-b pb-4 flex items-center gap-2">
              <Globe className="text-forest" size={24} />
              SEO Configuration
          </h3>
          <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="col-span-2">
                      <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Title Suffix</label>
                      <input type="text" value={formData.seoTitleSuffix || ''} onChange={e => setFormData({...formData, seoTitleSuffix: e.target.value})} className="w-full p-2 border rounded bg-white text-gray-900" placeholder=" | Site Name" />
                      <p className="text-[10px] text-gray-400 mt-1">Appended to page titles (e.g. "Article Title | Site Name")</p>
                  </div>
                  <div className="col-span-2">
                      <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Default Meta Description</label>
                      <textarea value={formData.seoDefaultDescription || ''} onChange={e => setFormData({...formData, seoDefaultDescription: e.target.value})} className="w-full p-2 border rounded bg-white text-gray-900" rows={2} />
                  </div>
                  <div className="col-span-2">
                      <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Default Keywords</label>
                      <input type="text" value={formData.seoDefaultKeywords || ''} onChange={e => setFormData({...formData, seoDefaultKeywords: e.target.value})} className="w-full p-2 border rounded bg-white text-gray-900" />
                  </div>
                  <div>
                      <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Twitter Handle</label>
                      <input type="text" value={formData.seoTwitterHandle || ''} onChange={e => setFormData({...formData, seoTwitterHandle: e.target.value})} className="w-full p-2 border rounded bg-white text-gray-900" placeholder="@username" />
                  </div>
                   <div className="col-span-2">
                       <FileUpload 
                          label="Default OG Image (Social Share)"
                          value={formData.seoDefaultImage}
                          onUpload={(url) => setFormData({...formData, seoDefaultImage: url})}
                          accept="image/*"
                      />
                  </div>
                  <div className="col-span-2 flex items-center gap-2 border-t pt-4">
                      <input type="checkbox" checked={formData.enableJsonLd || false} onChange={e => setFormData({...formData, enableJsonLd: e.target.checked})} id="enableJsonLd" />
                      <label htmlFor="enableJsonLd" className="text-sm font-bold">Enable JSON-LD Structured Data</label>
                  </div>
              </div>
              <div className="flex justify-end pt-4">
                  <button type="submit" className="bg-forest text-white px-6 py-3 rounded-lg font-bold shadow hover:bg-accent flex items-center">
                      <Save size={18} className="mr-2" /> Save SEO Settings
                  </button>
              </div>
          </form>
      </div>
  );

  const renderArticles = () => (
    <div className="animate-fade-in bg-white rounded-xl shadow-sm border border-gray-100 p-6">
       <div className="flex justify-between items-center mb-6">
           <h3 className="font-bold text-gray-800">Articles</h3>
           <button onClick={() => { resetForm(); setIsEditing(true); }} className="bg-forest text-white px-4 py-2 rounded-lg text-sm font-bold shadow-md hover:bg-accent flex items-center">
               <Plus size={16} className="mr-2" /> New Article
           </button>
       </div>

       {isEditing ? (
           <form onSubmit={handleSubmit} className="bg-gray-50 p-6 rounded-lg mb-6 border border-gray-200">
               <div className="flex justify-between mb-4"><h4 className="font-bold">Add/Edit Article</h4><button type="button" onClick={() => setIsEditing(false)}><X size={16}/></button></div>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   <div className="col-span-2">
                       <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Title</label>
                       <input type="text" value={formData.title || ''} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full p-2 border rounded bg-white text-gray-900" required />
                   </div>
                   <div>
                       <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Category</label>
                       <input type="text" value={formData.category || ''} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full p-2 border rounded bg-white text-gray-900" />
                   </div>
                   <div>
                       <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Author</label>
                       <input type="text" value={formData.author || ''} onChange={e => setFormData({...formData, author: e.target.value})} className="w-full p-2 border rounded bg-white text-gray-900" />
                   </div>
                   <div className="col-span-2">
                       <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Excerpt</label>
                       <textarea value={formData.excerpt || ''} onChange={e => setFormData({...formData, excerpt: e.target.value})} className="w-full p-2 border rounded bg-white text-gray-900" rows={2} />
                   </div>
                   <div className="col-span-2">
                        <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Content (HTML allowed)</label>
                        {/* Simple toolbar */}
                        <div className="flex gap-2 mb-2">
                            <button type="button" onClick={() => insertFormat('<b>', '</b>')} className="p-1 bg-gray-200 rounded hover:bg-gray-300"><Bold size={14}/></button>
                            <button type="button" onClick={() => insertFormat('<i>', '</i>')} className="p-1 bg-gray-200 rounded hover:bg-gray-300"><Italic size={14}/></button>
                        </div>
                        <textarea id="content-editor" value={formData.content || ''} onChange={e => setFormData({...formData, content: e.target.value})} className="w-full p-2 border rounded bg-white text-gray-900 font-mono text-sm" rows={10} />
                   </div>
                   <div className="col-span-2">
                       <FileUpload 
                            label="Cover Image"
                            value={formData.imageUrl}
                            onUpload={(url) => setFormData({...formData, imageUrl: url})}
                            accept="image/*"
                        />
                   </div>
                   <div>
                       <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Tags (comma separated)</label>
                       <input type="text" value={renderTagsInput(formData.tags)} onChange={e => setFormData({...formData, tags: e.target.value.split(',')})} className="w-full p-2 border rounded bg-white text-gray-900" />
                   </div>
                   <div className="flex items-center mt-6">
                       <input type="checkbox" checked={formData.isPremium || false} onChange={e => setFormData({...formData, isPremium: e.target.checked})} className="mr-2" />
                       <span className="text-sm font-bold">Premium Article?</span>
                   </div>
                   
                   <div className="col-span-2 border-t pt-4 mt-2">
                       <PublishControls 
                            status={formData.status}
                            scheduledFor={formData.scheduledFor}
                            onStatusChange={(s) => setFormData({...formData, status: s})}
                            onScheduleChange={(d) => setFormData({...formData, scheduledFor: d})}
                            canPublish={canPublish}
                       />
                   </div>
               </div>
               <button type="submit" className="mt-6 bg-forest text-white px-6 py-2 rounded font-bold shadow-lg hover:bg-accent">Save Article</button>
           </form>
       ) : (
           <div className="overflow-x-auto">
               <table className="w-full text-left border-collapse">
                   <thead>
                       <tr className="border-b border-gray-200 text-xs text-gray-500 uppercase">
                           <th className="py-3 font-bold">Title</th>
                           <th className="py-3 font-bold">Author</th>
                           <th className="py-3 font-bold">Status</th>
                           <th className="py-3 font-bold">Date</th>
                           <th className="py-3 font-bold text-right">Actions</th>
                       </tr>
                   </thead>
                   <tbody>
                       {articles.map(article => (
                           <tr key={article.id} className="border-b border-gray-100 hover:bg-gray-50 text-sm">
                               <td className="py-3 pr-4 font-medium text-gray-900">{article.title}</td>
                               <td className="py-3 text-gray-600">{article.author}</td>
                               <td className="py-3"><StatusBadge status={article.status} /></td>
                               <td className="py-3 text-gray-500">{new Date(article.date).toLocaleDateString()}</td>
                               <td className="py-3 text-right space-x-2">
                                   <button onClick={() => handleEdit(article)} className="text-blue-600 font-bold hover:underline">Edit</button>
                                   <button onClick={() => requestDelete('article', article.id)} className="text-red-500 font-bold hover:underline">Delete</button>
                               </td>
                           </tr>
                       ))}
                   </tbody>
               </table>
           </div>
       )}
    </div>
  );

  const renderIssues = () => (
      <div className="animate-fade-in bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-gray-800">Magazine Issues</h3>
              <button onClick={() => { resetForm(); setIsEditing(true); }} className="bg-forest text-white px-4 py-2 rounded-lg text-sm font-bold shadow-md hover:bg-accent flex items-center">
                  <Plus size={16} className="mr-2" /> New Issue
              </button>
          </div>
          {isEditing ? (
              <form onSubmit={handleSubmit} className="bg-gray-50 p-6 rounded-lg mb-6 border border-gray-200">
                  <div className="flex justify-between mb-4"><h4 className="font-bold">Add/Edit Issue</h4><button type="button" onClick={() => setIsEditing(false)}><X size={16}/></button></div>
                  <div className="grid grid-cols-2 gap-4">
                      <div className="col-span-2">
                          <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Issue Title</label>
                          <input type="text" value={formData.title || ''} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full p-2 border rounded bg-white text-gray-900" required />
                      </div>
                      <div>
                          <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Month</label>
                          <select value={formData.month || 'January'} onChange={e => setFormData({...formData, month: e.target.value})} className="w-full p-2 border rounded bg-white text-gray-900">
                              {['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'].map(m => <option key={m}>{m}</option>)}
                          </select>
                      </div>
                      <div>
                          <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Year</label>
                          <input type="number" value={formData.year || new Date().getFullYear()} onChange={e => setFormData({...formData, year: parseInt(e.target.value)})} className="w-full p-2 border rounded bg-white text-gray-900" />
                      </div>
                      <div>
                          <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Issue Number</label>
                          <input type="text" value={formData.issueNumber || ''} onChange={e => setFormData({...formData, issueNumber: e.target.value})} className="w-full p-2 border rounded bg-white text-gray-900" />
                      </div>
                      <div className="col-span-2">
                          <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Description</label>
                          <textarea value={formData.description || ''} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full p-2 border rounded bg-white text-gray-900" rows={2} />
                      </div>
                      <div className="col-span-2">
                          <FileUpload 
                              label="Cover Image"
                              value={formData.coverUrl}
                              onUpload={(url) => setFormData({...formData, coverUrl: url})}
                              accept="image/*"
                          />
                      </div>
                      <div className="col-span-2">
                           <FileUpload 
                              label="PDF File (Full Magazine)"
                              value={formData.pdfUrl}
                              onUpload={(url) => setFormData({...formData, pdfUrl: url})}
                              accept="application/pdf"
                              type="file"
                          />
                      </div>
                      <div className="col-span-2 border-t pt-4 mt-2">
                          <PublishControls 
                              status={formData.status}
                              scheduledFor={formData.scheduledFor}
                              onStatusChange={(s) => setFormData({...formData, status: s})}
                              onScheduleChange={(d) => setFormData({...formData, scheduledFor: d})}
                              canPublish={canPublish}
                          />
                      </div>
                  </div>
                  <button type="submit" className="mt-6 bg-forest text-white px-6 py-2 rounded font-bold shadow-lg hover:bg-accent">Save Issue</button>
              </form>
          ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {issues.map(issue => (
                      <div key={issue.id} className="border border-gray-200 rounded-lg p-4 flex gap-4 bg-white items-center">
                          <img src={issue.coverUrl} className="w-16 h-20 object-cover bg-gray-100 rounded" />
                          <div className="flex-1">
                              <h4 className="font-bold text-gray-900">{issue.title}</h4>
                              <p className="text-xs text-gray-500 mb-2">{issue.month} {issue.year} • Vol {issue.issueNumber}</p>
                              <StatusBadge status={issue.status} />
                          </div>
                          <div className="flex flex-col gap-2">
                              <button onClick={() => handleEdit(issue)} className="text-blue-600 text-xs font-bold hover:underline">Edit</button>
                              <button onClick={() => requestDelete('issue', issue.id)} className="text-red-500 text-xs font-bold hover:underline">Delete</button>
                          </div>
                      </div>
                  ))}
              </div>
          )}
      </div>
  );

  const renderVideos = () => (
      <div className="animate-fade-in bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-gray-800">Video Library</h3>
              <button onClick={() => { resetForm(); setIsEditing(true); }} className="bg-forest text-white px-4 py-2 rounded-lg text-sm font-bold shadow-md hover:bg-accent flex items-center">
                  <Plus size={16} className="mr-2" /> New Video
              </button>
          </div>
          {isEditing ? (
              <form onSubmit={handleSubmit} className="bg-gray-50 p-6 rounded-lg mb-6 border border-gray-200">
                  <div className="flex justify-between mb-4"><h4 className="font-bold">Add/Edit Video</h4><button type="button" onClick={() => setIsEditing(false)}><X size={16}/></button></div>
                  <div className="grid grid-cols-2 gap-4">
                      <div className="col-span-2">
                          <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Title</label>
                          <input type="text" value={formData.title || ''} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full p-2 border rounded bg-white text-gray-900" required />
                      </div>
                      <div className="col-span-2">
                          <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Description</label>
                          <textarea value={formData.description || ''} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full p-2 border rounded bg-white text-gray-900" rows={2} />
                      </div>
                      <div>
                          <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Duration</label>
                          <input type="text" value={formData.duration || ''} onChange={e => setFormData({...formData, duration: e.target.value})} className="w-full p-2 border rounded bg-white text-gray-900" placeholder="e.g. 10:24" />
                      </div>
                      <div>
                          <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Category</label>
                          <input type="text" value={formData.category || ''} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full p-2 border rounded bg-white text-gray-900" />
                      </div>
                      <div className="col-span-2">
                           <FileUpload 
                              label="Video File or URL"
                              value={formData.videoUrl}
                              onUpload={(url) => setFormData({...formData, videoUrl: url})}
                              accept="video/*"
                              type="video"
                          />
                          {/* Fallback text input for manual URL */}
                           <input type="text" value={formData.videoUrl || ''} onChange={e => setFormData({...formData, videoUrl: e.target.value})} className="w-full p-2 border rounded bg-white text-gray-900 mt-2 text-xs" placeholder="Or paste video URL directly" />
                      </div>
                      <div className="col-span-2">
                           <FileUpload 
                              label="Thumbnail Image"
                              value={formData.thumbnailUrl}
                              onUpload={(url) => setFormData({...formData, thumbnailUrl: url})}
                              accept="image/*"
                          />
                      </div>
                      <div className="col-span-2 border-t pt-4 mt-2">
                          <PublishControls 
                              status={formData.status}
                              scheduledFor={formData.scheduledFor}
                              onStatusChange={(s) => setFormData({...formData, status: s})}
                              onScheduleChange={(d) => setFormData({...formData, scheduledFor: d})}
                              canPublish={canPublish}
                          />
                      </div>
                  </div>
                  <button type="submit" className="mt-6 bg-forest text-white px-6 py-2 rounded font-bold shadow-lg hover:bg-accent">Save Video</button>
              </form>
          ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {videos.map(video => (
                      <div key={video.id} className="border border-gray-200 rounded-lg overflow-hidden bg-white">
                          <div className="aspect-video bg-gray-100 relative">
                              <img src={video.thumbnailUrl} className="w-full h-full object-cover" />
                              <div className="absolute top-2 right-2 bg-black/50 text-white text-[10px] px-2 py-1 rounded">{video.duration}</div>
                          </div>
                          <div className="p-4">
                              <h4 className="font-bold text-gray-900 mb-1 truncate">{video.title}</h4>
                              <div className="flex justify-between items-center mt-4">
                                  <StatusBadge status={video.status} />
                                  <div className="flex gap-3">
                                      <button onClick={() => handleEdit(video)} className="text-blue-600"><Edit size={16}/></button>
                                      <button onClick={() => requestDelete('video', video.id)} className="text-red-500"><Trash size={16}/></button>
                                  </div>
                              </div>
                          </div>
                      </div>
                  ))}
              </div>
          )}
      </div>
  );

  const renderEvents = () => (
      <div className="animate-fade-in bg-white rounded-xl shadow-sm border border-gray-100 p-6">
           <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-gray-800">Events</h3>
              <button onClick={() => { resetForm(); setIsEditing(true); }} className="bg-forest text-white px-4 py-2 rounded-lg text-sm font-bold shadow-md hover:bg-accent flex items-center">
                  <Plus size={16} className="mr-2" /> New Event
              </button>
          </div>
          {isEditing ? (
              <form onSubmit={handleSubmit} className="bg-gray-50 p-6 rounded-lg mb-6 border border-gray-200">
                   <div className="flex justify-between mb-4"><h4 className="font-bold">Add/Edit Event</h4><button type="button" onClick={() => setIsEditing(false)}><X size={16}/></button></div>
                   <div className="grid grid-cols-2 gap-4">
                       <div className="col-span-2">
                          <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Event Title</label>
                          <input type="text" value={formData.title || ''} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full p-2 border rounded bg-white text-gray-900" required />
                       </div>
                       <div>
                          <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Date & Time</label>
                          <input type="text" value={formData.date || ''} onChange={e => setFormData({...formData, date: e.target.value})} className="w-full p-2 border rounded bg-white text-gray-900" placeholder="e.g. Oct 20, 2023 - 7PM" />
                       </div>
                       <div>
                          <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Location</label>
                          <input type="text" value={formData.location || ''} onChange={e => setFormData({...formData, location: e.target.value})} className="w-full p-2 border rounded bg-white text-gray-900" />
                       </div>
                       <div className="col-span-2">
                          <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Description</label>
                          <textarea value={formData.description || ''} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full p-2 border rounded bg-white text-gray-900" rows={2} />
                       </div>
                       <div className="col-span-2">
                           <FileUpload 
                              label="Event Image"
                              value={formData.imageUrl}
                              onUpload={(url) => setFormData({...formData, imageUrl: url})}
                              accept="image/*"
                          />
                       </div>
                       <div className="col-span-2">
                          <label className="block text-xs font-bold uppercase text-gray-500 mb-1">RSVP Link</label>
                          <input type="text" value={formData.rsvpLink || ''} onChange={e => setFormData({...formData, rsvpLink: e.target.value})} className="w-full p-2 border rounded bg-white text-gray-900" />
                       </div>
                   </div>
                   <button type="submit" className="mt-6 bg-forest text-white px-6 py-2 rounded font-bold shadow-lg hover:bg-accent">Save Event</button>
              </form>
          ) : (
              <div className="space-y-4">
                  {events.map(event => (
                      <div key={event.id} className="flex flex-col md:flex-row gap-4 border border-gray-200 rounded-lg p-4 bg-white items-center">
                          <img src={event.imageUrl} className="w-24 h-24 object-cover rounded bg-gray-100" />
                          <div className="flex-1">
                              <h4 className="font-bold text-gray-900">{event.title}</h4>
                              <p className="text-sm text-gray-600">{event.date} • {event.location}</p>
                              <p className="text-xs text-gray-500 mt-2 line-clamp-2">{event.description}</p>
                          </div>
                          <div className="flex flex-col gap-2">
                              <button onClick={() => handleEdit(event)} className="text-blue-600 text-xs font-bold hover:underline">Edit</button>
                              <button onClick={() => requestDelete('event', event.id)} className="text-red-500 text-xs font-bold hover:underline">Delete</button>
                          </div>
                      </div>
                  ))}
              </div>
          )}
      </div>
  );

  const renderUsers = () => (
      <div className="animate-fade-in bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-gray-800">User Management</h3>
              <div className="flex gap-2">
                 <input type="text" placeholder="Search users..." className="p-2 border rounded text-sm bg-gray-50" />
              </div>
          </div>
          <div className="overflow-x-auto">
               <table className="w-full text-left border-collapse">
                   <thead>
                       <tr className="border-b border-gray-200 text-xs text-gray-500 uppercase">
                           <th className="py-3 font-bold">User</th>
                           <th className="py-3 font-bold">Role</th>
                           <th className="py-3 font-bold">Subscription</th>
                           <th className="py-3 font-bold">Status</th>
                           <th className="py-3 font-bold text-right">Actions</th>
                       </tr>
                   </thead>
                   <tbody>
                       {users.map(user => (
                           <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50 text-sm">
                               <td className="py-3 pr-4">
                                   <div className="flex items-center gap-3">
                                       <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center font-bold text-gray-500 text-xs">
                                           {user.name.charAt(0)}
                                       </div>
                                       <div>
                                           <div className="font-bold text-gray-900">{user.name}</div>
                                           <div className="text-xs text-gray-500">{user.email}</div>
                                       </div>
                                   </div>
                               </td>
                               <td className="py-3"><RoleBadge role={user.role} /></td>
                               <td className="py-3">
                                   {user.subscriptionActive ? (
                                       <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full border border-green-100">
                                           {user.subscriptionPlan === 'monthly' ? 'Padi' : 'Chairman'}
                                       </span>
                                   ) : (
                                       <span className="text-xs text-gray-400">Free</span>
                                   )}
                               </td>
                               <td className="py-3"><StatusBadge status={user.status} /></td>
                               <td className="py-3 text-right">
                                   <button onClick={() => { setFormData(user); setEditingId(user.id); setIsEditing(true); }} className="text-blue-600 font-bold hover:underline text-xs">Manage</button>
                               </td>
                           </tr>
                       ))}
                   </tbody>
               </table>
          </div>

          {isEditing && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                  <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-md">
                      <div className="flex justify-between items-center mb-6">
                          <h4 className="font-bold text-lg">Edit User</h4>
                          <button type="button" onClick={() => setIsEditing(false)}><X size={20}/></button>
                      </div>
                      <div className="space-y-4">
                          <div>
                              <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Name</label>
                              <input type="text" value={formData.name || ''} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full p-2 border rounded bg-white text-gray-900" />
                          </div>
                          <div>
                              <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Email</label>
                              <input type="text" value={formData.email || ''} disabled className="w-full p-2 border rounded bg-gray-100 text-gray-500 cursor-not-allowed" />
                          </div>
                          <div>
                              <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Role</label>
                              <select value={formData.role || 'writer'} onChange={e => setFormData({...formData, role: e.target.value})} className="w-full p-2 border rounded bg-white text-gray-900">
                                  <option value="writer">Writer</option>
                                  <option value="editor">Editor</option>
                                  <option value="editor_chief">Editor in Chief</option>
                                  <option value="media_manager">Media Manager</option>
                                  <option value="ads_manager">Ads Manager</option>
                                  <option value="admin">Admin</option>
                              </select>
                          </div>
                          <div>
                               <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Account Status</label>
                               <select value={formData.status || 'active'} onChange={e => setFormData({...formData, status: e.target.value})} className="w-full p-2 border rounded bg-white text-gray-900">
                                  <option value="active">Active</option>
                                  <option value="suspended">Suspended</option>
                              </select>
                          </div>
                          <div className="border-t pt-4">
                              <h5 className="font-bold text-xs uppercase mb-2">Subscription Override</h5>
                              <div className="flex items-center gap-4">
                                  <label className="flex items-center"><input type="checkbox" checked={formData.subscriptionActive || false} onChange={e => setFormData({...formData, subscriptionActive: e.target.checked})} className="mr-2"/> Active</label>
                                  <select value={formData.subscriptionPlan || 'monthly'} onChange={e => setFormData({...formData, subscriptionPlan: e.target.value})} className="p-1 border rounded text-sm bg-white text-gray-900">
                                      <option value="monthly">Monthly</option>
                                      <option value="annual">Annual</option>
                                  </select>
                              </div>
                          </div>
                      </div>
                      <button type="submit" className="w-full mt-6 bg-forest text-white py-3 rounded font-bold hover:bg-accent">Update User</button>
                  </form>
              </div>
          )}
      </div>
  );

  const renderAds = () => (
      <div className="animate-fade-in bg-white rounded-xl shadow-sm border border-gray-100 p-6">
           <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-gray-800">Ad Campaigns</h3>
              <button onClick={() => { resetForm(); setIsEditing(true); }} className="bg-forest text-white px-4 py-2 rounded-lg text-sm font-bold shadow-md hover:bg-accent flex items-center">
                  <Plus size={16} className="mr-2" /> New Ad
              </button>
          </div>
          {isEditing ? (
              <form onSubmit={handleSubmit} className="bg-gray-50 p-6 rounded-lg mb-6 border border-gray-200">
                   <div className="flex justify-between mb-4"><h4 className="font-bold">Add/Edit Ad</h4><button type="button" onClick={() => setIsEditing(false)}><X size={16}/></button></div>
                   <div className="grid grid-cols-2 gap-4">
                       <div className="col-span-2">
                           <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Campaign Name</label>
                           <input type="text" value={formData.name || ''} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full p-2 border rounded bg-white text-gray-900" required />
                       </div>
                       <div>
                           <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Target URL</label>
                           <input type="text" value={formData.targetUrl || ''} onChange={e => setFormData({...formData, targetUrl: e.target.value})} className="w-full p-2 border rounded bg-white text-gray-900" />
                       </div>
                       <div>
                           <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Placement</label>
                           <select value={formData.placement || 'sidebar'} onChange={e => setFormData({...formData, placement: e.target.value})} className="w-full p-2 border rounded bg-white text-gray-900">
                               <option value="header_banner">Header Banner</option>
                               <option value="sidebar">Sidebar</option>
                               <option value="article_inline">Article Inline</option>
                               <option value="footer">Footer</option>
                           </select>
                       </div>
                       <div className="col-span-2">
                           <FileUpload 
                              label="Ad Creative (Image)"
                              value={formData.imageUrl}
                              onUpload={(url) => setFormData({...formData, imageUrl: url})}
                              accept="image/*"
                          />
                       </div>
                       <div className="col-span-2">
                           <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Status</label>
                           <select value={formData.status || 'active'} onChange={e => setFormData({...formData, status: e.target.value})} className="w-full p-2 border rounded bg-white text-gray-900">
                               <option value="active">Active</option>
                               <option value="paused">Paused</option>
                           </select>
                       </div>
                   </div>
                   <button type="submit" className="mt-6 bg-forest text-white px-6 py-2 rounded font-bold shadow-lg hover:bg-accent">Save Ad</button>
              </form>
          ) : (
              <div className="space-y-4">
                  {ads.map(ad => (
                      <div key={ad.id} className="border border-gray-200 rounded-lg p-4 flex gap-4 bg-white items-center">
                           <img src={ad.imageUrl} className="h-16 w-32 object-contain bg-gray-50 border" />
                           <div className="flex-1">
                               <h4 className="font-bold text-gray-900">{ad.name}</h4>
                               <div className="flex gap-4 text-xs text-gray-500 mt-1">
                                   <span>Placement: <strong className="capitalize">{ad.placement.replace('_', ' ')}</strong></span>
                                   <span>Impressions: <strong>{ad.impressions}</strong></span>
                                   <span>Clicks: <strong>{ad.clicks}</strong></span>
                               </div>
                           </div>
                           <div className="flex flex-col gap-2 items-end">
                               <StatusBadge status={ad.status} />
                               <div className="flex gap-2">
                                   <button onClick={() => handleEdit(ad)} className="text-blue-600 text-xs font-bold hover:underline">Edit</button>
                                   <button onClick={() => requestDelete('ad', ad.id)} className="text-red-500 text-xs font-bold hover:underline">Delete</button>
                               </div>
                           </div>
                      </div>
                  ))}
              </div>
          )}
      </div>
  );

  const renderMedia = () => (
      <div className="animate-fade-in bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex justify-between items-center mb-6">
               <h3 className="font-bold text-gray-800">Media Library</h3>
               <label className="bg-forest text-white px-4 py-2 rounded-lg text-sm font-bold shadow-md hover:bg-accent flex items-center cursor-pointer">
                   <Upload size={16} className="mr-2" /> Upload New
                   <input type="file" className="hidden" onChange={(e) => {
                       const file = e.target.files?.[0];
                       if (file) {
                           api.uploadFile(file).then(url => {
                               if (url) {
                                   let type: 'image' | 'video' | 'pdf' = 'pdf';
                                   if (file.type.startsWith('image/')) type = 'image';
                                   else if (file.type.startsWith('video/')) type = 'video';
                                   
                                   const newItem: MediaItem = {
                                       id: crypto.randomUUID(),
                                       name: file.name,
                                       url,
                                       type,
                                       size: (file.size / 1024 / 1024).toFixed(2) + ' MB',
                                       uploadDate: new Date().toISOString()
                                   };
                                   onUploadMedia(newItem);
                               }
                           });
                       }
                   }} />
               </label>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
               {media.map(item => (
                   <div key={item.id} className="relative group border rounded-lg overflow-hidden bg-gray-50">
                       <div className="aspect-square flex items-center justify-center">
                           {item.type === 'image' ? (
                               <img src={item.url} className="w-full h-full object-cover" />
                           ) : (
                               <FileText size={48} className="text-gray-300" />
                           )}
                       </div>
                       <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2 p-2">
                            <span className="text-xs text-white truncate w-full text-center">{item.name}</span>
                            <div className="flex gap-2">
                                <button onClick={() => { navigator.clipboard.writeText(item.url); alert('Copied URL'); }} className="p-1 bg-white rounded-full text-gray-800"><Link size={16}/></button>
                                <button onClick={() => requestDelete('media', item.id)} className="p-1 bg-red-500 rounded-full text-white"><Trash size={16}/></button>
                            </div>
                       </div>
                   </div>
               ))}
          </div>
      </div>
  );

  const renderHomepageConfig = () => (
      <div className="animate-fade-in bg-white rounded-xl shadow-sm border border-gray-100 p-8">
            <h3 className="font-bold text-gray-800 mb-6 border-b pb-4">Homepage Layout</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Hero Article</label>
                    <select 
                        value={formData.heroArticleId || ''} 
                        onChange={e => setFormData({...formData,heroArticleId: e.target.value})}
                        className="w-full p-2 border rounded bg-white text-gray-900"
                    >
                        <option value="">Select an Article</option>
                        {articles.map(a => <option key={a.id} value={a.id}>{a.title}</option>)}
                    </select>
                </div>
                
                <div>
                    <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Featured Articles (Top 3)</label>
                    <div className="grid grid-cols-1 gap-2 border p-2 rounded max-h-48 overflow-y-auto">
                        {articles.map(a => (
                            <label key={a.id} className="flex items-center space-x-2">
                                <input 
                                    type="checkbox" 
                                    checked={formData.featuredArticleIds?.includes(a.id) || false}
                                    onChange={e => {
                                        const ids = formData.featuredArticleIds || [];
                                        if (e.target.checked) setFormData({...formData, featuredArticleIds: [...ids, a.id]});
                                        else setFormData({...formData, featuredArticleIds: ids.filter((id:string) => id !== a.id)});
                                    }}
                                />
                                <span className="text-sm truncate">{a.title}</span>
                            </label>
                        ))}
                    </div>
                </div>

                <div>
                    <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Spotlight Articles</label>
                    <div className="grid grid-cols-1 gap-2 border p-2 rounded max-h-48 overflow-y-auto">
                        {articles.map(a => (
                            <label key={a.id} className="flex items-center space-x-2">
                                <input 
                                    type="checkbox" 
                                    checked={formData.spotlightArticleIds?.includes(a.id) || false}
                                    onChange={e => {
                                        const ids = formData.spotlightArticleIds || [];
                                        if (e.target.checked) setFormData({...formData, spotlightArticleIds: [...ids, a.id]});
                                        else setFormData({...formData, spotlightArticleIds: ids.filter((id:string) => id !== a.id)});
                                    }}
                                />
                                <span className="text-sm truncate">{a.title}</span>
                            </label>
                        ))}
                    </div>
                </div>

                <div className="flex items-center gap-4 border-t pt-4">
                     <label className="flex items-center space-x-2">
                        <input type="checkbox" checked={formData.showVideoSection || false} onChange={e => setFormData({...formData, showVideoSection: e.target.checked})} />
                        <span className="text-sm font-bold">Show Video Section</span>
                     </label>
                     <label className="flex items-center space-x-2">
                        <input type="checkbox" checked={formData.showAds || false} onChange={e => setFormData({...formData, showAds: e.target.checked})} />
                        <span className="text-sm font-bold">Show Ads</span>
                     </label>
                </div>

                <button type="submit" className="bg-forest text-white px-6 py-2 rounded font-bold shadow-lg hover:bg-accent">Save Layout</button>
            </form>
      </div>
  );

  // --- Main Render ---

  return (
    <div className="min-h-screen bg-gray-50 flex font-sans">
       {/* Sidebar */}
       <aside className={`fixed inset-y-0 left-0 z-30 w-64 bg-forest text-beige transform transition-transform duration-300 ease-in-out md:translate-x-0 md:static ${showMobileMenu ? 'translate-x-0' : '-translate-x-full'}`}>
           <div className="h-full flex flex-col">
               <div className="h-20 flex items-center px-6 border-b border-accent/20">
                   <span className="font-serif font-bold text-xl tracking-wider">PTI Admin</span>
               </div>
               <div className="flex-1 overflow-y-auto py-6 px-3 space-y-1">
                   <SidebarItem icon={LayoutDashboard} label="Dashboard" active={activeView === 'dashboard'} onClick={() => handleViewSwitch('dashboard')} />
                   
                   <div className="pt-4 pb-2 px-4 text-xs font-bold uppercase text-accent/70 tracking-widest">Content</div>
                   <SidebarItem icon={FileText} label="Articles" active={activeView === 'articles'} onClick={() => handleViewSwitch('articles')} count={articles.length} />
                   <SidebarItem icon={Book} label="Magazine Issues" active={activeView === 'issues'} onClick={() => handleViewSwitch('issues')} count={issues.length} />
                   <SidebarItem icon={Video} label="Videos" active={activeView === 'videos'} onClick={() => handleViewSwitch('videos')} count={videos.length} />
                   <SidebarItem icon={Calendar} label="Events" active={activeView === 'events'} onClick={() => handleViewSwitch('events')} count={events.length} />

                   <div className="pt-4 pb-2 px-4 text-xs font-bold uppercase text-accent/70 tracking-widest">System</div>
                   <SidebarItem icon={Send} label="Submissions" active={activeView === 'submissions'} onClick={() => handleViewSwitch('submissions')} count={submissions.length > 0 ? submissions.length : undefined} />
                   {canManageUsers && <SidebarItem icon={Users} label="Users" active={activeView === 'users'} onClick={() => handleViewSwitch('users')} count={users.length} />}
                   {canManageUsers && <SidebarItem icon={UserCog} label="Team" active={activeView === 'team'} onClick={() => handleViewSwitch('team')} count={teamMembers.length} />}
                   {canManageAds && <SidebarItem icon={DollarSign} label="Advertising" active={activeView === 'ads'} onClick={() => handleViewSwitch('ads')} count={ads.length} />}
                   {canManageMedia && <SidebarItem icon={ImageIcon} label="Media Library" active={activeView === 'media'} onClick={() => handleViewSwitch('media')} />}
                   
                   <div className="pt-4 pb-2 px-4 text-xs font-bold uppercase text-accent/70 tracking-widest">Configuration</div>
                   {canManageHomepage && <SidebarItem icon={Layout} label="Homepage Layout" active={activeView === 'homepage'} onClick={() => handleViewSwitch('homepage')} />}
                   <SidebarItem icon={Globe} label="SEO Settings" active={activeView === 'seo'} onClick={() => handleViewSwitch('seo')} />
                   <SidebarItem icon={Settings} label="Site Settings" active={activeView === 'settings'} onClick={() => handleViewSwitch('settings')} />
               </div>
               
               {/* Database Setup Link */}
               <div className="px-3 pb-2">
                   <SidebarItem icon={Database} label="Database Setup" active={activeView === 'database'} onClick={() => handleViewSwitch('database')} />
               </div>

               <div className="p-4 border-t border-accent/20">
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-bold uppercase tracking-widest opacity-60">Status</span>
                        <div className={`flex items-center gap-1.5 text-xs font-bold ${isDbConnected ? 'text-green-400' : 'text-gray-400'}`}>
                            <div className={`w-2 h-2 rounded-full ${isDbConnected ? 'bg-green-400 animate-pulse' : 'bg-gray-500'}`}></div>
                            {isDbConnected ? 'Connected' : 'Offline'}
                        </div>
                    </div>
                   <div className="flex items-center space-x-3 text-sm">
                       <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center font-bold">
                           {currentUser.name.charAt(0)}
                       </div>
                       <div>
                           <div className="font-bold">{currentUser.name}</div>
                           <div className="text-xs opacity-70 capitalize">{currentUser.role.replace('_', ' ')}</div>
                       </div>
                   </div>
               </div>
           </div>
       </aside>

       {/* Main Content */}
       <div className="flex-1 flex flex-col overflow-hidden h-screen">
            {/* Header */}
            <header className="bg-white h-16 border-b border-gray-200 flex items-center justify-between px-6 shadow-sm z-20">
                <div className="flex items-center">
                    <button onClick={() => setShowMobileMenu(!showMobileMenu)} className="md:hidden mr-4 text-gray-500">
                        <Menu size={24} />
                    </button>
                    <h1 className="text-xl font-bold text-gray-800 capitalize">{activeView.replace('_', ' ')}</h1>
                </div>
                <div className="flex items-center space-x-4">
                     <button className="p-2 text-gray-400 hover:text-gray-600 relative">
                         <Bell size={20} />
                         <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                     </button>
                     <button className="p-2 text-gray-400 hover:text-gray-600"><Search size={20} /></button>
                </div>
            </header>

            {/* Quick Content Switcher */}
            {['articles', 'issues', 'videos'].includes(activeView) && !isEditing && (
                 <div className="bg-gray-50 border-b border-gray-200 px-6 py-3 flex gap-4">
                     <button onClick={() => setActiveView('articles')} className={`text-sm font-bold px-3 py-1 rounded-full transition-colors ${activeView === 'articles' ? 'bg-forest text-white' : 'text-gray-500 hover:bg-gray-200'}`}>Articles</button>
                     <button onClick={() => setActiveView('issues')} className={`text-sm font-bold px-3 py-1 rounded-full transition-colors ${activeView === 'issues' ? 'bg-forest text-white' : 'text-gray-500 hover:bg-gray-200'}`}>Issues</button>
                     <button onClick={() => setActiveView('videos')} className={`text-sm font-bold px-3 py-1 rounded-full transition-colors ${activeView === 'videos' ? 'bg-forest text-white' : 'text-gray-500 hover:bg-gray-200'}`}>Videos</button>
                 </div>
            )}

            {/* Content Body */}
            <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-6">
                {activeView === 'dashboard' && renderDashboard()}
                {activeView === 'database' && renderDatabaseSetup()}
                {activeView === 'articles' && renderArticles()}
                {activeView === 'issues' && renderIssues()}
                {activeView === 'videos' && renderVideos()}
                {activeView === 'events' && renderEvents()}
                {activeView === 'users' && renderUsers()}
                {activeView === 'ads' && renderAds()}
                {activeView === 'media' && renderMedia()}
                {activeView === 'homepage' && renderHomepageConfig()}
                {activeView === 'settings' && renderSettings()}
                {activeView === 'seo' && renderSEOSettings()}
                {activeView === 'submissions' && renderSubmissions()}
                {activeView === 'team' && renderTeam()}
            </main>
       </div>

       {/* Delete Confirmation Modal */}
       {deleteTarget && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fade-in">
                <div className="bg-white rounded-xl shadow-2xl p-6 max-w-sm w-full mx-4">
                    <div className="text-center">
                        <div className="w-12 h-12 bg-red-100 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Trash size={24} />
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">Delete Item?</h3>
                        <p className="text-sm text-gray-500 mb-6">Are you sure you want to delete this item? This action cannot be undone.</p>
                        <div className="flex gap-3">
                            <button onClick={() => setDeleteTarget(null)} className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 font-bold rounded-lg hover:bg-gray-200">Cancel</button>
                            <button onClick={confirmDelete} className="flex-1 px-4 py-2 bg-red-500 text-white font-bold rounded-lg hover:bg-red-600">Delete</button>
                        </div>
                    </div>
                </div>
            </div>
       )}
    </div>
  );
};
