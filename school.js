(() => {
    const E = ECO, { $, data, esc, fmt } = E;
    let demo = false;
    const samples = [{
            date: '2026-11-02',
            area: 'Căn tin',
            group: 'food',
            mass: 9,
            total: 20,
            correct: 9,
            note: 'Minh họa'
        }, {
            date: '2026-11-09',
            area: 'Lớp học',
            group: 'plastic',
            mass: 6,
            total: 20,
            correct: 12,
            note: 'Minh họa'
        }, {
            date: '2026-11-16',
            area: 'Lớp học',
            group: 'paper',
            mass: 5,
            total: 20,
            correct: 14,
            note: 'Minh họa'
        }, {
            date: '2026-11-23',
            area: 'Sân trường',
            group: 'metal',
            mass: 2,
            total: 20,
            correct: 16,
            note: 'Minh họa'
        }, {
            date: '2026-11-23',
            area: 'Căn tin',
            group: 'other',
            mass: 2,
            total: 5,
            correct: 4,
            note: 'Minh họa'
        }];
    E.options('school-group', Object.entries(data.groups).map(([id, name]) => ({ id, name })), 'food');
    const today = new Date();
    $('school-date').value = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    function render() {
        const rows = demo ? samples : E.state.surveys;
        const mass = rows.reduce((s, r) => s + r.mass, 0), total = rows.reduce((s, r) => s + r.total, 0), correct = rows.reduce((s, r) => s + r.correct, 0);
        $('school-metrics').innerHTML = E.metric('Khối lượng', fmt(mass) + ' kg') + E.metric('Bỏ đúng', total ? fmt(correct / total * 100, 1) + '%' : '—') + E.metric('Bản ghi', rows.length);
        $('school-demo').textContent = demo ? 'Về dữ liệu thật' : 'Xem minh họa';
        $('school-chart').innerHTML = `<h3>${demo ? 'Dữ liệu minh họa' : 'Thành phần khảo sát'} (kg)</h3>` + E.bars(Object.entries(data.groups).map(([id, label]) => ({ label, value: rows.filter(x => x.group === id).reduce((s, r) => s + r.mass, 0) })), Math.max(1, mass));
        const days = [...new Set(rows.map(r => r.date))].sort();
        $('school-trend').innerHTML = '<h3>Tỷ lệ đúng theo ngày</h3>' + E.bars(days.map(date => {
            const rr = rows.filter(r => r.date === date);
            const n = rr.reduce((s, r) => s + r.total, 0), c = rr.reduce((s, r) => s + r.correct, 0);
            return {
                label: date,
                value: c / n * 100,
                text: fmt(c / n * 100, 1) + '%'
            };
        }), 100);
        $('school-table').innerHTML = rows.length ? '<table><thead><tr><th>Ngày</th><th>Khu vực</th><th>Vật liệu</th><th>kg</th><th>Đúng / tổng</th><th>Ghi chú</th><th></th></tr></thead><tbody>' + rows.map((r, i) => `<tr><td>${esc(r.date)}</td><td>${esc(r.area)}</td><td>${esc(data.groups[r.group])}</td><td>${fmt(r.mass)}</td><td>${r.correct}/${r.total}</td><td>${esc(r.note)}</td><td>${demo ? 'Minh họa' : `<button class="btn small danger" data-delete="${i}">Xóa</button>`}</td></tr>`).join('') + '</tbody></table>' : 'Chưa có dữ liệu khảo sát.';
    }
    $('school-add').onclick = () => {
        const mass = E.num('school-mass'), total = E.num('school-total', 1), correct = E.num('school-correct'), date = $('school-date').value;
        if (mass === null || total === null || correct === null || !Number.isInteger(total) || !Number.isInteger(correct) || correct > total || !date)
            return E.toast('Kiểm tra ngày, khối lượng và số đúng ≤ tổng.');
        E.state.surveys.push({
            date,
            area: $('school-area').value,
            group: $('school-group').value,
            mass,
            total,
            correct,
            note: $('school-note').value.trim()
        });
        E.save();
        demo = false;
        render();
        E.toast('Đã thêm bản ghi khảo sát.');
    };
    $('school-table').onclick = e => {
        if (e.target.dataset.delete !== undefined && !demo && confirm('Xóa bản ghi khảo sát này?')) {
            E.state.surveys.splice(Number(e.target.dataset.delete), 1);
            E.save();
            render();
        }
    };
    $('school-demo').onclick = () => {
        demo = !demo;
        render();
    };
    $('school-csv').onclick = () => {
        const csv = v => {
            let s = String(v ?? '');
            if (/^[=+\-@\t\r]/.test(s))
                s = "'" + s;
            return '"' + s.replace(/"/g, '""') + '"';
        };
        const lines = [['Ngày', 'Khu vực', 'Vật liệu', 'kg', 'Tổng', 'Đúng', 'Ghi chú'], ...E.state.surveys.map(r => [r.date, r.area, data.groups[r.group], r.mass, r.total, r.correct, r.note])];
        E.download('khao-sat-ecoschool.csv', '\uFEFF' + lines.map(r => r.map(csv).join(',')).join('\r\n'), 'text/csv;charset=utf-8');
    };
    function bins() {
        const r = E.num('bin-recycle', 0, 100), f = E.num('bin-food', 0, 100), o = E.num('bin-other', 0, 100), cost = E.num('bin-cost', 0, 1e9);
        if ([r, f, o, cost].some(n => n === null) || ![r, f, o].every(Number.isInteger)) {
            $('bin-result').textContent = 'Nhập số lượng nguyên và chi phí hợp lệ.';
            return null;
        }
        const total = r + f + o;
        const note = [r, f, o].some(n => !n) ? 'Kiểm tra luồng rác chưa có thùng riêng hoặc điểm tập kết thay thế.' : 'Đã bố trí ba luồng thu gom; cần kiểm tra thực tế và dán nhãn.';
        $('bin-result').innerHTML = `<h3>${total} thùng · ${fmt(total * cost, 0)} đ</h3>${E.bars([{ label: 'Tái chế', value: r }, { label: 'Thực phẩm', value: f }, { label: 'Rác khác', value: o }])}<p>${esc(note)}</p><p class="hint">Chi phí theo giá nhập; chưa gồm vận chuyển, vận hành và thu gom chuyên biệt.</p>`;
        return {
            area: $('bin-area').value,
            recycle: r,
            food: f,
            other: o,
            cost,
            totalCost: total * cost,
            note
        };
    }
    E.on(['bin-area', 'bin-recycle', 'bin-food', 'bin-other', 'bin-cost'], 'input', bins);
    $('bin-save').onclick = () => {
        const x = bins();
        if (x)
            E.record('bins', 'Bố trí thùng phân loại', x, ['law', 'guide']);
    };
    E.school = { render: () => {
            demo = false;
            render();
        } };
    render();
    bins();
})();
