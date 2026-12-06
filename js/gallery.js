const photos = [
    { src: 'pics/first.jpg',   category: 'light', title: 'Brooklyn Bridge från piren',  text: 'Utsikt över Brooklyn Bridge och Manhattans skyline från en brygga vid floden.', alt: 'Brooklyn Bridge sett från en pir, med Manhattans skyline i bakgrunden' },
    { src: 'pics/second.jpg',  category: 'light', title: 'Promenad över bron',          text: 'Gående och cyklister på Brooklyn Bridge, på väg mot det gotiska brotornet.',     alt: 'Människor som går och cyklar över Brooklyn Bridge mot ett stentorn' },
    { src: 'pics/third.jpg',   category: 'light', title: 'Gatuliv i solen',             text: 'En anpassad veteranbil parkerad på en trädkantad gata en solig dag.',            alt: 'Brun veteranbil med guldfälgar parkerad på en skuggig gata' },
    { src: 'pics/fourth.jpg',  category: 'light', title: 'Rakt ner för avenyn',         text: 'En rak Manhattan-aveny med skyskrapor och MetLife Building i fonden.',           alt: 'Manhattan-gata med skyskrapor och trafik, MetLife-skylten syns i fjärran' },
    { src: 'pics/fifth.jpg',   category: 'dark', title: 'Ånga i natten',               text: 'Ånga stiger från gatan framför en pizzeria en mörk kväll.',                      alt: 'Vit ånga som stiger upp framför upplysta butiker nattetid' },
    { src: 'pics/sixth.jpg',   category: 'dark', title: 'Skyline mellan husen',        text: 'Ett upplyst torn skymtar mellan mörka byggnader i stadens skugga.',              alt: 'Färgglatt upplyst skyskrapetorn synligt mellan två mörka husfasader' },
    { src: 'pics/seventh.jpg', category: 'dark', title: 'One World Trade Center',      text: 'Skyskrapan lyser i regnbågens färger mot kvällshimlen vid vattnet.',             alt: 'One World Trade Center upplyst i regnbågsfärger i skymningen' },
    { src: 'pics/eigth.jpg',   category: 'dark', title: 'Månsken över kupolen',        text: 'En kupolprydd takdetalj avtecknar sig mot en natthimmel med fullmåne.',           alt: 'Silhuett av en kupolbyggnad mot en natthimmel med månen synlig' }
];

const gallery = document.querySelector('#gallery');

photos.forEach(function (photo) {
    // Skapa elementen
    const li     = document.createElement('li');
    const button = document.createElement('button');
    const img    = document.createElement('img');
    const h2     = document.createElement('h2');
    const p      = document.createElement('p');

    li.dataset.category = photo.category;

    button.type = 'button';
    button.className = 'open-image block w-full overflow-hidden rounded-lg cursor-pointer';

    img.src = photo.src;
    img.alt = photo.alt;
    img.width = 900;
    img.height = 1200;
    img.loading = 'lazy';
    img.className = 'aspect-[3/4] w-full object-cover';

    h2.className = 'mt-2 font-semibold';
    h2.textContent = photo.title;

    p.className = 'text-sm text-stone-600';
    p.textContent = photo.text;

    // Sätt ihop och lägg till på sidan
    button.append(img);
    li.append(button, h2, p);
    gallery.append(li);
});

const filterButtons = document.querySelectorAll('[data-filter]');
const items = document.querySelectorAll('#gallery li');

// Visa/dölj galleriobjekt beroende på vilken filterknapp som klickades
filterButtons.forEach(function (button) {
    button.addEventListener('click', function () {
        const selected = button.dataset.filter;

        items.forEach(function (item) {
            if (selected === 'alla' || item.dataset.category === selected) {
                item.classList.remove('hidden');
            } else {
                item.classList.add('hidden');
            }
        });

        filterButtons.forEach(function (b) {
            b.setAttribute('aria-pressed', b === button);
        });
    });
});

const lightbox      = document.querySelector('#lightbox');
const lightboxImg   = document.querySelector('#lightbox-img');
const lightboxTitle = document.querySelector('#lightbox-title');
const lightboxText  = document.querySelector('#lightbox-text');
const closeButton   = document.querySelector('#lightbox-close');

// Fyll lightboxen med den klickade bildens innehåll och öppna den
document.querySelectorAll('.open-image').forEach(function (button) {
    button.addEventListener('click', function () {
        const item = button.closest('li');
        const img  = item.querySelector('img');

        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxTitle.textContent = item.querySelector('h2').textContent;
        lightboxText.textContent  = item.querySelector('p').textContent;

        lightbox.showModal();
    });
});

closeButton.addEventListener('click', function () {
    lightbox.close();
});

lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) {
        lightbox.close();
    }
});