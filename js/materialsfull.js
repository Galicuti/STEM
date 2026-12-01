/* Mô hình SVG giáo dục, có tương tác; không phải cấu trúc 3D chính xác. */
(() => {
    const E = ECO, { $, data, esc } = E;
    let layer = 1;

    // Thu vien minh hoa doc lap, khong thay doi du lieu AI.
    const M = Object.fromEntries(Object.entries(data.materials).map(([k,v]) => [k, {...v}]));
    const chemistry = 'https://openstax.org/books/chemistry-2e/pages/10-5-the-solid-state-of-matter';
    const biology = 'https://openstax.org/books/biology-2e/pages/3-chapter-summary';
    const polymers = 'https://openstax.org/books/organic-chemistry/pages/31-why-this-chapter';
    const batterySource = 'https://www.epa.gov/recycle/used-household-batteries';
    const add = (id,name,type,unit,detail,property,sources,ref,parts=[]) => {
        M[id] = {name,type,unit,detail,property,sources,ref,parts};
    };
    Object.assign(M.pet, {unit:'(C₁₀H₈O₄)ₙ | [–O–CH₂–CH₂–O–C(=O)–C₆H₄–C(=O)–]ₙ',ref:polymers});
    Object.assign(M.pe, {unit:'(C₂H₄)ₙ | [–CH₂–CH₂–]ₙ',ref:polymers});
    Object.assign(M.pp, {unit:'(C₃H₆)ₙ | [–CH₂–CH(CH₃)–]ₙ',ref:polymers});
    Object.assign(M.ps, {unit:'(C₈H₈)ₙ | [–CH₂–CH(C₆H₅)–]ₙ',ref:polymers});
    Object.assign(M.cellulose, {unit:'(C₆H₁₀O₅)ₙ | β(1→4)-glycosidic',ref:biology});
    Object.assign(M.organic, {type:'components',unit:'H₂O; C₆H₁₂O₆; (C₆H₁₀O₅)ₙ; protein; lipid',parts:['Nước','Carbohydrate','Protein','Lipid'],ref:biology});
    Object.assign(M.metal, {unit:'Al, Fe, Sn (ví dụ nguyên tố; hợp kim không có công thức chung)',ref:chemistry});
    Object.assign(M.glass, {unit:'SiO₂, Na₂O, CaO (thành phần oxide điển hình)',ref:chemistry});
    Object.assign(M.composite, {unit:'Cellulose (C₆H₁₀O₅)ₙ • PE (C₂H₄)ₙ • Al (tùy loại)'});
    Object.assign(M.battery, {unit:'Ví dụ pin kiềm: Zn, MnO₂, KOH; loại khác có hóa học khác',ref:batterySource});
    Object.assign(M.unknown, {type:'components',unit:'Không có công thức chung khi chưa biết thành phần',detail:'Các mô hình chỉ là ví dụ học tập, không xác định vật liệu của mẫu ảnh.',property:'Chọn một vật liệu đã biết trong thư viện để tìm hiểu. Không tự mở vật nghi nguy hại.',parts:['Hữu cơ','Polymer','Kim loại / kính','Vật liệu khác']});
    add('pvc','PVC – polyvinyl chloride','chain','(C₂H₃Cl)ₙ | [–CH₂–CHCl–]ₙ','Mạch carbon có nguyên tử chlorine ở nhóm thế.','Có loại cứng và mềm; tính chất phụ thuộc phụ gia.',['noaa','epaRecycle'],polymers);
    add('glucose','Glucose','components','C₆H₁₂O₆','Đường đơn có thể tồn tại ở dạng mạch hở hoặc vòng.','Nguồn năng lượng cho nhiều sinh vật.',['compost'],biology,['6 carbon','12 hydrogen','6 oxygen']);
    add('starch','Tinh bột','chain','(C₆H₁₀O₅)ₙ','Amylose chủ yếu có liên kết α(1→4); amylopectin có thêm nhánh α(1→6).','Chất dự trữ năng lượng của thực vật; có thể được enzyme phân giải.',['compost'],biology);
    add('protein','Protein','chain','[–NH–CH(R)–C(=O)–]ₙ (khung mạch minh họa)','Chuỗi amino acid nối bằng liên kết peptide; nhóm R thay đổi.','Có thể bị biến tính và thủy phân; không có công thức chung.',['compost'],biology);
    add('lipid','Lipid – triglyceride minh họa','components','Glycerol + 3 gốc acid béo (liên kết ester)','Triglyceride gồm một khung glycerol liên kết với ba acid béo.','Ít tan trong nước; không đưa dầu mỡ vào đống ủ sân vườn thông thường.',['compost'],biology,['Glycerol','Gốc acid béo 1','Gốc acid béo 2','Gốc acid béo 3']);
    add('corrugated','Carton sóng','corrugated','Cellulose (C₆H₁₀O₅)ₙ; keo và phụ gia tùy loại','Lớp giấy sóng nằm giữa các lớp giấy phẳng.','Kết cấu tăng độ cứng, chịu nén; giữ sạch và khô khi thu hồi.',['epaRecycle'],biology);
    add('electronics','Thiết bị điện tử / bóng đèn – thành phần tham khảo','components','Cu, Sn, Si, polymer; một số bóng đèn có Hg','Có thể gồm bảng mạch, dây dẫn, linh kiện và vỏ; bóng đèn có cấu tạo khác tùy loại.','Không tháo thiết bị hoặc bóng đèn; thu gom chuyên biệt.',['guide','who'],batterySource,['Dây dẫn','Linh kiện','Vỏ bảo vệ','Vật liệu cách điện']);
    add('chemical','Bao bì còn hóa chất','components','Ví dụ vỏ: PE (C₂H₄)ₙ; hóa chất bên trong chưa biết','Phân biệt vật liệu bao bì, nắp và phần dư hóa chất. Không suy ra công thức hóa chất từ ảnh.','Không mở, rửa, pha trộn hoặc tái sử dụng bao bì còn hóa chất.',['guide','who'],null,['Nắp','Vỏ bao bì','Dư lượng chưa biết']);
    add('mixed','Rác hỗn hợp / khó tái chế','components','Không có công thức chung; ví dụ cellulose, PE, Al','Có thể gồm nhiều loại vật liệu, một số bị nhiễm bẩn hoặc kết hợp nhiều lớp.','Không tự mở túi lạ; không mặc định toàn bộ rác hỗn hợp là nguy hại.',['guide','who','epaRecycle'],null,['Giấy / sợi','Nhựa','Kim loại','Thành phần chưa biết']);
    const byGroup = {
        food:['organic','glucose','starch','cellulose','protein','lipid'],
        plastic:['pet','pe','pp','ps','pvc'],
        paper:['cellulose','corrugated','composite'],
        metal:['metal','glass'],
        other:['battery','electronics','chemical','mixed']
    };
    function choices(x) {
        if (!x || x.id === 'unknown') return ['unknown'];
        if (x.id.startsWith('group_')) return byGroup[x.group] || ['unknown'];
        const special = {carton:['corrugated','cellulose'],electronics:['electronics','battery'],chemical:['chemical'],mixed:['mixed'],cup:['pp','pet','ps'],basin:['pe','pp']};
        return special[x.id] || [M[x.material] ? x.material : 'unknown'];
    }

    const wrap = inside => `<svg viewBox="0 0 360 210" role="img" aria-label="Sơ đồ vật liệu giản lược" xmlns="http://www.w3.org/2000/svg">${inside}</svg>`;
    function diagram(m) {
        if (m.type === 'components') {
            return wrap('<text x="180" y="23" text-anchor="middle" font-size="12" fill="#315a47">Sơ đồ thành phần minh họa (không phải mô hình phân tử)</text>' + m.parts.map((n,i) => {
                const x=18+(i%2)*168, y=43+Math.floor(i/2)*76;
                return `<rect x="${x}" y="${y}" width="156" height="62" rx="10" fill="${i%2?'#d3e8d1':'#b6d7c5'}" stroke="#477b64"/><text x="${x+78}" y="${y+35}" text-anchor="middle" font-size="11" fill="#19372c">${esc(n)}</text>`;
            }).join(''));
        }
        if (m.type === 'corrugated') {
            return wrap('<rect x="25" y="43" width="310" height="20" rx="3" fill="#caa375"/><path d="M25 114 Q45 60 65 114 T105 114 T145 114 T185 114 T225 114 T265 114 T305 114 T345 114" fill="none" stroke="#a87b46" stroke-width="8"/><rect x="25" y="138" width="310" height="20" rx="3" fill="#caa375"/><text x="180" y="187" text-anchor="middle" font-size="12" fill="#315a47">Giấy phẳng • giấy sóng • giấy phẳng</text>');
        }
        if (m.type === 'layers') {
            const names = ['PE – chống ẩm', 'Giấy – tạo độ cứng', 'PE – liên kết', 'Nhôm – lớp chắn', 'PE – lớp trong'];
            const colors = ['#91c9dc', '#d3b284', '#91c9dc', '#9ca9af', '#91c9dc'];
            return wrap(names.map((n, i) => `<g opacity="${i === layer ? 1 : .45}"><path d="M45 ${30 + i * 24} L195 ${10 + i * 24} L305 ${53 + i * 24} L155 ${73 + i * 24}Z" fill="${colors[i]}" stroke="${i === layer ? '#236d51' : '#778b82'}" stroke-width="${i === layer ? 3 : 1}"/><text x="173" y="${45 + i * 24}" font-size="11" text-anchor="middle" fill="#19372c">${i === layer ? esc(n) : ''}</text></g>`).join(''));
        }
        if (m.type === 'metal' || m.type === 'glass') {
            const points = Array.from({ length: 24 }, (_, i) => ({ x: 48 + (i % 6) * 52 + (m.type === 'glass' ? ((i * 17) % 23) - 11 : 0), y: 32 + Math.floor(i / 6) * 43 + (m.type === 'glass' ? ((i * 11) % 19) - 9 : 0) }));
            return wrap(points.map((p, i) => `${i % 6 !== 5 ? `<path d="M${p.x} ${p.y}L${points[i + 1].x} ${points[i + 1].y}" stroke="#8ea9a0" stroke-width="3"/>` : ''}${i < 18 ? `<path d="M${p.x} ${p.y}L${points[i + 6].x} ${points[i + 6].y}" stroke="#8ea9a0" stroke-width="3"/>` : ''}`).join('') + points.map((p, i) => `<circle cx="${p.x}" cy="${p.y}" r="${m.type === 'metal' ? 15 : 9}" fill="${m.type === 'metal' ? '#9aaeb4' : i % 2 ? '#c8e4d0' : '#4c8d78'}" stroke="#597b72"/>`).join('') + '<text x="180" y="199" text-anchor="middle" font-size="12" fill="#315a47">Mạng cấu trúc minh họa</text>');
        }
        if (m.type === 'battery')
            return wrap('<rect x="105" y="22" width="150" height="166" rx="12" fill="#9aa9a8" stroke="#35574c" stroke-width="3"/><rect x="155" y="7" width="50" height="17" rx="4" fill="#71857c"/><rect x="120" y="38" width="120" height="132" rx="5" fill="#e6d2a5"/><rect x="139" y="42" width="28" height="124" fill="#678f9d"/><rect x="190" y="42" width="28" height="124" fill="#8e6952"/><text x="180" y="201" text-anchor="middle" font-size="12" fill="#315a47">Mô hình mặt cắt – không tháo pin thật</text>');
        if (m.type === 'unknown')
            return wrap('<text x="180" y="115" font-size="24" text-anchor="middle" fill="#587266">Chưa xác định</text>');
        return wrap(Array.from({ length: 5 }, (_, i) => `<g><rect x="${20 + i * 66}" y="55" width="55" height="66" rx="12" fill="${i % 2 ? '#d3e8d1' : '#9bc7ad'}" stroke="#477b64"/><circle cx="${34 + i * 66}" cy="74" r="5" fill="#528a72"/><circle cx="${60 + i * 66}" cy="101" r="5" fill="#528a72"/><path d="M${34 + i * 66} 74 L${60 + i * 66} 101" stroke="#528a72" stroke-width="2"/>${i < 4 ? `<path d="M${75 + i * 66} 88h11" stroke="#477b64" stroke-width="3"/>` : ''}</g>`).join('') + `<text x="180" y="151" text-anchor="middle" font-size="11" fill="#315a47">${esc(m.name.split(" – ")[0])}</text><text x="180" y="177" text-anchor="middle" font-size="11" fill="#587266">Các đơn vị / thành phần minh họa</text>`);
    }
    function render() {
        const m = M[$('material-select').value] || M.unknown;
        $('material-model').innerHTML = diagram(m);
        $('material-controls').innerHTML = '';
        if (m.type === 'layers')
            ['PE ngoài', 'Giấy', 'PE giữa', 'Nhôm', 'PE trong'].forEach((name, i) => {
                const b = document.createElement('button');
                b.className = 'btn small' + (i === layer ? ' primary' : '');
                b.textContent = name;
                b.onclick = () => {
                    layer = i;
                    render();
                };
                $('material-controls').append(b);
            });
        $('material-detail').innerHTML = `<p class="eyebrow">HỒ SƠ VẬT LIỆU</p><h2>${esc(m.name)}</h2><div class="formula">${esc(m.unit)}</div><h3>Cấu trúc</h3><p>${esc(m.detail)}</p><h3>Tính chất & ứng dụng</h3><p>${esc(m.property)}</p><h3>Nguồn đọc thêm</h3>${E.sources(m.sources)}${m.ref ? `<p><a class="source-link" href="${esc(m.ref)}" target="_blank" rel="noopener noreferrer">Tài liệu khoa học bổ sung ↗</a></p>` : ""}<p class="hint">Kiến thức khái quát theo bảng tổng hợp khoa học của nhóm, không xác nhận vật liệu của ảnh.</p>`;
    }
    E.options('material-select', Object.entries(M).map(([id,x]) => ({id,name:x.name})), 'pet');
    $('material-select').addEventListener('change', render);
    function showMaterial(key) {
        $('material-select').value = M[key] ? key : 'unknown';
        render();
        $('material-model').scrollIntoView({behavior:'smooth',block:'center'});
    }
    $('material-library').innerHTML = data.items.map(x => `<div class="library-item"><small>${esc(data.groups[x.group])}</small><h3>${esc(x.name)}</h3><p>${esc(x.time)}</p><p>${esc(x.risk)}</p><p class="hint">Mô hình tham khảo, không xác nhận thành phần mẫu.</p><div class="actions">${choices(x).map(key=>`<button type="button" class="btn small" data-material="${esc(key)}">${esc(M[key].name)}</button>`).join('')}</div></div>`).join('');
    $('material-library').addEventListener('click', e => {
        const b = e.target.closest('button[data-material]');
        if (b) showMaterial(b.dataset.material);
    });
    // Khi EcoScan chi du doan nhom, mo mo hinh dai dien thay vi unknown.
    // Khong thay doi ket qua AI hay gan vat lieu cho mau anh.
    $('scan-material')?.addEventListener('click', () => {
        const x = E.item($('scan-item')?.value);
        if (x?.id?.startsWith('group_')) showMaterial(choices(x)[0]);
    });
    render();
})();
