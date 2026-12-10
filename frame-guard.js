// Evita que otro sitio muestre esta página dentro de un iframe (clickjacking)
if (window.top !== window.self) {
  try { window.top.location = window.self.location.href; } catch (e) { document.documentElement.style.display = 'none'; }
}
