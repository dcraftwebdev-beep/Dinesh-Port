import { useEffect } from 'react';
import { site } from '@/config/site.js';

const CAL_ORIGIN = 'https://cal.com';
const EMBED_SRC = 'https://app.cal.com/embed/embed.js';
// "username/event" part of the booking URL
const CAL_LINK = new URL(site.scheduleUrl).pathname.replace(/^\//, '');

// Cal.com's official loader: queues calls until embed.js has loaded
function loadCal() {
  if (window.Cal) return;
  (function (C, A, L) {
    const p = (a, ar) => a.q.push(ar);
    const d = C.document;
    C.Cal =
      C.Cal ||
      function () {
        const cal = C.Cal;
        const ar = arguments;
        if (!cal.loaded) {
          cal.ns = {};
          cal.q = cal.q || [];
          d.head.appendChild(d.createElement('script')).src = A;
          cal.loaded = true;
        }
        if (ar[0] === L) {
          const api = function () {
            p(api, arguments);
          };
          const namespace = ar[1];
          api.q = api.q || [];
          if (typeof namespace === 'string') {
            cal.ns[namespace] = cal.ns[namespace] || api;
            p(cal.ns[namespace], ar);
            p(cal, ['initNamespace', namespace]);
          } else p(cal, ar);
          return;
        }
        p(cal, ar);
      };
  })(window, EMBED_SRC, 'init');
  window.Cal('init', { origin: CAL_ORIGIN });
  window.Cal('ui', { layout: 'month_view', hideEventTypeDetails: false });
}

/**
 * Every link to the booking page opens the Cal.com popup over the site instead of a new tab.
 * Without JavaScript (or with ctrl / middle click) the link still opens cal.com normally.
 */
export default function useCalPopup() {
  useEffect(() => {
    // Load quietly once the page is idle, so the popup opens instantly on click
    const idle = window.requestIdleCallback ?? ((fn) => setTimeout(fn, 1500));
    idle(loadCal);

    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target.closest?.('a[href]');
      if (!link || link.href.replace(/\/$/, '') !== site.scheduleUrl.replace(/\/$/, '')) return;
      e.preventDefault();
      loadCal();
      window.Cal('modal', { calLink: CAL_LINK, calOrigin: CAL_ORIGIN, config: { layout: 'month_view' } });
    };

    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
}
