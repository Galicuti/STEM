(() => {

    const E = ECO, { $, esc } = E;

    // =========================================================
    // 1. CO SO TRI THUC GIAI PHAP
    // =========================================================

    const solutionProfiles = {

        food: {
            label: 'Chất thải thực phẩm',

            priority:
                'Ưu tiên giảm lãng phí thực phẩm. Phần đã phát sinh nên được tách riêng và chuyển sang phương án xử lý hữu cơ phù hợp.',

            sorting:
                'Tách thức ăn khỏi bao bì nhựa, kim loại, thủy tinh, tem hoặc dây buộc trước khi thu gom.',

            preparation:
                'Loại bỏ bao bì và vật liệu không phù hợp. Nguyên liệu dùng cho compost cần được phân loại trước.',

            reuse:
                'Thay vì xem thức ăn thừa là vật liệu tái sử dụng, nên ưu tiên phòng ngừa lãng phí ngay từ khi lấy và sử dụng thực phẩm.',

            recovery:
                'Rau, quả, lá cây và một số chất hữu cơ phù hợp có thể được xử lý bằng compost có quản lý.',

            avoid:
                'Không trộn với nhựa, kim loại hoặc vật nguy hại. Không đưa thịt, cá, sữa và nhiều dầu mỡ vào đống ủ sân vườn thông thường.',

            school:
                'Bố trí thùng hữu cơ riêng tại căn tin, hướng dẫn loại bỏ bao bì và xây dựng mô hình compost có người phụ trách.',

            safety:
                'Giữ vệ sinh khu thu gom, rửa tay sau khi thao tác và không xử lý vật liệu bất thường hoặc không rõ nguồn gốc.',

            sources: ['law', 'compost', 'who']
        },

        plastic: {
            label: 'Rác nhựa',

            priority:
                'Ưu tiên giảm đồ nhựa dùng một lần; sau đó tái sử dụng khi phù hợp và chuyển giao tái chế nếu cơ sở tiếp nhận.',

            sorting:
                'Quan sát loại vật dụng và ký hiệu vật liệu nếu có. Mã nhựa giúp nhận biết polymer nhưng không đồng nghĩa chắc chắn được tái chế.',

            preparation:
                'Đổ hết chất lỏng và loại bỏ thức ăn còn sót. Làm sạch theo yêu cầu của điểm thu gom.',

            reuse:
                'Chỉ tái sử dụng khi vật dụng còn nguyên vẹn, sạch và phù hợp với mục đích sử dụng.',

            recovery:
                'Khả năng tái chế phụ thuộc loại nhựa và hệ thống tiếp nhận tại địa phương.',

            avoid:
                'Không đốt nhựa ngoài trời, không xả xuống cống hoặc môi trường.',

            school:
                'Khuyến khích bình nước và dụng cụ dùng nhiều lần; giảm ly, túi và ống hút dùng một lần; bố trí điểm thu gom nhựa phù hợp.',

            safety:
                'Không tự nung, đốt hoặc thử nghiệm nhiệt với nhựa trong hoạt động học sinh.',

            sources: ['bank', 'epaRecycle', 'who']
        },

        paper: {
            label: 'Giấy & bìa carton',

            priority:
                'Giảm in không cần thiết, sử dụng hai mặt và tái sử dụng trước khi chuyển giấy phù hợp sang dòng tái chế.',

            sorting:
                'Tách giấy và carton khỏi thức ăn, chất lỏng và vật liệu ướt.',

            preparation:
                'Giữ giấy sạch, khô và gấp phẳng carton để giảm thể tích.',

            reuse:
                'Giấy một mặt có thể dùng làm giấy nháp; hộp carton sạch còn chắc có thể được sử dụng lại.',

            recovery:
                'Nhiều loại giấy và carton có thể được tái chế, nhưng khả năng tiếp nhận phụ thuộc lớp phủ, mức nhiễm bẩn và chương trình thu gom.',

            avoid:
                'Không mặc định mọi vật liệu có thành phần giấy đều tái chế giống nhau. Bao bì nhiều lớp cần kiểm tra riêng.',

            school:
                'Đặt khay giấy nháp, khuyến khích in hai mặt và thu gom giấy, carton riêng trong điều kiện sạch và khô.',

            safety:
                'Không tái sử dụng bao bì giấy đã tiếp xúc hóa chất hoặc chất không xác định.',

            sources: ['epaRecycle', 'law']
        },

        metal: {
            label: 'Kim loại & thủy tinh',

            priority:
                'Ưu tiên tái sử dụng vật dụng còn an toàn và chuyển lon kim loại, chai lọ thủy tinh phù hợp tới hệ thống thu hồi.',

            sorting:
                'Tách kim loại và thủy tinh khỏi chất thải thực phẩm; phân biệt chai lọ nguyên vẹn với thủy tinh bị vỡ.',

            preparation:
                'Đổ hết chất lỏng và loại bỏ phần thực phẩm còn sót theo yêu cầu của nơi tiếp nhận.',

            reuse:
                'Chỉ tái sử dụng chai, lọ hoặc vật chứa còn nguyên vẹn và phù hợp.',

            recovery:
                'Lon kim loại và nhiều chai lọ thủy tinh có thể được thu hồi, nhưng phải kiểm tra quy định của cơ sở tiếp nhận.',

            avoid:
                'Không để mảnh thủy tinh vỡ lẫn tự do trong thùng. Không tự xử lý vật chứa còn hóa chất hoặc áp suất.',

            school:
                'Bố trí điểm thu gom có nhãn rõ. Thủy tinh vỡ hoặc vật sắc nhọn phải báo người phụ trách.',

            safety:
                'Không chạm trực tiếp vào mảnh thủy tinh sắc hoặc vật kim loại có cạnh nguy hiểm.',

            sources: ['epaRecycle', 'who', 'law']
        },

        other: {
            label: 'Rác nguy hại & rác khó tái chế khác',

            priority:
                'Ưu tiên nhận diện nguy cơ, không tự xử lý và chuyển giao cho điểm thu gom hoặc đơn vị phù hợp.',

            sorting:
                'Tách pin, thiết bị điện tử, bóng đèn, bao bì còn hóa chất và vật không xác định khỏi các dòng rác thông thường.',

            preparation:
                'Giữ vật dụng nguyên vẹn. Không mở, rửa hoặc pha trộn vật chứa hóa chất hay vật không rõ thành phần.',

            reuse:
                'Không tái sử dụng vật nguy hại hoặc bao bì hóa chất cho mục đích khác nếu không có hướng dẫn chuyên môn.',

            recovery:
                'Pin và thiết bị điện tử có thể có hệ thống thu hồi chuyên biệt. Các loại rác khó tái chế cần xử lý tùy loại.',

            avoid:
                'Không tháo, đập hoặc đốt pin và thiết bị điện tử; không đổ hóa chất xuống cống.',

            school:
                'Thiết lập điểm thu gom pin và rác điện tử có người phụ trách; không để học sinh tự xử lý vật nghi nguy hại.',

            safety:
                'Nếu không xác định được vật liệu hoặc mức nguy hiểm, dừng thao tác và báo người phụ trách.',

            sources: ['guide', 'who', 'law']
        }
    };

    E.solutionProfiles = solutionProfiles;

    // =========================================================
    // 2. HO SO GIAI PHAP
    // =========================================================

    E.solutionAdviceHTML = (x, context = null, decision = null) => {

        const p =
            solutionProfiles[x.group] ||
            solutionProfiles.other;

        const sourceIds = [
            ...p.sources,
            ...(x.sources || [])
        ];

        return `
            <h3>${esc(x.name)}</h3>

            <p>
                <strong>Nhóm:</strong>
                ${esc(p.label)}
            </p>

            ${
                decision
                    ? `
                    <p>
                        <strong>Quyết định phân loại:</strong>
                        ${esc(decision.label)}.
                        ${esc(decision.note)}
                    </p>
                    `
                    : ''
            }

            <p>
                <strong>Hành động cho vật dụng này:</strong>
                ${esc(x.action)}
            </p>

            <div class="form-grid">

                <div class="library-item">
                    <h3>1. Giải pháp ưu tiên</h3>
                    <p>${esc(p.priority)}</p>
                </div>

                <div class="library-item">
                    <h3>2. Cách phân loại</h3>
                    <p>${esc(p.sorting)}</p>
                </div>

                <div class="library-item">
                    <h3>3. Chuẩn bị trước khi thu gom</h3>
                    <p>${esc(p.preparation)}</p>
                </div>

                <div class="library-item">
                    <h3>4. Khả năng tái sử dụng</h3>
                    <p>${esc(p.reuse)}</p>
                </div>

                <div class="library-item">
                    <h3>5. Tái chế / thu hồi</h3>
                    <p>${esc(p.recovery)}</p>
                </div>

                <div class="library-item">
                    <h3>6. Không nên làm</h3>
                    <p>${esc(p.avoid)}</p>
                </div>

                <div class="library-item">
                    <h3>7. Giải pháp tại trường</h3>
                    <p>${esc(p.school)}</p>
                </div>

                <div class="library-item">
                    <h3>8. Lưu ý an toàn</h3>
                    <p>${esc(p.safety)}</p>
                </div>

            </div>

            <p class="hint">
                ${
                    context
                        ? (
                            context.ai
                                ? 'Kết quả bắt nguồn từ nhận diện AI và đã được người dùng xác nhận.'
                                : 'Vật dụng đã được người dùng xác nhận thủ công.'
                        )
                        : 'Đang ở chế độ khám phá thủ công. Điều kiện thu gom thực tế cần kiểm tra tại địa phương.'
                }
            </p>

            ${E.sources(sourceIds)}
        `;
    };

    // =========================================================
    // 3. COMPOST LAB
    // =========================================================

    function compost() {

        const ratio =
            +$('compost-ratio').value;

        const moisture =
            $('compost-moisture').value;

        const air =
            $('compost-air').checked;

        const safe =
            $('compost-safe').checked;

        $('compost-ratio-label').textContent =
            ratio + ':1';

        const notes = [];

        if (ratio < 2) {
            notes.push(
                'Vật liệu nâu đang ít. Mức tham khảo cho mô hình là khoảng 2–3 phần nâu cho 1 phần xanh theo thể tích.'
            );
        }

        if (ratio > 3) {
            notes.push(
                'Vật liệu nâu đang khá nhiều. Hãy kiểm tra lại sự cân bằng với vật liệu xanh.'
            );
        }

        if (moisture === 'dry') {
            notes.push(
                'Hỗn hợp quá khô có thể làm hoạt động phân hủy chậm.'
            );
        }

        if (moisture === 'wet') {
            notes.push(
                'Hỗn hợp quá ướt có thể làm giảm thông khí.'
            );
        }

        if (!air) {
            notes.push(
                'Thiếu thông khí. Cần cấu trúc thoáng và đảo trộn phù hợp.'
            );
        }

        if (!safe) {
            notes.push(
                'Không triển khai thật khi nguyên liệu hoặc điều kiện giám sát chưa phù hợp.'
            );
        }

        const result =
            notes.length
                ? notes.join(' ')
                : 'Điều kiện mô phỏng đang ở mức thuận lợi: tỷ lệ nâu : xanh phù hợp, độ ẩm vừa phải và có thông khí.';

        $('compost-result').className =
            'notice ' + (notes.length ? 'warn' : '');

        $('compost-result').textContent =
            result;

        $('compost-art').innerHTML = `
            <svg
                viewBox="0 0 360 205"
                role="img"
                aria-label="Thùng ủ mô phỏng"
            >

                <rect
                    x="92"
                    y="10"
                    width="176"
                    height="17"
                    rx="5"
                    fill="#3e7554"
                />

                <path
                    d="M102 27H258L242 190H118Z"
                    fill="#c9e0ce"
                    stroke="#3e7554"
                    stroke-width="3"
                />

                ${
                    Array.from(
                        { length: 12 },
                        (_, i) => `
                            <path
                                d="
                                    M${106 + i} ${34 + i * 12}
                                    H${254 - i}
                                    L${253 - i} ${46 + i * 12}
                                    H${107 + i}Z
                                "
                                fill="${
                                    i <
                                    Math.round(
                                        12 * ratio / (ratio + 1)
                                    )
                                        ? '#ad8a58'
                                        : '#79a959'
                                }"
                            />
                        `
                    ).join('')
                }

                ${
                    air
                        ? [55, 85, 115, 145]
                            .map(
                                y => `
                                <circle
                                    cx="109"
                                    cy="${y}"
                                    r="3"
                                    fill="#3e7554"
                                />

                                <path
                                    d="M62 ${y}h36l-7 -5m7 5l-7 5"
                                    stroke="#6398ad"
                                    stroke-width="2"
                                    fill="none"
                                />
                            `
                            )
                            .join('')
                        : ''
                }

                <text
                    x="180"
                    y="201"
                    text-anchor="middle"
                    font-size="11"
                    fill="#315a47"
                >
                    Mô hình tỷ lệ theo thể tích
                </text>

            </svg>
        `;

        return {
            ratio,

            moisture:
                $('compost-moisture')
                    .selectedOptions[0]
                    .text,

            air,
            safe,
            result,

            limit:
                'Mô phỏng định tính; không dự báo chính xác thời gian tạo compost.'
        };
    }

    E.on(
        [
            'compost-ratio',
            'compost-moisture',
            'compost-air',
            'compost-safe'
        ],
        'input',
        compost
    );

    $('compost-save').onclick =
        () =>
            E.record(
                'compost',
                'Thiết kế thùng ủ',
                compost(),
                ['compost']
            );

    // =========================================================
    // 4. NHA MAY TAI CHE AO
    // =========================================================

    const factoryData = {

        plastic: {
            steps: [
                'Thu gom',
                'Phân loại',
                'Làm sạch',
                'Nghiền',
                'Xử lý vật liệu',
                'Sản phẩm mới'
            ],

            note:
                'Quy trình được giản lược. Không phải mọi loại nhựa đều được xử lý bằng cùng một dây chuyền.'
        },

        paper: {
            steps: [
                'Thu gom',
                'Phân loại',
                'Tạo bột giấy',
                'Loại tạp chất',
                'Tạo tờ giấy',
                'Sản phẩm mới'
            ],

            note:
                'Giấy phủ lớp đặc biệt, bao bì nhiều lớp hoặc giấy nhiễm bẩn có thể cần quy trình khác.'
        },

        metal: {
            steps: [
                'Thu gom',
                'Phân loại kim loại',
                'Loại tạp chất',
                'Xử lý công nghiệp',
                'Tạo vật liệu mới',
                'Sản phẩm mới'
            ],

            note:
                'Đây là mô hình giáo dục giản lược, không phải hướng dẫn vận hành thiết bị công nghiệp.'
        },

        glass: {
            steps: [
                'Thu gom',
                'Phân loại',
                'Loại tạp chất',
                'Nghiền vật liệu',
                'Xử lý nhiệt công nghiệp',
                'Sản phẩm thủy tinh mới'
            ],

            note:
                'Không thao tác với thủy tinh vỡ trong hoạt động học sinh.'
        }
    };

    let order = [];

    function factory() {

        const data =
            factoryData[
                $('factory-type').value
            ];

        const seq =
            data.steps;

        $('factory-options').innerHTML =
            '';

        [...seq]
            .reverse()
            .forEach(step => {

                const b =
                    document.createElement(
                        'button'
                    );

                b.className =
                    'btn small';

                b.textContent =
                    step;

                b.disabled =
                    order.includes(step);

                b.onclick =
                    () => {

                        order.push(step);

                        factory();
                    };

                $('factory-options')
                    .append(b);
            });

        $('factory-order').innerHTML =
            order
                .map(
                    (s, i) =>
                        `<span>${i + 1}. ${esc(s)}</span>`
                )
                .join('');
    }

    function reset() {

        order = [];

        factory();

        $('factory-result').className =
            'notice';

        $('factory-result').textContent =
            'Chọn các công đoạn theo thứ tự bạn cho là phù hợp.';
    }

    $('factory-type').onchange =
        reset;

    $('factory-reset').onclick =
        reset;

    $('factory-check').onclick =
        () => {

            const data =
                factoryData[
                    $('factory-type').value
                ];

            const seq =
                data.steps;

            if (
                order.length !==
                seq.length
            ) {

                $('factory-result').className =
                    'notice warn';

                $('factory-result').textContent =
                    'Bạn chưa chọn đủ các công đoạn.';

                return;
            }

            const correct =
                seq.every(
                    (step, i) =>
                        step === order[i]
                );

            if (correct) {

                $('factory-result').className =
                    'notice';

                $('factory-result').textContent =
                    'Đúng trình tự mô phỏng. ' +
                    data.note;

                E.record(
                    'factory',

                    'Dây chuyền ' +
                        $('factory-type')
                            .selectedOptions[0]
                            .text,

                    {
                        order: [...order],
                        note: data.note
                    },

                    ['epaRecycle']
                );

            } else {

                $('factory-result').className =
                    'notice warn';

                $('factory-result').textContent =
                    'Chưa đúng. Gợi ý: trước khi xử lý vật liệu, cần thu gom, phân loại và loại tạp chất phù hợp.';
            }
        };

    // =========================================================
    // 5. THU THACH THIET KE STEM
    // =========================================================

    $('design-save').onclick =
        () => {

            const plan =
                $('design-plan')
                    .value
                    .trim();

            const test =
                $('design-test')
                    .value
                    .trim();

            if (!plan || !test) {

                return E.toast(
                    'Điền phương án và tiêu chí kiểm thử.'
                );
            }

            const checks = [

                [
                    'design-reduce',
                    'giảm phát sinh'
                ],

                [
                    'design-safe',
                    'vệ sinh và an toàn'
                ],

                [
                    'design-feasible',
                    'tính khả thi'
                ],

                [
                    'design-measure',
                    'khả năng đo lường'
                ]
            ];

            const selected =
                checks
                    .filter(
                        ([id]) =>
                            $(id)
                            && $(id).checked
                    )
                    .map(
                        ([, label]) =>
                            label
                    );

            const missing =
                checks
                    .filter(
                        ([id]) =>
                            !$(id)
                            || !$(id).checked
                    )
                    .map(
                        ([, label]) =>
                            label
                    );

            if ($('design-result')) {

                $('design-result').className =
                    'notice ' +
                    (
                        missing.length
                            ? 'warn'
                            : ''
                    );

                $('design-result').innerHTML =
                    missing.length
                        ? `
                            Phương án đã xét
                            ${selected.length}/4 tiêu chí.
                            Hãy cân nhắc thêm:
                            <strong>
                                ${esc(missing.join(', '))}
                            </strong>.
                        `
                        : `
                            Phương án đã xem xét đủ bốn tiêu chí:
                            giảm phát sinh, an toàn,
                            khả thi và đo lường.
                        `;
            }

            E.record(
                'design',
                'Giảm ly dùng một lần',
                {
                    plan,
                    test,
                    criteria: selected,
                    missing
                },
                ['bank']
            );

            E.toast(
                'Đã lưu phương án thiết kế.'
            );
        };

    // =========================================================
    // KHOI TAO
    // =========================================================

    compost();

    reset();

})();
