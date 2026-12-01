/* Offline sorting challenge: drag/drop and keyboard/touch-friendly select then choose. */
(() => {
    const E = ECO, { $, esc } = E;
    const objects = [
        ['peel','Vỏ chuối','food','Vỏ chuối thuộc nhóm chất thải thực phẩm.','<path d="M13 17Q27 64 65 19Q64 65 36 66Q16 56 13 17Z" fill="#e9c74d" stroke="#997629" stroke-width="2"/><path d="M12 15l6 8m47-5l-4 9" stroke="#745932" stroke-width="4"/>'],
        ['bottle','Chai nhựa sạch','recycle','Chai sạch được điểm thu gom trong tình huống này tiếp nhận.','<rect x="29" y="8" width="22" height="10" rx="3" fill="#397e9b"/><path d="M29 18v8Q19 30 19 40v29h42V40Q61 30 51 26v-8Z" fill="#9cd0e1" stroke="#397e9b" stroke-width="2"/><rect x="19" y="40" width="42" height="17" fill="#e8f4f7"/>'],
        ['carton','Bìa carton khô','recycle','Giấy và carton sạch, khô được tiếp nhận để tái chế.','<path d="M12 29L40 13 69 28 40 45Z" fill="#e0b778"/><path d="M12 29v29l28 15V45Z" fill="#b98b50"/><path d="M40 45l29-17v29L40 73Z" fill="#caa16b"/><path d="M28 21l29 16" stroke="#977140" stroke-width="3"/>'],
        ['dirty','Giấy dính dầu','other','Giấy bẩn không được cơ sở tái chế thông thường tiếp nhận trong tình huống này.','<path d="M17 12h46v55H17Z" fill="#e7ddc9" stroke="#b09b76" stroke-width="2"/><path d="M24 22h30M24 29h20" stroke="#9eaa9b" stroke-width="2"/><ellipse cx="42" cy="46" rx="15" ry="11" fill="#b9974e" opacity=".75"/>'],
        ['apple','Lõi táo','food','Lõi táo là chất thải thực phẩm.','<path d="M17 15Q40 25 63 15L55 31Q40 39 55 48L63 65Q40 55 17 65L25 48Q40 39 25 31Z" fill="#e8df9b" stroke="#b6a05b" stroke-width="2"/><path d="M17 15Q40 4 63 15M17 65Q40 76 63 65" stroke="#b85a4e" stroke-width="5" fill="none"/><path d="M40 13l3-8" stroke="#76532c" stroke-width="4"/>'],
        ['can','Lon nhôm sạch','recycle','Lon nhôm sạch được thu hồi ở điểm tái chế trong tình huống.','<rect x="23" y="16" width="34" height="51" rx="7" fill="#9baeb5" stroke="#607b83" stroke-width="2"/><ellipse cx="40" cy="16" rx="17" ry="6" fill="#dce5e8" stroke="#607b83"/><rect x="23" y="32" width="34" height="18" fill="#4b8f7a"/>'],
        ['battery','Pin cũ','hazard','Pin cần thu gom chuyên biệt. Không tháo, đốt hoặc bỏ chung rác thường.','<rect x="27" y="16" width="26" height="52" rx="5" fill="#6c7c76"/><rect x="34" y="9" width="12" height="7" rx="2" fill="#aab8b4"/><rect x="27" y="25" width="26" height="13" fill="#d8ad61"/><path d="M35 31h10m-5-5v10" stroke="#39453e" stroke-width="2"/>'],
        ['glass','Chai thủy tinh nguyên','recycle','Chai thủy tinh nguyên, sạch được điểm thu gom giả định tiếp nhận.','<path d="M32 9h16v17q14 8 14 20v23H18V46q0-12 14-20Z" fill="#9fc7a4" stroke="#4e8872" stroke-width="2"/><rect x="18" y="44" width="44" height="16" fill="#e6e8d2"/><path d="M28 34v24" stroke="#d6ead5" stroke-width="3"/>']
    ];
    const bins = [['recycle','Tái sử dụng / tái chế','#397e9b'],['food','Chất thải thực phẩm','#438b5a'],['other','Rác sinh hoạt khác','#697f8d'],['hazard','Điểm thu gom nguy hại','#a55c58']];
    let selected = null, done = new Set(), misses = 0;
    const svg = path => `<svg viewBox="0 0 80 80" aria-hidden="true">${path}</svg>`;
    function render() {
        $('game-items').innerHTML = objects.map(([id,name,bin,reason,p])=>`<button type="button" class="game-item${selected===id?' selected':''}${done.has(id)?' done':''}" data-waste="${id}" draggable="${!done.has(id)}" ${done.has(id)?'disabled':''} aria-pressed="${selected===id}">${svg(p)}<span>${esc(name)}${done.has(id)?' ✓':''}</span></button>`).join('');
        $('game-bins').innerHTML = bins.map(([id,name,c])=>`<button type="button" class="game-bin" data-bin="${id}"><svg viewBox="0 0 90 100" aria-hidden="true"><rect x="16" y="20" width="58" height="10" rx="3" fill="${c}"/><path d="M22 32H68L63 88H27Z" fill="${c}"/><rect x="36" y="10" width="18" height="10" rx="3" fill="${c}"/><path d="M36 44v32m9-32v32m9-32v32" stroke="white" opacity=".5" stroke-width="3"/></svg>${esc(name)}</button>`).join('');
        $('game-score').textContent = `${done.size*10} / ${objects.length*10}`;
        $('game-mistakes').textContent = `${misses} lần chưa đúng`;
        $('game-progress').style.width = `${done.size/objects.length*100}%`;
    }
    function choose(id, restoreFocus=false) { if(!done.has(id)&&objects.some(o=>o[0]===id)){selected=id;render();if(restoreFocus) $('game-items').querySelector(`[data-waste="${id}"]`)?.focus();} }
    function sort(id,bin) {
        const o=objects.find(x=>x[0]===id); if(!o||done.has(id)){ $('game-feedback').textContent='Hãy chọn một vật dụng trước.'; return; }
        if(o[2]===bin){done.add(id);selected=null;$('game-feedback').className='notice';$('game-feedback').textContent='Chính xác! '+o[3]+(done.size===objects.length?' Hoàn thành thử thách!':'');}
        else{misses++;selected=id;$('game-feedback').className='notice warn';$('game-feedback').textContent='Chưa đúng. '+o[3]+' Hãy thử lại.';}
        render();
    }
    $('game-items').addEventListener('click',e=>{const b=e.target.closest('[data-waste]');if(b)choose(b.dataset.waste,true);});
    $('game-items').addEventListener('dragstart',e=>{const b=e.target.closest('[data-waste]');if(!b||done.has(b.dataset.waste))return; selected=b.dataset.waste;e.dataTransfer.setData('text/plain',selected);e.dataTransfer.effectAllowed='move';});
    $('game-bins').addEventListener('click',e=>{const b=e.target.closest('[data-bin]');if(b){sort(selected,b.dataset.bin);$('game-bins').querySelector(`[data-bin="${b.dataset.bin}"]`)?.focus();}});
    $('game-bins').addEventListener('dragover',e=>{const b=e.target.closest('[data-bin]');if(b){e.preventDefault();b.classList.add('over');e.dataTransfer.dropEffect='move';}});
    $('game-bins').addEventListener('dragleave',e=>{const b=e.target.closest('[data-bin]');if(b&&!b.contains(e.relatedTarget))b.classList.remove('over');});
    $('game-bins').addEventListener('drop',e=>{const b=e.target.closest('[data-bin]');if(b){e.preventDefault();sort(e.dataTransfer.getData('text/plain'),b.dataset.bin);}});
    $('game-reset').onclick=()=>{selected=null;done=new Set();misses=0;render();$('game-feedback').className='notice';$('game-feedback').textContent='Chọn một vật dụng để bắt đầu.';};
    render();
})();
