/* global document, localStorage, matchMedia */
// Se ejecuta antes de pintar la página para que no aparezca en claro y luego cambie a oscuro.
// La misma regla está en src/apariencia.ts. Va en un archivo porque la seguridad del sitio no admite código en línea.
(function () {
  var guardado = null;
  try {
    guardado = localStorage.getItem('pm-apariencia');
  } catch {
    /* sin almacenamiento: se sigue al dispositivo */
  }
  var oscuro = guardado === 'oscuro' || (guardado !== 'claro' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.apariencia = oscuro ? 'oscuro' : 'claro';
})();
