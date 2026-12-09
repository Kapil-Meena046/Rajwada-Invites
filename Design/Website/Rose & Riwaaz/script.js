(() => {
  const $ = (id) => document.getElementById(id);
  const event = window.EVENT_DETAILS;
  const intro = $('intro');
  const invitation = $('invitation');
  const introVideo = $('introVideo');
  const music = $('weddingMusic');
  const musicButton = $('musicButton');
  let introFinished = false;
  let renderedMapQuery = null;
  const showInvitation = () => {
    if (introFinished) return;
    introFinished = true;
    invitation.hidden = false;
    intro.classList.add('is-leaving');
    window.setTimeout(() => {
      intro.hidden = true;
      document.body.classList.add('invitation-ready');
      window.scrollTo(0, 0);
      playSparkleRain();
    }, 850);
    typeWelcome();
    setupScratch();
    updateCountdown();
  };
  $('openInvite').addEventListener('click', showInvitation);
  $('skipIntro').addEventListener('click', showInvitation);
  introVideo.addEventListener('ended', showInvitation);
  const startIntro = async () => {
    intro.classList.add('is-playing');
    introVideo.classList.add('is-playing');
    try { await introVideo.play(); } catch (_) { showInvitation(); return; }
    try {
      await music.play();
      musicButton.textContent = '♫  Wedding music is playing';
      musicButton.setAttribute('aria-pressed', 'true');
    } catch (_) {
      musicButton.hidden = false;
    }
  };
  musicButton.addEventListener('click', async () => {
    if (!music.paused) { music.pause(); musicButton.textContent = '♫  Play wedding music'; musicButton.setAttribute('aria-pressed', 'false'); return; }
    try {
      await music.play();
      musicButton.textContent = '♫  Wedding music is playing';
      musicButton.setAttribute('aria-pressed', 'true');
    } catch (_) { musicButton.textContent = '♫  Tap to play wedding music'; }
  });
  music.addEventListener('ended', () => { musicButton.textContent = '♫  Play wedding music'; musicButton.setAttribute('aria-pressed', 'false'); });
  intro.addEventListener('pointerdown', () => {
    if (music.paused && !introFinished) music.play().then(() => {
      musicButton.textContent = '♫  Wedding music is playing';
      musicButton.setAttribute('aria-pressed', 'true');
    }).catch(() => {});
  });
  window.setTimeout(() => { if (!introFinished) startIntro(); }, 100);
  renderInvitationText();
  $('saveDate').addEventListener('click', downloadCalendar);

  function escapeHTML(value) { return String(value).replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
  function playSparkleRain() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (document.querySelector('.sparkle-rain')) return;
    const layer = document.createElement('div');
    layer.className = 'sparkle-rain';
    layer.setAttribute('aria-hidden', 'true');
    const count = 22;
    for (let i = 0; i < count; i++) {
      const star = document.createElement('span');
      star.className = 'falling-star';
      star.style.left = `${Math.random() * 100}%`;
      star.style.setProperty('--star-size', `${5 + Math.random() * 8}px`);
      star.style.setProperty('--fall-time', `${5 + Math.random() * 4}s`);
      star.style.setProperty('--fall-delay', `${-Math.random() * 8}s`);
      star.style.setProperty('--drift', `${-40 + Math.random() * 80}px`);
      layer.appendChild(star);
    }
    document.body.appendChild(layer);
  }
  function renderInvitationText() {
    $('introNames').textContent = `${event.groom} & ${event.bride}`;
    $('brideName').textContent = event.bride;
    $('groomName').textContent = event.groom;
    $('footerNames').textContent = `${event.groom} & ${event.bride}`;
    $('footerMessage').textContent = event.footerMessage || 'We can’t wait to celebrate with you';
    $('heroDate').textContent = `${event.displayDate} · ${event.time}`;
    $('welcomeMessage').textContent = event.message;
    $('eventDate').textContent = event.displayDate;
    $('eventTime').textContent = event.time;
    $('welcomeEnglish').textContent = event.welcomeEnglish;
    $('welcomeHindi').textContent = event.welcomeHindi;
    $('heroCopy').textContent = event.heroCopy;
    $('signatureText').textContent = event.signatureText;
    $('heroEyebrow').textContent = event.heroEyebrow;
    $('noteEyebrow').textContent = event.noteEyebrow;
    $('noteTitle').textContent = event.noteTitle;
    $('dateEyebrow').textContent = event.dateEyebrow;
    $('dateTitle').innerHTML = escapeHTML(event.dateTitle).replace(/\n/g, '<br>');
    $('scratchHint').textContent = event.scratchHint;
    $('saveDate').textContent = event.saveDateLabel;
    $('countdownEyebrow').textContent = event.countdownEyebrow;
    $('countdownTitle').textContent = event.countdownTitle;
    $('daysLabel').textContent = event.daysLabel;
    $('hoursLabel').textContent = event.hoursLabel;
    $('minutesLabel').textContent = event.minutesLabel;
    $('secondsLabel').textContent = event.secondsLabel;
    $('venueEyebrow').textContent = event.venueEyebrow;
    $('venueTitle').textContent = event.venueTitle;
    $('venueName').textContent = event.venue;
    $('venueAddress').textContent = event.address;
    $('venueAddressHindi').textContent = event.addressHindi;
    $('directionsLink').textContent = event.directionsLabel;
    const mapQuery = encodeURIComponent(event.mapQuery);
    if (renderedMapQuery !== event.mapQuery) {
      $('mapFrame').src = `https://maps.google.com/maps?q=${mapQuery}&output=embed`;
      renderedMapQuery = event.mapQuery;
    }
    $('directionsLink').href = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;
    updateCountdown();
  }
  function typeWelcome() {
    const targets = [[$('welcomeEnglish'), event.welcomeEnglish], [$('welcomeHindi'), event.welcomeHindi]];
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) { targets.forEach(([el, text]) => el.textContent = text); return; }
    targets.forEach(([el, text], index) => {
      let i = 0;
      window.setTimeout(() => { const timer = window.setInterval(() => { el.textContent = text.slice(0, ++i); if (i >= text.length) clearInterval(timer); }, 65); }, index * 1050);
    });
  }
  function updateCountdown() {
    window.invitationCountdownTarget = new Date(event.date).getTime();
    const tick = () => {
      let left = Math.max(0, window.invitationCountdownTarget - Date.now());
      const days = Math.floor(left / 86400000); left %= 86400000;
      const hours = Math.floor(left / 3600000); left %= 3600000;
      const minutes = Math.floor(left / 60000); const seconds = Math.floor((left % 60000) / 1000);
      $('days').textContent = days; $('hours').textContent = String(hours).padStart(2, '0');
      $('minutes').textContent = String(minutes).padStart(2, '0'); $('seconds').textContent = String(seconds).padStart(2, '0');
    };
    tick();
    if (!window.countdownInterval) window.countdownInterval = window.setInterval(tick, 1000);
  }
  function setupScratch() {
    const canvas = $('scratchCanvas');
    const ctx = canvas.getContext('2d');
    let revealed = false;
    let scratching = false;
    let lastCheck = 0;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const gradient = ctx.createLinearGradient(0, 0, rect.width, rect.height);
      gradient.addColorStop(0, '#d5bb82');
      gradient.addColorStop(.45, '#f3e4bc');
      gradient.addColorStop(1, '#b99655');
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, rect.width, rect.height);
      ctx.fillStyle = 'rgba(96,73,36,.78)';
      ctx.font = '600 14px DM Sans, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('SCRATCH HERE  ✦', rect.width / 2, rect.height / 2);
      ctx.globalCompositeOperation = 'destination-out';
    };
    const reveal = () => {
      if (revealed) return;
      revealed = true;
      canvas.classList.add('is-cleared');
      canvas.setAttribute('aria-label', 'Wedding date revealed');
    };
    const checkProgress = () => {
      const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let scratched = 0, sampled = 0;
      for (let alpha = 3; alpha < pixels.length; alpha += 16) {
        sampled++;
        if (pixels[alpha] < 128) scratched++;
      }
      if (scratched / sampled >= .5) reveal();
    };
    const scratch = (e) => {
      const rect = canvas.getBoundingClientRect();
      ctx.beginPath();
      ctx.arc(e.clientX - rect.left, e.clientY - rect.top, 23, 0, Math.PI * 2);
      ctx.fill();
    };
    resize();
    window.addEventListener('resize', resize);
    canvas.addEventListener('pointerdown', (e) => {
      if (revealed) return;
      scratching = true;
      canvas.setPointerCapture(e.pointerId);
      scratch(e);
      checkProgress();
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!scratching || revealed) return;
      scratch(e);
      const now = performance.now();
      if (now - lastCheck > 180) { lastCheck = now; checkProgress(); }
    });
    canvas.addEventListener('pointerup', () => { scratching = false; if (!revealed) checkProgress(); });
    canvas.addEventListener('pointercancel', () => { scratching = false; });
  }
  function downloadCalendar() {
    const start = new Date(event.date); const end = new Date(event.endDate);
    const stamp = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const ics = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Wedding Invitation//EN','BEGIN:VEVENT',`UID:${Date.now()}@wedding-invitation`,`DTSTAMP:${stamp(new Date())}`,`DTSTART:${stamp(start)}`,`DTEND:${stamp(end)}`,`SUMMARY:${event.groom} & ${event.bride} Wedding`,`LOCATION:${event.venue}, ${event.address}`,`DESCRIPTION:Join us to celebrate the wedding of ${event.groom} and ${event.bride}.`,'END:VEVENT','END:VCALENDAR'].join('\r\n');
    const blob = new Blob([ics], {type:'text/calendar;charset=utf-8'}); const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'wedding-invitation.ics'; a.click(); URL.revokeObjectURL(a.href);
  }
})();
