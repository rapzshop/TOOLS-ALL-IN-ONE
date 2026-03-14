import React, { useState } from 'react';
import { Routes, Route, Link, useNavigate, useLocation, useParams } from 'react-router-dom';
import { 
  LayoutGrid, 
  MessageSquare, 
  Download, 
  Search, 
  Image as ImageIcon, 
  Settings, 
  Menu, 
  X, 
  Zap,
  ExternalLink,
  ChevronRight,
  Sparkles,
  Type,
  Mic,
  FileText,
  Palette,
  QrCode,
  Video,
  Music
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Toaster, toast } from 'react-hot-toast';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { useLimits } from './hooks/useLimits';
import { API_CONFIG } from './config';
import { toolsService } from './services/api';

// Utility for tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Types ---

interface Tool {
  id: string;
  name: string;
  description: string;
  icon: any;
  color: string;
}

interface Category {
  id: string;
  name: string;
  icon: any;
  color: string;
  count: number;
}

// --- Components ---

const SidebarItem = ({ icon: Icon, label, to, active }: { icon: any, label: string, to: string, active: boolean, key?: any }) => (
  <Link
    to={to}
    className={cn(
      "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
      active 
        ? "bg-zinc-900 text-white shadow-lg shadow-black/20" 
        : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900"
    )}
  >
    <Icon size={20} className={cn("transition-transform duration-200", active ? "scale-110" : "group-hover:scale-110")} />
    <span className="font-medium text-sm">{label}</span>
    {active && (
      <motion.div 
        layoutId="active-pill"
        className="ml-auto w-1.5 h-1.5 rounded-full bg-emerald-500"
      />
    )}
  </Link>
);

const ToolCard = ({ title, description, icon: Icon, color, onClick }: { title: string, description: string, icon: any, color: string, onClick: () => void, key?: any }) => (
  <motion.button
    whileHover={{ y: -4 }}
    whileTap={{ scale: 0.98 }}
    onClick={onClick}
    className="flex flex-col items-start p-6 bg-white border border-zinc-100 rounded-2xl text-left hover:shadow-xl hover:shadow-zinc-200/50 transition-all duration-300 group relative overflow-hidden"
  >
    <div className={cn("p-3 rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300", color)}>
      <Icon size={24} className="text-white" />
    </div>
    <h3 className="font-bold text-zinc-900 mb-1">{title}</h3>
    <p className="text-sm text-zinc-500 line-clamp-2">{description}</p>
    <div className="mt-4 flex items-center text-xs font-semibold text-zinc-400 group-hover:text-zinc-900 transition-colors">
      Open Tool <ChevronRight size={14} className="ml-1" />
    </div>
  </motion.button>
);

// --- Pages ---

const Dashboard = () => {
  const navigate = useNavigate();
  const categories = [
    { id: 'chat', name: 'AI Chat & Text', icon: MessageSquare, color: 'bg-indigo-500', count: 10 },
    { id: 'canvas', name: 'Canvas & Graphics', icon: Palette, color: 'bg-rose-500', count: 7 },
    { id: 'download', name: 'Downloaders', icon: Download, color: 'bg-emerald-500', count: 19 },
    { id: 'search', name: 'Search Tools', icon: Search, color: 'bg-amber-500', count: 6 },
  ];

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-zinc-900 tracking-tight">Welcome to rxcrack x AI</h1>
        <p className="text-zinc-500 mt-2">All-in-one tools for your digital productivity.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((cat) => (
          <motion.button
            key={cat.id}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate(`/${cat.id}`)}
            className="p-6 bg-white border border-zinc-100 rounded-3xl text-left shadow-sm hover:shadow-md transition-all"
          >
            <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center mb-4", cat.color)}>
              <cat.icon className="text-white" size={24} />
            </div>
            <h3 className="font-bold text-zinc-900">{cat.name}</h3>
            <p className="text-sm text-zinc-500 mt-1">{cat.count} tools available</p>
          </motion.button>
        ))}
      </div>

      <section className="bg-zinc-900 rounded-3xl p-8 text-white relative overflow-hidden">
        <div className="relative z-10 max-w-lg">
          <h2 className="text-2xl font-bold mb-4">Need more limits?</h2>
          <p className="text-zinc-400 mb-6">Unlock unlimited access to all AI features by purchasing premium credits.</p>
          <a 
            href={`https://t.me/${API_CONFIG.TELEGRAM_ADMIN.replace('@', '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-600 rounded-xl font-bold transition-colors"
          >
            Contact Admin <ExternalLink size={18} />
          </a>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 blur-3xl rounded-full -mr-20 -mt-20" />
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-indigo-500/10 blur-2xl rounded-full mr-10 mb-10" />
      </section>
    </div>
  );
};

const ToolPage = ({ category, title, tools }: { category: string, title: string, tools: Tool[] }) => {
  const navigate = useNavigate();
  return (
    <div className="space-y-8">
      <header className="flex items-center gap-4">
        <button 
          onClick={() => navigate('/')}
          className="p-2 hover:bg-zinc-100 rounded-xl transition-colors"
        >
          <Menu size={20} />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">{title}</h1>
          <p className="text-sm text-zinc-500">Select a tool to get started</p>
        </div>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {tools.map((tool) => (
          <ToolCard
            key={tool.id}
            title={tool.name}
            description={tool.description}
            icon={tool.icon}
            color={tool.color}
            onClick={() => navigate(`/${category}/${tool.id}`)}
          />
        ))}
      </div>
    </div>
  );
};

const ToolRunner = () => {
  const { category, toolId } = useParams();
  const navigate = useNavigate();
  const { limits, consumeLimit } = useLimits();
  const [input, setInput] = useState('');
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleRun = async () => {
    if (!input.trim()) return toast.error('Please enter something');
    
    if (limits <= 0) {
      return toast.error('Limit reached! Please buy more credits.', {
        duration: 5000,
        icon: '⚡',
      });
    }

    setLoading(true);
    try {
      let data;
      if (toolId === 'chat') {
        data = await toolsService.chat(input);
      } else if (toolId === 'imagine') {
        data = await toolsService.imagine(input);
      } else {
        // Generic call for others
        data = await toolsService.callTool(category!, toolId!, { query: input });
      }
      
      consumeLimit();
      
      const isImage = toolId === 'imagine' || toolId === 'qrcode' || toolId === 'brat' || toolId === 'quotecard' || toolId === 'textposter';
      
      setResult({
        success: true,
        data: typeof data === 'object' ? JSON.stringify(data, null, 2) : data,
        isImage: isImage && (typeof data === 'string' && (data.startsWith('http') || data.startsWith('data:image'))),
        imageUrl: isImage ? data : null,
        timestamp: new Date().toISOString()
      });
      toast.success('Tool executed successfully!');
    } catch (error) {
      console.error(error);
      toast.error('Failed to execute tool. Check console for details.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-zinc-100 rounded-xl transition-colors"
          >
            <X size={20} />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-zinc-900 capitalize">{toolId?.replace(/-/g, ' ')}</h1>
            <p className="text-sm text-zinc-500">Category: {category}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-amber-50 text-amber-700 rounded-xl text-sm font-bold border border-amber-100">
          <Zap size={16} />
          {limits} Credits Left
        </div>
      </header>

      <div className="bg-white border border-zinc-100 rounded-3xl p-8 shadow-sm space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-bold text-zinc-500 uppercase tracking-wider">Input</label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Enter your ${toolId} request here...`}
            className="w-full h-32 p-4 bg-zinc-50 border border-zinc-100 rounded-2xl focus:ring-2 focus:ring-zinc-900 focus:border-transparent transition-all outline-none resize-none"
          />
        </div>

        <button
          onClick={handleRun}
          disabled={loading}
          className={cn(
            "w-full py-4 rounded-2xl font-bold text-white transition-all flex items-center justify-center gap-2",
            loading ? "bg-zinc-400 cursor-not-allowed" : "bg-zinc-900 hover:bg-black shadow-lg shadow-black/10"
          )}
        >
          {loading ? (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
            >
              <Sparkles size={20} />
            </motion.div>
          ) : (
            <>Run Tool <Zap size={18} /></>
          )}
        </button>
      </div>

      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-zinc-900 rounded-3xl p-8 text-white shadow-xl"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-lg">Result</h3>
              <div className="flex gap-2">
                {result.isImage && (
                  <a 
                    href={result.imageUrl} 
                    download={`result-${toolId}.png`}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                  >
                    <Download size={18} />
                  </a>
                )}
                <button 
                  onClick={() => {
                    navigator.clipboard.writeText(result.data);
                    toast.success('Copied to clipboard');
                  }}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                  <FileText size={18} />
                </button>
              </div>
            </div>
            
            {result.isImage ? (
              <div className="rounded-2xl overflow-hidden border border-white/10">
                <img 
                  src={result.imageUrl} 
                  alt="Generated content" 
                  className="w-full h-auto object-contain max-h-[500px]"
                  referrerPolicy="no-referrer"
                />
              </div>
            ) : (
              <div className="bg-white/5 rounded-2xl p-6 font-mono text-sm text-zinc-300 whitespace-pre-wrap overflow-x-auto">
                {result.data}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};


// --- Main App ---

export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { limits } = useLimits();
  const location = useLocation();

  const navItems = [
    { icon: LayoutGrid, label: 'Dashboard', to: '/' },
    { icon: MessageSquare, label: 'AI Chat', to: '/chat' },
    { icon: Palette, label: 'Canvas', to: '/canvas' },
    { icon: Download, label: 'Downloaders', to: '/download' },
    { icon: Search, label: 'Search', to: '/search' },
  ];

  const chatTools: Tool[] = [
    { id: 'chat', name: 'AI Chat', description: 'Chat with advanced AI assistant', icon: MessageSquare, color: 'bg-blue-500' },
    { id: 'grammar', name: 'Grammar Fixer', description: 'Fix grammar and spelling errors', icon: Type, color: 'bg-indigo-500' },
    { id: 'imagine', name: 'Imagine AI', description: 'Generate images from text prompts', icon: ImageIcon, color: 'bg-purple-500' },
    { id: 'paraphrase', name: 'Paraphrase', description: 'Rewrite text in different styles', icon: FileText, color: 'bg-violet-500' },
    { id: 'roast', name: 'AI Roast', description: 'Get a funny roast from AI', icon: Zap, color: 'bg-orange-500' },
    { id: 'summarize', name: 'Summarize', description: 'Shorten long texts into key points', icon: FileText, color: 'bg-emerald-500' },
    { id: 'translate', name: 'Translate', description: 'Translate text to any language', icon: Sparkles, color: 'bg-cyan-500' },
    { id: 'tts', name: 'Text to Speech', description: 'Convert text to natural voice', icon: Mic, color: 'bg-rose-500' },
  ];

  const canvasTools: Tool[] = [
    { id: 'base64', name: 'Base64 Tool', description: 'Encode/Decode Base64 strings', icon: FileText, color: 'bg-zinc-500' },
    { id: 'brat', name: 'Brat Generator', description: 'Create stylish text images', icon: Type, color: 'bg-lime-500' },
    { id: 'palette', name: 'Color Palette', description: 'Generate beautiful color schemes', icon: Palette, color: 'bg-pink-500' },
    { id: 'qrcode', name: 'QR Code', description: 'Generate QR codes for links/text', icon: QrCode, color: 'bg-black' },
    { id: 'quotecard', name: 'Quote Card', description: 'Turn quotes into beautiful images', icon: ImageIcon, color: 'bg-amber-500' },
    { id: 'textposter', name: 'Text Poster', description: 'Create posters from text', icon: FileText, color: 'bg-sky-500' },
    { id: 'watermark', name: 'Watermark', description: 'Add watermark to your images', icon: ImageIcon, color: 'bg-teal-500' },
  ];

  const downloadTools: Tool[] = [
    { id: 'tiktok', name: 'TikTok', description: 'Download TikTok videos without watermark', icon: Video, color: 'bg-black' },
    { id: 'instagram', name: 'Instagram', description: 'Download Reels, Posts, and Stories', icon: ImageIcon, color: 'bg-pink-600' },
    { id: 'facebook', name: 'Facebook', description: 'Download Facebook videos', icon: Video, color: 'bg-blue-600' },
    { id: 'ytmp3', name: 'YouTube MP3', description: 'Convert YouTube to high quality audio', icon: Music, color: 'bg-red-500' },
    { id: 'ytmp4', name: 'YouTube MP4', description: 'Download YouTube videos', icon: Video, color: 'bg-red-600' },
    { id: 'spotify', name: 'Spotify', description: 'Download Spotify tracks', icon: Music, color: 'bg-green-500' },
    { id: 'twitter', name: 'Twitter/X', description: 'Download Twitter videos', icon: Video, color: 'bg-zinc-900' },
  ];

  const searchTools: Tool[] = [
    { id: 'web', name: 'Web Search', description: 'Search the web for information', icon: Search, color: 'bg-blue-500' },
    { id: 'image', name: 'Image Search', description: 'Find images across the web', icon: ImageIcon, color: 'bg-purple-500' },
    { id: 'youtube', name: 'YouTube Search', description: 'Search for videos on YouTube', icon: Video, color: 'bg-red-500' },
    { id: 'lyrics', name: 'Lyrics Search', description: 'Find song lyrics easily', icon: Music, color: 'bg-pink-500' },
    { id: 'wiki', name: 'Wikipedia', description: 'Search Wikipedia articles', icon: FileText, color: 'bg-zinc-700' },
  ];

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex font-sans text-zinc-900">
      <Toaster position="top-right" />
      
      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 w-72 bg-white border-r border-zinc-100 z-50 transition-transform duration-300 lg:translate-x-0 lg:static",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="h-full flex flex-col p-6">
          <div className="flex items-center gap-3 mb-10 px-2">
            <div className="w-10 h-10 bg-zinc-900 rounded-xl flex items-center justify-center text-white">
              <Sparkles size={20} />
            </div>
            <div>
              <h2 className="font-bold text-sm tracking-tight">rxcrack x AI</h2>
              <p className="text-[10px] text-zinc-400 font-semibold uppercase tracking-widest">Tools All-in-One</p>
            </div>
          </div>

          <nav className="flex-1 space-y-1">
            {navItems.map((item) => (
              <SidebarItem 
                key={item.to} 
                icon={item.icon}
                label={item.label}
                to={item.to}
                active={location.pathname === item.to || (item.to !== '/' && location.pathname.startsWith(item.to))} 
              />
            ))}
          </nav>

          <div className="mt-auto space-y-4">
            <div className="p-4 bg-zinc-50 rounded-2xl border border-zinc-100">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Your Credits</span>
                <Zap size={14} className="text-amber-500 fill-amber-500" />
              </div>
              <div className="flex items-end gap-1">
                <span className="text-2xl font-bold">{limits}</span>
                <span className="text-xs text-zinc-400 mb-1 font-medium">/ unlimited</span>
              </div>
              <div className="mt-3 h-1.5 w-full bg-zinc-200 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min((limits / 50) * 100, 100)}%` }}
                  className="h-full bg-emerald-500"
                />
              </div>
            </div>
            
            <button className="w-full flex items-center justify-center gap-2 p-3 text-sm font-bold text-zinc-500 hover:text-zinc-900 transition-colors">
              <Settings size={18} />
              Settings
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white/80 backdrop-blur-md border-b border-zinc-100 flex items-center justify-between px-6 sticky top-0 z-30">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 hover:bg-zinc-100 rounded-xl lg:hidden transition-colors"
          >
            <Menu size={20} />
          </button>
          
          <div className="flex-1 lg:hidden text-center">
            <span className="font-bold text-sm">rxcrack x AI</span>
          </div>

          <div className="flex items-center gap-4 ml-auto">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-zinc-100 rounded-full text-xs font-bold text-zinc-500">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              System Online
            </div>
            <button className="w-8 h-8 rounded-full bg-zinc-200 overflow-hidden border-2 border-white shadow-sm">
              <img src="https://picsum.photos/seed/user/100/100" alt="User" referrerPolicy="no-referrer" />
            </button>
          </div>
        </header>

        {/* Scrollable Area */}
        <div className="flex-1 overflow-y-auto p-6 lg:p-10">
          <div className="max-w-6xl mx-auto">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/chat" element={<ToolPage category="chat" title="AI Chat & Text" tools={chatTools} />} />
              <Route path="/canvas" element={<ToolPage category="canvas" title="Canvas & Graphics" tools={canvasTools} />} />
              <Route path="/download" element={<ToolPage category="download" title="Downloaders" tools={downloadTools} />} />
              <Route path="/search" element={<ToolPage category="search" title="Search Tools" tools={searchTools} />} />
              
              <Route path="/:category/:toolId" element={<ToolRunner />} />
            </Routes>
          </div>
        </div>
      </main>
    </div>
  );
}
