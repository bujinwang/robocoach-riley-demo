const fs=require('fs'),read=f=>fs.readFileSync(f,'utf8'),lib='output/node_modules/',font=lib+'@fontsource-variable/dm-sans/',luc=lib+'lucide-static/';
const ico='house calendar-days list-checks messages-square smile sliders-horizontal layout-grid sparkle sparkles arrow-right arrow-left arrow-up-right chevron-down chevron-left chevron-right check circle-check coffee map-pin clock-3 focus sun sunrise pause play book-open scan-line folder-open files clipboard-check heart-handshake message-square-text message-circle pen-line x plus calendar-clock circle-help circle-alert circle-user-round menu search undo-2 list-ordered headset printer download circle-minus user-round users settings-2 bot eye file-text list-filter scan-qr-code inbox upload refresh-cw lock-keyhole contrast type panel-left-close badge-check history send info volume-x arrow-up pencil calendar-check repeat-2 bell'.split(' ');
const defs=ico.map(n=>'<symbol id="i-'+n+'" viewBox="0 0 24 24">'+read(luc+'icons/'+n+'.svg').split(/<svg[^>]*>/)[1].split('</svg>')[0]+'</symbol>').join('');
const woff=fs.readFileSync(font+'files/dm-sans-latin-wght-normal.woff2').toString('base64');
const riley='data:image/svg+xml;base64,'+fs.readFileSync('Riley.svg').toString('base64');
const shots=require('./routes.json');
let html=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><link rel="icon" href="data:,"><title>RoboCoach</title>
<style>@font-face{font-family:DM;src:url(data:font/woff2;base64,${woff});font-weight:100 1000;font-display:swap}${read('app.css')}</style></head>
<body><svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${defs}</defs></svg>
<button class="skip" data-do="skip">Skip to main content</button><div id="shell"></div><dialog aria-labelledby="modalTitle"></dialog><div class="sr" role="status" id="speak"></div>
<script>'use strict'; const avatar='${riley}',illustration=\`${read('desk.svg')}\`,shots=[null,...${JSON.stringify(shots)}];
${read('ui.js')}
${read('review.js')}
${read('events.js')}
</script><!--${(read(font+'LICENSE')+read(luc+'LICENSE')).replaceAll('--','—')}--></body></html>`;
fs.writeFileSync('RoboCoach.html',html)
