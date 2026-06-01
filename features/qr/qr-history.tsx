'use client';

import { useState, useEffect } from 'react';
import { History, Star, Bookmark, Trash2, ArrowUpRight, Copy, Check, Sparkles } from 'lucide-react';
import { QRType } from '@/types/qr';

export interface HistoryItem {
  id: string;
  type: QRType;
  formData: Record<string, string>;
  customization: {
    dotStyle: 'square' | 'dots' | 'rounded' | 'diamond' | 'classy';
    eyeStyle: 'square' | 'circle' | 'rounded';
    foregroundColor: string;
    backgroundColor: string;
    width: number;
    height: number;
    margin: number;
    errorCorrection: 'L' | 'M' | 'Q' | 'H';
    logo: string | null;
  };
  dataString: string;
  timestamp: string;
  isFavorite: boolean;
}

export interface StylingTemplate {
  id: string;
  name: string;
  customization: HistoryItem['customization'];
  timestamp: string;
}

interface QRHistoryProps {
  currentStyle: HistoryItem['customization'];
  currentType: QRType;
  currentFormData: Record<string, string>;
  currentDataString: string;
  onLoadQR: (type: QRType, formData: Record<string, string>, customization: HistoryItem['customization']) => void;
  onApplyStyle: (customization: HistoryItem['customization']) => void;
}

export default function QRHistory({
  currentStyle,
  currentType,
  currentFormData,
  currentDataString,
  onLoadQR,
  onApplyStyle,
}: QRHistoryProps) {
  const [activeTab, setActiveTab] = useState<'history' | 'favorites' | 'templates'>('history');
  const [historyItems, setHistoryItems] = useState<HistoryItem[]>([]);
  const [templates, setTemplates] = useState<StylingTemplate[]>([]);
  const [templateName, setTemplateName] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Load from localStorage
  useEffect(() => {
    const storedHistory = localStorage.getItem('vsnexos-qr-history');
    if (storedHistory) {
      try {
        setTimeout(() => setHistoryItems(JSON.parse(storedHistory) as HistoryItem[]), 0);
      } catch (e) {
        console.error('Failed to parse QR history', e);
      }
    }

    const storedTemplates = localStorage.getItem('vsnexos-qr-templates');
    if (storedTemplates) {
      try {
        setTimeout(() => setTemplates(JSON.parse(storedTemplates) as StylingTemplate[]), 0);
      } catch (e) {
        console.error('Failed to parse QR templates', e);
      }
    }
  }, []);

  const saveHistoryToStorage = (items: HistoryItem[]) => {
    localStorage.setItem('vsnexos-qr-history', JSON.stringify(items));
    setHistoryItems(items);
  };

  const saveTemplatesToStorage = (items: StylingTemplate[]) => {
    localStorage.setItem('vsnexos-qr-templates', JSON.stringify(items));
    setTemplates(items);
  };

  // Add current QR to history (triggered manually or on download)
  const addToHistory = () => {
    if (!currentDataString) return;
    
    // Check if identical item already exists in history to avoid duplication
    const duplicateIndex = historyItems.findIndex(
      item => item.type === currentType && JSON.stringify(item.formData) === JSON.stringify(currentFormData) && JSON.stringify(item.customization) === JSON.stringify(currentStyle)
    );

    let newItems = [...historyItems];
    if (duplicateIndex > -1) {
      // Move to top and update timestamp
      const duplicate = { ...newItems[duplicateIndex], timestamp: new Date().toISOString() };
      newItems.splice(duplicateIndex, 1);
      newItems.unshift(duplicate);
    } else {
      const newItem: HistoryItem = {
        id: Math.random().toString(36).substring(2, 9),
        type: currentType,
        formData: currentFormData,
        customization: currentStyle,
        dataString: currentDataString,
        timestamp: new Date().toISOString(),
        isFavorite: false,
      };
      newItems.unshift(newItem);
    }

    // Keep history capped at 50 items
    if (newItems.length > 50) {
      newItems = newItems.slice(0, 50);
    }

    saveHistoryToStorage(newItems);
  };

  const toggleFavorite = (id: string) => {
    const updated = historyItems.map(item => {
      if (item.id === id) {
        return { ...item, isFavorite: !item.isFavorite };
      }
      return item;
    });
    saveHistoryToStorage(updated);
  };

  const deleteHistoryItem = (id: string) => {
    const updated = historyItems.filter(item => item.id !== id);
    saveHistoryToStorage(updated);
  };

  const saveCurrentAsTemplate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!templateName.trim()) return;

    const newTemplate: StylingTemplate = {
      id: Math.random().toString(36).substring(2, 9),
      name: templateName.trim(),
      customization: { ...currentStyle },
      timestamp: new Date().toISOString(),
    };

    const updated = [newTemplate, ...templates];
    saveTemplatesToStorage(updated);
    setTemplateName('');
  };

  const deleteTemplate = (id: string) => {
    const updated = templates.filter(t => t.id !== id);
    saveTemplatesToStorage(updated);
  };

  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const formatTimestamp = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  // Expose an imperative trigger to add current generator state to history
  useEffect(() => {
    const handleSaveTrigger = () => addToHistory();
    window.addEventListener('vsnexos-save-qr-history', handleSaveTrigger);
    return () => window.removeEventListener('vsnexos-save-qr-history', handleSaveTrigger);
  }, [currentStyle, currentType, currentFormData, currentDataString, historyItems]);

  const favoritesItems = historyItems.filter(item => item.isFavorite);

  return (
    <div className="glass-panel rounded-2xl p-5 lg:p-6 mt-6 border border-slate-100 bg-white shadow-premium">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100">
        <h3 className="text-sm sm:text-base font-bold tracking-tight text-slate-900 uppercase flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-indigo-500" />
          Dashboard & History
        </h3>
        
        {/* Tab Selection */}
        <div className="flex bg-slate-100 p-0.5 rounded-xl text-xs font-bold">
          <button
            onClick={() => setActiveTab('history')}
            className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1 ${
              activeTab === 'history' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <History className="w-3.5 h-3.5" />
            History ({historyItems.length})
          </button>
          <button
            onClick={() => setActiveTab('favorites')}
            className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1 ${
              activeTab === 'favorites' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Star className="w-3.5 h-3.5" />
            Favorites ({favoritesItems.length})
          </button>
          <button
            onClick={() => setActiveTab('templates')}
            className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1 ${
              activeTab === 'templates' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            Templates ({templates.length})
          </button>
        </div>
      </div>

      {/* History & Favorites Render */}
      {(activeTab === 'history' || activeTab === 'favorites') && (
        <div className="space-y-3 max-h-80 overflow-y-auto pr-1 custom-scrollbar">
          {(activeTab === 'history' ? historyItems : favoritesItems).length === 0 ? (
            <div className="text-center py-8 text-slate-400 text-xs font-medium">
              No items in {activeTab === 'history' ? 'history' : 'favorites'} yet. QR codes are saved automatically upon download.
            </div>
          ) : (
            (activeTab === 'history' ? historyItems : favoritesItems).map(item => (
              <div 
                key={item.id} 
                className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3.5 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-all gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-md bg-indigo-50 text-[10px] font-extrabold text-indigo-600 uppercase tracking-wider">
                      {item.type}
                    </span>
                    <span className="text-[10px] font-bold text-slate-400">
                      {formatTimestamp(item.timestamp)}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-slate-800 line-clamp-1 max-w-[250px] sm:max-w-[320px]">
                    {item.dataString}
                  </p>
                </div>
                
                <div className="flex items-center gap-1.5 self-end sm:self-center">
                  {/* Load/Regenerate */}
                  <button
                    onClick={() => onLoadQR(item.type, item.formData, item.customization)}
                    className="p-2 rounded-lg bg-white border border-slate-200 text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-100 transition-all flex items-center gap-1 text-[10px] font-bold active:scale-95 shadow-xs"
                    title="Load QR Configuration"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5" />
                    Load
                  </button>

                  {/* Copy Link/Data */}
                  <button
                    onClick={() => handleCopyText(item.dataString, item.id)}
                    className="p-2 rounded-lg bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 transition-all shadow-xs"
                    title="Copy QR Content Data"
                  >
                    {copiedId === item.id ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>

                  {/* Favorite Toggle */}
                  <button
                    onClick={() => toggleFavorite(item.id)}
                    className="p-2 rounded-lg bg-white border border-slate-200 text-slate-400 hover:text-amber-500 hover:bg-slate-50 transition-all shadow-xs"
                    title="Toggle Favorite"
                  >
                    <Star className={`w-3.5 h-3.5 ${item.isFavorite ? 'fill-amber-400 text-amber-500' : ''}`} />
                  </button>

                  {/* Delete */}
                  <button
                    onClick={() => deleteHistoryItem(item.id)}
                    className="p-2 rounded-lg bg-white border border-slate-200 text-slate-400 hover:text-red-500 hover:bg-red-50 hover:border-red-100 transition-all shadow-xs"
                    title="Delete"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Templates Render */}
      {activeTab === 'templates' && (
        <div className="space-y-4">
          {/* Create Template Form */}
          <form onSubmit={saveCurrentAsTemplate} className="flex gap-2">
            <input
              type="text"
              placeholder="Template name (e.g. Brand Blue, Cafe Style)"
              value={templateName}
              onChange={e => setTemplateName(e.target.value)}
              className="flex-1 px-4 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white transition-all focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 transition-all active:scale-95 flex items-center gap-1"
            >
              <Bookmark className="w-3.5 h-3.5" />
              Save Current
            </button>
          </form>

          {/* List Templates */}
          <div className="space-y-3 max-h-64 overflow-y-auto pr-1 custom-scrollbar">
            {templates.length === 0 ? (
              <div className="text-center py-6 text-slate-400 text-xs font-medium">
                No templates saved yet. Configure styles above and click &quot;Save Current&quot; to store them.
              </div>
            ) : (
              templates.map(tpl => (
                <div 
                  key={tpl.id}
                  className="flex items-center justify-between p-3.5 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-all"
                >
                  <div className="flex items-center gap-3">
                    {/* Visual Preset Circle representation */}
                    <div 
                      className="w-7 h-7 rounded-lg border border-slate-200/50 shadow-xs flex items-center justify-center text-[10px] font-black"
                      style={{ 
                        backgroundColor: tpl.customization.backgroundColor || '#ffffff', 
                        color: tpl.customization.foregroundColor || '#000000' 
                      }}
                    >
                      QR
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-800">{tpl.name}</h4>
                      <p className="text-[10px] font-bold text-slate-400">
                        {tpl.customization.dotStyle} • {tpl.customization.eyeStyle} • {formatTimestamp(tpl.timestamp)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {/* Apply Style */}
                    <button
                      onClick={() => onApplyStyle(tpl.customization)}
                      className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-100 transition-all text-[10px] font-bold active:scale-95 shadow-xs"
                    >
                      Apply Style
                    </button>

                    {/* Delete Template */}
                    <button
                      onClick={() => deleteTemplate(tpl.id)}
                      className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-400 hover:text-red-500 hover:bg-red-50 hover:border-red-100 transition-all shadow-xs"
                      title="Delete Template"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
