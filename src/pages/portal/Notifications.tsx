import React, { useState, useEffect } from 'react';
import { Bell, MailOpen, Trash2, ClipboardList, LifeBuoy, QrCode } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { useAuthStore } from '../../store/useAuthStore';
import { db } from '../../firebase';
import { collection, doc, onSnapshot, updateDoc, deleteDoc } from 'firebase/firestore';

interface Notification {
  id: string;
  category: 'orders' | 'stickers' | 'support' | 'general';
  title: string;
  description: string;
  time: string;
  isRead: boolean;
}

export const Notifications: React.FC = () => {
  const { addToast } = useAppStore();
  const { user } = useAuthStore();
  
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState<'all' | 'unread' | 'read'>('all');

  useEffect(() => {
    if (!user) return;
    setLoading(true);

    const unsub = onSnapshot(collection(db, 'users', user.uid, 'notifications'), (snap) => {
      const list: Notification[] = [];
      snap.forEach((docSnap) => {
        list.push({ id: docSnap.id, ...docSnap.data() } as Notification);
      });
      setNotifications(list);
      setLoading(false);
    }, (err) => {
      console.error('Error listening to notifications:', err);
      setLoading(false);
    });

    return () => unsub();
  }, [user]);

  const handleMarkAsRead = async (id: string) => {
    if (!user) return;
    try {
      const docRef = doc(db, 'users', user.uid, 'notifications', id);
      await updateDoc(docRef, { isRead: true });
      addToast('Notification marked as read.', 'success');
    } catch (err) {
      console.error('Error marking as read:', err);
    }
  };

  const handleMarkAllRead = async () => {
    if (!user) return;
    try {
      const unreadList = notifications.filter(n => !n.isRead);
      const updatePromises = unreadList.map((n) => {
        return updateDoc(doc(db, 'users', user.uid, 'notifications', n.id), { isRead: true });
      });
      await Promise.all(updatePromises);
      addToast('All notifications marked as read.', 'success');
    } catch (err) {
      console.error('Error marking all as read:', err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!user) return;
    try {
      await deleteDoc(doc(db, 'users', user.uid, 'notifications', id));
      addToast('Notification deleted.', 'info');
    } catch (err) {
      console.error('Error deleting notification:', err);
    }
  };

  const getIcon = (category: string) => {
    switch (category) {
      case 'orders': return <ClipboardList className="w-4 h-4 text-brand-blue-glow" />;
      case 'stickers': return <QrCode className="w-4 h-4 text-[#e5c158]" />;
      case 'support': return <LifeBuoy className="w-4 h-4 text-brand-cyan" />;
      default: return <Bell className="w-4 h-4 text-slate-400" />;
    }
  };

  const filteredNotifications = notifications.filter((n) => {
    if (activeFilter === 'unread') return !n.isRead;
    if (activeFilter === 'read') return n.isRead;
    return true;
  });

  return (
    <div className="flex flex-col gap-8 font-sans max-w-3xl bg-black min-h-screen text-left">
      
      {/* Header */}
      <div className="flex justify-between items-center border-b border-white/5 pb-5">
        <div className="flex flex-col gap-1">
          <h2 className="text-xl md:text-3xl font-black text-white tracking-tight">Notifications</h2>
          <p className="text-xs text-slate-400">Manage warnings, scanner reports, and delivery details.</p>
        </div>
        {notifications.some(n => !n.isRead) && (
          <button
            onClick={handleMarkAllRead}
            className="text-[10px] font-bold text-brand-blue-glow hover:underline uppercase tracking-wider"
          >
            Mark all read
          </button>
        )}
      </div>

      {/* Tabs Filter */}
      <div className="flex gap-2">
        {(['all', 'unread', 'read'] as const).map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-4 py-2 border rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all ${
              activeFilter === filter 
                ? 'border-brand-blue/30 bg-brand-blue/15 text-brand-blue-glow' 
                : 'border-white/5 bg-zinc-900 text-zinc-400 hover:text-white'
            }`}
          >
            {filter} ({filter === 'all' ? notifications.length : filter === 'unread' ? notifications.filter(n => !n.isRead).length : notifications.filter(n => n.isRead).length})
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-3">
          <div className="w-8 h-8 border-2 border-brand-blue border-t-transparent rounded-full animate-spin" />
          <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold font-sans">Syncing notifications inbox...</span>
        </div>
      ) : filteredNotifications.length === 0 ? (
        <div className="glass-card border-white/5 p-12 rounded-[24px] text-center flex flex-col items-center gap-3 bg-zinc-950/40 backdrop-blur-xl">
          <Bell className="w-8 h-8 text-slate-600 animate-pulse" />
          <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">No notifications found</span>
        </div>
      ) : (
        /* Notifications List */
        <div className="flex flex-col gap-4">
          {filteredNotifications.map((item) => (
            <div 
              key={item.id}
              className={`glass-card border-white/5 p-5 rounded-2xl flex flex-col sm:flex-row justify-between sm:items-center gap-4 relative group transition-all backdrop-blur-xl ${
                !item.isRead ? 'border-brand-blue/30 bg-brand-blue/5' : 'bg-zinc-950/40 opacity-70'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className="p-2.5 bg-zinc-900 border border-white/5 rounded-xl text-slate-400">
                  {getIcon(item.category)}
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-xs font-extrabold text-white flex items-center gap-2">
                    {item.title}
                    {!item.isRead && (
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-blue shadow-[0_0_4px_#00d2ff]" />
                    )}
                  </span>
                  <span className="text-[10px] text-slate-400 leading-relaxed max-w-lg font-sans">
                    {item.description}
                  </span>
                  <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider mt-1">{item.time}</span>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-2 border-t sm:border-t-0 border-white/5 pt-2 sm:pt-0">
                {!item.isRead && (
                  <button
                    onClick={() => handleMarkAsRead(item.id)}
                    className="p-2 rounded-lg border border-white/5 text-slate-400 hover:text-white bg-zinc-900 transition-all"
                    title="Mark as read"
                  >
                    <MailOpen className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  onClick={() => handleDelete(item.id)}
                  className="p-2 rounded-lg border border-white/5 text-slate-400 hover:text-red-400 bg-zinc-900 transition-all"
                  title="Delete notification"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
