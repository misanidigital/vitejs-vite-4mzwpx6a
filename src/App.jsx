import React, { useState, useEffect, useRef } from 'react';
import { 
  Gamepad2, Star, Trophy, Clock, Plus, Search, 
  ArrowLeft, CheckCircle2, XCircle, Save, Edit3, Trash2, LayoutDashboard, List,
  Upload, Link as LinkIcon, ImagePlus, X, Sparkles, Loader2, LogOut, Mail, Lock, Filter, ArrowUpDown, PlayCircle, BookmarkPlus, RotateCcw,
  Globe, User, Heart, MessageCircle, Share2, Award, ChevronRight, Send, PieChart, BookOpen
} from 'lucide-react';

// --- CONFIGURAÇÕES DO SUPABASE ---
const SUPABASE_URL = 'https://csqfwblnfxfskymptsax.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_ebd-vu8yF9VJGiEI2Y15UA_CPwX2kd4';

// --- CONFIGURAÇÕES E DADOS BASE ---
const PLATFORMS = ['PC', 'PlayStation', 'Xbox', 'Switch', 'Mobile'];

const GAME_DATABASE = [
  { title: 'THE LAST OF US | PARTE II', coverUrl: 'https://image.api.playstation.com/vulcan/img/rnd/202010/2217/ax0V5TYMax06oLzPU4yKGVdV.jpg' },
  { title: "ASTRO'S PLAYROOM", coverUrl: 'https://images.pushsquare.com/78e5d5ea9cba7/astros-playroom-cover.cover_large.jpg' },
  { title: 'DOOM', coverUrl: 'https://cdn.akamai.steamstatic.com/steam/apps/379720/library_600x900_2x.jpg' },
  { title: "PLAYERUNKNOWN'S BATTLEGROUNDS", coverUrl: 'https://cdn.akamai.steamstatic.com/steam/apps/578080/library_600x900_2x.jpg' },
  { title: 'GRAND THEFT AUTO V', coverUrl: 'https://cdn.akamai.steamstatic.com/steam/apps/271590/library_600x900_2x.jpg' },
  { title: 'RED DEAD REDEMPTION 2', coverUrl: 'https://cdn.akamai.steamstatic.com/steam/apps/1174180/library_600x900_2x.jpg' },
  { title: 'THE WITCHER 3: WILD HUNT', coverUrl: 'https://cdn.akamai.steamstatic.com/steam/apps/292030/library_600x900_2x.jpg' },
  { title: 'ELDEN RING', coverUrl: 'https://cdn.akamai.steamstatic.com/steam/apps/1245620/library_600x900_2x.jpg' },
  { title: 'GOD OF WAR', coverUrl: 'https://cdn.akamai.steamstatic.com/steam/apps/1593500/library_600x900_2x.jpg' },
  { title: 'CYBERPUNK 2077', coverUrl: 'https://cdn.akamai.steamstatic.com/steam/apps/1091500/library_600x900_2x.jpg' },
  { title: 'MINECRAFT', coverUrl: 'https://cdn.akamai.steamstatic.com/steam/apps/1941480/library_600x900_2x.jpg' },
  { title: 'BATTLETECH', coverUrl: 'https://cdn.akamai.steamstatic.com/steam/apps/637090/library_600x900_2x.jpg' },
  { title: 'DAYZ', coverUrl: 'https://cdn.akamai.steamstatic.com/steam/apps/221100/library_600x900_2x.jpg' },
  { title: 'EVE ONLINE', coverUrl: 'https://cdn.akamai.steamstatic.com/steam/apps/8500/library_600x900_2x.jpg' },
  { title: 'DEVIL MAY CRY 5', coverUrl: 'https://cdn.akamai.steamstatic.com/steam/apps/601150/library_600x900_2x.jpg' }
];

const CRITERIA_CATEGORIES = {
  "I. NARRATIVA E IMERSÃO": [
    "A história principal é marcante, envolve e emociona o jogador de verdade.",
    "Os diálogos são bem escritos ou a temática torna a experiência única.",
    "O jogo dosa bem ação, exploração, história e diversão sem cansar.",
    "Os cenários, documentos e coletáveis ajudam a contar a história.",
    "O enredo ou a proposta do jogo prende a atenção e te deixa curioso.",
    "O desfecho da jornada ou a conclusão dos objetivos é satisfatória."
  ],
  "II. JOGABILIDADE E COMBATE": [
    "Os comandos respondem imediatamente aos botões, sem atrasos.",
    "Golpes, tiros e impactos causam o dano e efeito esperados.",
    "A movimentação do personagem é fluida, ágil e precisa.",
    "A câmera automática funciona bem e não atrapalha a gameplay.",
    "Os inimigos são inteligentes, desafiadores e exigem estratégia.",
    "Dirigir, pilotar ou controlar veículos é fácil e fluido.",
    "O jogo ensina as regras e comandos de forma prática e rápida.",
    "Alternar entre armas, itens e poderes é rápido e dinâmico.",
    "O jogo é desafiador na medida certa, sem ser injusto ou apelativo.",
    "Combates e missões variadas evitam a repetição exaustiva.",
    "Existe boa variedade de mecânicas, habilidades ou combos.",
    "As mecânicas principais funcionam bem, sem erros ou bugs graves.",
    "O controle vibra e reage de forma imersiva a cada ação."
  ],
  "III. VISUAL E DESEMPENHO": [
    "O visual é único, muito bonito e com detalhes bem trabalhados.",
    "A iluminação, sombras e reflexos trazem realismo ao cenário.",
    "As animações e expressões dos personagens são realistas e fluidas.",
    "Há física realista em objetos e cenários durante as interações.",
    "O jogo roda de forma estável, sem quedas graves de desempenho.",
    "O jogo é livre de bugs visuais ou falhas graves na tela.",
    "A transição entre cenas da história e o gameplay é bem feita."
  ],
  "IV. ÁUDIO E INTERFACE": [
    "A dublagem é bem feita, com vozes coerentes e efeitos excelentes.",
    "Sons e efeitos têm alta fidelidade durante as interações.",
    "O som espacial permite notar a direção de passos, tiros e vozes.",
    "A trilha sonora é marcante e acompanha a emoção do jogo.",
    "Menus e informações na tela são organizados e fáceis de ler."
  ],
  "V. DESIGN E REPLAY": [
    "As missões principais são bem pensadas, criativas e variadas.",
    "Atividades e missões secundárias enriquecem o mundo do jogo.",
    "Os checkpoints são bem posicionados e evitam longos caminhos.",
    "O cenário e o mapa indicam de forma clara o próximo objetivo.",
    "A exploração do mundo recompensa o jogador com itens úteis.",
    "O jogo é marcante e traz inovações importantes para o gênero."
  ]
};

const TOTAL_CRITERIA = Object.values(CRITERIA_CATEGORIES).flat().length;

const getInitialCriteria = (defaultValue = 0) => {
  const criteria = {};
  Object.values(CRITERIA_CATEGORIES).flat().forEach((c, index) => {
    criteria[index] = defaultValue;
  });
  return criteria;
};

const calculateScore = (criteriaMap) => {
  if (!criteriaMap) return 0;
  const totalPoints = Object.values(criteriaMap).reduce((acc, val) => acc + val, 0);
  const maxPossible = TOTAL_CRITERIA * 2;
  return (totalPoints / maxPossible) * 10;
};

// --- FUNÇÃO AUXILIAR GLOBAL PARA TEMPO ---
const getTimeAgo = (dateStr, nowTime) => {
  if (!dateStr) return 'Recentemente';
  const past = new Date(dateStr).getTime();
  const seconds = Math.floor((nowTime - past) / 1000);
  if (seconds < 60) return `${Math.max(0, seconds)}s atrás`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m atrás`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h atrás`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d atrás`;
  const weeks = Math.floor(days / 7);
  if (weeks < 4) return `${weeks} sem atrás`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}m atrás`;
  return `${Math.floor(days / 365)}a atrás`;
};

const ScoreBadge = ({ score, className = "" }) => {
  const getScoreColor = (s) => {
    if (s >= 8) return "bg-emerald-500 text-emerald-950";
    if (s >= 5) return "bg-amber-400 text-amber-950";
    if (s > 0) return "bg-rose-500 text-rose-950";
    return "bg-slate-700 text-slate-400"; 
  };
  return (
    <div className={`flex items-center justify-center font-bold rounded-lg ${getScoreColor(score)} ${className}`}>
      {score.toFixed(1)}
    </div>
  );
};

const StarRating = ({ score }) => {
  const ratingToNearestHalf = Math.round(score) / 2;
  return (
    <div className="flex justify-center items-center gap-0.5 mt-2">
      {[1, 2, 3, 4, 5].map((star) => {
        if (ratingToNearestHalf >= star) {
          return <Star key={star} className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />;
        } else if (ratingToNearestHalf >= star - 0.5) {
          return (
            <div key={star} className="relative w-3.5 h-3.5">
              <Star className="absolute inset-0 w-3.5 h-3.5 text-slate-600" />
              <div className="absolute inset-0 overflow-hidden w-[50%]">
                <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
              </div>
            </div>
          );
        } else {
          return <Star key={star} className="w-3.5 h-3.5 text-slate-600" />;
        }
      })}
    </div>
  );
};

const PlatformBadge = ({ platform }) => {
  const colors = {
    PlayStation: "bg-blue-600 text-white border-blue-500",
    Xbox: "bg-green-600 text-white border-green-500",
    Switch: "bg-red-600 text-white border-red-500",
    PC: "bg-slate-700 text-white border-slate-600",
    Mobile: "bg-yellow-600 text-white border-yellow-500",
  };
  return (
    <span className={`text-[10px] sm:text-xs px-2 py-1 rounded-md font-semibold tracking-wide border ${colors[platform] || "bg-gray-600 text-white border-gray-500"}`}>
      {platform}
    </span>
  );
};

const MessageBox = ({ message, onClose }) => {
  if (!message) return null;
  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-[#1e293b] border border-slate-700 rounded-2xl p-6 max-w-sm w-full shadow-2xl animate-in zoom-in-95 duration-200">
        <h3 className="text-xl font-bold text-white mb-2">Aviso</h3>
        <p className="text-slate-400 mb-6 text-sm">{message}</p>
        <div className="flex justify-end">
          <button onClick={onClose} className="px-4 py-2 rounded-lg text-sm font-medium bg-indigo-600 hover:bg-indigo-500 text-white transition-colors">
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};

// COMPONENTE: Renderizador Elegante de Texto (Remove Emoji e formata título)
const renderPostContent = (content) => {
  if (!content) return null;
  const diaryMatch = content.match(/^(?:📖\s*)?(Registo no Diário de [^:]+:)\s*"?([\s\S]*?)"?$/);
  if (diaryMatch) {
     return (
        <div className="space-y-1 mb-2">
           <p className="text-indigo-400 font-bold text-sm drop-shadow-sm">{diaryMatch[1]}</p>
           <p className="text-slate-200 text-sm whitespace-pre-wrap leading-relaxed">{diaryMatch[2]}</p>
        </div>
     );
  }
  return <p className="text-slate-200 text-sm whitespace-pre-wrap leading-relaxed">{content}</p>;
};

// COMPONENTE: Botões de Interação Persistentes e Inteligentes (Apenas 1 Curtida permitida)
const ActionButtons = ({ item, type, user, onUpdateItem }) => {
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const likes = item.likes || [];
  const comments = item.comments || [];
  const hasLiked = user && likes.includes(user.id);

  const handleLike = async (e) => {
     e.stopPropagation();
     if(isProcessing || !user) return;
     if(hasLiked) return; // REGRA DA CURTIDA ÚNICA: Se já curtiu, não faz nada
     
     setIsProcessing(true);
     
     const isGame = type === 'review';
     const table = isGame ? 'games' : 'feed_posts';
     const newLikes = [...likes, user.id];
     
     const updatedItem = { ...item, likes: newLikes };
     onUpdateItem(updatedItem); 

     try {
        const { data: { session } } = await window.supabaseClient.auth.getSession();
        const token = session?.access_token || SUPABASE_ANON_KEY;
        await fetch(`${SUPABASE_URL}/rest/v1/${table}?id=eq.${item.id}`, {
           method: 'PATCH',
           headers: { 'apikey': SUPABASE_ANON_KEY, 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
           body: JSON.stringify({ likes: newLikes })
        });
     } catch(err) { console.error(err); }
     setIsProcessing(false);
  };

  const submitComment = async (e) => {
     if(e) e.stopPropagation();
     if(!commentText.trim() || isProcessing || !user) return;
     setIsProcessing(true);
     
     const isGame = type === 'review';
     const table = isGame ? 'games' : 'feed_posts';
     
     const newComment = {
        id: Date.now().toString(),
        user_id: user.id,
        author_name: user.user_metadata?.full_name || 'Gamer Registado',
        author_avatar: user.user_metadata?.avatar_url || `https://ui-avatars.com/api/?name=${user.email || 'G'}&background=0f172a&color=fff`,
        text: commentText,
        created_at: new Date().toISOString()
     };

     const newComments = [...comments, newComment];
     const updatedItem = { ...item, comments: newComments };
     onUpdateItem(updatedItem);
     setCommentText('');

     try {
        const { data: { session } } = await window.supabaseClient.auth.getSession();
        const token = session?.access_token || SUPABASE_ANON_KEY;
        await fetch(`${SUPABASE_URL}/rest/v1/${table}?id=eq.${item.id}`, {
           method: 'PATCH',
           headers: { 'apikey': SUPABASE_ANON_KEY, 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
           body: JSON.stringify({ comments: newComments })
        });
     } catch(err) { console.error(err); }
     setIsProcessing(false);
  };

  return (
     <div className="w-full">
         <div className="flex items-center gap-6 mt-4 pt-4 border-t border-slate-700/30 text-slate-400 w-full">
            <button onClick={handleLike} className={`flex items-center gap-2 transition-colors text-xs font-medium active:scale-95 ${hasLiked ? 'text-rose-500 cursor-default' : 'hover:text-rose-400 cursor-pointer'}`}>
               <Heart className={`w-4 h-4 transition-transform ${hasLiked ? 'fill-rose-500 scale-110' : ''}`}/>
               {likes.length > 0 ? `${likes.length} Curtidas` : 'Curtir'}
            </button>
            <button onClick={(e) => { e.stopPropagation(); setShowComments(!showComments); }} className={`flex items-center gap-2 transition-colors text-xs font-medium active:scale-95 cursor-pointer ${showComments ? 'text-indigo-400' : 'hover:text-indigo-400'}`}>
               <MessageCircle className="w-4 h-4"/>
               {comments.length > 0 ? `${comments.length} Comentários` : 'Comentar'}
            </button>
            <button onClick={(e) => { 
               e.stopPropagation(); 
               navigator.clipboard.writeText(window.location.href); 
               const btn = e.currentTarget; 
               const originalHtml = btn.innerHTML;
               btn.innerHTML = '<span class="text-emerald-400 flex items-center gap-2"><svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>Copiado!</span>';
               setTimeout(() => { btn.innerHTML = originalHtml; }, 2000);
            }} className="flex items-center gap-2 hover:text-emerald-400 transition-colors text-xs font-medium sm:ml-auto active:scale-95 cursor-pointer">
               <Share2 className="w-4 h-4"/> Partilhar
            </button>
         </div>
         
         {showComments && (
            <div className="mt-4 pt-4 border-t border-slate-700/30">
               <div className="space-y-3 mb-4 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
                  {comments.map(c => (
                     <div key={c.id} className="flex gap-3">
                        <img src={c.author_avatar} className="w-8 h-8 rounded-full border border-slate-700 object-cover" alt="" />
                        <div className="bg-[#0f172a] p-3 rounded-2xl rounded-tl-none text-sm text-slate-300 w-full border border-slate-700/50">
                           <div className="flex justify-between items-center mb-1">
                              <span className="font-bold text-white text-xs">{c.author_name}</span>
                              <span className="text-[10px] text-slate-500">{new Date(c.created_at).toLocaleDateString('pt-PT')}</span>
                           </div>
                           <p className="leading-relaxed">{c.text}</p>
                        </div>
                     </div>
                  ))}
                  {comments.length === 0 && <p className="text-xs text-slate-500 italic text-center py-2">Seja o primeiro a comentar!</p>}
               </div>
               <div className="flex gap-2 relative">
                  <input 
                     type="text" 
                     value={commentText} 
                     onChange={e => setCommentText(e.target.value)} 
                     onKeyDown={e => e.key === 'Enter' && submitComment(e)}
                     onClick={e => e.stopPropagation()}
                     placeholder="Escreva um comentário..." 
                     className="flex-1 bg-[#0f172a] border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500 transition-colors" 
                  />
                  <button onClick={(e) => { e.stopPropagation(); submitComment(); }} disabled={!commentText.trim() || isProcessing} className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:hover:bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-bold transition-all active:scale-95 cursor-pointer">
                     <Send className="w-4 h-4"/>
                  </button>
               </div>
            </div>
         )}
     </div>
  );
};

// Componente para expandir review longa
const ExpandableReview = ({ text, onView, item }) => {
  const [expanded, setExpanded] = useState(false);
  const limit = 200;
  if (!text) return <p className="text-slate-500 italic">Nenhuma análise escrita para este jogo.</p>;
  
  const isLong = text.length > limit;
  const displayText = expanded || !isLong ? text : text.slice(0, limit) + '...';

  return (
    <div className="relative z-10 flex flex-col h-full mt-3">
      <p className="text-slate-300 text-sm sm:text-base leading-relaxed whitespace-pre-wrap flex-grow">
        "{displayText}"
      </p>
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mt-4 pt-4 border-t border-slate-700/50 w-full">
         {isLong && (
           <button onClick={(e) => { e.stopPropagation(); setExpanded(!expanded); }} className="text-slate-400 hover:text-white text-sm font-medium transition-colors cursor-pointer">
             {expanded ? 'Mostrar menos' : 'Ler mais...'}
           </button>
         )}
         <button onClick={(e) => { e.stopPropagation(); onView(item); }} className="text-indigo-400 text-sm font-bold flex items-center gap-1 hover:text-indigo-300 sm:ml-auto w-full sm:w-auto justify-start sm:justify-end cursor-pointer">
           Ler Análise Completa <ChevronRight className="w-4 h-4"/>
         </button>
      </div>
    </div>
  );
};

// --- APP PRINCIPAL ---
export default function App() {
  const [user, setUser] = useState(undefined); 
  const [games, setGames] = useState([]);
  const [view, setView] = useState('dashboard');
  const [selectedGame, setSelectedGame] = useState(null);
  const [globalMessage, setGlobalMessage] = useState('');
  const [backlogActionGame, setBacklogActionGame] = useState(null);

  useEffect(() => {
    const initAuth = async () => {
      const supabase = window.supabaseClient;
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user || null);

      supabase.auth.onAuthStateChange((_event, session) => {
        setUser(session?.user || null);
      });
    };

    if (!window.supabase) {
      const script = document.createElement('script');
      script.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
      script.onload = () => {
        window.supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
        initAuth();
      };
      document.head.appendChild(script);
    } else if (!window.supabaseClient) {
      window.supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
      initAuth();
    } else {
      initAuth();
    }
  }, []);

  useEffect(() => {
    if (!user) return;

    const fetchGames = async () => {
      try {
        const { data: { session } } = await window.supabaseClient.auth.getSession();
        const token = session?.access_token || SUPABASE_ANON_KEY;

        const response = await fetch(`${SUPABASE_URL}/rest/v1/games?select=*&order=date.desc`, {
          headers: {
            'apikey': SUPABASE_ANON_KEY,
            'Authorization': `Bearer ${token}`
          }
        });
        if (!response.ok) throw new Error('Falha ao buscar dados');
        const data = await response.json();
        if (data) setGames(data);
      } catch (err) {
        console.error('Erro ao buscar jogos da base de dados:', err);
      }
    };

    fetchGames();
  }, [user, view]);

  const handleLogout = async () => {
    await window.supabaseClient.auth.signOut();
    setGames([]);
  };

  const handleSaveGame = async (gameData) => {
    try {
      const { data: { session } } = await window.supabaseClient.auth.getSession();
      const token = session?.access_token || SUPABASE_ANON_KEY;

      const { feedType, activityType, sortDate, ...cleanGameData } = gameData;
      const dataToSave = { ...cleanGameData, user_id: user.id };
      
      if (!dataToSave.isBacklog) {
         dataToSave.date = new Date().toISOString();
      } else if (!dataToSave.date) {
         dataToSave.date = new Date().toISOString();
      }

      if (dataToSave.isBacklog && dataToSave.backlogOrder === undefined) {
         const backlogCount = games.filter(g => g.isBacklog).length;
         dataToSave.backlogOrder = backlogCount;
      }

      const isExisting = games.some(g => g.id === dataToSave.id);
      
      const url = isExisting 
        ? `${SUPABASE_URL}/rest/v1/games?id=eq.${dataToSave.id}` 
        : `${SUPABASE_URL}/rest/v1/games`;
      
      const method = isExisting ? 'PATCH' : 'POST';

      const response = await fetch(url, {
        method: method,
        headers: {
          'apikey': SUPABASE_ANON_KEY,
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(dataToSave)
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw errorData;
      }

      if (!isExisting) {
        setGames([dataToSave, ...games]);
      } else {
        setGames(games.map(g => g.id === dataToSave.id ? dataToSave : g));
      }
      
      setView('dashboard');
    } catch (err) {
      console.error("Erro ao guardar no Supabase:", err);
      setGlobalMessage("Erro ao guardar na base de dados. Verifique as configurações e tente novamente.");
    }
  };

  const handleSaveDiaryEntry = async (gameToUpdate, entryText) => {
    try {
      const { data: { session } } = await window.supabaseClient.auth.getSession();
      const token = session?.access_token || SUPABASE_ANON_KEY;
      const isoDate = new Date().toISOString();

      const newEntry = {
        id: Date.now().toString(),
        text: entryText,
        date: isoDate
      };
      
      const updatedEntries = [newEntry, ...(gameToUpdate.diary_entries || [])];
      const updatedGame = { ...gameToUpdate, diary_entries: updatedEntries };

      // 1. Guarda no Jogo (Biblioteca)
      await fetch(`${SUPABASE_URL}/rest/v1/games?id=eq.${gameToUpdate.id}`, {
        method: 'PATCH',
        headers: {
          'apikey': SUPABASE_ANON_KEY,
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ diary_entries: updatedEntries })
      });

      // 2. Publica automaticamente no Feed Global
      const postData = {
         user_id: user.id,
         author_name: user.user_metadata?.full_name || 'Gamer Registado',
         author_avatar: user.user_metadata?.avatar_url || `https://ui-avatars.com/api/?name=${user.email || 'G'}&background=0f172a&color=fff`,
         content: `Registo no Diário de ${gameToUpdate.title}:\n\n"${entryText}"`,
         image_url: gameToUpdate.coverUrl 
      };

      await fetch(`${SUPABASE_URL}/rest/v1/feed_posts`, {
         method: 'POST',
         headers: {
            'apikey': SUPABASE_ANON_KEY,
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
            'Prefer': 'return=representation'
         },
         body: JSON.stringify(postData)
      });

      setGames(games.map(g => g.id === gameToUpdate.id ? updatedGame : g));
      setSelectedGame(updatedGame); 
    } catch (err) {
      console.error("Erro ao guardar diário:", err);
      setGlobalMessage("Ocorreu um erro ao tentar salvar a anotação no diário.");
    }
  };

  // Sincroniza Exclusão de Diário
  const syncDiaryDelete = async (gameId, entryId, entryText) => {
    try {
      const { data: { session } } = await window.supabaseClient.auth.getSession();
      const token = session?.access_token || SUPABASE_ANON_KEY;
      const gameToUpdate = games.find(g => g.id === gameId);
      if(!gameToUpdate) return;

      const updatedEntries = (gameToUpdate.diary_entries || []).filter(e => e.id !== entryId && e.text !== entryText);
      await fetch(`${SUPABASE_URL}/rest/v1/games?id=eq.${gameId}`, {
        method: 'PATCH',
        headers: { 'apikey': SUPABASE_ANON_KEY, 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ diary_entries: updatedEntries })
      });
      setGames(games.map(g => g.id === gameId ? { ...g, diary_entries: updatedEntries } : g));
      if(selectedGame && selectedGame.id === gameId) {
        setSelectedGame({ ...selectedGame, diary_entries: updatedEntries });
      }

      // Sync Feed
      const fetchPostsResponse = await fetch(`${SUPABASE_URL}/rest/v1/feed_posts?user_id=eq.${user.id}`, {
        headers: { 'apikey': SUPABASE_ANON_KEY, 'Authorization': `Bearer ${token}` }
      });
      const userPosts = await fetchPostsResponse.json();
      const postToMatch = userPosts.find(p => p.content.includes(entryText.trim()));
      if(postToMatch) {
         await fetch(`${SUPABASE_URL}/rest/v1/feed_posts?id=eq.${postToMatch.id}`, {
           method: 'DELETE',
           headers: { 'apikey': SUPABASE_ANON_KEY, 'Authorization': `Bearer ${token}` }
         });
      }
    } catch(err) { console.error(err); }
  };

  // Sincroniza Edição de Diário
  const syncDiaryEdit = async (gameId, entryId, oldText, newText) => {
    try {
      const { data: { session } } = await window.supabaseClient.auth.getSession();
      const token = session?.access_token || SUPABASE_ANON_KEY;
      const gameToUpdate = games.find(g => g.id === gameId);
      if(!gameToUpdate) return;

      const updatedEntries = (gameToUpdate.diary_entries || []).map(e => (e.id === entryId || e.text === oldText) ? { ...e, text: newText } : e);
      await fetch(`${SUPABASE_URL}/rest/v1/games?id=eq.${gameId}`, {
        method: 'PATCH',
        headers: { 'apikey': SUPABASE_ANON_KEY, 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ diary_entries: updatedEntries })
      });
      setGames(games.map(g => g.id === gameId ? { ...g, diary_entries: updatedEntries } : g));
      if(selectedGame && selectedGame.id === gameId) {
        setSelectedGame({ ...selectedGame, diary_entries: updatedEntries });
      }

      // Sync Feed
      const fetchPostsResponse = await fetch(`${SUPABASE_URL}/rest/v1/feed_posts?user_id=eq.${user.id}`, {
        headers: { 'apikey': SUPABASE_ANON_KEY, 'Authorization': `Bearer ${token}` }
      });
      const userPosts = await fetchPostsResponse.json();
      const postToMatch = userPosts.find(p => p.content.includes(oldText.trim()));
      if(postToMatch) {
         const updatedContent = `Registo no Diário de ${gameToUpdate.title}:\n\n"${newText}"`;
         await fetch(`${SUPABASE_URL}/rest/v1/feed_posts?id=eq.${postToMatch.id}`, {
           method: 'PATCH',
           headers: { 'apikey': SUPABASE_ANON_KEY, 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
           body: JSON.stringify({ content: updatedContent })
         });
      }
    } catch(err) { console.error(err); }
  };

  const handleDeleteGame = async (id) => {
    try {
      const { data: { session } } = await window.supabaseClient.auth.getSession();
      const token = session?.access_token || SUPABASE_ANON_KEY;

      await fetch(`${SUPABASE_URL}/rest/v1/games?id=eq.${id}`, {
        method: 'DELETE',
        headers: {
          'apikey': SUPABASE_ANON_KEY,
          'Authorization': `Bearer ${token}`
        }
      });
    } catch (err) {
      console.error("Erro ao eliminar no Supabase:", err);
    }
    
    setGames(games.filter(g => g.id !== id));
    if (view === 'details') setView('dashboard');
  };

  const handleTogglePlatform = async (game) => {
    const currentIndex = PLATFORMS.indexOf(game.platform);
    const nextIndex = (currentIndex + 1) % PLATFORMS.length;
    const newPlatform = PLATFORMS[nextIndex];
    
    const updatedGame = { ...game, platform: newPlatform };
    setGames(games.map(g => g.id === game.id ? updatedGame : g));

    try {
      const { data: { session } } = await window.supabaseClient.auth.getSession();
      const token = session?.access_token || SUPABASE_ANON_KEY;

      await fetch(`${SUPABASE_URL}/rest/v1/games?id=eq.${game.id}`, {
        method: 'PATCH',
        headers: {
          'apikey': SUPABASE_ANON_KEY,
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ platform: newPlatform })
      });
    } catch (err) {
      console.error("Erro ao alternar plataforma:", err);
      setGames(games.map(g => g.id === game.id ? game : g)); 
    }
  };

  const handleToggleBacklogStatus = async (game, currentBacklogList) => {
    const newStatus = game.backlogStatus === 'wantToPlay' ? 'playing' : 'wantToPlay';
    const reordered = [...currentBacklogList];
    
    const currentIndex = reordered.findIndex(g => g.id === game.id);
    const [toggledGame] = reordered.splice(currentIndex, 1);
    toggledGame.backlogStatus = newStatus;

    let insertIndex = 0;
    for (let i = 0; i < reordered.length; i++) {
       if (reordered[i].backlogStatus === 'playing') {
          insertIndex = i + 1;
       } else {
          break;
       }
    }
    reordered.splice(insertIndex, 0, toggledGame);

    const newGamesList = [...games];
    reordered.forEach((bg, index) => {
      const gameIdx = newGamesList.findIndex(g => g.id === bg.id);
      if (gameIdx > -1) {
        newGamesList[gameIdx] = { 
          ...newGamesList[gameIdx], 
          backlogStatus: bg.id === game.id ? newStatus : newGamesList[gameIdx].backlogStatus, 
          backlogOrder: index 
        };
      }
    });
    setGames(newGamesList);

    try {
      const { data: { session } } = await window.supabaseClient.auth.getSession();
      const token = session?.access_token || SUPABASE_ANON_KEY;

      await Promise.all(reordered.map((bg, index) =>
        fetch(`${SUPABASE_URL}/rest/v1/games?id=eq.${bg.id}`, {
          method: 'PATCH',
          headers: {
            'apikey': SUPABASE_ANON_KEY,
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(bg.id === game.id ? { backlogStatus: newStatus, backlogOrder: index } : { backlogOrder: index })
        })
      ));
    } catch (err) {
      console.error("Erro ao reordenar status:", err);
    }
  };

  const handleReorderBacklog = async (reorderedBacklog) => {
    const newGames = [...games];
    reorderedBacklog.forEach((bg, index) => {
      const gameIndex = newGames.findIndex(g => g.id === bg.id);
      if (gameIndex > -1) {
        newGames[gameIndex] = { ...newGames[gameIndex], backlogOrder: index };
      }
    });
    setGames(newGames);

    try {
      const { data: { session } } = await window.supabaseClient.auth.getSession();
      const token = session?.access_token || SUPABASE_ANON_KEY;

      await Promise.all(reorderedBacklog.map((bg, index) =>
        fetch(`${SUPABASE_URL}/rest/v1/games?id=eq.${bg.id}`, {
          method: 'PATCH',
          headers: {
            'apikey': SUPABASE_ANON_KEY,
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ backlogOrder: index })
        })
      ));
    } catch (err) {
      console.error("Erro ao guardar ordem:", err);
    }
  };

  if (user === undefined) {
    return (
      <div className="min-h-screen bg-[#0f172a] flex items-center justify-center">
        <Loader2 className="w-10 h-10 text-indigo-500 animate-spin" />
      </div>
    );
  }

  if (user === null) {
    return <LoginScreen />;
  }

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200 font-sans relative">
      <MessageBox message={globalMessage} onClose={() => setGlobalMessage('')} />
      
      {backlogActionGame && (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#1e293b] border border-slate-700 rounded-3xl p-6 sm:p-8 max-w-sm w-full shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex flex-col items-center text-center mb-6">
              <img src={backlogActionGame.coverUrl} className="w-20 h-28 object-cover rounded-lg shadow-lg border border-slate-600 mb-4" alt="Capa" />
              <h3 className="text-xl font-bold text-white mb-1 leading-tight">{backlogActionGame.title}</h3>
              <p className="text-slate-400 text-sm mt-1">O que deseja fazer com este jogo?</p>
            </div>
            <div className="flex flex-col gap-3">
              <button 
                onClick={() => { setSelectedGame(backlogActionGame); setBacklogActionGame(null); setView('diary'); }} 
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-indigo-500/20 active:scale-95"
              >
                <BookOpen className="w-5 h-5" /> Diário de Gameplay
              </button>
              <button 
                onClick={() => { setSelectedGame(backlogActionGame); setBacklogActionGame(null); setView('form'); }} 
                className="w-full bg-[#0f172a] border border-slate-700 hover:border-emerald-500/50 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-95"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-400" /> Avaliação Final
              </button>
              <button 
                onClick={() => setBacklogActionGame(null)} 
                className="mt-2 text-slate-500 hover:text-white text-sm font-medium transition-colors"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="h-16 w-full bg-[#0f172a] hidden md:block"></div>

      <nav className="bg-[#1e293b] border-y border-slate-700 relative z-50 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 cursor-pointer transition-transform hover:scale-105 active:scale-95" onClick={() => setView('dashboard')}>
              <div className="bg-indigo-500 p-2 rounded-lg pointer-events-none">
                <Gamepad2 className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-black tracking-tight text-white pointer-events-none hidden sm:block">GAMER<span className="text-indigo-400">OS</span></h1>
            </div>
            
            <div className="flex bg-[#0f172a] p-1 rounded-lg border border-slate-700/50">
              <button 
                type="button"
                onClick={() => setView('dashboard')}
                className={`px-4 py-1.5 rounded-md text-sm font-bold transition-all flex items-center gap-2 cursor-pointer ${view === 'dashboard' || view === 'form' || view === 'details' || view === 'backlogForm' || view === 'diary' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
              >
                <LayoutDashboard className="w-4 h-4" /> <span className="hidden md:inline">Biblioteca</span>
              </button>
              <button 
                type="button"
                onClick={() => setView('feed')}
                className={`px-4 py-1.5 rounded-md text-sm font-bold transition-all flex items-center gap-2 cursor-pointer ${view === 'feed' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
              >
                <Globe className="w-4 h-4" /> <span className="hidden md:inline">Feed Global</span>
              </button>
            </div>
          </div>
          
          <div className="flex items-center gap-4 flex-shrink-0">
            <button 
              onClick={() => setView('profile')}
              className={`hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-bold transition-all ${view === 'profile' ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
            >
              Meu Perfil <ChevronRight className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => setView('profile')}>
              <div className="hidden sm:block text-right">
                <p className="text-sm font-bold text-white leading-tight">{user.user_metadata?.full_name || 'Gamer'}</p>
                <p className="text-xs text-slate-400 leading-tight">{user.email}</p>
              </div>
              <img 
                src={user.user_metadata?.avatar_url || `https://ui-avatars.com/api/?name=${user.email}&background=4f46e5&color=fff`} 
                alt="Perfil" 
                className="w-10 h-10 rounded-full border-2 border-indigo-500 object-cover hover:scale-105 transition-transform"
              />
              <button onClick={(e) => { e.stopPropagation(); handleLogout(); }} className="ml-1 p-2 text-slate-400 hover:text-rose-400 transition-colors rounded-full hover:bg-rose-500/10" title="Sair da Conta">
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative">
        {view === 'dashboard' && (
          <Dashboard 
            games={games}
            onView={(game) => { setSelectedGame(game); setView('details'); }}
            onEvaluate={(game) => { setBacklogActionGame(game); }} 
            onToggleStatus={handleToggleBacklogStatus}
            onTogglePlatform={handleTogglePlatform}
            onAddLibrary={() => { setSelectedGame(null); setView('form'); }}
            onAddBacklog={() => { setSelectedGame(null); setView('backlogForm'); }}
            onReorderBacklog={handleReorderBacklog}
            calculateScore={calculateScore}
            onDeleteBacklog={handleDeleteGame}
          />
        )}
        {view === 'feed' && (
          <Feed 
            user={user}
            games={games} 
            setGames={setGames}
            calculateScore={calculateScore} 
            onView={(game) => { setSelectedGame(game); setView('details'); }} 
            onEdit={(game) => { setSelectedGame(game); setView('form'); }}
            onDelete={handleDeleteGame}
          />
        )}
        {view === 'profile' && (
          <UserProfile 
            user={user}
            games={games}
            setGames={setGames}
            calculateScore={calculateScore}
            onView={(game) => { setSelectedGame(game); setView('details'); }}
            onEdit={(game) => { setSelectedGame(game); setView('form'); }}
            onDelete={handleDeleteGame}
          />
        )}
        {view === 'form' && (
          <GameForm game={selectedGame} onSave={handleSaveGame} onCancel={() => setView('dashboard')} calculateScore={calculateScore} />
        )}
        {view === 'backlogForm' && (
          <BacklogForm game={selectedGame} onSave={handleSaveGame} onCancel={() => setView('dashboard')} />
        )}
        {view === 'details' && selectedGame && (
          <GameDetails 
            game={selectedGame} 
            score={calculateScore(selectedGame.criteria)} 
            onBack={() => setView('dashboard')} 
            onEdit={() => { setSelectedGame(selectedGame); setView('form'); }} 
            onDelete={() => handleDeleteGame(selectedGame.id)} 
          />
        )}
        {view === 'diary' && selectedGame && (
          <GameDiary 
            game={selectedGame} 
            onBack={() => setView('dashboard')} 
            onSaveEntry={handleSaveDiaryEntry} 
            onEditEntry={(id, oldT, newT) => syncDiaryEdit(selectedGame.id, id, oldT, newT)}
            onDeleteEntry={(id, text) => syncDiaryDelete(selectedGame.id, id, text)}
          />
        )}
      </main>
    </div>
  );
}

function LoginScreen() {
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleOAuthLogin = async (provider) => {
    try {
      const supabase = window.supabaseClient;
      const { data, error } = await supabase.auth.signInWithOAuth({ 
        provider: provider,
        options: { 
          redirectTo: window.location.href,
          skipBrowserRedirect: true 
        }
      });
      if (error) throw error;
      if (data?.url) {
        const newWindow = window.open(data.url, '_blank');
        if (newWindow) {
          setError("✅ A janela segura do Google foi aberta num novo separador! Conclua o seu login por lá e continue a usar a Dashboard no novo separador.");
        } else {
          const link = document.createElement('a');
          link.href = data.url;
          link.target = '_blank';
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          setError("✅ A janela segura do Google foi aberta! Conclua o login na nova aba.");
        }
      }
    } catch (err) {
      setError(`Aviso de Integração: A janela foi bloqueada. É necessário configurar as chaves Google no Supabase.`);
    }
  };

  const handleTestLogin = async () => {
    setLoading(true);
    setError('');
    try {
      const { error } = await window.supabaseClient.auth.signInAnonymously();
      if (error) throw error;
    } catch (err) {
      setError('Erro ao entrar no modo de teste: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-[#1e293b] rounded-3xl border border-slate-700 shadow-2xl p-8 animate-in zoom-in-95 duration-300">
        
        <div className="flex flex-col items-center mb-10">
          <div className="bg-indigo-500 p-3 rounded-xl mb-4 shadow-lg shadow-indigo-500/20">
            <Gamepad2 className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-black tracking-tight text-white mb-1">GAMER<span className="text-indigo-400">OS</span></h1>
          <p className="text-slate-400 text-sm text-center">Inicie sessão rapidamente usando a sua conta de preferência.</p>
        </div>

        {error && (
          <div className="bg-rose-500/10 border border-rose-500/50 text-rose-400 p-4 rounded-lg text-sm mb-8 text-center leading-relaxed">
            {error}
          </div>
        )}

        <button 
          onClick={() => handleOAuthLogin('google')}
          className="flex items-center justify-center gap-3 bg-[#0f172a] border border-slate-700 hover:border-indigo-500 hover:bg-indigo-500/10 text-white py-3.5 rounded-xl font-medium transition-all w-full mb-4"
        >
          <svg className="w-6 h-6" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
          Continuar com Google
        </button>

        <div className="mt-8 pt-6 border-t border-slate-700/50 text-center">
          <button 
            onClick={handleTestLogin}
            disabled={loading}
            className="text-slate-500 hover:text-slate-300 text-xs font-bold uppercase tracking-wider transition-colors px-4 py-2 border border-slate-700 rounded-lg bg-[#0f172a] disabled:opacity-50"
          >
            {loading ? 'A entrar...' : 'ENTRAR NO MODO DE TESTE LOCAL'}
          </button>
        </div>

      </div>
    </div>
  );
}

function Dashboard({ games, onView, onEvaluate, onToggleStatus, onTogglePlatform, onAddLibrary, onAddBacklog, onReorderBacklog, calculateScore, onDeleteBacklog }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPlatform, setFilterPlatform] = useState('All');
  const [filterProgress, setFilterProgress] = useState('All');
  const [sortBy, setSortBy] = useState('date_desc'); 
  const [draggedIndex, setDraggedIndex] = useState(null);

  const libraryGames = games.filter(g => !g.isBacklog);
  
  const totalGames = libraryGames.length;
  const averageScore = totalGames > 0 ? libraryGames.reduce((acc, game) => acc + calculateScore(game.criteria), 0) / totalGames : 0;
  const totalPlatinums = libraryGames.filter(g => g.isPlatinum).length;
  const total100Percent = libraryGames.filter(g => g.is100Percent).length;
  const totalCompleted = libraryGames.filter(g => g.isCompleted).length;
  const totalPaused = libraryGames.filter(g => g.isPaused).length;
  const totalDropped = libraryGames.filter(g => g.isDropped).length;
  const totalFavorites = libraryGames.filter(g => g.isFavorite).length;
  const totalTime = libraryGames.reduce((acc, game) => acc + (parseInt(game.timeHours) || 0), 0);

  const processedLibrary = libraryGames
    .filter(g => filterPlatform === 'All' || g.platform === filterPlatform)
    .filter(g => {
      if (filterProgress === 'All') return true;
      if (filterProgress === 'Platinado') return g.isPlatinum;
      if (filterProgress === '100%') return g.is100Percent;
      if (filterProgress === 'Concluído') return g.isCompleted;
      if (filterProgress === 'Pausado') return g.isPaused;
      if (filterProgress === 'Dropado') return g.isDropped;
      if (filterProgress === 'Favorito') return g.isFavorite;
      return true;
    })
    .filter(g => g.title.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'date_desc') return new Date(b.date || 0) - new Date(a.date || 0);
      if (sortBy === 'date_asc') return new Date(a.date || 0) - new Date(b.date || 0);
      if (sortBy === 'score_desc') return calculateScore(b.criteria) - calculateScore(a.criteria);
      if (sortBy === 'score_asc') return calculateScore(a.criteria) - calculateScore(b.criteria);
      return 0;
    });

  const backlogGames = games
    .filter(g => g.isBacklog)
    .filter(g => filterPlatform === 'All' || g.platform === filterPlatform)
    .filter(g => g.title.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => (a.backlogOrder || 0) - (b.backlogOrder || 0));

  const handleDragStart = (index) => setDraggedIndex(index);
  const handleDragOver = (e) => e.preventDefault();
  
  const handleDrop = (dropIndex) => {
    if (draggedIndex === null || draggedIndex === dropIndex) return;
    const reordered = [...backlogGames];
    const draggedItem = reordered[draggedIndex];
    reordered.splice(draggedIndex, 1);
    reordered.splice(dropIndex, 0, draggedItem);
    onReorderBacklog(reordered);
    setDraggedIndex(null);
  };

  const StatRow = ({ icon, label, value, color }) => (
    <div className="flex items-center justify-between py-1">
      <div className="flex items-center gap-3">
        <div className={`${color}`}>{icon}</div>
        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{label}</span>
      </div>
      <span className="text-xl font-bold text-white">{value}</span>
    </div>
  );

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      <div className="bg-[#1e293b] rounded-2xl border border-slate-700 shadow-xl mb-8 p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 divide-y md:divide-y-0 md:divide-x divide-slate-700/50">
          <div className="flex flex-col gap-2 md:pr-6 pt-4 md:pt-0">
             <StatRow icon={<Gamepad2 className="w-5 h-5"/>} label="Jogos Avaliados" value={totalGames} color="text-indigo-400" />
             <StatRow icon={<Trophy className="w-5 h-5"/>} label="Platinados" value={totalPlatinums} color="text-blue-400" />
             <StatRow icon={<CheckCircle2 className="w-5 h-5"/>} label="100% Completo" value={total100Percent} color="text-emerald-400" />
          </div>
          <div className="flex flex-col gap-2 md:px-6 pt-6 md:pt-0">
             <StatRow icon={<CheckCircle2 className="w-5 h-5"/>} label="Concluídos" value={totalCompleted} color="text-indigo-400" />
             <StatRow icon={<Clock className="w-5 h-5"/>} label="Pausados" value={totalPaused} color="text-amber-400" />
             <StatRow icon={<XCircle className="w-5 h-5"/>} label="Dropados" value={totalDropped} color="text-rose-400" />
          </div>
          <div className="flex flex-col gap-2 md:pl-6 pt-6 md:pt-0">
             <StatRow icon={<Star className="w-5 h-5"/>} label="Favoritos" value={totalFavorites} color="text-yellow-400" />
             <StatRow icon={<Star className="w-5 h-5 fill-yellow-400"/>} label="Média" value={averageScore.toFixed(2)} color="text-emerald-400" />
             <StatRow icon={<Clock className="w-5 h-5"/>} label="Tempo Total" value={`${totalTime}h`} color="text-purple-400" />
          </div>
        </div>
      </div>

      <div className="bg-[#1e293b] p-5 rounded-2xl border border-slate-700 shadow-lg mb-8">
        <h2 className="text-3xl sm:text-4xl font-black text-white flex items-center gap-3 mb-6 border-b border-slate-700/50 pb-4">
          <List className="w-8 h-8 text-indigo-400" /> A Sua Biblioteca
        </h2>
        <div className="flex flex-col xl:flex-row gap-4 justify-between items-start xl:items-center">
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full xl:w-auto flex-wrap">
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input 
                type="text" placeholder="Pesquisar jogo..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-[#0f172a] border border-slate-700 rounded-lg pl-9 pr-4 py-2 text-sm text-white focus:outline-none focus:border-indigo-500 transition-all"
              />
            </div>
            <div className="relative w-full sm:w-auto">
              <Filter className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
              <select value={filterPlatform} onChange={(e) => setFilterPlatform(e.target.value)} className="w-full sm:w-auto bg-[#0f172a] border border-slate-700 rounded-lg pl-9 pr-8 py-2 text-sm text-white focus:outline-none focus:border-indigo-500 appearance-none cursor-pointer">
                <option value="All">Todas as Plataformas</option>
                {PLATFORMS.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <div className="relative w-full sm:w-auto">
              <Filter className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
              <select value={filterProgress} onChange={(e) => setFilterProgress(e.target.value)} className="w-full sm:w-auto bg-[#0f172a] border border-slate-700 rounded-lg pl-9 pr-8 py-2 text-sm text-white focus:outline-none focus:border-indigo-500 appearance-none cursor-pointer">
                <option value="All">Todos os Status</option>
                <option value="Platinado">Platinado</option>
                <option value="100%">100% Completo</option>
                <option value="Concluído">Concluído</option>
                <option value="Pausado">Pausado</option>
                <option value="Dropado">Dropado</option>
                <option value="Favorito">Favorito</option>
              </select>
            </div>
            <div className="relative w-full sm:w-auto">
              <ArrowUpDown className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="w-full sm:w-auto bg-[#0f172a] border border-slate-700 rounded-lg pl-9 pr-8 py-2 text-sm text-white focus:outline-none focus:border-indigo-500 appearance-none cursor-pointer">
                <option value="date_desc">Mais Recentes</option>
                <option value="date_asc">Mais Antigos</option>
                <option value="score_desc">Maior Nota</option>
                <option value="score_asc">Menor Nota</option>
              </select>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-end gap-4 w-full xl:w-auto">
            <button type="button" onClick={onAddBacklog} className="w-full sm:w-[160px] flex items-center justify-center gap-2 bg-slate-700 hover:bg-slate-600 active:bg-slate-800 text-white px-6 py-3 rounded-xl text-sm font-bold transition-all shadow-lg active:scale-95 whitespace-nowrap">
              <BookmarkPlus className="w-5 h-5" /> Backlog
            </button>
            <button type="button" onClick={onAddLibrary} className="w-full sm:w-[160px] flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white px-6 py-3 rounded-xl text-sm font-bold transition-all shadow-lg active:scale-95 whitespace-nowrap">
              <Plus className="w-5 h-5" /> Avaliação
            </button>
          </div>
        </div>
      </div>

      {processedLibrary.length === 0 ? (
        <div className="text-center py-20 bg-[#1e293b] rounded-2xl border border-slate-700 border-dashed mb-12">
          <Gamepad2 className="w-16 h-16 mx-auto text-slate-600 mb-4" />
          <p className="text-slate-400 text-lg">Nenhum jogo avaliado encontrado com estes filtros.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {processedLibrary.map(game => {
            const score = calculateScore(game.criteria);
            
            let glowClass = "border-slate-700 shadow-lg hover:shadow-indigo-500/20 hover:border-indigo-500/50";
            if (game.isPlatinum && game.is100Percent) {
              glowClass = "border-emerald-500/50 shadow-[0_0_15px_rgba(16,185,129,0.4)] hover:shadow-[0_0_25px_rgba(16,185,129,0.6)]";
            } else if (game.isPlatinum) {
              glowClass = "border-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.4)] hover:shadow-[0_0_25px_rgba(59,130,246,0.6)]";
            }

            return (
              <div key={game.id} onClick={() => onView(game)} className={`group bg-[#1e293b] rounded-xl overflow-hidden border transition-all cursor-pointer flex flex-col relative ${glowClass}`}>
                <div className="relative h-72 overflow-hidden bg-slate-800">
                  <img src={game.coverUrl} alt={game.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" onError={(e) => { e.target.src = 'https://placehold.co/400x600/1e293b/64748b?text=Sem+Capa'; }} />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1e293b] via-transparent to-transparent opacity-90"></div>
                  
                  <div className="absolute top-3 right-3 z-20 flex flex-col items-center gap-2">
                    <ScoreBadge score={score} className="w-10 h-10 text-sm shadow-lg" />
                    {game.isPlatinum && (
                      <div className="relative group/plat">
                        <div className="absolute inset-0 bg-blue-500 rounded-full blur-md opacity-70 group-hover/plat:opacity-100 transition-opacity"></div>
                        <div className="relative bg-gradient-to-br from-slate-100 to-slate-400 p-1.5 rounded-full border border-white/50 shadow-lg">
                           <Trophy className="w-4 h-4 text-blue-600 fill-blue-600" />
                        </div>
                      </div>
                    )}
                  </div>

                  {game.isFavorite && <div className="absolute top-3 left-3 bg-rose-500/90 p-1.5 rounded-full shadow-lg backdrop-blur-sm"><Star className="w-4 h-4 text-white fill-white" /></div>}
                </div>
                <div className="p-4 flex flex-col flex-grow">
                  <h3 className="font-bold text-lg text-white mb-2 line-clamp-1 group-hover:text-indigo-400 transition-colors">{game.title}</h3>
                  <div className="flex items-center justify-between mt-auto">
                    <PlatformBadge platform={game.platform} />
                    <div className="flex items-center gap-2.5 text-slate-400 text-sm font-medium">
                      {game.is100Percent && <div className="flex items-center gap-1 text-emerald-400" title="100% Completo"><CheckCircle2 className="w-4 h-4" /></div>}
                      {game.isCompleted && <div className="flex items-center gap-1 text-indigo-400" title="Concluído"><CheckCircle2 className="w-4 h-4" /></div>}
                      {game.isDropped && <div className="flex items-center gap-1 text-rose-400" title="Dropado"><XCircle className="w-4 h-4" /></div>}
                      {game.isPaused && <div className="flex items-center gap-1 text-amber-400" title="Pausado"><Clock className="w-4 h-4" /></div>}
                      <div className="flex items-center gap-1 ml-1" title="Tempo de Jogo"><Clock className="w-4 h-4" /><span>{game.timeHours}h</span></div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* --- SEÇÃO DO BACKLOG --- */}
      <div className="bg-[#1e293b] p-5 rounded-2xl border border-slate-700 shadow-lg mb-8">
         <div className="flex flex-col lg:flex-row lg:items-center gap-4">
            <h2 className="text-3xl sm:text-4xl font-black text-white flex items-center gap-3 flex-shrink-0">
              <BookmarkPlus className="w-8 h-8 text-indigo-400" /> Meu Backlog
            </h2>
            <div className="flex-1 w-full lg:pl-6">
               <div className="mt-2 lg:mt-0 flex items-center gap-4 bg-[#0f172a] p-3 rounded-xl border border-slate-700/50 shadow-inner">
                 <span className="text-xs font-black uppercase tracking-widest text-slate-400 hidden sm:block">Progresso</span>
                 <div className="flex-1 h-3 bg-slate-800 rounded-full overflow-hidden">
                   <div 
                     className="h-full bg-indigo-500 rounded-full shadow-[0_0_10px_rgba(99,102,241,0.8)] transition-all duration-1000 ease-out" 
                     style={{ width: `${games.filter(g => g.isBacklog).length > 0 ? (games.filter(g => g.isBacklog && g.backlogStatus === 'playing').length / games.filter(g => g.isBacklog).length) * 100 : 0}%` }}
                   ></div>
                 </div>
                 <span className="text-sm font-bold text-white whitespace-nowrap">
                   {games.filter(g => g.isBacklog && g.backlogStatus === 'playing').length} / {games.filter(g => g.isBacklog).length}
                 </span>
               </div>
            </div>
         </div>
      </div>

      {backlogGames.length === 0 ? (
        <div className="text-center py-12 bg-[#1e293b]/50 rounded-2xl border border-slate-700 border-dashed">
          <p className="text-slate-400">Não tem jogos pendentes. Adicione um novo ao Backlog!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {backlogGames.map((game, index) => {
             let dotColor = "bg-blue-600 border-blue-400"; 
             if(game.platform === 'Xbox') dotColor = "bg-green-600 border-green-400";
             else if(game.platform === 'Switch') dotColor = "bg-red-600 border-red-400";
             else if(game.platform === 'PC') dotColor = "bg-slate-600 border-slate-400";
             else if(game.platform === 'Mobile') dotColor = "bg-yellow-600 border-yellow-400";

             return (
              <div 
                key={game.id} draggable onDragStart={() => handleDragStart(index)} onDragOver={handleDragOver} onDrop={() => handleDrop(index)}
                className={`group bg-[#1e293b] rounded-xl overflow-hidden border border-slate-700 shadow-md hover:shadow-indigo-500/20 hover:border-indigo-500/50 transition-all cursor-grab active:cursor-grabbing flex flex-col ${draggedIndex === index ? 'opacity-50' : 'opacity-100'}`}
              >
                <div className="relative h-56 overflow-hidden bg-slate-800" onClick={() => onEvaluate(game)}>
                  <img src={game.coverUrl} alt={game.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300 cursor-pointer" onError={(e) => { e.target.src = 'https://placehold.co/300x400/1e293b/64748b?text=Sem+Capa'; }} />
                  
                  <button 
                    type="button"
                    onPointerDown={(e) => { e.preventDefault(); e.stopPropagation(); }}
                    onClick={(e) => { e.preventDefault(); e.stopPropagation(); onDeleteBacklog(game.id); }}
                    className="absolute top-2 left-2 z-20 w-7 h-7 bg-rose-600/90 hover:bg-rose-500 rounded-lg flex items-center justify-center text-white shadow-lg transition-all hover:scale-110 active:scale-95 cursor-pointer backdrop-blur-sm"
                  >
                    <Trash2 className="w-3.5 h-3.5 pointer-events-none" />
                  </button>

                  <div className={`absolute top-2 right-2 z-10 w-7 h-7 rounded-full border-2 flex items-center justify-center text-xs font-black text-white shadow-lg pointer-events-none transition-colors ${dotColor}`}>
                    {index + 1}
                  </div>
                </div>
                
                <div className="p-3 flex flex-col flex-grow bg-[#0f172a]">
                  <h3 className="font-bold text-sm text-white mb-3 line-clamp-2 group-hover:text-indigo-400 transition-colors pointer-events-none">{game.title}</h3>
                  <div className="mt-auto flex justify-between items-center">
                     <div 
                       className="z-20 cursor-pointer transition-transform hover:scale-105 active:scale-95" 
                       onPointerDown={(e) => { e.preventDefault(); e.stopPropagation(); onTogglePlatform(game); }}
                       onClick={(e) => { e.preventDefault(); e.stopPropagation(); onTogglePlatform(game); }}
                     >
                       <PlatformBadge platform={game.platform} />
                     </div>
                     <div className="z-20">
                       {game.backlogStatus === 'playing' ? (
                         <button 
                           type="button"
                           onPointerDown={(e) => { e.preventDefault(); e.stopPropagation(); onToggleStatus(game, backlogGames); }}
                           onClick={(e) => { e.preventDefault(); e.stopPropagation(); onToggleStatus(game, backlogGames); }} 
                           className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-500 text-white text-[10px] sm:text-xs px-2 py-1 rounded-md font-semibold tracking-wide border border-blue-500 shadow-md transition-all hover:scale-105 active:scale-95 cursor-pointer"
                         >
                           <PlayCircle className="w-3.5 h-3.5 pointer-events-none" /> <span className="pointer-events-none">Jogando</span>
                         </button>
                       ) : (
                         <button 
                           type="button"
                           onPointerDown={(e) => { e.preventDefault(); e.stopPropagation(); onToggleStatus(game, backlogGames); }}
                           onClick={(e) => { e.preventDefault(); e.stopPropagation(); onToggleStatus(game, backlogGames); }} 
                           className="flex items-center gap-1.5 bg-orange-600 hover:bg-orange-500 text-white text-[10px] sm:text-xs px-2 py-1 rounded-md font-semibold tracking-wide border border-orange-500 shadow-md transition-all hover:scale-105 active:scale-95 cursor-pointer"
                         >
                           <BookmarkPlus className="w-3.5 h-3.5 pointer-events-none" /> <span className="pointer-events-none">Quero Jogar</span>
                         </button>
                       )}
                     </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function Feed({ user, games, setGames, calculateScore, onView, onEdit, onDelete }) {
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
  const [isPosting, setIsPosting] = useState(false);
  const [now, setNow] = useState(Date.now());
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, item: null });
  const [editModal, setEditModal] = useState({ isOpen: false, item: null, text: '' });
  const fileInputRef = useRef(null);
  
  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 60000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const { data: { session } } = await window.supabaseClient.auth.getSession();
        const token = session?.access_token || SUPABASE_ANON_KEY;
        const response = await fetch(`${SUPABASE_URL}/rest/v1/feed_posts?select=*&order=created_at.desc`, {
          headers: { 'apikey': SUPABASE_ANON_KEY, 'Authorization': `Bearer ${token}` }
        });
        if (response.ok) {
          const data = await response.json();
          setPosts(data);
        }
      } catch (err) { console.error(err); }
    };
    fetchPosts();
  }, []);

  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 1080;
        let scaleSize = 1;
        
        if (img.width > MAX_WIDTH) {
           scaleSize = MAX_WIDTH / img.width;
        }
        
        canvas.width = img.width * scaleSize;
        canvas.height = img.height * scaleSize;

        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        const compressedBase64 = canvas.toDataURL('image/jpeg', 0.7);
        setSelectedImage(compressedBase64);
      };
    };
  };

  const handlePublish = async () => {
    if(!newPost.trim() && !selectedImage) return;
    setIsPosting(true);
    try {
        const { data: { session } } = await window.supabaseClient.auth.getSession();
        const currentUser = session?.user;
        
        const postData = {
           user_id: currentUser?.id || 'anon',
           author_name: currentUser?.user_metadata?.full_name || 'Gamer Registado',
           author_avatar: currentUser?.user_metadata?.avatar_url || `https://ui-avatars.com/api/?name=${currentUser?.email || 'G'}&background=0f172a&color=fff`,
           content: newPost.trim(),
           image_url: selectedImage 
        };

        const response = await fetch(`${SUPABASE_URL}/rest/v1/feed_posts`, {
           method: 'POST',
           headers: {
              'apikey': SUPABASE_ANON_KEY,
              'Authorization': `Bearer ${session?.access_token || SUPABASE_ANON_KEY}`,
              'Content-Type': 'application/json',
              'Prefer': 'return=representation'
           },
           body: JSON.stringify(postData)
        });
        
        if(response.ok) {
           const data = await response.json();
           setPosts([data[0], ...posts]);
           setNewPost('');
           setSelectedImage(null);
        }
    } catch (e) {
        console.error(e);
    }
    setIsPosting(false);
  };

  const confirmDelete = async () => {
    const item = deleteModal.item;
    if (!item) return;
    
    if (item.feedType === 'review') {
      onDelete(item.id);
    } else {
      try {
        const { data: { session } } = await window.supabaseClient.auth.getSession();
        const token = session?.access_token || SUPABASE_ANON_KEY;
        
        await fetch(`${SUPABASE_URL}/rest/v1/feed_posts?id=eq.${item.id}`, {
          method: 'DELETE',
          headers: { 'apikey': SUPABASE_ANON_KEY, 'Authorization': `Bearer ${token}` }
        });
        setPosts(posts.filter(p => p.id !== item.id));

        const diaryMatch = item.content?.match(/Registo no Diário de ([^:]+):\s*"?([\s\S]*?)"?$/);
        if(diaryMatch) {
           const gameTitle = diaryMatch[1].trim();
           const entryText = diaryMatch[2].trim();
           const gameToUpdate = games.find(g => g.title === gameTitle);
           if(gameToUpdate && gameToUpdate.diary_entries) {
              const updatedEntries = gameToUpdate.diary_entries.filter(e => e.text !== entryText);
              await fetch(`${SUPABASE_URL}/rest/v1/games?id=eq.${gameToUpdate.id}`, {
                 method: 'PATCH',
                 headers: { 'apikey': SUPABASE_ANON_KEY, 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
                 body: JSON.stringify({ diary_entries: updatedEntries })
              });
              setGames(games.map(g => g.id === gameToUpdate.id ? { ...g, diary_entries: updatedEntries } : g));
           }
        }
      } catch(err) { console.error(err); }
    }
    setDeleteModal({ isOpen: false, item: null });
  };

  const confirmEdit = async () => {
    const item = editModal.item;
    const newText = editModal.text;
    if (!item || !newText.trim()) return;

    try {
      const { data: { session } } = await window.supabaseClient.auth.getSession();
      const token = session?.access_token || SUPABASE_ANON_KEY;
      
      const diaryMatch = item.content?.match(/Registo no Diário de [^:]+:\s*"?([\s\S]*?)"?$/);
      const finalContent = diaryMatch ? item.content.replace(diaryMatch[1].trim(), newText) : newText;

      await fetch(`${SUPABASE_URL}/rest/v1/feed_posts?id=eq.${item.id}`, {
        method: 'PATCH',
        headers: { 'apikey': SUPABASE_ANON_KEY, 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: finalContent })
      });
      setPosts(posts.map(p => p.id === item.id ? { ...p, content: finalContent } : p));

      if(diaryMatch) {
         const gameTitleMatch = item.content.match(/Registo no Diário de ([^:]+):/);
         const gameTitle = gameTitleMatch ? gameTitleMatch[1].trim() : '';
         const gameToUpdate = games.find(g => g.title === gameTitle);
         if(gameToUpdate && gameToUpdate.diary_entries) {
            const updatedEntries = gameToUpdate.diary_entries.map(e => e.text === diaryMatch[1].trim() ? { ...e, text: newText } : e);
            await fetch(`${SUPABASE_URL}/rest/v1/games?id=eq.${gameToUpdate.id}`, {
               method: 'PATCH',
               headers: { 'apikey': SUPABASE_ANON_KEY, 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
               body: JSON.stringify({ diary_entries: updatedEntries })
            });
            setGames(games.map(g => g.id === gameToUpdate.id ? { ...g, diary_entries: updatedEntries } : g));
         }
      }
    } catch(err) { console.error(err); }
    setEditModal({ isOpen: false, item: null, text: '' });
  };

  const handleItemUpdate = (updatedItem) => {
    if (updatedItem.feedType === 'review') {
        setGames(games.map(g => g.id === updatedItem.id ? updatedItem : g));
    } else {
        setPosts(posts.map(p => p.id === updatedItem.id ? updatedItem : p));
    }
  };

  const combinedFeed = [
    ...games.filter(g => !g.isBacklog && g.review && g.review.trim().length > 0).map(g => ({ ...g, feedType: 'review', sortDate: new Date(g.date || 0).getTime() })),
    ...posts.map(p => ({ ...p, feedType: 'post', sortDate: new Date(p.created_at || 0).getTime() }))
  ].sort((a, b) => b.sortDate - a.sortDate);

  return (
     <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl mx-auto pb-12 relative">
       
       {deleteModal.isOpen && (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#1e293b] border border-slate-700 rounded-2xl p-6 max-w-sm w-full shadow-2xl animate-in zoom-in-95 duration-200">
            <h3 className="text-xl font-bold text-white mb-2">Eliminar Publicação?</h3>
            <p className="text-slate-400 mb-6 text-sm">Tem a certeza que deseja eliminar esta publicação? Esta ação não pode ser desfeita.</p>
            <div className="flex gap-3 justify-end">
              <button onClick={() => setDeleteModal({ isOpen: false, item: null })} className="px-4 py-2 rounded-lg text-sm font-medium text-slate-300 hover:bg-slate-700 transition-colors">Cancelar</button>
              <button onClick={confirmDelete} className="px-4 py-2 rounded-lg text-sm font-medium bg-rose-600 hover:bg-rose-500 text-white transition-colors">Sim, Eliminar</button>
            </div>
          </div>
        </div>
       )}

       {editModal.isOpen && (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#1e293b] border border-slate-700 rounded-2xl p-6 max-w-lg w-full shadow-2xl animate-in zoom-in-95 duration-200">
            <h3 className="text-xl font-bold text-white mb-4">Editar Publicação</h3>
            <textarea 
              value={editModal.text} 
              onChange={e => setEditModal({...editModal, text: e.target.value})} 
              rows="5" 
              className="w-full bg-[#0f172a] border border-slate-700 rounded-xl p-4 text-white text-sm focus:outline-none focus:border-indigo-500 mb-6 resize-none"
            />
            <div className="flex gap-3 justify-end">
              <button onClick={() => setEditModal({ isOpen: false, item: null, text: '' })} className="px-4 py-2 rounded-lg text-sm font-medium text-slate-300 hover:bg-slate-700 transition-colors">Cancelar</button>
              <button onClick={confirmEdit} className="px-4 py-2 rounded-lg text-sm font-medium bg-indigo-600 hover:bg-indigo-500 text-white transition-colors">Guardar</button>
            </div>
          </div>
        </div>
       )}

       <div className="bg-[#1e293b] p-6 rounded-2xl border border-slate-700 shadow-xl mb-8 flex justify-between items-center sticky top-20 z-40">
         <div>
            <h2 className="text-2xl sm:text-3xl font-black text-white flex items-center gap-3">
              <Globe className="w-8 h-8 text-indigo-400" /> Feed Global
            </h2>
            <p className="text-slate-400 text-sm mt-1 hidden sm:block">Acompanhe as últimas avaliações e posts da comunidade.</p>
         </div>
       </div>

       <div className="bg-slate-900/60 backdrop-blur-xl rounded-3xl border border-slate-700/50 p-6 shadow-2xl mb-8">
          <div className="flex gap-4">
             <img src={user?.user_metadata?.avatar_url || `https://ui-avatars.com/api/?name=${user?.email || 'G'}&background=4f46e5&color=fff`} className="w-12 h-12 rounded-full border-2 border-slate-700 object-cover" alt="User" />
             <div className="flex-1">
                <textarea 
                   value={newPost}
                   onChange={e => setNewPost(e.target.value)}
                   placeholder="O que está a jogar ou a pensar agora?"
                   className="w-full bg-[#0f172a] text-slate-200 rounded-xl p-4 border border-slate-700 focus:border-indigo-500 focus:outline-none resize-none text-sm"
                   rows="3"
                />
                
                {selectedImage && (
                  <div className="relative mt-3 inline-block">
                     <img src={selectedImage} alt="Preview" className="h-32 rounded-lg border border-slate-700 object-cover" />
                     <button onClick={() => setSelectedImage(null)} className="absolute -top-2 -right-2 bg-rose-500 hover:bg-rose-600 text-white rounded-full p-1 transition-colors shadow-lg"><X size={14}/></button>
                  </div>
                )}
                
                <div className="flex justify-between items-center mt-3">
                   <button onClick={() => fileInputRef.current?.click()} className="text-slate-400 hover:text-indigo-400 flex items-center gap-2 text-sm font-medium transition-colors">
                     <ImagePlus className="w-5 h-5"/> Anexar imagem
                   </button>
                   <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleImageSelect} />
                   
                   <button onClick={handlePublish} disabled={isPosting || (!newPost.trim() && !selectedImage)} className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2 rounded-full font-bold flex items-center gap-2 disabled:opacity-50 transition-all active:scale-95 shadow-lg shadow-indigo-600/20">
                      {isPosting ? <Loader2 className="w-4 h-4 animate-spin"/> : <Send className="w-4 h-4" />} Publicar
                   </button>
                </div>
             </div>
          </div>
       </div>
       
       {combinedFeed.length === 0 ? (
          <div className="text-center py-20 bg-[#1e293b] rounded-2xl border border-slate-700 border-dashed">
            <Globe className="w-16 h-16 mx-auto text-slate-600 mb-4 opacity-50" />
            <p className="text-slate-400 text-lg">O Feed está vazio. Seja o primeiro a escrever algo!</p>
          </div>
       ) : (
         <div className="flex flex-col gap-6">
           {combinedFeed.map(item => {
             if (item.feedType === 'post') {
               return (
                 <div key={`post-${item.id}`} className="group relative bg-slate-900/60 backdrop-blur-xl rounded-3xl border border-slate-700/50 p-6 shadow-xl hover:border-indigo-500/50 transition-colors">
                   
                   <div className="absolute top-4 right-4 flex gap-2 z-20">
                      <button onClick={(e) => { 
                          e.stopPropagation(); 
                          let textToEdit = item.content;
                          const diaryMatch = item.content?.match(/Registo no Diário de [^:]+:\s*"?([\s\S]*?)"?$/);
                          if(diaryMatch) textToEdit = diaryMatch[1].trim();
                          setEditModal({ isOpen: true, item, text: textToEdit }); 
                      }} className="p-1.5 text-slate-500 hover:text-indigo-400 bg-[#1e293b] rounded-lg shadow-md active:scale-95"><Edit3 size={14}/></button>
                      <button onClick={(e) => { e.stopPropagation(); setDeleteModal({ isOpen: true, item }); }} className="p-1.5 text-slate-500 hover:text-rose-400 bg-[#1e293b] rounded-lg shadow-md active:scale-95"><Trash2 size={14}/></button>
                   </div>

                   <div className="flex items-start gap-4">
                     {/* Coluna Esquerda: Avatar e Capa do Jogo (Miniatura) */}
                     <div className="flex flex-col items-center gap-3 flex-shrink-0 w-12">
                       <img src={item.author_avatar} className="w-10 h-10 rounded-full border-2 border-[#1e293b] object-cover" alt="Avatar" />
                       {item.image_url && item.content?.includes('Registo no Diário') && (
                         <img src={item.image_url} alt="Cover" className="w-12 h-16 object-cover rounded-md shadow-md border border-slate-700/50 opacity-90" />
                       )}
                     </div>

                     {/* Coluna Direita: Nome, Data e Texto */}
                     <div className="flex-1 min-w-0 pt-0.5 md:pr-14">
                       <div className="mb-3">
                         <p className="text-sm font-bold text-white pr-10 md:pr-0">{item.author_name}</p>
                         <p className="text-xs text-slate-500">{getTimeAgo(item.created_at, now)}</p>
                       </div>
                       
                       {renderPostContent(item.content)}
                       
                       {/* Se for uma imagem solta anexada (não diário), exibe grande em baixo */}
                       {item.image_url && !item.content?.includes('Registo no Diário') && (
                         <div className="mt-4 overflow-hidden rounded-xl border border-slate-700/50 bg-[#0f172a] inline-block">
                            <img src={item.image_url} alt="Post attachment" className="max-h-96 w-full object-contain" />
                         </div>
                       )}
                     </div>
                   </div>
                   <div className="ml-0 md:ml-16">
                     <ActionButtons item={item} type="post" user={user} onUpdateItem={handleItemUpdate} />
                   </div>
                 </div>
               );
             } else {
               return (
                 <div key={`review-${item.id}`} className="group relative bg-slate-900/60 backdrop-blur-xl rounded-3xl border border-slate-700/50 p-6 sm:p-8 shadow-2xl hover:border-indigo-500/50 transition-colors">
                   
                   <div className="absolute top-4 right-4 flex gap-2 z-20">
                      <button onClick={(e) => { e.stopPropagation(); onEdit(item); }} className="p-1.5 text-slate-500 hover:text-indigo-400 bg-[#1e293b] rounded-lg shadow-md active:scale-95"><Edit3 size={14}/></button>
                      <button onClick={(e) => { e.stopPropagation(); setDeleteModal({ isOpen: true, item }); }} className="p-1.5 text-slate-500 hover:text-rose-400 bg-[#1e293b] rounded-lg shadow-md active:scale-95"><Trash2 size={14}/></button>
                   </div>

                   <div className="flex items-center gap-4 mb-6 border-b border-slate-700/50 pb-5 md:pr-14">
                     <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center p-0.5 flex-shrink-0">
                        <img src={`https://ui-avatars.com/api/?name=Gamer&background=0f172a&color=fff`} className="w-full h-full rounded-full object-cover border-2 border-[#1e293b]" alt="Avatar" />
                     </div>
                     <div className="min-w-0 pr-10 md:pr-0">
                       <p className="text-sm text-slate-300"><span className="font-bold text-white text-base">Gamer Registado</span> avaliou <span className="text-indigo-400 font-bold">{item.title}</span></p>
                       <p className="text-xs text-slate-500 mt-0.5">{getTimeAgo(item.date, now)} • {item.timeHours}h jogadas</p>
                     </div>
                   </div>
                   
                   <div className="flex flex-col sm:flex-row gap-6 lg:gap-8">
                     <div className="w-24 sm:w-32 flex-shrink-0 relative group/cover cursor-pointer" onClick={() => onView(item)}>
                        <img src={item.coverUrl} alt={item.title} className="w-full aspect-[2/3] object-cover rounded-xl shadow-lg border border-slate-700 group-hover/cover:scale-[1.02] transition-transform" onError={(e) => { e.target.src = 'https://placehold.co/400x600/1e293b/64748b?text=Sem+Capa'; }} />
                     </div>
                     
                     <div className="flex-1 flex flex-col min-w-0">
                       <div className="flex items-center gap-3 mb-3 flex-wrap">
                          <ScoreBadge score={calculateScore(item.criteria)} className="w-10 h-7 text-sm shadow-sm border border-[#1e293b]" />
                          <StarRating score={calculateScore(item.criteria)} />
                          <div className="flex items-center gap-1.5 ml-2 text-slate-400">
                             {item.isPlatinum && <Trophy className="w-4 h-4 text-blue-400" title="Platinado" />}
                             {item.is100Percent && <CheckCircle2 className="w-4 h-4 text-emerald-400" title="100% Completo" />}
                             {item.isCompleted && <CheckCircle2 className="w-4 h-4 text-indigo-400" title="Concluído" />}
                             {item.isPaused && <Clock className="w-4 h-4 text-amber-400" title="Pausado" />}
                             {item.isDropped && <XCircle className="w-4 h-4 text-rose-400" title="Dropado" />}
                             {item.isFavorite && <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" title="Favorito" />}
                          </div>
                       </div>
                       <div className="bg-[#0f172a]/50 rounded-2xl p-5 flex-grow flex flex-col relative">
                          <ExpandableReview text={item.review} onView={onView} item={item} />
                       </div>
                     </div>
                   </div>
                   
                   <ActionButtons item={item} type="review" user={user} onUpdateItem={handleItemUpdate} />
                 </div>
               );
             }
           })}
         </div>
       )}
     </div>
  )
}

function UserProfile({ user, games, setGames, calculateScore, onView, onEdit, onDelete }) {
  const [isEditingBio, setIsEditingBio] = useState(false);
  const [bioText, setBioText] = useState(user?.user_metadata?.bio || 'Veterano nos Games 🕹️. Entusiasta de boas histórias. Caçador de Platinas 🏆.');
  
  const [userPosts, setUserPosts] = useState([]);
  const [now, setNow] = useState(Date.now());
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, item: null });
  const [editModal, setEditModal] = useState({ isOpen: false, item: null, text: '' });

  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 60000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const fetchUserPosts = async () => {
      try {
        const { data: { session } } = await window.supabaseClient.auth.getSession();
        const token = session?.access_token || SUPABASE_ANON_KEY;
        const response = await fetch(`${SUPABASE_URL}/rest/v1/feed_posts?select=*&order=created_at.desc`, {
          headers: { 'apikey': SUPABASE_ANON_KEY, 'Authorization': `Bearer ${token}` }
        });
        if (response.ok) {
          const data = await response.json();
          // Relaxando o filtro no modo de teste para preservar os posts do utilizador
          const myPosts = data.filter(p => p.user_id === user?.id || p.author_name === (user?.user_metadata?.full_name || 'Gamer Registado') || p.user_id === 'anon');
          setUserPosts(myPosts);
        }
      } catch (err) { console.error(err); }
    };
    fetchUserPosts();
  }, [user]);

  const handleSaveBio = async () => {
    setIsEditingBio(false);
    try {
      await window.supabaseClient.auth.updateUser({
        data: { bio: bioText }
      });
    } catch (err) {
      console.error(err);
    }
  };

  const confirmDelete = async () => {
    const item = deleteModal.item;
    if (!item) return;
    
    if (item.feedType === 'review') {
      onDelete(item.id);
    } else {
      try {
        const { data: { session } } = await window.supabaseClient.auth.getSession();
        const token = session?.access_token || SUPABASE_ANON_KEY;
        
        await fetch(`${SUPABASE_URL}/rest/v1/feed_posts?id=eq.${item.id}`, {
          method: 'DELETE',
          headers: { 'apikey': SUPABASE_ANON_KEY, 'Authorization': `Bearer ${token}` }
        });
        setUserPosts(userPosts.filter(p => p.id !== item.id));

        const diaryMatch = item.content?.match(/Registo no Diário de ([^:]+):\s*"?([\s\S]*?)"?$/);
        if(diaryMatch) {
           const gameTitle = diaryMatch[1].trim();
           const entryText = diaryMatch[2].trim();
           const gameToUpdate = games.find(g => g.title === gameTitle);
           if(gameToUpdate && gameToUpdate.diary_entries) {
              const updatedEntries = gameToUpdate.diary_entries.filter(e => e.text !== entryText);
              await fetch(`${SUPABASE_URL}/rest/v1/games?id=eq.${gameToUpdate.id}`, {
                 method: 'PATCH',
                 headers: { 'apikey': SUPABASE_ANON_KEY, 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
                 body: JSON.stringify({ diary_entries: updatedEntries })
              });
              setGames(games.map(g => g.id === gameToUpdate.id ? { ...g, diary_entries: updatedEntries } : g));
           }
        }
      } catch(err) { console.error(err); }
    }
    setDeleteModal({ isOpen: false, item: null });
  };

  const confirmEdit = async () => {
    const item = editModal.item;
    const newText = editModal.text;
    if (!item || !newText.trim()) return;

    try {
      const { data: { session } } = await window.supabaseClient.auth.getSession();
      const token = session?.access_token || SUPABASE_ANON_KEY;
      
      const diaryMatch = item.content?.match(/Registo no Diário de [^:]+:\s*"?([\s\S]*?)"?$/);
      const finalContent = diaryMatch ? item.content.replace(diaryMatch[1].trim(), newText) : newText;

      await fetch(`${SUPABASE_URL}/rest/v1/feed_posts?id=eq.${item.id}`, {
        method: 'PATCH',
        headers: { 'apikey': SUPABASE_ANON_KEY, 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: finalContent })
      });
      setUserPosts(userPosts.map(p => p.id === item.id ? { ...p, content: finalContent } : p));

      if(diaryMatch) {
         const gameTitleMatch = item.content.match(/Registo no Diário de ([^:]+):/);
         const gameTitle = gameTitleMatch ? gameTitleMatch[1].trim() : '';
         const gameToUpdate = games.find(g => g.title === gameTitle);
         if(gameToUpdate && gameToUpdate.diary_entries) {
            const updatedEntries = gameToUpdate.diary_entries.map(e => e.text === diaryMatch[1].trim() ? { ...e, text: newText } : e);
            await fetch(`${SUPABASE_URL}/rest/v1/games?id=eq.${gameToUpdate.id}`, {
               method: 'PATCH',
               headers: { 'apikey': SUPABASE_ANON_KEY, 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
               body: JSON.stringify({ diary_entries: updatedEntries })
            });
            setGames(games.map(g => g.id === gameToUpdate.id ? { ...g, diary_entries: updatedEntries } : g));
         }
      }
    } catch(err) { console.error(err); }
    setEditModal({ isOpen: false, item: null, text: '' });
  };

  const handleItemUpdate = (updatedItem) => {
    if (updatedItem.activityType === 'review') {
        setGames(games.map(g => g.id === updatedItem.id ? updatedItem : g));
    } else {
        setUserPosts(userPosts.map(p => p.id === updatedItem.id ? updatedItem : p));
    }
  };

  const library = games.filter(g => !g.isBacklog);
  const favorites = library.filter(g => g.isFavorite);
  const platinums = library.filter(g => g.isPlatinum);
  // Preserva todas as avaliações no Perfil para não sumirem no modo de teste anónimo
  const myReviews = library.filter(g => (g.review && g.review.trim().length > 0));
  
  const totalGames = library.length;
  const totalCompleted = library.filter(g => g.isCompleted || g.is100Percent || g.isPlatinum).length;
  const totalTime = library.reduce((acc, game) => acc + (parseInt(game.timeHours) || 0), 0);

  const recentActivity = [
    ...myReviews.map(g => ({ ...g, activityType: 'review', sortDate: new Date(g.date || 0).getTime() })),
    ...userPosts.map(p => ({ ...p, activityType: 'post', sortDate: new Date(p.created_at || 0).getTime() }))
  ].sort((a, b) => b.sortDate - a.sortDate);

  const CarouselCard = ({ game, icon: Icon, iconColor, iconBg }) => (
    <div key={game.id} onClick={() => onView(game)} className="flex-shrink-0 w-36 sm:w-44 snap-center cursor-pointer group">
      <div className={`relative aspect-[2/3] rounded-xl overflow-hidden shadow-lg border-2 border-transparent group-hover:${iconColor.replace('text-', 'border-')}/50 transition-all`}>
        <img src={game.coverUrl} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={game.title} />
        <div className={`absolute top-0 right-0 w-8 h-8 bg-gradient-to-bl ${iconBg} rounded-bl-xl flex items-center justify-center shadow-lg`}>
          <Icon className={`w-4 h-4 text-white fill-white`} />
        </div>
      </div>
      <div className="mt-3 text-center flex flex-col items-center gap-1">
        <p className="text-sm font-bold text-white truncate w-full px-1">{game.title}</p>
        <div className="flex items-center gap-2">
           <ScoreBadge score={calculateScore(game.criteria)} className="px-1.5 py-0.5 text-[10px] shadow-sm" />
           <div className="scale-75 origin-left"><StarRating score={calculateScore(game.criteria)} /></div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-5xl mx-auto pb-12 relative">
      
       {deleteModal.isOpen && (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#1e293b] border border-slate-700 rounded-2xl p-6 max-w-sm w-full shadow-2xl animate-in zoom-in-95 duration-200">
            <h3 className="text-xl font-bold text-white mb-2">Eliminar Atividade?</h3>
            <p className="text-slate-400 mb-6 text-sm">Tem a certeza que deseja eliminar isto? Esta ação não pode ser desfeita.</p>
            <div className="flex gap-3 justify-end">
              <button onClick={() => setDeleteModal({ isOpen: false, item: null })} className="px-4 py-2 rounded-lg text-sm font-medium text-slate-300 hover:bg-slate-700 transition-colors">Cancelar</button>
              <button onClick={confirmDelete} className="px-4 py-2 rounded-lg text-sm font-medium bg-rose-600 hover:bg-rose-500 text-white transition-colors">Sim, Eliminar</button>
            </div>
          </div>
        </div>
       )}

       {editModal.isOpen && (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#1e293b] border border-slate-700 rounded-2xl p-6 max-w-lg w-full shadow-2xl animate-in zoom-in-95 duration-200">
            <h3 className="text-xl font-bold text-white mb-4">Editar Atividade</h3>
            <textarea 
              value={editModal.text} 
              onChange={e => setEditModal({...editModal, text: e.target.value})} 
              rows="5" 
              className="w-full bg-[#0f172a] border border-slate-700 rounded-xl p-4 text-white text-sm focus:outline-none focus:border-indigo-500 mb-6 resize-none"
            />
            <div className="flex gap-3 justify-end">
              <button onClick={() => setEditModal({ isOpen: false, item: null, text: '' })} className="px-4 py-2 rounded-lg text-sm font-medium text-slate-300 hover:bg-slate-700 transition-colors">Cancelar</button>
              <button onClick={confirmEdit} className="px-4 py-2 rounded-lg text-sm font-medium bg-indigo-600 hover:bg-indigo-500 text-white transition-colors">Guardar</button>
            </div>
          </div>
        </div>
       )}

      <div className="bg-[#1e293b] rounded-3xl border border-slate-700 shadow-2xl p-8 mb-8 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-indigo-900/50 via-purple-900/50 to-indigo-900/50"></div>
        <div className="relative z-10 flex flex-col items-center">
          <img 
            src={user?.user_metadata?.avatar_url || `https://ui-avatars.com/api/?name=${user?.email || 'G'}&background=4f46e5&color=fff&size=128`} 
            alt="Perfil" 
            className="w-32 h-32 rounded-full border-4 border-[#0f172a] object-cover shadow-xl mb-4 bg-[#0f172a]"
          />
          <h1 className="text-3xl font-black text-white">{user?.user_metadata?.full_name || 'Gamer Registado'}</h1>
          
          {isEditingBio ? (
            <div className="flex flex-col items-center gap-2 mt-3 w-full max-w-xl mx-auto">
               <textarea value={bioText} onChange={e => setBioText(e.target.value)} className="w-full bg-[#0f172a] text-sm text-slate-300 p-3 rounded-lg border border-indigo-500 focus:outline-none" rows="3" />
               <div className="flex gap-3">
                  <button onClick={() => setIsEditingBio(false)} className="text-xs text-slate-400 hover:text-white">Cancelar</button>
                  <button onClick={handleSaveBio} className="text-xs bg-indigo-600 text-white px-4 py-1.5 rounded-md font-bold">Salvar Bio</button>
               </div>
            </div>
          ) : (
            <div className="group relative mt-2 max-w-xl mx-auto flex items-start justify-center gap-2">
               <p className="text-slate-400 text-sm leading-relaxed text-center">{bioText}</p>
               <button onClick={() => setIsEditingBio(true)} className="opacity-0 group-hover:opacity-100 transition-opacity text-slate-500 hover:text-white mt-0.5"><Edit3 className="w-4 h-4"/></button>
            </div>
          )}
          
          <div className="flex justify-center gap-8 mt-6 text-sm font-bold text-slate-300">
            <span><span className="text-white">{totalGames}</span> Jogos</span>
            <span><span className="text-white">12</span> Seguindo</span>
            <span><span className="text-white">45</span> Seguidores</span>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 border-t border-slate-700/50 pt-8 relative z-10">
          <div className="text-center">
            <Gamepad2 className="w-6 h-6 mx-auto text-indigo-400 mb-2" />
            <p className="text-2xl font-bold text-white">{totalGames}</p>
            <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Jogos</p>
          </div>
          <div className="text-center">
            <Award className="w-6 h-6 mx-auto text-blue-400 mb-2" />
            <p className="text-2xl font-bold text-white">{totalCompleted}</p>
            <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Finalizados</p>
          </div>
          <div className="text-center">
            <Trophy className="w-6 h-6 mx-auto text-yellow-500 mb-2" />
            <p className="text-2xl font-bold text-white">{platinums.length}</p>
            <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Platinas</p>
          </div>
          <div className="text-center">
            <Clock className="w-6 h-6 mx-auto text-emerald-400 mb-2" />
            <p className="text-2xl font-bold text-white">{totalTime}h</p>
            <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Tempo</p>
          </div>
        </div>
      </div>

      {favorites.length > 0 && (
        <div className="mb-10">
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2 px-2">
            <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" /> Jogos Favoritos
          </h2>
          <div className="flex gap-4 overflow-x-auto pb-6 px-2 snap-x snap-mandatory hide-scrollbar">
            {favorites.map(game => <CarouselCard key={game.id} game={game} icon={Star} iconColor="text-yellow-500" iconBg="from-yellow-500 to-yellow-600" />)}
          </div>
        </div>
      )}

      {platinums.length > 0 && (
        <div className="mb-10">
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2 px-2">
            <Trophy className="w-5 h-5 text-blue-400" /> Hall das Platinas
          </h2>
          <div className="flex gap-4 overflow-x-auto pb-6 px-2 snap-x snap-mandatory hide-scrollbar">
            {platinums.map(game => <CarouselCard key={game.id} game={game} icon={Trophy} iconColor="text-blue-500" iconBg="from-blue-500 to-blue-600" />)}
          </div>
        </div>
      )}

      <div className="bg-[#1e293b] rounded-3xl border border-slate-700 shadow-xl p-6 sm:p-8">
        <h2 className="text-xl font-bold text-white mb-6 border-b border-slate-700/50 pb-4 flex items-center gap-2">
          <Globe className="w-5 h-5 text-indigo-400"/> Atividade Recente
        </h2>
        
        {recentActivity.length === 0 ? (
          <p className="text-center text-slate-500 py-10">Ainda não tem atividades registadas.</p>
        ) : (
          <div className="flex flex-col gap-6">
            {recentActivity.map(item => {
              if (item.activityType === 'post') {
                return (
                  <div key={`prof-post-${item.id}`} className="group bg-[#0f172a] rounded-2xl p-5 border border-slate-700/50 hover:border-indigo-500/30 transition-colors relative">
                     <div className="absolute top-4 right-4 flex gap-2 z-20">
                        <button onClick={() => {
                           let textToEdit = item.content;
                           const diaryMatch = item.content?.match(/Registo no Diário de [^:]+:\s*"?([\s\S]*?)"?$/);
                           if(diaryMatch) textToEdit = diaryMatch[1].trim();
                           setEditModal({ isOpen: true, item, text: textToEdit });
                        }} className="p-1.5 text-slate-500 hover:text-indigo-400 bg-[#1e293b] rounded-lg shadow-md active:scale-95"><Edit3 size={14}/></button>
                        <button onClick={() => setDeleteModal({ isOpen: true, item })} className="p-1.5 text-slate-500 hover:text-rose-400 bg-[#1e293b] rounded-lg shadow-md active:scale-95"><Trash2 size={14}/></button>
                     </div>
                     
                     <div className="flex items-start gap-4">
                       <div className="flex flex-col items-center gap-3 flex-shrink-0 w-10">
                         <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center border border-indigo-500/30">
                            <MessageCircle className="w-5 h-5 text-indigo-400" />
                         </div>
                         {item.image_url && item.content?.includes('Registo no Diário') && (
                           <img src={item.image_url} alt="Cover" className="w-10 h-14 object-cover rounded-md shadow-sm border border-slate-700/50 opacity-80" />
                         )}
                       </div>
                       
                       <div className="flex-1 min-w-0 pt-0.5 md:pr-14">
                         <div className="flex items-center justify-between mb-3 pr-10 md:pr-0">
                           <span className="text-sm font-bold text-white">Publicação</span>
                           <span className="text-xs text-slate-500 font-medium">{getTimeAgo(item.created_at, now)}</span>
                         </div>
                         
                         {renderPostContent(item.content)}
                         
                         {item.image_url && !item.content?.includes('Registo no Diário') && (
                           <div className="mt-4 overflow-hidden rounded-xl border border-slate-700/50 inline-block bg-[#1e293b]">
                              <img src={item.image_url} alt="Post attachment" className="max-h-64 w-full object-cover opacity-80" />
                           </div>
                         )}
                       </div>
                     </div>
                     <div className="ml-14">
                        <ActionButtons item={item} type="post" user={user} onUpdateItem={handleItemUpdate} />
                     </div>
                  </div>
                );
              } else {
                return (
                  <div key={`prof-rev-${item.id}`} onClick={() => onView(item)} className="group bg-[#0f172a] rounded-2xl p-5 border border-slate-700/50 hover:border-indigo-500/50 transition-colors cursor-pointer flex gap-4 relative">
                    <div className="absolute top-4 right-4 flex gap-2 z-20">
                       <button onClick={(e) => { e.stopPropagation(); onEdit(item); }} className="p-1.5 text-slate-500 hover:text-indigo-400 bg-[#1e293b] rounded-lg shadow-md active:scale-95"><Edit3 size={14}/></button>
                       <button onClick={(e) => { e.stopPropagation(); setDeleteModal({ isOpen: true, item }); }} className="p-1.5 text-slate-500 hover:text-rose-400 bg-[#1e293b] rounded-lg shadow-md active:scale-95"><Trash2 size={14}/></button>
                    </div>
                    <img src={item.coverUrl} className="w-20 h-28 object-cover rounded-lg shadow-md flex-shrink-0" alt={item.title} />
                    <div className="flex flex-col min-w-0 flex-1 pr-16 md:pr-14">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2 gap-2">
                         <div className="flex flex-col gap-2">
                            <div className="flex items-center gap-2">
                                <span className="bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 px-2 py-0.5 rounded text-[10px] uppercase font-black tracking-wider">Avaliação</span>
                                <h3 className="font-bold text-white truncate text-base">{item.title}</h3>
                            </div>
                            <div className="flex items-center gap-2 flex-wrap">
                                <ScoreBadge score={calculateScore(item.criteria)} className="px-1.5 py-0.5 text-[10px] shadow-sm" />
                                <div className="scale-75 origin-left"><StarRating score={calculateScore(item.criteria)} /></div>
                                <div className="flex items-center gap-1.5 ml-1 text-slate-400">
                                   {item.isPlatinum && <Trophy className="w-3.5 h-3.5 text-blue-400" />}
                                   {item.is100Percent && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                                   {item.isCompleted && <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400" />}
                                   {item.isPaused && <Clock className="w-3.5 h-3.5 text-amber-400" />}
                                   {item.isDropped && <XCircle className="w-3.5 h-3.5 text-rose-400" />}
                                   {item.isFavorite && <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />}
                                </div>
                            </div>
                         </div>
                         <span className="text-xs text-slate-500 whitespace-nowrap hidden sm:block">{getTimeAgo(item.date, now)}</span>
                      </div>
                      <p className="text-xs text-slate-400 line-clamp-2 italic leading-relaxed">"{item.review}"</p>
                      
                      <div className="mt-2">
                         <ActionButtons item={item} type="review" user={user} onUpdateItem={handleItemUpdate} />
                      </div>
                    </div>
                  </div>
                );
              }
            })}
          </div>
        )}
      </div>

    </div>
  );
}

// --- TELA: FORMULÁRIO RÁPIDO PARA BACKLOG ---
function BacklogForm({ game, onSave, onCancel }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const [formData, setFormData] = useState(game || {
    id: Date.now().toString(),
    title: '', platform: PLATFORMS[0], coverUrl: '', 
    isBacklog: true, backlogStatus: 'wantToPlay',
    timeHours: 0, timeMinutes: 0, isPlatinum: false, is100Percent: false, isCompleted: false, isDropped: false, isPaused: false, isFavorite: false, review: '', criteria: getInitialCriteria(0)
  });

  const [showDropdown, setShowDropdown] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [manualCoverMode, setManualCoverMode] = useState(false); 
  const [showUrlInput, setShowUrlInput] = useState(false);
  const wrapperRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) setShowDropdown(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [wrapperRef]);

  const handleTitleChange = (e) => {
    const value = e.target.value;
    setFormData({ ...formData, title: value });
    if (value.trim().length > 0) {
      const filtered = GAME_DATABASE.filter(g => g.title.toLowerCase().includes(value.toLowerCase()));
      setSuggestions(filtered);
      setShowDropdown(true);
    } else {
      setShowDropdown(false);
    }
  };

  const handleSelectGame = (selectedGame) => {
    setFormData({ ...formData, title: selectedGame.title, coverUrl: selectedGame.coverUrl });
    setManualCoverMode(false);
    setShowDropdown(false);
  };

  const handleManualAdd = () => {
    setShowDropdown(false);
    if (!manualCoverMode) setFormData(prev => ({ ...prev, coverUrl: '' }));
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      if (formData.title && !showDropdown && !manualCoverMode) {
         const found = GAME_DATABASE.find(g => g.title.toLowerCase() === formData.title.toLowerCase());
         if (found && formData.coverUrl !== found.coverUrl) {
            setFormData(prev => ({ ...prev, coverUrl: found.coverUrl }));
         }
      }
    }, 800);
    return () => clearTimeout(timer);
  }, [formData.title, showDropdown, manualCoverMode]);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, coverUrl: reader.result }));
        setManualCoverMode(true);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if(name === 'coverUrl') setManualCoverMode(true);
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-2xl mx-auto pb-20 relative">
      <div className="bg-[#1e293b] rounded-2xl border border-slate-700 shadow-xl p-6 mb-8 flex flex-col gap-6">
        
        <div className="flex items-center justify-between border-b border-slate-700 pb-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2"><BookmarkPlus className="w-5 h-5 text-indigo-400"/> Adicionar ao Backlog</h2>
          <button onClick={onCancel} className="text-slate-400 hover:text-white transition-colors"><X className="w-6 h-6" /></button>
        </div>

        <div className="flex flex-col sm:flex-row gap-6">
          <div className="flex-1 space-y-4">
            
            <div ref={wrapperRef} className="relative">
              <label className="block text-sm font-medium text-slate-400 mb-1">Nome do Jogo *</label>
              <input type="text" name="title" value={formData.title} onChange={handleTitleChange} required autoComplete="off" placeholder="Ex: Elden Ring" className="w-full bg-[#0f172a] border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500" />
              {showDropdown && (
                <ul className="absolute z-50 w-full mt-2 bg-[#1e293b] border border-slate-600 rounded-lg shadow-2xl max-h-64 overflow-y-auto">
                  {suggestions.map((s, idx) => (
                    <li key={idx} onClick={() => handleSelectGame(s)} className="px-4 py-3 hover:bg-[#0f172a] cursor-pointer text-sm text-slate-200 border-b border-slate-700 flex items-center gap-3 transition-colors">
                      <img src={s.coverUrl} className="w-8 h-10 object-cover rounded bg-slate-800" alt="" />
                      <span className="font-semibold">{s.title}</span>
                    </li>
                  ))}
                  {formData.title.length > 0 && (
                    <li onClick={handleManualAdd} className="px-4 py-3 hover:bg-indigo-600/20 cursor-pointer text-sm text-indigo-400 flex items-center gap-2 transition-colors">
                      <Plus className="w-4 h-4" />
                      <span>Adicionar "{formData.title}" ao Backlog</span>
                    </li>
                  )}
                </ul>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">Plataforma</label>
              <select name="platform" value={formData.platform} onChange={handleChange} className="w-full bg-[#0f172a] border border-slate-700 rounded-lg px-3 py-2.5 text-white focus:outline-none focus:border-indigo-500">
                {PLATFORMS.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">Status</label>
              <div className="flex gap-2">
                <button 
                  onClick={() => setFormData({...formData, backlogStatus: 'wantToPlay'})} 
                  className={`flex-1 py-2 rounded-lg text-sm font-bold transition-colors ${formData.backlogStatus === 'wantToPlay' ? 'bg-orange-600 text-white' : 'bg-[#0f172a] text-slate-400 border border-slate-700'}`}
                >
                  Quero Jogar
                </button>
                <button 
                  onClick={() => setFormData({...formData, backlogStatus: 'playing'})} 
                  className={`flex-1 py-2 rounded-lg text-sm font-bold transition-colors ${formData.backlogStatus === 'playing' ? 'bg-blue-600 text-white' : 'bg-[#0f172a] text-slate-400 border border-slate-700'}`}
                >
                  Jogando
                </button>
              </div>
            </div>
          </div>

          <div className="w-full sm:w-40 flex-shrink-0 flex flex-col items-center">
            <label className="block text-sm font-medium text-slate-400 mb-2 text-center">Capa</label>
            <div className="w-full aspect-[2/3] bg-[#0f172a] border-2 border-dashed border-slate-600 rounded-xl overflow-hidden flex items-center justify-center relative group mb-3">
              {formData.coverUrl ? (
                <img src={formData.coverUrl} alt="Capa" className="w-full h-full object-cover" />
              ) : (
                <ImagePlus className="w-8 h-8 text-slate-500" />
              )}
            </div>
            {showUrlInput ? (
              <div className="w-full relative flex items-center">
                <input type="text" name="coverUrl" value={formData.coverUrl} onChange={handleChange} placeholder="URL..." className="w-full bg-[#0f172a] border border-indigo-500 rounded-lg pr-6 pl-2 py-1 text-xs text-white" />
                <button onClick={() => setShowUrlInput(false)} className="absolute right-1 text-slate-400"><X className="w-3 h-3" /></button>
              </div>
            ) : (
              <div className="flex gap-2 w-full">
                  <button onClick={() => fileInputRef.current?.click()} className="flex-1 bg-[#0f172a] hover:bg-slate-700 border border-slate-700 py-1.5 rounded-lg text-xs font-medium text-slate-300">PC</button>
                  <button onClick={() => setShowUrlInput(true)} className="flex-1 bg-[#0f172a] hover:bg-slate-700 border border-slate-700 py-1.5 rounded-lg text-xs font-medium text-slate-300">Link</button>
              </div>
            )}
            <input type="file" ref={fileInputRef} onChange={handleFileUpload} accept="image/*" className="hidden" />
          </div>
        </div>

        <button onClick={() => onSave(formData)} disabled={!formData.title} className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-700 text-white py-3 rounded-xl font-bold transition-all shadow-lg mt-2">
          Salvar no Backlog
        </button>
      </div>
    </div>
  );
}

// --- TELA 2: FORMULÁRIO DE AVALIAÇÃO PRINCIPAL ---
function GameForm({ game, onSave, onCancel, calculateScore }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const [formData, setFormData] = useState(() => {
    const initial = game || {
      id: Date.now().toString(),
      title: '', platform: PLATFORMS[0], coverUrl: '', timeHours: 0, timeMinutes: 0,
      isPlatinum: false, is100Percent: false, isCompleted: false, isDropped: false, isPaused: false, isFavorite: false, review: '', 
      criteria: getInitialCriteria(0),
      isBacklog: false, backlogStatus: null 
    };
    // Trava de segurança para impedir critérios cinzentos/nulos
    initial.criteria = { ...getInitialCriteria(0), ...(initial.criteria || {}) };
    return initial;
  });

  const [showDropdown, setShowDropdown] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [manualCoverMode, setManualCoverMode] = useState(false); 
  const [showUrlInput, setShowUrlInput] = useState(false);
  
  const [showAiModal, setShowAiModal] = useState(false);
  const [extraNotes, setExtraNotes] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiError, setAiError] = useState('');
  
  const wrapperRef = useRef(null);
  const fileInputRef = useRef(null);

  const hourOptions = Array.from({ length: 501 }, (_, i) => i);
  const minuteOptions = Array.from({ length: 60 }, (_, i) => i);

  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) setShowDropdown(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [wrapperRef]);

  const handleTitleChange = (e) => {
    const value = e.target.value;
    setFormData({ ...formData, title: value });
    
    if (value.trim().length > 0) {
      const filtered = GAME_DATABASE.filter(g => g.title.toLowerCase().includes(value.toLowerCase()));
      setSuggestions(filtered);
      setShowDropdown(true);
    } else {
      setShowDropdown(false);
    }
  };

  const handleSelectGame = (selectedGame) => {
    setFormData({ ...formData, title: selectedGame.title, coverUrl: selectedGame.coverUrl });
    setManualCoverMode(false);
    setShowDropdown(false);
  };

  const handleManualAdd = () => {
    setShowDropdown(false);
    if (!manualCoverMode) {
       setFormData(prev => ({ ...prev, coverUrl: '' }));
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      if (formData.title && !showDropdown && !manualCoverMode) {
         const found = GAME_DATABASE.find(g => g.title.toLowerCase() === formData.title.toLowerCase());
         if (found && formData.coverUrl !== found.coverUrl) {
            setFormData(prev => ({ ...prev, coverUrl: found.coverUrl }));
         }
      }
    }, 800);
    return () => clearTimeout(timer);
  }, [formData.title, showDropdown, manualCoverMode]);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, coverUrl: reader.result }));
        setManualCoverMode(true);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
    if(name === 'coverUrl') setManualCoverMode(true);
  };

  const handleCriteriaChange = (index, value) => {
    setFormData({ ...formData, criteria: { ...formData.criteria, [index]: parseInt(value, 10) }});
  };

  const handleResetCriteria = () => {
    setFormData(prev => ({ ...prev, criteria: getInitialCriteria(0) }));
  };

  const handleGenerateReview = async () => {
    if (!formData.title) {
      setAiError("Por favor, preencha o Nome do Jogo antes de gerar a análise.");
      return;
    }
    
    setIsGenerating(true);
    setAiError('');

    let positives = [];
    let negatives = [];
    let index = 0;
    Object.values(CRITERIA_CATEGORIES).forEach(list => {
      list.forEach(text => {
        if (formData.criteria[index] === 2) positives.push(text);
        else if (formData.criteria[index] === 0) negatives.push(text);
        index++;
      });
    });

    const prompt = `Escreva uma análise (review) humanizada, autêntica, única e exclusiva, em linguagem comum e em primeira pessoa, sobre o jogo "${formData.title}" (${formData.platform}).
    A análise deve parecer que foi escrita por um jogador real a contar a sua experiência para outros jogadores.

    INSTRUÇÕES DE ESTRUTURA E PESQUISA:
    1. PESQUISA NA WEB: Use a internet para pesquisar sobre o jogo. O primeiro parágrafo deve ser um resumo introdutório sobre a premissa e o enredo geral do jogo.
    2. ENRIQUECIMENTO: Leia informações e outras análises do jogo na internet que sigam a mesma linha da minha avaliação abaixo. Use esses fatos adicionais e curiosidades para enriquecer o texto.
    3. AVALIAÇÃO: Após a introdução, crie 2 a 4 parágrafos baseados fortemente nos meus critérios e observações abaixo. Justifique as opiniões de forma detalhada e natural.
    4. LINGUAGEM: Use palavras simples, evite parecer um robô ou um texto gerado por IA. Não use listas, marcadores ou formatação Markdown complexa.
    
    A MINHA AVALIAÇÃO (O que achei do jogo):
    - O que eu GOSTEI e APROVEI MUITO (pontos fortes):
    ${positives.length > 0 ? positives.map(c => `- ${c}`).join('\n') : '(Nenhum ponto ótimo destacado)'}
    
    - O que NÃO GOSTEI ou DEIXOU A DESEJAR (pontos fracos):
    ${negatives.length > 0 ? negatives.map(c => `- ${c}`).join('\n') : '(Nenhum ponto mau destacado)'}
    
    - MINHAS OBSERVAÇÕES EXTRAS (Integre isto de forma natural no raciocínio):
    ${extraNotes ? extraNotes : '(Nenhuma observação extra)'}`;

    const apiKey = ""; 
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;
    
    const payload = {
      contents: [{ parts: [{ text: prompt }] }],
      tools: [{ google_search: {} }],
      systemInstruction: { parts: [{ text: "Você é um gamer escrevendo uma análise no seu diário pessoal. Faça pesquisas na web para obter contexto real do jogo. Não pareça um robô. Use linguagem humana, acessível, autêntica e apaixonada." }] }
    };

    let retries = 5;
    let delay = 1000;
    let success = false;
    let generatedText = "";

    while (retries > 0 && !success) {
      try {
        const response = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (!response.ok) throw new Error('Falha na API');
        const data = await response.json();
        generatedText = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
        success = true;
      } catch (error) {
        retries--;
        await new Promise(res => setTimeout(res, delay));
        delay *= 2;
      }
    }

    if (success) {
      setFormData(prev => ({ ...prev, review: generatedText.trim() }));
      setShowAiModal(false);
      setExtraNotes(''); 
    } else {
      setAiError("Houve uma instabilidade na ligação com a IA. Tente novamente.");
    }
    setIsGenerating(false);
  };

  const handleSaveAndConvert = () => {
    onSave({ ...formData, isBacklog: false, backlogStatus: null });
  };

  const currentScore = calculateScore(formData.criteria);
  let globalCriteriaIndex = 0;

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-5xl mx-auto pb-20 relative">
      
      {showAiModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#1e293b] border border-indigo-500/30 rounded-2xl p-6 max-w-lg w-full shadow-2xl shadow-indigo-500/10 animate-in zoom-in-95 duration-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-indigo-500/20 p-2 rounded-xl text-indigo-400">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Gerar Análise com IA</h3>
                <p className="text-slate-400 text-xs">A IA vai ler as suas notas e critérios para criar o texto.</p>
              </div>
            </div>
            
            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Quer adicionar alguma observação extra? (Opcional)
              </label>
              <textarea 
                value={extraNotes} onChange={(e) => setExtraNotes(e.target.value)}
                placeholder="Ex: Achei o boss final muito fácil, mas a banda sonora compensou tudo..."
                rows="4"
                className="w-full bg-[#0f172a] border border-slate-700 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-indigo-500 resize-none"
                disabled={isGenerating}
              ></textarea>
              {aiError && <p className="text-rose-400 text-xs mt-2">{aiError}</p>}
            </div>

            <div className="flex gap-3 justify-end">
              <button 
                onClick={() => { setShowAiModal(false); setAiError(''); }} 
                className="px-4 py-2 rounded-lg text-sm font-medium text-slate-300 hover:bg-slate-700 transition-colors"
                disabled={isGenerating}
              >
                Cancelar
              </button>
              <button 
                onClick={handleGenerateReview} 
                disabled={isGenerating}
                className="flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-bold bg-indigo-600 hover:bg-indigo-500 text-white transition-all disabled:opacity-70"
              >
                {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                {isGenerating ? 'A escrever...' : 'Gerar Texto'}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="bg-[#1e293b] rounded-2xl border border-slate-700 shadow-xl p-4 sm:p-6 mb-8 flex flex-col sm:flex-row justify-between items-center sticky top-16 sm:top-20 z-40 gap-4">
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <button onClick={onCancel} className="p-2 hover:bg-slate-700 rounded-full transition-colors flex-shrink-0"><ArrowLeft className="w-6 h-6" /></button>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white">{formData.isBacklog ? 'Avaliar jogo do Backlog' : (game ? 'Editar Avaliação' : 'Nova Avaliação')}</h2>
            <p className="text-slate-400 text-xs sm:text-sm">Preencha os dados e os critérios da grelha.</p>
          </div>
        </div>
        <div className="flex items-center gap-6 w-full sm:w-auto justify-end">
          <div className="text-center hidden sm:block">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Nota Atual</p>
            <ScoreBadge score={currentScore} className="w-16 h-10 text-lg mx-auto" />
            <StarRating score={currentScore} />
          </div>
          <button onClick={handleSaveAndConvert} disabled={!formData.title} className="flex items-center justify-center gap-2 w-full sm:w-auto bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-700 disabled:text-slate-500 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-indigo-600/20">
            <Save className="w-5 h-5" />Guardar
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-8">
        
        <div className="bg-[#1e293b] rounded-2xl border border-slate-700 p-4 sm:p-6 shadow-lg">
          <h3 className="text-lg font-bold text-white border-b border-slate-700 pb-3 mb-5">Informações do Jogo</h3>
          
          <div className="flex flex-col lg:flex-row gap-8 items-start">
            
            <div className="flex-1 w-full min-w-0 space-y-5">
              <div ref={wrapperRef} className="relative">
                <label className="block text-sm font-medium text-slate-400 mb-1">Nome do Jogo *</label>
                <input type="text" name="title" value={formData.title} onChange={handleTitleChange} required autoComplete="off" placeholder="Digite o nome..." className="w-full bg-[#0f172a] border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                  
                  {showDropdown && (
                    <ul className="absolute z-50 w-full mt-2 bg-[#1e293b] border border-slate-600 rounded-lg shadow-2xl max-h-64 overflow-y-auto">
                      {suggestions.map((s, idx) => (
                        <li key={idx} onClick={() => handleSelectGame(s)} className="px-4 py-3 hover:bg-[#0f172a] cursor-pointer text-sm text-slate-200 border-b border-slate-700 flex items-center gap-3 transition-colors">
                          <img src={s.coverUrl} className="w-8 h-10 object-cover rounded bg-slate-800" alt="" />
                          <span className="font-semibold">{s.title}</span>
                        </li>
                      ))}
                      {formData.title.length > 0 && (
                        <li onClick={handleManualAdd} className="px-4 py-3 hover:bg-indigo-600/20 cursor-pointer text-sm text-indigo-400 flex items-center gap-2 transition-colors">
                          <Plus className="w-4 h-4" />
                          <span>Adicionar "{formData.title}" como novo jogo</span>
                        </li>
                      )}
                    </ul>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1 min-w-0">
                    <label className="block text-sm font-medium text-slate-400 mb-1">Plataforma</label>
                    <select name="platform" value={formData.platform} onChange={handleChange} className="w-full bg-[#0f172a] border border-slate-700 rounded-lg px-3 py-2.5 text-white focus:outline-none focus:border-indigo-500 text-sm">
                      {PLATFORMS.map(p => <option key={p} value={p}>{p}</option>)}
                    </select>
                  </div>
                  <div className="flex-shrink-0">
                    <label className="block text-sm font-medium text-slate-400 mb-1 sm:text-center">Horas Jogadas</label>
                    <div className="flex items-center sm:justify-center gap-1">
                      <select name="timeHours" value={formData.timeHours} onChange={handleChange} className="w-20 bg-[#0f172a] border border-slate-700 rounded-lg px-2 py-2.5 text-white focus:outline-none focus:border-indigo-500 text-center appearance-none cursor-pointer">
                        {hourOptions.map(h => <option key={`h-${h}`} value={h}>{h}</option>)}
                      </select>
                      <span className="text-slate-400 font-bold">:</span>
                      <select name="timeMinutes" value={formData.timeMinutes} onChange={handleChange} className="w-16 bg-[#0f172a] border border-slate-700 rounded-lg px-2 py-2.5 text-white focus:outline-none focus:border-indigo-500 text-center appearance-none cursor-pointer">
                        {minuteOptions.map(m => <option key={`m-${m}`} value={m}>{String(m).padStart(2, '0')}</option>)}
                      </select>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-2 gap-y-4 pt-5 border-t border-slate-700 mt-4">
                  <label className="flex items-center gap-1.5 cursor-pointer group">
                    <div className={`w-5 h-5 flex-shrink-0 rounded flex items-center justify-center border transition-colors ${formData.isPlatinum ? 'bg-indigo-600 border-indigo-600' : 'bg-[#0f172a] border-slate-600 group-hover:border-indigo-400'}`}>
                      {formData.isPlatinum && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                    </div>
                    <input type="checkbox" name="isPlatinum" checked={formData.isPlatinum} onChange={handleChange} className="hidden" />
                    <span className="text-sm font-medium text-slate-300 flex items-center gap-1"><Trophy className="w-3 h-3 text-blue-400 flex-shrink-0" /> Platinado</span>
                  </label>

                  <label className="flex items-center gap-1.5 cursor-pointer group">
                    <div className={`w-5 h-5 flex-shrink-0 rounded flex items-center justify-center border transition-colors ${formData.is100Percent ? 'bg-indigo-600 border-indigo-600' : 'bg-[#0f172a] border-slate-600 group-hover:border-indigo-400'}`}>
                      {formData.is100Percent && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                    </div>
                    <input type="checkbox" name="is100Percent" checked={formData.is100Percent} onChange={handleChange} className="hidden" />
                    <span className="text-sm font-medium text-slate-300 flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-emerald-400 flex-shrink-0" /> 100% Completo</span>
                  </label>

                  <label className="flex items-center gap-1.5 cursor-pointer group">
                    <div className={`w-5 h-5 flex-shrink-0 rounded flex items-center justify-center border transition-colors ${formData.isCompleted ? 'bg-indigo-600 border-indigo-600' : 'bg-[#0f172a] border-slate-600 group-hover:border-indigo-400'}`}>
                      {formData.isCompleted && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                    </div>
                    <input type="checkbox" name="isCompleted" checked={formData.isCompleted} onChange={handleChange} className="hidden" />
                    <span className="text-sm font-medium text-slate-300 flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-indigo-400 flex-shrink-0" /> Concluído</span>
                  </label>

                  <label className="flex items-center gap-1.5 cursor-pointer group">
                    <div className={`w-5 h-5 flex-shrink-0 rounded flex items-center justify-center border transition-colors ${formData.isPaused ? 'bg-indigo-600 border-indigo-600' : 'bg-[#0f172a] border-slate-600 group-hover:border-indigo-400'}`}>
                      {formData.isPaused && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                    </div>
                    <input type="checkbox" name="isPaused" checked={formData.isPaused} onChange={handleChange} className="hidden" />
                    <span className="text-sm font-medium text-slate-300 flex items-center gap-1"><Clock className="w-3 h-3 text-amber-500 flex-shrink-0" /> Pausado</span>
                  </label>

                  <label className="flex items-center gap-1.5 cursor-pointer group">
                    <div className={`w-5 h-5 flex-shrink-0 rounded flex items-center justify-center border transition-colors ${formData.isDropped ? 'bg-indigo-600 border-indigo-600' : 'bg-[#0f172a] border-slate-600 group-hover:border-indigo-400'}`}>
                      {formData.isDropped && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                    </div>
                    <input type="checkbox" name="isDropped" checked={formData.isDropped} onChange={handleChange} className="hidden" />
                    <span className="text-sm font-medium text-slate-300 flex items-center gap-1"><XCircle className="w-3 h-3 text-rose-500 flex-shrink-0" /> Dropado</span>
                  </label>

                  <label className="flex items-center gap-1.5 cursor-pointer group">
                    <div className={`w-5 h-5 flex-shrink-0 rounded flex items-center justify-center border transition-colors ${formData.isFavorite ? 'bg-indigo-600 border-indigo-600' : 'bg-[#0f172a] border-slate-600 group-hover:border-indigo-400'}`}>
                      {formData.isFavorite && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                    </div>
                    <input type="checkbox" name="isFavorite" checked={formData.isFavorite} onChange={handleChange} className="hidden" />
                    <span className="text-sm font-medium text-slate-300 flex items-center gap-1"><Star className="w-3 h-3 text-yellow-500 flex-shrink-0" /> Favorito</span>
                  </label>
                </div>
              </div>

              <div className="w-full lg:w-64 pt-6 lg:pt-0 border-t lg:border-t-0 lg:border-l border-slate-700/50 lg:pl-8 flex flex-col items-center flex-shrink-0 mx-auto">
                <label className="block text-sm font-medium text-slate-400 mb-4 text-center">Capa do Jogo</label>
                
                <div className="w-full max-w-[220px] aspect-[2/3] bg-[#0f172a] border-2 border-dashed border-slate-600 rounded-xl overflow-hidden flex items-center justify-center relative shadow-inner group mb-4">
                  {formData.coverUrl ? (
                    <>
                      <img src={formData.coverUrl} alt="Capa" className="w-full h-full object-cover animate-in fade-in duration-500" onError={(e) => { e.target.src = 'https://placehold.co/400x600/1e293b/64748b?text=Sem+Capa'; }} />
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <button onClick={() => fileInputRef.current?.click()} className="bg-white/20 hover:bg-white/30 backdrop-blur text-white p-3 rounded-full transition-colors">
                          <Upload className="w-6 h-6" />
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="text-center p-4 flex flex-col items-center justify-center opacity-50 cursor-pointer hover:opacity-100 transition-opacity" onClick={() => fileInputRef.current?.click()}>
                      <ImagePlus className="w-8 h-8 text-slate-400 mb-2" />
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Adicionar Foto</span>
                    </div>
                  )}
                  <input type="file" ref={fileInputRef} onChange={handleFileUpload} accept="image/*" className="hidden" />
                </div>

                {showUrlInput ? (
                  <div className="w-full max-w-[220px] relative flex items-center animate-in zoom-in duration-200">
                    <input 
                      type="text" name="coverUrl" value={formData.coverUrl} onChange={handleChange} 
                      placeholder="Cole o link (URL)..." 
                      className="w-full bg-[#0f172a] border border-indigo-500/50 rounded-lg pr-8 pl-3 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                      autoFocus
                    />
                    <button onClick={() => setShowUrlInput(false)} className="absolute right-2 text-slate-400 hover:text-white">
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ) : (
                  <div className="flex gap-2 w-full max-w-[220px]">
                     <button onClick={() => fileInputRef.current?.click()} className="flex-1 flex items-center justify-center gap-1 bg-[#1e293b] hover:bg-slate-700 border border-slate-700 py-1.5 rounded-lg text-xs font-medium text-slate-300 transition-colors">
                       <Upload className="w-3.5 h-3.5" /> PC
                     </button>
                     <button onClick={() => setShowUrlInput(true)} className="flex-1 flex items-center justify-center gap-1 bg-[#1e293b] hover:bg-slate-700 border border-slate-700 py-1.5 rounded-lg text-xs font-medium text-slate-300 transition-colors">
                       <LinkIcon className="w-3.5 h-3.5" /> Link
                     </button>
                  </div>
                )}
              </div>

            </div>
          </div>

        <div className="bg-[#1e293b] rounded-2xl border border-slate-700 p-4 sm:p-6 shadow-lg">
          <div className="flex justify-between items-center border-b border-slate-700 pb-4 mb-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <CheckCircle2 className="w-6 h-6 text-indigo-400" />
              Painel de Avaliação
            </h3>
            <button 
              onClick={handleResetCriteria}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-400 hover:text-white hover:bg-slate-700 border border-slate-700 hover:border-slate-500 transition-colors"
              title="Resetar todos os critérios para Mediano"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Limpar Critérios
            </button>
          </div>
          
          <div className="space-y-8">
            {Object.entries(CRITERIA_CATEGORIES).map(([category, criteriaList]) => (
              <div key={category}>
                <h4 className="text-sm font-black text-indigo-400 tracking-widest mb-4">{category}</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
                  {criteriaList.map((criterionText) => {
                    const currentIndex = globalCriteriaIndex++;
                    const currentValue = formData.criteria[currentIndex] !== undefined ? formData.criteria[currentIndex] : 0;
                    
                    return (
                      <div key={currentIndex} className={`flex items-start sm:items-center justify-between flex-col sm:flex-row gap-3 p-3 rounded-xl border transition-all ${currentValue === 2 ? 'bg-emerald-500/10 border-emerald-500/30 text-white' : currentValue === 0 ? 'bg-rose-500/10 border-rose-500/30 text-rose-100' : 'bg-[#0f172a] border-slate-700 text-slate-400 hover:border-slate-500'}`}>
                        <span className="text-xs font-medium leading-relaxed select-none flex-1">{criterionText}</span>
                        <select 
                          value={currentValue} 
                          onChange={(e) => handleCriteriaChange(currentIndex, e.target.value)}
                          className="w-full sm:w-auto bg-[#1e293b] border border-slate-700 rounded-lg px-2 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500 cursor-pointer"
                        >
                          <option value={0}>Mau</option>
                          <option value={1}>Mediano</option>
                          <option value={2}>Ótimo</option>
                        </select>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#1e293b] rounded-2xl border border-slate-700 p-4 sm:p-6 shadow-lg">
           <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-700 pb-3 mb-5 gap-4">
             <div>
               <h3 className="text-lg font-bold text-white flex items-center gap-2">
                 <List className="w-5 h-5 text-indigo-400" />
                 Review (Análise)
               </h3>
               <p className="text-slate-400 text-xs mt-1">Preencha todos os critérios acima antes de pedir para a IA gerar o texto.</p>
             </div>
             <button 
               onClick={() => setShowAiModal(true)}
               className="w-full sm:w-auto flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-xl text-sm font-bold transition-all shadow-lg shadow-indigo-600/20"
             >
               <Sparkles className="w-4 h-4" />
               Gerar com IA
             </button>
           </div>
           <textarea 
              name="review" value={formData.review} onChange={handleChange} 
              rows="8" placeholder="Escreva o que achou do jogo ou deixe a IA gerar o texto por si com base nas notas acima..." 
              className="w-full bg-[#0f172a] border border-slate-700 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 resize-none"
           ></textarea>
        </div>

      </div>
    </div>
  );
}

// --- TELA 3: DETALHES DO JOGO ---
function GameDetails({ game, score, onBack, onEdit, onDelete }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const scoreMap = { 0: 'Mau', 1: 'Mediano', 2: 'Ótimo' };
  const scoreColor = { 0: 'text-rose-500', 1: 'text-amber-500', 2: 'text-emerald-500' };
  
  const entries = game.diary_entries || [];

  let globalIdxMap = {};
  let idx = 0;
  Object.entries(CRITERIA_CATEGORIES).forEach(([cat, list]) => {
     list.forEach(c => { globalIdxMap[c] = idx++; });
  });

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-6xl mx-auto relative pb-20">
      
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#1e293b] border border-slate-700 rounded-2xl p-6 max-w-sm w-full shadow-2xl animate-in zoom-in-95 duration-200">
            <h3 className="text-xl font-bold text-white mb-2">Eliminar Avaliação?</h3>
            <p className="text-slate-400 mb-6 text-sm">
              Tem a certeza que deseja eliminar "<strong>{game.title}</strong>"? Esta ação não pode ser desfeita.
            </p>
            <div className="flex gap-3 justify-end">
              <button onClick={() => setShowDeleteConfirm(false)} className="px-4 py-2 rounded-lg text-sm font-medium text-slate-300 hover:bg-slate-700 transition-colors">
                Cancelar
              </button>
              <button onClick={onDelete} className="px-4 py-2 rounded-lg text-sm font-medium bg-rose-600 hover:bg-rose-500 text-white transition-colors">
                Sim, Eliminar
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="flex justify-between items-center mb-6">
        <button onClick={onBack} className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"><ArrowLeft className="w-5 h-5" /><span>Voltar ao Dashboard</span></button>
      </div>

      <div className="bg-[#1e293b] rounded-3xl border border-slate-700 overflow-hidden shadow-2xl mb-8 p-6 sm:p-8">
        <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-6">
            <div>
                <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-2">{game.title}</h1>
                <p className="text-slate-400 text-sm flex items-center gap-2 mb-3">Adicionado em {game.date ? new Date(game.date).toLocaleDateString('pt-PT') : 'Hoje'}</p>
                <PlatformBadge platform={game.platform} />
            </div>
            
            {/* Bloco de Nota, Estrelas e Ações no Canto Direito */}
            <div className="flex flex-col items-end flex-shrink-0 mt-2 md:mt-0">
                <ScoreBadge score={score} className="w-[116px] h-12 text-2xl shadow-xl border-2 border-[#1e293b] mb-2" />
                <StarRating score={score} />
                <div className="flex gap-2 mt-4">
                  <button onClick={onEdit} className="flex items-center gap-1.5 bg-[#0f172a] hover:bg-slate-700 border border-slate-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold transition-colors active:scale-95"><Edit3 className="w-3.5 h-3.5"/> Editar</button>
                  <button onClick={() => setShowDeleteConfirm(true)} className="flex items-center gap-1.5 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 text-rose-500 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors active:scale-95"><Trash2 className="w-3.5 h-3.5"/> Excluir</button>
                </div>
            </div>
        </div>

        <div className="flex flex-col md:flex-row gap-8 border-t border-slate-700/50 pt-8">
            <div className="w-48 sm:w-56 flex-shrink-0 flex flex-col mx-auto md:mx-0">
                <img src={game.coverUrl} alt={game.title} className="w-full aspect-[2/3] object-cover rounded-xl shadow-lg border border-slate-700" onError={(e) => { e.target.src = 'https://placehold.co/400x600/1e293b/64748b?text=Sem+Capa'; }} />
            </div>
            
            <div className="flex-1 flex flex-col min-w-0">
              <div className="flex flex-wrap items-start gap-4 content-start mb-6">
                <div className="flex items-center gap-3 bg-[#0f172a] px-4 py-2.5 rounded-xl border border-slate-700">
                  <Clock className="w-5 h-5 text-indigo-400" />
                  <div><p className="text-xs text-slate-400 font-medium">Tempo de Jogo</p><p className="text-white font-bold">{game.timeHours}h {game.timeMinutes}m</p></div>
                </div>
                {game.isPlatinum && (
                  <div className="flex items-center gap-3 bg-blue-500/10 px-4 py-2.5 rounded-xl border border-blue-500/20">
                    <Trophy className="w-5 h-5 text-blue-400" />
                    <div><p className="text-xs text-blue-400/80 font-medium">Status</p><p className="text-blue-400 font-bold">Platinado 100%</p></div>
                  </div>
                )}
                {game.is100Percent && (
                  <div className="flex items-center gap-3 bg-emerald-500/10 px-4 py-2.5 rounded-xl border border-emerald-500/20">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    <div><p className="text-xs text-emerald-400/80 font-medium">Progresso</p><p className="text-emerald-400 font-bold">100% Completo</p></div>
                  </div>
                )}
                {game.isCompleted && (
                  <div className="flex items-center gap-3 bg-indigo-500/10 px-4 py-2.5 rounded-xl border border-indigo-500/20">
                    <CheckCircle2 className="w-5 h-5 text-indigo-400" />
                    <div><p className="text-xs text-indigo-400/80 font-medium">Progresso</p><p className="text-indigo-400 font-bold">Concluído</p></div>
                  </div>
                )}
                {game.isDropped && (
                  <div className="flex items-center gap-3 bg-rose-500/10 px-4 py-2.5 rounded-xl border border-rose-500/20">
                    <XCircle className="w-5 h-5 text-rose-400" />
                    <div><p className="text-xs text-rose-400/80 font-medium">Status</p><p className="text-rose-400 font-bold">Dropado</p></div>
                  </div>
                )}
                {game.isPaused && (
                  <div className="flex items-center gap-3 bg-amber-500/10 px-4 py-2.5 rounded-xl border border-amber-500/20">
                    <Clock className="w-5 h-5 text-amber-400" />
                    <div><p className="text-xs text-amber-400/80 font-medium">Status</p><p className="text-amber-400 font-bold">Pausado</p></div>
                  </div>
                )}
                {game.isFavorite && (
                  <div className="flex items-center gap-3 bg-yellow-500/10 px-4 py-2.5 rounded-xl border border-yellow-500/20">
                    <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                    <div><p className="text-xs text-yellow-500/80 font-medium">Status</p><p className="text-yellow-500 font-bold">Favorito</p></div>
                  </div>
                )}
              </div>

              <div className="bg-[#0f172a]/50 p-5 rounded-2xl border border-slate-700/30 flex-1 flex flex-col relative w-full mt-2">
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2 border-b border-slate-700/50 pb-2">
                  <List className="w-4 h-4 text-indigo-400" /> Análise do Jogo
                </h3>
                <div className="prose prose-invert prose-sm overflow-y-auto max-h-[260px] pr-2 custom-scrollbar">
                  {game.review ? <p className="text-slate-300 leading-relaxed whitespace-pre-wrap">{game.review}</p> : <p className="text-slate-500 italic">Nenhuma análise escrita para este jogo.</p>}
                </div>
              </div>
            </div>
        </div>
      </div>

      <div className="mb-8">
        <div className="bg-[#1e293b] rounded-3xl border border-slate-700 p-6 sm:p-8 shadow-xl">
          <h3 className="text-xl font-bold text-white border-b border-slate-700 pb-4 mb-8 flex items-center gap-3"><CheckCircle2 className="w-6 h-6 text-indigo-400" />Critérios Avaliados</h3>
          
          <div className="columns-1 md:columns-2 gap-8 space-y-6">
            {Object.entries(CRITERIA_CATEGORIES).map(([category, criteriaList]) => (
              <div key={category} className="break-inside-avoid mb-6 bg-[#0f172a]/50 p-4 sm:p-5 rounded-xl border border-slate-700/30">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 border-b border-slate-700/50 pb-2">{category}</h4>
                <ul className="space-y-4">
                  {criteriaList.map((criterionText) => {
                    const cIndex = globalIdxMap[criterionText];
                    const isChecked = game.criteria[cIndex] !== undefined ? game.criteria[cIndex] : 0;
                    return (
                      <li key={criterionText} className="flex items-start gap-3">
                        <span className={`text-xs font-bold w-16 text-center py-1 rounded shadow-sm flex-shrink-0 ${scoreColor[isChecked]} bg-slate-800 border border-slate-700`}>{scoreMap[isChecked]}</span>
                        <span className="text-sm text-slate-300 leading-relaxed pt-0.5">{criterionText}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>

        </div>
      </div>
      
      {/* --- SECÇÃO: O DIÁRIO DE GAMEPLAY NO FUNDO DA AVALIAÇÃO --- */}
      {entries.length > 0 && (
        <div className="bg-[#1e293b] rounded-2xl border border-slate-700 p-6 sm:p-8 shadow-lg mt-8">
           <h3 className="text-xl font-bold text-white border-b border-slate-700 pb-4 mb-8 flex items-center gap-3">
             <BookOpen className="w-6 h-6 text-indigo-400"/> Os Seus Registos (Diário de Gameplay)
           </h3>
           <div className="space-y-6 max-w-4xl">
              {entries.map((entry, idx) => (
                <div key={entry.id || idx} className="relative pl-6 border-l-2 border-indigo-500/30 pb-2 group">
                   <div className="absolute w-3 h-3 bg-indigo-500 rounded-full -left-[7px] top-1 shadow-[0_0_10px_rgba(99,102,241,0.8)]"></div>
                   <div className="bg-[#0f172a] border border-slate-700/50 p-5 rounded-xl rounded-tl-none hover:border-indigo-500/30 transition-colors relative">
                      <p className="text-xs text-slate-500 font-bold mb-3 uppercase tracking-wider">
                        {new Date(entry.date).toLocaleString('pt-PT', {day:'2-digit', month:'short', year:'numeric', hour:'2-digit', minute:'2-digit'})}
                      </p>
                      <p className="text-slate-300 text-sm whitespace-pre-wrap leading-relaxed pr-4">{entry.text}</p>
                   </div>
                </div>
              ))}
           </div>
        </div>
      )}

    </div>
  );
}

// --- TELA 4: DIÁRIO DE GAMEPLAY ---
function GameDiary({ game, onBack, onSaveEntry, onEditEntry, onDeleteEntry }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const [text, setText] = useState('');
  const entries = game.diary_entries || [];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-5xl mx-auto pb-20 relative">
      <div className="bg-[#1e293b] rounded-2xl border border-slate-700 shadow-xl p-6 mb-8 flex items-center gap-4 sticky top-20 z-40">
         <button onClick={onBack} className="p-2 hover:bg-slate-700 rounded-full transition-colors flex-shrink-0">
           <ArrowLeft className="w-6 h-6 text-slate-400 hover:text-white" />
         </button>
         <div>
           <h2 className="text-2xl font-bold text-white flex items-center gap-2"><BookOpen className="w-6 h-6 text-indigo-400"/> Diário de Gameplay</h2>
           <p className="text-slate-400 text-sm">{game.title}</p>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Editor & Info Lateral */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-[#1e293b] rounded-2xl border border-slate-700 p-6 shadow-lg">
             <img src={game.coverUrl} className="w-full aspect-[2/3] object-cover rounded-xl shadow-inner mb-6" alt="Capa" onError={(e) => { e.target.src = 'https://placehold.co/400x600/1e293b/64748b?text=Sem+Capa'; }}/>
             <h3 className="text-lg font-bold text-white mb-2">Novo Registo</h3>
             <textarea 
               value={text} 
               onChange={(e) => setText(e.target.value)} 
               rows="5" 
               placeholder="O que aconteceu hoje na sua jornada?" 
               className="w-full bg-[#0f172a] border border-slate-700 rounded-lg p-3 text-white text-sm focus:border-indigo-500 focus:outline-none resize-none mb-4"
             ></textarea>
             <button 
               onClick={() => { if(text.trim()) { onSaveEntry(game, text); setText(''); } }} 
               className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-xl flex justify-center items-center gap-2 transition-all active:scale-95"
             >
               <Save className="w-5 h-5"/> Guardar no Diário
             </button>
          </div>
        </div>

        {/* Linha do Tempo (Timeline) */}
        <div className="lg:col-span-2">
           <div className="bg-[#1e293b] rounded-2xl border border-slate-700 p-6 shadow-lg min-h-[500px]">
              <h3 className="text-lg font-bold text-white border-b border-slate-700 pb-4 mb-6 flex items-center gap-2">
                <List className="w-5 h-5 text-indigo-400"/> Os Seus Registos
              </h3>
              
              {entries.length === 0 ? (
                <div className="text-center py-20 opacity-50">
                   <BookOpen className="w-12 h-12 mx-auto mb-4 text-slate-500"/>
                   <p className="text-slate-400">Nenhum registo ainda. Escreva a sua primeira anotação ao lado!</p>
                </div>
              ) : (
                <div className="space-y-6">
                   {entries.map((entry, idx) => (
                     <div key={entry.id || idx} className="relative pl-6 border-l-2 border-indigo-500/30 pb-2 group">
                        <div className="absolute w-3 h-3 bg-indigo-500 rounded-full -left-[7px] top-1 shadow-[0_0_10px_rgba(99,102,241,0.8)]"></div>
                        <div className="bg-[#0f172a] border border-slate-700/50 p-4 rounded-xl rounded-tl-none hover:border-indigo-500/30 transition-colors relative">
                           <div className="absolute top-4 right-4 flex gap-2 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                              <button onClick={() => {
                                 const newText = window.prompt("Edite o seu registo:", entry.text);
                                 if(newText && newText.trim() !== "") onEditEntry(entry.id, entry.text, newText);
                              }} className="p-1.5 text-slate-500 hover:text-indigo-400 bg-[#1e293b] rounded-lg shadow-md active:scale-95"><Edit3 size={14}/></button>
                              <button onClick={() => {
                                 if(window.confirm("Eliminar este registo? Ele será removido do seu diário e do Feed global.")) onDeleteEntry(entry.id, entry.text);
                              }} className="p-1.5 text-slate-500 hover:text-rose-400 bg-[#1e293b] rounded-lg shadow-md active:scale-95"><Trash2 size={14}/></button>
                           </div>
                           <p className="text-xs text-slate-500 font-bold mb-2 uppercase tracking-wider">
                             {new Date(entry.date).toLocaleString('pt-PT', {day:'2-digit', month:'short', year:'numeric', hour:'2-digit', minute:'2-digit'})}
                           </p>
                           <p className="text-slate-300 text-sm whitespace-pre-wrap leading-relaxed pr-16">{entry.text}</p>
                        </div>
                     </div>
                   ))}
                </div>
              )}
           </div>
        </div>
      </div>
    </div>
  );
}