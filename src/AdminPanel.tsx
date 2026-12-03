import { useState } from 'react';
import { Plus, Trash2, Database, ExternalLink, RefreshCw } from 'lucide-react';
import clsx from 'clsx';
import { Channel, channelsData } from './data';
import { db } from './firebase';
import { collection, addDoc, updateDoc, doc, deleteDoc, writeBatch } from 'firebase/firestore';

type AdminPanelProps = {
  onExit: () => void;
  channels: Channel[];
  onSyncNow: () => Promise<void>;
};

export default function AdminPanel({ onExit, channels, onSyncNow }: AdminPanelProps) {
  const [selectedChannel, setSelectedChannel] = useState<Channel | null>(null);
  const [isAddingChannel, setIsAddingChannel] = useState(false);
  const [isSeeding, setIsSeeding] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [form, setForm] = useState({
    name: '',
    icon: '',
    subscribers: '',
    description: '',
    playlistTitle: '',
    playlistId: '',
    playlistThumbnail: '',
    videoTitle: '',
    videoId: '',
    videoDuration: '',
  });

  const activeSelectedChannel = selectedChannel
    ? channels.find((c) => c.id === selectedChannel.id) || selectedChannel
    : null;

  const seedInitialData = async () => {
    const existingNames = new Set(channels.map((c) => c.name.toLowerCase().trim()));
    const newChannelsToSeed = channelsData.filter((c) => !existingNames.has(c.name.toLowerCase().trim()));

    if (newChannelsToSeed.length === 0) return alert('Database is already up to date with initial channels!');
    if (!confirm(`Found ${newChannelsToSeed.length} new channels to add. Continue?`)) return;

    setIsSeeding(true);
    try {
      const batch = writeBatch(db);
      newChannelsToSeed.forEach((channel) => {
        const docRef = doc(collection(db, 'channels'));
        const { id: _id, ...data } = channel;
        batch.set(docRef, data);
      });
      await batch.commit();
      alert(`Successfully added ${newChannelsToSeed.length} channels!`);
    } catch (err: any) {
      console.error(err);
      alert(`Seeding failed: ${err.message || 'Unknown error'}`);
    } finally {
      setIsSeeding(false);
    }
  };

  const handleAddChannel = async () => {
    if (!form.name || !form.icon) return alert('Fill mandatory fields');

    const exists = channels.some((c) => c.name.toLowerCase().trim() === form.name.toLowerCase().trim());
    if (exists) return alert('A channel with this name already exists in your database!');

    await addDoc(collection(db, 'channels'), {
      name: form.name,
      icon: form.icon,
      subscribers: form.subscribers || '0',
      description: form.description || '',
      playlists: [],
    });
    setForm({ ...form, name: '', icon: '', subscribers: '', description: '' });
    setIsAddingChannel(false);
  };

  const deleteChannel = async (id: string) => {
    if (confirm('Delete this channel?')) {
      await deleteDoc(doc(db, 'channels', id));
      if (activeSelectedChannel?.id === id) setSelectedChannel(null);
    }
  };

  const addPlaylist = async () => {
    if (!activeSelectedChannel || !form.playlistTitle || !form.playlistThumbnail) {
      return alert('Playlist details required');
    }
    const updatedPlaylists = [
      ...activeSelectedChannel.playlists,
      {
        id: form.playlistId.trim() || Date.now().toString(),
        title: form.playlistTitle,
        thumbnail: form.playlistThumbnail,
        videoCount: 0,
        videos: [],
      },
    ];
    await updateDoc(doc(db, 'channels', activeSelectedChannel.id), { playlists: updatedPlaylists });
    setForm({ ...form, playlistTitle: '', playlistId: '', playlistThumbnail: '' });
    setSelectedChannel({ ...activeSelectedChannel, playlists: updatedPlaylists });
  };

  const deletePlaylist = async (playlistId: string) => {
    if (!activeSelectedChannel) return;
    if (!confirm('Delete this playlist?')) return;
    const updatedPlaylists = activeSelectedChannel.playlists.filter((p) => p.id !== playlistId);
    await updateDoc(doc(db, 'channels', activeSelectedChannel.id), { playlists: updatedPlaylists });
    setSelectedChannel({ ...activeSelectedChannel, playlists: updatedPlaylists });
  };

  const addVideo = async (playlistId: string) => {
    if (!activeSelectedChannel || !form.videoTitle || !form.videoId) return alert('Video details required');
    const updatedPlaylists = activeSelectedChannel.playlists.map((p) => {
      if (p.id === playlistId) {
        const newVideo = {
          id: form.videoId,
          title: form.videoTitle,
          thumbnail: `https://i.ytimg.com/vi/${form.videoId}/hqdefault.jpg`,
          duration: form.videoDuration || '0:00',
        };
        return { ...p, videos: [...p.videos, newVideo], videoCount: p.videos.length + 1 };
      }
      return p;
    });
    await updateDoc(doc(db, 'channels', activeSelectedChannel.id), { playlists: updatedPlaylists });
    setForm({ ...form, videoTitle: '', videoId: '', videoDuration: '' });
    setSelectedChannel({ ...activeSelectedChannel, playlists: updatedPlaylists });
  };

  return (
    <div className="p-6 md:p-12">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-10 pb-6 border-b dark:border-white/5 transition-all">
        <div>
          <h1 className="text-3xl font-black">NIMCET Master Console</h1>
          <p className="text-slate-500 text-sm">Real-time Cloud Management</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={async () => {
              setIsSyncing(true);
              try {
                await onSyncNow();
                alert('YouTube playlists synced!');
              } finally {
                setIsSyncing(false);
              }
            }}
            disabled={isSyncing}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2 rounded-xl font-bold shadow-lg shadow-emerald-500/20 flex items-center gap-2 transition-all disabled:opacity-50"
          >
            <RefreshCw size={16} className={isSyncing ? 'animate-spin' : ''} /> {isSyncing ? 'Syncing...' : 'Sync YouTube'}
          </button>
          <button
            onClick={seedInitialData}
            disabled={isSeeding}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-xl font-bold shadow-lg shadow-indigo-500/20 flex items-center gap-2 transition-all disabled:opacity-50"
          >
            <Database size={18} /> {isSeeding ? 'Restoring...' : 'Restore Initial Channels'}
          </button>
          <button
            onClick={async () => {
              if (confirm('DANGER: This will delete ALL channels from cloud forever. Are you sure?')) {
                const batch = writeBatch(db);
                channels.forEach((c) => batch.delete(doc(db, 'channels', c.id)));
                await batch.commit();
                alert('Cloud database cleared!');
              }
            }}
            className="bg-slate-200 dark:bg-white/5 hover:bg-rose-500 hover:text-white px-4 py-2 rounded-xl font-bold text-xs transition-all"
          >
            Clear Database
          </button>
          <button onClick={onExit} className="bg-rose-500 hover:bg-rose-600 text-white px-6 py-2 rounded-xl font-bold shadow-lg shadow-rose-500/20 transition-all">
            Exit Console
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Left: Channels */}
        <div className="lg:col-span-1 space-y-4">
          <div className="flex items-center justify-between px-2">
            <h2 className="font-black text-xl">CHANNELS</h2>
            <button onClick={() => setIsAddingChannel(true)} className="p-2 bg-indigo-600 text-white rounded-lg">
              <Plus size={18} />
            </button>
          </div>

          {isAddingChannel && (
            <div className="p-6 bg-white dark:bg-[#0f111a] rounded-3xl border border-indigo-500/50 space-y-3 shadow-xl">
              <input placeholder="Name" className="w-full bg-slate-50 dark:bg-white/5 p-3 rounded-xl text-sm" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              <input placeholder="Icon URL" className="w-full bg-slate-50 dark:bg-white/5 p-3 rounded-xl text-sm" value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })} />
              <input placeholder="Subscribers" className="w-full bg-slate-50 dark:bg-white/5 p-3 rounded-xl text-sm" value={form.subscribers} onChange={(e) => setForm({ ...form, subscribers: e.target.value })} />
              <div className="flex gap-2 pt-2">
                <button onClick={handleAddChannel} className="flex-1 bg-indigo-600 text-white py-2 rounded-xl font-bold">Add</button>
                <button onClick={() => setIsAddingChannel(false)} className="px-4 bg-slate-100 dark:bg-white/5 rounded-xl">X</button>
              </div>
            </div>
          )}

          <div className="space-y-3">
            {channels.map((c) => (
              <div
                key={c.id}
                onClick={() => setSelectedChannel(c)}
                className={clsx(
                  'p-4 border rounded-2xl flex items-center justify-between cursor-pointer transition-all',
                  activeSelectedChannel?.id === c.id ? 'bg-indigo-600 text-white border-transparent' : 'bg-white dark:bg-[#0f111a] border-slate-200 dark:border-white/5'
                )}
              >
                <div className="flex items-center gap-3">
                  <img src={c.icon} referrerPolicy="no-referrer" className="w-10 h-10 rounded-full object-cover" alt="" />
                  <div className="overflow-hidden w-32">
                    <p className="font-bold text-sm truncate">{c.name}</p>
                    <p className={clsx('text-[10px]', activeSelectedChannel?.id === c.id ? 'text-indigo-200' : 'text-slate-500')}>
                      {c.playlists.length} Playlists
                    </p>
                  </div>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    void deleteChannel(c.id);
                  }}
                  className="p-2 hover:bg-rose-500/20 rounded-lg text-rose-400"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Detailed Edit */}
        <div className="lg:col-span-2">
          {activeSelectedChannel ? (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="p-8 bg-white dark:bg-[#0f111a] rounded-[2.5rem] border dark:border-white/5 shadow-xl">
                <h3 className="font-black text-2xl mb-6 flex items-center gap-2">
                  Manage: <span className="text-indigo-500">{activeSelectedChannel.name}</span>
                </h3>

                <div className="space-y-6">
                  <div className="bg-slate-50 dark:bg-white/5 p-6 rounded-3xl border dark:border-white/5">
                    <h4 className="font-bold mb-4 text-sm text-indigo-500 uppercase tracking-widest">Add New Playlist</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <input placeholder="Playlist Title" className="bg-white dark:bg-white/5 p-4 rounded-2xl outline-none border border-transparent focus:border-indigo-500 transition-all" value={form.playlistTitle} onChange={(e) => setForm({ ...form, playlistTitle: e.target.value })} />
                      <input placeholder="YouTube Playlist ID (optional)" className="bg-white dark:bg-white/5 p-4 rounded-2xl outline-none border border-transparent focus:border-indigo-500 transition-all" value={form.playlistId} onChange={(e) => setForm({ ...form, playlistId: e.target.value })} />
                      <input placeholder="Thumbnail URL" className="bg-white dark:bg-white/5 p-4 rounded-2xl outline-none border border-transparent focus:border-indigo-500 transition-all" value={form.playlistThumbnail} onChange={(e) => setForm({ ...form, playlistThumbnail: e.target.value })} />
                    </div>
                    <button onClick={addPlaylist} className="mt-4 w-full bg-indigo-600 text-white p-4 rounded-2xl font-bold flex items-center justify-center gap-2">
                      <Plus size={20} /> Create Playlist
                    </button>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-bold text-sm text-slate-500 uppercase tracking-widest px-2">Existing Playlists</h4>
                    {activeSelectedChannel.playlists.map((p) => (
                      <div key={p.id} className="bg-slate-50 dark:bg-white/5 rounded-[2rem] p-6 border dark:border-white/10">
                        <div className="flex justify-between items-start mb-6">
                          <div className="flex gap-4">
                            <img src={p.thumbnail} className="w-24 aspect-video rounded-xl object-cover" alt="" />
                            <div>
                              <p className="font-bold">{p.title}</p>
                              <p className="text-xs text-slate-500">{p.videos.length} Videos • {p.id}</p>
                            </div>
                          </div>
                          <button onClick={() => void deletePlaylist(p.id)} className="text-rose-500 p-2 hover:bg-rose-500/10 rounded-lg">
                            <Trash2 size={16} />
                          </button>
                        </div>

                        <div className="space-y-3 bg-white dark:bg-black/20 p-4 rounded-2xl">
                          <p className="text-[10px] font-black text-indigo-500 uppercase mb-2">Push New Video</p>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                            <input placeholder="Video Title" className="bg-slate-50 dark:bg-white/5 p-3 rounded-xl text-xs" value={form.videoTitle} onChange={(e) => setForm({ ...form, videoTitle: e.target.value })} />
                            <input placeholder="YouTube ID" className="bg-slate-50 dark:bg-white/5 p-3 rounded-xl text-xs" value={form.videoId} onChange={(e) => setForm({ ...form, videoId: e.target.value })} />
                            <input placeholder="Duration (m:ss)" className="bg-slate-50 dark:bg-white/5 p-3 rounded-xl text-xs" value={form.videoDuration} onChange={(e) => setForm({ ...form, videoDuration: e.target.value })} />
                          </div>
                          <button onClick={() => void addVideo(p.id)} className="w-full bg-slate-900 dark:bg-indigo-600 text-white py-2 rounded-xl text-xs font-bold mt-2">
                            Add Video to List
                          </button>

                          {p.videos.length > 0 && (
                            <div className="mt-4 border-t dark:border-white/5 pt-4 grid gap-2">
                              {p.videos.slice(-3).map((v) => (
                                <div key={v.id} className="flex items-center justify-between bg-white dark:bg-white/5 p-2 rounded-lg">
                                  <span className="text-[10px] truncate w-40">{v.title}</span>
                                  <span className="text-[10px] text-slate-500">{v.id}</span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-[60vh] border-2 border-dashed border-slate-200 dark:border-white/10 rounded-[3rem] flex flex-col items-center justify-center text-slate-400">
              <ExternalLink size={48} className="mb-4 opacity-20" />
              <p className="font-bold">Select a channel to edit its database</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
