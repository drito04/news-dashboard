// src/styles/globalStyles.js
import { C } from './tokens';

export const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  ::-webkit-scrollbar { width: 3px; height: 3px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: rgba(100,100,220,0.25); border-radius: 2px; }

  @keyframes pulseLive {
    0%, 100% { opacity: 1; box-shadow: 0 0 0 0 rgba(232,0,45,0.6); }
    50%       { opacity: 0.5; box-shadow: 0 0 0 5px rgba(232,0,45,0); }
  }

  @keyframes ticker {
    0%   { transform: translateX(0); }
    100% { transform: translateX(-50%); }
  }

  @keyframes videoShimmer {
    0%   { background-position: 0% 50%; }
    50%  { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }

  @keyframes scanMove {
    0%   { top: -4px; }
    100% { top: 100%; }
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(10px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  @keyframes fadeIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }

  @keyframes modalPop {
    from { opacity: 0; transform: scale(0.94) translateY(12px); }
    to   { opacity: 1; transform: scale(1)    translateY(0); }
  }

  @keyframes spin {
    from { transform: rotate(0deg); }
    to   { transform: rotate(360deg); }
  }

  @keyframes glowPulse {
    0%, 100% { opacity: 0.4; }
    50%       { opacity: 0.9; }
  }

  @keyframes slideRight {
    from { transform: translateX(-100%); opacity: 0; }
    to   { transform: translateX(0);    opacity: 1; }
  }

  .live-dot {
    width: 7px; height: 7px; border-radius: 50%;
    background: ${C.red};
    animation: pulseLive 1.4s ease-in-out infinite;
    flex-shrink: 0;
  }

  .ticker-inner {
    display: inline-block;
    white-space: nowrap;
    animation: ticker 55s linear infinite;
  }

  .video-canvas {
    background: linear-gradient(120deg, #0a0820, #110a1a, #071220, #050818, #0d0518);
    background-size: 500% 500%;
    animation: videoShimmer 12s ease infinite;
  }

  .scan-line {
    position: absolute;
    left: 0; right: 0;
    height: 3px;
    background: linear-gradient(transparent, rgba(180,180,255,0.06), transparent);
    animation: scanMove 6s linear infinite;
    pointer-events: none;
  }

  .news-card {
    animation: fadeUp 0.35s ease both;
    cursor: pointer;
  }
  .news-card:nth-child(1)  { animation-delay: 0.03s; }
  .news-card:nth-child(2)  { animation-delay: 0.07s; }
  .news-card:nth-child(3)  { animation-delay: 0.11s; }
  .news-card:nth-child(4)  { animation-delay: 0.15s; }
  .news-card:nth-child(5)  { animation-delay: 0.19s; }
  .news-card:nth-child(6)  { animation-delay: 0.23s; }
  .news-card:nth-child(7)  { animation-delay: 0.27s; }

  .channel-btn {
    transition: transform 0.18s ease, box-shadow 0.18s ease;
  }
  .channel-btn:hover { transform: translateY(-3px); }

  .news-card-inner {
    transition: border-color 0.2s, transform 0.2s, box-shadow 0.2s;
  }
  .news-card-inner:hover {
    transform: translateY(-1px);
    border-color: rgba(100,100,220,0.3) !important;
    box-shadow: 0 4px 20px rgba(0,0,0,0.4);
  }

  .cat-pill { transition: all 0.15s ease; }
  .cat-pill:hover { transform: translateY(-1px); }

  .overlay-gradient {
    background: linear-gradient(to top, rgba(6,6,15,1) 0%, rgba(6,6,15,0.5) 50%, transparent 100%);
  }

  .header-blur {
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
  }

  .tag-glow {
    animation: glowPulse 2.5s ease-in-out infinite;
  }

  .modal-overlay {
    position: fixed; inset: 0;
    background: rgba(4,4,12,0.88);
    backdrop-filter: blur(10px);
    z-index: 999;
    display: flex; align-items: center; justify-content: center;
    animation: fadeIn 0.2s ease;
  }
  .modal-box {
    animation: modalPop 0.25s cubic-bezier(0.34,1.56,0.64,1);
  }
`;