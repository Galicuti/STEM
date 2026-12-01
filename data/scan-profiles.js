/* ECO SORT AI V3 - Ho so khoa hoc cho nhan AI theo nhom hoac vat dung.
   Nap sau science.js, truoc core.js. Du lieu tham chieu tu bang D/H cua nhom. */
(() => {
    const D = window.ECO_DATA;

const groups = {

    /* ==========================================
       01. CHAT THAI THUC PHAM
    ========================================== */

    food: {

        id: 'group_food',
        name: 'Chất thải thực phẩm',
        kind: 'organic',
        material: 'organic',

        overview: `Chất thải thực phẩm là các nguyên liệu
        và sản phẩm thực phẩm bị loại bỏ trong quá trình
        chế biến, bảo quản và tiêu dùng. Phần lớn có nguồn
        gốc sinh học và có thể được vi sinh vật phân giải
        trong những điều kiện môi trường phù hợp.`,

        materials: `Nước, carbohydrate, cellulose,
        pectin, protein và lipid.`,

        symbols: `Glucose: C₆H₁₂O₆;
        tinh bột và cellulose: (C₆H₁₀O₅)ₙ.`,

        classification: `Nhóm chất thải thực phẩm theo
        Điều 75 Luật Bảo vệ môi trường năm 2020.
        Lá cây và vật liệu hữu cơ từ vườn có thể được
        sử dụng làm nguyên liệu ủ phù hợp.`,

        examples: `Cơm, thức ăn thừa, bánh mì,
        thực phẩm hư hỏng, vỏ chuối, vỏ cam,
        lõi táo, rau củ và bã cà phê.`,

        composition: `Thực phẩm có thành phần đa dạng,
        bao gồm nước, đường đơn, tinh bột, cellulose,
        protein, lipid, vitamin và khoáng chất.
        Rau củ và vỏ trái cây thường chứa cellulose,
        hemicellulose và pectin; lá cây còn chứa lignin.`,

        structure: `Tinh bột và cellulose đều được cấu
        tạo từ các đơn vị glucose nhưng khác nhau về
        kiểu liên kết. Cellulose có liên kết
        β-1,4-glycosidic. Protein được cấu tạo từ
        các amino acid liên kết peptide. Triglyceride
        gồm glycerol liên kết với ba acid béo.`,

        physical: `Thường có độ ẩm tương đối cao,
        mềm hoặc dạng sợi. Màu sắc, mùi, độ cứng
        và khả năng giữ nước phụ thuộc nguyên liệu
        và mức độ biến đổi của thực phẩm.`,

        chemical: `Chứa các hợp chất hữu cơ có thể
        tham gia phản ứng thủy phân, oxy hóa và
        lên men. Thành phần dễ phân giải được
        vi sinh vật sử dụng làm nguồn dinh dưỡng.
        Sự phân giải có thể làm thay đổi pH và
        tạo ra các chất có mùi.`,

        mechanism: `Vi khuẩn và nấm tiết enzyme
        để phân giải carbohydrate, protein và lipid.
        Trong điều kiện có oxy, quá trình phân giải
        tạo CO₂, nước, nhiệt và sinh khối.
        Trong điều kiện kỵ khí, một số quá trình
        có thể tạo methane (CH₄).`,

        time: `Không có thời gian phân hủy chung.
        NOAA minh họa lõi táo khoảng 2 tháng
        trong môi trường biển.`,

        timeline: `Lõi táo: khoảng 2 tháng theo
        bảng tham khảo rác biển NOAA.
        Theo EPA, đống ủ compost được quản lý tốt
        có thể hoàn thành trong khoảng 3–5 tháng.
        Đây là thời gian tạo compost, không phải
        mốc phân hủy tự nhiên của mọi loại thực phẩm.`,

        recovery: `Có thể thu hồi giá trị thông qua
        ủ compost, xử lý kỵ khí để thu hồi biogas
        hoặc các quy trình xử lý sinh học phù hợp.
        Khả năng thu hồi phụ thuộc nguyên liệu
        và điều kiện vận hành.`,

        risk: `Rác thực phẩm tồn đọng có thể phát sinh
        mùi hôi, nước rỉ rác, thu hút côn trùng
        và động vật gây hại. Quá trình phân giải
        kỵ khí tại bãi chôn lấp có thể phát sinh
        methane, góp phần gây biến đổi khí hậu.
        Rác thực phẩm lẫn giấy và nhựa còn làm giảm
        khả năng thu hồi các vật liệu tái chế.`,

        action: `Phân loại riêng tại nguồn, tách bao bì
        và tem dán khỏi thực phẩm. Thu gom bằng thùng
        có nắp. Có thể ủ rau củ, vỏ trái cây cùng
        nguyên liệu giàu carbon như lá khô nếu
        nhà trường có điều kiện quản lý đống ủ.
        Nếu không, chuyển giao cho đơn vị thu gom
        phù hợp.`,

        check: `Không mặc định mọi chất thải thực phẩm
        đều thích hợp cho đống ủ compost tại trường.
        Cần kiểm soát nguyên liệu, độ ẩm, oxy và
        vệ sinh. Không tự ý ủ thịt, cá, dầu mỡ
        hoặc sữa bằng quy trình sân vườn thông thường.`,

        stem: `Sinh học vi sinh vật; carbohydrate;
        hô hấp hiếu khí và kỵ khí; chu trình carbon;
        khí nhà kính; thiết kế hệ thống ủ compost.`,

        sources: [
            'law',
            'guide',
            'noaaTable',
            'compost',
            'who'
        ],

        extraSources: [
            {
                title: 'OpenStax Biology 2e – Carbohydrates',
                url: 'https://openstax.org/books/biology-2e/pages/3-2-carbohydrates'
            },
            {
                title: 'OpenStax Biology 2e – Biological macromolecules',
                url: 'https://openstax.org/books/biology-2e/pages/3-chapter-summary'
            },
            {
                title: 'EPA – Composting at Home',
                url: 'https://www.epa.gov/recycle/composting-home'
            }
        ]

    },


    /* ==========================================
       02. RAC NHUA
    ========================================== */

    plastic: {

        id: 'group_plastic',
        name: 'Rác nhựa',
        kind: 'plastic',
        material: 'unknown',

        overview: `Rác nhựa là các sản phẩm làm từ
        vật liệu polymer bị thải bỏ sau sử dụng.
        Nhựa được sử dụng phổ biến nhờ tính nhẹ,
        khả năng tạo hình, độ bền và khả năng
        đáp ứng nhiều mục đích sử dụng khác nhau.`,

        materials: `PET, HDPE, LDPE, PVC, PP, PS
        và các polymer khác.`,

        symbols: `01 – PET; 02 – HDPE;
        03 – PVC; 04 – LDPE;
        05 – PP; 06 – PS; 07 – Other.`,

        classification: `Có thể thuộc nhóm chất thải
        có khả năng tái sử dụng, tái chế hoặc nhóm
        chất thải rắn sinh hoạt khác, tùy vật liệu,
        tình trạng và điều kiện tiếp nhận thực tế.`,

        examples: `Chai nước, ly trà sữa, túi nylon,
        hộp nhựa, ống hút, hộp xốp, chai dầu gội,
        nắp chai và bao bì nhựa nhiều lớp.`,

        composition: `Nhựa chứa các đại phân tử polymer.
        Ngoài polymer chính, sản phẩm nhựa có thể chứa
        chất tạo màu, chất hóa dẻo, chất ổn định,
        chất độn và các phụ gia khác nhằm điều chỉnh
        tính chất của vật liệu.`,

        structure: `Polymer được tạo thành từ nhiều
        đơn vị cấu trúc lặp lại.
        PET: (C₁₀H₈O₄)ₙ.
        PE: (C₂H₄)ₙ.
        PP: (C₃H₆)ₙ.
        PVC: (C₂H₃Cl)ₙ.
        PS: (C₈H₈)ₙ.
        HDPE và LDPE cùng có đơn vị lặp polyethylene
        nhưng khác nhau về mức độ phân nhánh
        và cách sắp xếp chuỗi polymer.`,

        physical: `Thường nhẹ, dẫn điện và dẫn nhiệt
        kém. PET có thể trong suốt và tương đối bền;
        PE có thể mềm hoặc cứng tùy cấu trúc;
        PP có khả năng tạo hình và chịu uốn phù hợp
        với nhiều ứng dụng; PS có thể cứng, giòn
        hoặc được tạo thành dạng xốp.`,

        chemical: `Tính phản ứng hóa học phụ thuộc
        cấu trúc polymer và phụ gia. Nhựa thông dụng
        thường khó phân hủy sinh học. Bức xạ UV,
        nhiệt và oxy có thể làm biến đổi liên kết,
        cắt đứt chuỗi polymer hoặc làm suy giảm
        tính chất cơ học của vật liệu.`,

        mechanism: `Nhựa có thể bị phong hóa do
        ánh sáng, nhiệt, oxy và tác động cơ học.
        Sau khi suy giảm tính chất, vật liệu có thể
        vỡ thành các mảnh nhỏ và vi nhựa.
        Phân mảnh không đồng nghĩa với phân hủy
        sinh học hoàn toàn.`,

        time: `Có thể tồn lưu rất lâu.
        Chai đồ uống bằng nhựa: khoảng 450 năm
        trong bảng minh họa rác biển NOAA.`,

        timeline: `Theo bảng tham khảo NOAA:
        túi nhựa mua sắm khoảng 10–20 năm;
        ly nhựa xốp khoảng 50 năm;
        chai đồ uống bằng nhựa khoảng 450 năm.
        Các mốc này phụ thuộc môi trường và
        không chứng minh nhựa biến mất hoàn toàn.`,

        recovery: `PET, HDPE, PP và một số nhựa khác
        có thể được thu hồi bằng các quy trình
        phân loại, làm sạch, nghiền và tái chế.
        Khả năng tái chế phụ thuộc loại polymer,
        phụ gia, độ sạch, cấu tạo nhiều lớp
        và công nghệ của cơ sở tiếp nhận.`,

        risk: `Nhựa thải bỏ có thể gây tắc cống,
        phát tán vào nguồn nước và làm sinh vật
        mắc kẹt hoặc nuốt phải.
        Vi nhựa có thể tồn lưu trong môi trường.
        Đốt nhựa ngoài trời có thể phát sinh
        khói và các chất ô nhiễm có hại.`,

        action: `Ưu tiên giảm sử dụng nhựa dùng
        một lần, sử dụng bình nước và hộp cá nhân.
        Với bao bì có khả năng tái chế, đổ hết
        chất lỏng hoặc thức ăn, giữ sạch ở mức
        cần thiết và chuyển giao đúng điểm thu gom.`,

        check: `Ký hiệu nhận diện nhựa không phải
        sự bảo đảm rằng mọi cơ sở đều tái chế
        được vật dụng. AI chỉ nhận diện nhóm nhựa,
        không xác định chắc chắn polymer cụ thể
        hoặc thành phần phụ gia từ hình ảnh.`,

        stem: `Hóa học polymer; monomer;
        cấu trúc đại phân tử; tính chất vật liệu;
        quang hóa; vi nhựa; công nghệ tái chế
        và kinh tế tuần hoàn.`,

        sources: [
            'law',
            'guide',
            'noaa',
            'noaaTable',
            'epaRecycle',
            'bank'
        ],

        extraSources: [
            {
                title: 'OpenStax Organic Chemistry – Polymers',
                url: 'https://openstax.org/books/organic-chemistry/pages/31-why-this-chapter'
            },
            {
                title: 'OpenStax – Resin identification codes',
                url: 'https://openstax.org/books/organic-chemistry/pages/31-chemistry-matters-degradable-polymers'
            },
            {
                title: 'NOAA – The Mystery of How Long Until It’s Gone',
                url: 'https://marinedebris.noaa.gov/discover-marine-debris/mystery-how-long-until-it-s-gone'
            }
        ]

    },


    /* ==========================================
       03. GIAY VA BIA CARTON
    ========================================== */

    paper: {

        id: 'group_paper',
        name: 'Giấy và Bìa carton',
        kind: 'composite',
        material: 'unknown',

        overview: `Giấy và bìa carton là các vật liệu
        được sản xuất chủ yếu từ sợi cellulose.
        Chúng được sử dụng trong học tập, in ấn,
        đóng gói, vận chuyển và bảo quản sản phẩm.`,

        materials: `Cellulose, hemicellulose,
        lignin còn lại, chất độn, mực in,
        keo và lớp phủ tùy sản phẩm.`,

        symbols: `Cellulose: (C₆H₁₀O₅)ₙ;
        đơn vị cấu tạo bắt nguồn từ glucose.`,

        classification: `Giấy và carton sạch, khô
        có thể thuộc nhóm chất thải có khả năng
        tái sử dụng, tái chế. Giấy nhiễm bẩn
        hoặc bao bì khó thu hồi cần phân loại
        theo điều kiện tiếp nhận tại địa phương.`,

        examples: `Giấy in, vở cũ, sách báo,
        túi giấy, thùng carton, hộp giấy,
        giấy vụn và bao bì giấy nhiều lớp.`,

        composition: `Thành phần chủ yếu là sợi cellulose
        có nguồn gốc thực vật. Tùy quy trình sản xuất,
        giấy có thể chứa hemicellulose, lignin,
        calcium carbonate, tinh bột, mực in và keo.
        Một số hộp đồ uống nhiều lớp còn chứa
        màng polyethylene và lá nhôm.`,

        structure: `Cellulose là polysaccharide gồm
        các đơn vị glucose nối với nhau bằng liên kết
        β-1,4-glycosidic. Các chuỗi hình thành hệ sợi
        nhờ tương tác giữa các phân tử.
        Carton sóng thường có lớp giấy phẳng
        kết hợp lớp giấy dạng sóng ở giữa,
        giúp tăng khả năng chịu lực.`,

        physical: `Có dạng sợi, tương đối nhẹ,
        dễ gấp và cắt. Giấy không phủ chống nước
        có khả năng hút ẩm. Carton sóng có kết cấu
        giúp tăng độ cứng và khả năng chịu nén
        so với một lớp giấy phẳng thông thường.`,

        chemical: `Cellulose chứa nhiều nhóm hydroxyl
        (-OH), có thể tạo liên kết hydrogen
        và tương tác với nước.
        Cellulose có thể được phân giải thông qua
        quá trình thủy phân và hoạt động enzyme
        trong điều kiện phù hợp.`,

        mechanism: `Vi khuẩn và nấm có khả năng
        tiết enzyme cellulase, phân giải cellulose
        thành các phân tử nhỏ hơn.
        Quá trình phụ thuộc độ ẩm, nhiệt độ,
        oxy và đặc điểm lớp phủ trên giấy.
        Các lớp nhựa hoặc nhôm không phân giải
        theo cơ chế sinh học của cellulose.`,

        time: `Thường tính theo tuần hoặc tháng
        đối với một số sản phẩm giấy không có
        lớp phủ bền, tùy môi trường tồn tại.`,

        timeline: `Bảng minh họa NOAA nêu khăn giấy
        khoảng 2–4 tuần, giấy báo khoảng 6 tuần
        và thùng carton khoảng 2 tháng.
        Không áp dụng các mốc này cho mọi loại giấy,
        đặc biệt là bao bì chứa nhiều lớp vật liệu.`,

        recovery: `Giấy sạch và khô có thể được
        thu gom, đánh tơi thành bột giấy, loại bỏ
        tạp chất và sản xuất sản phẩm giấy mới.
        Sợi cellulose có thể suy giảm chất lượng
        sau nhiều chu kỳ tái chế.
        Bao bì nhiều lớp cần công nghệ thu hồi
        và cơ sở tiếp nhận phù hợp.`,

        risk: `Thải bỏ giấy làm mất cơ hội thu hồi
        tài nguyên sợi, nước và năng lượng đã dùng
        trong sản xuất. Giấy bị nhiễm dầu mỡ
        hoặc thực phẩm làm giảm khả năng tái chế.
        Khi phân hủy trong điều kiện thiếu oxy,
        phần hữu cơ có thể góp phần sinh methane.`,

        action: `Tận dụng hai mặt giấy, hạn chế
        in ấn không cần thiết, giữ giấy và carton
        sạch, khô, gấp gọn thùng.
        Loại bỏ băng keo hoặc thành phần khác
        nếu quy trình thu gom yêu cầu.
        Chuyển giao cho cơ sở thu hồi phù hợp.`,

        check: `Giấy vệ sinh đã sử dụng, giấy dính dầu
        và bao bì nhiều lớp không mặc định là vật liệu
        tái chế thông thường. Cần phân biệt
        giấy nguyên liệu với sản phẩm có lớp phủ
        hoặc bị nhiễm bẩn.`,

        stem: `Polymer tự nhiên; cellulose;
        liên kết hydrogen; cấu trúc sợi;
        khả năng hút ẩm; phân hủy sinh học;
        công nghệ sản xuất và tái chế giấy.`,

        sources: [
            'law',
            'guide',
            'noaaTable',
            'epaRecycle',
            'compost'
        ],

        extraSources: [
            {
                title: 'OpenStax Biology 2e – Cellulose',
                url: 'https://openstax.org/books/biology-2e/pages/3-2-carbohydrates'
            },
            {
                title: 'EPA – How Do I Recycle Common Recyclables?',
                url: 'https://www.epa.gov/recycle/how-do-i-recycle-common-recyclables'
            }
        ]

    },


    /* ==========================================
       04. KIM LOAI VA THUY TINH
    ========================================== */

    metal: {

        id: 'group_metal',
        name: 'Kim loại và Thủy tinh',
        kind: 'composite',
        material: 'unknown',

        overview: `Kim loại và thủy tinh là hai nhóm
        vật liệu vô cơ được sử dụng trong bao bì,
        dụng cụ và nhiều sản phẩm sinh hoạt.
        Hai nhóm có cấu tạo, tính chất vật lý,
        hóa học và cơ chế biến đổi khác nhau.`,

        materials: `Nhôm, thép, sắt, thiếc,
        hợp kim và thủy tinh chứa silica.`,

        symbols: `Al – nhôm; Fe – sắt;
        Sn – thiếc; SiO₂ – silica.
        Đây là các thành phần điển hình,
        không phải kết quả đo từ ảnh.`,

        classification: `Lon kim loại và chai lọ
        thủy tinh phù hợp có thể thuộc nhóm
        chất thải có khả năng tái sử dụng,
        tái chế nếu được cơ sở thu gom tiếp nhận.`,

        examples: `Lon nước ngọt, vỏ đồ hộp,
        nắp kim loại, vật dụng kim loại,
        chai nước thủy tinh, lọ và hũ thủy tinh.`,

        composition: `Lon đồ uống thường được làm
        từ hợp kim nhôm. Một số vỏ đồ hộp làm từ
        thép phủ thiếc hoặc có lớp bảo vệ khác.
        Thủy tinh bao bì thông dụng thường là
        thủy tinh soda-lime với thành phần chính
        thuộc hệ SiO₂, Na₂O và CaO.`,

        structure: `Kim loại có các nguyên tử sắp xếp
        trong mạng tinh thể với electron delocalized,
        tạo nên liên kết kim loại.
        Thủy tinh thông dụng có mạng liên kết
        silicon–oxygen vô định hình, không có
        trật tự tinh thể dài hạn như kim loại.`,

        physical: `Kim loại thường dẫn điện,
        dẫn nhiệt tốt, có ánh kim và nhiều loại
        có thể dát mỏng hoặc kéo sợi.
        Thủy tinh thường cứng, giòn, có thể
        trong suốt và dẫn điện kém trong
        điều kiện thông thường.`,

        chemical: `Kim loại có thể bị oxy hóa
        hoặc ăn mòn trong môi trường phù hợp.
        Phản ứng minh họa: Fe → Fe²⁺ + 2e⁻.
        Nhôm có thể tạo lớp oxide bảo vệ:
        4Al + 3O₂ → 2Al₂O₃.
        Thủy tinh có độ bền hóa học tương đối cao,
        nhưng vẫn có thể bị biến đổi bề mặt.`,

        mechanism: `Sắt và thép có thể bị ăn mòn
        điện hóa khi tiếp xúc với nước và oxy,
        hình thành các sản phẩm gỉ.
        Nhôm có thể hình thành màng oxide
        làm chậm ăn mòn.
        Thủy tinh có thể bị nứt, vỡ,
        mài mòn hoặc phong hóa bề mặt,
        không phân hủy sinh học như chất hữu cơ.`,

        time: `Lon nhôm: khoảng 200 năm
        theo bảng minh họa NOAA.
        Thủy tinh có khả năng tồn lưu rất lâu.`,

        timeline: `Bảng minh họa rác biển NOAA
        nêu lon nhôm khoảng 200 năm.
        Tốc độ ăn mòn kim loại phụ thuộc hợp kim,
        lớp bảo vệ, oxy, độ ẩm và độ mặn.
        Không có mốc phân hủy chung cho mọi
        sản phẩm kim loại và thủy tinh.`,

        recovery: `Kim loại có thể được phân loại,
        nấu luyện và tạo sản phẩm mới.
        Thủy tinh bao bì phù hợp có thể được
        nghiền thành mảnh và nấu lại.
        Tái chế giúp giảm nhu cầu khai thác
        nguyên liệu sơ cấp, nhưng vẫn cần
        kiểm soát tạp chất và chất lượng vật liệu.`,

        risk: `Mảnh thủy tinh và mép kim loại sắc
        có thể gây thương tích cho người và động vật.
        Việc thải bỏ làm mất cơ hội thu hồi
        vật liệu và gia tăng nhu cầu khai thác,
        chế biến tài nguyên nguyên sinh.`,

        action: `Thu gom riêng lon và chai lọ
        còn nguyên vẹn, đổ hết cặn thực phẩm.
        Học sinh không trực tiếp xử lý thủy tinh vỡ
        hoặc vật kim loại sắc nhọn.
        Báo người phụ trách để thu gom an toàn.
        Chuyển giao vật liệu đúng điểm tiếp nhận.`,

        check: `Không đánh đồng thủy tinh bao bì
        với gương, gốm sứ hoặc thủy tinh chịu nhiệt.
        Không phải mọi sản phẩm thủy tinh đều
        có thể tái chế chung bằng một quy trình.
        Kết quả AI theo nhóm không xác định
        chính xác hợp kim hoặc thành phần oxide.`,

        stem: `Liên kết kim loại;
        mạng tinh thể và chất rắn vô định hình;
        phản ứng oxy hóa–khử; ăn mòn điện hóa;
        tính dẫn điện, dẫn nhiệt và tái chế vật liệu.`,

        sources: [
            'law',
            'guide',
            'noaa',
            'noaaTable',
            'epaRecycle',
            'who'
        ],

        extraSources: [
            {
                title: 'OpenStax Chemistry – The Solid State of Matter',
                url: 'https://openstax.org/books/chemistry-atoms-first-2e/pages/10-5-the-solid-state-of-matter'
            },
            {
                title: 'OpenStax Chemistry 2e – Corrosion',
                url: 'https://openstax.org/books/chemistry-2e/pages/17-6-corrosion'
            },
            {
                title: 'Mississippi State University – Marine Debris Decomposition Rates',
                url: 'https://cto.extension.msstate.edu/publications/citizens-guide-protecting-the-mississippi-gulf-coast-marine-debris'
            }
        ]

    },


    /* ==========================================
       05. RAC NGUY HAI VA KHO TAI CHE
    ========================================== */

    other: {

        id: 'group_other',
        name: 'Rác thải nguy hại & Rác khó tái chế khác',
        kind: 'mixed',
        material: 'unknown',

        overview: `Đây là nhóm nhận diện phục vụ
        học tập gồm chất thải có thể chứa thành phần
        nguy hại và các loại rác khó thu hồi.
        Hai loại này không có cùng tính chất
        hoặc cùng phương thức xử lý.`,

        materials: `Kim loại, polymer,
        chất điện phân, linh kiện điện tử,
        thủy tinh và vật liệu hỗn hợp.`,

        symbols: `Pb – chì; Hg – thủy ngân;
        Cd – cadimi; Li – lithium;
        Li-ion – pin lithium-ion.
        Các ký hiệu chỉ minh họa những thành phần
        hoặc loại pin có thể gặp.`,

        classification: `Rác sinh hoạt khác được
        phân loại theo quy định và hướng dẫn
        thu gom địa phương.
        Chất thải nguy hại cần được tách riêng
        và chuyển giao theo luồng chuyên biệt.`,

        examples: `Pin cũ, ắc quy, bóng đèn
        huỳnh quang, thiết bị điện tử hỏng,
        bao bì bẩn, khăn giấy đã sử dụng,
        vật liệu nhiều lớp và túi rác hỗn hợp.`,

        composition: `Thành phần thay đổi tùy vật dụng.
        Pin có thể chứa kim loại, hợp chất điện cực
        và chất điện phân.
        Thiết bị điện tử có thể chứa đồng,
        nhôm, polymer và một số chất nguy hại.
        Bao bì nhiều lớp có thể kết hợp
        giấy, nhựa và nhôm.`,

        structure: `Pin thường gồm điện cực âm,
        điện cực dương, chất điện phân,
        màng ngăn và vỏ bảo vệ.
        Thiết bị điện tử có thể gồm bảng mạch,
        linh kiện bán dẫn, dây dẫn và vỏ polymer.
        Bao bì hỗn hợp có cấu trúc nhiều lớp,
        làm cho quá trình thu hồi khó khăn hơn.`,

        physical: `Tính chất rất đa dạng.
        Một số vật dụng có thể cứng, giòn,
        sắc nhọn hoặc dễ hư hỏng.
        Pin và thiết bị có pin có thể biến dạng,
        phồng hoặc rò rỉ khi bị hư hại.
        Rác hỗn hợp có thể ẩm và nhiễm bẩn.`,

        chemical: `Một số chất thải điện tử có thể
        chứa chì, thủy ngân, cadimi hoặc
        các hợp chất có khả năng gây hại.
        Chất điện phân trong một số loại pin
        có thể gây kích ứng hoặc ăn mòn.
        Pin lithium-ion hư hỏng có nguy cơ cháy.
        Mức nguy hại phụ thuộc thành phần
        và tình trạng cụ thể.`,

        mechanism: `Vỏ kim loại có thể bị ăn mòn,
        polymer có thể phong hóa và phân mảnh.
        Khi cấu trúc bảo vệ bị phá hủy,
        một số thành phần bên trong có thể
        phát tán ra môi trường.
        Các nguyên tố kim loại không bị
        loại bỏ chỉ nhờ phân hủy sinh học.`,

        time: `Không có mốc phân hủy chung
        cho pin, rác điện tử và rác hỗn hợp.`,

        timeline: `Từng thành phần có cơ chế và
        thời gian biến đổi khác nhau.
        Nếu không biết cấu tạo của vật dụng
        hoặc thành phần bên trong túi rác,
        không thể đưa ra một thời gian phân hủy
        đáng tin cậy cho toàn bộ chất thải.`,

        recovery: `Một số pin và thiết bị điện tử
        có thể thu hồi kim loại có giá trị
        bằng công nghệ chuyên dụng.
        Rác khó tái chế cần được đánh giá
        theo cấu tạo, mức nhiễm bẩn và
        khả năng tiếp nhận của cơ sở xử lý.`,

        risk: `Xử lý rác điện tử không phù hợp
        có thể làm phát tán chì, thủy ngân,
        cadimi và các chất ô nhiễm khác.
        Trẻ em đặc biệt nhạy cảm với một số
        chất độc ảnh hưởng hệ thần kinh.
        Rác hỗn hợp có thể phát sinh mùi,
        nước rỉ rác và nguy cơ thương tích.
        Pin hư hỏng còn có thể gây cháy.`,

        action: `Không tự ý tháo pin, bóng đèn,
        thiết bị điện tử hoặc mở túi rác lạ.
        Báo giáo viên hay người có trách nhiệm.
        Chất thải nguy hại cần chuyển giao
        đến điểm thu gom chuyên biệt.
        Rác khó tái chế thông thường chuyển
        theo hướng dẫn thu gom của địa phương.
        Không đốt rác ngoài trời.`,

        check: `Không mặc định mọi vật dụng trong
        nhóm đều nguy hại. AI không thể xác định
        độc tính, thành phần hóa học hoặc các
        vật dụng bên trong túi kín chỉ bằng ảnh.
        Khi nghi ngờ chất thải nguy hại,
        ưu tiên an toàn và báo người phụ trách.`,

        stem: `Điện hóa; cấu tạo pin;
        phản ứng oxy hóa–khử; kim loại nặng;
        khoa học vật liệu; ô nhiễm môi trường;
        an toàn và quản lý chất thải.`,

        sources: [
            'law',
            'guide',
            'who',
            'epaRecycle'
        ],

        extraSources: [
            {
                title: 'WHO – Electronic waste and children’s health',
                url: 'https://www.who.int/news-room/questions-and-answers/item/children-and-digital-dumpsites-e-waste-and-health'
            },
            {
                title: 'EPA – Used Household Batteries',
                url: 'https://www.epa.gov/recycle/used-household-batteries'
            },
            {
                title: 'EPA – Used Lithium-Ion Batteries',
                url: 'https://www.epa.gov/recycle/used-lithium-ion-batteries'
            }
        ]

    }

};
    // Chen truoc unknown vi ECO.item() dung phan tu cuoi lam fallback.
    const newItems = Object.entries(groups).map(([group,p]) => ({...p, group}));
    const unknownIndex = D.items.findIndex(x => x.id === 'unknown');
    D.items.splice(unknownIndex, 0, ...newItems.filter(p => !D.items.some(x => x.id === p.id)));
    const aliases = {
        group_food: ['chất thải thực phẩm','rác thực phẩm','rác hữu cơ','thực phẩm','organic','food waste'],
        group_plastic: ['rác nhựa','rác thải nhựa','nhựa','plastic','plastic waste'],
        group_paper: ['giấy và bìa carton','giấy & bìa carton','giấy / carton','giấy','paper','paper waste','paper and cardboard'],
        group_metal: ['kim loại và thủy tinh','kim loại & thủy tinh','kim loại / thủy tinh','metal','metal and glass'],
        group_other: ['rác thải nguy hại & rác khó tái chế khác','rác thải nguy hại và rác khó tái chế khác','rác nguy hại & khó tái chế','rác nguy hại và rác khó tái chế','rác khác','other','hazardous and other waste'],
        unknown: ['không xác định','không phải rác','ngoài tập nhãn','unknown','background']
    };
    const normalize = s => String(s ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/&/g,' va ').replace(/[^a-z0-9]+/g,' ').trim();
    const labels = new Map();
    for (const x of D.items) { labels.set(normalize(x.id),x.id); labels.set(normalize(x.name),x.id); }
    for (const [id,names] of Object.entries(aliases)) for (const name of names) labels.set(normalize(name),id);
    function resolve(label) { return labels.get(normalize(label)); }

/* =============================================
   HIEN THI HO SO KIEN THUC KHOA HOC TU DONG
============================================= */

function render({
    x,
    decision,
    last,
    image,
    polymer,
    confirmed
}) {

    const E = window.ECO;
    const e = E.esc;

    // Lay bo kien thuc theo nhom AI nhan dien

    const group = groups[x.group];

    const unknown =
        x.id === 'unknown' || !group;

    const match =
        last && last.id === x.id && !unknown;


    /* =========================================
       1. DIEM DU DOAN AI
    ========================================= */

    const score = last
        ? E.fmt(last.score * 100, 1) + '%'
        : '—';

    let status;

    if (match) {

        status = 'Điểm dự đoán AI: ' + score;

    } else if (last) {

        status = 'AI dự đoán: '
            + last.label
            + ' (' + score + ')'
            + ' – chưa đủ căn cứ hoặc đang xem nhóm khác.';

    } else {

        status = 'Chưa có kết quả dự đoán AI.';

    }


    /* =========================================
       2. HINH ANH DA TAI LEN
    ========================================= */

    const photo = image

        ? `
            <img
                class="sp-photo"
                src="${e(image.src)}"
                alt="Ảnh chất thải được khảo sát"
            >
        `

        : `
            <div class="sp-photo sp-placeholder">
                ${unknown ? '?' : '♻'}
            </div>
        `;


    /* =========================================
       3. HAM TAO O NOI DUNG
    ========================================= */

    const tile = (title, value) => `

        <div class="sp-tile">

            <span>${e(title)}</span>

            <strong>${e(value)}</strong>

        </div>

    `;


    const section = (title, value) => `

        <div class="sp-detail">

            <h4>${e(title)}</h4>

            <p>${e(value)}</p>

        </div>

    `;


    /* =========================================
       4. TRUONG HOP CHUA NHAN DIEN DUOC
    ========================================= */

    if (unknown) {

        return `

            <div class="sp-card">

                <div class="sp-header">

                    ${photo}

                    <div>

                        <p class="sp-kicker">
                            KẾT QUẢ NHẬN DIỆN
                        </p>

                        <h2>Chưa xác định</h2>

                        <p class="sp-score">
                            ${e(status)}
                        </p>

                    </div>

                </div>

                <div class="sp-decision">

                    <strong>
                        Chưa có đủ dữ liệu nhận diện
                    </strong>

                    <p>
                        Hãy thử tải một ảnh rõ hơn
                        hoặc chụp một vật dụng riêng lẻ.
                        Không tiếp xúc với vật nghi nguy hại.
                    </p>

                </div>

            </div>

        `;

    }


    /* =========================================
       5. TOAN BO NOI DUNG KHOA HOC
    ========================================= */

    const fields = [

        section(
            '01. Khái niệm và tổng quan',
            group.overview
        ),

        section(
            '02. Phân loại tại nguồn',
            group.classification
        ),

        section(
            '03. Các loại chất thải điển hình',
            group.examples
        ),

        section(
            '04. Thành phần vật liệu',
            group.composition
        ),

        section(
            '05. Tính chất vật lý',
            group.physical
        ),

        section(
            '06. Tính chất hóa học',
            group.chemical
        ),

        section(
            '07. Cấu tạo và cấu trúc hóa học',
            group.structure
        ),

        section(
            '08. Cơ chế phân hủy và biến đổi',
            group.mechanism
        ),

        section(
            '09. Thời gian và phạm vi tham khảo',
            group.timeline
        ),

        section(
            '10. Khả năng thu hồi và tái chế',
            group.recovery
        ),

        section(
            '11. Tác động môi trường và sức khỏe',
            group.risk
        ),

        section(
            '12. Phương pháp xử lý phù hợp',
            group.action
        ),

        section(
            '13. Lưu ý khoa học',
            group.check
        ),

        section(
            '14. Kiến thức STEM liên quan',
            group.stem
        )

    ].join('');


    /* =========================================
       6. NGUON TAI LIEU
    ========================================= */

    const sourceIds = [

        ...new Set([
            'law',
            'guide',
            ...(group.sources || [])
        ])

    ];


    const extraLinks = (group.extraSources || [])

        .map(source => `

            <p>

                <a
                    class="source-link"
                    href="${e(source.url)}"
                    target="_blank"
                    rel="noopener noreferrer"
                >

                    ${e(source.title)} ↗

                </a>

            </p>

        `)

        .join('');


    /* =========================================
       7. GIAO DIEN HO SO KHOA HOC
    ========================================= */

    return `

        <div class="sp-card">

            <div class="sp-header">

                ${photo}

                <div>

                    <p class="sp-kicker">
                        HỒ SƠ NHẬN DIỆN KHOA HỌC
                    </p>

                    <h2>
                        ${e(group.name)}
                    </h2>

                    <p class="sp-score">
                        ${e(status)}
                    </p>

                    <p>
                        Kiến thức khoa học được
                        truy xuất theo nhóm chất thải.
                    </p>

                </div>

            </div>


            <div class="sp-grid">

                ${tile(
                    'Nhóm chất thải',
                    group.name
                )}

                ${tile(
                    'Các vật liệu phổ biến',
                    group.materials
                )}

                ${tile(
                    'Ký hiệu và công thức thường gặp',
                    group.symbols
                )}

                ${tile(
                    'Thời gian tồn lưu tham khảo',
                    group.time
                )}

            </div>


            <h3 class="science-section-heading">
                Khám phá kiến thức khoa học
            </h3>


            <div class="sp-details">

                ${fields}

            </div>


            <div class="sp-sources">

                <h4>
                    15. Nguồn tài liệu kiểm chứng
                </h4>

                ${E.sources(sourceIds)}

                <h4>
                    Tài liệu khoa học bổ sung
                </h4>

                ${extraLinks}

            </div>


            <p class="hint">

                Hồ sơ trình bày kiến thức chung
                của nhóm vật liệu được nhận diện,
                không phải kết quả đo thành phần
                hóa học của vật dụng.

                Điểm dự đoán AI không đồng nghĩa
                với độ chính xác kiểm thử của mô hình.

            </p>

        </div>

    `;

}
    window.ECO_SCAN_PROFILES = {resolve,render};
})();
