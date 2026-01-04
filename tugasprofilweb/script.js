// script.js
(() => {
  const profilesEl = document.getElementById('profiles');
  const modal = document.getElementById('modal');
  const form = document.getElementById('profile-form');
  const addBtn = document.getElementById('add-profile');
  const cancelBtn = document.getElementById('cancel');

  let profiles = [];

  // Utilities
  const q = (sel, root=document) => root.querySelector(sel);
  const createId = () => Date.now().toString(36) + Math.random().toString(36).slice(2,6);

  // Load from localStorage or seed with one example
  function load() {
    try {
      const raw = localStorage.getItem('sekreasi_profiles');
      profiles = raw ? JSON.parse(raw) : [{
        id: createId(),
        name: 'Tygie Muhammad yarif',
        nim: '251011700631',
        kelas: '01SIFP011',
        alamat: 'komplek kopri',
        hobi: 'Gaming',
        jurusan: 'sistem informasi'
      }];
    } catch(e) {
      profiles = [];
    }
  }

  function save() {
    localStorage.setItem('sekreasi_profiles', JSON.stringify(profiles));
  }

  function render() {
    profilesEl.innerHTML = '';
    for (const p of profiles) {
      const card = document.createElement('article');
      card.className = 'card';
      card.dataset.id = p.id;
      card.innerHTML = `
        <div class="avatar" aria-hidden="true">
          <svg viewBox="0 0 100 100" role="img" aria-label="avatar">
            <circle cx="50" cy="30" r="18" fill="currentColor" opacity="0.12"></circle>
            <path d="M20 88c0-18 18-32 30-32s30 14 30 32" fill="currentColor" opacity="0.08"></path>
          </svg>
        </div>
        <div class="card-body">
          <h2 class="name"></h2>
          <dl class="meta">
            <div><dt>NIM</dt><dd class="nim"></dd></div>
            <div><dt>Kelas</dt><dd class="kelas"></dd></div>
            <div><dt>Alamat</dt><dd class="alamat"></dd></div>
            <div><dt>Hobi</dt><dd class="hobi"></dd></div>
            <div><dt>Jurusan</dt><dd class="jurusan"></dd></div>
          </dl>
        </div>
        <div class="card-actions">
          <button class="btn edit">Edit</button>
          <button class="btn delete">Hapus</button>
        </div>
      `;
      // fill values
      card.querySelector('.name').textContent = p.name || '';
      card.querySelector('.nim').textContent = p.nim || '';
      card.querySelector('.kelas').textContent = p.kelas || '';
      card.querySelector('.alamat').textContent = p.alamat || '';
      card.querySelector('.hobi').textContent = p.hobi || '';
      card.querySelector('.jurusan').textContent = p.jurusan || '';

      // event bindings
      card.querySelector('.edit').addEventListener('click', () => openModal(p));
      card.querySelector('.delete').addEventListener('click', () => {
        if (!confirm('Hapus profil ini?')) return;
        profiles = profiles.filter(x => x.id !== p.id);
        save();
        render();
      });

      profilesEl.appendChild(card);
    }
  }

  function openModal(profile) {
    modal.setAttribute('aria-hidden', 'false');
    const f = form;
    if (profile) {
      f.elements['id'].value = profile.id;
      f.elements['name'].value = profile.name || '';
      f.elements['nim'].value = profile.nim || '';
      f.elements['kelas'].value = profile.kelas || '';
      f.elements['alamat'].value = profile.alamat || '';
      f.elements['hobi'].value = profile.hobi || '';
      f.elements['jurusan'].value = profile.jurusan || '';
    } else {
      f.reset();
      f.elements['id'].value = '';
    }
    f.elements['name'].focus();
  }

  function closeModal() {
    modal.setAttribute('aria-hidden', 'true');
    form.reset();
  }

  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const fd = new FormData(form);
    const id = fd.get('id') || createId();
    const payload = {
      id,
      name: (fd.get('name') || '').trim(),
      nim: (fd.get('nim') || '').trim(),
      kelas: (fd.get('kelas') || '').trim(),
      alamat: (fd.get('alamat') || '').trim(),
      hobi: (fd.get('hobi') || '').trim(),
      jurusan: (fd.get('jurusan') || '').trim()
    };

    const idx = profiles.findIndex(p => p.id === id);
    if (idx >= 0) profiles[idx] = payload;
    else profiles.unshift(payload);

    save();
    render();
    closeModal();
  });

  // open empty form to add new profile
  addBtn.addEventListener('click', () => openModal(null));
  cancelBtn.addEventListener('click', () => closeModal());

  // close modal on backdrop click
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  // keyboard escape to close modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') closeModal();
  });

  // init
  load();
  render();
})();
