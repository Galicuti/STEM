(() => {
    const E = ECO, { $, esc } = E;
    function compost() {
        const ratio = +$('compost-ratio').value, moisture = $('compost-moisture').value, air = $('compost-air').checked, safe = $('compost-safe').checked;
        $('compost-ratio-label').textContent = ratio + ':1';
        const notes = [];
        if (ratio < 2)
            notes.push('Tăng vật liệu nâu.');
        if (ratio > 3)
            notes.push('Kiểm tra lượng vật liệu xanh.');
        if (moisture === 'dry')
            notes.push('Hỗn hợp quá khô.');
        if (moisture === 'wet')
            notes.push('Quá ẩm: kiểm tra thoát nước.');
        if (!air)
            notes.push('Cần thông khí phù hợp.');
        if (!safe)
            notes.push('Không triển khai thật khi nguyên liệu hoặc giám sát chưa phù hợp.');
        const result = notes.length ? notes.join(' ') : 'Điều kiện mô phỏng thuận lợi theo hướng dẫn tham khảo.';
        $('compost-result').className = 'notice ' + (notes.length ? 'warn' : '');
        $('compost-result').textContent = result;
        $('compost-art').innerHTML = `<svg viewBox="0 0 360 205" role="img" aria-label="Thùng ủ mô phỏng"><rect x="92" y="10" width="176" height="17" rx="5" fill="#3e7554"/><path d="M102 27H258L242 190H118Z" fill="#c9e0ce" stroke="#3e7554" stroke-width="3"/>${Array.from({ length: 12 }, (_, i) => `<path d="M${106 + i} ${34 + i * 12}H${254 - i}L${253 - i} ${46 + i * 12}H${107 + i}Z" fill="${i < Math.round(12 * ratio / (ratio + 1)) ? '#ad8a58' : '#79a959'}"/>`).join('')}${air ? [55, 85, 115, 145].map(y => `<circle cx="109" cy="${y}" r="3" fill="#3e7554"/><path d="M62 ${y}h36l-7 -5m7 5l-7 5" stroke="#6398ad" stroke-width="2" fill="none"/>`).join('') : ''}<text x="180" y="201" text-anchor="middle" font-size="11" fill="#315a47">Tỷ lệ thể tích minh họa</text></svg>`;
        return {
            ratio,
            moisture: $('compost-moisture').selectedOptions[0].text,
            air,
            safe,
            result,
            limit: 'Định tính, không dự báo thời gian tạo phân'
        };
    }
    E.on(['compost-ratio', 'compost-moisture', 'compost-air', 'compost-safe'], 'input', compost);
    $('compost-save').onclick = () => E.record('compost', 'Thiết kế thùng ủ', compost(), ['compost']);
    const sequences = {
        plastic: ['Thu gom', 'Phân loại', 'Làm sạch', 'Nghiền', 'Tạo hạt', 'Sản phẩm mới'],
        paper: ['Thu gom', 'Phân loại', 'Tạo bột giấy', 'Xử lý bột', 'Sản xuất giấy'],
        metal: ['Thu gom', 'Phân loại', 'Xử lý công nghiệp', 'Thu hồi kim loại', 'Sản phẩm mới']
    };
    let order = [];
    function factory() {
        const seq = sequences[$('factory-type').value];
        $('factory-options').innerHTML = '';
        [...seq].reverse().forEach(step => {
            const b = document.createElement('button');
            b.className = 'btn small';
            b.textContent = step;
            b.disabled = order.includes(step);
            b.onclick = () => {
                order.push(step);
                factory();
            };
            $('factory-options').append(b);
        });
        $('factory-order').innerHTML = order.map((s, i) => `<span>${i + 1}. ${esc(s)}</span>`).join('');
    }
    function reset() {
        order = [];
        factory();
        $('factory-result').textContent = 'Chưa hoàn thành.';
    }
    $('factory-type').onchange = reset;
    $('factory-reset').onclick = reset;
    $('factory-check').onclick = () => {
        const seq = sequences[$('factory-type').value];
        if (order.length !== seq.length) {
            $('factory-result').textContent = 'Chọn đủ các công đoạn.';
            return;
        }
        const correct = seq.every((s, i) => s === order[i]);
        $('factory-result').textContent = correct ? 'Đúng trình tự giản lược. Đã lưu kết quả.' : 'Chưa đúng. Hãy suy nghĩ về vai trò làm sạch, phân loại và xử lý.';
        if (correct)
            E.record('factory', 'Dây chuyền ' + $('factory-type').selectedOptions[0].text, { order: [...order] }, ['epaRecycle']);
    };
    $('design-save').onclick = () => {
        const plan = $('design-plan').value.trim(), test = $('design-test').value.trim();
        if (!plan || !test)
            return E.toast('Điền phương án và tiêu chí kiểm thử.');
        E.record('design', 'Giảm ly dùng một lần', { plan, test }, ['bank']);
    };
    compost();
    reset();
})();
