// 賀卡：把這棵樹錄成一支 4:5 的影片檔（cardVideo.js），存下來想傳給誰就傳給誰。
// 全程在這個分頁裡完成，沒有伺服器、沒有上傳。照片吊飾和自己選的背景圖都會進影片。
// （12-05 以前還有「連結賀卡」：把佈置編進網址。影片能帶照片和背景、也不用架站，所以拿掉了。）
import { pickMime, recordCardVideo } from './cardVideo.js';

const LIMITS = { to: 24, from: 24, msg: 140 };

/** 「做成賀卡」的小視窗。 */
export function setupCardUI(interaction) {
  const btn = document.getElementById('card-btn');
  const modal = document.getElementById('card-modal');
  if (!btn || !modal) return;
  if (!pickMime()) { btn.hidden = true; return; }   // 這個瀏覽器錄不了影片，就不放這顆
  const $ = (id) => document.getElementById(id);
  const close = () => modal.classList.remove('is-open');
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (interaction.phase !== 'DECORATING') { interaction._showHint('先把樹拉出來、掛點東西，再做成賀卡', 2200); return; }
    modal.classList.add('is-open');
  });
  $('card-close').addEventListener('click', (e) => { e.stopPropagation(); close(); });
  modal.addEventListener('pointerdown', (e) => { if (e.target === modal) close(); });

  const rec = $('video-rec');
  let videoUrl = null;
  const closeRec = () => {
    rec.classList.remove('is-open');
    document.body.classList.remove('card-viewing');
    $('video-rec-stage').replaceChildren();
    if (videoUrl) { URL.revokeObjectURL(videoUrl); videoUrl = null; }
  };
  $('card-video').addEventListener('click', (e) => {
    e.stopPropagation();
    const card = { to: $('card-to').value.trim().slice(0, LIMITS.to), from: $('card-from').value.trim().slice(0, LIMITS.from), msg: $('card-msg').value.trim().slice(0, LIMITS.msg) };
    close();
    const status = $('video-rec-status'), save = $('video-rec-save'), share = $('video-rec-share'), done = $('video-rec-done'), cancel = $('video-rec-cancel');
    save.hidden = share.hidden = done.hidden = true; cancel.hidden = false;
    status.textContent = '正在錄… 0%（請留在這個分頁，切走會停住）';
    document.body.classList.add('card-viewing');
    rec.classList.add('is-open');
    const job = recordCardVideo(interaction, card, {
      stage: $('video-rec-stage'),
      onProgress: (p) => { status.textContent = `正在錄… ${Math.round(p * 100)}%（請留在這個分頁，切走會停住）`; },
    });
    cancel.onclick = (ev) => { ev.stopPropagation(); job.cancel(); };
    job.promise.then(({ blob, ext, seconds }) => {
      videoUrl = URL.createObjectURL(blob);
      const v = document.createElement('video');
      v.src = videoUrl; v.controls = true; v.loop = true; v.muted = true; v.playsInline = true; v.autoplay = true;
      $('video-rec-stage').replaceChildren(v);
      const name = `聖誕賀卡.${ext}`;
      const mb = (blob.size / 1048576).toFixed(1);
      status.textContent = `錄好了：${Math.round(seconds)} 秒、${mb} MB、${ext.toUpperCase()}。沒有聲音。檔案只在你的裝置裡，沒有上傳。不滿意就關閉、改字再錄一次。`;
      save.href = videoUrl; save.download = name; save.hidden = false;
      cancel.hidden = true; done.hidden = false;
      const file = new File([blob], name, { type: blob.type });
      if (navigator.canShare?.({ files: [file] })) {
        share.hidden = false;
        share.onclick = (ev) => { ev.stopPropagation(); navigator.share({ files: [file], title: '給你的聖誕樹' }).catch(() => {}); };
      }
    }).catch((err) => {
      closeRec();
      if (err?.message !== 'cancelled') interaction._showHint('這個瀏覽器沒錄成功，換 Chrome 或 Safari 試試', 3200);
      modal.classList.add('is-open');
    });
  });
  $('video-rec-done').addEventListener('click', (e) => { e.stopPropagation(); closeRec(); modal.classList.add('is-open'); });
}
