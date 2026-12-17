'use strict';
import { $ } from './dom.js';

// ============ 模态框通用 ============
function openModal(title, bodyHtml, buttons) {
  $('#modal').classList.remove('wide');
  $('#modalTitle').textContent = title;
  $('#modalBody').innerHTML = bodyHtml;
  $('#modalFoot').innerHTML = '';
  buttons.forEach(b => {
    const el = document.createElement('button');
    el.className = 'btn ' + (b.cls || 'ghost');
    el.textContent = b.text;
    el.addEventListener('click', b.fn);
    $('#modalFoot').appendChild(el);
  });
  $('#modalMask').hidden = false;
}
function closeModal() { $('#modalMask').hidden = true; $('#modal').classList.remove('wide'); }
$('#btnCloseModal').addEventListener('click', closeModal);
$('#modalMask').addEventListener('click', e => { if (e.target.id === 'modalMask') closeModal(); });

export { openModal, closeModal };
