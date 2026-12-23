import { useEffect } from 'react';

// Live chat with the Unified Hive team (answered from the Helpdesk dashboard or Teams). The widget lives on the
// chat service. Its own round button is hidden: visitors open it from the character's menu (HiveGuide).
// The chat service address is also allowed in the Content-Security-Policy (server.js and vite.config.js).
export const HEX_CHAT_URL = 'https://unifiedhive-hex-mohamedahmed2679s-projects.vercel.app';

const widget = () => document.getElementById('hex-chat')?.shadowRoot || null;

// Opens the team chat. Returns false if the chat service didn't load, so the caller can offer another way.
export function openTeamChat() {
  const launch = widget()?.querySelector('.launch');
  if (!launch) return false;
  if (launch.getAttribute('aria-expanded') !== 'true') launch.click();
  return true;
}

// 'online', 'away' or 'closed', or null when the chat service can't be reached.
export async function teamStatus() {
  try {
    const r = await fetch(`${HEX_CHAT_URL}/api/hex/status`, { credentials: 'omit', signal: AbortSignal.timeout(6000) });
    if (!r.ok) return null;
    const d = await r.json();
    return d.enabled === false ? 'closed' : d.online ? 'online' : 'away';
  } catch { return null; }
}

const HexChat = () => {
  useEffect(() => {
    // Not during pre-rendering (Puppeteer): the widget belongs to the live page only.
    if (typeof window === 'undefined' || navigator.webdriver || window.__hexChat) return undefined;
    if (document.querySelector('script[data-hex-chat]')) return undefined;
    const s = document.createElement('script');
    s.src = `${HEX_CHAT_URL}/hex.js`;
    s.async = true;
    s.setAttribute('data-hex-chat', '');
    s.onload = () => {
      const root = widget();
      if (!root) return;
      const style = document.createElement('style');
      style.textContent = '.launch,.tease{display:none!important}@media (min-width:481px){.panel{bottom:20px!important;max-height:calc(100vh - 40px)!important}}';
      root.appendChild(style);
      // Pass unread replies on to the character
      const badge = root.querySelector('.badge');
      const tell = () => window.dispatchEvent(new CustomEvent('uh:team-unread', { detail: badge.style.display === 'none' ? '' : badge.textContent }));
      if (badge) { new MutationObserver(tell).observe(badge, { childList: true, attributes: true, characterData: true, subtree: true }); }
    };
    document.body.appendChild(s);
    return undefined;
  }, []);
  return null;
};

export default HexChat;
