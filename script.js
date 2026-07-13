const travelProjects = [
  {
    number: '01',
    name: 'Tugas',
    description: 'Adzan dan Iqomah di Masjid.',
    photos: [
      'image/adzan-1.jpg',
      'image/adzan-2.jpg',
      'image/adzan-3.jpg',
      'image/adzan-4.jpg'
    ]
  },
  {
    number: '02',
    name: 'tugas',
    description: 'mengajak sholat jamaah di masjid namun lupa untuk difoto.',
    photos: [
      '',
    ]
  },
  {
    number: '03',
    name: 'tugas',
    description: 'memberi hadiah kpd marbot masjid.',
    photos: [
      'image/tpq-2-2.jpg',
      'image/tpq-2.jpg',
    ]
  },
  {
    number: '04',
    name: 'tugas',
    description: 'memberi hadiah kepada guru TPQ.',
    photos: [
      'image/tpq-1-2.jpg',
      'image/tpq-1.jpg',
    ]
  },
  {
    number: '05',
    name: 'tugas',
    description: "tasmi' satu juz bersama ibu",
    photos: [
      'image/ngaji.jpeg',
    ]
  },
  {
    number: '06',
    name: 'tugas',
    description: 'berbicara empat mata dengan Ayah.',
    photos: [
      'image/ayah-1.jpg',
      'image/ayah-2.jpeg'
    ]
  },
  {
    number: '07',
    name: 'tugas',
    description: 'memasak untuk keluarga, hanya 4 selebihnya sudah sering',
    photos: [
      'image/makanan-1.jpeg',
      'image/makanan-2.jpeg',
      'image/makanan-3.jpeg',
      'image/makanan-4.jpeg'
    ]
  },
  {
    number: '08',
    name: 'tugas',
    description: 'menghadiri kajian offline Ahlussunnah.',
    photos: [
      'image/kajian-1.jpg',
      'image/kajian-2.jpeg'
    ]
  },
  {
    number: '09',
    name: 'tugas',
    description: 'Mengajarkan inggris kpd keluarga.',
    photos: [
      'image/english-1.jpg',
      'image/english-1-2.jpg'
    ]
  },
];

const projectsGrid = document.getElementById('projects-grid');

function getPhotoGridClass(totalPhotos) {
  if (totalPhotos <= 1) return 'mx-auto max-w-[15rem] grid-cols-1';
  return 'grid-cols-2';
}

function renderProjects() {
  if (!projectsGrid) return;

  projectsGrid.innerHTML = travelProjects
    .map((project) => {
      const validPhotos = project.photos.filter((photoUrl) => typeof photoUrl === 'string' && photoUrl.trim() !== '');
      const photoGridClass = getPhotoGridClass(validPhotos.length);
      const photosMarkup = validPhotos.length
        ? validPhotos
            .map((photoUrl, index) => {
              return `
                <figure class="photo-tile rounded-2xl shadow-sm">
                  <img
                    src="${photoUrl}"
                    alt="${project.name} - foto ${index + 1}"
                    class="project-photo transition duration-300 hover:scale-[1.02]"
                    loading="lazy"
                  >
                </figure>
              `;
            })
            .join('')
        : `
            <div class="photo-tile flex items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-100 px-4 text-center text-sm text-slate-500">
              Foto belum ditambahkan
            </div>
          `;

      return `
        <article class="glass-card rounded-[2rem] border border-white/70 p-6 shadow-soft">
          <div class="mb-5">
            <p class="text-sm font-semibold uppercase tracking-[0.25em] text-ocean">Project ${project.number}</p>
            <h4 class="mt-2 text-2xl font-bold text-slate-900">#${project.number} - ${project.name}</h4>
          </div>

          <div class="grid gap-3 sm:gap-4 ${photoGridClass}">
            ${photosMarkup}
          </div>

          <p class="mt-5 text-sm leading-7 text-slate-600">
            ${project.description}
          </p>
        </article>
      `;
    })
    .join('');
}

function animateCounters() {
  const counters = document.querySelectorAll('.counter');

  counters.forEach((counter) => {
    const target = Number(counter.dataset.target || 0);
    const duration = 1400;
    const startTime = performance.now();

    function updateCounter(currentTime) {
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      counter.textContent = Math.floor(easedProgress * target);

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        counter.textContent = target;
      }
    }

    requestAnimationFrame(updateCounter);
  });
}

renderProjects();
animateCounters();
