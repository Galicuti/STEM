(() => {
    const E = ECO, { $, data, esc, fmt } = E;
    const fields = ['name', 'topic', 'hypothesis', 'claim', 'evidence', 'reason', 'limit'];
    const labels = {
        name: 'Tên nhóm',
        topic: 'Chủ đề',
        hypothesis: 'Giả thuyết',
        claim: 'Nhận định',
        evidence: 'Minh chứng',
        reason: 'Lập luận',
        limit: 'Hạn chế và cải tiến'
    };
    const values = () => Object.fromEntries(fields.map(k => [k, $('report-' + k).value.trim()]));
    function load() {
        fields.forEach(k => $('report-' + k).value = E.state.report[k] || '');
        $('persist').checked = E.state.persist;
    }
    function render() {
        const r = values(), complete = ['claim', 'evidence', 'reason'].filter(k => r[k]).length;
        $('cer-result').textContent = `${complete}/3 thành phần CER đã điền. Chỉ kiểm tra sự hiện diện, không đánh giá tính đúng khoa học.`;
        $('report-preview').innerHTML = fields.map(k => `<h3>${labels[k]}</h3><p style="white-space:pre-wrap;overflow-wrap:anywhere">${esc(r[k] || 'Chưa điền')}</p>`).join('');
        const surveys = E.state.surveys, tests = E.state.tests;
        const total = surveys.reduce((s, x) => s + x.total, 0), right = surveys.reduce((s, x) => s + x.correct, 0), mass = surveys.reduce((s, x) => s + x.mass, 0), accurate = tests.filter(x => x.actual === x.predicted).length;
        const lines = E.state.records.map((x, i) => `<div class="library-item"><h3>${i + 1}. ${esc(x.title)}</h3><small>${esc(new Date(x.date).toLocaleString('vi-VN'))}</small><pre style="white-space:pre-wrap;overflow-wrap:anywhere;font-size:12px">${esc(JSON.stringify(x.details, null, 2))}</pre>${E.sources(x.sources || [])}</div>`).join('');
        $('report-records').innerHTML = `<p>Khảo sát do nhóm nhập: ${surveys.length} bản ghi, ${fmt(mass)} kg, tỷ lệ đúng ${total ? fmt(right / total * 100, 1) + '%' : 'chưa có'}.</p><p>AI kiểm thử do nhóm xác nhận: ${tests.length} ảnh, accuracy ${tests.length ? fmt(accurate / tests.length * 100, 1) + '%' : 'chưa có'}. Không gồm dữ liệu minh họa.</p>` + lines;
        $('report-sources').innerHTML = E.sources(Object.keys(data.sources));
    }
    function save() {
        E.state.report = values();
        E.save();
        render();
    }
    E.on(fields.map(k => 'report-' + k), 'input', save);
    $('report-save').onclick = () => {
        save();
        E.toast('Đã lưu hồ sơ.');
    };
    $('report-print').onclick = () => {
        save();
        window.print();
    };
    $('report-json').onclick = () => {
        save();
        E.download('ecosort-ho-so.json', JSON.stringify({
            version: 2,
            exportedAt: new Date().toISOString(),
            ...E.state,
            sources: data.sources
        }, null, 2), 'application/json;charset=utf-8');
    };
    $('persist').onchange = () => {
        E.state.persist = $('persist').checked;
        save();
        E.toast(E.state.persist ? 'Đã bật lưu trên trình duyệt.' : 'Đã xóa bản lưu lâu dài; dữ liệu phiên vẫn còn.');
    };
    $('data-reset').onclick = () => {
        if (confirm('Xóa toàn bộ hồ sơ, khảo sát và kiểm thử của phiên?')) {
            E.reset();
            load();
            render();
            E.school.render();
            E.toast('Đã xóa dữ liệu.');
        }
    };
    E.report = { render };
    load();
    render();
})();
