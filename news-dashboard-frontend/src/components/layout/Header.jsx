import { useState, useEffect } from 'react';
import { C } from '../../styles/tokens';
import { MapPin, ChevronRight, Bell, Radio } from 'lucide-react';
import { getDisplayCity } from '../../utils/locationUtils';

export default function Header({ location, onLocationClick }) {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const timeStr = time.toLocaleTimeString('en-IN', { hour:'2-digit', minute:'2-digit', second:'2-digit', hour12:true });
  const dateStr = time.toLocaleDateString('en-IN', { weekday:'short', day:'numeric', month:'short', year:'numeric' });

  return (
    <header className="header-blur" style={{
      background: 'rgba(12,12,28,0.92)',
      borderBottom: `1px solid ${C.border}`,
      display:'flex', alignItems:'center',
      padding:'0 20px', height:'58px', gap:'14px',
      position:'sticky', top:0, zIndex:50, flexShrink:0,
    }}>
      {/* Logo */}
      <div style={{ display:'flex', alignItems:'center', gap:'10px', flexShrink:0 }}>
        <div style={{
          width:34, height:34, borderRadius:'9px',
          background:`linear-gradient(135deg, ${C.red}, #aa0020)`,
          display:'flex', alignItems:'center', justifyContent:'center',
          boxShadow:`0 0 16px ${C.redDim}`,
        }}>
          <Radio size={16} color="white" />
        </div>
        <span style={{
          fontFamily:"'Bebas Neue', sans-serif",
          fontSize:'22px', letterSpacing:'0.08em', color:C.t1,
          lineHeight:1,
        }}>
          NEWS<span style={{ color:C.red }}>LOCAL</span>
        </span>
      </div>

      {/* Location pill */}
      <button onClick={onLocationClick} style={{
        display:'flex', alignItems:'center', gap:'7px',
        background:C.s3, border:`1px solid ${C.border}`,
        borderRadius:'9px', padding:'6px 13px', cursor:'pointer',
        flexShrink:0, transition:'border-color 0.2s',
      }}
        onMouseEnter={e => e.currentTarget.style.borderColor = C.borderHi}
        onMouseLeave={e => e.currentTarget.style.borderColor = C.border}
      >
        <MapPin size={13} color={C.red} />
        <span style={{ fontSize:'13px', fontWeight:700, color:C.t1, fontFamily:"'DM Sans', sans-serif" }}>
          {getDisplayCity(location)}
        </span>
        <span style={{ fontSize:'11px', color:C.t2 }}>{location.region}</span>
        <ChevronRight size={12} color={C.t3} />
      </button>

      <div style={{ flex:1 }} />

      {/* Live signal badge */}
      <div style={{
        display:'flex', alignItems:'center', gap:'7px',
        padding:'5px 12px', borderRadius:'7px',
        background:C.redDim, border:`1px solid rgba(232,0,45,0.2)`,
      }}>
        <div className="live-dot" />
        <span style={{
          fontFamily:"'Bebas Neue', sans-serif",
          fontSize:'13px', letterSpacing:'0.12em', color:C.red,
        }}>LIVE BROADCAST</span>
      </div>

      {/* Clock */}
      <div style={{
        textAlign:'right', lineHeight:1.3,
        padding:'0 4px', borderLeft:`1px solid ${C.border}`,
        paddingLeft:'14px',
      }}>
        <div style={{
          fontFamily:"'Bebas Neue', sans-serif",
          fontSize:'17px', letterSpacing:'0.05em', color:C.t1,
        }}>{timeStr}</div>
        <div style={{ fontSize:'9px', color:C.t3, letterSpacing:'0.05em' }}>{dateStr}</div>
      </div>

      {/* Bell */}
      <button style={{
        width:34, height:34, borderRadius:'8px',
        background:C.s3, border:`1px solid ${C.border}`,
        display:'flex', alignItems:'center', justifyContent:'center',
        cursor:'pointer', flexShrink:0,
      }}>
        <Bell size={14} color={C.t2} />
      </button>
    </header>
  );
}
