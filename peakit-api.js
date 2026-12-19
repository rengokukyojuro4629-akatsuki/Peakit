const PEAKIT = { API_URL: 'https://script.google.com/macros/s/AKfycbyhW91cg_SckAtia43i2fPNbQVbaLSqB5i4LusAxPuuKhrI7dEd00ugOC6QFWlwstpa/exec', WHATSAPP: '918126474629' };

function peakitCompress(file, maxKB) {
  maxKB = maxKB || 200;
  return new Promise(function (resolve, reject) {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = function () {
      URL.revokeObjectURL(url);
      let scale = Math.min(1, 1280 / Math.max(img.width, img.height));
      let quality = 0.8, data = '';
      for (let i = 0; i < 8; i++) {
        const c = document.createElement('canvas');
        c.width = Math.round(img.width * scale);
        c.height = Math.round(img.height * scale);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        data = c.toDataURL('image/jpeg', quality);
        if (data.length * 0.75 <= maxKB * 1024) break;
        quality = Math.max(0.4, quality - 0.1);
        scale *= 0.85;
      }
      resolve(data);
    };
    img.onerror = function () { reject(new Error('Could not read the image')); };
    img.src = url;
  });
}

async function peakitSend(payload) {
  if (PEAKIT.API_URL.indexOf('PASTE') === 0) { console.warn('PEAKIT: API_URL is not set yet'); return false; }
  try {
    await fetch(PEAKIT.API_URL, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) });
    return true;
  } catch (e) { return false; }
}
