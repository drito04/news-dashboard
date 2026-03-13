import { C, TAG_COLORS } from '../../styles/tokens';
export default function NewsCard({ article }) {
  const tc = TAG_COLORS[article.tag] || C.t2;
  return (
    <div className="news-card">
      <div className="news-card-inner" style={{
        display:'flex', borderRadius:'11px', overflow:'hidden',
        background:C.s2, border:`1px solid ${C.border}`,
      }}>
        {/* Thumbnail */}
        <div style={{ width:105, flexShrink:0, position:'relative', overflow:'hidden', background:C.s3 }}>
          <img
            src={article.img} alt=""
            style={{ width:'100%', height:'100%', objectFit:'cover', display:'block' }}
            onError={e => { e.target.style.display='none'; }}
          />
          {article.hot && (
            <div className="tag-glow" style={{
              position:'absolute', top:6, left:0,
              padding:'2px 7px 2px 6px',
              background:C.red,
              borderRadius:'0 4px 4px 0',
              fontSize:'8px', fontWeight:800, color:'white',
              letterSpacing:'0.1em', fontFamily:"'DM Sans', sans-serif",
            }}>TRENDING</div>
          )}
        </div>
        {/* Content */}
        <div style={{ flex:1, padding:'11px 13px', minWidth:0, display:'flex', flexDirection:'column', justifyContent:'space-between' }}>
          <div>
            <div style={{ marginBottom:'6px' }}>
              <span style={{
                fontSize:'8px', fontWeight:800, letterSpacing:'0.12em',
                color:tc, padding:'2px 7px', borderRadius:'3px',
                background:tc + '18', fontFamily:"'DM Sans', sans-serif",
              }}>{article.tag}</span>
            </div>
            <p style={{
              fontSize:'12.5px', fontWeight:600, lineHeight:1.45,
              color:C.t1, margin:0,
              display:'-webkit-box', WebkitLineClamp:2,
              WebkitBoxOrient:'vertical', overflow:'hidden',
              fontFamily:"'DM Sans', sans-serif",
            }}>
              {article.title}
            </p>
          </div>
          <div style={{
            display:'flex', alignItems:'center', gap:'8px', marginTop:'8px',
          }}>
            <span style={{ fontSize:'10.5px', color:C.t2, fontWeight:600, fontFamily:"'DM Sans', sans-serif" }}>
              {article.source}
            </span>
            <span style={{ fontSize:'9px', color:C.t3 }}>◆</span>
            <span style={{ fontSize:'10px', color:C.t3, fontFamily:"'DM Sans', sans-serif" }}>
              {article.time}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}