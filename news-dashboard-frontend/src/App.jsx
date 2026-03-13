// src/App.jsx
import { useState, useCallback } from 'react';
import { CHANNELS }       from './constants/channels';
import { NEWS }           from './constants/news';
import { CITIES }         from './constants/cities';
import { CATEGORIES }     from './constants/categories';
import { C }              from './styles/tokens';
import { STYLES }         from './styles/globalStyles';
import { useGeolocation } from './hooks/useGeolocation';
import Header             from './components/layout/Header';
import BreakingTicker     from './components/layout/BreakingTicker';
import VideoPanel         from './components/video/VideoPanel';
import NewsFeed           from './components/news/NewsFeed';
import LocationModal      from './components/modals/LocationModal';

const BREAKING = [ /* ticker messages */ ];

export default function App() {
  const [location,       setLocation]       = useState(CITIES[0]);
  const [showLocModal,   setShowLocModal]   = useState(false);
  const [activeChannel,  setActiveChannel]  = useState(CHANNELS[0]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchCity,     setSearchCity]     = useState('');
  const [muted,          setMuted]          = useState(true);

  const { loading: gpsLoading, getLocation } = useGeolocation((loc) => {
    setLocation(loc);
    setShowLocModal(false);
  });

  const filteredNews = activeCategory === 'all'
    ? NEWS
    : NEWS.filter(n => n.category === activeCategory);

  return (
    <div style={{ background: C.bg, height: '100vh', overflow: 'hidden',
                  display: 'flex', flexDirection: 'column' }}>
      <style>{STYLES}</style>
      <Header location={location} onLocationClick={() => setShowLocModal(true)} />
      <BreakingTicker messages={BREAKING} />
      <main style={{ flex:1, display:'flex', overflow:'hidden' }}>
        <VideoPanel
          channel={activeChannel}
          channels={CHANNELS}
          onChannelSelect={setActiveChannel}
          muted={muted}
          onMuteToggle={() => setMuted(m => !m)}
        />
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