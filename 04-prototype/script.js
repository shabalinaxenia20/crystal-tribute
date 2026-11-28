document.querySelectorAll('details').forEach((item)=>item.addEventListener('toggle',()=>{const sign=item.querySelector('summary span');sign.textContent=item.open?'−':'+'}));
