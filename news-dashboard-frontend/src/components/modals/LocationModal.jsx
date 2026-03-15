import { X, Navigation, Search, MapPin, Loader } from 'lucide-react'
import { getDisplayCity } from '../../utils/locationUtils';

export default function LocationModal({ onClose, onGPS, gpsLoading, onSelectCity, searchCity, setSearchCity, cities }) {
  const filtered = cities.filter(c =>
    c.city.toLowerCase().includes(searchCity.toLowerCase()) ||
    c.region.toLowerCase().includes(searchCity.toLowerCase())
  );

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-box"
        onClick={e => e.stopPropagation()}
        style={{
          width:410, background:C.s1,
          borderRadius:'18px', border:`1px solid ${C.borderHi}`,
          padding:'24px', boxShadow:'0 32px 80px rgba(0,0,0,0.85)',
          maxHeight:'90vh', display:'flex', flexDirection:'column',
        }}
      >
        {/* Modal header */}
        <div style={{
          display:'flex', alignItems:'flex-start',
          justifyContent:'space-between', marginBottom:'20px',
        }}>
          <div>
            <h2 style={{
              fontFamily:"'Bebas Neue', sans-serif",
              fontSize:'22px', letterSpacing:'0.08em', color:C.t1, marginBottom:'4px',
            }}>SELECT LOCATION</h2>
            <p style={{ fontSize:'12px', color:C.t2, fontFamily:"'DM Sans', sans-serif" }}>
              Choose a city to load your local news feed
            </p>
          </div>
          <button onClick={onClose} style={{
            width:32, height:32, borderRadius:'8px',
            background:C.s3, border:`1px solid ${C.border}`,
            cursor:'pointer', display:'flex',
            alignItems:'center', justifyContent:'center', flexShrink:0,
          }}>
            <X size={14} color={C.t2} />
          </button>
        </div>

        {/* GPS button */}
        <button onClick={onGPS} disabled={gpsLoading} style={{
          width:'100%', padding:'13px 16px', borderRadius:'11px',
          cursor: gpsLoading ? 'default' : 'pointer',
          background: gpsLoading ? C.s3 : C.redDim,
          border:`1px solid ${gpsLoading ? C.border : 'rgba(232,0,45,0.3)'}`,
          display:'flex', alignItems:'center', gap:'12px',
          marginBottom:'18px', transition:'all 0.2s',
        }}>
          {gpsLoading
            ? <Loader size={16} color={C.t2} style={{ animation:'spin 1s linear infinite' }} />
            : <Navigation size={16} color={C.red} />
          }
          <div style={{ textAlign:'left' }}>
            <div style={{
              fontSize:'13px', fontWeight:700,
              color: gpsLoading ? C.t2 : C.t1,
              fontFamily:"'DM Sans', sans-serif",
            }}>
              {gpsLoading ? 'Detecting your location…' : 'Use Current Location'}
            </div>
            <div style={{ fontSize:'11px', color:C.t3, fontFamily:"'DM Sans', sans-serif" }}>
              GPS-based automatic detection
            </div>
          </div>
        </button>

        {/* Divider */}
        <div style={{
          display:'flex', alignItems:'center',
          gap:'12px', marginBottom:'16px',
        }}>
          <div style={{ flex:1, height:1, background:C.border }} />
          <span style={{
            fontSize:'10px', color:C.t3, letterSpacing:'0.1em',
            fontFamily:"'DM Sans', sans-serif",
          }}>OR SEARCH MANUALLY</span>
          <div style={{ flex:1, height:1, background:C.border }} />
        </div>

        {/* Search input */}
        <div style={{ position:'relative', marginBottom:'12px' }}>
          <Search size={13} color={C.t3} style={{
            position:'absolute', left:12, top:'50%',
            transform:'translateY(-50%)', pointerEvents:'none',
          }} />
          <input
            autoFocus
            type="text"
            placeholder="Search city or region…"
            value={searchCity}
            onChange={e => setSearchCity(e.target.value)}
            style={{
              width:'100%', padding:'10px 12px 10px 34px',
              background:C.s3, border:`1px solid ${C.border}`,
              borderRadius:'9px', color:C.t1, fontSize:'13px',
              outline:'none', fontFamily:"'DM Sans', sans-serif",
              transition:'border-color 0.2s',
            }}
            onFocus={e => e.target.style.borderColor = C.borderHi}
            onBlur={e => e.target.style.borderColor = C.border}
          />
        </div>

        {/* City list */}
        <div style={{
          overflowY:'auto', display:'flex',
          flexDirection:'column', gap:'5px', flex:1,
        }}>
          {filtered.map(c => (
            <button key={getDisplayCity(c)} onClick={() => onSelectCity(c)} style={{
              width:'100%', padding:'10px 13px', borderRadius:'9px',
              cursor:'pointer', background:C.s2,
              border:`1px solid ${C.border}`,
              display:'flex', alignItems:'center', gap:'11px',
              textAlign:'left', transition:'border-color 0.15s, background 0.15s',
            }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = C.borderHi;
                e.currentTarget.style.background = C.s3;
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = C.border;
                e.currentTarget.style.background = C.s2;
              }}
            >
              <div style={{
                width:32, height:32, borderRadius:'8px',
                background:C.s4, border:`1px solid ${C.border}`,
                display:'flex', alignItems:'center', justifyContent:'center',
                flexShrink:0,
              }}>
                <MapPin size={13} color={C.red} />
              </div>
              <div>
                <div style={{
                  fontSize:'13px', fontWeight:600, color:C.t1,
                  fontFamily:"'DM Sans', sans-serif",
                }}>{c.city}</div>
                <div style={{
                  fontSize:'11px', color:C.t2,
                  fontFamily:"'DM Sans', sans-serif",
                }}>{c.region !== c.city ? `${c.region}, ${c.country}` : c.country}</div>
              </div>
            </button>
          ))}
          {filtered.length === 0 && (
            <div style={{
              padding:'24px', textAlign:'center',
              fontSize:'12px', color:C.t3,
              fontFamily:"'DM Sans', sans-serif",
            }}>
              No cities found for "{searchCity}"
            </div>
          )}
        </div>
      </div>
    </div>
  );
}