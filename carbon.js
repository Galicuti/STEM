(() => {
    const E = ECO, { $, fmt } = E;
    function methane() {
        const m = E.num('methane', 0, 100000);
        $('methane-result').textContent = m === null ? 'Nhập khối lượng hợp lệ' : fmt(m * 28) + ' kg CO₂e';
        $('methane-bars').innerHTML = m === null ? '' : E.bars([{
                label: 'CH₄',
                value: m,
                text: fmt(m) + ' kg'
            }, {
                label: 'CO₂e',
                value: m * 28,
                text: fmt(m * 28) + ' kg'
            }]);
    }
    $('methane').addEventListener('input', methane);
    const notes = {
        gas: 'Chất hữu cơ trong điều kiện thiếu oxy có thể sinh CH₄. Mức phát thải phụ thuộc điều kiện và hệ thống thu hồi khí.',
        water: 'Nước rỉ rác không được kiểm soát có thể mang chất ô nhiễm vào đất và nguồn nước.',
        plastic: 'Nhựa có thể phong hóa, phân mảnh và phát tán. Không mặc định đã biến mất.',
        hazard: 'Pin, bóng đèn và dư lượng hóa chất cần luồng xử lý chuyên biệt. Không tự mở hoặc đốt.'
    };
    function pollution() {
        const k = $('pollution-select').value;
        $('pollution-note').textContent = notes[k];
        $('pollution-art').innerHTML = `<svg viewBox="0 0 360 210" role="img" aria-label="Mặt cắt bãi rác giản lược"><rect width="360" height="210" rx="12" fill="#dceee8"/><rect y="98" width="360" height="76" fill="#b8a082"/><rect y="174" width="360" height="36" fill="#8abacb"/><path d="M45 98l38-28 34 7 40-38 47 24 28-8 55 43z" fill="#7b8876"/><g stroke="${k === 'gas' ? '#ba623b' : '#9baaa0'}" stroke-width="${k === 'gas' ? 4 : 2}" stroke-dasharray="6 4" fill="none"><path d="M100 71Q90 44 100 19M160 47Q150 20 160 5M215 62Q205 39 215 13"/></g><g stroke="${k === 'water' || k === 'hazard' ? '#b76338' : '#6b8e6f'}" stroke-width="${k === 'water' || k === 'hazard' ? 4 : 2}" stroke-dasharray="6 4" fill="none"><path d="M109 100Q115 140 140 184M180 100Q174 145 190 188M235 100Q222 144 235 184"/></g>${Array.from({ length: 16 }, (_, i) => `<rect x="${74 + i * 37 % 170}" y="${75 + i * 13 % 23}" width="8" height="4" rx="1" fill="${k === 'plastic' ? '#eac64b' : '#b7cdb9'}"/>`).join('')}<g font-size="11" fill="#244e3b"><text x="12" y="22">Khí thải</text><text x="267" y="86">Rác</text><text x="11" y="144">Đất</text><text x="11" y="199">Nước ngầm</text></g></svg>`;
    }
    $('pollution-select').addEventListener('change', pollution);
    // Khoi tao cac chuc nang con lai
    methane();
    pollution();

})();
