import { useState, useEffect } from 'react';
import { Tv, Radio, ExternalLink } from 'lucide-react';
import { C } from '../../styles/tokens';
import { api } from '../../services/api';
import ChannelBtn from './ChannelBtn';
import VideoPlayer from './VideoPlayer';

// Same helpers as VideoPlayer — derive abbr and color from channel name
const getAbbr = (name) => {
  if (!name) return '??';
  const words = name.trim().split(' ');
  if (words.length === 1) return words[0].substring(0, 3).toUpperCase();
  return words.slice(0, 3).map(w => w[0]).join('').toUpperCase();
};

const getColor = (name) => {
  const colors = [
    '#e8002d', '#0055cc', '#cc1a1a', '#d40000',
    '#e84000', '#1a5ae8', '#7c3aed', '#dc2626',
  ];
  if (!name) return colors[0];
  return colors[name.charCodeAt(0) % colors.length];
};

export default function VideoPanel({ channel, channels, onChannelSelect, muted, onMuteToggle }) {
  const [streamData, setStreamData] = useState(null);
  const [streamLoading, setStreamLoading] = useState(false);

  // Fetch live stream data whenever the selected channel changes
  useEffect(() => {
    if (!channel?.youtubeChannelId) return;
    setStreamData(null);
    setStreamLoading(true);
    api.getStream(channel.youtubeChannelId)
      .then(data => setStreamData(data))
      .catch(err => console.error('Stream fetch error:', err))
      .finally(() => setStreamLoading(false));
  }, [channel?.youtubeChannelId]);

  const isLive   = streamData?.status === 'live';
  const abbr     = getAbbr(channel?.channelName);
  const color    = getColor(channel?.channelName);
  const watchUrl = streamData?.watchUrl
                    ?? `https://www.youtube.com/channel/${channel?.youtubeChannelId}`;

  // Count live channels based on streamData (backend-driven)
  // Since we don't have live status for all channels at once,
  // show total channel count instead
  const totalCount = channels.length;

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
            {totalCount} CHANNELS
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
              active={channel?.id === ch.id}
              onClick={() => onChannelSelect(ch)}
            />
          ))}
        </div>
      </div>

      {/* Video + info */}
      <div style={{
        flex:1, overflowY:'auto', padding:'16px',
        display:'flex', flexDirection:'column', gap:'14px',
      }}>

        {/* Pass streamData to VideoPlayer */}
        <VideoPlayer
          channel={channel}
          streamData={streamData}
          muted={muted}
          onMuteToggle={onMuteToggle}
        />

        {/* Channel info card */}
        <div style={{
          background:C.s2, borderRadius:'12px',
          border:`1px solid ${C.border}`, padding:'14px',
          display:'flex', alignItems:'flex-start', gap:'12px',
        }}>
          <div style={{
            width:46, height:46, borderRadius:'11px', flexShrink:0,
            background:`linear-gradient(135deg, ${color}, ${color}bb)`,
            display:'flex', alignItems:'center', justifyContent:'center',
            fontFamily:"'Bebas Neue', sans-serif", fontSize:'14px',
            color:'white', letterSpacing:'0.06em',
          }}>
            {abbr}
          </div>

          <div style={{ flex:1, minWidth:0 }}>
            <div style={{
              display:'flex', alignItems:'center',
              flexWrap:'wrap', gap:'8px', marginBottom:'3px',
            }}>
              <span style={{
                fontFamily:"'Bebas Neue', sans-serif",
                fontSize:'17px', letterSpacing:'0.05em', color:C.t1,
              }}>
                {channel?.channelName}
              </span>

              {/* Live badge — driven by real stream status */}
              {streamLoading ? (
                <span style={{
                  fontSize:'9px', fontWeight:700, color:C.t3,
                  background:C.s4, padding:'2px 8px',
                  borderRadius:'4px', letterSpacing:'0.08em',
                  fontFamily:"'DM Sans', sans-serif",
                }}>CHECKING...</span>
              ) : isLive ? (
                <span style={{
                  fontSize:'9px', fontWeight:800, color:C.red,
                  background:C.redDim, padding:'2px 8px',
                  borderRadius:'4px', letterSpacing:'0.1em',
                  fontFamily:"'DM Sans', sans-serif",
                }}>ON AIR</span>
              ) : (
                <span style={{
                  fontSize:'9px', fontWeight:700, color:C.t3,
                  background:C.s4, padding:'2px 8px',
                  borderRadius:'4px', letterSpacing:'0.08em',
                  fontFamily:"'DM Sans', sans-serif",
                }}>OFF AIR</span>
              )}
            </div>

            <div style={{
              fontSize:'12px', color:C.t2,
              marginBottom:'4px', fontFamily:"'DM Sans', sans-serif",
            }}>
              {channel?.language} · 24/7 Broadcast
            </div>

            <div style={{
              fontSize:'11px', color:C.t3,
              fontFamily:"'DM Sans', sans-serif",
            }}>
              {channel?.stateProvince} · {channel?.country}
            </div>
          </div>

          
          <a
            href={watchUrl} target="_blank" rel="noreferrer"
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
            {channels.filter(c => c.id !== channel?.id).slice(0, 4).map(c => {
              const cAbbr  = getAbbr(c.channelName);
              const cColor = getColor(c.channelName);
              return (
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
                    background:`${cColor}22`, border:`1px solid ${cColor}44`,
                    display:'flex', alignItems:'center', justifyContent:'center',
                    fontFamily:"'Bebas Neue', sans-serif", fontSize:'10px',
                    color:cColor, letterSpacing:'0.05em',
                  }}>
                    {cAbbr}
                  </div>
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{
                      fontSize:'12px', fontWeight:600,
                      color:C.t1, fontFamily:"'DM Sans', sans-serif",
                    }}>
                      {c.channelName}
                    </div>
                    <div style={{
                      fontSize:'10px', color:C.t3,
                      fontFamily:"'DM Sans', sans-serif",
                    }}>
                      {c.language}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}