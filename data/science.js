/* Dữ liệu khoa học từ bảng tổng hợp D/H của nhóm, ưu tiên giới hạn của tab H.
   Mốc NOAA là tham khảo rác biển, không phải thời gian biến mất hoàn toàn. */
window.ECO_DATA = {
    sources: {
        law: {
            title: 'Luật Bảo vệ môi trường 2020 – Điều 75',
            url: 'https://congbao.chinhphu.vn/van-ban/luat-so-72-2020-qh14-32703/33751.htm',
            note: 'Ba nhóm phân loại chất thải rắn sinh hoạt.'
        },
        guide: {
            title: 'Công văn 9368/BTNMT-KSONMT (2023)',
            url: 'https://thuvienphapluat.vn/cong-van/Tai-nguyen-Moi-truong/Cong-van-9368-BTNMT-KSONMT-2023-huong-dan-ky-thuat-ve-phan-loai-chat-thai-ran-sinh-hoat-585228.aspx',
            note: 'Hướng dẫn kỹ thuật; đối chiếu quy định địa phương.'
        },
        noaa: {
            title: 'NOAA – The Mystery of How Long Until It’s Gone',
            url: 'https://marinedebris.noaa.gov/discover-marine-debris/mystery-how-long-until-it-s-gone',
            note: 'Sự tồn lưu và giới hạn của mốc thời gian rác biển.'
        },
        noaaTable: {
            title: 'NOAA – Citizen’s Guide, bảng 1',
            url: 'https://repository.library.noaa.gov/view/noaa/41264',
            note: 'Mốc tham khảo về rác thải biển được nhóm tổng hợp.'
        },
        epaRecycle: {
            title: 'US EPA – How Do I Recycle Common Recyclables?',
            url: 'https://www.epa.gov/recycle/how-do-i-recycle-common-recyclables',
            note: 'Hướng dẫn tái chế; tiếp nhận thay đổi theo địa phương.'
        },
        compost: {
            title: 'US EPA – Composting at Home',
            url: 'https://www.epa.gov/recycle/composting-home',
            note: 'Nguyên liệu, độ ẩm, thông khí; thời gian tạo compost không phải mốc phân hủy từng vật.'
        },
        who: {
            title: 'WHO – Guidance on Solid Waste and Health',
            url: 'https://www.who.int/tools/compendium-on-health-and-environment/solid-waste',
            note: 'Rủi ro sức khỏe và quản lý chất thải.'
        },
        warm: {
            title: 'US EPA – Waste Reduction Model (WARM)',
            url: 'https://www.epa.gov/warm',
            note: 'So sánh kịch bản vòng đời; cần hệ số tương thích, không tự gán cho Việt Nam.'
        },
        ipcc: {
            title: 'IPCC AR5 WG I, Chapter 8, Table 8.7 (2013)',
            url: 'https://www.ipcc.ch/report/ar5/wg1/',
            note: 'GWP100 của CH₄ = 28 theo trường hợp không tính phản hồi khí hậu–carbon.'
        },
        bank: {
            title: 'World Bank – Lộ trình giảm thiểu nhựa dùng một lần tại Việt Nam',
            url: 'https://www.worldbank.org/vi/country/vietnam/publication/towards-a-national-single-use-plastics-roadmap-in-vietnam-strategies-and-options-for-reducing-priority-single-use-plasti',
            note: 'Giảm phát sinh và thay đổi hành vi.'
        }
    },
    groups: {
        food: 'Thực phẩm / hữu cơ',
        plastic: 'Nhựa',
        paper: 'Giấy / carton',
        metal: 'Kim loại / thủy tinh',
        other: 'Nguy hại / khó thu hồi khác'
    },
    /* ID là nhãn khuyến nghị khi huấn luyện Teachable Machine. */
    items: [
        {
            id: 'bottle',
            name: 'Chai nhựa',
            group: 'plastic',
            material: 'pet',
            kind: 'plastic',
            time: 'Khoảng 450 năm – chai đồ uống nhựa, tham khảo rác biển',
            days: 164362.5,
            context: 'sea',
            risk: 'Có thể phân mảnh thành vi nhựa; không đồng nghĩa biến mất.',
            action: 'Đổ hết chất lỏng, đọc ký hiệu, xác nhận nơi thu gom tiếp nhận.',
            sources: ['noaa', 'noaaTable', 'epaRecycle']
        },
        {
            id: 'cup',
            name: 'Ly nhựa / hộp nhựa',
            group: 'plastic',
            material: 'pp',
            kind: 'plastic',
            time: 'Chưa có mốc thống nhất cho mọi ly/hộp.',
            risk: 'Không xác định polymer chỉ bằng hình dáng; màng, nắp có thể khác vật liệu.',
            action: 'Kiểm tra ký hiệu và điều kiện tiếp nhận; ưu tiên đồ dùng nhiều lần.',
            sources: ['noaa', 'epaRecycle', 'bank']
        },
        {
            id: 'bag',
            name: 'Túi nylon',
            group: 'plastic',
            material: 'pe',
            kind: 'plastic',
            time: '10–20 năm – túi mua sắm nhựa, tham khảo rác biển',
            days: 5478.75,
            context: 'sea',
            risk: 'Dễ phát tán vào cống, nước; tiếp tục tồn lưu dưới dạng mảnh nhỏ.',
            action: 'Giảm sử dụng; thu gom riêng nếu có đơn vị tiếp nhận.',
            sources: ['noaa', 'noaaTable', 'bank']
        },
        {
            id: 'foam',
            name: 'Hộp xốp',
            group: 'plastic',
            material: 'ps',
            kind: 'plastic',
            time: 'Chưa có mốc thống nhất cho mẫu cụ thể.',
            risk: 'Nhẹ, dễ phát tán và phân mảnh.',
            action: 'Giảm hộp dùng một lần; kiểm tra tiếp nhận, không đốt.',
            sources: ['noaa', 'bank']
        },
        {
            id: 'basin',
            name: 'Thau nhựa / chai dầu gội',
            group: 'plastic',
            material: 'pe',
            kind: 'plastic',
            time: 'Chưa có mốc thống nhất.',
            risk: 'Loại polymer phụ thuộc sản phẩm.',
            action: 'Xác nhận ký hiệu; chỉ tái sử dụng nếu còn an toàn.',
            sources: ['noaa', 'epaRecycle']
        },
        {
            id: 'newspaper',
            name: 'Giấy báo',
            group: 'paper',
            material: 'cellulose',
            kind: 'organic',
            time: 'Khoảng 6 tuần – tham khảo rác biển',
            days: 42,
            context: 'sea',
            risk: 'Giấy ướt hoặc dính dầu mỡ giảm khả năng thu hồi.',
            action: 'Giữ sạch, khô, chuyển giao tái chế nếu được tiếp nhận.',
            sources: ['noaaTable', 'epaRecycle']
        },
        {
            id: 'carton',
            name: 'Bìa carton',
            group: 'paper',
            material: 'cellulose',
            kind: 'organic',
            time: 'Khoảng 2 tháng – tham khảo rác biển',
            days: 60,
            context: 'sea',
            risk: 'Nhiễm bẩn làm giảm chất lượng sợi giấy.',
            action: 'Gấp phẳng, giữ khô; tháo tạp chất khi nơi thu gom yêu cầu.',
            sources: ['noaaTable', 'epaRecycle']
        },
        {
            id: 'milk',
            name: 'Hộp sữa giấy nhiều lớp',
            group: 'paper',
            material: 'composite',
            kind: 'composite',
            time: 'Chưa có mốc chung cho bao bì nhiều lớp.',
            risk: 'Giấy và các lớp nhựa/nhôm biến đổi khác nhau.',
            action: 'Dốc ráo, tráng ít nước khi cần, tìm điểm tiếp nhận bao bì nhiều lớp.',
            sources: ['epaRecycle', 'noaa']
        },
        {
            id: 'apple',
            name: 'Lõi táo',
            group: 'food',
            material: 'organic',
            kind: 'organic',
            time: 'Khoảng 2 tháng – ví dụ lõi táo trong rác biển',
            days: 60,
            context: 'sea',
            risk: 'Rác hữu cơ tồn đọng có thể gây mùi; thiếu oxy có thể sinh methane.',
            action: 'Tách khỏi nhựa; ủ có quản lý hoặc bàn giao hữu cơ.',
            sources: ['noaaTable', 'compost', 'who']
        },
        {
            id: 'peel',
            name: 'Vỏ trái cây / rau củ',
            group: 'food',
            material: 'organic',
            kind: 'organic',
            time: 'Phụ thuộc nguyên liệu, độ ẩm, oxy và vi sinh vật.',
            risk: 'Có thể sinh mùi, nước rỉ rác và methane trong điều kiện thiếu oxy.',
            action: 'Tách tem, dây buộc; ủ compost phù hợp hoặc bàn giao.',
            sources: ['compost', 'who']
        },
        {
            id: 'food',
            name: 'Thức ăn thừa',
            group: 'food',
            material: 'organic',
            kind: 'organic',
            time: 'Không có mốc chung cho mọi thức ăn.',
            risk: 'Tồn đọng thu hút côn trùng, gây mùi.',
            action: 'Tách riêng; không đưa thịt, cá, sữa, dầu mỡ vào đống ủ sân vườn thông thường.',
            sources: ['compost', 'who']
        },
        {
            id: 'leaf',
            name: 'Lá cây khô',
            group: 'food',
            material: 'cellulose',
            kind: 'organic',
            time: 'Phụ thuộc độ ẩm, kích thước và lignin.',
            risk: 'Đốt lá ngoài trời sinh khói và bụi.',
            action: 'Dùng như nguyên liệu nâu trong compost nếu phù hợp; thực hiện theo nơi thu gom.',
            sources: ['compost', 'who']
        },
        {
            id: 'can',
            name: 'Lon kim loại',
            group: 'metal',
            material: 'metal',
            kind: 'metal',
            time: 'Tùy loại kim loại và điều kiện ăn mòn.',
            risk: 'Mép sắc có thể gây thương tích; kim loại có giá trị thu hồi.',
            action: 'Chỉ xử lý mẫu an toàn, chuyển giao tái chế.',
            sources: ['epaRecycle', 'who']
        },
        {
            id: 'glass',
            name: 'Chai lọ thủy tinh',
            group: 'metal',
            material: 'glass',
            kind: 'glass',
            time: 'Không phân hủy sinh học như chất hữu cơ.',
            risk: 'Mảnh vỡ có thể gây thương tích.',
            action: 'Không chạm mảnh sắc; báo người phụ trách; chuyển giao theo hướng dẫn.',
            sources: ['epaRecycle', 'who']
        },
        {
            id: 'battery',
            name: 'Pin / ắc quy nhỏ',
            group: 'other',
            material: 'battery',
            kind: 'hazard',
            time: 'Không dùng mốc phân hủy chung; thành phần hóa học có thể tồn lưu.',
            risk: 'Có thể rò rỉ hóa chất, chập điện hoặc cháy.',
            action: 'Không tháo, đập, đốt hoặc tự xử lý; chuyển giao điểm thu hồi chuyên biệt.',
            sources: ['guide', 'who', 'epaRecycle']
        },
        {
            id: 'electronics',
            name: 'Thiết bị điện tử / bóng đèn',
            group: 'other',
            material: 'battery',
            kind: 'hazard',
            time: 'Không có mốc chung cho thiết bị đa vật liệu.',
            risk: 'Một số thiết bị chứa thành phần nguy hại hoặc sắc nhọn.',
            action: 'Không tháo; báo người lớn và đưa tới điểm tiếp nhận chuyên biệt.',
            sources: ['guide', 'who']
        },
        {
            id: 'chemical',
            name: 'Bao bì còn hóa chất',
            group: 'other',
            material: 'unknown',
            kind: 'hazard',
            time: 'Không xác định nếu chưa biết thành phần.',
            risk: 'Dư lượng hóa chất có thể gây hại.',
            action: 'Không mở, pha trộn hoặc rửa; báo người có trách nhiệm.',
            sources: ['guide', 'who']
        },
        {
            id: 'mixed',
            name: 'Túi rác hỗn hợp',
            group: 'other',
            material: 'unknown',
            kind: 'mixed',
            time: 'Không xác định thời gian chung cho cả túi.',
            risk: 'Không biết thành phần bên trong; có thể có vật sắc nhọn hoặc nguy hại.',
            action: 'Không tự mở túi lạ. Chỉ phân loại từng vật an toàn, có nguồn gốc rõ.',
            sources: ['law', 'guide', 'who']
        },
        {
            id: 'unknown',
            name: 'Chưa xác định / ngoài tập nhãn',
            group: 'other',
            material: 'unknown',
            kind: 'mixed',
            time: 'Chưa có đủ thông tin.',
            risk: 'Không thể kết luận từ hình ảnh.',
            action: 'Kiểm tra nhãn hoặc hỏi người phụ trách; không chạm vật nghi nguy hại.',
            sources: ['guide', 'who']
        }
    ],
    materials: {
        pet: {
            name: 'PET – polyethylene terephthalate',
            type: 'chain',
            unit: '–O–CH₂–CH₂–O–CO–C₆H₄–CO–',
            detail: 'Polymer polyester có nhóm ester và vòng thơm. Chai đồ uống có thể làm từ PET nhưng cần đọc ký hiệu.',
            property: 'Bền, nhẹ; có thể phân mảnh theo thời gian.',
            sources: ['noaa', 'epaRecycle']
        },
        pe: {
            name: 'PE – polyethylene',
            type: 'chain',
            unit: '–CH₂–CH₂–',
            detail: 'Mạch carbon lặp lại; HDPE và LDPE khác về cấu trúc và tính chất.',
            property: 'Túi và bao bì có thể làm từ PE. Không suy ra loại polymer chỉ bằng ảnh.',
            sources: ['noaa', 'epaRecycle']
        },
        pp: {
            name: 'PP – polypropylene',
            type: 'chain',
            unit: '–CH₂–CH(CH₃)–',
            detail: 'Mạch carbon có nhóm methyl bên cạnh.',
            property: 'Ứng dụng trong nhiều loại hộp, nắp; kiểm tra ký hiệu.',
            sources: ['noaa', 'epaRecycle']
        },
        ps: {
            name: 'PS – polystyrene',
            type: 'chain',
            unit: '–CH₂–CH(C₆H₅)–',
            detail: 'Mạch polymer có nhóm phenyl; xốp PS chứa nhiều khoảng khí.',
            property: 'Nhẹ, dễ phát tán khi bị vỡ.',
            sources: ['noaa', 'bank']
        },
        cellulose: {
            name: 'Cellulose – sợi thực vật',
            type: 'chain',
            unit: '[C₆H₁₀O₅]ₙ',
            detail: 'Polysaccharide gồm các đơn vị glucose nối β(1→4). Giấy và lá chứa cellulose, cùng các thành phần khác.',
            property: 'Có thể bị vi sinh vật phân giải trong điều kiện phù hợp.',
            sources: ['compost', 'epaRecycle']
        },
        organic: {
            name: 'Chất hữu cơ từ thực phẩm',
            type: 'chain',
            unit: 'Cellulose • pectin • carbohydrate',
            detail: 'Hỗn hợp các hợp chất hữu cơ, nước và thành phần khác; không phải một phân tử duy nhất.',
            property: 'Có thể phân hủy sinh học; phụ thuộc điều kiện môi trường.',
            sources: ['compost']
        },
        metal: {
            name: 'Kim loại',
            type: 'metal',
            unit: 'Mạng nguyên tử kim loại (giản lược)',
            detail: 'Nguyên tử kim loại sắp xếp trong mạng tinh thể; kim loại khác nhau có khả năng ăn mòn khác nhau.',
            property: 'Có thể thu hồi trong quy trình tái chế phù hợp.',
            sources: ['epaRecycle']
        },
        glass: {
            name: 'Thủy tinh thông dụng',
            type: 'glass',
            unit: 'Mạng silica vô định hình',
            detail: 'Mạng Si–O không có trật tự dài hạn như tinh thể.',
            property: 'Không phân hủy sinh học như giấy; mảnh vỡ có thể sắc.',
            sources: ['epaRecycle']
        },
        composite: {
            name: 'Bao bì tiệt trùng nhiều lớp',
            type: 'layers',
            unit: 'Giấy • PE • lớp chắn nhôm (tùy loại)',
            detail: 'Các lớp đảm nhiệm chức năng khác nhau. Có loại không sử dụng nhôm.',
            property: 'Cần quy trình thu hồi phù hợp với cấu trúc nhiều vật liệu.',
            sources: ['epaRecycle']
        },
        battery: {
            name: 'Pin – mô hình mặt cắt',
            type: 'battery',
            unit: 'Điện cực • chất điện phân • vỏ',
            detail: 'Cấu tạo và hóa học thay đổi tùy loại pin. Mô hình chỉ minh họa.',
            property: 'Không tháo pin để khảo sát; dùng hình ảnh an toàn.',
            sources: ['who', 'epaRecycle']
        },
        unknown: {
            name: 'Chưa xác định vật liệu',
            type: 'unknown',
            unit: 'Chưa đủ thông tin',
            detail: 'Không thể suy luận thành phần chính xác.',
            property: 'Cần xác nhận nhãn và tình trạng.',
            sources: ['guide']
        }
    }
};
