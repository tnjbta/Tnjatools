/* The Nail Juice Academy — badges, celebrations & toasts (citizenM-inspired) */
(function () {
  var INK = '#2E150B';
  var C = { coral: '#FF6B35', pink: '#FF3D8A', gold: '#F7A322', sun: '#FFC24B', plum: '#8A2F46', deep: '#E8552E', blush: '#FFD9C2', cream: '#FFF3D6', espresso: '#4A2412', mint: '#3FBF8F' };

  // ---------- storage ----------
  function get() { try { return JSON.parse(localStorage.getItem('tnja_badges') || '{}'); } catch (e) { return {}; } }
  function put(v) { try { localStorage.setItem('tnja_badges', JSON.stringify(v)); } catch (e) {} }

  // ---------- shapes ----------
  function scallop(cx, cy, r, n, d) {
    var p = '';
    for (var i = 0; i <= n * 2; i++) {
      var a = Math.PI * i / n - Math.PI / 2, rr = i % 2 ? r - d : r;
      p += (i ? 'L' : 'M') + (cx + rr * Math.cos(a)).toFixed(1) + ' ' + (cy + rr * Math.sin(a)).toFixed(1) + ' ';
    }
    return p + 'Z';
  }
  function frame(shape, fill, ring) {
    if (shape === 'circle') return '<path d="' + scallop(60, 58, 50, 28, 4) + '" fill="' + ring + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<circle cx="60" cy="58" r="37" fill="' + fill + '" stroke="' + INK + '" stroke-width="3"/>';
    if (shape === 'tri') return '<path d="M60 6 L112 98 Q114 104 106 104 L14 104 Q6 104 8 98 Z" fill="' + ring + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M60 26 L96 90 L24 90 Z" fill="' + fill + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
    return '<g transform="rotate(-6 60 56)"><rect x="12" y="8" width="96" height="96" rx="10" fill="' + ring + '" stroke="' + INK + '" stroke-width="3"/>' +
      '<rect x="24" y="20" width="72" height="72" rx="6" fill="' + fill + '" stroke="' + INK + '" stroke-width="3"/></g>';
  }
  function ribbon(text) {
    var w = Math.max(64, Math.min(108, text.length * 7.4 + 22));
    var x = 60 - w / 2;
    return '<g transform="rotate(-4 60 100)">' +
      '<path d="M' + (x - 9) + ' 92 h12 v16 h-12 l5 -8 Z" fill="#D9C7BC" stroke="' + INK + '" stroke-width="2"/>' +
      '<path d="M' + (x + w + 9) + ' 92 h-12 v16 h12 l-5 -8 Z" fill="#D9C7BC" stroke="' + INK + '" stroke-width="2"/>' +
      '<rect x="' + x + '" y="89" width="' + w + '" height="17" rx="2" fill="#fff" stroke="' + INK + '" stroke-width="2"/>' +
      '<text x="60" y="101.5" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="800" font-size="10" fill="' + INK + '">' + text + '</text></g>';
  }

  // ---------- mini Juju for badge art ----------
  function juju(x, y, s, extra) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" stroke="' + INK + '" stroke-linejoin="round">' +
      '<path d="M-22 6 C -27 8 -36 12 -36 20 a7 7 0 0 0 13 1 Z" fill="' + C.coral + '" stroke-width="2.6"/>' +
      '<path d="M22 6 C 27 8 36 12 36 20 a7 7 0 0 1 -13 1 Z" fill="' + C.coral + '" stroke-width="2.6"/>' +
      '<path d="M0 -30 C 7 -20 26 -12 26 8 a26 26 0 0 1 -52 0 C -26 -12 -7 -20 0 -30 Z" fill="' + C.coral + '" stroke-width="3"/>' +
      '<path d="M0 -30 C 7 -20 26 -12 26 8 a26 26 0 0 1 -13 22 C 22 18 18 -6 0 -30 Z" fill="' + C.pink + '" opacity=".45" stroke="none"/>' +
      '<path d="M-5 -26 C -6 -37 -2 -42 6 -48 C 2 -40 10 -36 6 -25 Q 0 -20 -5 -26 Z" fill="' + C.coral + '" stroke="none"/>' +
      '<path d="M-5 -27 C -6 -37 -2 -42 6 -48 M6 -48 C 2 -40 10 -36 6 -26" fill="none" stroke-width="2.8" stroke-linecap="round"/>' +
      (extra && extra.eyes === 'closed'
        ? '<path d="M-14 7 q5 4 9 0 M5 7 q5 4 9 0" fill="none" stroke-width="2.4" stroke-linecap="round"/>'
        : '<circle cx="-9" cy="7" r="5" fill="' + INK + '" stroke="none"/><circle cx="9" cy="7" r="5" fill="' + INK + '" stroke="none"/><circle cx="-7.3" cy="5.2" r="1.8" fill="#fff" stroke="none"/><circle cx="10.7" cy="5.2" r="1.8" fill="#fff" stroke="none"/>') +
      '<path d="M-4 16 q4 4.5 8 0" fill="none" stroke-width="2.3" stroke-linecap="round"/>' +
      '<circle cx="-17" cy="13" r="3.2" fill="#FF9BBF" stroke="none" opacity=".85"/><circle cx="17" cy="13" r="3.2" fill="#FF9BBF" stroke="none" opacity=".85"/>' +
      (extra && extra.more || '') + '</g>';
  }
  function star(x, y, r, col) {
    return '<path d="M' + x + ' ' + (y - r) + ' l' + r * .3 + ' ' + r * .7 + ' ' + r * .7 + ' ' + r * .3 + ' -' + r * .7 + ' ' + r * .3 + ' -' + r * .3 + ' ' + r * .7 + ' -' + r * .3 + ' -' + r * .7 + ' -' + r * .7 + ' -' + r * .3 + ' ' + r * .7 + ' -' + r * .3 + ' Z" fill="' + (col || C.sun) + '" stroke="none"/>';
  }


  function hand(x, y, col) {
    var s = '<g transform="translate(' + (x - 38) + ' ' + (y - 42) + ')"><path d="M38 88 V58 q0 -6 5 -6 t5 6 V50 q0 -6 5 -6 t5 6 v-2 q0 -6 5 -6 t5 6 v4 q0 -6 5 -6 t5 6 v24 q0 14 -18 14 h-4 q-17 0 -17 -12z" fill="#F3C9A8" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>';
    [[43, 54], [53, 46], [63, 44], [73, 50]].forEach(function (p) { s += '<rect x="' + (p[0] - 3) + '" y="' + (p[1] - 1) + '" width="6" height="8" rx="3" fill="' + col + '" stroke="' + INK + '" stroke-width="1.4"/>'; });
    return s + '</g>';
  }
  // ---------- the collection ----------
  var B = [
    { id: 'welcome', name: 'welcome home', shape: 'circle', fill: C.blush, ring: C.coral, where: 'web',
      story: 'You found us. Kick your shoes off — you’re home now.', how: 'Visit the website. (You did it!)',
      art: function () { return '<path d="M38 66 L60 46 L82 66 V82 H38 Z" fill="#fff" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/><rect x="54" y="66" width="12" height="16" fill="' + C.pink + '" stroke="' + INK + '" stroke-width="2.2"/>' + juju(60, 50, .42) + '<path d="M70 38 c-2-4-8-3-8 1 0 3 4 5 8 8 4-3 8-5 8-8 0-4-6-5-8-1z" fill="' + C.pink + '" stroke="' + INK + '" stroke-width="1.6"/>'; } },
    { id: 'catcher', name: 'juice catcher', shape: 'tri', fill: C.sun, ring: C.pink, where: 'web',
      story: 'Cup full. Hands quick. Future clients, you’re in good hands.', how: 'Fill your cup to 100% in Play with Juju.',
      art: function () { return '<path d="M46 62 L50 86 Q60 90 70 86 L74 62 Z" fill="#fff" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/><path d="M48 70 L51 85 Q60 88 69 85 L72 70 Z" fill="' + C.coral + '"/><path d="M60 40 c3 6 9 9 9 15 a9 9 0 0 1 -18 0 c0 -6 6 -9 9 -15z" fill="' + C.coral + '" stroke="' + INK + '" stroke-width="2.4"/>' + star(80, 50, 6) + star(40, 54, 4); } },
    { id: 'wallflower', name: 'wall flower', shape: 'square', fill: C.cream, ring: C.mint, where: 'web',
      story: 'First post on the wall! The quiet ones always have the best things to say.', how: 'Post on Join the Conversation.',
      art: function () { return '<rect x="36" y="38" width="48" height="34" rx="9" fill="#fff" stroke="' + INK + '" stroke-width="2.6"/><path d="M46 72 l-4 10 12 -10" fill="#fff" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/><circle cx="52" cy="55" r="3" fill="' + C.pink + '"/><circle cx="60" cy="55" r="3" fill="' + C.coral + '"/><circle cx="68" cy="55" r="3" fill="' + C.gold + '"/><path d="M82 80 q-2 -10 4 -16" stroke="' + INK + '" stroke-width="2" fill="none"/><circle cx="87" cy="62" r="5" fill="' + C.pink + '" stroke="' + INK + '" stroke-width="1.8"/>'; } },
    { id: 'juicer', name: 'in the juice', shape: 'circle', fill: C.cream, ring: C.gold, where: 'web',
      story: 'You’re on the list. Workshop dates and secrets, straight to you.', how: 'Join the Get the Juice mailing list (and confirm).',
      art: function () { return '<rect x="38" y="46" width="44" height="30" rx="4" fill="#fff" stroke="' + INK + '" stroke-width="2.6"/><path d="M38 48 L60 64 L82 48" fill="none" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/><rect x="62" y="30" width="16" height="22" rx="3" fill="' + C.coral + '" stroke="' + INK + '" stroke-width="2.2" transform="rotate(12 70 41)"/><path d="M73 28 l4 -8" stroke="' + INK + '" stroke-width="2.2"/>'; } },
    { id: 'mermaid', name: 'norfolk local', shape: 'circle', fill: C.blush, ring: C.gold, where: 'web',
      story: 'You found our mermaid! Norfolk born, Norfolk proud.', how: 'Find the mermaid hiding on the home page and tap it.',
      art: function () { return '<g transform="translate(13 12) scale(.34)"><g><defs><linearGradient id="bmt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF5C8A"/><stop offset=".55" stop-color="#FF6B35"/><stop offset="1" stop-color="#FFC24B"/></linearGradient><clipPath id="bmc"><path d="M79.5 144.6 L79.4 153.9 L80.4 163.2 L82.6 171.9 L86.0 179.8 L90.3 186.8 L95.4 192.8 L100.4 198.4 L106.0 203.1 L112.0 207.0 L118.5 209.8 L125.3 211.6 L132.3 212.6 L139.4 212.7 L146.7 212.0 L153.0 210.8 L158.9 209.2 L164.4 207.1 L169.6 204.5 L174.4 201.5 L178.7 198.0 L182.6 194.1 L185.8 189.8 L188.5 185.1 L190.5 180.0 L191.7 174.6 L192.3 169.0 L192.2 163.2 L191.5 157.5 L180.5 158.5 L180.8 163.6 L180.5 168.0 L179.6 172.0 L178.3 175.5 L176.5 178.6 L174.4 181.4 L171.9 183.9 L169.1 186.0 L165.9 187.8 L162.4 189.4 L158.5 190.6 L154.4 191.4 L149.9 191.9 L145.3 192.0 L140.1 191.6 L135.4 190.7 L131.4 189.3 L128.0 187.7 L125.1 185.7 L122.7 183.3 L120.6 180.6 L118.9 177.4 L118.2 173.2 L117.8 168.7 L117.4 163.6 L116.9 157.9 L116.2 151.4 L115.5 143.4 Z"/></clipPath></defs><ellipse cx="120" cy="226" rx="74" ry="14" fill="#2E150B" opacity=".9"/><path d="M56 228 C 60 204, 92 198, 120 202 C 150 198, 178 208, 182 228 Z" fill="#43190B"/><path d="M110 76 C 108 66, 96 63.5, 88 67 C 71 70, 59 88, 59 108 C 59 126, 65 138, 55 152 C 72 148, 82 134, 83 116 C 83.5 106, 84 100, 85.5 95 C 88 86, 97 78, 110 76 Z" fill="#2E150B"/><path d="M79.5 144.6 L79.4 153.9 L80.4 163.2 L82.6 171.9 L86.0 179.8 L90.3 186.8 L95.4 192.8 L100.4 198.4 L106.0 203.1 L112.0 207.0 L118.5 209.8 L125.3 211.6 L132.3 212.6 L139.4 212.7 L146.7 212.0 L153.0 210.8 L158.9 209.2 L164.4 207.1 L169.6 204.5 L174.4 201.5 L178.7 198.0 L182.6 194.1 L185.8 189.8 L188.5 185.1 L190.5 180.0 L191.7 174.6 L192.3 169.0 L192.2 163.2 L191.5 157.5 L180.5 158.5 L180.8 163.6 L180.5 168.0 L179.6 172.0 L178.3 175.5 L176.5 178.6 L174.4 181.4 L171.9 183.9 L169.1 186.0 L165.9 187.8 L162.4 189.4 L158.5 190.6 L154.4 191.4 L149.9 191.9 L145.3 192.0 L140.1 191.6 L135.4 190.7 L131.4 189.3 L128.0 187.7 L125.1 185.7 L122.7 183.3 L120.6 180.6 L118.9 177.4 L118.2 173.2 L117.8 168.7 L117.4 163.6 L116.9 157.9 L116.2 151.4 L115.5 143.4 Z" fill="url(#bmt)"/><g clip-path="url(#bmc)" fill="none" stroke="#B8321F" stroke-opacity=".34" stroke-width="1.5"><path d="M65 143 q5 6 10 0" /><path d="M75 143 q5 6 10 0" /><path d="M85 143 q5 6 10 0" /><path d="M95 143 q5 6 10 0" /><path d="M105 143 q5 6 10 0" /><path d="M115 143 q5 6 10 0" /><path d="M125 143 q5 6 10 0" /><path d="M135 143 q5 6 10 0" /><path d="M145 143 q5 6 10 0" /><path d="M155 143 q5 6 10 0" /><path d="M165 143 q5 6 10 0" /><path d="M175 143 q5 6 10 0" /><path d="M185 143 q5 6 10 0" /><path d="M195 143 q5 6 10 0" /><path d="M60 151 q5 6 10 0" /><path d="M70 151 q5 6 10 0" /><path d="M80 151 q5 6 10 0" /><path d="M90 151 q5 6 10 0" /><path d="M100 151 q5 6 10 0" /><path d="M110 151 q5 6 10 0" /><path d="M120 151 q5 6 10 0" /><path d="M130 151 q5 6 10 0" /><path d="M140 151 q5 6 10 0" /><path d="M150 151 q5 6 10 0" /><path d="M160 151 q5 6 10 0" /><path d="M170 151 q5 6 10 0" /><path d="M180 151 q5 6 10 0" /><path d="M190 151 q5 6 10 0" /><path d="M200 151 q5 6 10 0" /><path d="M65 159 q5 6 10 0" /><path d="M75 159 q5 6 10 0" /><path d="M85 159 q5 6 10 0" /><path d="M95 159 q5 6 10 0" /><path d="M105 159 q5 6 10 0" /><path d="M115 159 q5 6 10 0" /><path d="M125 159 q5 6 10 0" /><path d="M135 159 q5 6 10 0" /><path d="M145 159 q5 6 10 0" /><path d="M155 159 q5 6 10 0" /><path d="M165 159 q5 6 10 0" /><path d="M175 159 q5 6 10 0" /><path d="M185 159 q5 6 10 0" /><path d="M195 159 q5 6 10 0" /><path d="M60 167 q5 6 10 0" /><path d="M70 167 q5 6 10 0" /><path d="M80 167 q5 6 10 0" /><path d="M90 167 q5 6 10 0" /><path d="M100 167 q5 6 10 0" /><path d="M110 167 q5 6 10 0" /><path d="M120 167 q5 6 10 0" /><path d="M130 167 q5 6 10 0" /><path d="M140 167 q5 6 10 0" /><path d="M150 167 q5 6 10 0" /><path d="M160 167 q5 6 10 0" /><path d="M170 167 q5 6 10 0" /><path d="M180 167 q5 6 10 0" /><path d="M190 167 q5 6 10 0" /><path d="M200 167 q5 6 10 0" /><path d="M65 175 q5 6 10 0" /><path d="M75 175 q5 6 10 0" /><path d="M85 175 q5 6 10 0" /><path d="M95 175 q5 6 10 0" /><path d="M105 175 q5 6 10 0" /><path d="M115 175 q5 6 10 0" /><path d="M125 175 q5 6 10 0" /><path d="M135 175 q5 6 10 0" /><path d="M145 175 q5 6 10 0" /><path d="M155 175 q5 6 10 0" /><path d="M165 175 q5 6 10 0" /><path d="M175 175 q5 6 10 0" /><path d="M185 175 q5 6 10 0" /><path d="M195 175 q5 6 10 0" /><path d="M60 183 q5 6 10 0" /><path d="M70 183 q5 6 10 0" /><path d="M80 183 q5 6 10 0" /><path d="M90 183 q5 6 10 0" /><path d="M100 183 q5 6 10 0" /><path d="M110 183 q5 6 10 0" /><path d="M120 183 q5 6 10 0" /><path d="M130 183 q5 6 10 0" /><path d="M140 183 q5 6 10 0" /><path d="M150 183 q5 6 10 0" /><path d="M160 183 q5 6 10 0" /><path d="M170 183 q5 6 10 0" /><path d="M180 183 q5 6 10 0" /><path d="M190 183 q5 6 10 0" /><path d="M200 183 q5 6 10 0" /><path d="M65 191 q5 6 10 0" /><path d="M75 191 q5 6 10 0" /><path d="M85 191 q5 6 10 0" /><path d="M95 191 q5 6 10 0" /><path d="M105 191 q5 6 10 0" /><path d="M115 191 q5 6 10 0" /><path d="M125 191 q5 6 10 0" /><path d="M135 191 q5 6 10 0" /><path d="M145 191 q5 6 10 0" /><path d="M155 191 q5 6 10 0" /><path d="M165 191 q5 6 10 0" /><path d="M175 191 q5 6 10 0" /><path d="M185 191 q5 6 10 0" /><path d="M195 191 q5 6 10 0" /><path d="M60 199 q5 6 10 0" /><path d="M70 199 q5 6 10 0" /><path d="M80 199 q5 6 10 0" /><path d="M90 199 q5 6 10 0" /><path d="M100 199 q5 6 10 0" /><path d="M110 199 q5 6 10 0" /><path d="M120 199 q5 6 10 0" /><path d="M130 199 q5 6 10 0" /><path d="M140 199 q5 6 10 0" /><path d="M150 199 q5 6 10 0" /><path d="M160 199 q5 6 10 0" /><path d="M170 199 q5 6 10 0" /><path d="M180 199 q5 6 10 0" /><path d="M190 199 q5 6 10 0" /><path d="M200 199 q5 6 10 0" /><path d="M65 207 q5 6 10 0" /><path d="M75 207 q5 6 10 0" /><path d="M85 207 q5 6 10 0" /><path d="M95 207 q5 6 10 0" /><path d="M105 207 q5 6 10 0" /><path d="M115 207 q5 6 10 0" /><path d="M125 207 q5 6 10 0" /><path d="M135 207 q5 6 10 0" /><path d="M145 207 q5 6 10 0" /><path d="M155 207 q5 6 10 0" /><path d="M165 207 q5 6 10 0" /><path d="M175 207 q5 6 10 0" /><path d="M185 207 q5 6 10 0" /><path d="M195 207 q5 6 10 0" /><path d="M60 215 q5 6 10 0" /><path d="M70 215 q5 6 10 0" /><path d="M80 215 q5 6 10 0" /><path d="M90 215 q5 6 10 0" /><path d="M100 215 q5 6 10 0" /><path d="M110 215 q5 6 10 0" /><path d="M120 215 q5 6 10 0" /><path d="M130 215 q5 6 10 0" /><path d="M140 215 q5 6 10 0" /><path d="M150 215 q5 6 10 0" /><path d="M160 215 q5 6 10 0" /><path d="M170 215 q5 6 10 0" /><path d="M180 215 q5 6 10 0" /><path d="M190 215 q5 6 10 0" /><path d="M200 215 q5 6 10 0" /></g><path d="M184 160 C 168 142, 172 120, 194 110 C 192 128, 200 142, 192 160 Z" fill="#FFC24B"/><path d="M186 162 C 204 148, 222 152, 230 170 C 214 166, 202 172, 190 168 Z" fill="#F7A322"/><path d="M79.5 149 C 79 133, 81 119, 84.5 108 L 92 99 L 103 99 C 108 99, 110.5 102, 111.5 107 C 113.5 116, 116 131, 115.5 149 Z" fill="#8A4B2A"/><path d="M82.5 117 q15 8 30 0 l1.5 10 q-16.5 8 -32.5 0 Z" fill="#FF6B35"/><rect x="92.5" y="94" width="9" height="10" fill="#8A4B2A"/><path d="M95 99 C 88.5 99, 83.5 101.5, 81 107.5 L 68.2 136.5 A 4.4 4.4 0 0 0 76.3 140.2 L 89.5 111 Z" fill="#8A4B2A"/><path d="M106 104 L 136 80" stroke="#8A4B2A" stroke-width="8" stroke-linecap="round"/><circle cx="97" cy="84" r="15" fill="#8A4B2A"/><path d="M110 76 C 108 66, 96 63.5, 88 67 C 80 69, 76.5 78, 79.5 91 L 85.5 95 C 88 86, 97 78, 110 76 Z" fill="#2E150B"/><rect x="130" y="56" width="16" height="22" rx="4" fill="#FF5C8A" stroke="#fff" stroke-width="2"/><rect x="134" y="40" width="8" height="17" rx="2" fill="#2E150B"/><path d="M150 46 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3 Z" fill="#FFE2B8"/></g></g>'; } },
    { id: 'firstday', name: 'first day', shape: 'tri', fill: C.blush, ring: C.coral, where: 'class', core: 1,
      story: 'You walked in nervous and walked out with a plan. Welcome to the family.', how: 'Show up for your first day of class.',
      art: function () { return juju(60, 66, .5, { more: '<rect x="-12" y="22" width="24" height="12" rx="2" fill="#fff" stroke-width="2"/><text x="0" y="31" text-anchor="middle" font-size="7" font-family="Arial" font-weight="800" stroke="none" fill="' + INK + '">HELLO</text>' }); } },
    { id: 'firstmani', name: 'first manicure', shape: 'circle', fill: C.blush, ring: C.pink, where: 'class', core: 2,
      story: 'Shape, cuticles, polish. Your first full manicure is in the books.', how: 'Complete your first full manicure in class.',
      art: function () { return hand(44, 40, C.coral) + '<g stroke="' + INK + '" stroke-linejoin="round"><rect x="78" y="44" width="8" height="12" rx="2" fill="' + INK + '" stroke-width="1.6"/><path d="M73 56 h18 l2 4 v18 a4 4 0 0 1 -4 4 h-14 a4 4 0 0 1 -4 -4 v-18 Z" fill="' + C.pink + '" stroke-width="2.2"/><path d="M77 62 v10" stroke="#fff" stroke-width="2" stroke-linecap="round"/></g>' + star(38, 40, 4); } },
    { id: 'firstpedi', name: 'first pedicure', shape: 'square', fill: '#E9F7EF', ring: C.coral, where: 'class', core: 3,
      story: 'Happy feet, happy client. First pedicure: done.', how: 'Complete your first full pedicure in class.',
      art: function () {
        var s = '<g stroke="' + INK + '" stroke-linejoin="round"><path d="M46 84 C 38 70 40 50 50 44 C 60 38 72 44 74 56 C 76 66 72 80 64 86 C 58 90 50 90 46 84 Z" fill="#F3C9A8" stroke-width="2.4"/>';
        [[49, 41, 5.2], [58, 37, 4.4], [66, 38, 4], [72, 42, 3.6], [77, 48, 3.2]].forEach(function (t) { s += '<ellipse cx="' + t[0] + '" cy="' + t[1] + '" rx="' + t[2] + '" ry="' + (t[2] + .8) + '" fill="#F3C9A8" stroke-width="2"/><ellipse cx="' + t[0] + '" cy="' + (t[1] - .6) + '" rx="' + (t[2] - 2) + '" ry="' + (t[2] - 1.6) + '" fill="' + C.pink + '" stroke="none"/>'; });
        return s + '</g>' + star(40, 62, 4, C.coral) + star(84, 70, 5);
      } },
    { id: 'modelset', name: 'full set on you', shape: 'tri', fill: C.sun, ring: C.pink, where: 'class', core: 5,
      story: 'A real person trusted you with their hands, and you delivered.', how: 'Finish your first full set on a classmate or live model.',
      art: function () { return '<g transform="translate(6 18) scale(.86)">' + hand(44, 40, C.pink) + '</g>' + '<path d="M72 60 c-2 -5 -9 -4 -9 1 c0 4 5 6 9 10 c4 -4 9 -6 9 -10 c0 -5 -7 -6 -9 -1z" fill="' + C.pink + '" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>'; } },
    { id: 'naildesign', name: 'first nail design', shape: 'circle', fill: C.cream, ring: C.gold, where: 'class', core: 6,
      story: 'Tiny canvas, big talent. Your first piece of nail art.', how: 'Finish your first nail art design in class.',
      art: function () { return '<g stroke="' + INK + '" stroke-linejoin="round"><path d="M46 84 V54 a14 14 0 0 1 28 0 V84 Q60 90 46 84 Z" fill="' + C.pink + '" stroke-width="2.6"/><path d="M48 56 a12 12 0 0 1 24 0 v4 q-12 -7 -24 0 z" fill="#fff" stroke="none" opacity=".9"/></g>' +
        '<g transform="translate(60 72)"><circle r="3" fill="' + C.sun + '"/><circle cx="0" cy="-6" r="3" fill="#fff"/><circle cx="5.7" cy="-1.9" r="3" fill="#fff"/><circle cx="3.5" cy="4.9" r="3" fill="#fff"/><circle cx="-3.5" cy="4.9" r="3" fill="#fff"/><circle cx="-5.7" cy="-1.9" r="3" fill="#fff"/><circle r="2.6" fill="' + C.sun + '"/></g>' +
        '<g transform="translate(84 44) rotate(35)" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round"><rect x="-2.2" y="-14" width="4.4" height="20" rx="2" fill="' + C.espresso + '"/><path d="M-2.2 6 h4.4 l-2.2 9 z" fill="' + C.coral + '"/></g>' + star(38, 46, 4); } },
    { id: 'cleanstation', name: 'clean station pro', shape: 'square', fill: '#E9F7EF', ring: C.mint, where: 'class', core: 7,
      story: 'Clean, disinfect, repeat. Your clients are safe with you.', how: 'Pass your infection control assessment.',
      art: function () { return '<g stroke="' + INK + '" stroke-linejoin="round"><rect x="52" y="34" width="12" height="8" rx="2" fill="' + INK + '" stroke-width="1.6"/><path d="M64 36 h12 v5 h-12 z" fill="' + C.coral + '" stroke-width="2"/><path d="M58 42 v6" stroke-width="3"/><path d="M46 56 q0 -8 8 -8 h8 q8 0 8 8 v24 a4 4 0 0 1 -4 4 h-16 a4 4 0 0 1 -4 -4 z" fill="#8FD9F2" stroke-width="2.4"/><rect x="50" y="60" width="16" height="12" rx="2" fill="#fff" stroke-width="1.6"/><path d="M54 66 l3 3 5 -6" fill="none" stroke="' + C.mint + '" stroke-width="2.6" stroke-linecap="round"/></g>' +
        '<path d="M80 34 l4 -2 M81 39 h5 M80 44 l4 2" stroke="#5BC0DE" stroke-width="2.2" stroke-linecap="round"/>' + star(84, 64, 6) + star(38, 44, 4, '#fff'); } },
    { id: 'earlybird', name: 'the early bird', shape: 'square', fill: C.sun, ring: C.coral, where: 'class',
      story: 'Day team. You’re here before the polish is even open.', how: 'Train on a day team.',
      art: function () { return '<circle cx="76" cy="40" r="9" fill="#fff3a8" stroke="' + INK + '" stroke-width="2.2"/>' + juju(54, 66, .46, { more: '<rect x="20" y="4" width="13" height="15" rx="2" fill="#fff" stroke-width="2"/><path d="M33 8 q6 0 6 5 t-6 5" fill="none" stroke-width="2"/>' }); } },
    { id: 'nightowl', name: 'the night owl', shape: 'circle', fill: '#3A1530', ring: C.pink, where: 'class',
      story: 'Evening team. Working by day, building your dream by night.', how: 'Train on an evening team.',
      art: function () { return '<path d="M80 34 a10 10 0 1 0 6 16 a8 8 0 1 1 -6 -16z" fill="' + C.sun + '" stroke="' + INK + '" stroke-width="2"/>' + star(40, 38, 4, '#fff') + star(48, 30, 2.5, '#fff') + juju(58, 68, .46, { eyes: 'closed' }); } },
    { id: 'twoseeds', name: 'two seeds', shape: 'tri', fill: '#E9F7EF', ring: C.mint, where: 'class',
      story: 'You enrolled with a buddy. Two seeds, one pot — watch you both bloom.', how: 'Enroll with a buddy.',
      art: function () { return '<path d="M44 74 h32 l-4 16 h-24 z" fill="' + C.deep + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/><path d="M52 74 q-2 -14 -10 -18 q10 0 12 12 M68 74 q2 -14 10 -18 q-10 0 -12 12" fill="' + C.mint + '" stroke="' + INK + '" stroke-width="2"/><circle cx="42" cy="54" r="5" fill="' + C.pink + '" stroke="' + INK + '" stroke-width="1.8"/><circle cx="78" cy="54" r="5" fill="' + C.sun + '" stroke="' + INK + '" stroke-width="1.8"/>'; } },
    { id: 'fullset', name: 'full set on me', shape: 'square', fill: C.cream, ring: C.pink, where: 'class', core: 4,
      story: 'Ten nails, all yours, all done by you. Frame it.', how: 'Finish your first full set on your own hand.',
      art: function () {
        var s = '<path d="M38 88 V58 q0 -6 5 -6 t5 6 V50 q0 -6 5 -6 t5 6 v-2 q0 -6 5 -6 t5 6 v4 q0 -6 5 -6 t5 6 v24 q0 14 -18 14 h-4 q-17 0 -17 -12z" fill="#F3C9A8" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>';
        [[43, 54], [53, 46], [63, 44], [73, 50]].forEach(function (p) { s += '<rect x="' + (p[0] - 3) + '" y="' + (p[1] - 1) + '" width="6" height="8" rx="3" fill="' + C.pink + '" stroke="' + INK + '" stroke-width="1.4"/>'; });
        return s + star(84, 40, 5);
      } },
    { id: 'opendoor', name: 'open door regular', shape: 'circle', fill: C.blush, ring: C.deep, where: 'class',
      story: 'You came in on your free time to master your craft. That’s the secret sauce.', how: 'Join open-door studio time when it’s available.',
      art: function () { return '<rect x="44" y="36" width="32" height="50" rx="2" fill="' + C.espresso + '" stroke="' + INK + '" stroke-width="2.4"/><path d="M44 36 L62 42 V90 L44 86 Z" fill="' + C.coral + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/><circle cx="58" cy="64" r="2" fill="' + C.sun + '"/><path d="M76 48 l10 -6 M76 60 h12 M76 72 l10 6" stroke="' + C.sun + '" stroke-width="2.6" stroke-linecap="round"/>'; } },
    { id: 'boardready', name: 'board-ready', shape: 'tri', fill: C.cream, ring: C.gold, where: 'class', core: 8,
      story: 'Mock state board: done. Nerves: handled. You’re ready.', how: 'Complete the mock state board exam.',
      art: function () { return '<rect x="46" y="44" width="28" height="38" rx="3" fill="#fff" stroke="' + INK + '" stroke-width="2.4"/><rect x="53" y="40" width="14" height="7" rx="2" fill="' + C.espresso + '"/><path d="M51 62 l5 5 10 -11" fill="none" stroke="' + C.mint + '" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M51 74 h18" stroke="' + C.blush + '" stroke-width="2.4"/>'; } },
    { id: 'graduate', name: 'graduate!', shape: 'square', fill: C.cream, ring: C.coral, where: 'class', core: 9,
      story: 'You did the work, finished strong, and made us so proud. Forever TNJA family. 🎓', how: 'Graduate from the Nail Technology Licensure program.',
      art: function () { return star(88, 38, 5) + star(34, 44, 4, C.pink) + juju(60, 70, .46, { more: '<g transform="rotate(-9 0 -30)" stroke-width="2.4"><path d="M-15 -30 Q0 -23 15 -30 L15 -21 Q0 -14 -15 -21 Z" fill="#FF8A8F"/><path d="M0 -46 L32 -35 L0 -24 L-32 -35 Z" fill="#FF8A8F"/><path d="M0 -35 Q14 -33 26 -30 L26 -17" fill="none" stroke="' + C.pink + '" stroke-width="2.6" stroke-linecap="round"/><path d="M23 -18 h6 l1.5 9 h-9 z" fill="' + C.pink + '" stroke-width="1.6"/></g><rect x="-30" y="12" width="22" height="9" rx="4" fill="#fff" stroke-width="2" transform="rotate(-20 -19 16)"/><rect x="-21" y="10" width="4" height="13" fill="' + C.pink + '" stroke="none" transform="rotate(-20 -19 16)"/>' }); } },
    { id: 'licensed', name: 'licensed!', shape: 'circle', fill: C.sun, ring: C.pink, where: 'class',
      story: 'Officially a Virginia nail tech. We cried. You cried. Everybody cried.', how: 'Pass your state boards and get your license.',
      art: function () { return '<rect x="38" y="46" width="44" height="30" rx="4" fill="#fff" stroke="' + INK + '" stroke-width="2.4"/><circle cx="50" cy="60" r="6" fill="' + C.coral + '" stroke="' + INK + '" stroke-width="1.8"/><path d="M60 56 h16 M60 63 h12" stroke="' + INK + '" stroke-width="2" stroke-linecap="round"/>' + star(80, 40, 6, C.pink) + star(40, 40, 4, '#fff'); } },
    { id: 'workshop', name: 'workshop alum', shape: 'square', fill: C.blush, ring: C.gold, where: 'class',
      story: 'You tried us first. And something tells us you’ll be back.', how: 'Complete the Ultimate Nail Tech Workshop.',
      art: function () { return '<rect x="38" y="54" width="44" height="30" rx="3" fill="' + C.pink + '" stroke="' + INK + '" stroke-width="2.4"/><path d="M38 54 l6 -10 h32 l6 10" fill="' + C.coral + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/><path d="M60 44 v40" stroke="' + C.sun + '" stroke-width="4"/>' + star(84, 42, 5); } },
    { id: 'firstjob', name: 'first salon job', shape: 'circle', fill: C.cream, ring: C.mint, where: 'class',
      story: 'You got the job! Your first salon chair is waiting. Go show them what TNJA made.', how: 'Land your first salon job and tell us about it.',
      art: function () { return star(86, 40, 5) + star(34, 46, 4, C.pink) + juju(60, 62, .46, { more: '<rect x="-17" y="22" width="34" height="13" rx="2.5" fill="#fff" stroke-width="2"/><text x="0" y="32" text-anchor="middle" font-size="8" font-family="Arial" font-weight="800" stroke="none" fill="' + INK + '">HIRED!</text>' }); } }
  ];
  var BY = {}; B.forEach(function (b) { BY[b.id] = b; });
  var CORE = B.filter(function (b) { return b.core; }).sort(function (x, y) { return x.core - y.core; });

  function svg(b, grey) {
    var s = '<svg viewBox="0 0 120 116" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + b.name + ' badge">';
    if (grey) {
      s += (b.shape === 'circle' ? '<circle cx="60" cy="58" r="48" fill="#5b4a43"/>' : b.shape === 'tri' ? '<path d="M60 8 L112 100 L8 100 Z" fill="#5b4a43" stroke-linejoin="round"/>' : '<rect x="14" y="10" width="92" height="92" rx="10" fill="#5b4a43" transform="rotate(-6 60 56)"/>') +
        '<text x="60" y="' + (b.shape === 'tri' ? 78 : 62) + '" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="10.5" fill="#C9B3A6">' + b.name + '</text>';
    } else {
      s += frame(b.shape, b.fill, b.ring) + b.art() + ribbon(b.name);
    }
    return s + '</svg>';
  }

  // ---------- confetti ----------
  function confetti(n) {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var cols = [C.pink, C.coral, C.sun, C.mint, C.gold, '#fff'];
    for (var i = 0; i < (n || 70); i++) {
      var d = document.createElement('span');
      d.style.cssText = 'position:fixed;z-index:9999;pointer-events:none;top:-14px;left:' + (Math.random() * 100) + 'vw;width:' + (6 + Math.random() * 7) + 'px;height:' + (8 + Math.random() * 8) + 'px;background:' + cols[i % cols.length] + ';border-radius:2px';
      document.body.appendChild(d);
      var x = (Math.random() - .5) * 220, rot = (Math.random() - .5) * 900, dur = 1800 + Math.random() * 1600;
      d.animate([{ transform: 'translate(0,0) rotate(0)', opacity: 1 }, { transform: 'translate(' + x + 'px,' + (window.innerHeight + 40) + 'px) rotate(' + rot + 'deg)', opacity: .9 }],
        { duration: dur, easing: 'cubic-bezier(.25,.6,.4,1)', delay: Math.random() * 400 });
      setTimeout(function (el) { return function () { el.remove(); }; }(d), dur + 500);
    }
  }

  // ---------- styles ----------
  var css = '' +
    '.tbx-ov{position:fixed;inset:0;z-index:9998;background:radial-gradient(circle at 50% 30%,#5a1f3a,#2E150B 70%);color:#FFF3D6;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:30px 24px;font-family:"Instrument Sans",Arial,sans-serif;opacity:0;transition:opacity .3s}' +
    '.tbx-ov.on{opacity:1}' +
    '.tbx-ov .tbx-b{width:min(64vw,260px);filter:drop-shadow(0 18px 30px rgba(0,0,0,.45));transform:scale(.4) rotate(-20deg);transition:transform .6s cubic-bezier(.2,1.6,.4,1)}' +
    '.tbx-ov.on .tbx-b{transform:scale(1) rotate(0)}' +
    '.tbx-ov .tbx-k{font-weight:800;font-size:15px;color:#FFC24B;margin-top:22px;letter-spacing:.3px}' +
    '.tbx-ov h2{font-family:"Bricolage Grotesque",Arial,sans-serif;font-weight:800;font-size:clamp(34px,9vw,52px);line-height:1.02;margin:6px 0 10px;color:#fff}' +
    '.tbx-ov p{max-width:420px;font-size:16px;line-height:1.5;margin:0 0 22px;color:#FFD9C2}' +
    '.tbx-ov a{color:#fff;font-weight:800;text-decoration:none;font-size:16px}' +
    '.tbx-ov a.tbx-join{display:inline-block;background:#FF6B35;border-radius:14px;padding:14px 24px;font-size:17px;box-shadow:0 10px 24px rgba(0,0,0,.35)}' +
    '.tbx-ov .tbx-s{display:block;font-size:13px;color:#FFD9C2;margin:10px 0 14px}' +
    '.tbx-ov a.tbx-2{font-size:14px;font-weight:700;opacity:.85;text-decoration:underline}' +
    '.tbx-ov .tbx-x{position:absolute;top:16px;right:18px;background:none;border:none;color:#fff;font-size:28px;cursor:pointer;line-height:1}' +
    '.tbx-toast{position:fixed;left:12px;bottom:14px;z-index:95;display:flex;gap:10px;align-items:center;background:#2E150B;color:#FFF3D6;border-radius:16px;padding:8px 14px 8px 8px;box-shadow:0 10px 26px rgba(46,21,11,.35);font-family:Arial,sans-serif;font-size:13px;max-width:min(330px,calc(100vw - 120px));transform:translateY(140%);transition:transform .4s cubic-bezier(.2,1.3,.4,1);text-decoration:none}' +
    '.tbx-toast.on{transform:translateY(0)}' +
    '.tbx-toast svg{width:44px;flex:0 0 44px}' +
    '.tbx-toast b{display:block;color:#FFC24B;font-size:12px}' +
    '@media(max-width:699px){body.has-tbar .tbx-toast{bottom:84px}}';
  function addCss() { if (document.getElementById('tbx-css')) return; var s = document.createElement('style'); s.id = 'tbx-css'; s.textContent = css; document.head.appendChild(s); }

  function isMember() { try { return !!localStorage.getItem('tnja_member_seen'); } catch (e) { return false; } }
  function reveal(b, first) {
    addCss();
    var ov = document.createElement('div'); ov.className = 'tbx-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'New badge: ' + b.name);
    ov.innerHTML = '<button class="tbx-x" aria-label="Close">&#10005;</button><div class="tbx-b">' + svg(b) + '</div>' +
      '<div class="tbx-k">' + (first ? 'your first ever badge!' : 'new badge unlocked!') + '</div><h2>' + b.name + '</h2><p>' + b.story + '</p>' +
      (isMember() ? '<a href="badges.html">view badges &nbsp;&rarr;</a>'
                  : '<a class="tbx-join" href="account.html">join free to keep it &nbsp;&rarr;</a><span class="tbx-s">Members keep their badges on every device. No password, ever.</span><a class="tbx-2" href="badges.html">view badges</a>');
    document.body.appendChild(ov);
    requestAnimationFrame(function () { ov.classList.add('on'); });
    confetti(80);
    function close() { ov.classList.remove('on'); setTimeout(function () { ov.remove(); }, 300); document.removeEventListener('keydown', esc); }
    function esc(e) { if (e.key === 'Escape') close(); }
    ov.querySelector('.tbx-x').addEventListener('click', close);
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    document.addEventListener('keydown', esc);
    ov.querySelector('.tbx-x').focus();
  }
  function toast(b) {
    addCss();
    var t = document.createElement('a'); t.className = 'tbx-toast'; t.href = 'badges.html'; t.setAttribute('role', 'status');
    t.innerHTML = svg(b) + '<span><b>badge earned 🏅</b>' + b.name + ' — tap to see your badges</span>';
    document.body.appendChild(t);
    setTimeout(function () { t.classList.add('on'); }, 50);
    setTimeout(function () { t.classList.remove('on'); setTimeout(function () { t.remove(); }, 500); }, 6000);
  }

  // award(id, 'reveal'|'toast'|'silent')
  function award(id, how) {
    var b = BY[id]; if (!b) return false;
    var have = get(); if (have[id]) return false;
    var first = Object.keys(have).length === 0;
    have[id] = new Date().toISOString(); put(have);
    if (how === 'reveal') reveal(b, first); else if (how === 'toast') toast(b);
    if (b.where === 'web') setTimeout(sync, 400);
    return true;
  }

  // ---------- badge code: saves badges online so they follow you ----------
  function code(v) { try { if (v) localStorage.setItem('tnja_badge_code', v); return localStorage.getItem('tnja_badge_code') || ''; } catch (e) { return v || ''; } }
  function online() { return window.TNJA_SB && window.TNJA_SB.ready; }
  function merge(server) {
    var have = get(), fresh = [];
    Object.keys(server || {}).forEach(function (k) { if (BY[k] && !have[k]) { have[k] = server[k]; fresh.push(k); } });
    put(have); return fresh;
  }
  function webIds() { var h = get(); return Object.keys(h).filter(function (k) { return BY[k] && BY[k].where === 'web'; }); }
  var syncing = null;
  function sync() {
    if (!online()) return Promise.resolve(null);
    if (syncing) return syncing;
    syncing = window.TNJA_SB.rpc('badge_sync', { p_code: code() || null, p_badges: webIds() }).then(function (r) {
      code(r.code); merge(r.badges); syncing = null; return r;
    }, function () { syncing = null; return null; });
    return syncing;
  }
  function restore(c) {
    return window.TNJA_SB.rpc('badge_restore', { p_code: c }).then(function (r) {
      if (r && r.error) throw new Error(r.error);
      var mine = webIds(); code(r.code); var fresh = merge(r.badges);
      if (mine.length) sync(); return { code: r.code, fresh: fresh };
    });
  }
  function claim(c) {
    return sync().then(function () { return window.TNJA_SB.rpc('claim_badge', { p_code: code() || null, p_claim: c }); }).then(function (r) {
      if (r && r.error) throw new Error(r.error);
      code(r.code); merge(r.badges);
      var b = BY[r.badge]; if (r['new'] && b) { reveal(b, false); } return r;
    });
  }


  // ---------- one-tap "how easy was that?" (citizenM-style) ----------
  var easyCss = '.tez{position:fixed;left:50%;bottom:18px;z-index:9400;transform:translate(-50%,160%);transition:transform .45s cubic-bezier(.2,1.3,.4,1);background:#2E150B;color:#FFF3D6;border-radius:22px;padding:14px 18px 12px;box-shadow:0 14px 34px rgba(46,21,11,.4);font-family:Arial,sans-serif;text-align:center;width:min(340px,calc(100vw - 28px))}' +
    '.tez.on{transform:translate(-50%,0)}' +
    '.tez b{display:block;font-size:15px;margin-bottom:8px}' +
    '.tez .tf{display:flex;justify-content:space-around;gap:6px}' +
    '.tez .tf button{background:none;border:none;cursor:pointer;font-size:30px;line-height:1;padding:4px 6px;border-radius:12px;transition:transform .15s}' +
    '.tez .tf button:hover,.tez .tf button:focus-visible{transform:scale(1.25);background:rgba(255,255,255,.08)}' +
    '.tez .tf span{display:block;font-size:10.5px;color:#FFD9C2;margin-top:3px;font-weight:700}' +
    '.tez .tx{position:absolute;top:6px;right:10px;background:none;border:none;color:#FFD9C2;font-size:16px;cursor:pointer}' +
    '@media(max-width:699px){body.has-tbar .tez{bottom:84px}}';
  function askEasy(place, question) {
    try { if (localStorage.getItem('tnja_rated_' + place)) return; } catch (e) {}
    if (!document.getElementById('tez-css')) { var st = document.createElement('style'); st.id = 'tez-css'; st.textContent = easyCss; document.head.appendChild(st); }
    var d = document.createElement('div'); d.className = 'tez'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', question);
    var faces = [['😣', 'hard'], ['😐', 'okay'], ['🙂', 'easy'], ['😍', 'so easy']];
    d.innerHTML = '<button class="tx" aria-label="No thanks">&#10005;</button><b>' + question + '</b><div class="tf">' +
      faces.map(function (f, i) { return '<button type="button" data-s="' + (i + 1) + '" aria-label="' + f[1] + '">' + f[0] + '<span>' + f[1] + '</span></button>'; }).join('') + '</div>';
    document.body.appendChild(d);
    setTimeout(function () { d.classList.add('on'); }, 50);
    function close(ms) { setTimeout(function () { d.classList.remove('on'); setTimeout(function () { d.remove(); }, 500); }, ms || 0); }
    d.querySelector('.tx').onclick = function () { try { localStorage.setItem('tnja_rated_' + place, 'skip'); } catch (e) {} close(); };
    d.querySelector('.tf').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return; var sc = +b.dataset.s;
      try { localStorage.setItem('tnja_rated_' + place, String(sc)); } catch (e2) {}
      if (online()) window.TNJA_SB.rpc('rate_easy', { p_place: place, p_score: sc }).catch(function () {});
      d.innerHTML = '<b style="margin:4px 0">' + (sc <= 2 ? 'thanks for telling us — we’re on it 💛' : 'yay! thanks for letting us know 💛') + '</b>';
      close(2200);
    });
    setTimeout(function () { if (d.isConnected) close(); }, 20000);
  }
  window.TNJA_BADGES = { isMember: isMember, list: B, core: CORE, by: BY, get: get, put: put, svg: svg, award: award, reveal: reveal, confetti: confetti, code: code, sync: sync, restore: restore, claim: claim, merge: merge, askEasy: askEasy };


  // ---------- mobile bottom bar with center Enroll (citizenM-style) ----------
  var barCss = '' +
    '.tbar{display:none}' +
    '@media(max-width:699px){' +
    'body.has-tbar{padding-bottom:78px}' +
    '.tbar{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:88;height:64px;background:#2E150B;align-items:stretch;justify-content:space-around;padding:0 6px env(safe-area-inset-bottom);box-shadow:0 -6px 20px rgba(46,21,11,.25);font-family:Arial,sans-serif}' +
    '.tbar a,.tbar button{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;color:#FFD9C2;text-decoration:none;font-size:10.5px;font-weight:700;background:none;border:none;font-family:inherit;cursor:pointer;padding:0}' +
    '.tbar .ti{font-size:19px;line-height:1}' +
    '.tbar a.on{color:#FFC24B}' +
    '.tbar .tenroll{flex:0 0 76px;position:relative}' +
    '.tbar .tenroll span.tdot{position:absolute;top:-22px;width:64px;height:64px;border-radius:50%;background:linear-gradient(135deg,#FF3D8A,#FF6B35 60%,#FFC24B);border:4px solid #2E150B;display:grid;place-items:center;color:#fff;font-weight:900;font-size:12px;letter-spacing:.3px;box-shadow:0 6px 16px rgba(255,61,138,.45)}' +
    '.tbar .tenroll small{margin-top:38px;color:#fff;font-size:10.5px}' +
    'body.has-tbar .juju{bottom:70px}body.has-tbar .jujubub{bottom:162px}' +
    '}' +
    '.tchoose{position:fixed;inset:0;z-index:9500;background:rgba(46,21,11,.8);display:flex;align-items:flex-end;justify-content:center}' +
    '.tchoose .tcbox{background:#FFF7F0;width:100%;max-width:520px;border-radius:26px 26px 0 0;padding:22px 18px calc(22px + env(safe-area-inset-bottom));animation:tcup .35s cubic-bezier(.2,1.2,.4,1);font-family:"Instrument Sans",Arial,sans-serif;position:relative}' +
    '@keyframes tcup{from{transform:translateY(100%)}to{transform:none}}' +
    '.tchoose h3{font-family:"Bricolage Grotesque",Arial,sans-serif;font-weight:800;font-size:26px;color:#2E150B;margin:0}' +
    '.tchoose .tcs{font-family:"Kaushan Script",cursive;color:#E8552E;font-size:19px;margin:0 0 14px}' +
    '.tchoose a.topt{display:flex;gap:12px;align-items:center;text-decoration:none;color:#2E150B;background:#fff;border:3px solid #FFD9C2;border-radius:18px;padding:12px 14px;margin-bottom:10px}' +
    '.tchoose a.topt:hover,.tchoose a.topt:focus-visible{border-color:#FF6B35}' +
    '.tchoose .te{font-size:28px}.tchoose b{display:block;font-size:16px}.tchoose .tsm{font-size:13px;color:#A8562F}' +
    '.tchoose .tx{position:absolute;top:14px;right:16px;background:#FFE9DC;border:2px solid #FFD9C2;border-radius:50%;width:36px;height:36px;color:#E8552E;font-weight:800;cursor:pointer}' +
    '.tchoose .tfoot{text-align:center;font-size:13px;color:#4A2412;margin:6px 0 0}.tchoose .tfoot a{color:#E8552E;font-weight:800}';
  function chooser() {
    var o = document.createElement('div'); o.className = 'tchoose'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.setAttribute('aria-label', 'Choose a program');
    o.innerHTML = '<div class="tcbox"><button class="tx" aria-label="Close">&#10005;</button><h3>let’s do this ✨</h3><p class="tcs">pick your path</p>' +
      '<a class="topt" href="licensure.html"><span class="te">💅</span><span><b>Nail Technology Licensure</b><span class="tsm">the big one — become a licensed nail tech</span></span></a>' +
      '<a class="topt" href="ultimate.html"><span class="te">🎓</span><span><b>Ultimate Nail Tech Workshop</b><span class="tsm">your inside look at TNJA</span></span></a>' +
      '<a class="topt" href="boardprep.html"><span class="te">📝</span><span><b>State Board Prep Program</b><span class="tsm">2 focused weeks to board-ready</span></span></a>' +
      '<p class="tfoot">not sure yet? <a href="faqs.html">read the FAQs</a> or <a href="about.html">talk to us</a></p></div>';
    document.body.appendChild(o);
    function x() { o.remove(); document.removeEventListener('keydown', k); }
    function k(e) { if (e.key === 'Escape') x(); }
    o.querySelector('.tx').onclick = x; o.addEventListener('click', function (e) { if (e.target === o) x(); });
    document.addEventListener('keydown', k); o.querySelector('a.topt').focus();
  }
  function bar() {
    var here = location.pathname.split('/').pop() || 'index.html';
    if (/^(admin|email)\.html$/.test(here) || document.querySelector('.tbar')) return;
    var st = document.createElement('style'); st.textContent = barCss; document.head.appendChild(st);
    var menu = document.getElementById('tnjamenu');
    function item(h, i, t) { return '<a href="' + h + '"' + (here === h ? ' class="on" aria-current="page"' : '') + '><span class="ti">' + i + '</span>' + t + '</a>'; }
    var nav = document.createElement('div'); nav.className = 'tbar'; nav.setAttribute('role', 'navigation'); nav.setAttribute('aria-label', 'Quick links');
    nav.innerHTML = item('index.html', '🏠', 'home') + item('conversation.html', '💬', 'the wall') +
      '<button class="tenroll" type="button" aria-label="Enroll — choose a program"><span class="tdot">ENROLL</span><small>let’s go</small></button>' +
      item('badges.html', '🏅', 'badges') +
      (menu ? '<button type="button" class="tmenu"><span class="ti">☰</span>menu</button>' : item('faqs.html', '❓', 'FAQs'));
    document.body.appendChild(nav); document.body.classList.add('has-tbar');
    nav.querySelector('.tenroll').onclick = chooser;
    var mb = nav.querySelector('.tmenu'); if (mb) mb.onclick = function () { menu.style.display = 'flex'; };
  }
  window.TNJA_BADGES.enroll = chooser;

  // every visit earns "welcome home" (quiet toast, never a takeover)
  function boot() { bar(); sync(); if (!/admin\.html/.test(location.pathname)) setTimeout(function () { window.TNJA_BADGES.award('welcome', 'toast'); }, 5200); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

/* Juju's holiday hats: same calendar as the home page scenes; nothing shows outside the holiday dates. */
(function () {
  var H = {"christmas":"<g transform=\"translate(31 40) rotate(-30)\"><path d=\"M-12 0 C -12 -16, -6 -26, 2 -30 C 9 -22, 12 -10, 12 0 Z\" fill=\"#E8303A\" stroke=\"#2E150B\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><circle cx=\"2\" cy=\"-31\" r=\"5.5\" fill=\"#fff\" stroke=\"#2E150B\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><rect x=\"-15.5\" y=\"-4\" width=\"31\" height=\"9\" rx=\"4.5\" fill=\"#fff\" stroke=\"#2E150B\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/></g>","newyear":"<g transform=\"translate(31 40) rotate(-30)\"><path d=\"M-11 0 L0 -30 L11 0 Z\" fill=\"#FFC24B\" stroke=\"#2E150B\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><path d=\"M-6.5 -12 l11 -5 M-3 -21 l6 -2.6\" stroke=\"#FF3D8A\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"0\" cy=\"-31\" r=\"4.5\" fill=\"#FF3D8A\" stroke=\"#2E150B\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/></g>","valentines":"<g transform=\"translate(30 30) rotate(-18)\"><path d=\"M0 4 C-7 -6 -17 2 0 17 C17 2 7 -6 0 4 Z\" fill=\"#FF3D8A\" stroke=\"#2E150B\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/></g>","easter":"<g><g transform=\"translate(33 38) rotate(-24)\"><ellipse cx=\"0\" cy=\"-16\" rx=\"6.5\" ry=\"17\" fill=\"#fff\" stroke=\"#2E150B\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><ellipse cx=\"0\" cy=\"-15\" rx=\"2.6\" ry=\"11\" fill=\"#F9A8C4\"/></g><g transform=\"translate(67 38) rotate(24)\"><ellipse cx=\"0\" cy=\"-16\" rx=\"6.5\" ry=\"17\" fill=\"#fff\" stroke=\"#2E150B\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><ellipse cx=\"0\" cy=\"-15\" rx=\"2.6\" ry=\"11\" fill=\"#F9A8C4\"/></g></g>","july4":"<g transform=\"translate(31 40) rotate(-30)\"><rect x=\"-9\" y=\"-24\" width=\"18\" height=\"24\" rx=\"2\" fill=\"#fff\" stroke=\"#2E150B\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><path d=\"M-4.5 -24 v24 M0 -24 v24 M4.5 -24 v24\" stroke=\"#D7263D\" stroke-width=\"2.4\"/><rect x=\"-9\" y=\"-7\" width=\"18\" height=\"7\" fill=\"#1F4E9E\" stroke=\"#2E150B\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><circle cx=\"0\" cy=\"-3.5\" r=\"1.6\" fill=\"#fff\"/><rect x=\"-15\" y=\"-2\" width=\"30\" height=\"5\" rx=\"2.5\" fill=\"#fff\" stroke=\"#2E150B\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/></g>","halloween":"<g transform=\"translate(31 40) rotate(-30)\"><path d=\"M-10 0 C -9 -14, -5 -26, -3 -34 C 4 -24, 9 -12, 10 0 Z\" fill=\"#2E150B\" stroke=\"#2E150B\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><rect x=\"-9.5\" y=\"-8\" width=\"19.5\" height=\"5\" fill=\"#8A4FBF\"/><ellipse cx=\"0\" cy=\"1\" rx=\"18\" ry=\"4.6\" fill=\"#2E150B\" stroke=\"#2E150B\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/></g>","thanksgiving":"<g transform=\"translate(31 36) rotate(-40)\"><path d=\"M0 -16 C12 -10 12 8 0 15 C-12 8 -12 -10 0 -16 Z\" fill=\"#E0731A\" stroke=\"#2E150B\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><path d=\"M0 -13 V15 M0 -4 l6 -5 M0 3 l-6 -5\" fill=\"none\" stroke=\"#7A3418\" stroke-width=\"1.8\" stroke-linecap=\"round\"/></g>"};
  var SAY={christmas:'happy holidays from TNJA 🎄',newyear:'happy new year! 🎉',valentines:'xoxo from TNJA 💕',easter:'happy easter! 🐣',july4:'happy 4th! 🎆',halloween:'boo to you! 🎃',thanksgiving:'grateful for you 🍂'};
  function easter(y){var a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),da=((h+l-7*m+114)%31)+1;return new Date(y,mo-1,da);}
  function pick(t){var y=t.getFullYear(),m=t.getMonth()+1,d=t.getDate();
    if(m===12&&d<=25)return'christmas';
    if((m===12&&d>=26)||(m===1&&d<=2))return'newyear';
    if(m===2&&d<=14)return'valentines';
    var diff=Math.round((easter(y)-new Date(y,m-1,d))/864e5);if(diff>=0&&diff<=7)return'easter';
    if(m===7&&d<=4)return'july4';
    if(m===10&&d>=15)return'halloween';
    if(m===11){var tg=1+((4-new Date(y,10,1).getDay()+7)%7)+21;if(d>=tg-10&&d<=tg)return'thanksgiving';}
    return null;}
  function dress(){try{
    var body=document.querySelector('#jujubtn .jbody');if(!body||body.querySelector('.jhat'))return;
    var q=(location.search.match(/[?&]season=([a-z0-9]+)/)||[])[1],id=q?(H[q]?q:null):pick(new Date());if(!id)return;
    /* during a holiday, the holiday hat replaces Juju's everyday outfit of the day */
    [].slice.call(body.children).forEach(function(c){if(c.tagName.toLowerCase()==='g'&&!c.getAttribute('class'))body.removeChild(c);});
    var bub=document.getElementById('jujubub');if(bub&&SAY[id])setTimeout(function(){if(bub.classList.contains('on')&&bub.textContent.indexOf('wish')<0)bub.textContent=SAY[id];},1340);
    var g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class','jhat');g.setAttribute('aria-hidden','true');g.innerHTML=H[id];body.appendChild(g);
  }catch(e){}}
  window.TNJA_JUJU_HATS = { pick: pick, dress: dress };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',dress);else dress();
})();
