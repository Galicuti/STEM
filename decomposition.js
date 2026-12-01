/* Giai đoạn định tính, không biến số nào được dùng để tạo số ngày không có căn cứ. */
(() => {
    const E = ECO, { $, data, esc, item } = E;
    const stages = ['Ban đầu', 'Biến đổi', 'Tiếp diễn', 'Dài hạn'];
    const envNames = {
        soil: 'Đất',
        sea: 'Môi trường biển',
        landfill: 'Chôn lấp thiếu oxy',
        compost: 'Ủ compost'
    };

/* ==========================================
   ECOSORT - MO PHONG HINH ANH VAT DUNG
========================================== */

function draw(x, s, env) {

    const id = x.id;

    const shapes = {

        // 1. Chai nhua

        bottle: `
            <rect x="158" y="18" width="44" height="17"
                  rx="3" fill="#397e9b"/>

            <path d="M158 35 H202 V48
                     Q228 60 228 85
                     V148 Q228 158 218 158
                     H142 Q132 158 132 148
                     V85 Q132 60 158 48 Z"
                  fill="#b8e1ec"
                  stroke="#518d9f" stroke-width="3"/>

            <rect x="133" y="90" width="94"
                  height="35" fill="#edf7fa"/>

            <path d="M146 135 H214 M146 144 H214"
                  stroke="#81b3bf" stroke-width="3"/>
        `,

        // 2. Ly nhua

        cup: `
            <path d="M115 53 H245 L221 156 H139 Z"
                  fill="#d6edf2" stroke="#518d9f"
                  stroke-width="3"/>

            <ellipse cx="180" cy="53"
                     rx="65" ry="12"
                     fill="#eaf6fa" stroke="#518d9f"/>

            <path d="M184 53 L205 17"
                  stroke="#528da3" stroke-width="9"
                  stroke-linecap="round"/>
        `,

        // 3. Tui nylon

        bag: `
            <path d="M112 45 L140 27 L154 65
                     H206 L220 27 L248 45
                     L258 151 Q180 171 102 151 Z"
                  fill="#b9d9eb" fill-opacity=".85"
                  stroke="#6498ae" stroke-width="3"/>

            <path d="M127 83 L146 145
                     M234 82 L217 146"
                  stroke="#e7f4fa" stroke-width="3"/>
        `,

        // 4. Hop xop

        foam: `
            <rect x="98" y="75" width="164"
                  height="78" rx="15"
                  fill="#f5f5ef"
                  stroke="#aab8b6" stroke-width="3"/>

            <path d="M105 75 L124 28
                     H236 L255 75 Z"
                  fill="#fff" stroke="#aab8b6"
                  stroke-width="3"/>

            <rect x="113" y="89" width="134"
                  height="49" rx="12"
                  fill="#e1e6df"/>
        `,

        // 5. Thau nhua

        basin: `
            <path d="M83 72 Q180 40 277 72
                     L250 147 Q180 168 110 147 Z"
                  fill="#77b7c5"
                  stroke="#397e9b" stroke-width="3"/>

            <ellipse cx="180" cy="72"
                     rx="97" ry="25"
                     fill="#bde3e8"
                     stroke="#397e9b" stroke-width="3"/>
        `,

        // 6. Giay bao

        newspaper: `
            <g transform="rotate(-7 180 95)">

                <rect x="105" y="32" width="150"
                      height="123" rx="3"
                      fill="#fffdf2"
                      stroke="#858f87" stroke-width="2"/>

                <path d="M180 32 V155"
                      stroke="#c3c6ba" stroke-width="2"/>

                <text x="180" y="53"
                      text-anchor="middle"
                      font-size="14" font-weight="bold"
                      fill="#33483d">NEWS</text>

                <rect x="116" y="64" width="53"
                      height="35" fill="#aab9ae"/>

                ${Array.from({length: 7}, (_, i) => `
                    <path d="M190 ${65+i*12} H244"
                          stroke="#75847b"
                          stroke-width="2"/>
                `).join('')}

                ${Array.from({length: 4}, (_, i) => `
                    <path d="M116 ${110+i*10} H169"
                          stroke="#75847b"
                          stroke-width="2"/>
                `).join('')}

            </g>
        `,

        // 7. Thung carton

        carton: `
            <polygon points="92,66 180,31 270,66 180,101"
                     fill="#d5b488" stroke="#997347"/>

            <polygon points="92,66 180,101 180,161 92,126"
                     fill="#b78c58" stroke="#997347"/>

            <polygon points="180,101 270,66 270,126 180,161"
                     fill="#c99d69" stroke="#997347"/>

            <path d="M136 49 L225 83"
                  stroke="#ead7af" stroke-width="12"/>
        `,

        // 8. Hop sua giay

        milk: `
            <path d="M133 50 L180 22 L227 50
                     V157 H133 Z"
                  fill="#f8f7e9"
                  stroke="#678878" stroke-width="3"/>

            <path d="M133 50 H227 M180 22 V50"
                  stroke="#678878" stroke-width="3"/>

            <rect x="133" y="78" width="94"
                  height="53" fill="#79b58f"/>

            <text x="180" y="110"
                  text-anchor="middle" fill="white"
                  font-size="19">MILK</text>
        `,

        // 9. Loi tao

        apple: `
            <path d="M145 45 Q180 25 215 45
                     L195 87 L216 139
                     Q180 161 144 139
                     L165 87 Z"
                  fill="#ebdda4"
                  stroke="#a68a58" stroke-width="2"/>

            <path d="M145 45 Q180 25 215 45"
                  stroke="#b45349" stroke-width="12"/>

            <path d="M145 139 Q180 161 216 139"
                  stroke="#b45349" stroke-width="10"/>

            <path d="M180 39 L188 18"
                  stroke="#795638" stroke-width="5"/>
        `,

        // 10. Vo trai cay

        peel: `
            <path d="M79 80 Q170 155 281 55
                     Q265 151 178 155
                     Q98 154 79 80 Z"
                  fill="#e1ba55"
                  stroke="#8c733d" stroke-width="3"/>

            <path d="M88 88 Q180 160 269 71"
                  fill="none" stroke="#f7d977"
                  stroke-width="8"/>
        `,

        // 11. Thuc an thua

        food: `
            <ellipse cx="180" cy="132"
                     rx="115" ry="28" fill="#b9cbc5"/>

            <ellipse cx="180" cy="123"
                     rx="105" ry="25" fill="#f7f7ed"/>

            ${Array.from({length: 35}, (_, i) => `
                <ellipse
                    cx="${115+i*37%130}"
                    cy="${83+i*19%38}"
                    rx="7" ry="4"
                    fill="#efe2bb"/>
            `).join('')}

            <path d="M112 102 Q125 65 148 108 Z"
                  fill="#6b9a56"/>

            <circle cx="208" cy="99" r="18"
                    fill="#ce8452"/>
        `,

        // 12. La cay

        leaf: `
            <path d="M80 133 Q90 31 279 35
                     Q258 150 80 133 Z"
                  fill="#9a8952"
                  stroke="#78663c" stroke-width="2"/>

            <path d="M77 143 L263 42"
                  stroke="#e2c68a" stroke-width="3"/>

            <path d="M128 115 L120 69
                     M170 92 L163 49
                     M199 77 L231 105"
                  stroke="#e2c68a" stroke-width="2"/>
        `,

        // 13. Lon kim loai

        can: `
            <rect x="133" y="40" width="94"
                  height="115" rx="10"
                  fill="#aebbc1"
                  stroke="#637a7f" stroke-width="2"/>

            <ellipse cx="180" cy="40"
                     rx="47" ry="12" fill="#d8e1e4"/>

            <ellipse cx="180" cy="40"
                     rx="17" ry="6" fill="#83979e"/>

            <rect x="134" y="75" width="92"
                  height="47" fill="#7da995"/>
        `,

        // 14. Chai thuy tinh

        glass: `
            <path d="M162 19 H198 V56
                     Q229 73 229 105
                     V155 H131 V105
                     Q131 73 162 56 Z"
                  fill="#7daf91"
                  fill-opacity=".8"
                  stroke="#46775b" stroke-width="3"/>

            <path d="M148 96 V140"
                  stroke="#d9f1df" stroke-width="7"
                  stroke-linecap="round"/>
        `,

        // 15. Pin

        battery: `
            <rect x="146" y="24" width="68"
                  height="133" rx="5"
                  fill="#45685e" stroke="#27483e"
                  stroke-width="2"/>

            <rect x="164" y="14" width="32"
                  height="13" rx="2" fill="#999fa2"/>

            <rect x="146" y="35" width="68"
                  height="39" fill="#c19a59"/>

            <text x="180" y="61" text-anchor="middle"
                  font-size="20" fill="white">+</text>

            <text x="180" y="119" text-anchor="middle"
                  font-size="13" fill="white">BATTERY</text>

            <text x="180" y="147" text-anchor="middle"
                  font-size="20" fill="white">−</text>
        `,

        // 16. Bang mach dien tu

        electronics: `
            <rect x="83" y="43" width="194"
                  height="115" rx="5"
                  fill="#487f63" stroke="#315b47"
                  stroke-width="3"/>

            <rect x="146" y="75" width="63"
                  height="48" fill="#344940"/>

            ${Array.from({length: 7}, (_, i) => `
                <path d="M${151+i*8} 75 V57 H${94+i*20}
                         M${151+i*8} 123 V142"
                      stroke="#c8aa62" stroke-width="3"/>
            `).join('')}

            <rect x="95" y="85" width="25"
                  height="27" fill="#b7c9c3"/>

            <rect x="235" y="63" width="25"
                  height="35" fill="#c4ad79"/>
        `,

        // 17. Bao bi hoa chat

        chemical: `
            <rect x="158" y="22" width="44"
                  height="18" rx="3" fill="#65796e"/>

            <path d="M158 40 H202 L225 70
                     V156 H135 V70 Z"
                  fill="#e0d9b3"
                  stroke="#928659" stroke-width="3"/>

            <rect x="146" y="83" width="68"
                  height="49" fill="#faf5df"/>

            <text x="180" y="116"
                  text-anchor="middle"
                  font-size="30" fill="#b38240">!</text>
        `,

        // 18. Tui rac hon hop

        mixed: `
            <path d="M163 33 L197 33
                     L205 54 Q267 92 249 145
                     Q180 171 111 145
                     Q93 92 155 54 Z"
                  fill="#68786f" stroke="#40574a"
                  stroke-width="3"/>

            <path d="M159 46 L201 46"
                  stroke="#384f42" stroke-width="6"/>

            <text x="180" y="119"
                  text-anchor="middle"
                  font-size="35" fill="#dae4dc">?</text>
        `,

        // 19. Chua xac dinh

        unknown: `
            <rect x="115" y="42" width="130"
                  height="113" rx="18"
                  fill="#d7e2db"/>

            <text x="180" y="117"
                  text-anchor="middle"
                  font-size="56" fill="#658375">?</text>
        `

    };


    // Minh hoa nhieu vat dung cho nhan AI theo nhom

    const groups = {

        group_food: ['apple', 'peel', 'food'],

        group_plastic: ['bottle', 'cup', 'bag'],

        group_paper: ['newspaper', 'carton', 'milk'],

        group_metal: ['can', 'glass'],

        group_other: ['battery', 'electronics', 'mixed']

    };


    let object = shapes[id] || shapes.unknown;

    if (groups[id]) {

        const members = groups[id];
        const scale = members.length === 3 ? 0.42 : 0.55;

        object = members.map((key, i) => {

            const center =
                (i + 0.5) * 360 / members.length;

            return `
                <g transform="
                    translate(${center - 180*scale} 55)
                    scale(${scale})
                ">
                    ${shapes[key]}
                </g>
            `;

        }).join('');

    }


    // Moi truong mo phong

    const backgrounds = {

        soil: '#b19a76',

        sea: '#8bbbcf',

        landfill: '#8d897b',

        compost: '#87704d'

    };

    const ground =
        backgrounds[env] || backgrounds.soil;


    // Cac dau hieu bien doi dinh tinh

    let effects = '';

    if (s > 0 && !groups[id]) {

        if (
            x.group === 'food' ||
            id === 'newspaper' ||
            id === 'carton'
        ) {

            effects = Array.from(
                {length: s * 7},
                (_, i) => `
                    <circle
                        cx="${140+i*17%80}"
                        cy="${83+i*19%40}"
                        r="${2+s}"
                        fill="#846543"
                        opacity=".45"
                    />
                `
            ).join('');

        }

        else if (x.kind === 'plastic') {

            effects = Array.from(
                {length: s * 4},
                (_, i) => `
                    <path
                        d="M${130+i*19%90}
                           ${65+i*13%70}
                           l8 11 -4 7"
                        stroke="#edf8fa"
                        stroke-width="2"
                        fill="none"
                    />
                `
            ).join('');

        }

        else if (x.kind === 'metal') {

            effects = Array.from(
                {length: s * 6},
                (_, i) => `
                    <circle
                        cx="${142+i*17%76}"
                        cy="${53+i*19%85}"
                        r="${s+2}"
                        fill="#8b7965"
                        opacity=".6"
                    />
                `
            ).join('');

        }

    }


    const stageNotes = [

        'Trạng thái ban đầu',

        'Biến đổi có thể xảy ra',

        'Quá trình có thể tiếp diễn',

        'Tồn lưu hoặc biến đổi dài hạn'

    ];


    return `

        <svg
            viewBox="0 0 360 210"
            role="img"
            aria-label="${esc(x.name)}"
        >

            <rect width="360" height="210"
                  rx="12" fill="#deede5"/>

            <path
                d="M0 151 Q80 142 180 151
                   T360 151 V182 H0 Z"
                fill="${ground}"
            />

            ${object}

            ${effects}

            <rect x="0" y="182"
                  width="360" height="28"
                  fill="#e8f1e7"/>

            <text x="180" y="200"
                  text-anchor="middle"
                  font-size="11"
                  font-weight="bold"
                  fill="#315b47">
                ${stageNotes[s]}
            </text>

        </svg>

    `;
}

/* ==========================================
   CO SO TRI THUC TAC DONG MOI TRUONG
========================================== */

const impactKnowledge = {

    food: {

        soil: `Chất thải thực phẩm chứa nhiều hợp chất
        hữu cơ. Khi tồn đọng với số lượng lớn và
        không được quản lý, quá trình phân giải có
        thể tạo nước rỉ rác và làm thay đổi điều
        kiện hóa học, sinh học của đất.`,

        water: `Chất hữu cơ đi vào nguồn nước có thể
        làm tăng nhu cầu oxy sinh hóa (BOD).
        Vi sinh vật tiêu thụ oxy để phân giải
        chất hữu cơ, có thể làm giảm lượng oxy
        hòa tan cần thiết cho sinh vật thủy sinh.`,

        air: `Phân giải chất hữu cơ có thể tạo mùi
        khó chịu. Trong điều kiện thiếu oxy,
        đặc biệt tại bãi chôn lấp, quá trình
        phân hủy kỵ khí có thể tạo methane (CH₄).`,

        ecosystem: `Rác thực phẩm tồn đọng có thể
        thu hút ruồi, gián và chuột, làm thay đổi
        điều kiện vệ sinh và môi trường sống.
        Chất hữu cơ dư thừa trong nước có thể
        góp phần làm suy giảm chất lượng hệ sinh thái.`,

        health: `Thực phẩm hư hỏng và rác tồn đọng
        có thể tạo điều kiện cho vi sinh vật
        và động vật trung gian phát triển,
        làm tăng nguy cơ nhiễm bẩn và mất vệ sinh.`,

        climate: `Lãng phí thực phẩm đồng thời
        làm lãng phí đất, nước, năng lượng,
        phân bón và công sức sản xuất.
        Methane phát sinh từ chất hữu cơ
        chôn lấp góp phần làm nóng lên toàn cầu.`,

        mechanism: [
            'Chất thải thực phẩm',
            'Vi sinh vật phân giải',
            'Điều kiện thiếu oxy',
            'Có thể phát sinh CH₄'
        ],

        school: `Thức ăn thừa trong căn tin nếu
        bỏ chung với giấy, carton hoặc chai nhựa
        sẽ gây mùi và làm giảm khả năng thu hồi
        các vật liệu tái chế.`,

        sources: ['compost', 'who'],

        links: [
            [
                'EPA – Composting',
                'https://www.epa.gov/sustainable-management-food/composting'
            ],
            [
                'EPA – Wasted Food Scale',
                'https://www.epa.gov/sustainable-management-food/wasted-food-scale'
            ]
        ]

    },


    plastic: {

        soil: `Nhựa có thể tồn lưu trong đất
        và phân mảnh thành các hạt nhỏ.
        Sự tích tụ vi nhựa có thể ảnh hưởng
        đến đặc điểm vật lý của đất và
        các sinh vật sống trong đất.
        Mức độ ảnh hưởng phụ thuộc loại,
        kích thước và lượng nhựa.`,

        water: `Rác nhựa có thể được nước mưa
        và dòng chảy vận chuyển vào cống rãnh,
        sông, hồ và đại dương.
        Nhựa bị phân mảnh có thể tạo vi nhựa
        nhỏ hơn 5 mm, tiếp tục tồn lưu
        và phát tán trong môi trường nước.`,

        air: `Đốt nhựa ngoài trời hoặc xử lý
        trong điều kiện không kiểm soát có thể
        phát sinh khói, bụi và các chất ô nhiễm.
        Thành phần khí thải phụ thuộc loại
        polymer và điều kiện đốt.`,

        ecosystem: `Sinh vật có thể mắc kẹt
        trong túi và các vật dụng nhựa.
        Một số động vật nuốt phải nhựa do
        nhầm lẫn với thức ăn, dẫn đến tổn thương,
        cản trở tiêu hóa hoặc suy giảm dinh dưỡng.`,

        health: `Con người có thể phơi nhiễm
        với hạt nhựa và các chất liên quan
        qua môi trường. Mức độ nguy cơ phụ
        thuộc kích thước hạt, thành phần,
        liều lượng và đường tiếp xúc.
        Không suy ra nguy cơ sức khỏe cụ thể
        chỉ từ hình ảnh một vật dụng nhựa.`,

        climate: `Sản xuất và vận chuyển nhựa
        tiêu thụ nguyên liệu và năng lượng.
        Thải bỏ nhựa có thể làm mất cơ hội
        thu hồi nguyên liệu.
        Phát thải khí nhà kính phụ thuộc
        toàn bộ vòng đời của sản phẩm.`,

        mechanism: [
            'Rác nhựa thải bỏ',
            'Phong hóa do UV và môi trường',
            'Phân mảnh',
            'Vi nhựa có thể tồn lưu'
        ],

        school: `Túi nylon, ly nhựa và ống hút
        phát sinh tại căn tin có thể bị gió
        hoặc nước mưa cuốn vào hệ thống
        thoát nước nếu không được thu gom.`,

        sources: ['noaa', 'noaaTable', 'bank'],

        links: [
            [
                'NOAA – Plastics in the Ocean',
                'https://marinedebris.noaa.gov/images/plastics-ocean-infographic'
            ],
            [
                'NOAA – Ingestion',
                'https://marinedebris.noaa.gov/why-marine-debris-problem/ingestion'
            ]
        ]

    },


    paper: {

        soil: `Thành phần cellulose trong giấy
        có thể được vi sinh vật phân giải.
        Tốc độ phụ thuộc độ ẩm, oxy,
        nhiệt độ và cấu tạo vật liệu.
        Giấy phủ nhựa hoặc chứa nhiều lớp
        không biến đổi đồng nhất với giấy thường.`,

        water: `Giấy ướt có thể mất độ bền
        và tạo thành hỗn hợp sợi.
        Khi chất hữu cơ phân giải trong nước,
        nhu cầu oxy có thể tăng lên.
        Lớp phủ và phụ gia có thể tạo ra
        những tác động khác nhau tùy sản phẩm.`,

        air: `Đốt giấy ngoài trời có thể
        tạo khói, bụi và sản phẩm cháy.
        Trong bãi chôn lấp thiếu oxy,
        phần hữu cơ của giấy có thể góp phần
        tạo methane khi bị phân giải.`,

        ecosystem: `Việc sử dụng giấy không
        hiệu quả làm tăng nhu cầu tài nguyên
        thực vật và nguyên liệu sản xuất.
        Giấy thải không được thu gom có thể
        ảnh hưởng vệ sinh và cảnh quan.`,

        health: `Giấy bị nhiễm thực phẩm,
        chất bẩn hoặc hóa chất có thể gây
        nguy cơ tiếp xúc với chất ô nhiễm.
        Khói từ việc đốt giấy không kiểm soát
        cũng ảnh hưởng chất lượng không khí.`,

        climate: `Giấy và carton chứa các sợi
        có khả năng thu hồi.
        Tái chế phù hợp giúp giảm nhu cầu
        nguyên liệu sơ cấp và có thể giảm
        tiêu thụ tài nguyên, năng lượng
        so với một số phương thức sản xuất mới.`,

        mechanism: [
            'Giấy hoặc carton thải bỏ',
            'Hút ẩm và suy giảm độ bền',
            'Vi sinh vật phân giải cellulose',
            'Sản phẩm biến đổi tùy môi trường'
        ],

        school: `Giấy kiểm tra, vở cũ và thùng
        carton có thể được thu hồi nếu giữ
        sạch và khô. Bỏ chung với thức ăn
        làm suy giảm khả năng tái chế.`,

        sources: ['epaRecycle', 'noaaTable', 'compost'],

        links: [
            [
                'EPA – Recycling Basics and Benefits',
                'https://www.epa.gov/recycle/recycling-basics-and-benefits'
            ]
        ]

    },


    metal: {

        soil: `Kim loại có thể bị oxy hóa
        và ăn mòn trong môi trường đất.
        Sản phẩm ăn mòn và mức độ phát tán
        phụ thuộc loại hợp kim và điều kiện
        hóa học. Thủy tinh thường tồn lưu
        lâu dưới dạng vật liệu hoặc mảnh vỡ.`,

        water: `Nước, oxy hòa tan và các ion
        trong môi trường ảnh hưởng đến quá
        trình ăn mòn kim loại.
        Một số ion kim loại có thể phát tán
        khi vật liệu bị ăn mòn.
        Mức độ tác động phụ thuộc thành phần
        và nồng độ thực tế.`,

        air: `Khai thác quặng, vận chuyển,
        luyện kim và sản xuất thủy tinh
        tiêu thụ năng lượng.
        Tùy công nghệ và nguồn năng lượng,
        các hoạt động này có thể phát sinh
        khí nhà kính, bụi và chất ô nhiễm.`,

        ecosystem: `Mảnh thủy tinh và kim loại
        sắc nhọn có thể gây thương tích
        cho động vật. Khai thác nguyên liệu
        sơ cấp cũng có thể ảnh hưởng
        địa hình và môi trường sống.`,

        health: `Mép lon sắc và mảnh thủy tinh
        có thể gây đứt tay, chân hoặc
        thương tích cho người thu gom.
        Học sinh không trực tiếp xử lý
        vật dụng sắc nhọn hoặc bị vỡ.`,

        climate: `Thu hồi kim loại và thủy tinh
        phù hợp giúp giảm nhu cầu khai thác
        nguyên liệu sơ cấp.
        Hiệu quả tiết kiệm năng lượng phụ thuộc
        vật liệu, công nghệ và quy trình tái chế.`,

        mechanism: [
            'Kim loại hoặc thủy tinh thải bỏ',
            'Tiếp xúc môi trường',
            'Ăn mòn hoặc phong hóa bề mặt',
            'Vật liệu và sản phẩm biến đổi tồn lưu'
        ],

        school: `Lon nước ngọt và chai lọ
        thủy tinh còn nguyên vẹn có thể được
        tập kết riêng. Vật bị vỡ hoặc sắc nhọn
        cần người có trách nhiệm thu gom an toàn.`,

        sources: ['epaRecycle', 'who'],

        links: [
            [
                'EPA – Recycling Basics and Benefits',
                'https://www.epa.gov/recycle/recycling-basics-and-benefits'
            ]
        ]

    },


    other: {

        soil: `Một số chất thải nguy hại
        có thể chứa kim loại hoặc hóa chất
        có khả năng phát tán khi vật dụng
        bị hư hỏng.
        Không phải mọi loại rác khó tái chế
        đều có tính nguy hại như nhau.`,

        water: `Chất ô nhiễm từ chất thải
        nguy hại được quản lý không phù hợp
        có thể đi vào nước mặt hoặc nước ngầm.
        Nguy cơ phụ thuộc thành phần,
        khả năng hòa tan và mức độ phát tán.`,

        air: `Đốt rác điện tử, pin hoặc
        chất thải hỗn hợp không kiểm soát
        có thể phát tán bụi và các chất
        ô nhiễm có hại.
        Pin bị hư hỏng còn có thể gây cháy.`,

        ecosystem: `Một số chất ô nhiễm
        có thể được sinh vật hấp thụ.
        Tác động và khả năng tích lũy
        phụ thuộc đặc điểm của từng chất,
        mức phơi nhiễm và môi trường.`,

        health: `Một số thành phần rác điện tử
        như chì hoặc thủy ngân có thể gây
        tác động bất lợi đến sức khỏe,
        đặc biệt đối với trẻ em.
        Không tự tháo pin, thiết bị điện tử
        hoặc tiếp xúc hóa chất không rõ nguồn gốc.`,

        climate: `Thải bỏ thiết bị điện tử
        làm mất cơ hội thu hồi kim loại
        và các vật liệu có giá trị.
        Xử lý chuyên biệt giúp hạn chế
        phát tán chất nguy hại và hỗ trợ
        thu hồi tài nguyên phù hợp.`,

        mechanism: [
            'Chất thải xử lý không phù hợp',
            'Vật liệu hư hỏng hoặc rò rỉ',
            'Có thể phát tán chất ô nhiễm',
            'Nguy cơ phơi nhiễm'
        ],

        school: `Pin cũ, bóng đèn và linh kiện
        điện tử cần được tách riêng theo
        hướng dẫn của người phụ trách.
        Không cho học sinh tự mở túi rác
        hoặc tháo dỡ vật nghi nguy hại.`,

        sources: ['who', 'guide', 'epaRecycle'],

        links: [
            [
                'WHO – Electronic Waste and Health',
                'https://www.who.int/news-room/questions-and-answers/item/children-and-digital-dumpsites-e-waste-and-health'
            ],
            [
                'WHO – Solid Waste and Health',
                'https://www.who.int/tools/compendium-on-health-and-environment/solid-waste'
            ]
        ]

    }

};


/* ==========================================
   HIEN THI HO SO TAC DONG MOI TRUONG
========================================== */

function renderImpactKnowledge(x) {

    const anchor = document.getElementById(
        'impact-profile'
    );

    if (!anchor) return;

    let container = document.getElementById(
        'impact-science-detail'
    );

    // Tu dong tao khung noi dung moi

    if (!container) {

        container = document.createElement('div');

        container.id = 'impact-science-detail';

        anchor.insertAdjacentElement(
            'afterend',
            container
        );

    }


    const info = impactKnowledge[x.group];

    if (!info || x.id === 'unknown') {

        container.innerHTML = `
            <p class="notice">
                Hãy chọn một vật dụng hoặc nhận diện
                chất thải từ Module 1 để khám phá
                tác động môi trường tương ứng.
            </p>
        `;

        return;

    }


    const cards = [

        ['🌱', 'Môi trường đất', info.soil],

        ['💧', 'Nguồn nước', info.water],

        ['🌬️', 'Không khí', info.air],

        ['🌿', 'Hệ sinh thái', info.ecosystem],

        ['❤️', 'Sức khỏe con người', info.health],

        ['🌍', 'Tài nguyên và khí hậu', info.climate]

    ];


    container.innerHTML = `

        <div class="impact-knowledge">

            <h2>Phân tích tác động môi trường</h2>

            <p class="hint">
                Kiến thức tổng quan theo nhóm vật liệu
                của ${esc(x.name)}.
            </p>

            <div class="impact-grid">

                ${cards.map(([icon, title, content]) => `

                    <article class="impact-card">

                        <div class="impact-icon">
                            ${icon}
                        </div>

                        <h3>${esc(title)}</h3>

                        <p>${esc(content)}</p>

                    </article>

                `).join('')}

            </div>


            <h2>Cơ chế tác động</h2>

            <div class="impact-flow">

                ${info.mechanism.map((step, i) => `

                    <div class="impact-step">

                        <span>0${i+1}</span>

                        <strong>${esc(step)}</strong>

                    </div>

                    ${i < info.mechanism.length - 1
                        ? '<span class="impact-arrow">→</span>'
                        : ''}

                `).join('')}

            </div>

            <p class="hint">
                Cơ chế minh họa có điều kiện,
                không phải diễn biến tất yếu
                của mọi vật dụng trong nhóm.
            </p>


            <div class="impact-school">

                <h3>Liên hệ thực tế tại trường học</h3>

                <p>${esc(info.school)}</p>

            </div>


            <div class="impact-sources">

                <h3>Nguồn tài liệu khoa học</h3>

                ${E.sources(info.sources)}

                ${info.links.map(([title, url]) => `

                    <p>
                        <a href="${esc(url)}"
                           target="_blank"
                           rel="noopener noreferrer">

                            ${esc(title)} ↗

                        </a>
                    </p>

                `).join('')}

            </div>

        </div>

    `;

}
    function render() {
        const x = item($('decomp-item').value), s = +$('decomp-stage').value, env = $('decomp-env').value;
        renderImpactKnowledge(x);
        const notes = [];
        let phase = 'Không có chuỗi biến đổi xác định cho mẫu này.';
        if (x.kind === 'organic') {
            phase = ['Vật liệu hữu cơ ban đầu.', 'Vi sinh vật có thể bắt đầu phân giải.', 'Các hợp chất hữu cơ tiếp tục biến đổi.', 'Sản phẩm phân hủy tùy môi trường; không mặc định tạo compost.'][s];
            if ($('decomp-moisture').value === 'dry')
                notes.push('Thiếu ẩm có thể hạn chế hoạt động vi sinh vật.');
            if ($('decomp-moisture').value === 'wet')
                notes.push('Quá ẩm có thể làm giảm thông khí.');
            if (env === 'landfill' || $('decomp-air').value === 'no')
                notes.push('Thiếu oxy: có thể phát sinh methane khi phân giải hữu cơ.');
            if ($('decomp-size').value === 'small')
                notes.push('Kích thước nhỏ tăng diện tích tiếp xúc; không quy đổi thành số ngày.');
            if (env === 'compost')
                notes.push('Chỉ nguyên liệu phù hợp mới đưa vào đống ủ có quản lý.');
        }
        else if (x.kind === 'plastic') {
            phase = ['Vật dụng nhựa nguyên vẹn.', 'Phong hóa bề mặt có thể xảy ra.', 'Tác động môi trường có thể làm phân mảnh.', 'Hạt nhỏ có thể tiếp tục tồn lưu; không đồng nghĩa phân hủy hoàn toàn.'][s];
            notes.push($('decomp-light').value === 'high' ? 'Ánh sáng có thể góp phần phong hóa quang hóa.' : 'Thiếu ánh sáng có thể hạn chế phong hóa quang hóa.');
            if ($('decomp-size').value === 'small')
                notes.push('Mảnh nhỏ không đồng nghĩa vật liệu đã phân hủy.');
            if (env === 'compost')
                notes.push('Không mặc định nhựa thường phân hủy trong compost.');
        }
        else if (x.kind === 'metal') {
            phase = ['Kim loại ban đầu.', 'Bề mặt có thể biến đổi.', 'Có thể hình thành sản phẩm ăn mòn.', 'Vật liệu và sản phẩm ăn mòn có thể tồn lưu.'][s];
            notes.push('Tốc độ phụ thuộc loại kim loại, nước và điều kiện hóa học.');
        }
        else if (x.kind === 'glass')
            notes.push('Thủy tinh không phân hủy sinh học như chất hữu cơ.');
        else
            notes.push('Không gán giai đoạn định lượng hoặc mốc chung cho vật liệu chưa xác định, nhiều lớp hoặc nguy hại.');
        // Mo phong rieng cho giay va carton

if (
    x.id === 'newspaper' ||
    x.id === 'carton'
) {

    phase = [

        'Cấu trúc sợi cellulose ban đầu.',

        'Giấy có thể hút ẩm và suy giảm độ bền.',

        'Vi sinh vật có thể tiếp tục phân giải cellulose.',

        'Mức biến đổi phụ thuộc môi trường và lớp phủ.'

    ][s];

}


// Mo phong rieng cho thuy tinh

if (x.id === 'glass') {

    phase = [

        'Vật dụng thủy tinh ban đầu.',

        'Bề mặt có thể bị phong hóa hoặc mài mòn.',

        'Tác động cơ học có thể tạo mảnh vỡ.',

        'Thủy tinh có thể tiếp tục tồn lưu lâu dài.'

    ][s];

}


// Khong mo phong pha huy rac nguy hai

if (
    x.kind === 'hazard' ||
    x.kind === 'mixed'
) {

    phase = [

        'Quan sát vật dụng từ bên ngoài.',

        'Một số vật liệu có thể bị xuống cấp.',

        'Có thể phát tán chất ô nhiễm nếu bị hư hỏng.',

        'Cần thu gom và xử lý theo từng loại vật liệu.'

    ][s];

    notes.push(
        'Không tự tháo dỡ hoặc tiến hành '
        + 'thí nghiệm thật với vật nghi nguy hại.'
    );

}


// Nhan dien theo nhom lon

if (x.id.startsWith('group_')) {

    phase = 'Đang khám phá nhóm: ' + x.name;

    notes.push(
        'Hình ảnh minh họa các vật dụng đại diện. '
        + 'Chọn một vật dụng cụ thể để quan sát '
        + 'cơ chế biến đổi chi tiết hơn.'
    );

}
        $('decomp-art').innerHTML = draw(x, s, env);
        $('stage-label').textContent = stages[s];
        $('decomp-result').innerHTML = `<h3>${esc(phase)}</h3><div class="notice">${notes.map(esc).join(' ') || 'Môi trường và thành phần quyết định quá trình biến đổi.'}</div><p><b>Mốc tham khảo:</b> ${esc(x.time)}</p>${x.context && env !== x.context ? '<p class="hint">Mốc trên không áp dụng cho môi trường vừa chọn.</p>' : ''}${E.sources(x.sources)}`;
        return {
            item: x.name,
            env: envNames[env],
            stage: stages[s],
            moisture: $('decomp-moisture').selectedOptions[0].text,
            air: $('decomp-air').selectedOptions[0].text,
            light: $('decomp-light').selectedOptions[0].text,
            size: $('decomp-size').selectedOptions[0].text,
            phase,
            notes,
            hypothesis: $('decomp-hypothesis').value,
            limit: 'Mô phỏng định tính'
        };
    }
    E.options('decomp-item', data.items, 'bottle');
    E.on(['decomp-item', 'decomp-env', 'decomp-moisture', 'decomp-air', 'decomp-light', 'decomp-size', 'decomp-stage'], 'input', render);
    $('decomp-save').onclick = () => E.record('decomp', 'Thực nghiệm phân hủy', render(), item($('decomp-item').value).sources);
    $('timeline').innerHTML = E.bars(data.items.filter(x => x.days).sort((a, b) => a.days - b.days).map(x => ({
        label: x.name,
        value: Math.log10(x.days),
        text: x.time.split(' – ')[0]
    })), Math.log10(164362.5)) + '<p class="hint">Chiều dài thanh theo log₁₀(số ngày tham khảo), túi nylon dùng trung điểm khoảng 10–20 năm chỉ để vẽ. ' + E.sources(['noaaTable', 'noaa']) + '</p>';
    $('decomp-item').addEventListener('change', render);
    render();
})();
