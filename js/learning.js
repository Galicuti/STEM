/* Link confirmed waste between the three learning modules. */
(() => {
    const E = ECO, { $, item, esc, data } = E;
    let context = null;
    E.options('solution-item', data.items, 'unknown');
    function impact() {
        const x = item($('decomp-item').value);
        $('impact-profile').innerHTML = `<h3>${esc(x.name)}</h3><p>${esc(x.risk)}</p><p><strong>Mốc tham khảo:</strong> ${esc(x.time)}</p>${E.sources(x.sources)}`;
    }
    function solution() {
        const x = item($('solution-item').value), c = context?.id === x.id ? context : null;
        const d = E.decision(x, c?.condition || 'unknown', c?.accept || 'unknown');
        $('solution-context').className = 'result ' + d.tone;
        $('solution-context').innerHTML = `<h3>${esc(x.name)}</h3><p>${esc(d.label)}. ${esc(d.note)}</p><p><strong>Hành động:</strong> ${esc(x.action)}</p><p class="hint">${c ? (c.ai ? 'Dữ liệu từ AI đã được người dùng xác nhận.' : 'Dữ liệu từ xác nhận thủ công.') : 'Vật dụng chọn thủ công; chưa xác nhận điều kiện tiếp nhận.'}</p>${E.sources(['law','guide',...x.sources])}`;
    }
    function syncButtons() {
        const ready = $('scan-confirm').checked;
        $('scan-impact').disabled = !ready;
        $('scan-solution').disabled = !ready;
    }
    function capture() {
        if (!$('scan-confirm').checked) return false;
        const id = $('scan-item').value, last = E.scan.getLast();
        context = {id, condition:$('scan-condition').value, accept:$('scan-accept').value, ai:!!last && last.id === id};
        $('decomp-item').value = id;
        $('decomp-item').dispatchEvent(new Event('input'));
        $('solution-item').value = id;
        solution();
        return true;
    }
    $('scan-confirm').addEventListener('change', () => { syncButtons(); if ($('scan-confirm').checked) capture(); });
    // UI can clear confirmation when prediction, sample, or image changes.
    new MutationObserver(syncButtons).observe($('scan-result'), {childList:true,subtree:true});
    $('scan-save').addEventListener('click',capture);
    $('scan-impact').onclick = () => { if(capture()) E.route('decomp'); };
    $('scan-solution').onclick = () => { if(capture()) E.route('solutions'); };
    $('decomp-item').addEventListener('input',impact);
    $('decomp-item').addEventListener('change',impact);
    $('solution-item').addEventListener('change',solution);
    $('impact-solution').onclick = () => { $('solution-item').value = $('decomp-item').value; solution(); E.route('solutions'); };
    impact(); solution(); syncButtons();
})();
