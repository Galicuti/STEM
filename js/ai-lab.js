/* Ma trận nhầm lẫn: dữ liệu giả lập tách riêng khỏi dữ liệu do nhóm kiểm thử. */
(() => {
    const E = ECO, { $, esc, item, data, fmt } = E;
    let demo = false;
    const demoIds = ['peel', 'bottle', 'carton', 'can', 'battery'];
    const counts = [[19, 1, 0, 0, 0], [1, 16, 2, 1, 0], [1, 1, 18, 0, 0], [0, 1, 0, 19, 0], [0, 1, 0, 2, 17]];
    const example = counts.flatMap((row, i) => row.flatMap((n, j) => Array.from({ length: n }, () => ({
        actual: demoIds[i],
        predicted: demoIds[j],
        condition: 'Minh họa'
    }))));
    const predictedList = [...data.items.filter(x => x.id !== 'unknown'), { id: 'unknown', name: 'Từ chối / chưa xác định' }];
    E.options('test-actual', data.items, 'bottle');
    E.options('test-predicted', predictedList, 'bottle');
    function render() {
        const rows = demo ? example : E.state.tests;
        const ids = [...new Set(rows.flatMap(x => [x.actual, x.predicted]))];
        const correct = rows.filter(r => r.actual === r.predicted).length;
        $('test-metrics').innerHTML = E.metric('Số ảnh', rows.length) + E.metric('Đúng', correct) + E.metric('Accuracy', rows.length ? fmt(correct / rows.length * 100, 1) + '%' : '—');
        $('test-label').textContent = demo ? 'DỮ LIỆU MINH HỌA – không được lưu vào kết quả thật.' : 'Dữ liệu nhóm tự xác nhận, chưa được kiểm định độc lập.';
        if (!rows.length) {
            $('confusion').textContent = 'Chưa có lần kiểm thử nào.';
            $('test-class-metrics').textContent = '';
            return;
        }
        const mat = ids.map(a => ids.map(p => rows.filter(r => r.actual === a && r.predicted === p).length));
        $('confusion').innerHTML = '<table class="matrix"><thead><tr><th>Thực tế ↓ / AI →</th>' + ids.map(id => `<th>${esc(item(id).name)}</th>`).join('') + '</tr></thead><tbody>' + mat.map((row, i) => `<tr><th>${esc(item(ids[i]).name)}</th>${row.map((n, j) => `<td class="${i === j ? 'diag' : n ? 'off' : ''}">${n}</td>`).join('')}</tr>`).join('') + '</tbody></table>';
        $('test-class-metrics').innerHTML = '<table><thead><tr><th>Nhãn</th><th>Precision</th><th>Recall</th><th>Số mẫu thật</th></tr></thead><tbody>' + ids.map((id, i) => {
            const p = mat.reduce((s, r) => s + r[i], 0), a = mat[i].reduce((s, v) => s + v, 0), tp = mat[i][i];
            return `<tr><td>${esc(item(id).name)}</td><td>${p ? fmt(tp / p * 100, 1) + '%' : '—'}</td><td>${a ? fmt(tp / a * 100, 1) + '%' : '—'}</td><td>${a}</td></tr>`;
        }).join('') + '</tbody></table>';
    }
    $('test-add').onclick = () => {
        if (!$('test-independent').checked)
            return E.toast('Xác nhận nhãn thật và ảnh độc lập trước.');
        E.state.tests.push({
            actual: $('test-actual').value,
            predicted: $('test-predicted').value,
            condition: $('test-condition').value,
            date: new Date().toISOString()
        });
        E.save();
        demo = false;
        render();
        $('test-independent').checked = false;
        E.toast('Đã thêm kết quả kiểm thử.');
    };
    $('test-from-scan').onclick = () => {
        const p = E.scan.getLast();
        if (!p)
            return E.toast('Chưa có dự đoán AI thật ở module Nhận diện.');
        $('test-predicted').value = p.id;
        E.toast('Đã điền dự đoán. Chọn nhãn thật độc lập.');
    };
    $('test-demo').onclick = () => {
        demo = true;
        render();
    };
    $('test-real').onclick = () => {
        demo = false;
        render();
    };
    E.aiLab = { render: () => {
            demo = false;
            render();
        } };
    render();
})();
