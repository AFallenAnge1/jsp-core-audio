/* Floating "Learn Excel with Pip" button. Loaded by one script tag in index.html. */
(function () {
  var link = document.createElement('a');
  link.href = 'https://deadline.jspcoreaudio.com';
  link.target = '_blank';
  link.rel = 'noopener';
  link.setAttribute('aria-label', 'Learn Excel with Pip');
  link.style.cssText = 'position:fixed;right:20px;bottom:20px;z-index:250;display:flex;flex-direction:column;align-items:center;text-decoration:none;font:700 13px/1.2 system-ui,sans-serif;color:#14213d;transition:transform .2s ease';
  link.innerHTML = '<img src="/pip-icon.png" alt="" width="64" height="78" style="display:block;filter:drop-shadow(0 3px 5px rgba(0,0,0,.45))">'
    + '<span style="background:#ffe66d;border:2px solid #14213d;border-radius:14px;padding:3px 10px;margin-top:-6px;white-space:nowrap">Learn Excel with Pip</span>';
  link.addEventListener('mouseenter', function () { link.style.transform = 'translateY(-4px)'; });
  link.addEventListener('mouseleave', function () { link.style.transform = 'none'; });
  document.body.appendChild(link);
})();
