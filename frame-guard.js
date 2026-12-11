// Evita que otro sitio muestre esta página dentro de un iframe (clickjacking)
var sameOrigin = false;
try { sameOrigin = window.top.location.origin === window.location.origin; } catch (e) {}
if (window.top !== window.self && !sameOrigin) {
  try { window.top.location = window.self.location.href; } catch (e) { document.documentElement.style.display = 'none'; }
}
