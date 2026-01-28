const tooltips = document.querySelectorAll('.icon-box');

tooltips.forEach(box => {
  const tooltip = box.querySelector('.tooltip');
  let timeout;
  let lastX = 0;
  let lastY = 0;
  let tooltipDisabled = false; //______flag_____//

  box.addEventListener('mousemove', (e) => {
    if (tooltipDisabled) return; //_____tooltip disable_____//

    lastX = e.clientX;
    lastY = e.clientY + 20;
    tooltip.style.opacity = 0;

    clearTimeout(timeout);
    timeout = setTimeout(() => {
      tooltip.style.left = lastX + 'px';
      tooltip.style.top = lastY + 'px';
      tooltip.style.opacity = 1;
    }, 500);
  });

  box.addEventListener('mouseleave', () => {
    clearTimeout(timeout);
    tooltip.style.opacity = 0;
  });

  //____dropdown logic____//
  const more = box.querySelector('.more');
  if (!more) return;

  const btn = more.querySelector('.more-btn');

  btn.addEventListener('click', e => {
    e.stopPropagation();

    const isOpen = more.classList.contains('show-more-menu');

    
    document.querySelectorAll('.icon-box .more.show-more-menu').forEach(openEl => {
      openEl.classList.remove('show-more-menu');
    });

    if (!isOpen) {
      more.classList.add('show-more-menu');
      tooltipDisabled = true;     //_____disable tooltip_____//
      tooltip.style.opacity = 0;  //  hide instantly
    } else {
      more.classList.remove('show-more-menu');
      tooltipDisabled = false;    //_____enable tooltip____//
    }
  });

  document.addEventListener('click', e => {
    if (!more.contains(e.target)) {
      more.classList.remove('show-more-menu');
      tooltipDisabled = false; //____enable tooltip back____//
    }
  });
});
