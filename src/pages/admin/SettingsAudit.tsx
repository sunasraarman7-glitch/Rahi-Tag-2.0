import React, { useState } from 'react';
import { 
  History, Database, Download, RefreshCw, ToggleLeft, ToggleRight, Plus
} from 'lucide-react';
import { useAdminStore, type AuditLog } from '../../store/useAdminStore';

interface BackupRecord {
  name: string;
  timestamp: string;
  size: string;
  status: string;
}

export const SettingsAudit: React.FC = () => {
  const { simulatedRole, auditLogs, addAuditLog, addToast } = useAdminStore() as any;
  const [search, setSearch] = useState('');
  
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [autoSmsEnabled, setAutoSmsEnabled] = useState(true);

  const [backups, setBackups] = useState<BackupRecord[]>([
    { name: 'rt_backup_production_10jul26.json', timestamp: '2026-07-10T18:00:00Z', size: '1.24 MB', status: 'verified' },
    { name: 'rt_backup_production_05jul26.json', timestamp: '2026-07-05T18:00:00Z', size: '1.20 MB', status: 'verified' }
  ]);

  const handleCreateBackup = () => {
    if (simulatedRole === 'readonly') {
      addToast?.('Access Denied: Read-only role cannot backup database structures.', 'error');
      return;
    }

    const timestamp = new Date().toISOString();
    const newBackup: BackupRecord = {
      name: `rt_backup_manual_${new Date().toISOString().slice(0,10).replace(/-/g,'')}.json`,
      timestamp,
      size: '1.28 MB',
      status: 'verified'
    };

    setBackups(prev => [newBackup, ...prev]);
    addAuditLog('Backup Database', 'Triggered complete backup JSON snapshot compilation');
    addToast?.('Manual database backup snapshot saved successfully.', 'success');
  };

  const handleRestoreDatabase = (name: string) => {
    if (simulatedRole === 'readonly') {
      addToast?.('Access Denied: Read-only role cannot trigger database restoration rollbacks.', 'error');
      return;
    }

    addAuditLog('Restore Database', `Restored database tables to snapshot rollback point ${name}`);
    addToast?.(`Database restored to ${name} successfully.`, 'success');
  };

  const filteredLogs = auditLogs.filter((log: AuditLog) => {
    return log.action.toLowerCase().includes(search.toLowerCase()) ||
           log.details.toLowerCase().includes(search.toLowerCase()) ||
           log.role.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div className="flex flex-col gap-8 text-left font-sans relative min-h-screen pb-16 bg-black text-slate-200">
      
      {/* Header */}
      <div className="flex justify-between items-center border-b border-white/5 pb-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-xl md:text-3xl font-black text-white tracking-tight">Audit Logs & Backup settings</h1>
          <p className="text-xs text-slate-400">
            Review detailed transactions history logs, manage system backups, and toggle operational flags.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left: Audit Logs Table */}
        <div className="lg:col-span-8 glass-card border border-white/10 p-6 rounded-3xl bg-zinc-950/40 backdrop-blur-xl flex flex-col justify-between hover:border-brand-blue/20 transition-all duration-300">
          <div className="flex flex-col gap-5">
            <div className="flex justify-between items-center border-b border-white/5 pb-4">
              <h3 className="text-sm font-extrabold text-white uppercase tracking-wider flex items-center gap-2">
                <History className="w-4.5 h-4.5 text-brand-blue-glow" />
                <span>Enterprise Audit Logs Feed</span>
              </h3>
              
              <input
                type="text"
                placeholder="Search logs..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-slate-950 border border-white/10 rounded-xl py-1.5 px-3 text-xs text-white focus:outline-none focus:border-brand-blue/50"
              />
            </div>

            <div className="overflow-x-auto w-full max-h-[360px] overflow-y-auto pr-1">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-[9px] text-slate-500 font-bold uppercase tracking-wider bg-zinc-900/40">
                    <th className="p-3">Timestamp</th>
                    <th className="p-3">Action</th>
                    <th className="p-3">Operator Role</th>
                    <th className="p-3">IP Address</th>
                    <th className="p-3 text-right">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-[10px]">
                  {filteredLogs.map((log: AuditLog, idx: number) => (
                    <tr key={idx} className="hover:bg-white/5 transition-colors">
                      <td className="p-3 text-slate-400 font-sans">{new Date(log.timestamp).toLocaleTimeString()}</td>
                      <td className="p-3 font-extrabold text-white">{log.action}</td>
                      <td className="p-3 font-bold text-[#60a5fa] uppercase">{log.role}</td>
                      <td className="p-3 text-slate-500 font-mono">{log.ip}</td>
                      <td className="p-3 text-right text-slate-300 font-sans">{log.details}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right: Feature Toggles & Database Backups */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* Feature Flags */}
          <div className="glass-card border border-white/10 p-6 rounded-3xl bg-zinc-950/40 backdrop-blur-xl flex flex-col gap-5 text-left hover:border-brand-gold/20 transition-all duration-300">
            <h3 className="text-sm font-extrabold text-white uppercase tracking-wider border-b border-white/5 pb-3">
              Operational Flags
            </h3>

            <div className="flex flex-col gap-4 font-sans text-xs">
              <div className="flex justify-between items-center bg-black/40 p-3 rounded-xl border border-white/10 backdrop-blur-xl">
                <div className="flex flex-col text-left gap-0.5">
                  <span className="font-bold text-white">Maintenance Lockout</span>
                  <span className="text-[9px] text-slate-500">Block public customer access portal</span>
                </div>
                <button
                  onClick={() => {
                    if (simulatedRole === 'readonly') {
                      addToast?.('Access Denied: Read-only role cannot toggle maintenance locks.', 'error');
                      return;
                    }
                    setMaintenanceMode(!maintenanceMode);
                    addAuditLog('Toggle Maintenance Mode', `Maintenance mode changed to ${!maintenanceMode}`);
                    addToast?.(`Maintenance mode is now ${!maintenanceMode ? 'Enabled' : 'Disabled'}.`, 'info');
                  }}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  {maintenanceMode ? <ToggleRight className="w-8 h-8 text-brand-blue" /> : <ToggleLeft className="w-8 h-8 text-slate-650" />}
                </button>
              </div>

              <div className="flex justify-between items-center bg-black/40 p-3 rounded-xl border border-white/10 backdrop-blur-xl">
                <div className="flex flex-col text-left gap-0.5">
                  <span className="font-bold text-white">Auto WhatsApp Dispatch</span>
                  <span className="text-[9px] text-slate-500">Send WhatsApp alerts instantly on scans</span>
                </div>
                <button
                  onClick={() => {
                    if (simulatedRole === 'readonly') {
                      addToast?.('Access Denied: Read-only role cannot toggle auto WhatsApp pings.', 'error');
                      return;
                    }
                    setAutoSmsEnabled(!autoSmsEnabled);
                    addAuditLog('Toggle Auto SMS', `Auto notifications dispatch state toggled to ${!autoSmsEnabled}`);
                    addToast?.(`WhatsApp dispatch turned ${!autoSmsEnabled ? 'On' : 'Off'}.`, 'info');
                  }}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  {autoSmsEnabled ? <ToggleRight className="w-8 h-8 text-brand-blue" /> : <ToggleLeft className="w-8 h-8 text-slate-650" />}
                </button>
              </div>
            </div>
          </div>

          {/* Database Backup restores */}
          <div className="glass-card border border-white/10 p-6 rounded-3xl bg-zinc-950/40 backdrop-blur-xl flex flex-col justify-between text-left h-full hover:border-brand-cyan/20 transition-all duration-300">
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-center border-b border-white/5 pb-3">
                <h3 className="text-sm font-extrabold text-white uppercase tracking-wider">Restore Snapshots</h3>
                <Database className="w-4 h-4 text-brand-cyan" />
              </div>

              <button
                onClick={handleCreateBackup}
                className="w-full py-2.5 bg-gradient-to-r from-brand-blue to-brand-blue-hover text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-indigo transition-transform hover:scale-[1.01]"
              >
                <Plus className="w-4 h-4" />
                <span>Save Backup Snapshot</span>
              </button>

              <div className="flex flex-col gap-3 mt-2 max-h-[140px] overflow-y-auto pr-1">
                {backups.map((bk, idx) => (
                  <div key={idx} className="flex justify-between items-center bg-black/40 p-3 rounded-xl border border-white/10 font-sans text-xs backdrop-blur-xl">
                    <div className="flex flex-col gap-0.5">
                      <span className="font-extrabold text-white truncate max-w-[140px]" title={bk.name}>{bk.name}</span>
                      <span className="text-[9px] text-slate-500 font-medium">{bk.size} &bull; Verified</span>
                    </div>

                    <div className="flex gap-1.5 shrink-0">
                      <button
                        onClick={() => {
                          addAuditLog('Download Backup File', `Downloaded database backup file ${bk.name}`);
                          addToast?.('Backup file download initiated.', 'success');
                        }}
                        className="p-1.5 bg-white/5 border border-white/10 hover:border-white/20 rounded-lg text-slate-400 hover:text-white"
                        title="Download JSON Backup"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleRestoreDatabase(bk.name)}
                        className="p-1.5 bg-brand-cyan/10 border border-brand-cyan/20 hover:border-brand-cyan/40 rounded-lg text-brand-cyan"
                        title="Restore Snapshot"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
