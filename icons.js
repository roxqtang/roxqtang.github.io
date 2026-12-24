const apps=['Finder','Preview','Calendar','Notes','Calculator','Settings','Clock'];
const icons={
cow:'<path fill="currentColor" stroke="none" d="M8 5Q4 4 5 1q2 3 7 3t7-3q1 3-3 4 4-1 8 1-1 5-6 4l-.8 5C21 20 18 22 12 22S3 20 6.8 15L6 10Q1 11 0 6q4-2 8-1Z"/>',
wifi:'<path d="M2 8q10-8 20 0M5 12q7-6 14 0M8.5 15.5q3.5-3 7 0" stroke-width="2.5"/><circle cx="12" cy="19" r="1" fill="currentColor"/>',
search:'<circle cx="10.6" cy="10.6" r="7.3"/><path d="m16 16 5 5"/>',
control:'<rect x="3" y="3" width="18" height="7" rx="3.5"/><circle cx="7" cy="6.5" r="1"/><rect x="3" y="14" width="18" height="7" rx="3.5"/><circle cx="17" cy="17.5" r="1"/>',
mail:'<rect x="2" y="5" width="20" height="14" rx="3"/><path d="m3 6 9 8 9-8"/>',
folder:'<path d="M2 6q0-2 2-2h5l3 3h8q2 0 2 2v9q0 2-2 2H4q-2 0-2-2zM3 10h18"/>',
back:'<path d="m15 5-7 7 7 7"/>',forward:'<path d="m9 5 7 7-7 7"/>',
grid:'<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/>',list:'<path d="M3 5h18M3 12h18M3 19h18"/>',
open:'<path d="M13 4h7v7m0-7L9 15m10-1v6H4V5h6"/>',
plus:'<path d="M12 4v16M4 12h16"/>',minus:'<path d="M4 12h16"/>',
download:'<path d="M12 3v13m-5-5 5 5 5-5M4 16v5h16v-5"/>',
send:'<path d="M3 4l19 8-19 8 3-8zM6 12h16"/>',
};
function icon(k){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[k]+'</svg>'}
const range=n=>Array.from({length:n},(_,i)=>i);
function dial(){return '<circle cx="50" cy="50" r="45" fill="#fff"/>'+range(60).map(i=>'<path transform="rotate('+i*6+' 50 50)" d="M50 7v'+(i%5?2:5)+'" stroke="#212125" stroke-width="1.1"/>').join('')+range(12).map(i=>'<text x="'+(50+31*Math.sin(i*Math.PI/6))+'" y="'+(54-31*Math.cos(i*Math.PI/6))+'" font-size="12" font-weight="600" text-anchor="middle">'+(i||12)+'</text>').join('')+'<g stroke="#13151a" stroke-linecap="round" stroke-width="4"><path class="hour" d="M50 50V30"/><path class="minute" d="M50 50V17" stroke-width="3"/><path class="second" d="M50 59V10" stroke="#fe8b15" stroke-width="2"/></g><circle cx="50" cy="50" r="3" fill="#fe8b15"/>'}
function appIcon(name){
let i=apps.indexOf(name),[top,bottom]=[['6ce0ff','0571ea'],['fafcff','ccd6e5'],['fff','eef0f4'],['fff','eee'],['767a81','313239'],['e0e1e5','868891'],['3b3d44','030307']][i],id='g'+name+Math.random().toString(36).slice(2,6);
const face='<path fill="#f5fbff" d="M100 0H69Q56 10 50 23L33 44Q24 59 40 60L53 61Q51 81 59 100H100Z"/><path fill="#ffdf9a" d="M63 18Q53 17 45 5Q41 24 54 26Z"/><path fill="#163861" d="M75 19Q79 8 94 9Q89 24 75 19M100 25Q92 22 85 26C78 29 78 20 68 23C51 29 60 56 77 48C85 44 83 34 100 39ZM75 100Q78 89 89 89T100 74V100Z"/><path fill="#ffb2a8" d="M33 44Q38 36 50 43C60 49 59 64 44 61Q23 60 33 44"/><circle cx="39" cy="49" r="3" fill="#914752"/><g fill="none" stroke="#10284b" stroke-width="5" stroke-linecap="round"><path d="M22 31v10M19 65Q34 79 50 78.25"/><path stroke="white" d="M71 31v10"/></g>';
const preview='<g transform="rotate(10 50 50)"><rect x="16" y="16" width="73" height="58" rx="3" fill="#91c7fb" stroke="#fff" stroke-width="4"/></g><g transform="rotate(-9 50 50)"><image href="assets/meadow.webp" preserveAspectRatio="xMidYMid slice" x="9" y="23" width="70" height="53"/><rect x="8" y="22" width="72" height="55" fill="none" stroke="white" stroke-width="4"/></g><path d="m66 66 19 21" stroke="#263550" stroke-width="10" stroke-linecap="round"/><circle cx="56" cy="55" r="19" fill="#94d3ff88" stroke="#63728a" stroke-width="6"/><circle cx="56" cy="55" r="19" fill="none" stroke="white" stroke-width="3"/>';
const calendar='<text class="dow" x="50" y="29" font-size="23" font-weight="600" text-anchor="middle" fill="#ff3b30"></text><text class="day" x="50" y="85" font-size="65" font-weight="400" text-anchor="middle"></text>';
const note='<path fill="#ffc620" d="M0 0h100v29H0z"/><path stroke="#dbdce0" stroke-width="2" d="M0 45h100M0 62h100M0 79h100"/><path stroke="#ac7a12" stroke-width="2" stroke-dasharray="3 3" d="M0 25h100"/>';
const calc='<rect x="13" y="10" width="74" height="18" rx="4" fill="#282a2e"/><text x="83" y="25" text-anchor="end" font-size="16" fill="white">0</text>'+range(12).map(j=>'<rect x="'+(14+j%4*19)+'" y="'+(35+Math.floor(j/4)*19)+'" width="15" height="15" rx="5" fill="'+(j%4==3?'#ffac15':'#eee')+'"/>').join('');
const gear='<circle cx="50" cy="50" r="44" fill="#45474f" stroke="#ececf0" stroke-width="2"/>'+range(36).map(j=>'<path d="M50 7v10" stroke="#bfc1c7" stroke-width="3.5" transform="rotate('+j*10+' 50 50)"/>').join('')+'<circle cx="50" cy="50" r="29" fill="none" stroke="#111" stroke-width="4"/>'+range(3).map(j=>'<path d="M50 50Q50 32 40 21" fill="none" stroke="#ccc" stroke-width="8" transform="rotate('+j*120+' 50 50)"/>').join('')+'<circle cx="50" cy="50" r="14" fill="#242830" stroke="#ddd" stroke-width="7"/>';
return '<svg class="appicon" aria-hidden="true" viewBox="0 0 100 100"><defs><linearGradient id="'+id+'" x2="0" y2="1"><stop stop-color="#'+top+'"/><stop offset="1" stop-color="#'+bottom+'"/></linearGradient></defs><rect width="100" height="100" fill="url(#'+id+')"/>'+[face,preview,calendar,note,calc,gear,dial()][i]+'</svg>'
}
const roots=['About Me','Resume','Research & Publications']
function folder(name,preview){
let badge=['<circle cx="50" cy="43" r="7"/><path d="M36 63q0-11 14-11t14 11z"/>','<path d="M39 34h15l7 7v23H39z"/><path stroke="#8cdafa" stroke-width="2" d="M44 44h8m-8 6h12m-12 6h12"/>','<path d="M30 44l20-10 20 10-20 10zM38 51v8q12 9 24 0v-8l-12 6zM67 48h2v12h-2z"/>'][roots.indexOf(name)]||'';
const sheet=preview?'<g transform="rotate(-4 50 44)"><rect x="9" y="12" width="82" height="53" rx="2.5" fill="white" stroke="#bdd1df"/><image href="'+preview+'" x="12" y="15" width="76" height="41" preserveAspectRatio="xMidYMin slice"/></g>':''
return '<svg class="folder" viewBox="0 0 100 83" aria-hidden="true"><path fill="#279ee9" stroke="#a4dfff" d="M2 72V11q0-8 8-8h25q4 0 8 5l4 4h43q8 0 8 8v51q0 8-8 8H10q-8 0-8-7Z"/><rect x="6" y="17" width="88" height="39" rx="6" fill="#e7faff"/>'+sheet+'<rect x="2" y="'+(preview?39:20)+'" width="96" height="'+(preview?40:59)+'" rx="7" fill="url(#sky)" stroke="#a5ecff" stroke-width="1.4"/><g fill="#0063ab" opacity=".42">'+badge+'</g></svg>'
}
