const $=id=>document.getElementById(id);
let url=null,duration=0;
function toast(msg){$('toast').textContent=msg;$('toast').classList.add('show');setTimeout(()=>$('toast').classList.remove('show'),2400)}
function fmt(s){if(!Number.isFinite(s))s=0;return `${String(Math.floor(s/60)).padStart(2,'0')}:${String(Math.floor(s%60)).padStart(2,'0')}`}
$('fileInput').addEventListener('change',e=>{
 const file=e.target.files?.[0];if(!file)return;
 if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(file);
 const v=$('video');v.src=url;v.hidden=false;$('placeholder').hidden=true;
 v.onloadedmetadata=()=>{duration=v.duration;$('start').value=0;$('end').value=duration.toFixed(1);$('durationLabel').textContent=fmt(duration);$('time').textContent=`00:00 / ${fmt(duration)}`;$('videoTrack').textContent=file.name;$('videoTrack').classList.add('clip');toast('Video berhasil dimuat')};
});
$('playBtn').onclick=()=>{const v=$('video');if(v.hidden){toast('Impor video terlebih dahulu');return}if(v.paused)v.play();else v.pause()};
$('video').addEventListener('play',()=>$('playBtn').textContent='Ⅱ');
$('video').addEventListener('pause',()=>$('playBtn').textContent='▶');
$('video').addEventListener('timeupdate',()=>{$('time').textContent=`${fmt($('video').currentTime)} / ${fmt(duration)}`});
$('trimBtn').onclick=()=>{const v=$('video');if(v.hidden){toast('Impor video terlebih dahulu');return}let a=Number($('start').value),b=Number($('end').value);if(a<0||b>duration||a>=b){toast('Periksa waktu mulai dan akhir');return}v.currentTime=a;toast(`Rentang potong dipilih: ${a.toFixed(1)}–${b.toFixed(1)} detik. Ekspor potongan belum tersedia.`)};
$('textBtn').onclick=()=>toast('Penambahan teks sedang dikembangkan');
$('audioBtn').onclick=()=>toast('Penambahan audio sedang dikembangkan');
$('fitBtn').onclick=()=>toast('Rasio proyek: 9:16');
$('exportBtn').onclick=()=>toast('Ekspor MP4 belum tersedia pada prototipe ini');
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));