import { Play, Volume2, VolumeX, Maximize2, ExternalLink, Tv } from 'lucide-react'
import { useState, useEffect } from 'react';
import { C } from '../../styles/tokens';

// Derives a 2-3 letter abbreviation from the channel name
// e.g. "ABP Ananda" → "ABP", "DD News" → "DD"
const getAbbr = (name) => {
  if (!name) return '??';
  const words = name.trim().split(' ');
  if (words.length === 1) return words[0].substring(0, 3).toUpperCase();
  return words.slice(0, 3).map(w => w[0]).join('').toUpperCase();
};

// Generates a consistent color from the channel name
// Same channel always gets the same color
const getColor = (name) => {
  const colors = [
    '#e8002d', '#0055cc', '#cc1a1a', '#d40000',
    '#e84000', '#1a5ae8', '#7c3aed', '#dc2626',
  ];
  if (!name) return colors[0];
  const index = name.charCodeAt(0) % colors.length;
  return colors[index];
};

export default function VideoPlayer({ channel, streamData, muted, onMuteToggle }) {
  const [elapsed, setElapsed] = useState(0);

  // Derive display values from real backend data
  const isLive   = streamData?.status === 'live';
  const abbr     = getAbbr(channel?.channelName);
  const color    = getColor(channel?.channelName);
  const watchUrl = streamData?.watchUrl
                    ?? `https://www.youtube.com/channel/${channel?.youtubeChannelId}`;

  // Reset timer when channel changes
  useEffect(() => {
    setElapsed(0);
    if (!isLive) return;
    const t = setInterval(() => setElapsed(e => e + 1), 1000);
    return () => clearInterval(t);
  }, [channel?.id, isLive]);

  const fmt = s => {
    const h   = Math.floor(s / 3600);
    const m   = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    return h > 0
      ? `${h}:${String(m).padStart(2,'0')}:${String(sec).padStart(2,'0')}`
      : `${String(m).padStart(2,'0')}:${String(sec).padStart(2,'0')}`;
  };

  return (
    <div style={{
      position:'relative', width:'100%',
      aspectRatio:'16/9', borderRadius:'14px',
      overflow:'hidden', background:'#000',
      boxShadow:`0 8px 40px rgba(0,0,0,0.7), 0 0 0 1px ${C.border}`,
    }}>
      {/* Animated background */}
      <div className="video-canvas" style={{ position:'absolute', inset:0 }} />

      {/* Noise / grain overlay */}
      <div style={{
        position:'absolute', inset:0, opacity:0.35,
        backgroundImage:`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n' x='0' y='0'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.05'/%3E%3C/svg%3E")`,
      }} />

      {/* Scan line */}
      <div className="scan-line" />

      {/* Radial vignette */}
      <div style={{
        position:'absolute', inset:0,
        background:'radial-gradient(ellipse at 50% 50%, transparent 35%, rgba(0,0,0,0.65) 100%)',
      }} />

      {/* Horizontal scanline grid */}
      <div style={{
        position:'absolute', inset:0, opacity:0.04,
        backgroundImage:'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(255,255,255,0.3) 3px, rgba(255,255,255,0.3) 4px)',
      }} />

      {/* Center content */}
<div style={{
  position:'absolute', inset:0,
  display:'flex', flexDirection:'column',
  alignItems:'center', justifyContent:'center', gap:'14px',
}}>
  {isLive ? (
    streamData?.embedUrl ? (
      // ✅ This is the missing piece — actually render the iframe
      <iframe
        key={channel?.youtubeChannelId}
        src={streamData.embedUrl}
        style={{
          position:'absolute',
          inset:0,
          width:'100%',
          height:'100%',
          border:'none',
          zIndex:10,
        }}
        allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
        allowFullScreen
        title={channel?.channelName}
      />
    ) : (
      // embedUrl not yet loaded — show channel logo while waiting
      <div style={{ textAlign:'center', display:'flex', flexDirection:'column', alignItems:'center', gap:'14px' }}>
        <div style={{
          width:68, height:68, borderRadius:'50%',
          background:`linear-gradient(135deg, ${color}, ${color}99)`,
          display:'flex', alignItems:'center', justifyContent:'center',
          fontFamily:"'Bebas Neue', sans-serif", fontSize:'20px',
          color:'white', letterSpacing:'0.06em',
          boxShadow:`0 0 50px ${color}55, 0 0 100px ${color}22`,
        }}>
          {abbr}
        </div>
        <div style={{ fontSize:'11px', color:'rgba(255,255,255,0.45)', fontFamily:"'DM Sans', sans-serif" }}>
          Connecting to live stream...
        </div>
      </div>
    )
  ) : (
    // Offline state — unchanged
    <div style={{ textAlign:'center', display:'flex', flexDirection:'column', alignItems:'center', gap:'10px' }}>
      <div style={{
        width:58, height:58, borderRadius:'50%',
        background:C.s4, border:`1px solid ${C.border}`,
        display:'flex', alignItems:'center', justifyContent:'center',
      }}>
        <Tv size={22} color={C.t3} />
      </div>
      <div>
        <div style={{ fontSize:'14px', fontWeight:600, color:C.t2, fontFamily:"'DM Sans', sans-serif" }}>
          Not Currently Live
        </div>
        <div style={{ fontSize:'11px', color:C.t3, marginTop:'4px', fontFamily:"'DM Sans', sans-serif" }}>
          {channel?.channelName} broadcast is offline
        </div>
      </div>
      <a href={watchUrl} target="_blank" rel="noreferrer" style={{
        fontSize:'11px', color:C.t2, textDecoration:'none',
        display:'flex', alignItems:'center', gap:'5px',
        fontFamily:"'DM Sans', sans-serif",
      }}>
        <ExternalLink size={11} />
        Visit YouTube channel
      </a>
    </div>
  )}
</div>

      {/* Top-left: Channel branding */}
      <div style={{
        position:'absolute', top:12, left:12,
        display:'flex', alignItems:'center', gap:'8px',
      }}>
        <div style={{
          padding:'4px 11px', borderRadius:'6px',
          background: color,
          fontFamily:"'Bebas Neue', sans-serif",
          fontSize:'15px', letterSpacing:'0.1em', color:'white',
          boxShadow:`0 2px 10px ${color}66`,
        }}>
          {abbr}
        </div>
        <span style={{
          fontSize:'11px', fontWeight:600, color:'rgba(255,255,255,0.6)',
          fontFamily:"'DM Sans', sans-serif",
          background:'rgba(0,0,0,0.4)', padding:'3px 8px', borderRadius:'5px',
          backdropFilter:'blur(4px)',
        }}>
          {channel?.language}
        </span>
      </div>

      {/* Top-right: Live / Offline badge */}
      <div style={{ position:'absolute', top:12, right:12 }}>
        {isLive ? (
          <div style={{
            display:'flex', alignItems:'center', gap:'6px',
            padding:'5px 11px', borderRadius:'7px',
            background:'rgba(0,0,0,0.55)', backdropFilter:'blur(6px)',
            border:`1px solid rgba(232,0,45,0.35)`,
          }}>
            <div className="live-dot" />
            <span style={{
              fontFamily:"'Bebas Neue', sans-serif",
              fontSize:'12px', letterSpacing:'0.12em', color:C.red,
            }}>LIVE</span>
            <span style={{
              fontSize:'10px', color:'rgba(255,255,255,0.35)',
              fontFamily:"'DM Sans', sans-serif", marginLeft:'3px',
            }}>
              {fmt(elapsed)}
            </span>
          </div>
        ) : (
          <div style={{
            padding:'4px 10px', borderRadius:'6px',
            background:'rgba(0,0,0,0.5)',
            fontSize:'10px', fontWeight:700, color:C.t3,
            fontFamily:"'Bebas Neue', sans-serif", letterSpacing:'0.1em',
          }}>
            OFF AIR
          </div>
        )}
      </div>

      {/* Bottom control bar */}
      <div className="overlay-gradient" style={{
        position:'absolute', bottom:0, left:0, right:0,
        padding:'28px 14px 12px',
        display:'flex', alignItems:'center', gap:'8px',
      }}>
        <div style={{
          flex:1, height:3, borderRadius:2,
          background:'rgba(255,255,255,0.12)',
          overflow:'hidden',
        }}>
          {isLive && (
            <div style={{
              height:'100%', width:'100%', borderRadius:2,
              background:`linear-gradient(90deg, ${color}, ${color}aa)`,
            }} />
          )}
        </div>
        <button onClick={onMuteToggle} style={{
          width:28, height:28, borderRadius:'6px',
          background:'rgba(255,255,255,0.12)', border:'none',
          display:'flex', alignItems:'center', justifyContent:'center',
          cursor:'pointer', flexShrink:0,
        }}>
          {muted
            ? <VolumeX size={13} color="white" />
            : <Volume2 size={13} color="white" />
          }
        </button>
        <button style={{
          width:28, height:28, borderRadius:'6px',
          background:'rgba(255,255,255,0.12)', border:'none',
          display:'flex', alignItems:'center', justifyContent:'center',
          cursor:'pointer', flexShrink:0,
        }}>
          <Maximize2 size={13} color="white" />
        </button>
      </div>
    </div>
  );
}