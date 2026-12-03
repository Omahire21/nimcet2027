import { useState, useEffect, useRef, useCallback, lazy, Suspense } from 'react';
import { Play, Menu, Search, Bell, GraduationCap, ArrowLeft, User, CheckCircle2, LogOut, X } from 'lucide-react';
import clsx from 'clsx';
import { Channel, Playlist, Video, channelsData } from './data';
import { motion, AnimatePresence } from 'framer-motion';
import { loginWithGoogle, auth, db, logoutUser } from './firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { collection, onSnapshot, query, updateDoc, doc } from 'firebase/firestore';

const AdminPanel = lazy(() => import('./AdminPanel'));

type SyncedPlaylistData = {
  id: string;
  thumbnail: string;
  videoCount: number;
  videos: Video[];
};

type SyncNotification = {
  id: string;
  title: string;
  desc: string;
  time: string;
  channelId?: string;
  playlistId?: string;
};

const PLAYLIST_ID_ALIASES: Record<string, string> = {
  PLxCzCOWd7aiGz9donjtcDlaQEbaIu9viy: "PLxCzCOWd7aiGz9donHRrE9I3Mwn6XdP8p",
};

function playlistsDiffer(a: Playlist, b: Playlist): boolean {
  if (a.id !== b.id || a.videoCount !== b.videoCount || a.thumbnail !== b.thumbnail) return true;
  if (a.videos.length !== b.videos.length) return true;
  for (let i = 0; i < a.videos.length; i++) {
    const va = a.videos[i];
    const vb = b.videos[i];
    if (va.id !== vb.id || va.title !== vb.title || va.duration !== vb.duration || va.thumbnail !== vb.thumbnail) {
      return true;
    }
  }
  return false;
}

function reconcileWithDefaultCatalog(firestoreChannels: Channel[]): Channel[] {
  if (firestoreChannels.length === 0) return channelsData;

  const result = firestoreChannels.map((ch) => {
    const defaultCh = channelsData.find(
      (d) => d.id === ch.id || d.name.toLowerCase().trim() === ch.name.toLowerCase().trim()
    );
    if (!defaultCh) return ch;

    const existingIds = new Set(
      ch.playlists.map((p) => PLAYLIST_ID_ALIASES[p.id] || p.id)
    );
    const missingPlaylists = defaultCh.playlists.filter(
      (dp) => !existingIds.has(PLAYLIST_ID_ALIASES[dp.id] || dp.id)
    );

    const mergedChannel = {
      ...ch,
      youtubeChannelHandle: ch.youtubeChannelHandle || defaultCh.youtubeChannelHandle,
    };

    if (missingPlaylists.length === 0) return mergedChannel;
    return {
      ...mergedChannel,
      playlists: [...ch.playlists, ...missingPlaylists],
    };
  });

  for (const defaultCh of channelsData) {
    const exists = result.some(
      (ch) => ch.id === defaultCh.id || ch.name.toLowerCase().trim() === defaultCh.name.toLowerCase().trim()
    );
    if (!exists) result.push(defaultCh);
  }

  return result;
}

function mergeChannelsWithSynced(
  sourceChannels: Channel[],
  syncedMap: Record<string, SyncedPlaylistData>
): Channel[] {
  return sourceChannels.map((channel) => ({
    ...channel,
    playlists: channel.playlists.map((pl) => {
      const resolvedId = PLAYLIST_ID_ALIASES[pl.id] || pl.id;
      const live = syncedMap[pl.id] || syncedMap[resolvedId];
      if (!live || !live.videos || live.videos.length === 0) return pl;
      return {
        ...pl,
        id: live.id || resolvedId,
        thumbnail: live.thumbnail || pl.thumbnail,
        videoCount: live.videos.length,
        videos: live.videos,
      };
    }),
  }));
}

function App() {
  const [channels, setChannels] = useState<Channel[]>([]);
  const [activeChannel, setActiveChannel] = useState<Channel | null>(null);
  const [activePlaylist, setActivePlaylist] = useState<Playlist | null>(null);
  const [activeVideo, setActiveVideo] = useState<Video | null>(null);
  const [isAdminMode, setIsAdminMode] = useState(() => {
    try {
      return Boolean(sessionStorage.getItem('nimcet_console_token'));
    } catch {
      return false;
    }
  });
  const [isAdminLoginOpen, setIsAdminLoginOpen] = useState(false);
  const [adminUsername, setAdminUsername] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [adminLoginError, setAdminLoginError] = useState('');
  const [isAdminLoggingIn, setIsAdminLoggingIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const logoTapTimestampsRef = useRef<number[]>([]);
  const [notifications, setNotifications] = useState<SyncNotification[]>([]);
  const [unreadNotifications, setUnreadNotifications] = useState(0);
  const syncedMapRef = useRef<Record<string, SyncedPlaylistData>>({});
  const rawFirestoreChannelsRef = useRef<Channel[]>([]);
  const reconciledChannelsRef = useRef<Channel[]>([]);
  const lastSyncTimestampRef = useRef<number>(0);
  const isSyncingRef = useRef<boolean>(false);
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark';
    }
    return true;
  });

  const [user, setUser] = useState<{name: string, email: string, avatar: string} | null>(() => {
    const saved = localStorage.getItem('nimcet_user_v1');
    return saved ? JSON.parse(saved) : null;
  });
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(!user);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement>(null);
  const notificationsMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isProfileOpen && !isNotificationsOpen) return;
    const handleOutsideClick = (e: PointerEvent) => {
      const target = e.target as Node;
      if (isProfileOpen && profileMenuRef.current && !profileMenuRef.current.contains(target)) {
        setIsProfileOpen(false);
      }
      if (isNotificationsOpen && notificationsMenuRef.current && !notificationsMenuRef.current.contains(target)) {
        setIsNotificationsOpen(false);
      }
    };
    document.addEventListener('pointerdown', handleOutsideClick);
    return () => document.removeEventListener('pointerdown', handleOutsideClick);
  }, [isProfileOpen, isNotificationsOpen]);


  const syncActiveSelections = useCallback((updatedChannels: Channel[]) => {
    setActiveChannel((prevChannel) => {
      if (!prevChannel) {
        if (updatedChannels.length === 0) return null;
        return updatedChannels.find((c) => c.name.toLowerCase().includes("pw nimcet")) || updatedChannels[0];
      }
      return updatedChannels.find((c) => c.id === prevChannel.id) || prevChannel;
    });

    setActivePlaylist((prevPlaylist) => {
      if (!prevPlaylist) return null;
      const resolvedPrevId = PLAYLIST_ID_ALIASES[prevPlaylist.id] || prevPlaylist.id;
      for (const ch of updatedChannels) {
        const found = ch.playlists.find((p) => p.id === prevPlaylist.id || p.id === resolvedPrevId);
        if (found) return found;
      }
      return prevPlaylist;
    });

    setActiveVideo((prevVideo) => {
      if (!prevVideo) return null;
      for (const ch of updatedChannels) {
        for (const pl of ch.playlists) {
          const found = pl.videos.find((v) => v.id === prevVideo.id);
          if (found) return found;
        }
      }
      return prevVideo;
    });
  }, []);

  const syncPlaylistsFromYouTube = useCallback(async (sourceList?: Channel[], forceRefresh = false) => {
    const baseChannels = sourceList && sourceList.length > 0 ? sourceList : reconciledChannelsRef.current;
    if (!baseChannels || baseChannels.length === 0 || isSyncingRef.current) return;

    const now = Date.now();
    if (!forceRefresh && now - lastSyncTimestampRef.current < 45_000) return;

    const playlistIds: string[] = [];
    const channelHandles: string[] = [];
    baseChannels.forEach((ch) => {
      if (ch.youtubeChannelHandle) {
        channelHandles.push(ch.youtubeChannelHandle);
      }
      ch.playlists.forEach((pl) => {
        playlistIds.push(pl.id);
      });
    });
    if (playlistIds.length === 0 && channelHandles.length === 0) return;

    isSyncingRef.current = true;

    try {
      const response = await fetch("/api/sync-playlists", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ playlistIds, channelHandles, refresh: forceRefresh }),
      });
      if (!response.ok) return;

      const payload = await response.json();
      const incoming: Record<string, SyncedPlaylistData> = payload?.playlists || {};
      const discoveredByHandle: Record<string, Array<{ id: string; title: string }>> =
        payload?.channelPlaylists || {};
      if (Object.keys(incoming).length === 0 && Object.keys(discoveredByHandle).length === 0) return;

      syncedMapRef.current = { ...syncedMapRef.current, ...incoming };
      lastSyncTimestampRef.current = Date.now();

      const expandedBase = baseChannels.map((ch) => {
        if (!ch.youtubeChannelHandle) return ch;
        const discovered = discoveredByHandle[ch.youtubeChannelHandle] || [];
        if (discovered.length === 0) return ch;
        const existingIds = new Set(ch.playlists.map((p) => PLAYLIST_ID_ALIASES[p.id] || p.id));
        const newPlaylists: Playlist[] = discovered
          .filter((item) => !existingIds.has(item.id))
          .map((item) => ({
            id: item.id,
            title: item.title,
            thumbnail: incoming[item.id]?.thumbnail || "https://i.ytimg.com/vi/default/hqdefault.jpg",
            videoCount: incoming[item.id]?.videoCount || 0,
            videos: incoming[item.id]?.videos || [],
          }));
        if (newPlaylists.length === 0) return ch;
        return {
          ...ch,
          playlists: [...ch.playlists, ...newPlaylists],
        };
      });

      reconciledChannelsRef.current = expandedBase;
      const merged = mergeChannelsWithSynced(expandedBase, syncedMapRef.current);

      // Detect newly added or updated playlists compared to currently displayed channels
      setChannels((prevChannels) => {
        const baseline = prevChannels.length > 0 ? prevChannels : baseChannels;
        const newAlerts: SyncNotification[] = [];

        merged.forEach((nextCh) => {
          const prevCh = baseline.find((c) => c.id === nextCh.id);
          nextCh.playlists.forEach((nextPl) => {
            const resolvedId = PLAYLIST_ID_ALIASES[nextPl.id] || nextPl.id;
            const prevPl = prevCh?.playlists.find(
              (p) => p.id === nextPl.id || (PLAYLIST_ID_ALIASES[p.id] || p.id) === resolvedId
            );
            if (!prevPl) return;

            const prevVideoIds = new Set(prevPl.videos.map((v) => v.id));
            const addedVideos = nextPl.videos.filter((v) => !prevVideoIds.has(v.id));

            if (addedVideos.length > 0) {
              newAlerts.push({
                id: `${nextPl.id}-${Date.now()}`,
                title: `${addedVideos.length} New ${addedVideos.length === 1 ? "Video" : "Videos"} Added`,
                desc: `${nextPl.title}: "${addedVideos[addedVideos.length - 1].title}"`,
                time: "Just now",
                channelId: nextCh.id,
                playlistId: nextPl.id,
              });
            } else if (playlistsDiffer(prevPl, nextPl)) {
              newAlerts.push({
                id: `${nextPl.id}-${Date.now()}`,
                title: "Playlist Updated",
                desc: `${nextPl.title} synced with YouTube (${nextPl.videoCount} videos)`,
                time: "Just now",
                channelId: nextCh.id,
                playlistId: nextPl.id,
              });
            }
          });
        });

        if (newAlerts.length > 0) {
          setNotifications((prev) => [...newAlerts, ...prev].slice(0, 15));
          setUnreadNotifications((count) => count + newAlerts.length);
        }

        return merged;
      });

      syncActiveSelections(merged);

      // Persist changes back to Firestore if user is authenticated and rules permit
      if (auth.currentUser) {
        for (let i = 0; i < merged.length; i++) {
          const nextCh = merged[i];
          const rawCh = rawFirestoreChannelsRef.current.find((c) => c.id === nextCh.id);
          if (!rawCh || rawCh.id.startsWith("local-")) continue;

          const hasChanges =
            nextCh.playlists.length !== rawCh.playlists.length ||
            nextCh.playlists.some((pl, idx) => !rawCh.playlists[idx] || playlistsDiffer(rawCh.playlists[idx], pl));

          if (hasChanges) {
            try {
              await updateDoc(doc(db, "channels", nextCh.id), { playlists: nextCh.playlists });
            } catch {
              // Ignore if Firestore rules disallow client writes; live state is already updated
            }
          }
        }
      }
    } catch (err) {
      console.error("YouTube auto-sync failed:", err);
    } finally {
      isSyncingRef.current = false;
    }
  }, [syncActiveSelections]);

  // Sync with Firestore + auto-sync live YouTube changes
  useEffect(() => {
    const q = query(collection(db, "channels"));
    let initialSyncTriggered = false;

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const docs = snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Channel));
        rawFirestoreChannelsRef.current = docs;
        const baseDocs = reconcileWithDefaultCatalog(docs);
        reconciledChannelsRef.current = baseDocs;

        const merged = mergeChannelsWithSynced(baseDocs, syncedMapRef.current);
        setChannels(merged);
        syncActiveSelections(merged);
        setIsLoading(false);

        if (!initialSyncTriggered && baseDocs.length > 0) {
          initialSyncTriggered = true;
          void syncPlaylistsFromYouTube(baseDocs, false);
        }
      },
      () => {
        rawFirestoreChannelsRef.current = [];
        reconciledChannelsRef.current = channelsData;
        const merged = mergeChannelsWithSynced(channelsData, syncedMapRef.current);
        setChannels(merged);
        syncActiveSelections(merged);
        setIsLoading(false);
        if (!initialSyncTriggered) {
          initialSyncTriggered = true;
          void syncPlaylistsFromYouTube(channelsData, false);
        }
      }
    );

    const intervalId = window.setInterval(() => {
      void syncPlaylistsFromYouTube(undefined, false);
    }, 3 * 60 * 1000);

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        void syncPlaylistsFromYouTube(undefined, false);
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      unsubscribe();
      window.clearInterval(intervalId);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [syncActiveSelections, syncPlaylistsFromYouTube]);

  // Sync with real Firebase state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (fbUser) => {
      if (fbUser) {
        const userData = {
          name: fbUser.displayName || "User",
          email: fbUser.email || "",
          avatar: fbUser.photoURL || `https://ui-avatars.com/api/?name=${fbUser.displayName}&background=6366f1&color=fff`
        };
        setUser(userData);
        localStorage.setItem('nimcet_user_v1', JSON.stringify(userData));
        setIsAuthModalOpen(false);
      }
    });
    return () => unsubscribe();
  }, []);

  // Inject YouTube API globally once
  useEffect(() => {
    if (!(window as any).YT) {
      const tag = document.createElement('script');
      tag.src = "https://www.youtube.com/iframe_api";
      const firstScriptTag = document.getElementsByTagName('script')[0];
      firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);
    }
  }, []);

  // Handle Hardware Back Button
  useEffect(() => {
    const handlePopState = (e: PopStateEvent) => {
      const state = e.state;
      if (state) {
        // Restore state from history
        if (state.activeVideoId) {
          // If we have video info in state, we could restore it, 
          // but usually back means going up one level.
        } else if (state.activePlaylistId) {
          setActiveVideo(null);
        } else if (state.activeChannelId) {
          setActiveVideo(null);
          setActivePlaylist(null);
        } else {
          setActiveVideo(null);
          setActivePlaylist(null);
          setActiveChannel(channels[0] || null);
        }
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [channels]);

  // Push state on navigation
  useEffect(() => {
    const currentState = window.history.state;
    const newState = {
      activeChannelId: activeChannel?.id,
      activePlaylistId: activePlaylist?.id,
      activeVideoId: activeVideo?.id,
    };

    if (!currentState || currentState.activeVideoId !== newState.activeVideoId || 
        currentState.activePlaylistId !== newState.activePlaylistId || 
        currentState.activeChannelId !== newState.activeChannelId) {
      window.history.pushState(newState, "");
    }
  }, [activeChannel?.id, activePlaylist?.id, activeVideo?.id]);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const [progressData, setProgressData] = useState<Record<string, { watched: string[], lastWatchedId?: string }>>(() => {
    try {
      const saved = localStorage.getItem('nimcet_progress_v3');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const handleVideoClick = (playlist: Playlist, video: Video) => {
     setActiveVideo(video);
     setProgressData(prev => {
        const plData = prev[playlist.id] || { watched: [] };
        const newData = { ...prev, [playlist.id]: { ...plData, lastWatchedId: video.id } };
        localStorage.setItem('nimcet_progress_v3', JSON.stringify(newData));
        return newData;
     });
  };

  const markVideoCompleted = (playlistId: string, videoId: string) => {
    setProgressData(prev => {
      const plData = prev[playlistId] || { watched: [] };
      if (plData.watched.includes(videoId)) {
        handleAutoplay(playlistId, videoId);
        return prev;
      }
      const newWatched = [...plData.watched, videoId];
      const newData = { ...prev, [playlistId]: { ...plData, watched: newWatched } };
      localStorage.setItem('nimcet_progress_v3', JSON.stringify(newData));
      
      // Trigger autoplay logic
      handleAutoplay(playlistId, videoId);
      
      return newData;
    });
  };

  const handleAutoplay = (playlistId: string, currentVideoId: string) => {
    if (activePlaylist && activePlaylist.id === playlistId) {
      const currentIndex = activePlaylist.videos.findIndex(v => v.id === currentVideoId);
      if (currentIndex !== -1 && currentIndex < activePlaylist.videos.length - 1) {
        const nextVideo = activePlaylist.videos[currentIndex + 1];
        // Short delay to let the UI breathe
        setTimeout(() => {
          handleVideoClick(activePlaylist, nextVideo);
        }, 1000);
      }
    }
  };

  const openAdminPromptOrConsole = useCallback(() => {
    try {
      if (sessionStorage.getItem('nimcet_console_token')) {
        setIsAdminMode(true);
        return;
      }
    } catch {
      // Ignore storage errors
    }
    setAdminLoginError('');
    setIsAdminLoginOpen(true);
  }, []);

  const handleAdminLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAdminLoginError('');
    setIsAdminLoggingIn(true);
    try {
      const res = await fetch('/api/admin-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: adminUsername, password: adminPassword }),
      });
      const data = await res.json();
      if (!res.ok || !data?.ok) {
        setAdminLoginError(data?.error || 'Invalid credentials');
        return;
      }
      try {
        if (data.token) sessionStorage.setItem('nimcet_console_token', data.token);
      } catch {
        // Ignore storage errors
      }
      setAdminUsername('');
      setAdminPassword('');
      setIsAdminLoginOpen(false);
      setIsAdminMode(true);
    } catch {
      setAdminLoginError('Unable to reach server. Please try again.');
    } finally {
      setIsAdminLoggingIn(false);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        openAdminPromptOrConsole();
      } else if (e.key === 'Escape') {
        setIsAdminLoginOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [openAdminPromptOrConsole]);

  const resetToHome = () => {
    const now = Date.now();
    const recentTaps = [...logoTapTimestampsRef.current.filter((t) => now - t < 2000), now];
    logoTapTimestampsRef.current = recentTaps;

    if (recentTaps.length >= 5) {
      logoTapTimestampsRef.current = [];
      openAdminPromptOrConsole();
      return;
    }

    setActivePlaylist(null);
    setActiveVideo(null);
    setIsAdminMode(false);
  };

  return (
    <div className="fixed inset-0 overflow-hidden flex flex-col bg-slate-50 dark:bg-[#0a0c14] text-slate-900 dark:text-slate-100 font-sans transition-all duration-500 ease-in-out">
      {/* Header */}
      <header className="h-20 border-b border-slate-200 dark:border-white/5 bg-white/90 dark:bg-[#0f111a]/90 backdrop-blur-xl sticky top-0 z-[100] flex items-center justify-between px-4 md:px-8 transition-all duration-500">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsMobileMenuOpen(true)}
            className="p-2 hover:bg-slate-100 dark:hover:bg-white/5 rounded-full lg:hidden"
          >
            <Menu size={24} />
          </button>
          <div 
            onClick={resetToHome}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/40 transform group-hover:rotate-6 transition-transform">
              <GraduationCap className="text-white" size={24} />
            </div>
            <span className="text-2xl font-black tracking-tighter hidden sm:block">NIMCET<span className="text-indigo-600">2027</span></span>
          </div>
        </div>

        <div className="flex-1 max-w-2xl mx-8 relative hidden md:block">
          <div className={clsx(
            "flex items-center gap-3 px-4 py-2.5 rounded-2xl border transition-all duration-300",
            isSearchFocused ? "bg-white dark:bg-slate-900 border-indigo-500 shadow-lg shadow-indigo-500/10 scale-[1.02]" : "bg-slate-100 dark:bg-white/5 border-transparent"
          )}>
            <Search size={18} className={isSearchFocused ? "text-indigo-500" : "text-slate-400"} />
            <input 
              type="text" 
              placeholder="Search playlists, subjects, topics..." 
              className="bg-transparent border-none outline-none w-full text-sm font-medium"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
            />
          </div>
          
          <AnimatePresence>
            {searchQuery && isSearchFocused && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute top-full left-0 right-0 mt-3 bg-white dark:bg-[#1a1c29] border border-slate-200 dark:border-white/10 rounded-2xl shadow-2xl overflow-hidden z-[110]"
              >
                {(() => {
                  const query = searchQuery.toLowerCase();
                  const playlistResults: any[] = [];
                  const videoResults: any[] = [];

                  channels.forEach(c => {
                    c.playlists.forEach(p => {
                      if (p.title.toLowerCase().includes(query)) {
                        playlistResults.push({ ...p, channel: c });
                      }
                      p.videos.forEach(v => {
                        if (v.title.toLowerCase().includes(query)) {
                          videoResults.push({ ...v, playlist: p, channel: c });
                        }
                      });
                    });
                  });

                  if (playlistResults.length === 0 && videoResults.length === 0) {
                    return <div className="p-8 text-center text-slate-500 text-sm">No results found for "{searchQuery}"</div>;
                  }

                  return (
                    <div className="flex flex-col">
                      {playlistResults.length > 0 && (
                        <div className="p-2 bg-slate-50 dark:bg-white/5 uppercase text-[10px] font-bold tracking-widest text-slate-500">Playlists</div>
                      )}
                      {playlistResults.map(p => (
                        <div key={`pl-${p.id}`} onClick={() => { setActiveChannel(p.channel); setActivePlaylist(p); setActiveVideo(null); setSearchQuery(''); }} className="p-3 hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer flex items-center gap-4 border-b last:border-0 border-slate-100 dark:border-white/5">
                           <img src={p.thumbnail} alt="" className="w-16 aspect-video rounded-lg object-cover" />
                           <div className="flex-1 min-w-0 overflow-hidden">
                             <h4 className="text-sm font-bold truncate">{p.title}</h4>
                             <p className="text-[10px] text-slate-500 truncate">{p.channel.name}</p>
                           </div>
                        </div>
                      ))}
                      {videoResults.length > 0 && (
                        <div className="p-2 bg-slate-50 dark:bg-white/5 uppercase text-[10px] font-bold tracking-widest text-slate-500 mt-2">Lectures</div>
                      )}
                      {videoResults.map((v, i) => (
                        <div key={`vid-${v.id}-${i}`} onClick={() => { setActiveChannel(v.channel); setActivePlaylist(v.playlist); handleVideoClick(v.playlist, v); setSearchQuery(''); }} className="p-3 hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer flex items-center gap-4 border-b last:border-0 border-slate-100 dark:border-white/5">
                           <div className="w-16 aspect-video rounded-lg bg-slate-200 dark:bg-slate-800 flex items-center justify-center overflow-hidden flex-shrink-0">
                             <img src={v.thumbnail} alt="" className="w-full h-full object-cover" />
                           </div>
                           <div className="flex-1 min-w-0 overflow-hidden">
                             <h4 className="text-sm font-bold truncate">{v.title}</h4>
                             <p className="text-[10px] text-slate-500 truncate">{v.playlist.title}</p>
                           </div>
                        </div>
                      ))}
                    </div>
                  );
                })()}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex items-center gap-4">
          <button onClick={() => setIsDark(!isDark)} className="p-2 hover:bg-slate-200 dark:hover:bg-white/5 rounded-full transition-colors relative mr-2 text-slate-500 dark:text-slate-400">
            {isDark ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
            )}
          </button>
          
          <div className="relative" ref={notificationsMenuRef}>
            <button onClick={() => { setIsNotificationsOpen(!isNotificationsOpen); setUnreadNotifications(0); }} className={clsx("p-2 rounded-full transition-colors relative", isNotificationsOpen ? "bg-indigo-50 dark:bg-indigo-900/40 text-indigo-500" : "hover:bg-slate-200 dark:hover:bg-white/5 text-slate-500 dark:text-slate-400")}>
              <Bell size={20} />
              {unreadNotifications > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border border-white dark:border-[#141621]"></span>
              )}
            </button>
            <AnimatePresence>
              {isNotificationsOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setIsNotificationsOpen(false)} />
                  <motion.div initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.95 }} className="absolute right-0 mt-3 w-80 bg-white dark:bg-[#1a1c29] border border-slate-200 dark:border-white/10 rounded-2xl shadow-2xl z-50 overflow-hidden">
                    <div className="p-4 border-b border-slate-100 dark:border-white/5 flex items-center justify-between">
                      <h3 className="font-bold">Notifications</h3>
                      {notifications.length > 0 && (
                        <span className="text-[10px] bg-indigo-500 text-white px-2 py-0.5 rounded-full">{notifications.length} New</span>
                      )}
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      {notifications.length > 0 ? (
                        notifications.map((n) => (
                          <div
                            key={n.id}
                            onClick={() => {
                              if (n.channelId && n.playlistId) {
                                const ch = channels.find((c) => c.id === n.channelId);
                                const pl = ch?.playlists.find((p) => p.id === n.playlistId);
                                if (ch && pl) {
                                  setActiveChannel(ch);
                                  setActivePlaylist(pl);
                                  setActiveVideo(null);
                                  setIsNotificationsOpen(false);
                                }
                              }
                            }}
                            className="p-4 hover:bg-slate-50 dark:hover:bg-white/5 border-b border-slate-100 dark:border-white/5 last:border-0 cursor-pointer"
                          >
                            <div className="flex gap-3">
                              <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-white/5 flex items-center justify-center flex-shrink-0">
                                <Play className="w-4 h-4 text-indigo-500" />
                              </div>
                              <div className="min-w-0">
                                <p className="text-sm font-bold mb-0.5">{n.title}</p>
                                <p className="text-xs text-slate-500 line-clamp-2">{n.desc}</p>
                              </div>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="p-6 text-center text-xs text-slate-500">
                          No new updates right now.
                        </div>
                      )}
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          <div className="relative" ref={profileMenuRef}>
            <button onClick={() => setIsProfileOpen(!isProfileOpen)} className="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-500 via-indigo-600 to-indigo-700 flex items-center justify-center font-bold text-white shadow-lg overflow-hidden active:scale-95 transition-transform">
              {user ? <img src={user.avatar} className="w-full h-full object-cover" referrerPolicy="no-referrer" alt="" /> : <User size={18} />}
            </button>
            <AnimatePresence>
              {isProfileOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setIsProfileOpen(false)} />
                  <motion.div initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.95 }} className="absolute right-0 mt-3 w-56 bg-white dark:bg-[#1a1c29] border border-slate-200 dark:border-white/10 rounded-2xl shadow-2xl z-50 overflow-hidden">
                    <div className="p-4 border-b border-slate-100 dark:border-white/5 flex items-center gap-3">
                        <img src={user?.avatar} className="w-10 h-10 rounded-full" referrerPolicy="no-referrer" alt="" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-bold truncate">{user?.name}</p>
                          <p className="text-[10px] text-slate-500 truncate">{user?.email}</p>
                        </div>
                    </div>
                    <div className="p-2 space-y-1">
                      <button onClick={async () => { await logoutUser(); localStorage.removeItem('nimcet_user_v1'); try { sessionStorage.removeItem('nimcet_console_token'); } catch {} setUser(null); setIsAdminMode(false); setIsProfileOpen(false); setIsAuthModalOpen(true); }} className="w-full flex items-center gap-3 px-3 py-2 text-sm text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded-xl transition-all">
                        <LogOut size={16} /> Logout
                      </button>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Desktop Sidebar */}
        <aside className="w-64 border-r border-slate-200 dark:border-white/5 bg-slate-100/50 dark:bg-[#141621]/50 backdrop-blur-xl hidden lg:flex flex-col py-6">
          <div className="px-6 pb-4">
            <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Learning Channels</h2>
          </div>
          <nav className="flex-1 space-y-1 px-3 overflow-y-auto">
            {channels.map(channel => (
              <button key={channel.id} onClick={() => { setActiveChannel(channel); setActivePlaylist(null); setActiveVideo(null); }} className={clsx("w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all", activeChannel?.id === channel.id ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20" : "text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-white/5")}>
                <img src={channel.icon} alt="" referrerPolicy="no-referrer" className="w-8 h-8 rounded-full object-cover" />
                <span className="text-sm font-bold truncate">{channel.name}</span>
              </button>
            ))}
          </nav>
          <div className="px-6 pt-4 mt-2 border-t border-slate-200 dark:border-white/5">
            <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500">
              Developed by <span className="text-indigo-600 dark:text-indigo-400 font-bold">Om Ahire</span>
            </p>
          </div>
        </aside>

        {/* Main Content */}
        <main className={clsx("flex-1 min-h-0 bg-slate-50 dark:bg-[#0a0c14] relative", activeVideo && activePlaylist && activeChannel && !isAdminMode ? "overflow-hidden" : "overflow-y-auto")}>
          {isAdminMode ? (
            <Suspense fallback={<div className="p-12 text-center text-sm font-bold text-slate-400">Loading console...</div>}>
              <AdminPanel
                onExit={() => {
                  try { sessionStorage.removeItem('nimcet_console_token'); } catch {}
                  setIsAdminMode(false);
                }}
                channels={channels}
                onSyncNow={() => syncPlaylistsFromYouTube(undefined, true)}
              />
            </Suspense>
          ) : activeVideo && activePlaylist && activeChannel ? (
            <VideoPlayerView 
              activeVideo={activeVideo} 
              activePlaylist={activePlaylist} 
              activeChannel={activeChannel}
              onVideoClick={(v) => handleVideoClick(activePlaylist, v)}
              onComplete={(vid) => markVideoCompleted(activePlaylist.id, vid)}
              progressData={progressData}
            />
          ) : activePlaylist ? (
            <div className="p-6 md:p-8 max-w-7xl mx-auto">
               <div className="flex flex-col md:flex-row gap-8 mb-10 items-center bg-white dark:bg-[#0f111a] p-6 rounded-3xl border border-slate-200 dark:border-white/5 shadow-xl">
                  <div className="w-full md:w-64 aspect-video rounded-2xl overflow-hidden shadow-lg relative group cursor-pointer" onClick={() => {
                        const lastVId = progressData[activePlaylist.id]?.lastWatchedId;
                        const v = lastVId ? activePlaylist.videos.find(vid => vid.id === lastVId) : activePlaylist.videos[0];
                        if (v) handleVideoClick(activePlaylist, v || activePlaylist.videos[0]);
                  }}>
                     <img src={activePlaylist.thumbnail} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="" />
                     <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Play size={32} className="text-white fill-white" />
                     </div>
                  </div>
                  <div className="flex-1 text-center md:text-left">
                     <button onClick={() => setActivePlaylist(null)} className="hidden md:flex text-slate-500 hover:text-indigo-600 items-center gap-2 mb-2 font-bold text-xs"><ArrowLeft size={14} /> Back to channel</button>
                     <h1 className="text-2xl md:text-3xl font-black mb-2 tracking-tight line-clamp-2 md:line-clamp-3 leading-snug break-words">{activePlaylist.title}</h1>
                     <p className="text-indigo-600 font-bold text-sm tracking-wide">{activePlaylist.videoCount} Exclusive Lectures</p>
                     <div className="mt-4 flex gap-3 justify-center md:justify-start">
                        {progressData[activePlaylist.id]?.lastWatchedId ? (
                           <button onClick={() => {
                              const v = activePlaylist.videos.find(vid => vid.id === progressData[activePlaylist.id].lastWatchedId) || activePlaylist.videos[0];
                              if (v) handleVideoClick(activePlaylist, v);
                           }} className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-indigo-500/20 transition-all text-sm">
                              <Play size={16} fill="currentColor" /> Resume Playlist
                           </button>
                        ) : (
                           <button onClick={() => {
                              if(activePlaylist.videos.length > 0) handleVideoClick(activePlaylist, activePlaylist.videos[0]);
                           }} className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-indigo-500/20 transition-all text-sm">
                              <Play size={16} fill="currentColor" /> Start Playlist
                           </button>
                        )}
                     </div>
                  </div>
               </div>

               <div className="grid gap-3">
                  {activePlaylist.videos.map((v: Video, i: number) => (
                    <div key={v.id} onClick={() => handleVideoClick(activePlaylist, v)} className="flex items-center gap-3 p-4 bg-white dark:bg-[#0f111a] rounded-2xl border border-slate-200 dark:border-white/5 hover:border-indigo-500/40 hover:shadow-xl transition-all cursor-pointer group">
                       <div className="w-6 text-[10px] font-black text-slate-300 group-hover:text-indigo-500 transition-colors">{(i+1).toString().padStart(2, '0')}</div>
                       <div className="w-28 md:w-44 aspect-video rounded-xl overflow-hidden relative flex-shrink-0">
                         <img src={v.thumbnail} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="" />
                         <div className="absolute bottom-1 right-1 bg-black/80 text-[8px] md:text-[10px] text-white px-1.5 py-0.5 rounded font-bold">{v.duration}</div>
                       </div>
                       <div className="flex-1 min-w-0 overflow-hidden">
                         <h4 className="font-bold text-sm md:text-base lg:text-lg line-clamp-2 md:leading-snug leading-tight group-hover:text-indigo-500 transition-colors break-words">{v.title}</h4>
                         {progressData[activePlaylist.id]?.watched?.includes(v.id) && <span className="inline-flex items-center gap-1 text-[9px] font-black text-emerald-500 mt-2 bg-emerald-500/10 px-2 py-0.5 rounded-full"><CheckCircle2 size={10} /> WATCHED</span>}
                       </div>
                    </div>
                  ))}
               </div>
               <footer className="mt-12 pt-6 border-t border-slate-200 dark:border-white/5 text-center">
                 <p className="text-xs font-semibold text-slate-400 dark:text-slate-500">
                   Developed by <span className="text-indigo-600 dark:text-indigo-400 font-bold">Om Ahire</span>
                 </p>
               </footer>
            </div>
          ) : activeChannel ? (
            <div className="p-6 md:p-12 max-w-7xl mx-auto">
               <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6 mb-6 md:mb-10 bg-white dark:bg-[#0f111a] p-4 md:p-8 rounded-2xl md:rounded-3xl border border-slate-200 dark:border-white/5 shadow-lg relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 md:w-48 md:h-48 bg-indigo-600 opacity-5 blur-[60px] md:blur-[80px] -mr-16 -mt-16 md:-mr-24 md:-mt-24 rounded-full" />
                  <img src={activeChannel.icon} referrerPolicy="no-referrer" className="w-16 h-16 md:w-28 md:h-28 rounded-xl md:rounded-2xl shadow-md md:shadow-lg relative object-cover" alt="" />
                  <div className="text-center md:text-left relative">
                    <h1 className="text-xl md:text-3xl font-black mb-0.5 md:mb-1 tracking-tighter">{activeChannel.name}</h1>
                    <p className="text-slate-500 dark:text-slate-400 font-bold text-[10px] md:text-sm mb-1 md:mb-2">{activeChannel.subscribers} Subscribers • {activeChannel.playlists.length} Courses</p>
                    <p className="text-slate-400 max-w-2xl text-xs leading-relaxed line-clamp-1 md:line-clamp-2 hidden md:block">{activeChannel.description}</p>
                  </div>
               </div>

               <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                  {activeChannel.playlists.map(p => (
                    <div key={p.id} onClick={() => setActivePlaylist(p)} className="bg-white dark:bg-[#0f111a] rounded-2xl border border-slate-200 dark:border-white/5 overflow-hidden group cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                       <div className="aspect-video relative overflow-hidden">
                          <img src={p.thumbnail} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                          <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
                          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20">
                             <Play size={40} className="text-white fill-white" />
                          </div>
                          {progressData[p.id]?.watched && p.videoCount > 0 && (
                            <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-black/40">
                              <div className="h-full bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.8)]" style={{ width: `${Math.min(100, (progressData[p.id].watched.length / p.videoCount) * 100)}%` }} />
                            </div>
                          )}
                       </div>
                       <div className="p-3.5 md:p-5">
                          <div className="flex items-center justify-between gap-1.5 mb-2.5 md:mb-3 flex-wrap">
                            <span className="text-[9px] md:text-[10px] font-black uppercase tracking-wide text-indigo-600 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-500/15 px-2.5 py-0.5 rounded-full whitespace-nowrap">
                              {p.videoCount} {p.videoCount === 1 ? 'LECTURE' : 'LECTURES'}
                            </span>
                            {progressData[p.id]?.watched && progressData[p.id].watched.length > 0 && p.videoCount > 0 && (
                              <span className="text-[9px] md:text-[10px] font-black uppercase tracking-wide text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full whitespace-nowrap">
                                {Math.min(100, Math.round((progressData[p.id].watched.length / p.videoCount) * 100))}% DONE
                              </span>
                            )}
                          </div>
                          <h4 className="font-black text-sm md:text-lg group-hover:text-indigo-500 transition-colors line-clamp-2 leading-snug">{p.title}</h4>
                       </div>
                    </div>
                  ))}
               </div>
               <footer className="mt-12 pt-6 border-t border-slate-200 dark:border-white/5 text-center">
                 <p className="text-xs font-semibold text-slate-400 dark:text-slate-500">
                   Developed by <span className="text-indigo-600 dark:text-indigo-400 font-bold">Om Ahire</span>
                 </p>
               </footer>
            </div>
          ) : isLoading ? (
            <div className="h-full flex items-center justify-center">
              <div className="animate-pulse flex flex-col items-center gap-4">
                 <div className="w-10 h-10 rounded-full border-4 border-indigo-500 border-t-transparent animate-spin"></div>
                 <p className="font-bold tracking-widest text-xs text-indigo-500">LOADING CLOUD DATA...</p>
              </div>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center">
              <div className="text-center opacity-30">
                <GraduationCap size={120} className="mx-auto mb-6" />
                <p className="text-2xl font-black italic">CHOOSE YOUR PATHWAY</p>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Auth Modal */}
      <AnimatePresence>
        {isAuthModalOpen && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-md"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-sm bg-white dark:bg-[#0f111a] rounded-[2.5rem] shadow-2xl border border-slate-200 dark:border-white/5 overflow-hidden"
            >
              <div className="p-10 text-center">
                <div className="w-20 h-20 bg-indigo-600 rounded-3xl mx-auto mb-8 flex items-center justify-center shadow-2xl shadow-indigo-500/40 rotate-3 transform">
                  <GraduationCap size={40} className="text-white" />
                </div>
                <h1 className="text-3xl font-black mb-3 tracking-tight">Welcome to NIMCET2027</h1>
                <p className="text-slate-500 dark:text-slate-400 text-sm mb-10 leading-relaxed">Sign in to sync your progress across all your devices and start learning.</p>
                
                <button 
                  onClick={async () => {
                   try { await loginWithGoogle(); } catch(e) {}
                  }}
                  className="w-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:border-indigo-500 py-4 px-6 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all active:scale-95 shadow-lg shadow-slate-200/50 dark:shadow-none"
                >
                  <img src="https://fonts.gstatic.com/s/i/productlogos/googleg/v6/24px.svg" className="w-5 h-5" alt="Google" />
                  <span>Continue with Google</span>
                </button>
                
                <p className="text-[10px] text-slate-400 mt-8 leading-tight">By continuing, you agree to our Terms of Service and Privacy Policy.</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>


      {/* Hidden Console Sign-In Modal */}
      <AnimatePresence>
        {isAdminLoginOpen && (
          <div className="fixed inset-0 z-[300] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAdminLoginOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
            />
            <motion.form
              onSubmit={handleAdminLoginSubmit}
              initial={{ scale: 0.95, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 12 }}
              className="relative w-full max-w-sm bg-white dark:bg-[#0f111a] rounded-3xl shadow-2xl border border-slate-200 dark:border-white/10 p-8 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-black tracking-tight">Console Login</h2>
                <button type="button" onClick={() => setIsAdminLoginOpen(false)} className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-white/5">
                  <X size={18} />
                </button>
              </div>
              <input
                type="text"
                autoFocus
                placeholder="Username"
                value={adminUsername}
                onChange={(e) => setAdminUsername(e.target.value)}
                className="w-full bg-slate-100 dark:bg-white/5 border border-transparent focus:border-indigo-500 rounded-xl px-4 py-3 text-sm outline-none"
              />
              <input
                type="password"
                placeholder="Password"
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                className="w-full bg-slate-100 dark:bg-white/5 border border-transparent focus:border-indigo-500 rounded-xl px-4 py-3 text-sm outline-none"
              />
              {adminLoginError && (
                <p className="text-xs font-semibold text-rose-500">{adminLoginError}</p>
              )}
              <button
                type="submit"
                disabled={isAdminLoggingIn}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-bold text-sm transition-all disabled:opacity-50"
              >
                {isAdminLoggingIn ? 'Verifying...' : 'Sign In'}
              </button>
            </motion.form>
          </div>
        )}
      </AnimatePresence>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsMobileMenuOpen(false)} className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[500]" />
            <motion.aside initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} className="fixed left-0 top-0 bottom-0 w-80 bg-white dark:bg-[#0f111a] z-[501] flex flex-col shadow-[0_0_50px_rgba(0,0,0,0.3)]">
              <div className="flex items-center justify-between p-6 mb-4">
                <span className="text-2xl font-black">NIMCET<span className="text-indigo-600">2027</span></span>
                <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 hover:bg-slate-100 dark:hover:bg-white/5 rounded-full"><X /></button>
              </div>
              <div className="space-y-4 overflow-y-auto flex-1 px-4 pb-6 custom-scrollbar overflow-x-hidden">
                {channels.map(c => (
                  <button key={c.id} onClick={() => { setActiveChannel(c); setActivePlaylist(null); setActiveVideo(null); setIsMobileMenuOpen(false); }} className={clsx("w-full flex items-center gap-4 p-4 rounded-2xl font-bold transition-all", activeChannel?.id === c.id ? "bg-indigo-600 text-white shadow-xl" : "bg-slate-50 dark:bg-white/5 text-slate-500")}>
                    <img src={c.icon} referrerPolicy="no-referrer" className="w-10 h-10 rounded-full object-cover" />
                    <span className="truncate">{c.name}</span>
                  </button>
                ))}
              </div>
              <div className="px-6 py-4 border-t border-slate-200 dark:border-white/5 text-center">
                <p className="text-xs font-semibold text-slate-400 dark:text-slate-500">
                  Developed by <span className="text-indigo-600 dark:text-indigo-400 font-bold">Om Ahire</span>
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

function VideoPlayerView({ activeVideo, activePlaylist, activeChannel, onVideoClick, onComplete, progressData }: any) {
  const playerRef = useRef<any>(null);
  const playerHostRef = useRef<HTMLDivElement>(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const handleFullscreenChange = () => {
      const fsElem = document.fullscreenElement || (document as any).webkitFullscreenElement || (document as any).mozFullScreenElement || (document as any).msFullscreenElement;
      if (fsElem) {
        if (window.screen && window.screen.orientation && (window.screen.orientation as any).lock) {
          (window.screen.orientation as any).lock('landscape').catch(() => {});
        }
      } else {
        if (window.screen && window.screen.orientation && (window.screen.orientation as any).unlock) {
          try { (window.screen.orientation as any).unlock(); } catch {}
        }
      }
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    document.addEventListener('mozfullscreenchange', handleFullscreenChange);
    document.addEventListener('MSFullscreenChange', handleFullscreenChange);

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
      document.removeEventListener('mozfullscreenchange', handleFullscreenChange);
      document.removeEventListener('MSFullscreenChange', handleFullscreenChange);
    };
  }, []);

  useEffect(() => {
    let internalPlayer: any = null;
    let timeout: any = null;
    let saveInterval: number | null = null;
    let cancelled = false;
    let shouldBePlaying = true;

    const readSavedTimestamp = (videoId: string): number => {
      try {
        const raw = localStorage.getItem('nimcet_timestamps_v1');
        if (!raw) return 0;
        const map = JSON.parse(raw) as Record<string, number>;
        const val = Number(map[videoId] || 0);
        return val >= 5 ? Math.floor(val) : 0;
      } catch {
        return 0;
      }
    };

    const writeSavedTimestamp = (videoId: string, seconds: number) => {
      try {
        const raw = localStorage.getItem('nimcet_timestamps_v1');
        const map = raw ? (JSON.parse(raw) as Record<string, number>) : {};
        if (seconds <= 0) {
          delete map[videoId];
        } else {
          map[videoId] = Math.floor(seconds);
        }
        localStorage.setItem('nimcet_timestamps_v1', JSON.stringify(map));
      } catch {
        // Ignore storage quota errors
      }
    };

    const flushCurrentTime = () => {
      if (!internalPlayer || typeof internalPlayer.getCurrentTime !== 'function') return;
      try {
        const t = Number(internalPlayer.getCurrentTime() || 0);
        if (t >= 5) {
          writeSavedTimestamp(activeVideo.id, t);
        }
      } catch {
        // Ignore
      }
    };

    const startSec = readSavedTimestamp(activeVideo.id);

    const initPlayer = () => {
      if (cancelled) return;
      if (!(window as any).YT || !(window as any).YT.Player) {
        timeout = setTimeout(initPlayer, 100);
        return;
      }

      const host = playerHostRef.current;
      if (!host) {
        timeout = setTimeout(initPlayer, 100);
        return;
      }

      host.innerHTML = '';
      const playerEl = document.createElement('div');
      playerEl.style.width = '100%';
      playerEl.style.height = '100%';
      host.appendChild(playerEl);

      internalPlayer = new (window as any).YT.Player(playerEl, {
        height: '100%',
        width: '100%',
        videoId: activeVideo.id,
        playerVars: {
          autoplay: 1,
          rel: 0,
          modestbranding: 1,
          playsinline: 1,
          fs: 1,
          ...(startSec >= 5 ? { start: startSec } : {}),
        },
        events: {
          onReady: (event: any) => {
            try {
              const dur = Number(event.target.getDuration() || 0);
              if (dur > 0 && startSec >= dur - 10) {
                event.target.seekTo(0, true);
                writeSavedTimestamp(activeVideo.id, 0);
              }
              if (typeof event.target.playVideo === 'function') {
                event.target.playVideo();
                // Fallback for strict mobile/browser autoplay policies if unmuted autoplay is blocked
                window.setTimeout(() => {
                  if (cancelled) return;
                  try {
                    const state = event.target.getPlayerState?.();
                    if (state !== 1 && state !== 3) {
                      event.target.mute?.();
                      event.target.playVideo?.();
                    }
                  } catch {
                    // Ignore
                  }
                }, 450);
              }
            } catch {
              // Ignore
            }
          },
          onStateChange: (event: any) => {
            if (event.data === 1 || event.data === 3) {
              shouldBePlaying = true;
            } else if (event.data === 2) {
              if (document.visibilityState === 'visible') {
                shouldBePlaying = false;
              }
              flushCurrentTime();
            } else if (event.data === 0) {
              shouldBePlaying = false;
              writeSavedTimestamp(activeVideo.id, 0);
              onCompleteRef.current(activeVideo.id);
            }
          },
        },
      });
      playerRef.current = internalPlayer;

      saveInterval = window.setInterval(() => {
        if (internalPlayer && typeof internalPlayer.getPlayerState === 'function') {
          try {
            if (internalPlayer.getPlayerState() === 1) {
              flushCurrentTime();
            }
          } catch {
            // Ignore
          }
        }
      }, 3000);
    };

    const handleBeforeUnload = () => flushCurrentTime();
    const handleVisibilityResume = () => {
      if (document.visibilityState === 'visible' && shouldBePlaying && internalPlayer) {
        try {
          const state = internalPlayer.getPlayerState?.();
          if (state !== 1 && state !== 3) {
            internalPlayer.playVideo?.();
          }
        } catch {
          // Ignore
        }
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    document.addEventListener('visibilitychange', handleVisibilityResume);

    initPlayer();

    return () => {
      cancelled = true;
      window.removeEventListener('beforeunload', handleBeforeUnload);
      document.removeEventListener('visibilitychange', handleVisibilityResume);
      if (timeout) clearTimeout(timeout);
      if (saveInterval) window.clearInterval(saveInterval);
      flushCurrentTime();
      if (internalPlayer && internalPlayer.destroy) {
        try { internalPlayer.destroy(); } catch {}
      }
      if (playerHostRef.current) {
        playerHostRef.current.innerHTML = '';
      }
    };
  }, [activeVideo.id]);

  return (
   <div className="h-full flex flex-col lg:flex-row overflow-hidden bg-black">
       <div className="flex-shrink-0 lg:flex-1 flex flex-col bg-black relative min-h-0 overflow-hidden">
          <div className="w-full aspect-video bg-black flex items-center justify-center overflow-hidden flex-shrink-0">
             <div ref={playerHostRef} className="w-full h-full shadow-2xl" />
          </div>
         <div className="p-4 md:p-6 bg-white dark:bg-[#0f111a] border-t border-slate-200 dark:border-white/5 flex-shrink-0 overflow-hidden">
            <div className="max-w-4xl">
               <h1 className="text-base md:text-2xl font-black leading-tight break-words">{activeVideo.title}</h1>
            </div>
         </div>
       </div>
       <div className="w-full flex-1 lg:h-full lg:w-96 lg:flex-none bg-white dark:bg-[#0f111a] border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-white/5 flex flex-col min-h-0 overflow-hidden">
          <div className="p-4 border-b border-slate-200 dark:border-white/5 bg-white dark:bg-[#0f111a] z-10 flex items-center justify-between">
            <h3 className="font-black text-xs tracking-widest text-slate-400">UP NEXT</h3>
            <span className="text-[10px] font-bold text-indigo-500 bg-indigo-50 px-2 py-0.5 rounded">{activePlaylist.videos.length} Lectures</span>
          </div>
          <div className="flex-1 overflow-y-auto overflow-x-hidden divide-y dark:divide-white/5 custom-scrollbar">
            {activePlaylist.videos.map((v: any, i: number) => (
              <div key={v.id} onClick={() => onVideoClick(v)} className={clsx("p-4 flex gap-3 cursor-pointer group transition-all", activeVideo.id === v.id ? "bg-indigo-50 dark:bg-indigo-500/10" : "hover:bg-slate-50 dark:hover:bg-white/5")}>
                 <div className="w-28 md:w-32 aspect-video rounded-xl overflow-hidden flex-shrink-0 relative border dark:border-white/5">
                    <img src={v.thumbnail} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="" />
                    <div className="absolute bottom-1 right-1 bg-black/80 text-[10px] text-white px-1.5 py-0.5 rounded font-bold">{v.duration}</div>
                    {activeVideo.id === v.id && <div className="absolute inset-0 bg-indigo-600/30 flex items-center justify-center backdrop-blur-[2px]"><Play size={20} fill="currentColor" className="text-white" /></div>}
                 </div>
                 <div className="flex-1 min-w-0 overflow-hidden">
                   <h4 className={clsx("text-xs font-bold line-clamp-2 leading-tight transition-colors break-words", activeVideo.id === v.id ? "text-indigo-600" : "group-hover:text-indigo-500")}>{i+1}. {v.title}</h4>
                   <div className="flex items-center gap-2 mt-2">
                     {progressData[activePlaylist.id]?.watched?.includes(v.id) && <CheckCircle2 size={12} className="text-emerald-500" />}
                     <p className="text-[10px] text-slate-400 font-medium truncate">{activeChannel.name}</p>
                   </div>
                 </div>
              </div>
            ))}
          </div>
       </div>
    </div>
  );
}

export default App;
