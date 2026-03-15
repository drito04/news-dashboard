import { C } from '../../styles/tokens';

export default function ChannelBtn({ channel, active, onClick }) {
  return (
    <button className="channel-btn" onClick={onClick} style={{
      flexShrink:0,
      display:'flex', flexDirection:'column', alignItems:'center', gap:'5px',
      padding:'10px 12px', borderRadius:'12px', cursor:'pointer',
      background: active ? `${channel.color}18` : C.s3,
      border:`1px solid ${active ? channel.color + '55' : C.border}`,
      minWidth:'76px',
    }}>
      {/* Logo */}
      <div style={{
        width:38, height:38, borderRadius:'50%',
        background:`linear-gradient(135deg, ${channel.color}, ${channel.color}bb)`,
        display:'flex', alignItems:'center', justifyContent:'center',
        fontFamily:"'Bebas Neue', sans-serif", fontSize:'12px',
        fontWeight:400, color:'white', letterSpacing:'0.04em',
        position:'relative', flexShrink:0,
        boxShadow: active ? `0 0 14px ${channel.color}55` : 'none',
      }}>
        {channel.abbr}
        {channel.live && (
          <div style={{
            position:'absolute', bottom:-2, right:-2,
            width:11, height:11, borderRadius:'50%',
            background:C.red, border:`2px solid ${C.s1}`,
          }} />
        )}
      </div>
      <span style={{
        fontSize:'9px', fontWeight:600,
        color: active ? channel.color : C.t2,
        textAlign:'center', lineHeight:1.3,
        maxWidth:'70px', wordBreak:'break-word',
        fontFamily:"'DM Sans', sans-serif",
      }}>
        {channel.channelName.length > 12 ? channel.channelName.substring(0,12) + '…' : channel.channelName}
      </span>
      <span style={{ fontSize:'8px', color:C.t3, fontFamily:"'DM Sans', sans-serif" }}>
        {channel.language}
      </span>
    </button>
  );
}