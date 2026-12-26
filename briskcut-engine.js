/* BriskCut Beta — 100% Client-Side Mobile Video Engine
 * Uses standard Web APIs only (Canvas 2D, HTMLVideoElement, Web Audio API, MediaRecorder, IndexedDB).
 * Zero server uploads, zero watermarks, zero external dependencies.
 * shortcut: Export uses real-time MediaRecorder (720p30) for iOS Safari + Android Chrome RAM safety;
 * upgrade to WebCodecs + mp4-muxer when faster-than-realtime 1080p/4K export is needed.
 */
(function (global) {
  'use strict';

  const ASPECT_CONFIG = {
    '9:16': { width: 720, height: 1280, label: '9:16' },
    '1:1':  { width: 720, height: 720,  label: '1:1' },
    '16:9': { width: 1280, height: 720, label: '16:9' }
  };

  const APP_VERSION = 'v0.5';
  const PUBLIC_BETA_URL = 'https://www.omnitoolslab.com/briskcut-beta';
  const IDB_NAME = 'BriskCutDraftsDB';
  const IDB_STORE = 'drafts';
  const IDB_KEY = 'current_project';

  const I18N = {
    it: {
      pageTitle: 'BriskCut Beta — Video Editor Mobile Locale | OmniTools Lab',
      betaBadge: 'Beta',
      settingsLabel: 'Impostazioni',
      menuLang: 'Lingua',
      menuTheme: 'Tema',
      menuGuide: 'Guida rapida',
      themeShortDark: 'Scuro',
      themeShortLight: 'Chiaro',
      installBtn: 'Installa app',
      menuWhatsapp: 'Condividi su WhatsApp',
      waShareMsg: 'Sto provando BriskCut (beta): editor video da telefono 100% locale, gratis e senza watermark. Provalo qui: {url}',
      versionLabel: 'Versione {v}',
      emptyTitle: 'Inizia il montaggio dal telefono',
      emptySub: 'Scegli video dal rullino o registra subito. Tutto resta sul tuo dispositivo.',
      addClipsBtn: 'Aggiungi',
      recordBtn: 'Registra',
      demoBtn: 'Prova con clip demo (3s)',
      demoLoading: 'Creo clip demo...',
      play: 'Riproduci',
      pause: 'Pausa',
      addShort: 'Aggiungi',
      tabTrim: 'Taglia',
      tabClips: 'Clip',
      tabText: 'Testo',
      tabAudio: 'Audio',
      exportBtn: 'Salva video sul telefono',
      disclaimer: 'Elaborazione 100% locale sul dispositivo · Nessun upload su server · I file originali non vengono modificati · L\'utente è responsabile dei contenuti esportati.',
      autosaveReady: 'Bozza protetta in locale',
      autosaveSaved: 'Bozza salvata sul dispositivo',
      autosaveRestored: 'Progetto ripristinato automaticamente dal dispositivo',
      trimIn: 'Inizio',
      trimOut: 'Fine',
      trimDuration: 'Durata',
      setInHere: 'Inizio qui',
      setOutHere: 'Fine qui',
      resetTrim: 'Ripristina',
      noClipHint: 'Aggiungi o registra almeno una clip per usare questo strumento.',
      clipCounter: 'Clip {i} di {n}',
      moveLeft: 'Prima',
      moveRight: 'Dopo',
      fitCover: 'Riempi',
      fitContain: 'Adatta',
      remove: 'Elimina',
      textPlaceholder: 'Scrivi testo sul video...',
      textClear: 'Pulisci',
      posTop: 'Alto',
      posCenter: 'Centro',
      posBottom: 'Basso',
      audioVolume: 'Volume clip',
      muteOn: 'Audio disattivato',
      muteOff: 'Disattiva audio',
      exportTitle: 'Esportazione locale',
      exportSub: 'Rendering sul browser senza watermark. Tieni la schermata attiva.',
      exportCancel: 'Annulla',
      exportDoneTitle: 'Video pronto sul dispositivo',
      exportDoneSub: 'Creato in locale senza watermark. I file originali restano intatti nel rullino.',
      downloadBtn: 'Scarica file sul dispositivo',
      shareBtn: 'Salva nel rullino / Condividi',
      autoDownloadStarted: 'Download avviato sul dispositivo',
      closeBtn: 'Torna all\'editor',
      exportError: 'Impossibile esportare su questo browser. Prova con Safari o Chrome aggiornato.',
      unsupportedVideo: 'Formato video non supportato dal browser.',
      clipDefaultName: 'Clip',
      exportClipProgress: 'Clip {i}/{n} · {pct}%',
      exportFinalizing: 'Finalizzo il file video...',
      formatInfo: 'Formato {fmt} · {res} · 30 fps',
      themeLight: 'Tema chiaro',
      themeDark: 'Tema scuro',
      totalLabel: 'Totale',
      helpTitle: 'Guida rapida BriskCut',
      helpStep1Title: 'Aggiungi o registra video',
      helpStep1Desc: 'Scegli una o più clip dal rullino oppure usa Registra per aprire la fotocamera nativa dello smartphone.',
      helpStep2Title: 'Taglia e ordina le clip',
      helpStep2Desc: 'Trascina le maniglie Inizio/Fine in Taglia, sposta le clip in Clip e cambia formato (9:16, 1:1, 16:9).',
      helpStep3Title: 'Aggiungi testo e regola l\'audio',
      helpStep3Desc: 'Scrivi un titolo in tempo reale sull\'anteprima e silenzia o regola il volume di ogni clip.',
      helpStep4Title: 'Salvataggio sicuro sul telefono',
      helpStep4Desc: 'La bozza si salva automaticamente sul dispositivo (IndexedDB) per evitare perdite accidentali. L\'export salva il video finale sul telefono senza toccare gli originali.',
      helpPrivacy: '100% locale nel browser: nessun file viene mai inviato a server esterni.',
      qrTitle: 'Apri su smartphone',
      qrSub: 'Inquadra il QR Code con la fotocamera del telefono per aprire o installare l\'app.',
      qrLocalNote: 'Sei in anteprima locale: il QR punta all\'indirizzo web di destinazione su omnitoolslab.com.',
      qrCopyBtn: 'Copia link',
      qrCopied: 'Link copiato negli appunti',
      installTitle: 'Installa BriskCut sul telefono',
      installSub: 'Aggiungi l\'icona sulla schermata Home per aprirla a schermo intero come un\'app nativa.',
      installNowBtn: 'Installa ora',
      installAlready: 'Stai già aprendo BriskCut in modalità app (o dentro OmniTools Lab). Per creare un\'icona separata Ciak Indigo sulla Home, copia il link qui sotto, aprilo in Chrome e scegli menu ⋮ → "Aggiungi a schermata Home".',
      installCopyBtn: 'Copia link per Chrome',
      deleteTitle: 'Rimuovere questa clip dal montaggio?',
      deleteClipSub: 'Clip selezionata: {name}',
      deleteSafetyNote: 'Nessun rischio: i video e le foto originali nella galleria del telefono NON vengono mai modificati né cancellati. Potrai comunque annullare subito dopo.',
      deleteCancel: 'Annulla',
      deleteConfirm: 'Rimuovi dal progetto',
      clipRemovedToast: 'Clip rimossa dal montaggio',
      clipRestoredToast: 'Clip ripristinata nel montaggio',
      undoBtn: 'Ripristina',
      installIosLead: 'Su iPhone l\'installazione si fa in 2 tocchi direttamente dalla barra di Safari (non da qui):',
      installIosStep1Title: 'Tocca Condividi in basso su Safari',
      installIosStep1Desc: 'È l\'icona del quadrato con la freccia verso l\'alto nella barra in fondo allo schermo.',
      installIosStep2Title: 'Scegli "Aggiungi alla schermata Home"',
      installIosStep2Desc: 'Scorri il menu, tocca "Aggiungi alla schermata Home" e poi "Aggiungi" in alto a destra.',
      installAndroidLead: 'Il browser non ha ancora attivato il popup automatico. Installa subito dal menu di Chrome:',
      installAndroidStep1Title: 'Apri il menu ⋮ di Chrome',
      installAndroidStep1Desc: 'Tocca i tre puntini in alto a destra nel browser (se sei in un\'app interna, prima scegli "Apri in Chrome").',
      installAndroidStep2Title: 'Tocca "Installa app" o "Aggiungi a schermata Home"',
      installAndroidStep2Desc: 'Conferma "Installa": apparirà l\'icona Ciak Indigo sulla Home del telefono.',
      leaveConfirm: 'Hai un montaggio aperto: la bozza è salvata in locale, ma vuoi uscire comunque?'
    },
    en: {
      pageTitle: 'BriskCut Beta — Local Mobile Video Editor | OmniTools Lab',
      betaBadge: 'Beta',
      settingsLabel: 'Settings',
      menuLang: 'Language',
      menuTheme: 'Theme',
      menuGuide: 'Quick guide',
      themeShortDark: 'Dark',
      themeShortLight: 'Light',
      installBtn: 'Install app',
      menuWhatsapp: 'Share on WhatsApp',
      waShareMsg: 'Trying BriskCut (beta): a 100% on-device mobile video editor with zero uploads and no watermark. Try it here: {url}',
      versionLabel: 'Version {v}',
      emptyTitle: 'Start editing from your phone',
      emptySub: 'Pick clips from your camera roll or record right away. Everything stays on your device.',
      addClipsBtn: 'Add video',
      recordBtn: 'Record',
      demoBtn: 'Try demo clip (3s)',
      demoLoading: 'Creating demo clip...',
      play: 'Play',
      pause: 'Pause',
      addShort: 'Add',
      tabTrim: 'Trim',
      tabClips: 'Clips',
      tabText: 'Text',
      tabAudio: 'Audio',
      exportBtn: 'Save video to phone',
      disclaimer: '100% on-device processing · No server uploads · Original files are never altered · Users are responsible for exported content.',
      autosaveReady: 'Draft protected locally',
      autosaveSaved: 'Draft saved on device',
      autosaveRestored: 'Project automatically restored from device',
      trimIn: 'Start',
      trimOut: 'End',
      trimDuration: 'Length',
      setInHere: 'Start here',
      setOutHere: 'End here',
      resetTrim: 'Reset',
      noClipHint: 'Add or record at least one clip to use this control.',
      clipCounter: 'Clip {i} of {n}',
      moveLeft: 'Earlier',
      moveRight: 'Later',
      fitCover: 'Fill',
      fitContain: 'Fit',
      remove: 'Delete',
      textPlaceholder: 'Type overlay text...',
      textClear: 'Clear',
      posTop: 'Top',
      posCenter: 'Center',
      posBottom: 'Bottom',
      audioVolume: 'Clip volume',
      muteOn: 'Muted',
      muteOff: 'Mute clip',
      exportTitle: 'Local export',
      exportSub: 'Rendering in your browser with zero watermark. Keep screen awake.',
      exportCancel: 'Cancel',
      exportDoneTitle: 'Video ready on device',
      exportDoneSub: 'Created locally with zero watermark. Your original camera roll files stay untouched.',
      downloadBtn: 'Download file to device',
      shareBtn: 'Save to Photos / Share',
      autoDownloadStarted: 'Download started on your device',
      closeBtn: 'Back to editor',
      exportError: 'Could not export in this browser. Try an updated Safari or Chrome.',
      unsupportedVideo: 'Video format not supported by this browser.',
      clipDefaultName: 'Clip',
      exportClipProgress: 'Clip {i}/{n} · {pct}%',
      exportFinalizing: 'Finalizing video file...',
      formatInfo: '{fmt} format · {res} · 30 fps',
      themeLight: 'Light theme',
      themeDark: 'Dark theme',
      totalLabel: 'Total',
      helpTitle: 'BriskCut quick guide',
      helpStep1Title: 'Add or record videos',
      helpStep1Desc: 'Pick one or more clips from your device or tap Record to open your phone\'s native camera.',
      helpStep2Title: 'Trim and arrange clips',
      helpStep2Desc: 'Drag Start/End handles in Trim, reorder clips in Clips, and switch ratio (9:16, 1:1, 16:9).',
      helpStep3Title: 'Add text and adjust audio',
      helpStep3Desc: 'Type a live overlay title on the preview and mute or adjust volume per clip.',
      helpStep4Title: 'Safe saving to your phone',
      helpStep4Desc: 'Your draft auto-saves locally on-device (IndexedDB) to prevent accidental loss. Export saves the final video to your phone without touching originals.',
      helpPrivacy: '100% local in your browser: no file is ever sent to external servers.',
      qrTitle: 'Open on smartphone',
      qrSub: 'Scan the QR code with your phone camera to open or install the app.',
      qrLocalNote: 'Local preview mode: QR points to the target web link on omnitoolslab.com.',
      qrCopyBtn: 'Copy link',
      qrCopied: 'Link copied to clipboard',
      installTitle: 'Install BriskCut on your phone',
      installSub: 'Add the icon to your Home Screen to launch full-screen like a native app.',
      installNowBtn: 'Install now',
      installAlready: 'BriskCut is already open in app mode (or inside OmniTools Lab). To create a separate Indigo Clapper icon on your Home Screen, copy the link below, open it in Chrome and tap ⋮ → "Add to Home screen".',
      installCopyBtn: 'Copy link for Chrome',
      deleteTitle: 'Remove this clip from your project?',
      deleteClipSub: 'Selected clip: {name}',
      deleteSafetyNote: 'Zero risk: original videos and photos in your phone gallery are NEVER altered or deleted. You can also undo right after.',
      deleteCancel: 'Cancel',
      deleteConfirm: 'Remove from project',
      clipRemovedToast: 'Clip removed from project',
      clipRestoredToast: 'Clip restored to project',
      undoBtn: 'Undo',
      installIosLead: 'On iPhone, installation takes 2 taps from Safari\'s bottom bar (not inside this card):',
      installIosStep1Title: 'Tap Share at the bottom of Safari',
      installIosStep1Desc: 'Tap the square-with-up-arrow icon in Safari\'s bottom toolbar.',
      installIosStep2Title: 'Choose "Add to Home Screen"',
      installIosStep2Desc: 'Scroll the menu, tap "Add to Home Screen", then tap "Add" in the top right.',
      installAndroidLead: 'Your browser did not trigger the automatic popup yet. Install right from Chrome\'s menu:',
      installAndroidStep1Title: 'Open Chrome\'s ⋮ menu',
      installAndroidStep1Desc: 'Tap the three dots in the top-right corner (if opened inside another app, choose "Open in Chrome" first).',
      installAndroidStep2Title: 'Tap "Install app" or "Add to Home screen"',
      installAndroidStep2Desc: 'Confirm "Install" to place the Indigo Clapper icon on your Home Screen.',
      leaveConfirm: 'You have an active edit: your draft is auto-saved locally, still leave?'
    }
  };

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) sec = 0;
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    const whole = Math.floor(rem);
    const tenths = Math.floor((rem - whole) * 10);
    return String(mins).padStart(2, '0') + ':' + String(whole).padStart(2, '0') + '.' + tenths;
  }

  function clamp(val, min, max) {
    return Math.min(max, Math.max(min, val));
  }

  function pickSupportedMime() {
    if (typeof MediaRecorder === 'undefined' || !MediaRecorder.isTypeSupported) {
      return { mimeType: '', ext: 'webm', label: 'WEBM' };
    }
    const candidates = [
      { mimeType: 'video/mp4;codecs=avc1.42E01E,mp4a.40.2', ext: 'mp4', label: 'MP4' },
      { mimeType: 'video/mp4;codecs=h264,aac', ext: 'mp4', label: 'MP4' },
      { mimeType: 'video/mp4', ext: 'mp4', label: 'MP4' },
      { mimeType: 'video/webm;codecs=vp9,opus', ext: 'webm', label: 'WebM' },
      { mimeType: 'video/webm;codecs=vp8,opus', ext: 'webm', label: 'WebM' },
      { mimeType: 'video/webm', ext: 'webm', label: 'WebM' }
    ];
    for (let i = 0; i < candidates.length; i++) {
      try {
        if (MediaRecorder.isTypeSupported(candidates[i].mimeType)) {
          return candidates[i];
        }
      } catch (e) { /* continue */ }
    }
    return { mimeType: '', ext: 'webm', label: 'WebM' };
  }

  function getClipTrimmedDuration(clip) {
    return Math.max(0.1, (clip.trimOut || 0) - (clip.trimIn || 0));
  }

  function getTotalDuration(clips) {
    let total = 0;
    for (let i = 0; i < clips.length; i++) {
      total += getClipTrimmedDuration(clips[i]);
    }
    return total;
  }

  function locateGlobalTime(clips, globalTime) {
    if (!clips.length) return { clipIndex: -1, localTime: 0, clipOffset: 0 };
    const total = getTotalDuration(clips);
    const t = clamp(globalTime, 0, total);
    let acc = 0;
    for (let i = 0; i < clips.length; i++) {
      const dur = getClipTrimmedDuration(clips[i]);
      if (t <= acc + dur || i === clips.length - 1) {
        const within = clamp(t - acc, 0, dur);
        return {
          clipIndex: i,
          localTime: (clips[i].trimIn || 0) + within,
          clipOffset: acc
        };
      }
      acc += dur;
    }
    const last = clips[clips.length - 1];
    return { clipIndex: clips.length - 1, localTime: last.trimOut, clipOffset: total - getClipTrimmedDuration(last) };
  }

  // IndexedDB local draft persistence (zero upload, crash-safe)
  function openDraftDb() {
    return new Promise(function (resolve, reject) {
      if (typeof indexedDB === 'undefined') {
        reject(new Error('No IndexedDB'));
        return;
      }
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = function () {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = function () { resolve(req.result); };
      req.onerror = function () { reject(req.error); };
    });
  }

  async function saveDraftToIdb(payload) {
    try {
      const db = await openDraftDb();
      return await new Promise(function (resolve, reject) {
        const tx = db.transaction(IDB_STORE, 'readwrite');
        tx.objectStore(IDB_STORE).put(payload, IDB_KEY);
        tx.oncomplete = function () { db.close(); resolve(true); };
        tx.onerror = function () { db.close(); reject(tx.error); };
      });
    } catch (e) {
      return false;
    }
  }

  async function loadDraftFromIdb() {
    try {
      const db = await openDraftDb();
      return await new Promise(function (resolve, reject) {
        const tx = db.transaction(IDB_STORE, 'readonly');
        const req = tx.objectStore(IDB_STORE).get(IDB_KEY);
        req.onsuccess = function () { db.close(); resolve(req.result || null); };
        req.onerror = function () { db.close(); reject(req.error); };
      });
    } catch (e) {
      return null;
    }
  }

  async function clearDraftIdb() {
    try {
      const db = await openDraftDb();
      return await new Promise(function (resolve) {
        const tx = db.transaction(IDB_STORE, 'readwrite');
        tx.objectStore(IDB_STORE).delete(IDB_KEY);
        tx.oncomplete = function () { db.close(); resolve(true); };
        tx.onerror = function () { db.close(); resolve(false); };
      });
    } catch (e) {
      return false;
    }
  }

  function drawFrameToCanvas(ctx, video, canvasW, canvasH, fitMode, textOverlay) {
    ctx.fillStyle = '#090A0D';
    ctx.fillRect(0, 0, canvasW, canvasH);

    if (video && video.videoWidth > 0 && video.videoHeight > 0) {
      const vw = video.videoWidth;
      const vh = video.videoHeight;
      const scale = fitMode === 'contain'
        ? Math.min(canvasW / vw, canvasH / vh)
        : Math.max(canvasW / vw, canvasH / vh);
      const dw = vw * scale;
      const dh = vh * scale;
      const dx = (canvasW - dw) / 2;
      const dy = (canvasH - dh) / 2;
      ctx.drawImage(video, dx, dy, dw, dh);
    }

    if (textOverlay && textOverlay.content && textOverlay.content.trim()) {
      drawTextOverlay(ctx, canvasW, canvasH, textOverlay);
    }
  }

  function drawTextOverlay(ctx, w, h, overlay) {
    const raw = overlay.content.trim();
    const baseSize = overlay.size === 'sm' ? 0.044 : overlay.size === 'lg' ? 0.072 : 0.056;
    const fontSize = Math.round(Math.min(w, h) * baseSize);
    ctx.save();
    ctx.font = '600 ' + fontSize + 'px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const maxWidth = w * 0.86;
    const words = raw.split(/\s+/);
    const lines = [];
    let current = '';
    for (let i = 0; i < words.length; i++) {
      const test = current ? current + ' ' + words[i] : words[i];
      if (ctx.measureText(test).width > maxWidth && current) {
        lines.push(current);
        current = words[i];
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);

    const lineHeight = Math.round(fontSize * 1.28);
    const blockHeight = lines.length * lineHeight;
    let centerY = h * 0.5;
    if (overlay.position === 'top') centerY = Math.max(h * 0.14, blockHeight / 2 + fontSize * 0.8);
    if (overlay.position === 'bottom') centerY = Math.min(h * 0.84, h - blockHeight / 2 - fontSize * 1.1);

    const startY = centerY - blockHeight / 2 + lineHeight / 2;

    for (let j = 0; j < lines.length; j++) {
      const line = lines[j];
      const y = startY + j * lineHeight;
      const metrics = ctx.measureText(line);
      const padX = Math.round(fontSize * 0.42);
      const padY = Math.round(fontSize * 0.22);
      const boxW = metrics.width + padX * 2;
      const boxH = fontSize + padY * 2;

      if (overlay.style === 'boxed' || overlay.style === 'indigo') {
        ctx.fillStyle = overlay.style === 'indigo' ? 'rgba(79, 70, 229, 0.92)' : 'rgba(15, 17, 21, 0.82)';
        roundRect(ctx, w / 2 - boxW / 2, y - boxH / 2, boxW, boxH, Math.round(fontSize * 0.24));
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.fillText(line, w / 2, y);
      } else if (overlay.style === 'yellow') {
        ctx.lineWidth = Math.max(4, Math.round(fontSize * 0.14));
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.82)';
        ctx.lineJoin = 'round';
        ctx.strokeText(line, w / 2, y);
        ctx.fillStyle = '#FACC15';
        ctx.fillText(line, w / 2, y);
      } else {
        ctx.lineWidth = Math.max(4, Math.round(fontSize * 0.14));
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.78)';
        ctx.lineJoin = 'round';
        ctx.strokeText(line, w / 2, y);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillText(line, w / 2, y);
      }
    }
    ctx.restore();
  }

  function roundRect(ctx, x, y, width, height, radius) {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
  }

  function createVideoElement(url) {
    const v = document.createElement('video');
    v.src = url;
    v.preload = 'auto';
    v.playsInline = true;
    v.setAttribute('playsinline', '');
    v.setAttribute('webkit-playsinline', '');
    v.crossOrigin = 'anonymous';
    return v;
  }

  function loadClipFromFile(file, fallbackName, savedMeta) {
    return new Promise(function (resolve, reject) {
      const url = URL.createObjectURL(file);
      const video = createVideoElement(url);
      let settled = false;

      const cleanupError = function (msg) {
        if (settled) return;
        settled = true;
        URL.revokeObjectURL(url);
        reject(new Error(msg));
      };

      const timer = setTimeout(function () {
        cleanupError('Metadata timeout');
      }, 12000);

      video.addEventListener('error', function () {
        clearTimeout(timer);
        cleanupError('Unsupported video');
      });

      video.addEventListener('loadeddata', function () {
        if (settled) return;
        const finishLoad = function (dur) {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          const safeDur = Number.isFinite(dur) && dur > 0 ? dur : 3.0;
          const thumbUrl = captureThumb(video);
          const meta = savedMeta || {};
          resolve({
            id: meta.id || ('clip_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7)),
            file: file,
            url: url,
            video: video,
            name: meta.name || ((file && file.name) ? file.name.replace(/\.[^.]+$/, '') : (fallbackName || 'Clip')),
            duration: safeDur,
            width: video.videoWidth || 720,
            height: video.videoHeight || 1280,
            trimIn: Number.isFinite(meta.trimIn) ? clamp(meta.trimIn, 0, Math.max(0, safeDur - 0.1)) : 0,
            trimOut: Number.isFinite(meta.trimOut) ? clamp(meta.trimOut, 0.1, safeDur) : safeDur,
            volume: Number.isFinite(meta.volume) ? clamp(meta.volume, 0, 1) : 1,
            muted: Boolean(meta.muted),
            fitMode: meta.fitMode === 'contain' ? 'contain' : 'cover',
            thumbUrl: thumbUrl
          });
        };

        if (Number.isFinite(video.duration) && video.duration > 0 && video.duration !== Infinity) {
          finishLoad(video.duration);
        } else {
          video.currentTime = 1e6;
          video.addEventListener('timeupdate', function onDurationFix() {
            video.removeEventListener('timeupdate', onDurationFix);
            const resolvedDur = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : video.currentTime;
            video.currentTime = 0;
            finishLoad(resolvedDur || 3.0);
          }, { once: true });
        }
      }, { once: true });
    });
  }

  function captureThumb(video) {
    try {
      const c = document.createElement('canvas');
      c.width = 96;
      c.height = 96;
      const ctx = c.getContext('2d');
      const vw = video.videoWidth || 96;
      const vh = video.videoHeight || 96;
      const scale = Math.max(96 / vw, 96 / vh);
      const dw = vw * scale;
      const dh = vh * scale;
      ctx.drawImage(video, (96 - dw) / 2, (96 - dh) / 2, dw, dh);
      return c.toDataURL('image/jpeg', 0.65);
    } catch (e) {
      return '';
    }
  }

  function seekVideo(video, targetSec) {
    return new Promise(function (resolve) {
      const safeTarget = clamp(targetSec, 0, Math.max(0, (video.duration || targetSec) - 0.01));
      if (Math.abs(video.currentTime - safeTarget) < 0.025 && video.readyState >= 2) {
        resolve();
        return;
      }
      let done = false;
      const finish = function () {
        if (done) return;
        done = true;
        resolve();
      };
      const t = setTimeout(finish, 450);
      video.addEventListener('seeked', function () {
        clearTimeout(t);
        finish();
      }, { once: true });
      try {
        video.currentTime = safeTarget;
      } catch (e) {
        clearTimeout(t);
        finish();
      }
    });
  }

  function generateDemoClipFile(variantIndex) {
    return new Promise(function (resolve, reject) {
      const canvas = document.createElement('canvas');
      canvas.width = 540;
      canvas.height = 960;
      const ctx = canvas.getContext('2d');
      const mimeInfo = pickSupportedMime();

      const stream = canvas.captureStream(30);
      let audioCtx = null;
      let osc = null;
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) {
          audioCtx = new AC();
          const dest = audioCtx.createMediaStreamDestination();
          osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = 'sine';
          osc.frequency.value = variantIndex % 2 === 0 ? 392 : 523.25;
          gain.gain.setValueAtTime(0.06, audioCtx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.008, audioCtx.currentTime + 2.8);
          osc.connect(gain);
          gain.connect(dest);
          osc.start();
          dest.stream.getAudioTracks().forEach(function (tr) { stream.addTrack(tr); });
        }
      } catch (e) { /* silent fallback */ }

      let recorder;
      try {
        recorder = mimeInfo.mimeType
          ? new MediaRecorder(stream, { mimeType: mimeInfo.mimeType, videoBitsPerSecond: 2000000 })
          : new MediaRecorder(stream);
      } catch (e) {
        reject(e);
        return;
      }

      const chunks = [];
      recorder.ondataavailable = function (ev) {
        if (ev.data && ev.data.size > 0) chunks.push(ev.data);
      };
      recorder.onstop = function () {
        if (osc) { try { osc.stop(); } catch (e) {} }
        if (audioCtx) { try { audioCtx.close(); } catch (e) {} }
        const blob = new Blob(chunks, { type: recorder.mimeType || mimeInfo.mimeType || 'video/webm' });
        const ext = (blob.type.indexOf('mp4') !== -1) ? 'mp4' : 'webm';
        const file = new File([blob], 'demo-clip-' + (variantIndex + 1) + '.' + ext, { type: blob.type });
        resolve(file);
      };

      const durationMs = 2800;
      const startTs = performance.now();
      const accent = variantIndex % 2 === 0 ? '#6366F1' : '#0EA5E9';
      const bgTop = variantIndex % 2 === 0 ? '#11131A' : '#0F172A';
      const bgBot = variantIndex % 2 === 0 ? '#1E2235' : '#16263A';

      recorder.start(100);

      function renderDemoFrame(now) {
        const elapsed = now - startTs;
        const p = clamp(elapsed / durationMs, 0, 1);

        const grad = ctx.createLinearGradient(0, 0, 0, 960);
        grad.addColorStop(0, bgTop);
        grad.addColorStop(1, bgBot);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 540, 960);

        ctx.strokeStyle = 'rgba(255,255,255,0.07)';
        ctx.lineWidth = 2;
        const offset = (p * 180) % 60;
        for (let y = -60 + offset; y < 960; y += 60) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(540, y);
          ctx.stroke();
        }

        ctx.fillStyle = 'rgba(255,255,255,0.12)';
        roundRect(ctx, 60, 420, 420, 14, 7);
        ctx.fill();
        ctx.fillStyle = accent;
        roundRect(ctx, 60, 420, Math.max(14, 420 * p), 14, 7);
        ctx.fill();

        ctx.fillStyle = '#FFFFFF';
        ctx.font = '600 68px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(formatTime(elapsed / 1000), 270, 340);

        ctx.fillStyle = 'rgba(255,255,255,0.68)';
        ctx.font = '500 26px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
        ctx.fillText('DEMO CLIP #' + (variantIndex + 1), 270, 495);

        if (elapsed < durationMs) {
          requestAnimationFrame(renderDemoFrame);
        } else {
          recorder.stop();
        }
      }
      requestAnimationFrame(renderDemoFrame);
    });
  }

  function BriskCutApp() {
    this.state = {
      lang: 'it',
      theme: 'dark',
      aspect: '9:16',
      clips: [],
      selectedIndex: -1,
      activeTab: 'trim',
      isPlaying: false,
      globalTime: 0,
      text: {
        content: '',
        size: 'md',
        position: 'bottom',
        style: 'clean'
      },
      exporting: false,
      exportCancelled: false,
      exportedBlob: null,
      exportedUrl: '',
      exportedExt: 'mp4',
      demoCount: 0,
      deferredInstallPrompt: null,
      pendingDeleteIndex: -1,
      lastDeleted: null
    };

    this.rafId = null;
    this.audioCtx = null;
    this.audioSourceMap = new WeakMap();
    this.exportRecorder = null;
    this.saveDraftTimer = null;
    this.undoCleanupTimer = null;
    this.dom = {};
  }

  BriskCutApp.prototype.t = function (key, vars) {
    const dict = I18N[this.state.lang] || I18N.it;
    let str = dict[key] || I18N.it[key] || key;
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        str = str.replace('{' + k + '}', vars[k]);
      });
    }
    return str;
  };

  BriskCutApp.prototype.init = function () {
    this.cacheDom();
    this.loadPreferences();
    this.bindEvents();
    this.applyTheme();
    this.applyLanguage();
    this.preloadQrCode();
    this.resizePreviewCanvas();
    this.renderAll();
    this.restoreLocalDraft();
  };

  BriskCutApp.prototype.preloadQrCode = function () {
    const target = this.getShareTargetUrl();
    this.dom.qrUrlText.textContent = target.url;
    this.dom.qrCodeImg.src = 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&margin=4&data=' + encodeURIComponent(target.url);
    this.dom.qrLocalNote.hidden = !target.isLocal;
  };

  BriskCutApp.prototype.cacheDom = function () {
    const $ = function (id) { return document.getElementById(id); };
    this.dom = {
      html: document.documentElement,
      fileInput: $('fileInput'),
      cameraInput: $('cameraInput'),
      helpBtn: $('helpBtn'),
      qrBtn: $('qrBtn'),
      settingsBtn: $('settingsBtn'),
      settingsMenu: $('settingsMenu'),
      langBtn: $('langBtn'),
      langPill: $('langPill'),
      themeBtn: $('themeBtn'),
      themePill: $('themePill'),
      installBtn: $('installBtn'),
      waShareBtn: $('waShareBtn'),
      versionBadge: $('versionBadge'),
      menuVersionLabel: $('menuVersionLabel'),
      stageWrap: $('stageWrap'),
      canvasShell: $('canvasShell'),
      canvas: $('previewCanvas'),
      emptyState: $('emptyState'),
      emptyAddBtn: $('emptyAddBtn'),
      emptyRecordBtn: $('emptyRecordBtn'),
      demoBtn: $('demoBtn'),
      stageHud: $('stageHud'),
      playPauseBtn: $('playPauseBtn'),
      playIcon: $('playIcon'),
      pauseIcon: $('pauseIcon'),
      timeReadout: $('timeReadout'),
      aspectBtn: $('aspectBtn'),
      aspectText: $('aspectText'),
      autosaveStatus: $('autosaveStatus'),
      timelineTrack: $('timelineTrack'),
      timelineScrub: $('timelineScrub'),
      playhead: $('playhead'),
      timelineTotal: $('timelineTotal'),
      drawerBody: $('drawerBody'),
      tabBtns: document.querySelectorAll('[data-tab]'),
      exportTrigger: $('exportTrigger'),
      exportModal: $('exportModal'),
      exportWorking: $('exportWorking'),
      exportDone: $('exportDone'),
      exportProgressFill: $('exportProgressFill'),
      exportStatusText: $('exportStatusText'),
      exportFormatMeta: $('exportFormatMeta'),
      exportCancelBtn: $('exportCancelBtn'),
      exportPreviewVideo: $('exportPreviewVideo'),
      exportDownloadBtn: $('exportDownloadBtn'),
      exportShareBtn: $('exportShareBtn'),
      exportCloseBtn: $('exportCloseBtn'),
      helpModal: $('helpModal'),
      helpCloseTop: $('helpCloseTop'),
      helpCloseBtn: $('helpCloseBtn'),
      qrModal: $('qrModal'),
      qrCloseTop: $('qrCloseTop'),
      qrCloseBtn: $('qrCloseBtn'),
      qrCodeImg: $('qrCodeImg'),
      qrUrlText: $('qrUrlText'),
      qrLocalNote: $('qrLocalNote'),
      qrCopyBtn: $('qrCopyBtn'),
      installModal: $('installModal'),
      installCloseTop: $('installCloseTop'),
      installCloseBtn: $('installCloseBtn'),
      installAlreadyNote: $('installAlreadyNote'),
      installCopyLinkBtn: $('installCopyLinkBtn'),
      installPromptWrap: $('installPromptWrap'),
      installNativeBtn: $('installNativeBtn'),
      installStepsIos: $('installStepsIos'),
      installStepsAndroid: $('installStepsAndroid'),
      confirmDeleteModal: $('confirmDeleteModal'),
      deleteCloseTop: $('deleteCloseTop'),
      deleteClipName: $('deleteClipName'),
      deleteCancelBtn: $('deleteCancelBtn'),
      deleteConfirmBtn: $('deleteConfirmBtn'),
      toast: $('toast'),
      toastText: $('toastText'),
      toastUndoBtn: $('toastUndoBtn')
    };
    this.ctx = this.dom.canvas.getContext('2d');
  };

  BriskCutApp.prototype.loadPreferences = function () {
    try {
      const savedLang = localStorage.getItem('briskcut_lang');
      if (savedLang === 'it' || savedLang === 'en') {
        this.state.lang = savedLang;
      } else if ((navigator.language || '').toLowerCase().indexOf('en') === 0) {
        this.state.lang = 'en';
      }
      const savedTheme = localStorage.getItem('briskcut_theme');
      if (savedTheme === 'light' || savedTheme === 'dark') {
        this.state.theme = savedTheme;
      }
    } catch (e) { /* ignore storage errors */ }
  };

  BriskCutApp.prototype.getShareTargetUrl = function () {
    const isLocal = location.hostname === 'localhost' || location.hostname === '127.0.0.1' || location.protocol === 'file:';
    return {
      url: isLocal ? PUBLIC_BETA_URL : (location.origin + location.pathname),
      isLocal: isLocal
    };
  };

  BriskCutApp.prototype.bindEvents = function () {
    const self = this;

    // Pick up early beforeinstallprompt captured in <head> before DOMContentLoaded
    if (window.__briskcutDeferredPrompt) {
      this.state.deferredInstallPrompt = window.__briskcutDeferredPrompt;
    }
    window.addEventListener('briskcut:installready', function () {
      if (window.__briskcutDeferredPrompt) {
        self.state.deferredInstallPrompt = window.__briskcutDeferredPrompt;
      }
    });
    window.addEventListener('beforeinstallprompt', function (ev) {
      ev.preventDefault();
      self.state.deferredInstallPrompt = ev;
      window.__briskcutDeferredPrompt = ev;
    });

    // Guard against accidental tab close while editing
    window.addEventListener('beforeunload', function (ev) {
      if (self.state.clips.length > 0 && !self.state.exportedBlob) {
        ev.preventDefault();
        ev.returnValue = self.t('leaveConfirm');
      }
    });

    const closeSettingsMenu = function () {
      self.dom.settingsMenu.hidden = true;
      self.dom.settingsBtn.setAttribute('aria-expanded', 'false');
    };

    this.dom.settingsBtn.addEventListener('click', function (ev) {
      ev.stopPropagation();
      const willOpen = self.dom.settingsMenu.hidden;
      self.dom.settingsMenu.hidden = !willOpen;
      self.dom.settingsBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    });

    document.addEventListener('click', function (ev) {
      if (!self.dom.settingsMenu.hidden && !self.dom.settingsMenu.contains(ev.target) && ev.target !== self.dom.settingsBtn) {
        closeSettingsMenu();
      }
    });

    this.dom.langBtn.addEventListener('click', function () {
      self.state.lang = self.state.lang === 'it' ? 'en' : 'it';
      try { localStorage.setItem('briskcut_lang', self.state.lang); } catch (e) {}
      self.applyLanguage();
      self.renderAll();
    });

    this.dom.themeBtn.addEventListener('click', function () {
      self.state.theme = self.state.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('briskcut_theme', self.state.theme); } catch (e) {}
      self.applyTheme();
      self.applyLanguage();
    });

    // Help (?) sheet
    this.dom.helpBtn.addEventListener('click', function () { closeSettingsMenu(); self.dom.helpModal.hidden = false; });
    this.dom.helpCloseTop.addEventListener('click', function () { self.dom.helpModal.hidden = true; });
    this.dom.helpCloseBtn.addEventListener('click', function () { self.dom.helpModal.hidden = true; });
    this.dom.helpModal.addEventListener('click', function (ev) {
      if (ev.target === self.dom.helpModal) self.dom.helpModal.hidden = true;
    });

    // QR sheet
    this.dom.qrBtn.addEventListener('click', function () {
      closeSettingsMenu();
      self.preloadQrCode();
      self.dom.qrModal.hidden = false;
    });
    this.dom.qrCloseTop.addEventListener('click', function () { self.dom.qrModal.hidden = true; });
    this.dom.qrCloseBtn.addEventListener('click', function () { self.dom.qrModal.hidden = true; });
    this.dom.qrModal.addEventListener('click', function (ev) {
      if (ev.target === self.dom.qrModal) self.dom.qrModal.hidden = true;
    });
    this.dom.qrCopyBtn.addEventListener('click', function () {
      const target = self.getShareTargetUrl();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(target.url).then(function () {
          self.showToast(self.t('qrCopied'));
        }).catch(function () {});
      }
    });

    // Install PWA: trigger native OS install directly if ready, otherwise show single-platform steps
    this.dom.installBtn.addEventListener('click', async function () {
      closeSettingsMenu();
      const promptEv = self.state.deferredInstallPrompt || window.__briskcutDeferredPrompt;
      if (promptEv) {
        promptEv.prompt();
        try { await promptEv.userChoice; } catch (e) {}
        self.state.deferredInstallPrompt = null;
        window.__briskcutDeferredPrompt = null;
        return;
      }

      const isStandalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
      const ua = navigator.userAgent || '';
      const isIos = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

      self.dom.installAlreadyNote.hidden = !isStandalone;
      self.dom.installPromptWrap.hidden = true;
      self.dom.installStepsIos.hidden = isStandalone || !isIos;
      self.dom.installStepsAndroid.hidden = isStandalone || isIos;
      self.dom.installModal.hidden = false;
    });
    this.dom.installCloseTop.addEventListener('click', function () { self.dom.installModal.hidden = true; });
    this.dom.installCloseBtn.addEventListener('click', function () { self.dom.installModal.hidden = true; });
    this.dom.installModal.addEventListener('click', function (ev) {
      if (ev.target === self.dom.installModal) self.dom.installModal.hidden = true;
    });
    this.dom.installNativeBtn.addEventListener('click', async function () {
      const promptEv = self.state.deferredInstallPrompt || window.__briskcutDeferredPrompt;
      if (!promptEv) return;
      promptEv.prompt();
      try { await promptEv.userChoice; } catch (e) {}
      self.state.deferredInstallPrompt = null;
      window.__briskcutDeferredPrompt = null;
      self.dom.installPromptWrap.hidden = true;
      self.dom.installModal.hidden = true;
    });

    this.dom.installCopyLinkBtn.addEventListener('click', function () {
      const target = self.getShareTargetUrl();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(target.url).then(function () {
          self.showToast(self.t('qrCopied'));
        }).catch(function () {});
      }
    });

    // WhatsApp share inside Settings menu
    this.dom.waShareBtn.addEventListener('click', function () {
      closeSettingsMenu();
      const target = self.getShareTargetUrl();
      const text = self.t('waShareMsg', { url: target.url });
      const waUrl = 'https://wa.me/?text=' + encodeURIComponent(text);
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });

    // Safe delete confirmation modal + Undo handler
    const closeDeleteModal = function () {
      self.state.pendingDeleteIndex = -1;
      self.dom.confirmDeleteModal.hidden = true;
    };
    this.dom.deleteCloseTop.addEventListener('click', closeDeleteModal);
    this.dom.deleteCancelBtn.addEventListener('click', closeDeleteModal);
    this.dom.confirmDeleteModal.addEventListener('click', function (ev) {
      if (ev.target === self.dom.confirmDeleteModal) closeDeleteModal();
    });
    this.dom.deleteConfirmBtn.addEventListener('click', function () {
      const targetIdx = self.state.pendingDeleteIndex;
      closeDeleteModal();
      if (targetIdx >= 0 && targetIdx < self.state.clips.length) {
        self.executeClipRemoveWithUndo(targetIdx);
      }
    });
    this.dom.toastUndoBtn.addEventListener('click', function () {
      self.restoreLastDeletedClip();
    });

    // File & native camera inputs
    this.dom.emptyAddBtn.addEventListener('click', function () { self.dom.fileInput.click(); });
    this.dom.emptyRecordBtn.addEventListener('click', function () { self.dom.cameraInput.click(); });

    this.dom.fileInput.addEventListener('change', function (ev) {
      const files = Array.from(ev.target.files || []);
      ev.target.value = '';
      if (files.length) self.addFiles(files);
    });

    this.dom.cameraInput.addEventListener('change', function (ev) {
      const files = Array.from(ev.target.files || []);
      ev.target.value = '';
      if (files.length) self.addFiles(files);
    });

    this.dom.demoBtn.addEventListener('click', function () { self.handleAddDemoClip(); });
    this.dom.playPauseBtn.addEventListener('click', function () { self.togglePlay(); });

    this.dom.canvas.addEventListener('click', function () {
      if (self.state.clips.length) self.togglePlay();
    });

    this.dom.aspectBtn.addEventListener('click', function () {
      const order = ['9:16', '1:1', '16:9'];
      const nextIdx = (order.indexOf(self.state.aspect) + 1) % order.length;
      self.state.aspect = order[nextIdx];
      self.resizePreviewCanvas();
      self.renderFrameNow();
      self.renderHud();
      self.scheduleDraftSave();
    });

    this.dom.tabBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        self.state.activeTab = btn.getAttribute('data-tab');
        self.renderTabs();
        self.renderDrawer();
      });
    });

    // Timeline scrubbing
    let scrubbing = false;
    const scrubToClientX = function (clientX) {
      const total = getTotalDuration(self.state.clips);
      if (!total) return;
      const rect = self.dom.timelineScrub.getBoundingClientRect();
      const ratio = clamp((clientX - rect.left) / Math.max(1, rect.width), 0, 1);
      self.seekGlobal(ratio * total);
    };

    this.dom.timelineScrub.addEventListener('pointerdown', function (ev) {
      if (!self.state.clips.length) return;
      scrubbing = true;
      self.pause();
      try { self.dom.timelineScrub.setPointerCapture(ev.pointerId); } catch (e) {}
      scrubToClientX(ev.clientX);
    });
    this.dom.timelineScrub.addEventListener('pointermove', function (ev) {
      if (!scrubbing) return;
      scrubToClientX(ev.clientX);
    });
    this.dom.timelineScrub.addEventListener('pointerup', function () { scrubbing = false; });
    this.dom.timelineScrub.addEventListener('pointercancel', function () { scrubbing = false; });

    // Export modal triggers
    this.dom.exportTrigger.addEventListener('click', function () {
      if (!self.state.clips.length || self.state.exporting) return;
      self.startExport();
    });
    this.dom.exportCancelBtn.addEventListener('click', function () { self.cancelExport(); });
    this.dom.exportCloseBtn.addEventListener('click', function () { self.closeExportModal(); });
    this.dom.exportDownloadBtn.addEventListener('click', function () { self.downloadExported(); });
    this.dom.exportShareBtn.addEventListener('click', function () { self.shareExported(); });

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') {
        closeSettingsMenu();
        self.dom.helpModal.hidden = true;
        self.dom.qrModal.hidden = true;
        self.dom.installModal.hidden = true;
        self.dom.confirmDeleteModal.hidden = true;
      }
      if (ev.target && (ev.target.tagName === 'INPUT' || ev.target.tagName === 'TEXTAREA')) return;
      if (ev.code === 'Space' && self.state.clips.length && !self.state.exporting) {
        ev.preventDefault();
        self.togglePlay();
      }
    });

    window.addEventListener('resize', function () {
      self.resizePreviewCanvas();
      self.renderFrameNow();
    });
  };

  BriskCutApp.prototype.scheduleDraftSave = function () {
    const self = this;
    clearTimeout(this.saveDraftTimer);
    if (!this.state.clips.length) {
      clearDraftIdb();
      this.dom.autosaveStatus.textContent = this.t('autosaveReady');
      return;
    }
    this.saveDraftTimer = setTimeout(async function () {
      const payload = {
        savedAt: Date.now(),
        aspect: self.state.aspect,
        text: Object.assign({}, self.state.text),
        clips: self.state.clips.map(function (c) {
          return {
            id: c.id,
            name: c.name,
            file: c.file,
            trimIn: c.trimIn,
            trimOut: c.trimOut,
            volume: c.volume,
            muted: c.muted,
            fitMode: c.fitMode
          };
        })
      };
      const ok = await saveDraftToIdb(payload);
      if (ok) {
        self.dom.autosaveStatus.textContent = self.t('autosaveSaved');
      }
    }, 350);
  };

  BriskCutApp.prototype.restoreLocalDraft = async function () {
    const draft = await loadDraftFromIdb();
    if (!draft || !Array.isArray(draft.clips) || !draft.clips.length) return;

    if (draft.aspect && ASPECT_CONFIG[draft.aspect]) {
      this.state.aspect = draft.aspect;
    }
    if (draft.text) {
      this.state.text = Object.assign(this.state.text, draft.text);
    }

    const restored = [];
    for (let i = 0; i < draft.clips.length; i++) {
      const item = draft.clips[i];
      if (!item || !item.file) continue;
      try {
        const clip = await loadClipFromFile(item.file, item.name, item);
        restored.push(clip);
      } catch (e) { /* skip unreadable blob */ }
    }

    if (restored.length) {
      this.state.clips = restored;
      this.state.selectedIndex = 0;
      this.resizePreviewCanvas();
      await this.seekGlobal(0);
      this.renderAll();
      this.dom.autosaveStatus.textContent = this.t('autosaveSaved');
      this.showToast(this.t('autosaveRestored'));
    }
  };

  BriskCutApp.prototype.applyTheme = function () {
    this.dom.html.setAttribute('data-theme', this.state.theme);
  };

  BriskCutApp.prototype.applyLanguage = function () {
    const self = this;
    this.dom.html.setAttribute('lang', this.state.lang);
    document.title = this.t('pageTitle');
    this.dom.settingsBtn.setAttribute('aria-label', this.t('settingsLabel'));
    this.dom.langPill.textContent = this.state.lang.toUpperCase();
    this.dom.themePill.textContent = this.state.theme === 'dark' ? this.t('themeShortDark') : this.t('themeShortLight');
    if (this.dom.versionBadge) this.dom.versionBadge.textContent = this.t('betaBadge') + ' ' + APP_VERSION;
    if (this.dom.menuVersionLabel) this.dom.menuVersionLabel.textContent = 'BriskCut ' + this.t('betaBadge') + ' ' + APP_VERSION;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      el.textContent = self.t(key);
    });
  };

  BriskCutApp.prototype.showToast = function (msg, options) {
    const opts = options || {};
    const el = this.dom.toast;
    this.dom.toastText.textContent = msg;
    const showUndo = Boolean(opts.undo);
    this.dom.toastUndoBtn.hidden = !showUndo;
    el.classList.toggle('has-action', showUndo);
    el.classList.add('is-visible');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(function () {
      el.classList.remove('is-visible');
      el.classList.remove('has-action');
    }, opts.duration || 3200);
  };

  BriskCutApp.prototype.requestDeleteClip = function (idx) {
    const clip = this.state.clips[idx];
    if (!clip) return;
    this.pause();
    this.state.pendingDeleteIndex = idx;
    this.dom.deleteClipName.textContent = this.t('deleteClipSub', { name: '#' + (idx + 1) + ' · ' + clip.name });
    this.dom.confirmDeleteModal.hidden = false;
  };

  BriskCutApp.prototype.executeClipRemoveWithUndo = function (idx) {
    const self = this;
    this.pause();

    // Release any older undo buffer before storing the new one
    if (this.state.lastDeleted && this.state.lastDeleted.clip && this.state.lastDeleted.clip.url) {
      URL.revokeObjectURL(this.state.lastDeleted.clip.url);
    }
    clearTimeout(this.undoCleanupTimer);

    const removed = this.state.clips.splice(idx, 1)[0];
    if (!removed) return;

    this.state.lastDeleted = { clip: removed, index: idx };

    if (this.state.clips.length === 0) {
      this.state.selectedIndex = -1;
      this.state.globalTime = 0;
    } else {
      this.state.selectedIndex = clamp(idx, 0, this.state.clips.length - 1);
      this.state.globalTime = 0;
    }

    this.scheduleDraftSave();
    this.renderAll();
    if (this.state.clips.length) this.seekGlobal(0);

    this.showToast(this.t('clipRemovedToast'), { undo: true, duration: 8500 });

    this.undoCleanupTimer = setTimeout(function () {
      if (self.state.lastDeleted && self.state.lastDeleted.clip === removed) {
        if (removed.url) URL.revokeObjectURL(removed.url);
        self.state.lastDeleted = null;
      }
    }, 9000);
  };

  BriskCutApp.prototype.restoreLastDeletedClip = function () {
    const entry = this.state.lastDeleted;
    if (!entry || !entry.clip) return;
    clearTimeout(this.undoCleanupTimer);
    this.state.lastDeleted = null;

    const insertAt = clamp(entry.index, 0, this.state.clips.length);
    this.state.clips.splice(insertAt, 0, entry.clip);
    this.state.selectedIndex = insertAt;
    this.scheduleDraftSave();
    this.renderAll();
    this.seekGlobal(0);
    this.showToast(this.t('clipRestoredToast'), { undo: false, duration: 2400 });
  };

  BriskCutApp.prototype.resizePreviewCanvas = function () {
    const cfg = ASPECT_CONFIG[this.state.aspect];
    const canvas = this.dom.canvas;
    const previewScale = 0.6;
    canvas.width = Math.round(cfg.width * previewScale);
    canvas.height = Math.round(cfg.height * previewScale);
    this.dom.canvasShell.style.aspectRatio = cfg.width + ' / ' + cfg.height;
  };

  BriskCutApp.prototype.addFiles = async function (files) {
    this.pause();
    for (let i = 0; i < files.length; i++) {
      try {
        const clip = await loadClipFromFile(files[i], this.t('clipDefaultName') + ' ' + (this.state.clips.length + 1));
        this.state.clips.push(clip);
        this.state.selectedIndex = this.state.clips.length - 1;
      } catch (e) {
        this.showToast(this.t('unsupportedVideo'));
      }
    }
    if (this.state.clips.length) {
      await this.seekGlobal(this.state.globalTime);
      this.scheduleDraftSave();
    }
    this.renderAll();
  };

  BriskCutApp.prototype.handleAddDemoClip = async function () {
    const btn = this.dom.demoBtn;
    if (btn.disabled) return;
    btn.disabled = true;
    btn.textContent = this.t('demoLoading');
    try {
      const file = await generateDemoClipFile(this.state.demoCount);
      this.state.demoCount += 1;
      await this.addFiles([file]);
    } catch (e) {
      this.showToast(this.t('unsupportedVideo'));
    } finally {
      btn.disabled = false;
      btn.textContent = this.t('demoBtn');
    }
  };

  BriskCutApp.prototype.getSelectedClip = function () {
    if (this.state.selectedIndex < 0 || this.state.selectedIndex >= this.state.clips.length) return null;
    return this.state.clips[this.state.selectedIndex];
  };

  BriskCutApp.prototype.seekGlobal = async function (targetSec) {
    const total = getTotalDuration(this.state.clips);
    this.state.globalTime = clamp(targetSec, 0, total);
    const loc = locateGlobalTime(this.state.clips, this.state.globalTime);
    if (loc.clipIndex >= 0) {
      const clip = this.state.clips[loc.clipIndex];
      await seekVideo(clip.video, loc.localTime);
      this.renderFrameForClip(clip);
    } else {
      this.ctx.clearRect(0, 0, this.dom.canvas.width, this.dom.canvas.height);
    }
    this.renderHud();
    this.renderPlayhead();
  };

  BriskCutApp.prototype.renderFrameForClip = function (clip) {
    if (!clip) return;
    drawFrameToCanvas(
      this.ctx,
      clip.video,
      this.dom.canvas.width,
      this.dom.canvas.height,
      clip.fitMode,
      this.state.text
    );
  };

  BriskCutApp.prototype.renderFrameNow = function () {
    const loc = locateGlobalTime(this.state.clips, this.state.globalTime);
    if (loc.clipIndex >= 0) {
      this.renderFrameForClip(this.state.clips[loc.clipIndex]);
    }
  };

  BriskCutApp.prototype.togglePlay = function () {
    if (!this.state.clips.length) return;
    if (this.state.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  };

  BriskCutApp.prototype.play = async function () {
    if (!this.state.clips.length) return;
    const total = getTotalDuration(this.state.clips);
    if (this.state.globalTime >= total - 0.05) {
      this.state.globalTime = 0;
    }

    this.state.isPlaying = true;
    this.renderHud();

    const loc = locateGlobalTime(this.state.clips, this.state.globalTime);
    await this.startClipPlayback(loc.clipIndex, loc.localTime);
  };

  BriskCutApp.prototype.startClipPlayback = async function (clipIndex, localTime) {
    if (!this.state.isPlaying || clipIndex < 0 || clipIndex >= this.state.clips.length) {
      this.pause();
      return;
    }

    this.state.clips.forEach(function (c, idx) {
      if (idx !== clipIndex && !c.video.paused) c.video.pause();
    });

    const clip = this.state.clips[clipIndex];
    clip.video.muted = clip.muted;
    clip.video.volume = clip.muted ? 0 : clip.volume;
    await seekVideo(clip.video, localTime);
    if (!this.state.isPlaying) return;

    try {
      await clip.video.play();
    } catch (e) {
      clip.video.muted = true;
      try { await clip.video.play(); } catch (err) { this.pause(); return; }
    }

    const self = this;
    const clipOffset = locateGlobalTime(this.state.clips, this.state.globalTime).clipOffset;

    const tick = function () {
      if (!self.state.isPlaying) return;
      const ct = clip.video.currentTime;
      const elapsedInClip = clamp(ct - clip.trimIn, 0, getClipTrimmedDuration(clip));
      self.state.globalTime = clipOffset + elapsedInClip;
      self.renderFrameForClip(clip);
      self.renderHud();
      self.renderPlayhead();

      if (ct >= clip.trimOut - 0.03 || clip.video.ended) {
        clip.video.pause();
        if (clipIndex + 1 < self.state.clips.length) {
          const nextClip = self.state.clips[clipIndex + 1];
          self.state.globalTime = clipOffset + getClipTrimmedDuration(clip);
          self.startClipPlayback(clipIndex + 1, nextClip.trimIn);
        } else {
          self.state.globalTime = getTotalDuration(self.state.clips);
          self.pause();
          self.renderHud();
          self.renderPlayhead();
        }
        return;
      }
      self.rafId = requestAnimationFrame(tick);
    };
    cancelAnimationFrame(this.rafId);
    this.rafId = requestAnimationFrame(tick);
  };

  BriskCutApp.prototype.pause = function () {
    this.state.isPlaying = false;
    cancelAnimationFrame(this.rafId);
    this.state.clips.forEach(function (c) {
      if (c.video && !c.video.paused) c.video.pause();
    });
    this.renderHud();
  };

  BriskCutApp.prototype.renderAll = function () {
    const hasClips = this.state.clips.length > 0;
    this.dom.emptyState.hidden = hasClips;
    this.dom.canvasShell.hidden = !hasClips;
    this.dom.stageHud.hidden = !hasClips;
    this.dom.exportTrigger.disabled = !hasClips;

    this.renderHud();
    this.renderTimeline();
    this.renderTabs();
    this.renderDrawer();
    if (hasClips) this.renderFrameNow();
  };

  BriskCutApp.prototype.renderHud = function () {
    const total = getTotalDuration(this.state.clips);
    this.dom.timeReadout.textContent = formatTime(this.state.globalTime) + ' / ' + formatTime(total);
    this.dom.timelineTotal.textContent = this.t('totalLabel') + ' ' + formatTime(total);
    this.dom.playIcon.hidden = this.state.isPlaying;
    this.dom.pauseIcon.hidden = !this.state.isPlaying;
    this.dom.playPauseBtn.setAttribute('aria-label', this.state.isPlaying ? this.t('pause') : this.t('play'));
    this.dom.aspectText.textContent = this.state.aspect;
  };

  BriskCutApp.prototype.renderPlayhead = function () {
    const total = getTotalDuration(this.state.clips);
    const pct = total > 0 ? clamp((this.state.globalTime / total) * 100, 0, 100) : 0;
    this.dom.playhead.style.left = pct + '%';
  };

  BriskCutApp.prototype.renderTimeline = function () {
    const self = this;
    const track = this.dom.timelineTrack;
    track.innerHTML = '';

    this.state.clips.forEach(function (clip, idx) {
      const dur = getClipTrimmedDuration(clip);
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'clip-pill' + (idx === self.state.selectedIndex ? ' is-selected' : '');
      item.style.flexGrow = String(Math.max(1, Math.round(dur * 10)));
      item.setAttribute('aria-label', clip.name);

      if (clip.thumbUrl) {
        const img = document.createElement('img');
        img.src = clip.thumbUrl;
        img.alt = '';
        img.className = 'clip-thumb';
        item.appendChild(img);
      }

      const meta = document.createElement('span');
      meta.className = 'clip-meta';
      meta.textContent = '#' + (idx + 1) + ' · ' + dur.toFixed(1) + 's';
      item.appendChild(meta);

      if (clip.muted || clip.volume === 0) {
        const muteDot = document.createElement('span');
        muteDot.className = 'clip-mute-dot';
        muteDot.setAttribute('title', self.t('muteOn'));
        item.appendChild(muteDot);
      }

      item.addEventListener('click', function () {
        self.pause();
        self.state.selectedIndex = idx;
        let offset = 0;
        for (let k = 0; k < idx; k++) offset += getClipTrimmedDuration(self.state.clips[k]);
        self.seekGlobal(offset);
        self.renderTimeline();
        self.renderDrawer();
      });

      track.appendChild(item);
    });

    const addTile = document.createElement('button');
    addTile.type = 'button';
    addTile.className = 'clip-add-tile';
    addTile.setAttribute('aria-label', this.t('addClipsBtn'));
    addTile.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>';
    addTile.addEventListener('click', function () {
      self.dom.fileInput.click();
    });
    track.appendChild(addTile);

    this.renderPlayhead();
  };

  BriskCutApp.prototype.renderTabs = function () {
    const active = this.state.activeTab;
    this.dom.tabBtns.forEach(function (btn) {
      const isAct = btn.getAttribute('data-tab') === active;
      btn.classList.toggle('is-active', isAct);
      btn.setAttribute('aria-selected', isAct ? 'true' : 'false');
    });
  };

  BriskCutApp.prototype.renderDrawer = function () {
    const body = this.dom.drawerBody;
    body.innerHTML = '';

    const clip = this.getSelectedClip();
    if (!clip && this.state.activeTab !== 'text') {
      const empty = document.createElement('p');
      empty.className = 'drawer-empty';
      empty.textContent = this.t('noClipHint');
      body.appendChild(empty);
      return;
    }

    if (this.state.activeTab === 'trim') {
      this.renderTrimDrawer(body, clip);
    } else if (this.state.activeTab === 'clips') {
      this.renderClipsDrawer(body, clip);
    } else if (this.state.activeTab === 'text') {
      this.renderTextDrawer(body);
    } else if (this.state.activeTab === 'audio') {
      this.renderAudioDrawer(body, clip);
    }
  };

  BriskCutApp.prototype.renderTrimDrawer = function (body, clip) {
    const self = this;
    const dur = clip.duration;
    const inPct = (clip.trimIn / dur) * 100;
    const outPct = (clip.trimOut / dur) * 100;

    const topRow = document.createElement('div');
    topRow.className = 'trim-metrics';
    topRow.innerHTML =
      '<span>' + this.t('trimIn') + ' <strong id="trimInVal">' + formatTime(clip.trimIn) + '</strong></span>' +
      '<span>' + this.t('trimDuration') + ' <strong id="trimDurVal">' + formatTime(getClipTrimmedDuration(clip)) + '</strong></span>' +
      '<span>' + this.t('trimOut') + ' <strong id="trimOutVal">' + formatTime(clip.trimOut) + '</strong></span>';
    body.appendChild(topRow);

    const slider = document.createElement('div');
    slider.className = 'trim-bar';
    const rangeFill = document.createElement('div');
    rangeFill.className = 'trim-range';
    rangeFill.style.left = inPct + '%';
    rangeFill.style.width = Math.max(2, outPct - inPct) + '%';

    const handleIn = document.createElement('div');
    handleIn.className = 'trim-handle trim-handle-in';
    handleIn.style.left = inPct + '%';
    handleIn.setAttribute('role', 'slider');
    handleIn.setAttribute('aria-label', this.t('trimIn'));

    const handleOut = document.createElement('div');
    handleOut.className = 'trim-handle trim-handle-out';
    handleOut.style.left = outPct + '%';
    handleOut.setAttribute('role', 'slider');
    handleOut.setAttribute('aria-label', this.t('trimOut'));

    slider.appendChild(rangeFill);
    slider.appendChild(handleIn);
    slider.appendChild(handleOut);
    body.appendChild(slider);

    const updateVisualTrim = function () {
      const iP = (clip.trimIn / dur) * 100;
      const oP = (clip.trimOut / dur) * 100;
      rangeFill.style.left = iP + '%';
      rangeFill.style.width = Math.max(2, oP - iP) + '%';
      handleIn.style.left = iP + '%';
      handleOut.style.left = oP + '%';
      const inEl = document.getElementById('trimInVal');
      const durEl = document.getElementById('trimDurVal');
      const outEl = document.getElementById('trimOutVal');
      if (inEl) inEl.textContent = formatTime(clip.trimIn);
      if (durEl) durEl.textContent = formatTime(getClipTrimmedDuration(clip));
      if (outEl) outEl.textContent = formatTime(clip.trimOut);
      self.renderHud();
      self.renderTimeline();
      self.scheduleDraftSave();
    };

    const bindHandle = function (el, which) {
      let dragging = false;
      const moveTo = function (clientX) {
        const rect = slider.getBoundingClientRect();
        const ratio = clamp((clientX - rect.left) / Math.max(1, rect.width), 0, 1);
        const sec = ratio * dur;
        const minGap = Math.min(0.2, dur * 0.1);
        if (which === 'in') {
          clip.trimIn = clamp(sec, 0, clip.trimOut - minGap);
          seekVideo(clip.video, clip.trimIn).then(function () { self.renderFrameForClip(clip); });
        } else {
          clip.trimOut = clamp(sec, clip.trimIn + minGap, dur);
          seekVideo(clip.video, clip.trimOut).then(function () { self.renderFrameForClip(clip); });
        }
        updateVisualTrim();
      };
      el.addEventListener('pointerdown', function (ev) {
        ev.stopPropagation();
        self.pause();
        dragging = true;
        try { el.setPointerCapture(ev.pointerId); } catch (e) {}
      });
      el.addEventListener('pointermove', function (ev) {
        if (!dragging) return;
        moveTo(ev.clientX);
      });
      el.addEventListener('pointerup', function () { dragging = false; });
      el.addEventListener('pointercancel', function () { dragging = false; });
    };

    bindHandle(handleIn, 'in');
    bindHandle(handleOut, 'out');

    const actions = document.createElement('div');
    actions.className = 'drawer-actions';

    actions.appendChild(makeActionBtn(this.t('setInHere'), function () {
      const loc = locateGlobalTime(self.state.clips, self.state.globalTime);
      if (loc.clipIndex === self.state.selectedIndex) {
        clip.trimIn = clamp(loc.localTime, 0, clip.trimOut - 0.2);
        updateVisualTrim();
      }
    }));
    actions.appendChild(makeActionBtn(this.t('setOutHere'), function () {
      const loc = locateGlobalTime(self.state.clips, self.state.globalTime);
      if (loc.clipIndex === self.state.selectedIndex) {
        clip.trimOut = clamp(loc.localTime, clip.trimIn + 0.2, clip.duration);
        updateVisualTrim();
      }
    }));
    actions.appendChild(makeActionBtn(this.t('resetTrim'), function () {
      clip.trimIn = 0;
      clip.trimOut = clip.duration;
      updateVisualTrim();
    }));
    body.appendChild(actions);
  };

  BriskCutApp.prototype.renderClipsDrawer = function (body, clip) {
    const self = this;
    const idx = this.state.selectedIndex;
    const totalClips = this.state.clips.length;

    const head = document.createElement('div');
    head.className = 'drawer-row-between';
    const label = document.createElement('span');
    label.className = 'drawer-meta';
    label.textContent = this.t('clipCounter', { i: idx + 1, n: totalClips }) + ' · ' + clip.name;
    head.appendChild(label);

    const fitBtn = makeActionBtn(clip.fitMode === 'cover' ? this.t('fitCover') : this.t('fitContain'), function () {
      clip.fitMode = clip.fitMode === 'cover' ? 'contain' : 'cover';
      self.renderFrameForClip(clip);
      self.renderDrawer();
      self.scheduleDraftSave();
    });
    fitBtn.classList.add('is-accent-soft');
    head.appendChild(fitBtn);
    body.appendChild(head);

    const actions = document.createElement('div');
    actions.className = 'drawer-actions';

    const leftBtn = makeActionBtn('← ' + this.t('moveLeft'), function () {
      if (idx <= 0) return;
      const tmp = self.state.clips[idx - 1];
      self.state.clips[idx - 1] = self.state.clips[idx];
      self.state.clips[idx] = tmp;
      self.state.selectedIndex = idx - 1;
      self.scheduleDraftSave();
      self.renderAll();
    });
    leftBtn.disabled = idx <= 0;

    const rightBtn = makeActionBtn(this.t('moveRight') + ' →', function () {
      if (idx >= totalClips - 1) return;
      const tmp = self.state.clips[idx + 1];
      self.state.clips[idx + 1] = self.state.clips[idx];
      self.state.clips[idx] = tmp;
      self.state.selectedIndex = idx + 1;
      self.scheduleDraftSave();
      self.renderAll();
    });
    rightBtn.disabled = idx >= totalClips - 1;

    const addBtn = makeActionBtn('+ ' + this.t('addShort'), function () {
      self.dom.fileInput.click();
    });

    const recBtn = makeActionBtn(this.t('recordBtn'), function () {
      self.dom.cameraInput.click();
    });

    const delBtn = makeActionBtn(this.t('remove'), function () {
      self.requestDeleteClip(idx);
    });
    delBtn.classList.add('is-danger');

    actions.appendChild(leftBtn);
    actions.appendChild(rightBtn);
    actions.appendChild(addBtn);
    actions.appendChild(recBtn);
    actions.appendChild(delBtn);
    body.appendChild(actions);
  };

  BriskCutApp.prototype.renderTextDrawer = function (body) {
    const self = this;
    const txt = this.state.text;

    const inputRow = document.createElement('div');
    inputRow.className = 'text-input-row';
    const input = document.createElement('input');
    input.type = 'text';
    input.maxLength = 90;
    input.className = 'text-field';
    input.value = txt.content;
    input.placeholder = this.t('textPlaceholder');
    input.addEventListener('input', function () {
      txt.content = input.value;
      self.renderFrameNow();
      self.scheduleDraftSave();
    });
    inputRow.appendChild(input);

    if (txt.content) {
      inputRow.appendChild(makeActionBtn(this.t('textClear'), function () {
        txt.content = '';
        self.renderFrameNow();
        self.renderDrawer();
        self.scheduleDraftSave();
      }));
    }
    body.appendChild(inputRow);

    const opts = document.createElement('div');
    opts.className = 'text-opts-row';

    const sizes = [{ id: 'sm', label: 'S' }, { id: 'md', label: 'M' }, { id: 'lg', label: 'L' }];
    const sizeGroup = document.createElement('div');
    sizeGroup.className = 'seg-group';
    sizes.forEach(function (s) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'seg-btn' + (txt.size === s.id ? ' is-active' : '');
      b.textContent = s.label;
      b.addEventListener('click', function () {
        txt.size = s.id;
        self.renderFrameNow();
        self.renderDrawer();
        self.scheduleDraftSave();
      });
      sizeGroup.appendChild(b);
    });
    opts.appendChild(sizeGroup);

    const positions = [
      { id: 'top', label: this.t('posTop') },
      { id: 'center', label: this.t('posCenter') },
      { id: 'bottom', label: this.t('posBottom') }
    ];
    const posGroup = document.createElement('div');
    posGroup.className = 'seg-group';
    positions.forEach(function (p) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'seg-btn' + (txt.position === p.id ? ' is-active' : '');
      b.textContent = p.label;
      b.addEventListener('click', function () {
        txt.position = p.id;
        self.renderFrameNow();
        self.renderDrawer();
        self.scheduleDraftSave();
      });
      posGroup.appendChild(b);
    });
    opts.appendChild(posGroup);

    const styles = [
      { id: 'clean', color: '#FFFFFF', border: '#64748B' },
      { id: 'boxed', color: '#111318', border: '#FFFFFF' },
      { id: 'yellow', color: '#FACC15', border: '#A16207' },
      { id: 'indigo', color: '#6366F1', border: '#A5B4FC' }
    ];
    const swGroup = document.createElement('div');
    swGroup.className = 'swatch-group';
    styles.forEach(function (sw) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'swatch-btn' + (txt.style === sw.id ? ' is-active' : '');
      b.style.backgroundColor = sw.color;
      b.style.borderColor = sw.border;
      b.setAttribute('aria-label', sw.id);
      b.addEventListener('click', function () {
        txt.style = sw.id;
        self.renderFrameNow();
        self.renderDrawer();
        self.scheduleDraftSave();
      });
      swGroup.appendChild(b);
    });
    opts.appendChild(swGroup);

    body.appendChild(opts);
  };

  BriskCutApp.prototype.renderAudioDrawer = function (body, clip) {
    const self = this;
    const row = document.createElement('div');
    row.className = 'drawer-row-between';

    const label = document.createElement('span');
    label.className = 'drawer-meta';
    const pctVal = clip.muted ? 0 : Math.round(clip.volume * 100);
    label.innerHTML = this.t('audioVolume') + ' <strong id="volPctReadout">' + pctVal + '%</strong>';
    row.appendChild(label);

    const muteBtn = makeActionBtn(clip.muted ? this.t('muteOn') : this.t('muteOff'), function () {
      clip.muted = !clip.muted;
      clip.video.muted = clip.muted;
      self.renderTimeline();
      self.renderDrawer();
      self.scheduleDraftSave();
    });
    if (clip.muted) muteBtn.classList.add('is-danger');
    row.appendChild(muteBtn);
    body.appendChild(row);

    const range = document.createElement('input');
    range.type = 'range';
    range.min = '0';
    range.max = '100';
    range.value = String(pctVal);
    range.className = 'vol-slider';
    range.setAttribute('aria-label', this.t('audioVolume'));
    range.addEventListener('input', function () {
      const v = Number(range.value) / 100;
      clip.volume = v;
      clip.muted = v === 0;
      clip.video.volume = v;
      clip.video.muted = clip.muted;
      const out = document.getElementById('volPctReadout');
      if (out) out.textContent = Math.round(v * 100) + '%';
      self.renderTimeline();
      self.scheduleDraftSave();
    });
    body.appendChild(range);
  };

  function makeActionBtn(text, onClick) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'action-chip';
    b.textContent = text;
    b.addEventListener('click', onClick);
    return b;
  }

  BriskCutApp.prototype.startExport = async function () {
    this.pause();
    this.state.exporting = true;
    this.state.exportCancelled = false;

    if (this.state.exportedUrl) {
      URL.revokeObjectURL(this.state.exportedUrl);
      this.state.exportedUrl = '';
    }
    this.state.exportedBlob = null;

    const cfg = ASPECT_CONFIG[this.state.aspect];
    const mimeInfo = pickSupportedMime();

    this.dom.exportModal.hidden = false;
    this.dom.exportWorking.hidden = false;
    this.dom.exportDone.hidden = true;
    this.dom.exportProgressFill.style.width = '0%';
    this.dom.exportStatusText.textContent = this.t('exportClipProgress', { i: 1, n: this.state.clips.length, pct: 0 });
    this.dom.exportFormatMeta.textContent = this.t('formatInfo', {
      fmt: mimeInfo.label,
      res: cfg.width + '×' + cfg.height
    });

    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = cfg.width;
    exportCanvas.height = cfg.height;
    const exportCtx = exportCanvas.getContext('2d');

    const stream = exportCanvas.captureStream(30);
    let audioDest = null;
    let silentOsc = null;

    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        if (!this.audioCtx) this.audioCtx = new AC();
        if (this.audioCtx.state === 'suspended') await this.audioCtx.resume();
        audioDest = this.audioCtx.createMediaStreamDestination();

        silentOsc = this.audioCtx.createOscillator();
        const floorGain = this.audioCtx.createGain();
        floorGain.gain.value = 0.00001;
        silentOsc.connect(floorGain);
        floorGain.connect(audioDest);
        silentOsc.start();

        audioDest.stream.getAudioTracks().forEach(function (track) {
          stream.addTrack(track);
        });
      }
    } catch (e) {
      audioDest = null;
    }

    let recorder;
    try {
      const opts = { videoBitsPerSecond: 4500000 };
      if (mimeInfo.mimeType) opts.mimeType = mimeInfo.mimeType;
      recorder = new MediaRecorder(stream, opts);
    } catch (e) {
      try {
        recorder = new MediaRecorder(stream);
      } catch (err) {
        this.finishExportWithError();
        return;
      }
    }
    this.exportRecorder = recorder;

    const chunks = [];
    recorder.ondataavailable = function (ev) {
      if (ev.data && ev.data.size > 0) chunks.push(ev.data);
    };

    const self = this;
    const stoppedPromise = new Promise(function (resolve) {
      recorder.onstop = function () { resolve(); };
    });

    recorder.start(150);

    const totalDur = getTotalDuration(this.state.clips);
    let elapsedTotal = 0;

    try {
      for (let i = 0; i < this.state.clips.length; i++) {
        if (this.state.exportCancelled) break;
        const clip = this.state.clips[i];
        const clipDur = getClipTrimmedDuration(clip);

        let gainNode = null;
        if (audioDest && this.audioCtx) {
          try {
            let srcNode = this.audioSourceMap.get(clip.video);
            if (!srcNode) {
              srcNode = this.audioCtx.createMediaElementSource(clip.video);
              this.audioSourceMap.set(clip.video, srcNode);
            }
            gainNode = this.audioCtx.createGain();
            gainNode.gain.value = clip.muted ? 0 : clip.volume;
            try { srcNode.disconnect(); } catch (e) {}
            srcNode.connect(gainNode);
            gainNode.connect(audioDest);
          } catch (e) {
            gainNode = null;
          }
        }

        clip.video.muted = !audioDest ? true : clip.muted;
        clip.video.volume = clip.muted ? 0 : clip.volume;
        await seekVideo(clip.video, clip.trimIn);
        if (this.state.exportCancelled) break;

        await this.renderExportClip(clip, exportCtx, cfg, i, elapsedTotal, totalDur);
        clip.video.pause();
        if (gainNode) {
          try { gainNode.disconnect(); } catch (e) {}
        }
        elapsedTotal += clipDur;
      }
    } catch (e) {
      this.finishExportWithError();
      if (silentOsc) { try { silentOsc.stop(); } catch (err) {} }
      return;
    }

    if (silentOsc) { try { silentOsc.stop(); } catch (e) {} }

    if (this.state.exportCancelled) {
      try { if (recorder.state !== 'inactive') recorder.stop(); } catch (e) {}
      this.state.exporting = false;
      this.dom.exportModal.hidden = true;
      return;
    }

    this.dom.exportStatusText.textContent = this.t('exportFinalizing');
    this.dom.exportProgressFill.style.width = '100%';
    if (recorder.state !== 'inactive') recorder.stop();
    await stoppedPromise;

    const finalType = recorder.mimeType || mimeInfo.mimeType || 'video/webm';
    const blob = new Blob(chunks, { type: finalType });
    const ext = finalType.indexOf('mp4') !== -1 ? 'mp4' : 'webm';
    const url = URL.createObjectURL(blob);

    this.state.exportedBlob = blob;
    this.state.exportedUrl = url;
    this.state.exportedExt = ext;
    this.state.exporting = false;

    this.dom.exportPreviewVideo.src = url;
    this.dom.exportPreviewVideo.addEventListener('loadeddata', function () {
      try { self.dom.exportPreviewVideo.currentTime = 0.05; } catch (e) {}
    }, { once: true });
    this.dom.exportWorking.hidden = true;
    this.dom.exportDone.hidden = false;

    // On mobile phones supporting File Share (iOS/Android), prioritize Save to Photos/Share;
    // on desktop/Android without Share, auto-trigger direct download so the file saves by default.
    let canShareFiles = false;
    try {
      if (navigator.canShare) {
        const probe = new File([blob], 'briskcut.' + ext, { type: finalType });
        canShareFiles = navigator.canShare({ files: [probe] });
      }
    } catch (e) { canShareFiles = false; }

    this.dom.exportShareBtn.hidden = !canShareFiles;
    if (canShareFiles) {
      this.dom.exportDownloadBtn.className = 'action-chip';
    } else {
      this.dom.exportDownloadBtn.className = 'btn-primary-stage';
      this.downloadExported();
      this.showToast(this.t('autoDownloadStarted'));
    }

    if (this.audioCtx) {
      this.state.clips.forEach(function (c) {
        const src = self.audioSourceMap.get(c.video);
        if (src) {
          try {
            src.disconnect();
            src.connect(self.audioCtx.destination);
          } catch (e) {}
        }
      });
    }
  };

  BriskCutApp.prototype.renderExportClip = function (clip, exportCtx, cfg, clipIdx, elapsedBefore, totalDur) {
    const self = this;
    return new Promise(function (resolve) {
      let finished = false;
      const done = function () {
        if (finished) return;
        finished = true;
        resolve();
      };

      const playPromise = clip.video.play();
      if (playPromise && playPromise.catch) {
        playPromise.catch(function () {
          clip.video.muted = true;
          clip.video.play().catch(done);
        });
      }

      function step() {
        if (finished || self.state.exportCancelled) {
          done();
          return;
        }
        drawFrameToCanvas(exportCtx, clip.video, cfg.width, cfg.height, clip.fitMode, self.state.text);

        const within = clamp(clip.video.currentTime - clip.trimIn, 0, getClipTrimmedDuration(clip));
        const pct = totalDur > 0 ? Math.min(99, Math.round(((elapsedBefore + within) / totalDur) * 100)) : 99;
        self.dom.exportProgressFill.style.width = pct + '%';
        self.dom.exportStatusText.textContent = self.t('exportClipProgress', {
          i: clipIdx + 1,
          n: self.state.clips.length,
          pct: pct
        });

        if (clip.video.currentTime >= clip.trimOut - 0.03 || clip.video.ended) {
          done();
          return;
        }
        requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  };

  BriskCutApp.prototype.cancelExport = function () {
    this.state.exportCancelled = true;
    this.state.clips.forEach(function (c) {
      if (c.video && !c.video.paused) c.video.pause();
    });
    if (this.exportRecorder && this.exportRecorder.state !== 'inactive') {
      try { this.exportRecorder.stop(); } catch (e) {}
    }
    this.state.exporting = false;
    this.dom.exportModal.hidden = true;
  };

  BriskCutApp.prototype.finishExportWithError = function () {
    this.state.exporting = false;
    this.dom.exportModal.hidden = true;
    this.showToast(this.t('exportError'));
  };

  BriskCutApp.prototype.closeExportModal = function () {
    this.dom.exportPreviewVideo.pause();
    this.dom.exportModal.hidden = true;
  };

  BriskCutApp.prototype.downloadExported = function () {
    if (!this.state.exportedUrl) return;
    const a = document.createElement('a');
    a.href = this.state.exportedUrl;
    a.download = 'briskcut-' + Date.now() + '.' + this.state.exportedExt;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  BriskCutApp.prototype.shareExported = async function () {
    if (!this.state.exportedBlob || !navigator.share) return;
    try {
      const file = new File(
        [this.state.exportedBlob],
        'briskcut-' + Date.now() + '.' + this.state.exportedExt,
        { type: this.state.exportedBlob.type }
      );
      await navigator.share({ files: [file], title: 'BriskCut' });
    } catch (e) { /* user cancelled share sheet */ }
  };

  const api = {
    APP_VERSION: APP_VERSION,
    BriskCutApp: BriskCutApp,
    formatTime: formatTime,
    getClipTrimmedDuration: getClipTrimmedDuration,
    getTotalDuration: getTotalDuration,
    locateGlobalTime: locateGlobalTime,
    I18N: I18N
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    global.BriskCut = api;
    document.addEventListener('DOMContentLoaded', function () {
      const app = new BriskCutApp();
      global.__briskcutApp = app;
      app.init();
    });
  }
})(typeof window !== 'undefined' ? window : globalThis);
