/* أدوات الكوتشينة المشتركة */
(function (w) {
  const SUITS = ['♠', '♥', '♦', '♣'];
  const RANKS = ['A','2','3','4','5','6','7','8','9','10','J','Q','K'];
  const RED = { '♥': 1, '♦': 1 };

  function deck(){
    const d = [];
    SUITS.forEach(s => RANKS.forEach((r, i) => d.push({ r: i + 1, s: s })));
    return d;
  }
  function rankName(r){ return RANKS[r - 1]; }
  function isRed(c){ return !!RED[c.s]; }
  function color(c){ return isRed(c) ? 'red' : 'black'; }
  function el(card, opts){
    opts = opts || {};
    const d = document.createElement('div');
    if (!card || opts.back){ d.className = 'card back'; return d; }
    d.className = 'card ' + color(card) + (opts.cls ? ' ' + opts.cls : '');
    const top = document.createElement('div');
    top.className = 'r';
    top.innerHTML = '<span>' + rankName(card.r) + '</span><span>' + card.s + '</span>';
    const mid = document.createElement('div');
    mid.className = 's'; mid.textContent = card.s;
    const bot = document.createElement('div');
    bot.className = 'r b';
    bot.innerHTML = '<span>' + rankName(card.r) + '</span><span>' + card.s + '</span>';
    d.appendChild(top); d.appendChild(mid); d.appendChild(bot);
    if (card.r >= 1) d.dataset.rank = card.r;
    d.dataset.suit = card.s;
    return d;
  }
  w.CARD = { SUITS, RANKS, deck, rankName, isRed, color, el };
})(window);
