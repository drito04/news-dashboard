import { Tv, Radio, ExternalLink } from 'lucide-react'
import { C } from '../../styles/tokens';
import ChannelBtn from './ChannelBtn';
import VideoPlayer from './VideoPlayer';

export default function VideoPanel({ channel, channels, onChannelSelect, muted, onMuteToggle }) {
  const liveCount = channels.filter(c => c.live).length;

  return (
    <div style={{
      width:'58%', flexShrink:0,
      display:'flex', flexDirection:'column',
      borderRight:`1px solid ${C.border}`,
      overflow:'hidden',
    }}>
      {/* Channel selector header */}
      <div style={{
        padding:'13px 16px 10px',
        borderBottom:`1px solid ${C.border}`,
        flexShrink:0,
      }}>
        <div style={{
          display:'flex', alignItems:'center', gap:'8px', marginBottom:'11px',
        }}>
          <Tv size={12} color={C.t3} />
          <span style={{
            fontFamily:"'Bebas Neue', sans-serif",
            fontSize:'12px', letterSpacing:'0.14em', color:C.t2,
          }}>LIVE CHANNELS</span>
          <div style={{
            padding:'1px 8px', borderRadius:'4px',
            background:C.redDim, border:`1px solid rgba(232,0,45,0.2)`,
            fontSize:'9px', fontWeight:700, color:C.red,
            fontFamily:"'DM Sans', sans-serif", letterSpacing:'0.08em',
          }}>
            {liveCount} ON AIR
          </div>
        </div>
        {/* Horizontal channel scroll */}
        <div style={{
          display:'flex', gap:'7px',
          overflowX:'auto', paddingBottom:'6px',
        }}>
          {channels.map(ch => (
            <ChannelBtn
              key={ch.id}
              channel={ch}
              active={channel.id === ch.id}
              onClick={() => onChannelSelect(ch)}
            />
          ))}
        </div>
      </div>

      {/* Video + info */}
      <div style={{ flex:1, overflowY:'auto', padding:'16px', display:'flex', flexDirection:'column', gap:'14px' }}>
        <VideoPlayer channel={channel} muted={muted} onMuteToggle={onMuteToggle} />

        {/* Channel info card */}
        <div style={{
          background:C.s2, borderRadius:'12px',
          border:`1px solid ${C.border}`, padding:'14px',
          display:'flex', alignItems:'flex-start', gap:'12px',
        }}>
          <div style={{
            width:46, height:46, borderRadius:'11px', flexShrink:0,
            background:`linear-gradient(135deg, ${channel.color}, ${channel.color}bb)`,
            display:'flex', alignItems:'center', justifyContent:'center',
            fontFamily:"'Bebas Neue', sans-serif", fontSize:'14px',
            color:'white', letterSpacing:'0.06em',
          }}>
            {channel.abbr}
          </div>
          <div style={{ flex:1, minWidth:0 }}>
            <div style={{ display:'flex', alignItems:'center', flexWrap:'wrap', gap:'8px', marginBottom:'3px' }}>
              <span style={{
                fontFamily:"'Bebas Neue', sans-serif",
                fontSize:'17px', letterSpacing:'0.05em', color:C.t1,
              }}>{channel.name}</span>
              {channel.live
                ? <span style={{
                    fontSize:'9px', fontWeight:800, color:C.red,
                    background:C.redDim, padding:'2px 8px',
                    borderRadius:'4px', letterSpacing:'0.1em',
                    fontFamily:"'DM Sans', sans-serif",
                  }}>ON AIR</span>
                : <span style={{
                    fontSize:'9px', fontWeight:700, color:C.t3,
                    background:C.s4, padding:'2px 8px',
                    borderRadius:'4px', letterSpacing:'0.08em',
                    fontFamily:"'DM Sans', sans-serif",
                  }}>OFF AIR</span>
              }
            </div>
            <div style={{
              fontSize:'12px', color:C.t2, marginBottom:'4px',
              fontFamily:"'DM Sans', sans-serif",
            }}>
              {channel.lang} · 24/7 Broadcast
            </div>
            <div style={{
              fontSize:'11px', color:C.t3,
              fontFamily:"'DM Sans', sans-serif",
            }}>
              {channel.desc}
            </div>
          </div>
          <a
            href={channel.yt} target="_blank" rel="noreferrer"
            style={{
              flexShrink:0, display:'flex', alignItems:'center', gap:'5px',
              padding:'7px 12px', borderRadius:'8px',
              background:C.s4, border:`1px solid ${C.border}`,
              color:C.t2, fontSize:'11px', fontWeight:600,
              textDecoration:'none', fontFamily:"'DM Sans', sans-serif",
              transition:'border-color 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.borderColor = C.borderHi}
            onMouseLeave={e => e.currentTarget.style.borderColor = C.border}
          >
            <ExternalLink size={11} />
            YouTube
          </a>
        </div>

        {/* Other channels quick list */}
        <div>
          <div style={{
            display:'flex', alignItems:'center', gap:'7px', marginBottom:'10px',
          }}>
            <Radio size={11} color={C.t3} />
            <span style={{
              fontFamily:"'Bebas Neue', sans-serif",
              fontSize:'12px', letterSpacing:'0.12em', color:C.t3,
            }}>MORE CHANNELS</span>
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:'6px' }}>
            {channels.filter(c => c.id !== channel.id).slice(0,4).map(c => (
              <button key={c.id} onClick={() => onChannelSelect(c)} style={{
                display:'flex', alignItems:'center', gap:'10px',
                padding:'8px 11px', borderRadius:'9px',
                background:C.s2, border:`1px solid ${C.border}`,
                cursor:'pointer', transition:'border-color 0.2s',
                textAlign:'left',
              }}
                onMouseEnter={e => e.currentTarget.style.borderColor = C.borderHi}
                onMouseLeave={e => e.currentTarget.style.borderColor = C.border}
              >
                <div style={{
                  width:30, height:30, borderRadius:'8px', flexShrink:0,
                  background:`${c.color}22`, border:`1px solid ${c.color}44`,
                  display:'flex', alignItems:'center', justifyContent:'center',
                  fontFamily:"'Bebas Neue', sans-serif", fontSize:'10px',
                  color:c.color, letterSpacing:'0.05em',
                }}>{c.abbr}</div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontSize:'12px', fontWeight:600, color:C.t1, fontFamily:"'DM Sans', sans-serif" }}>
                    {c.name}
                  </div>
                  <div style={{ fontSize:'10px', color:C.t3, fontFamily:"'DM Sans', sans-serif" }}>
                    {c.lang}
                  </div>
                </div>
                {c.live && (
                  <div style={{ display:'flex', alignItems:'center', gap:'4px' }}>
                    <div style={{ width:5, height:5, borderRadius:'50%', background:C.red }} />
                    <span style={{ fontSize:'9px', color:C.red, fontFamily:"'DM Sans', sans-serif", fontWeight:700 }}>LIVE</span>
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}