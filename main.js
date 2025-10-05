// Evento para el input file
document.addEventListener('DOMContentLoaded', function() {
  const input = document.querySelector('#uploadForm input[type="file"]');
  if (input) {
    input.addEventListener('change', previewUploadImage);
  }
});
const API_KEY = 'live_ezNEhB7jjpoO84Wy6CTxTN5QlZVtZ6fPdeik6eYyl1hfCCEcbUtlucwfUffHTskk';
const API_URL_RANDOM = 'https://api.thecatapi.com/v1/images/search?limit=6';
const API_URL_FAVOTITES = 'https://api.thecatapi.com/v1/favourites';
const API_URL_DELETE_FAVOTITES = (id) => `https://api.thecatapi.com/v1/favourites/${id}`;
const API_URL_UPLOAD = 'https://api.thecatapi.com/v1/images/upload';

const spanError = document.getElementById('error')

async function loadRandomMichis() {
  const res = await fetch(API_URL_RANDOM, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': API_KEY,
    },
  });
  const data = await res.json();
  console.log('Random')
  console.log(data)

  if (res.status !== 200) {
    spanError.innerHTML = "Hubo un error: " + res.status;
  } else {
  const img1 = document.getElementById('img1');
  const img2 = document.getElementById('img2');
  const img3 = document.getElementById('img3');
  const img4 = document.getElementById('img4');
  const img5 = document.getElementById('img5');
  const img6 = document.getElementById('img6');
  const btn1 = document.getElementById('btn1');
  const btn2 = document.getElementById('btn2');
  const btn3 = document.getElementById('btn3');
  const btn4 = document.getElementById('btn4');
  const btn5 = document.getElementById('btn5');
  const btn6 = document.getElementById('btn6');

  img1.src = data[0].url;
  img2.src = data[1].url;
  img3.src = data[2].url;
  img4.src = data[3].url;
  img5.src = data[4].url;
  img6.src = data[5].url;

  btn1.onclick = () => saveFavouriteMichi(data[0].id);
  btn2.onclick = () => saveFavouriteMichi(data[1].id);
  btn3.onclick = () => saveFavouriteMichi(data[2].id);
  btn4.onclick = () => saveFavouriteMichi(data[3].id);
  btn5.onclick = () => saveFavouriteMichi(data[4].id);
  btn6.onclick = () => saveFavouriteMichi(data[5].id);
  }
  loadFavouriteMichis();
}

async function saveFavouriteMichi(id) {
  const res = await fetch(API_URL_FAVOTITES, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': API_KEY,
    },
    body: JSON.stringify({
      image_id: id
    })
  });
  const data = await res.json();

  console.log('Save')
  console.log('Status:', res.status)
  console.log('Response data:', data)
  loadFavouriteMichis();
}

async function loadFavouriteMichis() {
  const res = await fetch(API_URL_FAVOTITES, {
    method: 'GET',
    headers: {
      'x-api-key': API_KEY,
    },
  });
  const data = await res.json();
  console.log('Favoritos')
  console.log(data)
  
  if (res.status !== 200) {
    spanError.innerHTML = "Hubo un error: " + res.status + (data.message ? " - " + data.message : "");
  } else {
    // Render favoritos como tarjetas en fila con imagen circular y botón X
    const section = document.getElementById('favoriteMichis');
    section.innerHTML = '';
    const h2 = document.createElement('h2');
    h2.innerText = 'Michis favoritos';
    section.appendChild(h2);
    const track = document.createElement('div');
    track.className = 'match-track';
    data.forEach(michi => {
      const card = document.createElement('article');
      card.className = 'match-card';
      const img = document.createElement('img');
      img.width = 100;
      img.height = 100;
      img.alt = 'Foto gatito favorito';
      if (michi.image && michi.image.url) img.src = michi.image.url;
      const btn = document.createElement('button');
      btn.className = 'remove-btn';
      btn.innerText = '✖';
      btn.title = 'Sacar michi de favoritos';
      btn.onclick = async () => {
        btn.disabled = true;
        try {
          await deleteFavouriteMichi(michi.id);
        } catch (error) {
          spanError.innerHTML = 'Hubo un error al eliminar el michi de favoritos.';
        }
        btn.disabled = false;
      };
      card.appendChild(img);
      card.appendChild(btn);
      track.appendChild(card);
    });
    section.appendChild(track);
  }
}

async function deleteFavouriteMichi(id) {
  const res = await fetch(API_URL_DELETE_FAVOTITES(id), {
    method: 'DELETE',
    headers: {
      'x-api-key': API_KEY,
    },
  });
  const data = await res.json();

  console.log('Delete')
  console.log('Status:', res.status)
  console.log('Response data:', data)
  loadFavouriteMichis();
}

// Previsualizar imagen subida en el form
function previewUploadImage() {
  const input = document.querySelector('#uploadForm input[type="file"]');
  const preview = document.getElementById('uploadPreview');
  if (input.files && input.files[0]) {
    const reader = new FileReader();
    reader.onload = function(e) {
      preview.src = e.target.result;
      preview.style.display = 'block';
    };
    reader.readAsDataURL(input.files[0]);
  } else {
    preview.src = '';
    preview.style.display = 'none';
  }
}

async function uploadMichi() {
  const form = document.getElementById('uploadForm');
  const formData = new FormData(form);

  console.log(formData.get('file'));

  const res = await fetch(API_URL_UPLOAD, {
    method: 'POST',
    headers: {
      'x-api-key': API_KEY,
    },
    body: formData
  });
  const data = await res.json();
  console.log('Upload status:', res.status);
  console.log('Upload response:', data);

  if (res.status === 201) {
    form.reset();
    const preview = document.getElementById('uploadPreview');
    if (preview) {
      preview.src = '';
      preview.style.display = 'none';
    }
  }
}

// --- Michi Modal JS ---
function openMichiModal(imgUrl, likeFn, nopeFn) {
  const modal = document.getElementById('michiModal');
  const modalImg = document.getElementById('michiModalImg');
  const modalLike = document.getElementById('michiModalLike');
  const modalNope = document.getElementById('michiModalNope');
  const modalClose = document.getElementById('michiModalClose');
  modalImg.src = imgUrl;
  modal.style.display = 'flex';
  modalLike.onclick = likeFn;
  modalNope.onclick = nopeFn;
  modalClose.onclick = closeMichiModal;

  // Cerrar al hacer click fuera del contenido
  modal.onclick = function(e) {
    if (e.target === modal || e.target.classList.contains('michi-modal-bg')) {
      closeMichiModal();
    }
  };

  // Cerrar con ESC
  document.onkeydown = function(e) {
    if (e.key === 'Escape') closeMichiModal();
  };
}

function closeMichiModal() {
  const modal = document.getElementById('michiModal');
  const modalImg = document.getElementById('michiModalImg');
  const modalLike = document.getElementById('michiModalLike');
  const modalNope = document.getElementById('michiModalNope');
  modal.style.display = 'none';
  modalImg.src = '';
  modalLike.onclick = null;
  modalNope.onclick = null;
  document.onkeydown = null;
}

// Asignar evento a las imágenes de Michis Aleatorios
function setupMichiModalEvents() {
  for (let i = 1; i <= 6; i++) {
    const img = document.getElementById('img' + i);
    const btnLike = document.getElementById('btn' + i);
    const btnNope = document.querySelector('.carousel-card:nth-child(' + i + ') .tinder-btn.nope');
    if (img) {
      img.onclick = () => {
        // Usar la función actual de favorito y de eliminar
        openMichiModal(
          img.src,
          btnLike ? btnLike.onclick : null,
          btnNope ? btnNope.onclick : null
        );
      };
    }
  }
}

document.addEventListener('DOMContentLoaded', setupMichiModalEvents);

// --- Modal lógica para subir michi ---
document.addEventListener('DOMContentLoaded', function() {
  // Abrir modal
  const openBtn = document.getElementById('openUploadModal');
  const modal = document.getElementById('uploadModal');
  const closeBtn = document.getElementById('closeUploadModal');
  openBtn.addEventListener('click', () => {
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  });
  closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
    document.body.style.overflow = '';
    resetUploadModal();
  });
  // Cerrar al hacer click fuera del contenido
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.style.display = 'none';
      document.body.style.overflow = '';
      resetUploadModal();
    }
  });
  // Previsualizar imagen
  const input = document.querySelector('#uploadFormModal input[type="file"]');
  const preview = document.getElementById('uploadPreviewModal');
  input.addEventListener('change', function() {
    if (input.files && input.files[0]) {
      const reader = new FileReader();
      reader.onload = function(e) {
        preview.src = e.target.result;
        preview.style.display = 'block';
      };
      reader.readAsDataURL(input.files[0]);
    } else {
      preview.src = '';
      preview.style.display = 'none';
    }
  });
  // Subir imagen y cerrar modal
  const uploadBtn = document.getElementById('uploadMichiModalBtn');
  uploadBtn.addEventListener('click', async function() {
    uploadBtn.disabled = true;
    await uploadMichiModal();
    uploadBtn.disabled = false;
    modal.style.display = 'none';
    document.body.style.overflow = '';
    resetUploadModal();
  });
});

function resetUploadModal() {
  const input = document.querySelector('#uploadFormModal input[type="file"]');
  const preview = document.getElementById('uploadPreviewModal');
  input.value = '';
  preview.src = '';
  preview.style.display = 'none';
}

async function uploadMichiModal() {
  const form = document.getElementById('uploadFormModal');
  const formData = new FormData(form);
  const res = await fetch('https://api.thecatapi.com/v1/images/upload', {
    method: 'POST',
    headers: {
      'x-api-key': API_KEY,
    },
    body: formData,
  });
  if (res.status === 201) {
    // Imagen subida correctamente
    loadFavouriteMichis();
  } else {
    alert('Error al subir el michi');
  }
}

loadRandomMichis();
loadFavouriteMichis();
