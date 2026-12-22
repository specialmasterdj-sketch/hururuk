(function(){
const K='#231815', dir=typeof document==='undefined'?'':document.currentScript.src.replace(/js\/art\.js.*$/,'');
const item=it=>`<img src="${dir}img/menu/${it.id}.jpg" width="600" height="480" loading="lazy" decoding="async" alt="">`;
const top=id=>`<img src="${dir}img/top/${id}.jpg" width="200" height="200" loading="lazy" decoding="async" alt="">`;

const logo=dark=>`<svg class="logo" viewBox="0 0 330 92" role="img" aria-label="HURURUK by KIMCHI"><g fill="none" stroke="#d3231f" stroke-width="5" stroke-linecap="round"><path d="M10 24C22 17 32 17 44 17M4 40C16 34 28 34 40 34M8 56C18 51 26 51 36 51"/></g><text x="46" y="57" font-family="Archivo,'Arial Black',Arial,sans-serif" font-weight="900" font-style="italic" font-size="56" textLength="272" lengthAdjust="spacingAndGlyphs" fill="#d3231f" stroke="#fff" stroke-width="7" paint-order="stroke" stroke-linejoin="round">HURURUK</text><path d="M60 68C120 92 210 78 322 66" fill="none" stroke="${dark?'#fff':K}" stroke-width="6" stroke-linecap="round"/><text x="320" y="89" text-anchor="end" font-family="Archivo,Arial,sans-serif" font-weight="800" font-size="16" fill="${dark?'#fff':K}">by KIMCHI</text></svg>`;
const hot=`<svg class="hot" viewBox="0 0 100 90" aria-hidden="true"><path d="M50 7L94 83H6Z" fill="#ffd100" stroke="#111" stroke-width="7" stroke-linejoin="round"/><g fill="none" stroke="#111" stroke-width="5" stroke-linecap="round"><path d="M31 74H69M38 66C32 59 44 54 38 45M50 66C44 57 56 50 50 39M62 66C56 59 68 54 62 45"/></g></svg>`;
window.ART={item,top,logo,hot};
})();
