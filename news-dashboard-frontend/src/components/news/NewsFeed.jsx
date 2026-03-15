import { Newspaper, RefreshCw, Wifi } from 'lucide-react'
import { C } from '../../styles/tokens';
import NewsCard from './NewsCard';
import { getDisplayCity } from '../../utils/locationUtils';

export default function NewsFeed({ news, categories, activeCategory, onCategoryChange, location }) {
  return (
    <div style={{ flex:1, display:'flex', flexDirection:'column', overflow:'hidden' }}>
      {/* Category filter */}
      <div style={{
        padding:'11px 14px 10px',
        borderBottom:`1px solid ${C.border}`,
        flexShrink:0,
      }}>
        <div style={{
          display:'flex', gap:'6px',
          overflowX:'auto', paddingBottom:'2px',
        }}>
          {categories.map(({ id, label, Icon }) => {
            const active = activeCategory === id;
            return (
              <button key={id} className="cat-pill" onClick={() => onCategoryChange(id)} style={{
                flexShrink:0,
                display:'flex', alignItems:'center', gap:'5px',
                padding:'6px 12px', borderRadius:'8px',
                background: active ? C.red : C.s3,
                border:`1px solid ${active ? C.red : C.border}`,
                color: active ? 'white' : C.t2,
                fontSize:'11.5px', fontWeight:600, cursor:'pointer',
                fontFamily:"'DM Sans', sans-serif",
              }}>
                <Icon size={11} />
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Header row */}
      <div style={{
        padding:'11px 14px 8px',
        display:'flex', alignItems:'center', gap:'8px', flexShrink:0,
      }}>
        <Newspaper size={12} color={C.t3} />
        <span style={{
          fontFamily:"'Bebas Neue', sans-serif",
          fontSize:'12px', letterSpacing:'0.12em', color:C.t3,
        }}>
          {getDisplayCity(location).toUpperCase()} NEWS · {news.length} STORIES
        </span>
        <div style={{ flex:1 }} />
        <button style={{
          display:'flex', alignItems:'center', gap:'4px',
          background:'none', border:'none', cursor:'pointer',
          color:C.t3, fontSize:'11px', fontFamily:"'DM Sans', sans-serif",
          padding:'4px 8px', borderRadius:'6px',
          transition:'color 0.15s',
        }}
          onMouseEnter={e => e.currentTarget.style.color = C.t2}
          onMouseLeave={e => e.currentTarget.style.color = C.t3}
        >
          <RefreshCw size={11} /> Refresh
        </button>
      </div>

      {/* News list */}
      <div style={{
        flex:1, overflowY:'auto',
        padding:'0 14px 16px',
        display:'flex', flexDirection:'column', gap:'7px',
      }}>
        {news.length === 0 ? (
          <div style={{
            display:'flex', flexDirection:'column',
            alignItems:'center', justifyContent:'center',
            padding:'48px 20px', gap:'12px',
          }}>
            <div style={{
              width:52, height:52, borderRadius:'14px',
              background:C.s3, display:'flex',
              alignItems:'center', justifyContent:'center',
            }}>
              <Wifi size={22} color={C.t3} />
            </div>
            <span style={{ fontSize:'13px', color:C.t3, fontFamily:"'DM Sans', sans-serif" }}>
              No stories in this category
            </span>
          </div>
        ) : (
          news.map(a => <NewsCard key={a.id} article={a} />)
        )}
      </div>
    </div>
  );
}