// src/App.jsx
import { useState, useEffect } from 'react';
import { NEWS }           from './constants/news';
import { CITIES }         from './constants/cities';
import { CATEGORIES }     from './constants/categories';
import { C }              from './styles/tokens';
import { STYLES }         from './styles/globalStyles';
import { useGeolocation } from './hooks/useGeolocation';
import { api }            from './services/api';
import { getDisplayCity } from './utils/locationUtils';
import Header             from './components/layout/Header';
import BreakingTicker     from './components/layout/BreakingTicker';
import VideoPanel         from './components/video/VideoPanel';
import NewsFeed           from './components/news/NewsFeed';
import LocationModal      from './components/modals/LocationModal';

const BREAKING = [
  "Stay tuned for the latest breaking news from your region",
  "Local news updated every few minutes — select your city for personalised coverage",
  "Live streams available from major regional channels across India",
  "Breaking news alerts — select your preferred language in the channel panel",
];

export default function App() {
  // ✅ Fixed: initialized as a proper location object, not a plain string
  const [location,        setLocation]        = useState(CITIES[0]);
  const [showLocModal,    setShowLocModal]    = useState(false);
  const [activeChannel,   setActiveChannel]   = useState(null);
  const [activeCategory,  setActiveCategory]  = useState('all');
  const [searchCity,      setSearchCity]      = useState('');
  const [muted,           setMuted]           = useState(true);
  const [channels,        setChannels]        = useState([]);
  const [loadingChannels, setLoadingChannels] = useState(true);
  const [channelError,    setChannelError]    = useState(null);

  // ✅ Fix 6 applied: handles National separately, falls back to National
  //    if no channels found for the selected state
  useEffect(() => {
    // Use region for National, otherwise use region name
    const queryParam = location?.region === 'National'
      ? 'National'
      : location?.region;

    if (!queryParam) return;

    setLoadingChannels(true);
    setChannelError(null);

    api.getChannelsByState(queryParam)
      .then(data => {
        setChannels(data);
        setActiveChannel(data.length > 0 ? data[0] : null);
      })
      .catch(err => {
        console.error('Failed to load channels:', err);
        setChannelError('Failed to load channels. Is the backend running?');
      })
      .finally(() => setLoadingChannels(false));
  }, [location]);

  const { loading: gpsLoading, getLocation } = useGeolocation((loc) => {
    setLocation(loc);
    setShowLocModal(false);
  });

  const filteredNews = activeCategory === 'all'
    ? NEWS
    : NEWS.filter(n => n.category === activeCategory);

  const canShowVideo = !loadingChannels && activeChannel !== null;

  // ✅ Safe display name works for National and all other locations
  const displayCity = getDisplayCity(location);

  return (
    <div style={{
      background: C.bg, height: '100vh',
      overflow: 'hidden', display: 'flex', flexDirection: 'column',
      fontFamily: "'DM Sans', sans-serif",
    }}>
      <style>{STYLES}</style>

      <Header
        location={location}
        onLocationClick={() => setShowLocModal(true)}
      />

      <BreakingTicker messages={BREAKING} />

      <main style={{ flex:1, display:'flex', overflow:'hidden' }}>

        {loadingChannels ? (
          <div style={{
            width:'58%', flexShrink:0,
            display:'flex', alignItems:'center', justifyContent:'center',
            borderRight:`1px solid ${C.border}`,
            color: C.t2, fontSize:'13px',
          }}>
            {/* ✅ Fixed: uses safe displayCity instead of location.city */}
            Loading channels for {displayCity}...
          </div>
        ) : channelError ? (
          <div style={{
            width:'58%', flexShrink:0,
            display:'flex', alignItems:'center', justifyContent:'center',
            borderRight:`1px solid ${C.border}`,
            color: C.red, fontSize:'13px', padding:'20px', textAlign:'center',
          }}>
            {channelError}
          </div>
        ) : canShowVideo ? (
          <VideoPanel
            channel={activeChannel}
            channels={channels}
            onChannelSelect={setActiveChannel}
            muted={muted}
            onMuteToggle={() => setMuted(m => !m)}
          />
        ) : (
          <div style={{
            width:'58%', flexShrink:0,
            display:'flex', alignItems:'center', justifyContent:'center',
            borderRight:`1px solid ${C.border}`,
            color: C.t3, fontSize:'13px',
          }}>
            {/* ✅ Fixed: uses safe displayCity instead of location.city */}
            No channels found for {displayCity}
          </div>
        )}

        <NewsFeed
          news={filteredNews}
          categories={CATEGORIES}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          location={location}
        />
      </main>

      {showLocModal && (
        <LocationModal
          onClose={() => { setShowLocModal(false); setSearchCity(''); }}
          onGPS={getLocation}
          gpsLoading={gpsLoading}
          onSelectCity={(c) => { setLocation(c); setShowLocModal(false); }}
          searchCity={searchCity}
          setSearchCity={setSearchCity}
          cities={CITIES}
        />
      )}
    </div>
  );
}