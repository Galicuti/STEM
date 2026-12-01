/* Hàm dùng chung, lưu phiên, xuất tệp. Không lưu ảnh hoặc thông tin định danh mặc định. */
window.ECO = (() => {
    const $ = id => document.getElementById(id);
    const data = window.ECO_DATA;
    const key = 'ecosort-ai-v2';
    const blank = () => ({
        records: [],
        tests: [],
        surveys: [],
        report: {},
        persist: false
    });
    let state = blank();
    try {
        const saved = JSON.parse(localStorage.getItem(key) || 'null');
        if (saved?.persist && Array.isArray(saved.records) && Array.isArray(saved.tests) && Array.isArray(saved.surveys))
            state = { ...blank(), ...saved };
    }
    catch (_) { /* file:// hoặc trình duyệt chặn lưu trữ */ }
    const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[c]));
    const item = id => data.items.find(x => x.id === id) || data.items.at(-1);
    const fmt = (n, d = 2) => Number(n).toLocaleString('vi-VN', { maximumFractionDigits: d });
    const num = (id, min = 0, max = 1e6) => {
        const raw = $(id).value.trim();
        const v = Number(raw);
        return raw && Number.isFinite(v) && v >= min && v <= max ? v : null;
    };
    const toast = message => {
        $('toast').textContent = message;
        $('toast').classList.add('show');
        clearTimeout(toast.timer);
        toast.timer = setTimeout(() => $('toast').classList.remove('show'), 2800);
    };
    const save = () => {
        try {
            if (state.persist)
                localStorage.setItem(key, JSON.stringify(state));
            else
                localStorage.removeItem(key);
        }
        catch (_) {
            if (state.persist)
                toast('Không thể lưu trên thiết bị; dữ liệu vẫn còn trong phiên.');
        }
        $('home-count').textContent = state.surveys.length;
    };
    const record = (type, title, details, sources = []) => {
        state.records.push({
            type,
            title,
            details,
            sources,
            date: new Date().toISOString()
        });
        save();
        toast('Đã lưu minh chứng vào hồ sơ.');
    };
    const options = (id, list, first) => {
        $(id).innerHTML = list.map(x => `<option value="${esc(x.id)}">${esc(x.name)}</option>`).join('');
        if (first)
            $(id).value = first;
    };
    const on = (ids, event, fn) => ids.forEach(id => $(id).addEventListener(event, fn));
    const sources = ids => [...new Set(ids)].filter(id => data.sources[id]).map(id => `<a class="source-link" target="_blank" rel="noopener noreferrer" href="${esc(data.sources[id].url)}">${esc(data.sources[id].title)} ↗</a>`).join('<br>');
    const bars = (rows, max = Math.max(1, ...rows.map(r => r.value))) => rows.map(r => `<div class="bar-row"><span>${esc(r.label)}</span><div class="bar-track"><div class="bar-fill" style="width:${Math.max(0, Math.min(100, r.value / max * 100))}%;background:${r.color || '#438a65'}"></div></div><strong>${esc(r.text ?? fmt(r.value))}</strong></div>`).join('');
    const metric = (label, value) => `<article><small>${esc(label)}</small><strong>${esc(value)}</strong></article>`;
    const download = (name, content, type) => {
        const url = URL.createObjectURL(new Blob([content], { type }));
        const a = document.createElement('a');
        a.href = url;
        a.download = name;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 2000);
    };
    const reset = () => {
        state = blank();
        save();
    };
    const route = name => {
        location.hash = name;
    };
    const decision = (x, condition, accept) => {
        if (x.kind === 'hazard')
            return {
                label: 'Cần thu gom chuyên biệt',
                tone: 'error',
                note: 'Không bỏ vào thùng thông thường. Báo người phụ trách.'
            };
        if (x.kind === 'mixed')
            return {
                label: 'Chưa xác định thành phần',
                tone: 'warn',
                note: 'Không gán mốc chung. Không tự mở túi rác lạ.'
            };
        if (x.group === 'food' && x.id !== 'leaf')
            return {
                label: 'Nhóm 2 – Chất thải thực phẩm',
                tone: '',
                note: 'Tách riêng và chuyển giao phù hợp; compost chỉ với nguyên liệu an toàn.'
            };
        if (x.id === 'leaf')
            return {
                label: 'Hữu cơ – xác nhận quy định thu gom',
                tone: 'warn',
                note: 'Lá cây có thể dùng làm nguyên liệu nâu; phân loại theo nơi triển khai.'
            };
        if (condition === 'clean' && accept === 'yes')
            return {
                label: 'Nhóm 1 – Có khả năng tái sử dụng, tái chế',
                tone: '',
                note: 'Đã xác nhận điều kiện và nơi tiếp nhận.'
            };
        if (accept === 'no')
            return {
                label: 'Nhóm 3 – Chất thải sinh hoạt khác',
                tone: 'warn',
                note: 'Nếu không có luồng thu hồi phù hợp, chuyển theo hướng dẫn địa phương.'
            };
        return {
            label: 'Cần xác nhận thêm',
            tone: 'warn',
            note: 'Kiểm tra tình trạng, ký hiệu và khả năng tiếp nhận trước khi kết luận.'
        };
    };
    return {
        $,
        data,
        get state() {
            return state;
        },
        esc,
        item,
        fmt,
        num,
        toast,
        save,
        record,
        options,
        on,
        sources,
        bars,
        metric,
        download,
        reset,
        route,
        decision
    };
})();
