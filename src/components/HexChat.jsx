import { useEffect } from 'react';

// Hex live chat: website visitors talk to the Unified Hive support team (answered from the Helpdesk dashboard
// or Teams). The widget lives on the chat service; the team switches it on/off in the Helpdesk.
// The chat service address is also allowed in public/.htaccess (Content-Security-Policy: script-src and connect-src).
export const HEX_CHAT_URL = 'https://unifiedhive-hex-mohamedahmed2679s-projects.vercel.app';

const HexChat = () => {
  useEffect(() => {
    // Not during pre-rendering (Puppeteer): the widget belongs to the live page only.
    if (typeof window === 'undefined' || navigator.webdriver || window.__hexChat) return;
    if (document.querySelector('script[data-hex-chat]')) return;
    const s = document.createElement('script');
    s.src = `${HEX_CHAT_URL}/hex.js`;
    s.async = true;
    s.setAttribute('data-hex-chat', '');
    s.setAttribute('data-greeting', "Hi, I'm Hex! Need a hand? Chat with our team.");
    document.body.appendChild(s);
  }, []);
  return null;
};

export default HexChat;
