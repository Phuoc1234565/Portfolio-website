
const base = '/project-media/tro-ui-demo-day/';
const sources = {
  '720p': base + 'TroTDMU-Demo-Day-Du-720p.mp4',
  '480p': base + 'TroTDMU-Demo-Day-Du-480p.mp4',
};
const path = window.location.pathname.replace(/\/(?:index\.html)?$/, '');
if (path === '/du-an/tro-tdmu') {
  const observer = new MutationObserver(mount);
  observer.observe(document.querySelector('#app') || document.body, {childList:true, subtree:true});
  mount();
  function mount() {
    const video = [...document.querySelectorAll('#app video')].find(node =>
      node.getAttribute('src')?.startsWith(base));
    if (!video || video.dataset.troPlayerEnhanced) return;
    observer.disconnect();
    video.dataset.troPlayerEnhanced = 'true';
    enhance(video);
  }
}

function enhance(video) {
  const fallback = base + 'TroTDMU-Demo-Chi-Tiet.mp4';
  const controls = document.createElement('div');
  controls.className = 'tro-player-controls';
  controls.setAttribute('role', 'group');
  controls.setAttribute('aria-label', 'Điều khiển video TrọTDMU');
  // Fixed, local markup only. Chapter labels from JSON are inserted via textContent.
  controls.innerHTML = `
    <div class="tro-player-strip">
      <div class="tro-player-seek">
        <button type="button" data-seek="-10" aria-label="Lùi 10 giây"><span aria-hidden="true">↶</span> 10 giây</button>
        <button type="button" data-seek="10" aria-label="Tiến 10 giây">10 giây <span aria-hidden="true">↷</span></button>
      </div>
      <details class="tro-player-settings">
        <summary aria-label="Cài đặt chất lượng video" title="Cài đặt chất lượng video"><span class="tro-player-dots" aria-hidden="true">⋯</span><span data-quality-label>720p</span></summary>
        <div class="tro-player-options" role="group" aria-label="Độ phân giải video">
          <span class="tro-player-options-title">Chất lượng video</span>
          <button type="button" aria-pressed="false" data-quality="720p"><strong>720p</strong><span>Rõ nét</span></button>
          <button type="button" aria-pressed="false" data-quality="480p"><strong>480p</strong><span>Tiết kiệm dữ liệu</span></button>
          <span class="tro-player-options-title">Tua video</span>
          <div class="tro-player-seek tro-player-seek-menu">
            <button type="button" data-seek="-10">Lùi 10 giây</button>
            <button type="button" data-seek="10">Tiến 10 giây</button>
          </div>
        </div>
      </details>
    </div>
    <p class="tro-player-status" role="status" aria-live="polite"></p>
    <details class="tro-player-chapters" hidden>
      <summary>Các chương trong video</summary>
      <ol></ol>
    </details>`;
  video.after(controls);
  const settings = controls.querySelector('.tro-player-settings');
  const status = controls.querySelector('.tro-player-status');
  const qualityLabel = controls.querySelector('[data-quality-label]');
  const qualityButtons = [...controls.querySelectorAll('[data-quality]')];
  const chapterPanel = controls.querySelector('.tro-player-chapters');
  let quality = '', changing = false, chapterButtons = [], active = -1;
  const deadline = 13000;

  settings.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !settings.open) return;
    event.stopPropagation();
    closeSettings(true);
  });
  document.addEventListener('pointerdown', event => {
    if (settings.open && !settings.contains(event.target)) closeSettings(false);
  });
  function closeSettings(focus) {
    settings.open = false;
    if (focus) settings.querySelector('summary').focus({preventScroll:true});
  }
  function seekTo(time) {
    if (changing || !Number.isFinite(video.duration)) return;
    video.currentTime = Math.max(0, Math.min(time, video.duration));
  }
  for (const button of controls.querySelectorAll('[data-seek]')) {
    button.addEventListener('click', () => seekTo(video.currentTime + Number(button.dataset.seek)));
  }
  for (const button of qualityButtons) {
    button.addEventListener('click', () => {
      closeSettings(true);
      void selectQuality(button.dataset.quality);
    });
  }

  function load(src, time, rate) {
    const expected = new URL(src, document.baseURI).href;
    return new Promise(resolve => {
      let timer;
      const finish = ok => {
        clearTimeout(timer);
        video.removeEventListener('loadedmetadata', ready);
        video.removeEventListener('error', error);
        resolve(ok);
      };
      const ready = () => {
        if (video.currentSrc !== expected || !Number.isFinite(video.duration)) return;
        try {
          video.currentTime = Math.min(time, video.duration);
          video.playbackRate = rate;
          finish(true);
        } catch { finish(false); }
      };
      const error = () => {
        if (video.currentSrc === expected || video.getAttribute('src') === src) finish(false);
      };
      video.addEventListener('loadedmetadata', ready);
      video.addEventListener('error', error);
      timer = setTimeout(() => finish(false), deadline);
      if (video.getAttribute('src') === src) {
        if (video.readyState >= 1 && video.currentSrc === expected) ready();
        else if (video.error) error();
      } else {
        video.src = src;
        video.load();
      }
    });
  }

  async function selectQuality(requested, initial = false) {
    if (!(requested in sources) || requested === quality || changing) return;
    const snapshot = {
      time: Number.isFinite(video.currentTime) ? video.currentTime : 0,
      playing: !video.paused && !video.ended,
      rate: video.playbackRate,
      muted: video.muted,
      volume: video.volume,
    };
    changing = true;
    controls.dataset.loading = 'true';
    if (!initial) status.textContent = `Đang chuyển sang ${requested}…`;
    const alternate = requested === '720p' ? '480p' : '720p';
    const candidates = [...new Set([requested, quality, alternate, 'original'])];
    let resolved = '';
    for (const candidate of candidates) {
      const src = candidate === 'original' ? fallback : sources[candidate];
      if (!src) continue;
      if (await load(src, snapshot.time, snapshot.rate)) {
        resolved = candidate;
        break;
      }
    }
    quality = resolved;
    qualityLabel.textContent = resolved === 'original' ? 'Gốc' : resolved || '—';
    for (const option of qualityButtons) option.setAttribute('aria-pressed', String(option.dataset.quality === quality));
    video.muted = snapshot.muted;
    try { video.volume = snapshot.volume; } catch { /* Platform-managed volume. */ }
    changing = false;
    delete controls.dataset.loading;
    const message = !resolved ? 'Không tải được video. Bạn có thể thử chọn chất lượng lại.'
      : resolved === requested ? (initial ? '' : `Đã chuyển sang ${resolved}.`)
      : `Không tải được ${requested}. Đang dùng ${resolved === 'original' ? 'video bản trước; mục chương chỉ có ở video mới' : resolved}.`;
    status.textContent = message;
    updateChapterAvailability();
    syncChapter();
    if (resolved && snapshot.playing) {
      video.play().catch(() => {
        status.textContent = [message, 'Bấm Phát để xem tiếp.'].filter(Boolean).join(' ');
      });
    }
  }

  fetch(base + 'chuong-demo.json', {cache:'no-cache'})
    .then(response => response.ok ? response.json() : [])
    .then(records => {
      if (!Array.isArray(records)) return;
      const chapters = records.filter(item => item && Number.isFinite(item.time) && item.time >= 0 &&
        typeof item.title === 'string' && item.title.trim()).sort((a,b) => a.time-b.time)
        .filter((item,index,sorted) => index === 0 || item.time !== sorted[index-1].time).slice(0,60);
      if (!chapters.length) return;
      chapterButtons = chapters.map(({time,title}) => {
        const row = document.createElement('li');
        const button = document.createElement('button');
        button.type = 'button';
        const stamp = document.createElement('span');
        stamp.className = 'tro-player-stamp';
        stamp.textContent = formatTime(time);
        const label = document.createElement('span');
        label.textContent = title.trim();
        button.append(stamp, label);
        button.addEventListener('click', () => seekTo(time));
        row.append(button);
        chapterPanel.querySelector('ol').append(row);
        return {time,button};
      });
      updateChapterAvailability();
      syncChapter();
    }).catch(() => { /* Keep video and seek controls available if chapters are offline. */ });

  function updateChapterAvailability() {
    chapterPanel.hidden = !chapterButtons.length || !quality || quality === 'original';
  }

  function syncChapter() {
    let next = -1;
    for (const [index, entry] of chapterButtons.entries()) {
      if (entry.time > video.currentTime) break;
      next = index;
    }
    if (next === active) return;
    chapterButtons[active]?.button.removeAttribute('aria-current');
    chapterButtons[next]?.button.setAttribute('aria-current', 'true');
    active = next;
  }
  video.addEventListener('timeupdate', syncChapter);
  video.addEventListener('seeked', syncChapter);
  void selectQuality('720p', true);
}

function formatTime(seconds) {
  const rounded = Math.floor(seconds);
  return Math.floor(rounded / 60) + ':' + String(rounded % 60).padStart(2, '0');
}
