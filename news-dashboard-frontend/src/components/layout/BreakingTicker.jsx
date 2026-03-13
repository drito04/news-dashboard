import { C } from '../../styles/tokens';
import { Zap } from 'lucide-react'

export default function BreakingTicker({ messages }) {
  const text = messages.join('  ◆  ');
  const doubled = text + '    ' + text;
  return (
    <div style={{
      height:'34px', display:'flex', alignItems:'center',
      background:`linear-gradient(90deg, #9a0020, ${C.red})`,
      overflow:'hidden', flexShrink:0,
    }}>
      {/* Label */}
      <div style={{
        flexShrink:0, height:'100%',
        display:'flex', alignItems:'center',
        padding:'0 16px', gap:'7px',
        background:'rgba(0,0,0,0.35)',
        borderRight:'1px solid rgba(255,255,255,0.18)',
      }}>
        <Zap size={11} color="white" fill="white" />
        <span style={{
          fontFamily:"'Bebas Neue', sans-serif",
          fontSize:'13px', letterSpacing:'0.15em', color:'white',
        }}>BREAKING</span>
      </div>
      {/* Scrolling text */}
      <div style={{ flex:1, overflow:'hidden' }}>
        <div className="ticker-inner">
          <span style={{
            fontSize:'12px', fontWeight:600, color:'white',
            letterSpacing:'0.025em', fontFamily:"'DM Sans', sans-serif",
          }}>
            &nbsp;&nbsp;&nbsp;{doubled}&nbsp;&nbsp;&nbsp;
          </span>
        </div>
      </div>
    </div>
  );
}
