'use client';

import React, { createContext, useContext, useEffect, useState, useCallback, useRef } from 'react';
import { DEFAULT_MEDIA_SLOTS, type MediaSlot } from '@/lib/content';

const STORAGE_KEYS = {
  mediaOverrides: 'ab_media_overrides_v1',
  announcementDismissed: 'ab_cop32_bar_dismissed_v1'
};

interface SiteContextValue {
  mediaSlots: Record<string, MediaSlot>;
  mediaOverrides: Record<string, string>;
  updateSlot: (key: string, url: string) => void;
  resetSlot: (key: string) => void;
  resetAllSlots: () => void;
  exportMediaJSON: () => void;
  openMediaDrawer: () => void;
  closeMediaDrawer: () => void;
  openDetailDrawer: (content: React.ReactNode) => void;
  closeDetailDrawer: () => void;
  announcementDismissed: boolean;
  dismissAnnouncement: () => void;
  showToast: (msg: string) => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

export function useSite(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used inside SiteProvider');
  return ctx;
}

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [mediaOverrides, setMediaOverrides] = useState<Record<string, string>>({});
  const [mediaSlots, setMediaSlots] = useState<Record<string, MediaSlot>>(DEFAULT_MEDIA_SLOTS);
  const [announcementDismissed, setAnnouncementDismissed] = useState(false);
  const [mediaDrawerOpen, setMediaDrawerOpen] = useState(false);
  const [detailContent, setDetailContent] = useState<React.ReactNode | null>(null);
  const [toast, setToast] = useState<{ msg: string; visible: boolean }>({ msg: '', visible: false });
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.mediaOverrides);
      if (saved) {
        const parsed = JSON.parse(saved) as Record<string, string>;
        setMediaOverrides(parsed);
        setMediaSlots(() => {
          const next: Record<string, MediaSlot> = {};
          for (const [k, v] of Object.entries(DEFAULT_MEDIA_SLOTS)) {
            next[k] = parsed[k] ? { ...v, url: parsed[k] } : { ...v };
          }
          return next;
        });
      }
      if (localStorage.getItem(STORAGE_KEYS.announcementDismissed) === '1') {
        setAnnouncementDismissed(true);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  useEffect(() => {
    const locked = mediaDrawerOpen || detailContent !== null;
    document.body.style.overflow = locked ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mediaDrawerOpen, detailContent]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDetailContent(null);
        setMediaDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToast({ msg, visible: true });
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => {
      setToast(t => ({ ...t, visible: false }));
    }, 2600);
  }, []);

  const persistOverrides = useCallback((next: Record<string, string>) => {
    try {
      localStorage.setItem(STORAGE_KEYS.mediaOverrides, JSON.stringify(next));
    } catch {
      showToast('Storage full — applied for this session only');
    }
  }, [showToast]);

  const updateSlot = useCallback((key: string, url: string) => {
    const trimmed = url.trim();
    if (!trimmed || !DEFAULT_MEDIA_SLOTS[key]) return;
    setMediaSlots(prev => ({ ...prev, [key]: { ...prev[key], url: trimmed } }));
    setMediaOverrides(prev => {
      const next = { ...prev, [key]: trimmed };
      persistOverrides(next);
      return next;
    });
    showToast(`Updated photo: ${key}`);
  }, [persistOverrides, showToast]);

  const resetSlot = useCallback((key: string) => {
    if (!DEFAULT_MEDIA_SLOTS[key]) return;
    setMediaSlots(prev => ({ ...prev, [key]: { ...DEFAULT_MEDIA_SLOTS[key] } }));
    setMediaOverrides(prev => {
      const next = { ...prev };
      delete next[key];
      persistOverrides(next);
      return next;
    });
    showToast(`Reset photo: ${key}`);
  }, [persistOverrides, showToast]);

  const resetAllSlots = useCallback(() => {
    setMediaSlots(DEFAULT_MEDIA_SLOTS);
    setMediaOverrides({});
    try { localStorage.removeItem(STORAGE_KEYS.mediaOverrides); } catch {}
    showToast('All photo slots reset to defaults');
  }, [showToast]);

  const exportMediaJSON = useCallback(() => {
    const blob = new Blob([JSON.stringify(mediaSlots, null, 2) + '\n'], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'media-slots.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    showToast('Exported media-slots.json');
  }, [mediaSlots, showToast]);

  const dismissAnnouncement = useCallback(() => {
    setAnnouncementDismissed(true);
    try { localStorage.setItem(STORAGE_KEYS.announcementDismissed, '1'); } catch {}
  }, []);

  const slotEntries = Object.entries(mediaSlots);
  const primarySlots = slotEntries.filter(([k]) => !/^sol\d_m\d+$/.test(k));
  const mechSlots = slotEntries.filter(([k]) => /^sol\d_m\d+$/.test(k));
  const overrideCount = Object.keys(mediaOverrides).length;

  return (
    <SiteContext.Provider
      value={{
        mediaSlots,
        mediaOverrides,
        updateSlot,
        resetSlot,
        resetAllSlots,
        exportMediaJSON,
        openMediaDrawer: () => setMediaDrawerOpen(true),
        closeMediaDrawer: () => setMediaDrawerOpen(false),
        openDetailDrawer: (content) => setDetailContent(content),
        closeDetailDrawer: () => setDetailContent(null),
        announcementDismissed,
        dismissAnnouncement,
        showToast
      }}
    >
      {children}

      {/* Detail Slide-Over Drawer (Projects, Team Bios, Articles) */}
      <div
        className={`drawer-backdrop${detailContent ? ' open' : ''}`}
        onClick={() => setDetailContent(null)}
      />
      <aside
        className={`drawer-panel${detailContent ? ' open' : ''}`}
        aria-label="Detail panel"
        aria-hidden={!detailContent}
      >
        {detailContent}
      </aside>

      {/* Media Slots Drawer */}
      <div
        className={`drawer-backdrop${mediaDrawerOpen ? ' open' : ''}`}
        onClick={() => setMediaDrawerOpen(false)}
      />
      <aside
        className={`drawer-panel${mediaDrawerOpen ? ' open' : ''}`}
        aria-label="Media slots photo swapper"
        aria-hidden={!mediaDrawerOpen}
      >
        <div
          style={{
            padding: '28px',
            borderBottom: '1px solid var(--rule)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            position: 'sticky',
            top: 0,
            background: 'var(--paper)',
            zIndex: 2
          }}
        >
          <div>
            <div className="font-mono-label" style={{ color: 'var(--moss)' }}>Media Slots</div>
            <div style={{ fontSize: '18px', fontWeight: 400, marginTop: '4px' }}>Swap site photography live</div>
          </div>
          <button
            type="button"
            onClick={() => setMediaDrawerOpen(false)}
            className="font-mono-label"
            style={{ padding: '8px 14px', border: '1px solid var(--rule)', borderRadius: '8px' }}
          >
            Close
          </button>
        </div>

        <div style={{ padding: '24px 28px 60px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '10px',
              padding: '12px 14px',
              background: 'var(--linen)',
              border: '1px solid var(--rule)',
              borderRadius: '10px'
            }}
          >
            <div className="font-mono-label" style={{ color: 'var(--umber)', fontSize: '9.5px' }}>
              {slotEntries.length} slots · {overrideCount} custom {overrideCount === 1 ? 'override' : 'overrides'}
            </div>
            <div style={{ display: 'flex', gap: '6px' }}>
              <button
                type="button"
                onClick={exportMediaJSON}
                className="font-mono-label"
                style={{ padding: '6px 10px', background: 'var(--moss)', color: 'var(--ivory)', borderRadius: '6px', fontSize: '9px' }}
              >
                Export JSON
              </button>
              {overrideCount > 0 && (
                <button
                  type="button"
                  onClick={resetAllSlots}
                  className="font-mono-label"
                  style={{ padding: '6px 10px', border: '1px solid var(--rule)', borderRadius: '6px', fontSize: '9px', color: 'var(--umber)' }}
                >
                  Reset all
                </button>
              )}
            </div>
          </div>

          {primarySlots.map(([key, slot]) => (
            <SlotRow
              key={key}
              slotKey={key}
              slot={slot}
              isModified={Boolean(mediaOverrides[key])}
              onApply={(url) => updateSlot(key, url)}
              onReset={() => resetSlot(key)}
            />
          ))}

          <details style={{ marginTop: '8px' }}>
            <summary className="font-mono-label" style={{ cursor: 'pointer', color: 'var(--moss)', padding: '10px 0' }}>
              Delivery Mechanism Photos ({mechSlots.length}) ▾
            </summary>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', paddingTop: '12px' }}>
              {mechSlots.map(([key, slot]) => (
                <SlotRow
                  key={key}
                  slotKey={key}
                  slot={slot}
                  isModified={Boolean(mediaOverrides[key])}
                  onApply={(url) => updateSlot(key, url)}
                  onReset={() => resetSlot(key)}
                />
              ))}
            </div>
          </details>
        </div>
      </aside>

      {/* Toast */}
      <div id="toast" role="status" aria-live="polite" className={toast.visible ? 'show' : ''}>
        {toast.msg}
      </div>
    </SiteContext.Provider>
  );
}

function SlotRow({
  slotKey,
  slot,
  isModified,
  onApply,
  onReset
}: {
  slotKey: string;
  slot: MediaSlot;
  isModified: boolean;
  onApply: (url: string) => void;
  onReset: () => void;
}) {
  const [draft, setDraft] = useState('');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', paddingBottom: '16px', borderBottom: '1px solid var(--rule)' }}>
      <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
        <img
          src={slot.url}
          alt=""
          loading="lazy"
          style={{ width: '72px', height: '50px', objectFit: 'cover', borderRadius: '6px', background: 'var(--linen)', flexShrink: 0 }}
        />
        <div style={{ minWidth: 0, flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
            <span className="font-mono-label" style={{ color: 'var(--moss)', fontSize: '9.5px' }}>{slotKey}</span>
            {isModified && <span className="slot-modified-badge">Custom</span>}
          </div>
          <div style={{ fontSize: '13px', fontWeight: 500 }}>{slot.label}</div>
        </div>
        {isModified && (
          <button
            type="button"
            onClick={onReset}
            className="font-mono-label"
            style={{ padding: '4px 8px', border: '1px solid var(--rule)', borderRadius: '6px', fontSize: '9px', color: 'var(--umber)' }}
          >
            Reset
          </button>
        )}
      </div>
      <div style={{ display: 'flex', gap: '6px' }}>
        <input
          type="url"
          value={draft}
          onChange={e => setDraft(e.target.value)}
          placeholder="Paste direct image URL..."
          className="field-input"
          style={{ padding: '8px 10px', fontSize: '12px' }}
        />
        <button
          type="button"
          onClick={() => { if (draft.trim()) { onApply(draft); setDraft(''); } }}
          className="font-mono-label"
          style={{ padding: '0 12px', background: 'var(--ink)', color: 'var(--paper)', borderRadius: '6px', fontSize: '9.5px' }}
        >
          Apply
        </button>
        <label
          className="font-mono-label"
          style={{ display: 'inline-flex', alignItems: 'center', padding: '0 10px', border: '1px solid var(--rule)', borderRadius: '6px', fontSize: '9.5px', cursor: 'pointer' }}
        >
          File
          <input
            type="file"
            accept="image/*"
            style={{ display: 'none' }}
            onChange={e => {
              const file = e.target.files?.[0];
              if (!file) return;
              const reader = new FileReader();
              reader.onload = ev => {
                if (typeof ev.target?.result === 'string') onApply(ev.target.result);
              };
              reader.readAsDataURL(file);
            }}
          />
        </label>
      </div>
    </div>
  );
}
