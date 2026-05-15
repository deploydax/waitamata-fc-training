import { useState, useEffect } from 'react';
import { OFFICIAL_SESSIONS, DRILLS, BLOCK_TYPES } from './data.js';

const VERSION = '0.0.1';
const AC = '#EA4443';
const AD = '#C93534';

// ── Store ─────────────────────────────────────────────────────
const Store = {
  get: k => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch(e) { console.error(e); } },
};

// ── Utils ─────────────────────────────────────────────────────
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const today = () => new Date().toISOString().split('T')[0];
const totalMins = (blocks = []) => blocks.reduce((s, b) => s + (Number(b.duration) || 0), 0);
const fmtDate = d => {
  if (!d) return '';
  try { return new Date(d + 'T00:00').toLocaleDateString('en-NZ', { weekday: 'short', day: 'numeric', month: 'short' }); } catch { return d; }
};

const GRADE_LABELS = { '5-6': '5–6th Grade', '7-8': '7–8th Grade', '9-12': '9–12th Grade' };
const GRADE_COLORS = { '5-6': '#10B981', '7-8': '#F59E0B', '9-12': '#3B82F6' };
const gCol = g => GRADE_COLORS[g] || '#6B7280';

const CATS = [
  { id: 'all', label: 'All' },
  { id: 'ball-mastery', label: 'Ball Mastery' },
  { id: 'passing', label: 'Passing' },
  { id: 'first-touch', label: 'First Touch' },
  { id: 'dribbling', label: 'Dribbling' },
  { id: 'defending', label: 'Defending' },
  { id: 'finishing', label: 'Finishing' },
  { id: 'possession', label: 'Possession' },
  { id: 'small-sided', label: 'Small-Sided' },
  { id: 'goalkeeper', label: 'Goalkeeper' },
];

const T = {
  bg: '#F5F5F7', sf: '#FFFFFF', bd: '#E4E4E7', tx: '#09090B',
  t2: '#71717A', ac: AC, ad: AD, al: AC + '12',
  ok: '#10B981', wn: '#F59E0B', ng: '#EF4444', bl: '#3B82F6',
  nv: '#FFFFFF', cd: '#FFFFFF',
};

// ── Icons ─────────────────────────────────────────────────────
const I = {
  Home: ({s=24,c="currentColor"}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9,22 9,12 15,12 15,22"/></svg>,
  Shield: ({s=24,c="currentColor"}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  Plus: ({s=24,c="currentColor"}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  Bookmark: ({s=24,c="currentColor"}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z"/></svg>,
  List: ({s=24,c="currentColor"}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>,
  ChevronRight: ({s=16,c="currentColor"}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9,6 15,12 9,18"/></svg>,
  ChevronDown: ({s=16,c="currentColor"}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="6,9 12,15 18,9"/></svg>,
  ChevronUp: ({s=16,c="currentColor"}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="18,15 12,9 6,15"/></svg>,
  Back: ({s=22,c="currentColor"}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15,18 9,12 15,6"/></svg>,
  Edit: ({s=16,c="currentColor"}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
  Copy: ({s=16,c="currentColor"}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>,
  Trash: ({s=16,c="currentColor"}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round"><polyline points="3,6 5,6 21,6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/></svg>,
  X: ({s=20,c="currentColor"}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  Check: ({s=16,c="currentColor"}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20,6 9,17 4,12"/></svg>,
  Users: ({s=20,c="currentColor"}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>,
  Notes: ({s=20,c="currentColor"}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14,2 14,8 20,8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>,
  Clock: ({s=14,c="currentColor"}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/></svg>,
  MoveUp: ({s=14,c="currentColor"}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round"><polyline points="18,15 12,9 6,15"/></svg>,
  MoveDown: ({s=14,c="currentColor"}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" strokeLinecap="round"><polyline points="6,9 12,15 18,9"/></svg>,
};

// ── UI Components ─────────────────────────────────────────────
const Card = ({ children, style = {}, onClick }) => (
  <div onClick={onClick} style={{
    background: T.cd, borderRadius: 14, padding: '14px 16px',
    border: `1px solid ${T.bd}50`, marginBottom: 8,
    cursor: onClick ? 'pointer' : 'default',
    boxShadow: '0 1px 3px rgba(0,0,0,.04)', overflow: 'hidden', ...style,
  }}>{children}</div>
);

const Btn = ({ children, variant = 'primary', style = {}, onClick, disabled, sm, full, icon }) => {
  const vs = {
    primary: { background: `linear-gradient(135deg,${AC},${AD})`, color: '#fff', boxShadow: `0 2px 8px ${AC}30` },
    secondary: { background: T.al, color: AC, border: `1.5px solid ${AC}20` },
    ghost: { background: 'transparent', color: T.t2, border: `1.5px solid ${T.bd}` },
    danger: { background: '#FEF2F2', color: '#DC2626', border: '1.5px solid #FCA5A530' },
    white: { background: '#fff', color: T.tx, border: `1.5px solid ${T.bd}`, boxShadow: '0 1px 3px rgba(0,0,0,.06)' },
  };
  return (
    <button disabled={disabled} onClick={onClick} style={{
      ...vs[variant], borderRadius: 10, padding: sm ? '7px 13px' : '11px 18px',
      fontSize: sm ? 12 : 14, fontWeight: 600, cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? .45 : 1, display: 'inline-flex', alignItems: 'center', gap: 6,
      fontFamily: 'inherit', border: 'none', transition: 'opacity .15s, transform .1s',
      width: full ? '100%' : 'auto', justifyContent: 'center', letterSpacing: -.1, ...style,
    }}>{icon}{children}</button>
  );
};

const Input = ({ value, onChange, placeholder, style = {}, type = 'text', multiline, rows = 3 }) => {
  const base = {
    width: '100%', padding: '11px 13px', borderRadius: 10,
    border: `1.5px solid ${T.bd}`, background: T.sf, color: T.tx,
    fontSize: 14, fontFamily: 'inherit', outline: 'none',
    boxSizing: 'border-box', transition: 'border-color .2s', ...style,
  };
  if (multiline) return <textarea value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} rows={rows} style={{ ...base, resize: 'vertical' }} />;
  return <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} style={base} />;
};

const Select = ({ value, onChange, options, style = {} }) => (
  <select value={value} onChange={e => onChange(e.target.value)} style={{
    width: '100%', padding: '11px 13px', borderRadius: 10,
    border: `1.5px solid ${T.bd}`, background: T.sf, color: T.tx,
    fontSize: 14, fontFamily: 'inherit', outline: 'none', boxSizing: 'border-box', ...style,
  }}>
    {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
  </select>
);

const Label = ({ children }) => (
  <div style={{ fontSize: 12, fontWeight: 600, color: T.t2, marginBottom: 5, letterSpacing: .3 }}>{children}</div>
);

const Field = ({ label, children, style = {} }) => (
  <div style={{ marginBottom: 14, ...style }}>
    {label && <Label>{label}</Label>}
    {children}
  </div>
);

const SectionHeader = ({ title, right }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10, marginTop: 20 }}>
    <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: .7, color: T.t2 }}>{title}</div>
    {right}
  </div>
);

const GradeBadge = ({ grade, sm }) => {
  const c = gCol(grade);
  return (
    <span style={{
      display: 'inline-block', padding: sm ? '2px 7px' : '3px 9px', borderRadius: 20,
      fontSize: sm ? 10 : 11, fontWeight: 700, background: c + '18', color: c, border: `1px solid ${c}25`,
    }}>{GRADE_LABELS[grade] || grade}</span>
  );
};

const BlockBadge = ({ type }) => {
  const bt = BLOCK_TYPES.find(b => b.id === type) || BLOCK_TYPES[0];
  return (
    <span style={{
      display: 'inline-block', padding: '2px 7px', borderRadius: 6,
      fontSize: 10, fontWeight: 700, background: bt.color + '18', color: bt.color,
    }}>{bt.label}</span>
  );
};

const EmptyState = ({ icon: Icon, title, sub }) => (
  <div style={{ textAlign: 'center', padding: '50px 20px', color: T.t2 }}>
    <Icon s={40} c={T.bd} />
    <div style={{ fontSize: 16, fontWeight: 600, marginTop: 12, color: T.tx }}>{title}</div>
    <div style={{ fontSize: 13, marginTop: 4 }}>{sub}</div>
  </div>
);

const FilterChips = ({ options, value, onChange }) => (
  <div style={{ display: 'flex', gap: 6, overflowX: 'auto', paddingBottom: 2, msOverflowStyle: 'none', scrollbarWidth: 'none' }}>
    {options.map(o => (
      <button key={o.id} onClick={() => onChange(o.id)} style={{
        display: 'inline-flex', alignItems: 'center', whiteSpace: 'nowrap',
        padding: '6px 13px', borderRadius: 20, fontSize: 12, fontWeight: 600, cursor: 'pointer',
        background: value === o.id ? AC : T.sf, color: value === o.id ? '#fff' : T.t2,
        border: `1.5px solid ${value === o.id ? AC : T.bd}`,
        fontFamily: 'inherit', transition: 'all .15s', flexShrink: 0,
      }}>{o.label}</button>
    ))}
  </div>
);

const Modal = ({ open, onClose, title, children }) => {
  if (!open) return null;
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 200, display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
      <div onClick={onClose} style={{ position: 'absolute', inset: 0, background: '#00000055', backdropFilter: 'blur(4px)' }} />
      <div style={{
        position: 'relative', width: '100%', maxWidth: 540, maxHeight: '90vh', overflow: 'auto',
        background: T.sf, borderRadius: '20px 20px 0 0',
        paddingBottom: 'env(safe-area-inset-bottom, 20px)',
        boxShadow: '0 -4px 30px rgba(0,0,0,.12)',
      }}>
        <div style={{
          padding: '16px 20px', borderBottom: `1px solid ${T.bd}`,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          position: 'sticky', top: 0, background: T.sf, zIndex: 1,
        }}>
          <div style={{ fontSize: 17, fontWeight: 700 }}>{title}</div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, display: 'flex' }}>
            <I.X s={20} c={T.t2} />
          </button>
        </div>
        <div style={{ padding: '16px 20px 20px' }}>{children}</div>
      </div>
    </div>
  );
};

// ── Home View ─────────────────────────────────────────────────
function HomeView({ sessions, setTab, startEdit, onShowPlayers, onShowNotes }) {
  const recent = sessions.slice(0, 3);
  const actions = [
    { label: 'Build Session', icon: I.Plus, accent: true, action: () => startEdit(null) },
    { label: 'Saved Sessions', icon: I.Bookmark, action: () => setTab('saved') },
    { label: 'Official Sessions', icon: I.Shield, action: () => setTab('official') },
    { label: 'Drill Library', icon: I.List, action: () => setTab('drills') },
    { label: 'Players', icon: I.Users, action: onShowPlayers },
    { label: 'Notes', icon: I.Notes, action: onShowNotes },
  ];

  return (
    <div className="anim">
      <div style={{
        background: `linear-gradient(150deg, ${AD} 0%, ${AC} 100%)`,
        padding: 'env(safe-area-inset-top, 0px) 20px 22px',
        paddingTop: 'calc(env(safe-area-inset-top, 0px) + 18px)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <img src="/logo.png" alt="Waitematā FC" style={{ width: 52, height: 52, objectFit: 'contain', filter: 'drop-shadow(0 2px 8px rgba(0,0,0,.3))' }} />
          <div>
            <div style={{ color: '#fff', fontSize: 21, fontWeight: 800, letterSpacing: -.5 }}>Waitematā FC</div>
            <div style={{ color: 'rgba(255,255,255,.75)', fontSize: 13, fontWeight: 500, marginTop: 1 }}>Training Planner</div>
          </div>
        </div>
      </div>

      <div style={{ padding: '16px 16px 0' }}>
        <SectionHeader title="Quick Actions" />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 4 }}>
          {actions.map((a, i) => {
            const Icon = a.icon;
            return (
              <button key={i} onClick={a.action} style={{
                background: a.accent ? `linear-gradient(135deg, ${AC}, ${AD})` : T.cd,
                border: a.accent ? 'none' : `1px solid ${T.bd}50`,
                borderRadius: 14, padding: '16px 14px', cursor: 'pointer', textAlign: 'left',
                boxShadow: a.accent ? `0 3px 12px ${AC}35` : '0 1px 3px rgba(0,0,0,.04)',
                display: 'flex', flexDirection: 'column', gap: 8, fontFamily: 'inherit',
              }}>
                <Icon s={22} c={a.accent ? '#fff' : AC} />
                <span style={{ fontSize: 13, fontWeight: 600, color: a.accent ? '#fff' : T.tx }}>{a.label}</span>
              </button>
            );
          })}
        </div>

        {recent.length > 0 && (
          <>
            <SectionHeader
              title="Recent Sessions"
              right={<button onClick={() => setTab('saved')} style={{ background: 'none', border: 'none', color: AC, fontSize: 12, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>See all</button>}
            />
            {recent.map(s => (
              <Card key={s.id} onClick={() => setTab('saved')}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 4, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{s.name || 'Untitled Session'}</div>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                      <GradeBadge grade={s.grade} sm />
                      {s.duration && <span style={{ fontSize: 11, color: T.t2, display: 'flex', alignItems: 'center', gap: 3 }}><I.Clock s={11} c={T.t2} />{s.duration} min</span>}
                      {s.date && <span style={{ fontSize: 11, color: T.t2 }}>{fmtDate(s.date)}</span>}
                    </div>
                  </div>
                  <I.ChevronRight s={16} c={T.t2} />
                </div>
              </Card>
            ))}
          </>
        )}
      </div>

      <div style={{ textAlign: 'center', padding: '28px 0 16px', color: T.t2, fontSize: 11 }}>
        Waitematā FC Training v{VERSION}
      </div>
    </div>
  );
}

// ── Official Sessions View ────────────────────────────────────
function OfficialView({ setViewSession }) {
  const [grade, setGrade] = useState('all');
  const gradeOpts = [
    { id: 'all', label: 'All' },
    { id: '5-6', label: '5–6th' },
    { id: '7-8', label: '7–8th' },
    { id: '9-12', label: '9–12th' },
  ];
  const filtered = grade === 'all' ? OFFICIAL_SESSIONS : OFFICIAL_SESSIONS.filter(s => s.grade === grade);

  return (
    <div className="anim">
      <div style={{
        background: T.sf, padding: 'env(safe-area-inset-top, 0px) 20px 14px',
        paddingTop: 'calc(env(safe-area-inset-top, 0px) + 18px)',
        borderBottom: `1px solid ${T.bd}`,
      }}>
        <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: -.5, marginBottom: 12 }}>Official Sessions</div>
        <FilterChips options={gradeOpts} value={grade} onChange={setGrade} />
      </div>

      <div style={{ padding: '12px 16px' }}>
        {filtered.map(s => (
          <Card key={s.id} onClick={() => setViewSession(s)}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', gap: 6, marginBottom: 6, flexWrap: 'wrap', alignItems: 'center' }}>
                  <GradeBadge grade={s.grade} sm />
                  <span style={{ fontSize: 10, fontWeight: 700, color: AC, background: T.al, padding: '2px 7px', borderRadius: 20 }}>Waitematā Official</span>
                </div>
                <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>{s.title}</div>
                <div style={{ fontSize: 13, color: T.t2, marginBottom: 6, lineHeight: 1.4 }}>{s.objective}</div>
                <div style={{ display: 'flex', gap: 12 }}>
                  <span style={{ fontSize: 12, color: T.t2, display: 'flex', alignItems: 'center', gap: 3 }}><I.Clock c={T.t2} />{s.duration} min</span>
                  <span style={{ fontSize: 12, color: T.t2 }}>{s.blocks?.length} blocks</span>
                </div>
              </div>
              <I.ChevronRight s={16} c={T.t2} />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ── Session Detail View ───────────────────────────────────────
function SessionDetailView({ session, onClose, onUse }) {
  const [open, setOpen] = useState(new Set());
  const toggle = id => setOpen(prev => {
    const n = new Set(prev);
    n.has(id) ? n.delete(id) : n.add(id);
    return n;
  });

  const coachPoints = val => {
    if (!val) return [];
    if (Array.isArray(val)) return val;
    return val.split('\n').map(l => l.trim()).filter(Boolean);
  };

  const equipList = val => {
    if (!val) return [];
    if (Array.isArray(val)) return val;
    return val.split(',').map(e => e.trim()).filter(Boolean);
  };

  return (
    <div className="anim" style={{ minHeight: '100vh', background: T.bg, paddingBottom: 80 }}>
      <div style={{
        background: T.sf, padding: 'env(safe-area-inset-top, 0px) 20px 16px',
        paddingTop: 'calc(env(safe-area-inset-top, 0px) + 12px)',
        borderBottom: `1px solid ${T.bd}`, position: 'sticky', top: 0, zIndex: 10,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px 0', display: 'flex', marginLeft: -4 }}>
            <I.Back c={T.tx} />
          </button>
          <div style={{ flex: 1, fontSize: 18, fontWeight: 700, letterSpacing: -.3, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{session.title || session.name}</div>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          <GradeBadge grade={session.grade} />
          <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 13, color: T.t2, fontWeight: 500 }}>
            <I.Clock c={T.t2} />{totalMins(session.blocks)} min
          </span>
          {session.official && (
            <span style={{ fontSize: 11, fontWeight: 700, color: AC, background: T.al, padding: '3px 8px', borderRadius: 20 }}>Waitematā Official</span>
          )}
        </div>
      </div>

      <div style={{ padding: '12px 16px' }}>
        {session.objective && (
          <Card style={{ marginBottom: 8 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: T.t2, letterSpacing: .5, marginBottom: 4 }}>OBJECTIVE</div>
            <div style={{ fontSize: 14, color: T.tx, lineHeight: 1.5 }}>{session.objective}</div>
          </Card>
        )}

        {session.equipment && equipList(session.equipment).length > 0 && (
          <Card style={{ marginBottom: 8 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: T.t2, letterSpacing: .5, marginBottom: 6 }}>EQUIPMENT</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
              {equipList(session.equipment).map((e, i) => (
                <span key={i} style={{ padding: '3px 9px', borderRadius: 20, fontSize: 12, background: T.bg, border: `1px solid ${T.bd}`, color: T.tx }}>{e}</span>
              ))}
            </div>
          </Card>
        )}

        {session.location && <Card style={{ marginBottom: 8 }}><div style={{ fontSize: 13, color: T.t2 }}>{session.location}</div></Card>}

        <SectionHeader title={`Session Blocks (${session.blocks?.length || 0})`} />

        {(session.blocks || []).map((block, idx) => {
          const isOpen = open.has(block.id || idx);
          const bt = BLOCK_TYPES.find(b => b.id === block.type) || BLOCK_TYPES[0];
          const pts = coachPoints(block.coachingPoints);
          return (
            <Card key={block.id || idx} style={{ marginBottom: 6 }}>
              <div onClick={() => toggle(block.id || idx)} style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
                <div style={{ width: 4, height: 38, borderRadius: 2, background: bt.color, flexShrink: 0 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                    <BlockBadge type={block.type} />
                    <span style={{ fontSize: 11, color: T.t2 }}>{block.duration} min</span>
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{block.name}</div>
                </div>
                {isOpen ? <I.ChevronUp s={16} c={T.t2} /> : <I.ChevronDown s={16} c={T.t2} />}
              </div>

              {isOpen && (
                <div style={{ marginTop: 12, paddingTop: 12, borderTop: `1px solid ${T.bd}60` }}>
                  {block.setup && (
                    <div style={{ marginBottom: 10 }}>
                      <div style={{ fontSize: 11, fontWeight: 700, color: T.t2, letterSpacing: .4, marginBottom: 3 }}>SETUP</div>
                      <div style={{ fontSize: 13, color: T.tx, lineHeight: 1.55 }}>{block.setup}</div>
                    </div>
                  )}
                  {pts.length > 0 && (
                    <div style={{ marginBottom: 10 }}>
                      <div style={{ fontSize: 11, fontWeight: 700, color: T.t2, letterSpacing: .4, marginBottom: 6 }}>COACHING POINTS</div>
                      {pts.map((pt, i) => (
                        <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 5 }}>
                          <div style={{ width: 5, height: 5, borderRadius: '50%', background: bt.color, marginTop: 5, flexShrink: 0 }} />
                          <div style={{ fontSize: 13, color: T.tx, lineHeight: 1.4 }}>{pt}</div>
                        </div>
                      ))}
                    </div>
                  )}
                  {block.equipment && (
                    <div style={{ fontSize: 12, color: T.t2, marginBottom: 4 }}>
                      <b>Equipment:</b> {Array.isArray(block.equipment) ? block.equipment.join(', ') : block.equipment}
                    </div>
                  )}
                  {block.players && <div style={{ fontSize: 12, color: T.t2 }}><b>Players:</b> {block.players}</div>}
                  {block.notes && <div style={{ marginTop: 8, padding: '8px 10px', background: T.bg, borderRadius: 8, fontSize: 12, color: T.t2 }}>{block.notes}</div>}
                </div>
              )}
            </Card>
          );
        })}

        {session.official && (
          <div style={{ marginTop: 16 }}>
            <Btn full onClick={() => onUse(session)} icon={<I.Copy s={16} c="#fff" />}>Use This Session</Btn>
            <div style={{ textAlign: 'center', fontSize: 11, color: T.t2, marginTop: 6 }}>Creates a copy in My Sessions that you can edit</div>
          </div>
        )}

        {session.notes && (
          <Card style={{ marginTop: 12 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: T.t2, letterSpacing: .5, marginBottom: 4 }}>NOTES</div>
            <div style={{ fontSize: 13, color: T.tx, lineHeight: 1.5 }}>{session.notes}</div>
          </Card>
        )}
      </div>
    </div>
  );
}

// ── Build View ────────────────────────────────────────────────
function BuildView({ editSession, setEditSession, onSave, onCancel, startNew }) {
  const [showPicker, setShowPicker] = useState(false);
  const [openBlocks, setOpenBlocks] = useState(new Set());

  const set = (field, val) => setEditSession(prev => ({ ...prev, [field]: val }));

  const toggleBlock = id => setOpenBlocks(prev => {
    const n = new Set(prev);
    n.has(id) ? n.delete(id) : n.add(id);
    return n;
  });

  const addBlock = (typeId) => {
    const bt = BLOCK_TYPES.find(b => b.id === typeId);
    const nb = { id: uid(), type: typeId, name: bt?.label || '', duration: 15, setup: '', coachingPoints: '', equipment: '', players: '', notes: '' };
    setEditSession(prev => ({ ...prev, blocks: [...(prev.blocks || []), nb] }));
    setShowPicker(false);
    setOpenBlocks(prev => new Set([...prev, nb.id]));
  };

  const removeBlock = id => setEditSession(prev => ({ ...prev, blocks: prev.blocks.filter(b => b.id !== id) }));

  const updateBlock = (id, field, val) => setEditSession(prev => ({
    ...prev,
    blocks: prev.blocks.map(b => b.id === id ? { ...b, [field]: val } : b),
  }));

  const moveBlock = (idx, dir) => {
    const blocks = [...editSession.blocks];
    const target = idx + dir;
    if (target < 0 || target >= blocks.length) return;
    [blocks[idx], blocks[target]] = [blocks[target], blocks[idx]];
    setEditSession(prev => ({ ...prev, blocks }));
  };

  const gradeOpts = [
    { value: '5-6', label: '5th/6th Grade' },
    { value: '7-8', label: '7th/8th Grade' },
    { value: '9-12', label: '9th–12th Grade' },
  ];

  if (!editSession) {
    return (
      <div className="anim" style={{ padding: 'env(safe-area-inset-top, 0px) 20px 20px', paddingTop: 'calc(env(safe-area-inset-top, 0px) + 18px)' }}>
        <div style={{ fontSize: 20, fontWeight: 800, marginBottom: 4 }}>Build Session</div>
        <div style={{ fontSize: 14, color: T.t2, marginBottom: 24 }}>Plan your next training session</div>
        <Btn full onClick={startNew} icon={<I.Plus s={18} c="#fff" />}>New Session</Btn>
      </div>
    );
  }

  const autoMins = totalMins(editSession.blocks);

  return (
    <div className="anim">
      <div style={{
        background: T.sf, padding: 'env(safe-area-inset-top, 0px) 20px 12px',
        paddingTop: 'calc(env(safe-area-inset-top, 0px) + 12px)',
        borderBottom: `1px solid ${T.bd}`, position: 'sticky', top: 0, zIndex: 10,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: 18, fontWeight: 700, letterSpacing: -.3 }}>Build Session</div>
            {autoMins > 0 && <div style={{ fontSize: 12, color: T.t2 }}>{autoMins} min from blocks</div>}
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            <Btn sm variant="ghost" onClick={onCancel}>Cancel</Btn>
            <Btn sm onClick={() => onSave(editSession)} icon={<I.Check s={13} c="#fff" />}>Save</Btn>
          </div>
        </div>
      </div>

      <div style={{ padding: '16px 16px 24px' }}>
        <Field label="Session Name">
          <Input value={editSession.name} onChange={v => set('name', v)} placeholder="e.g. Passing & Movement" />
        </Field>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <Field label="Age Grade">
            <Select value={editSession.grade} onChange={v => set('grade', v)} options={gradeOpts} />
          </Field>
          <Field label="Duration (min)">
            <Input value={editSession.duration} onChange={v => set('duration', v)} type="number" placeholder="75" />
          </Field>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <Field label="Team">
            <Input value={editSession.team} onChange={v => set('team', v)} placeholder="e.g. U11 Blues" />
          </Field>
          <Field label="Date">
            <Input value={editSession.date} onChange={v => set('date', v)} type="date" />
          </Field>
        </div>

        <Field label="Location">
          <Input value={editSession.location} onChange={v => set('location', v)} placeholder="e.g. McLeod Park Field 1" />
        </Field>

        <Field label="Objective">
          <Input value={editSession.objective} onChange={v => set('objective', v)} placeholder="What's the focus of this session?" />
        </Field>

        <Field label="Equipment">
          <Input value={editSession.equipment} onChange={v => set('equipment', v)} placeholder="Balls, Cones, Bibs..." />
        </Field>

        <Field label="Notes">
          <Input value={editSession.notes} onChange={v => set('notes', v)} placeholder="Additional notes..." multiline rows={2} />
        </Field>

        <SectionHeader
          title="Session Blocks"
          right={<Btn sm onClick={() => setShowPicker(true)} icon={<I.Plus s={13} c="#fff" />}>Add Block</Btn>}
        />

        {editSession.blocks?.length === 0 && (
          <div style={{
            textAlign: 'center', padding: '24px 20px', color: T.t2,
            background: T.sf, borderRadius: 14, border: `1.5px dashed ${T.bd}`, marginBottom: 12,
          }}>
            <div style={{ fontSize: 14, fontWeight: 500 }}>No blocks yet</div>
            <div style={{ fontSize: 12, marginTop: 2 }}>Tap "Add Block" to structure your session</div>
          </div>
        )}

        {(editSession.blocks || []).map((block, idx) => {
          const isOpen = openBlocks.has(block.id);
          const bt = BLOCK_TYPES.find(b => b.id === block.type) || BLOCK_TYPES[0];
          return (
            <div key={block.id} style={{
              background: T.cd, borderRadius: 14, border: `1px solid ${T.bd}50`,
              marginBottom: 8, overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,.04)',
            }}>
              <div onClick={() => toggleBlock(block.id)} style={{ padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
                <div style={{ width: 4, height: 36, borderRadius: 2, background: bt.color, flexShrink: 0 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <BlockBadge type={block.type} />
                  <div style={{ fontSize: 14, fontWeight: 600, marginTop: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {block.name || bt.label}
                  </div>
                </div>
                <span style={{ fontSize: 12, color: T.t2, marginRight: 2 }}>{block.duration}m</span>
                {isOpen ? <I.ChevronUp s={16} c={T.t2} /> : <I.ChevronDown s={16} c={T.t2} />}
              </div>

              {isOpen && (
                <div style={{ padding: '0 14px 14px', borderTop: `1px solid ${T.bd}60` }}>
                  <div style={{ marginTop: 12 }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 70px', gap: 10, marginBottom: 10 }}>
                      <Field label="Name" style={{ marginBottom: 0 }}>
                        <Input value={block.name} onChange={v => updateBlock(block.id, 'name', v)} placeholder="Block name" />
                      </Field>
                      <Field label="Min" style={{ marginBottom: 0 }}>
                        <Input value={block.duration} onChange={v => updateBlock(block.id, 'duration', v)} type="number" />
                      </Field>
                    </div>
                    <Field label="Setup">
                      <Input value={block.setup} onChange={v => updateBlock(block.id, 'setup', v)} placeholder="How to set up this activity..." multiline rows={2} />
                    </Field>
                    <Field label="Coaching Points">
                      <Input value={block.coachingPoints} onChange={v => updateBlock(block.id, 'coachingPoints', v)} placeholder="Key points (one per line)" multiline rows={3} />
                    </Field>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                      <Field label="Equipment" style={{ marginBottom: 0 }}>
                        <Input value={block.equipment} onChange={v => updateBlock(block.id, 'equipment', v)} placeholder="Balls, Cones..." />
                      </Field>
                      <Field label="Players" style={{ marginBottom: 0 }}>
                        <Input value={block.players} onChange={v => updateBlock(block.id, 'players', v)} placeholder="e.g. 8" />
                      </Field>
                    </div>
                    <div style={{ display: 'flex', gap: 6, marginTop: 12, justifyContent: 'flex-end' }}>
                      {idx > 0 && (
                        <button onClick={() => moveBlock(idx, -1)} style={{ background: T.bg, border: `1px solid ${T.bd}`, borderRadius: 8, padding: '5px 10px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 3, fontSize: 12, color: T.t2, fontFamily: 'inherit' }}>
                          <I.MoveUp c={T.t2} /> Up
                        </button>
                      )}
                      {idx < editSession.blocks.length - 1 && (
                        <button onClick={() => moveBlock(idx, 1)} style={{ background: T.bg, border: `1px solid ${T.bd}`, borderRadius: 8, padding: '5px 10px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 3, fontSize: 12, color: T.t2, fontFamily: 'inherit' }}>
                          <I.MoveDown c={T.t2} /> Down
                        </button>
                      )}
                      <button onClick={() => removeBlock(block.id)} style={{ background: '#FEF2F2', border: '1px solid #FCA5A530', borderRadius: 8, padding: '5px 10px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 3, fontSize: 12, color: '#DC2626', fontFamily: 'inherit' }}>
                        <I.Trash c="#DC2626" /> Remove
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}

        <div style={{ marginTop: 16 }}>
          <Btn full onClick={() => onSave(editSession)} icon={<I.Check s={16} c="#fff" />}>Save Session</Btn>
        </div>
      </div>

      <Modal open={showPicker} onClose={() => setShowPicker(false)} title="Add Block">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {BLOCK_TYPES.map(bt => (
            <button key={bt.id} onClick={() => addBlock(bt.id)} style={{
              background: T.bg, border: `1.5px solid ${T.bd}`, borderRadius: 12,
              padding: '14px 16px', cursor: 'pointer', display: 'flex', alignItems: 'center',
              gap: 12, fontFamily: 'inherit', textAlign: 'left',
            }}>
              <div style={{ width: 12, height: 12, borderRadius: '50%', background: bt.color, flexShrink: 0 }} />
              <div style={{ fontSize: 14, fontWeight: 600, color: T.tx }}>{bt.label}</div>
            </button>
          ))}
        </div>
      </Modal>
    </div>
  );
}

// ── Saved Sessions View ───────────────────────────────────────
function SavedView({ sessions, onView, onEdit, onDuplicate, onDelete, startEdit }) {
  const [confirmDelete, setConfirmDelete] = useState(null);

  return (
    <div className="anim">
      <div style={{
        background: T.sf, padding: 'env(safe-area-inset-top, 0px) 20px 14px',
        paddingTop: 'calc(env(safe-area-inset-top, 0px) + 18px)',
        borderBottom: `1px solid ${T.bd}`,
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: -.5 }}>My Sessions</div>
          <Btn sm onClick={startEdit} icon={<I.Plus s={13} c="#fff" />}>New</Btn>
        </div>
      </div>

      <div style={{ padding: '12px 16px' }}>
        {sessions.length === 0 && (
          <EmptyState icon={I.Bookmark} title="No saved sessions" sub="Build your first session and save it here" />
        )}
        {sessions.map(s => (
          <Card key={s.id} onClick={() => onView(s)}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 4, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {s.name || 'Untitled Session'}
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center', marginBottom: 8 }}>
                  <GradeBadge grade={s.grade} sm />
                  {s.duration && <span style={{ fontSize: 11, color: T.t2, display: 'flex', alignItems: 'center', gap: 3 }}><I.Clock c={T.t2} />{s.duration} min</span>}
                  {s.date && <span style={{ fontSize: 11, color: T.t2 }}>{fmtDate(s.date)}</span>}
                  {s.team && <span style={{ fontSize: 11, color: T.t2 }}>{s.team}</span>}
                </div>
                {s.objective && (
                  <div style={{ fontSize: 12, color: T.t2, marginBottom: 8, lineHeight: 1.4, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                    {s.objective}
                  </div>
                )}
                <div style={{ display: 'flex', gap: 6 }}>
                  <button onClick={e => { e.stopPropagation(); onEdit(s); }} style={{ background: T.bg, border: `1px solid ${T.bd}`, borderRadius: 8, padding: '5px 10px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: T.t2, fontFamily: 'inherit' }}>
                    <I.Edit c={T.t2} /> Edit
                  </button>
                  <button onClick={e => { e.stopPropagation(); onDuplicate(s); }} style={{ background: T.bg, border: `1px solid ${T.bd}`, borderRadius: 8, padding: '5px 10px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: T.t2, fontFamily: 'inherit' }}>
                    <I.Copy c={T.t2} /> Copy
                  </button>
                  <button onClick={e => { e.stopPropagation(); setConfirmDelete(s.id); }} style={{ background: '#FEF2F2', border: '1px solid #FCA5A530', borderRadius: 8, padding: '5px 10px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: '#DC2626', fontFamily: 'inherit' }}>
                    <I.Trash c="#DC2626" />
                  </button>
                </div>
              </div>
              <I.ChevronRight s={16} c={T.t2} />
            </div>
          </Card>
        ))}
      </div>

      <Modal open={!!confirmDelete} onClose={() => setConfirmDelete(null)} title="Delete Session">
        <div style={{ fontSize: 14, color: T.t2, marginBottom: 16 }}>This cannot be undone.</div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Btn full variant="ghost" onClick={() => setConfirmDelete(null)}>Cancel</Btn>
          <Btn full variant="danger" onClick={() => { onDelete(confirmDelete); setConfirmDelete(null); }}>Delete</Btn>
        </div>
      </Modal>
    </div>
  );
}

// ── Drills View ───────────────────────────────────────────────
function DrillsView() {
  const [cat, setCat] = useState('all');
  const [gradeFilter, setGradeFilter] = useState('all');
  const [selectedDrill, setSelectedDrill] = useState(null);

  const gradeOpts = [
    { id: 'all', label: 'All Grades' },
    { id: '5-6', label: '5–6th' },
    { id: '7-8', label: '7–8th' },
    { id: '9-12', label: '9–12th' },
  ];

  const filtered = DRILLS.filter(d => {
    const catOk = cat === 'all' || d.category === cat;
    const gOk = gradeFilter === 'all' || d.grades.includes(gradeFilter);
    return catOk && gOk;
  });

  const catLabel = c => CATS.find(x => x.id === c)?.label || c;

  return (
    <div className="anim">
      <div style={{
        background: T.sf, padding: 'env(safe-area-inset-top, 0px) 20px 14px',
        paddingTop: 'calc(env(safe-area-inset-top, 0px) + 18px)',
        borderBottom: `1px solid ${T.bd}`,
      }}>
        <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: -.5, marginBottom: 10 }}>Drill Library</div>
        <FilterChips options={gradeOpts} value={gradeFilter} onChange={setGradeFilter} />
        <div style={{ marginTop: 8 }}>
          <FilterChips options={CATS} value={cat} onChange={setCat} />
        </div>
      </div>

      <div style={{ padding: '12px 16px' }}>
        {filtered.length === 0 && <EmptyState icon={I.List} title="No drills found" sub="Try a different filter" />}
        {filtered.map(d => (
          <Card key={d.id} onClick={() => setSelectedDrill(d)}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', gap: 5, marginBottom: 5, flexWrap: 'wrap', alignItems: 'center' }}>
                  <span style={{ padding: '2px 7px', borderRadius: 6, fontSize: 10, fontWeight: 700, background: AC + '15', color: AC }}>{catLabel(d.category)}</span>
                  {d.grades.map(g => <GradeBadge key={g} grade={g} sm />)}
                </div>
                <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 3 }}>{d.name}</div>
                <div style={{ display: 'flex', gap: 10 }}>
                  {d.duration && <span style={{ fontSize: 12, color: T.t2, display: 'flex', alignItems: 'center', gap: 3 }}><I.Clock c={T.t2} />{d.duration} min</span>}
                  {d.players && <span style={{ fontSize: 12, color: T.t2 }}>{d.players} players</span>}
                </div>
              </div>
              <I.ChevronRight s={16} c={T.t2} />
            </div>
          </Card>
        ))}
      </div>

      <Modal open={!!selectedDrill} onClose={() => setSelectedDrill(null)} title={selectedDrill?.name || ''}>
        {selectedDrill && (
          <div>
            <div style={{ display: 'flex', gap: 5, marginBottom: 14, flexWrap: 'wrap', alignItems: 'center' }}>
              <span style={{ padding: '3px 9px', borderRadius: 6, fontSize: 11, fontWeight: 700, background: AC + '15', color: AC }}>{catLabel(selectedDrill.category)}</span>
              {selectedDrill.grades.map(g => <GradeBadge key={g} grade={g} sm />)}
              {selectedDrill.duration && <span style={{ fontSize: 12, color: T.t2, display: 'flex', alignItems: 'center', gap: 3 }}><I.Clock c={T.t2} />{selectedDrill.duration} min</span>}
            </div>
            <div style={{ marginBottom: 12 }}>
              <Label>SETUP</Label>
              <div style={{ fontSize: 14, color: T.tx, lineHeight: 1.6 }}>{selectedDrill.setup}</div>
            </div>
            <div style={{ marginBottom: 12 }}>
              <Label>COACHING POINTS</Label>
              {selectedDrill.coachingPoints.map((pt, i) => (
                <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 5 }}>
                  <div style={{ width: 5, height: 5, borderRadius: '50%', background: AC, marginTop: 6, flexShrink: 0 }} />
                  <div style={{ fontSize: 13, color: T.tx, lineHeight: 1.5 }}>{pt}</div>
                </div>
              ))}
            </div>
            {selectedDrill.equipment?.length > 0 && (
              <div>
                <Label>EQUIPMENT</Label>
                <div style={{ fontSize: 13, color: T.t2 }}>{selectedDrill.equipment.join(', ')}</div>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}

// ── Players Modal ─────────────────────────────────────────────
function PlayersModal({ players, setPlayers, onClose }) {
  const [name, setName] = useState('');
  const add = () => {
    if (!name.trim()) return;
    setPlayers(prev => [...prev, { id: uid(), name: name.trim() }]);
    setName('');
  };
  return (
    <Modal open onClose={onClose} title="Players">
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <Input value={name} onChange={setName} placeholder="Player name" style={{ flex: 1 }} />
        <Btn onClick={add} icon={<I.Plus s={16} c="#fff" />} style={{ flexShrink: 0 }}>Add</Btn>
      </div>
      {players.length === 0 && <div style={{ textAlign: 'center', color: T.t2, padding: '20px 0', fontSize: 13 }}>No players yet</div>}
      {players.map(p => (
        <div key={p.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 0', borderBottom: `1px solid ${T.bd}` }}>
          <div style={{ fontSize: 14, fontWeight: 500 }}>{p.name}</div>
          <button onClick={() => setPlayers(prev => prev.filter(x => x.id !== p.id))} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}>
            <I.Trash c={T.t2} />
          </button>
        </div>
      ))}
    </Modal>
  );
}

// ── Notes Modal ───────────────────────────────────────────────
function NotesModal({ notes, setNotes, onClose }) {
  return (
    <Modal open onClose={onClose} title="Coaching Notes">
      <Input value={notes} onChange={setNotes} placeholder="Jot down coaching notes, reminders, player feedback..." multiline rows={10} />
      <Btn full onClick={onClose} style={{ marginTop: 12 }}>Done</Btn>
    </Modal>
  );
}

// ── Bottom Nav ────────────────────────────────────────────────
function BottomNav({ tab, setTab }) {
  const left = [
    { id: 'home', label: 'Home', Icon: I.Home },
    { id: 'official', label: 'Official', Icon: I.Shield },
  ];
  const right = [
    { id: 'saved', label: 'Saved', Icon: I.Bookmark },
    { id: 'drills', label: 'Drills', Icon: I.List },
  ];

  const NavBtn = ({ id, label, Icon }) => {
    const active = tab === id;
    return (
      <button onClick={() => setTab(id)} style={{
        flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
        padding: '10px 0', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit',
      }}>
        <Icon s={22} c={active ? AC : T.t2} />
        <span style={{ fontSize: 10, fontWeight: 600, color: active ? AC : T.t2, letterSpacing: .3 }}>{label}</span>
      </button>
    );
  };

  return (
    <div style={{
      position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)',
      width: '100%', maxWidth: 540, background: T.nv,
      borderTop: `1px solid ${T.bd}`, display: 'flex', alignItems: 'center',
      paddingBottom: 'env(safe-area-inset-bottom, 0px)', zIndex: 100,
      boxShadow: '0 -2px 12px rgba(0,0,0,.06)',
    }}>
      {left.map(t => <NavBtn key={t.id} {...t} />)}

      {/* Centre FAB — Waitematā logo on red */}
      <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'flex-start', paddingTop: 4 }}>
        <button onClick={() => setTab('build')} style={{
          width: 56, height: 56, borderRadius: 28,
          background: `linear-gradient(135deg, ${AC}, ${AD})`,
          border: '3px solid #fff', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: `0 4px 16px ${AC}45`, marginBottom: 4, overflow: 'hidden',
          transition: 'transform .15s',
        }}>
          <img src="/logo.png" alt="Build" style={{ width: 38, height: 38, objectFit: 'contain' }} />
        </button>
      </div>

      {right.map(t => <NavBtn key={t.id} {...t} />)}
    </div>
  );
}

// ── App ───────────────────────────────────────────────────────
export default function App() {
  const [tab, setTab] = useState('home');
  const [savedSessions, setSavedSessions] = useState(() => Store.get('wfc_sessions') || []);
  const [players, setPlayers] = useState(() => Store.get('wfc_players') || []);
  const [notes, setNotes] = useState(() => Store.get('wfc_notes') || '');
  const [editSession, setEditSession] = useState(null);
  const [viewSession, setViewSession] = useState(null);
  const [modal, setModal] = useState(null);

  useEffect(() => { Store.set('wfc_sessions', savedSessions); }, [savedSessions]);
  useEffect(() => { Store.set('wfc_players', players); }, [players]);
  useEffect(() => { Store.set('wfc_notes', notes); }, [notes]);
  useEffect(() => { if (!viewSession) window.scrollTo(0, 0); }, [tab, viewSession]);

  const newSession = () => ({
    id: uid(), name: '', grade: '9-12', team: '', date: today(),
    location: '', duration: 75, objective: '', equipment: '', notes: '',
    blocks: [], official: false, createdAt: Date.now(),
  });

  const startEdit = (session) => {
    setEditSession(session ? JSON.parse(JSON.stringify(session)) : newSession());
    setTab('build');
  };

  const saveSession = (session) => {
    setSavedSessions(prev => {
      const idx = prev.findIndex(s => s.id === session.id);
      const saved = { ...session, official: false };
      if (idx >= 0) { const next = [...prev]; next[idx] = saved; return next; }
      return [saved, ...prev];
    });
    setEditSession(null);
    setTab('saved');
  };

  const duplicateSession = (session) => {
    const copy = {
      ...JSON.parse(JSON.stringify(session)),
      id: uid(), name: (session.name || session.title || 'Session') + ' (Copy)',
      official: false, createdAt: Date.now(),
      blocks: (session.blocks || []).map(b => ({ ...b, id: uid() })),
    };
    setSavedSessions(prev => [copy, ...prev]);
  };

  const handleBuildTap = () => {
    if (tab === 'build') return;
    if (!editSession) startEdit(null);
    else setTab('build');
  };

  return (
    <div style={{
      maxWidth: 540, margin: '0 auto', minHeight: '100vh', background: T.bg,
      fontFamily: "'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      WebkitFontSmoothing: 'antialiased', position: 'relative',
    }}>
      <style>{`
        * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
        body { margin: 0; background: #F5F5F7; }
        button:active { transform: scale(.97) !important; }
        input:focus, textarea:focus, select:focus { border-color: ${AC} !important; box-shadow: 0 0 0 3px ${AC}18; }
        ::-webkit-scrollbar { display: none; }
        @keyframes slideUp { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
        .anim { animation: slideUp .2s ease; }
      `}</style>

      <div style={{ paddingBottom: 80 }}>
        {viewSession
          ? <SessionDetailView
              session={viewSession}
              onClose={() => setViewSession(null)}
              onUse={(s) => { duplicateSession(s); setViewSession(null); setTab('saved'); }}
            />
          : <>
              {tab === 'home' && <HomeView sessions={savedSessions} setTab={setTab} startEdit={startEdit} onShowPlayers={() => setModal('players')} onShowNotes={() => setModal('notes')} />}
              {tab === 'official' && <OfficialView setViewSession={setViewSession} />}
              {tab === 'build' && <BuildView editSession={editSession} setEditSession={setEditSession} onSave={saveSession} onCancel={() => { setEditSession(null); setTab(savedSessions.length > 0 ? 'saved' : 'home'); }} startNew={() => startEdit(null)} />}
              {tab === 'saved' && <SavedView sessions={savedSessions} onView={setViewSession} onEdit={startEdit} onDuplicate={duplicateSession} onDelete={(id) => setSavedSessions(prev => prev.filter(s => s.id !== id))} startEdit={() => startEdit(null)} />}
              {tab === 'drills' && <DrillsView />}
            </>
        }
      </div>

      {!viewSession && <BottomNav tab={tab} setTab={(t) => { if (t === 'build') { handleBuildTap(); } else { setTab(t); } }} />}

      {modal === 'players' && <PlayersModal players={players} setPlayers={setPlayers} onClose={() => setModal(null)} />}
      {modal === 'notes' && <NotesModal notes={notes} setNotes={setNotes} onClose={() => setModal(null)} />}
    </div>
  );
}
