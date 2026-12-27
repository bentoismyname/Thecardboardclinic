// Each link still opens its original photograph when dialog support or JavaScript is unavailable.
(() => {
  const dialog = document.querySelector('#photo-viewer');
  if (!dialog?.showModal) return;
  const links = Array.from(document.querySelectorAll('.study-photo'));
  const swap = dialog.querySelector('.swap');
  swap.hidden = links.length < 2;
  let selected;
  function show(index) {
    if(!links[index])return;
    selected = index;
    dialog.querySelector('#photo-stage').textContent = links[index].dataset.stage;
    swap.textContent = index ? 'Show before' : 'Show after';
    const original = links[index].querySelector('img').cloneNode();
    dialog.querySelector('.photo-original').replaceChildren(original);
  }
  links.forEach((link,index) => {
    link.setAttribute('aria-haspopup','dialog');
    link.addEventListener('click',event => {
      if (event.metaKey || event.altKey || event.ctrlKey || event.shiftKey) return;
      event.preventDefault();
      show(index);
      dialog.showModal();
    });
  });
  swap.addEventListener('click',()=>show(1-selected));
  dialog.querySelector('.close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
  dialog.addEventListener('keydown',event=>{
    if (event.key==='ArrowLeft') show(0);
    if (event.key==='ArrowRight') show(1);
  });
})();
