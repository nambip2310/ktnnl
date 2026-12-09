// ============================================================================
// KIẾN THỨC 7 CHƯƠNG - MÔN KINH TẾ NGUỒN NHÂN LỰC (NEU)
// Phiên bản v2.0 - Chuẩn hóa toàn bộ công thức toán học (offline HTML/CSS)
// ============================================================================
const KNOWLEDGE = [
  {
    "chapter": 1,
    "title": "Tổng quan môn học Kinh tế nguồn nhân lực",
    "overview": "Trình bày các khái niệm nền tảng của môn học: sức lao động, lao động, nhân lực, nguồn nhân lực, vốn nhân lực cùng đối tượng và nội dung nghiên cứu của Kinh tế nguồn nhân lực.",
    "sections": [
      {
        "id": "1.1",
        "title": "Sức lao động",
        "points": [
          "Sức lao động là toàn bộ năng lực thể chất (thể lực), tinh thần (trí lực) và phẩm chất đạo đức, thái độ (tâm lực) tồn tại trong cơ thể một con người sống và được người đó vận dụng vào quá trình sản xuất ra giá trị sử dụng.",
          "Thể lực phản ánh qua chiều cao, cân nặng, tình trạng sức khỏe, sức bền.",
          "Trí lực phản ánh qua trình độ học vấn, trình độ chuyên môn kỹ thuật, năng lực tư duy, sáng tạo.",
          "Tâm lực phản ánh qua tính kỷ luật, tinh thần trách nhiệm, đạo đức nghề nghiệp, thái độ làm việc, khả năng làm việc nhóm.",
          "Người mất khả năng lao động là những người bị suy giảm nghiêm trọng thể lực hoặc trí lực không thể làm việc (bệnh tâm thần, thương bệnh binh nặng, nhiễm chất độc màu da cam không thể lao động). Người thất nghiệp vẫn có khả năng lao động nên không thuộc nhóm này."
        ]
      },
      {
        "id": "1.2",
        "title": "Lao động và phân biệt Sức lao động với Lao động",
        "points": [
          "Lao động là hoạt động có mục đích, có ý thức, hợp pháp và có ích cho xã hội của con người nhằm tạo ra các sản phẩm vật chất hoặc dịch vụ đáp ứng nhu cầu đời sống.",
          "Các hoạt động vi phạm pháp luật hoặc gây hại cho xã hội (ví dụ: chặt phá rừng phòng hộ để bán) không được coi là lao động.",
          "Sự khác nhau cơ bản: Sức lao động nói đến khả năng lao động tiềm năng của con người; còn Lao động nói đến quá trình tiêu dùng sức lao động — tức là hoạt động thực tế của con người."
        ]
      },
      {
        "id": "1.3",
        "title": "Nhân lực và Nguồn nhân lực",
        "points": [
          "Nhân lực là sức lực của mỗi con người tham gia vào quá trình lao động.",
          "Nguồn nhân lực là tổng thể số lượng và chất lượng con người với tổng hòa các tiêu chí về trí lực, thể lực và những phẩm chất đạo đức – tinh thần tạo nên năng lực mà bản thân con người và xã hội đã, đang và sẽ huy động vào quá trình lao động sáng tạo vì sự phát triển và tiến bộ xã hội."
        ]
      },
      {
        "id": "1.4",
        "title": "Vốn nhân lực",
        "points": [
          "Ở góc độ cá nhân: Vốn nhân lực là tập hợp kiến thức, khả năng, kỹ năng và kinh nghiệm mà con người tích lũy được thông qua quá trình đầu tư (giáo dục, đào tạo, chăm sóc sức khỏe, tích lũy kinh nghiệm làm việc).",
          "Ở góc độ xã hội: Vốn nhân lực gồm số lượng (tiềm năng lao động xã hội) và chất lượng (tính năng động xã hội của nguồn nhân lực).",
          "Vốn nhân lực không phải khả năng bẩm sinh có sẵn từ khi sinh ra mà phải đầu tư để hình thành và phát triển."
        ]
      },
      {
        "id": "1.5",
        "title": "Đối tượng và nội dung của Kinh tế nguồn nhân lực",
        "points": [
          "Nghiên cứu quá trình hình thành, phân bổ, đào tạo, phát triển và sử dụng có hiệu quả nguồn nhân lực trong nền kinh tế thị trường.",
          "Gắn kết giữa các vấn đề vĩ mô (dân số, thị trường lao động, năng suất xã hội, an sinh xã hội) và vi mô (tuyển dụng, đào tạo công nhân kỹ thuật, tiền lương tại doanh nghiệp)."
        ]
      }
    ],
    "definitions": [
      {
        "term": "Sức lao động",
        "desc": "Toàn bộ năng lực thể lực, trí lực, tâm lực tồn tại trong con người sống, thể hiện khả năng lao động."
      },
      {
        "term": "Lao động",
        "desc": "Hoạt động thực tế có mục đích, có ý thức, hợp pháp và có ích của con người (quá trình tiêu dùng sức lao động)."
      },
      {
        "term": "Vốn nhân lực",
        "desc": "Tập hợp kiến thức, khả năng, kỹ năng mà con người tích lũy được qua đầu tư chăm sóc sức khỏe, giáo dục, đào tạo và làm việc."
      }
    ],
    "formulas": [],
    "models": [
      {
        "name": "Cấu trúc 3 mặt của Sức lao động",
        "desc": "Thể lực (sức khỏe, chiều cao, cân nặng) + Trí lực (trình độ chuyên môn, học vấn) + Tâm lực (kỷ luật, trách nhiệm, làm việc nhóm)."
      }
    ],
    "examples": [
      "Lắp ráp thiết bị điện tử, dạy học, trồng rau nuôi gia súc phục vụ gia đình là lao động; chặt phá rừng phòng hộ để bán không phải lao động.",
      "Người thất nghiệp có đầy đủ khả năng lao động nên không thuộc nhóm người mất khả năng lao động."
    ],
    "examTips": [
      "Phân biệt cực kỹ 3 nhóm tiêu chí: Thể lực (chiều cao, cân nặng, sức khỏe) – Trí lực (trình độ chuyên môn) – Tâm lực (kỷ luật, trách nhiệm, làm việc nhóm).",
      "Nhớ câu hỏi kinh điển: Sự khác nhau cơ bản giữa sức lao động (khả năng) và lao động (hoạt động).",
      "Vốn nhân lực KHÔNG phải khả năng vốn có từ khi sinh ra mà phải qua đầu tư."
    ],
    "verifyNotes": []
  },
  {
    "chapter": 2,
    "title": "Dân số, Nguồn nhân lực và Phân bổ nguồn nhân lực",
    "overview": "Hệ thống hóa mối quan hệ giữa dân số và nguồn nhân lực, cách phân loại nguồn lao động và lực lượng lao động, các chỉ tiêu dân số vàng/HDI, và quy luật phân bổ, chuyển dịch cơ cấu nguồn nhân lực.",
    "sections": [
      {
        "id": "2.1",
        "title": "Quy mô, cơ cấu, chất lượng nguồn nhân lực và mối quan hệ với dân số",
        "points": [
          "Nguồn nhân lực thúc đẩy tăng trưởng tốt nhất khi có số lượng đủ, chất lượng cao và cơ cấu hợp lý.",
          "Quy mô nguồn nhân lực phản ánh qua quy mô dân số, độ tuổi lao động quy định và tỷ lệ tham gia lực lượng lao động (thu nhập bình quân đầu người phản ánh chất lượng sống, không phản ánh quy mô).",
          "Cơ cấu nguồn nhân lực phản ánh theo tuổi, giới tính, vùng lãnh thổ, ngành nghề (tỷ lệ tham gia LLLĐ không phải tiêu chí cơ cấu).",
          "Chất lượng nguồn nhân lực phản ánh qua thể lực (chiều cao, cân nặng), trí lực (số năm đi học, trình độ chuyên môn) và tâm lực (tính kỷ luật). Chỉ số HDI gồm 3 tiêu chí: tuổi thọ trung bình từ lúc sinh, số năm đi học bình quân/kỳ vọng, thu nhập quốc gia bình quân đầu người (không gồm phẩm chất cá nhân).",
          "Cơ cấu dân số ổn định có tỷ lệ người trong độ tuổi lao động khoảng 50%. Cơ cấu dân số vàng khi tỷ số phụ thuộc chung dưới 50% (cứ 1 người phụ thuộc có từ 2 người trở lên trong độ tuổi lao động).",
          "Bộ luật Lao động số 45/2019/QH14 quy định độ tuổi lao động tối thiểu là đủ 15 tuổi và lộ trình tăng tuổi nghỉ hưu (tác động trực tiếp đến thị trường lao động).",
          "Phân loại: Nguồn lao động = người trong độ tuổi lao động có khả năng lao động (gồm Lực lượng lao động trong độ tuổi + Nguồn lao động dự trữ như học sinh THPT, sinh viên, người làm nội trợ, bộ đội xuất ngũ không có nhu cầu tìm việc). Nguồn lao động bổ sung = người ngoài độ tuổi lao động nhưng thực tế vẫn đang làm việc (như người đã về hưu vẫn làm việc).",
          "Lực lượng lao động (Dân số hoạt động kinh tế) = Người có việc làm (kể cả người làm nghề giúp việc hưởng lương) + Người thất nghiệp (chưa có việc nhưng đang tích cực tìm việc). Người nản chí thôi tìm việc, người làm nội trợ, sinh viên đi học, người thừa kế không tìm việc thuộc Dân số không hoạt động kinh tế."
        ]
      },
      {
        "id": "2.2",
        "title": "Phân bổ nguồn nhân lực và chuyển dịch cơ cấu lao động",
        "points": [
          "Phân bổ nguồn nhân lực là sự hình thành và phân phối các nguồn nhân lực vào các ngành, thành phần và vùng kinh tế theo quan hệ tỷ lệ nhất định nhằm sử dụng đầy đủ và có hiệu quả cao. Quá trình này vừa mang tính khách quan vừa mang tính chủ quan.",
          "Phân bố dân số và phân bổ nguồn nhân lực có mối quan hệ tác động qua lại chặt chẽ (phân bố dân số kéo theo phân bổ nguồn nhân lực và ngược lại).",
          "Chuyển dịch cơ cấu lao động là quá trình thay đổi cả tỷ trọng và chất lượng lao động vào các ngành và các vùng khác nhau. Chuyển dịch cơ cấu kinh tế và chuyển dịch cơ cấu lao động gắn bó chặt chẽ, tác động qua lại lẫn nhau (chuyển dịch cơ cấu kinh tế tiến hành trước, quyết định chuyển dịch cơ cấu lao động).",
          "Thực trạng Việt Nam: Nguồn nhân lực dồi dào nhưng chất lượng hạn chế, cơ cấu chưa hợp lý (thiếu công nhân kỹ thuật lành nghề, thiếu tác phong công nghiệp, NSLĐ thấp); phân bố không đều (tập trung đông ở đồng bằng sông Hồng, đô thị lớn; thưa thớt ở miền núi, Tây Nguyên, hải đảo; tập trung nhân lực trình độ cao ở thành phố lớn gây thiếu hụt ở miền núi, trung du).",
          "Xu hướng chuyển dịch: Từ nông nghiệp sang công nghiệp và dịch vụ; tỷ trọng lao động thành thị tăng (do đô thị hóa, sức hút thành thị, hình thành KCN/KCX) nhưng tỷ trọng lao động nông thôn hiện vẫn cao hơn thành thị; khu vực có vốn đầu tư nước ngoài (FDI) chiếm tỷ trọng rất nhỏ nhưng tăng rất nhanh; quỹ thời gian lao động chưa tận dụng triệt để phổ biến ở doanh nghiệp quốc doanh.",
          "Để tăng tỷ lệ sử dụng thời gian lao động nông thôn: đa dạng hóa cơ cấu kinh tế nông thôn, khôi phục và phát triển các ngành nghề thủ công."
        ]
      }
    ],
    "definitions": [
      {
        "term": "Nguồn lao động",
        "desc": "Toàn bộ những người trong độ tuổi lao động và có khả năng lao động."
      },
      {
        "term": "Nguồn lao động dự trữ",
        "desc": "Người trong độ tuổi lao động, có khả năng lao động nhưng chưa tham gia lao động (học sinh, sinh viên, nội trợ, không có nhu cầu tìm việc)."
      },
      {
        "term": "Nguồn lao động bổ sung",
        "desc": "Người ngoài độ tuổi lao động nhưng có khả năng và thực tế đang tham gia lao động."
      },
      {
        "term": "Lực lượng lao động (Dân số HĐKT)",
        "desc": "Tổng số người từ đủ 15 tuổi trở lên đang có việc làm và người thất nghiệp (đang tích cực tìm việc)."
      },
      {
        "term": "Cơ cấu dân số vàng",
        "desc": "Tỷ số phụ thuộc chung dưới 50% (cứ 1 người phụ thuộc có từ 2 người trở lên trong độ tuổi lao động)."
      }
    ],
    "formulas": [
      {
        "name": "Nguồn lao động",
        "exprHtml": "<span>NLĐ = Dân số trong độ tuổi lao động &minus; Người mất khả năng lao động</span>",
        "noteHtml": "Bao gồm cả những người không có nhu cầu tìm kiếm việc làm (nguồn lao động dự trữ)."
      },
      {
        "name": "Lực lượng lao động (Dân số hoạt động kinh tế trong độ tuổi)",
        "exprHtml": "<span>LLLĐ = Nguồn lao động &minus; Người không có nhu cầu tìm kiếm việc làm</span>",
        "noteHtml": "Cũng được tính bằng: <strong>Người có việc làm + Người thất nghiệp</strong>."
      },
      {
        "name": "Dân số không hoạt động kinh tế",
        "exprHtml": "<span>DS<sub>KHĐKT</sub> = Tổng dân số &minus; Tổng LLLĐ</span>",
        "noteHtml": "Hoặc: Dân số dưới tuổi lao động + Dân số trên tuổi lao động &minus; Người ngoài độ tuổi vẫn làm việc + Người mất khả năng lao động + Nguồn lao động dự trữ."
      },
      {
        "name": "Tỷ lệ tham gia lực lượng lao động",
        "exprHtml": "<span class=\"math-group\"><span>TLTG =</span> <span class=\"frac\"><span class=\"num\">Lực lượng lao động</span><span class=\"den\">Dân số trưởng thành</span></span> <span>&times; 100%</span></span>",
        "noteHtml": "Dân số trưởng thành thường được tính là dân số từ đủ 15 tuổi trở lên."
      }
    ],
    "models": [
      {
        "name": "Mối quan hệ Dân số – Nguồn nhân lực",
        "desc": "Quy mô dân số quyết định quy mô NNL; cơ cấu dân số (tuổi, giới tính) quyết định cơ cấu NNL; phân bố dân số kéo theo phân bổ NNL và tác động hai chiều."
      }
    ],
    "examples": [
      "Người giúp việc hưởng lương → thuộc nhóm Có việc làm (nằm trong LLLĐ); Người làm nội trợ gia đình → thuộc Dân số không hoạt động kinh tế / Nguồn lao động dự trữ.",
      "Nước có 84 triệu người trong độ tuổi LĐ, 4 triệu mất sức, 23 triệu không có nhu cầu tìm việc → Nguồn lao động = 80 triệu; Dân số HĐKT trong độ tuổi = 57 triệu."
    ],
    "examTips": [
      "Phân biệt cực kỹ câu hỏi hỏi 'Nguồn lao động' (chỉ trừ người mất sức) với 'Lực lượng lao động / Dân số HĐKT trong độ tuổi' (trừ cả người mất sức lẫn người không có nhu cầu tìm việc).",
      "Phân biệt người giúp việc (có việc làm, trong LLLĐ) với người làm nội trợ (không thuộc LLLĐ / nguồn LĐ dự trữ).",
      "Nắm chắc các mốc: cơ cấu dân số vàng (< 50%), cơ cấu dân số ổn định (~50%), tuổi lao động tối thiểu BLLĐ 2019 (đủ 15 tuổi)."
    ],
    "verifyNotes": [
      "Một số câu hỏi phân loại đối tượng như học sinh THPT, sinh viên chưa tìm việc, người nội trợ có thể xuất hiện cả 2 phương án 'Nguồn lao động dự trữ' và 'Không nằm trong lực lượng lao động': theo đáp án đã thống nhất, nhóm học sinh/sinh viên/nội trợ ưu tiên 'Nguồn lao động dự trữ', còn người thừa kế tài sản không tìm việc chọn 'Không nằm trong lực lượng lao động'."
    ]
  },
  {
    "chapter": 3,
    "title": "Đào tạo và phát triển nguồn nhân lực",
    "overview": "Khái niệm giáo dục, đào tạo và phát triển NNL; cơ cấu hệ thống giáo dục quốc dân Việt Nam; các phương pháp tính nhu cầu công nhân kỹ thuật và 3 hình thức đào tạo công nhân kỹ thuật.",
    "sections": [
      {
        "id": "3.1",
        "title": "Giáo dục, đào tạo, phát triển NNL và hệ thống giáo dục quốc dân",
        "points": [
          "Đào tạo nguồn nhân lực là quá trình trang bị kiến thức, kỹ năng, khả năng thuộc một nghề, một chuyên môn nhất định để người lao động thực hiện có hiệu quả chức năng và nhiệm vụ của mình.",
          "Giáo dục mầm non nuôi dưỡng, chăm sóc, giáo dục trẻ em từ 03 tháng tuổi đến 06 tuổi (Luật Giáo dục 2019).",
          "Tuổi học sinh vào học lớp một ở Việt Nam là 6 tuổi và được tính theo năm.",
          "Giáo dục nghề nghiệp đào tạo các trình độ: sơ cấp, trung cấp, cao đẳng và các chương trình đào tạo nghề nghiệp khác.",
          "Thời gian đào tạo theo niên chế (Thông tư 04/2022/TT-BLĐTBXH): trình độ trung cấp đối với người tốt nghiệp THCS trở lên là từ 01 đến 02 năm học; trình độ cao đẳng đối với người tốt nghiệp THPT là từ 02 đến 03 năm học.",
          "Giáo dục đại học Việt Nam đào tạo 3 trình độ: đại học, thạc sĩ và tiến sĩ (PGS, GS là chức danh khoa học, không phải trình độ đào tạo).",
          "Chuẩn trình độ nhà giáo: giảng dạy đại học tối thiểu phải có bằng thạc sĩ; giảng dạy, hướng dẫn luận văn thạc sĩ và luận án tiến sĩ phải có bằng tiến sĩ."
        ]
      },
      {
        "id": "3.2",
        "title": "Đào tạo công nhân kỹ thuật (CNKT) và tính nhu cầu CNKT",
        "points": [
          "Trong những năm tới cần ưu tiên đào tạo lao động trình độ công nhân kỹ thuật để khắc phục tình trạng 'thừa thầy, thiếu thợ'.",
          "Nhu cầu bổ sung CNKT gồm 2 bộ phận: (1) Nhu cầu bổ sung để hoàn thành nhiệm vụ sản xuất và (2) Nhu cầu bổ sung để thay thế (bù đắp người nghỉ hưu, nghỉ việc, thuyên chuyển).",
          "Phương pháp tính nhu cầu CNKT chính xác nhất là Phương pháp tính theo lượng lao động hao phí.",
          "Phương pháp chỉ số xác định nhu cầu CNKT căn cứ vào: số CNKT hiện có, chỉ số thiết bị, chỉ số ca làm việc và chỉ số năng suất lao động kỳ kế hoạch.",
          "Hình thức 1 – Kèm cặp trong sản xuất: tổ chức ngay tại nơi làm việc (người học nghe, nhìn người dạy làm việc → làm thử → giao việc hoàn toàn). Ưu điểm: thời gian ngắn, chi phí thấp, không cần xưởng trường/lớp học, đào tạo được nhiều người trong thời gian ngắn. Nhược điểm: học lý thuyết không có hệ thống; người dạy không chuyên có thể truyền cả thao tác không tiên tiến.",
          "Hình thức 2 – Tham gia các lớp cạnh doanh nghiệp: doanh nghiệp quy mô lớn (hoặc liên kết) tự tổ chức lớp học và trang thiết bị dành riêng cho học tập để sử dụng học viên sau đào tạo. Ưu điểm: học lý thuyết tương đối có hệ thống và gắn thực hành xưởng. Nhược điểm: thời gian đào tạo dài, đòi hỏi cơ sở vật chất riêng nên chỉ DN lớn mới làm được.",
          "Hình thức 3 – Cử đi học tại các trường dạy nghề: Ưu điểm là học viên học lý thuyết có hệ thống, bài bản. Nhược điểm là chi phí đào tạo lớn và thời gian đào tạo dài."
        ]
      }
    ],
    "definitions": [
      {
        "term": "Đào tạo nguồn nhân lực",
        "desc": "Quá trình trang bị kiến thức, kỹ năng, khả năng thuộc một nghề, một chuyên môn nhất định để người lao động thực hiện có hiệu quả chức năng và nhiệm vụ của mình."
      },
      {
        "term": "Nhu cầu bổ sung CNKT",
        "desc": "Gồm nhu cầu bổ sung để hoàn thành nhiệm vụ sản xuất và nhu cầu bổ sung để thay thế."
      }
    ],
    "formulas": [
      {
        "name": "Chỉ số ca làm việc bình quân của thiết bị",
        "exprHtml": "<span class=\"math-group\"><i class=\"math-var\">c</i> <span>=</span> <span class=\"frac\"><span class=\"num\">Tổng số ca làm việc thực tế của các máy</span><span class=\"den\">Tổng số máy</span></span></span>",
        "noteHtml": "Trong đó: Tổng số ca làm việc = &Sigma;(Số máy làm <i class=\"math-var\">k</i> ca &times; <i class=\"math-var\">k</i>)."
      },
      {
        "name": "Phương pháp chỉ số (số công nhân cần thiết)",
        "exprHtml": "<span class=\"math-group\"><i class=\"math-var\">N</i><sub>sx</sub> <span>=</span> <span class=\"frac\"><span class=\"num\"><i class=\"math-var\">N</i><sub>0</sub> &times; <i class=\"math-var\">I</i><sub>m</sub> &times; <i class=\"math-var\">I</i><sub>c</sub></span><span class=\"den\"><i class=\"math-var\">I</i><sub>w</sub></span></span></span>",
        "noteHtml": "Trong đó: <i class=\"math-var\">I</i><sub>m</sub> = <span class=\"frac frac-sm\"><span class=\"num\"><i class=\"math-var\">M</i><sub>1</sub></span><span class=\"den\"><i class=\"math-var\">M</i><sub>0</sub></span></span> (chỉ số thiết bị); <i class=\"math-var\">I</i><sub>c</sub> = <span class=\"frac frac-sm\"><span class=\"num\"><i class=\"math-var\">c</i><sub>1</sub></span><span class=\"den\"><i class=\"math-var\">c</i><sub>0</sub></span></span> (chỉ số ca làm việc, chú ý <i class=\"math-var\">I</i><sub>m</sub> &times; <i class=\"math-var\">I</i><sub>c</sub> = <span class=\"frac frac-sm\"><span class=\"num\">Tổng số ca kỳ kế hoạch</span><span class=\"den\">Tổng số ca kỳ báo cáo</span></span>); <i class=\"math-var\">I</i><sub>w</sub> = 1 + % tăng năng suất lao động."
      },
      {
        "name": "Phương pháp lượng lao động hao phí",
        "exprHtml": "<span class=\"math-group\"><i class=\"math-var\">N</i><sub>sx</sub> <span>=</span> <span class=\"frac\"><span class=\"num\"><i class=\"math-var\">Q</i><sub>1</sub> &times; <i class=\"math-var\">t</i><sub>1</sub></span><span class=\"den\"><i class=\"math-var\">T</i><sub>qđ</sub> &times; <i class=\"math-var\">K</i><sub>ht</sub></span></span></span>",
        "noteHtml": "Với <i class=\"math-var\">Q</i><sub>1</sub> = <i class=\"math-var\">Q</i><sub>0</sub> &times; (1 + % tăng sản lượng); <i class=\"math-var\">t</i><sub>1</sub> = <i class=\"math-var\">t</i><sub>0</sub> &times; (1 &minus; % giảm hao phí); <i class=\"math-var\">T</i><sub>qđ</sub> = Số ngày quy định &times; Số giờ/ngày; <i class=\"math-var\">K</i><sub>ht</sub> = Khả năng hoàn thành mức. Kết quả số công nhân luôn làm tròn lên số nguyên."
      },
      {
        "name": "Tổng nhu cầu đào tạo công nhân kỹ thuật",
        "exprHtml": "<span class=\"math-group\"><span>NC<sub>đt</sub> = (<i class=\"math-var\">N</i><sub>sx</sub> &minus; <i class=\"math-var\">N</i><sub>0</sub>) + <i class=\"math-var\">N</i><sub>thay thế</sub></span></span>",
        "noteHtml": "Trong đó: (<i class=\"math-var\">N</i><sub>sx</sub> &minus; <i class=\"math-var\">N</i><sub>0</sub>) là nhu cầu bổ sung để hoàn thành nhiệm vụ sản xuất; <i class=\"math-var\">N</i><sub>thay thế</sub> là số công nhân về hưu, nghỉ việc, thuyên chuyển."
      }
    ],
    "models": [
      {
        "name": "So sánh 3 hình thức đào tạo CNKT",
        "desc": "Kèm cặp trong SX (nhanh, rẻ, không cần xưởng, lý thuyết không hệ thống) → Lớp cạnh DN (DN lớn, lý thuyết tương đối hệ thống, thời gian dài) → Trường dạy nghề (lý thuyết có hệ thống nhất, chi phí lớn, thời gian dài)."
      }
    ],
    "examples": [
      {
        "html": "600 máy làm 3 ca, 250 máy làm 2 ca, 150 máy làm 1 ca (tổng 1.000 máy) &rarr; <i class=\"math-var\">c</i> = <span class=\"frac frac-sm\"><span class=\"num\">1.800 + 500 + 150</span><span class=\"den\">1.000</span></span> = <strong>2,45</strong>."
      },
      {
        "html": "80.000 SP tăng 40% (112.000 SP), định mức 3h/SP giảm 10% (2,7h/SP), 274 ngày &times; 8h = 2.192h, hoàn thành mức 110% &rarr; <i class=\"math-var\">N</i><sub>sx</sub> = <span class=\"frac frac-sm\"><span class=\"num\">302.400</span><span class=\"den\">2.192 &times; 1,1</span></span> = 125,41 &rarr; <strong>126 công nhân</strong>."
      }
    ],
    "examTips": [
      "Mẹo tính nhanh Phương pháp chỉ số: tích chỉ số thiết bị và chỉ số ca làm việc rút gọn chính bằng (Tổng số ca năm kế hoạch) / (Tổng số ca năm báo cáo).",
      "Đọc kỹ đề hỏi 'Số công nhân cần thiết hoàn thành nhiệm vụ sản xuất' hay 'Nhu cầu đào tạo' (cần trừ số hiện có và cộng thêm số người về hưu, nghỉ việc).",
      "Nhớ chính xác 3 cụm từ về lý thuyết: Kèm cặp = không có hệ thống; Lớp cạnh DN = tương đối có hệ thống; Trường dạy nghề = có hệ thống."
    ],
    "verifyNotes": []
  },
  {
    "chapter": 4,
    "title": "Thị trường lao động",
    "overview": "Khái niệm, chủ thể, hàng hóa sức lao động và phân đoạn thị trường lao động; mô hình cung lao động tân cổ điển; lý thuyết cầu lao động ngắn hạn/dài hạn; cân bằng thị trường lao động và thực trạng thị trường lao động Việt Nam.",
    "sections": [
      {
        "id": "4.1",
        "title": "Khái niệm, chủ thể, hàng hóa sức lao động và phân đoạn thị trường",
        "points": [
          "Hai chủ thể trực tiếp mua bán trên thị trường lao động là Người lao động và Người sử dụng lao động.",
          "Hàng hóa đem trao đổi là Hàng hóa sức lao động, có đặc điểm riêng biệt: người sử dụng lao động chỉ có quyền sử dụng trong phạm vi thỏa thuận chứ không có quyền sở hữu; giá trị sử dụng thay đổi theo thời gian; mang tính không đồng nhất (khác biệt giữa từng người dù cùng bằng cấp).",
          "Phân đoạn thị trường lao động theo tiêu thức luật pháp gồm: Thị trường lao động hợp pháp và Thị trường lao động bất hợp pháp."
        ]
      },
      {
        "id": "4.2",
        "title": "Cung lao động và mô hình lựa chọn làm việc – nghỉ ngơi",
        "points": [
          "Cung lao động của xã hội là khả năng cung cấp sức lao động của nguồn nhân lực xã hội.",
          "Trong mô hình Tân cổ điển: Các điểm trên cùng một đường bàng quan mang lại cùng một mức độ lợi ích nhất định. Đường bàng quan có độ dốc lớn phản ánh người lao động thích nghỉ ngơi.",
          "Người lao động quyết định số giờ làm việc tối ưu tại điểm tiếp xúc giữa đường ngân sách với đường bàng quan. Mức lương giới hạn là mức lương người lao động muốn có để chấp nhận làm việc.",
          "Khi tiền lương tăng: Nếu ảnh hưởng thay thế trội hơn ảnh hưởng thu nhập → giảm nghỉ ngơi, tăng giờ làm, tăng tiêu dùng hàng hóa (tiền lương và giờ làm quan hệ thuận chiều). Nếu ảnh hưởng thu nhập trội hơn ảnh hưởng thay thế → giảm giờ làm (quan hệ ngược chiều).",
          "Đường cung lao động cá nhân là đường cong dốc lên và cong về phía sau; đường cung lao động thị trường là đường thẳng dốc lên.",
          "Cung lao động ít co giãn: tiền lương thay đổi chỉ làm thay đổi rất nhỏ về số giờ làm việc. Tốc độ tăng dân số giảm ảnh hưởng đến cung về lượng lao động trong tương lai. Khủng hoảng kinh tế vừa làm tăng cung (hiệu ứng người lao động tăng thêm) vừa làm giảm cung (hiệu ứng người lao động nản chí)."
        ]
      },
      {
        "id": "4.3",
        "title": "Cầu lao động",
        "points": [
          "Cầu lao động là cầu thứ phát (cầu phái sinh) của cầu sản phẩm. Tiền lương tăng làm giảm cầu lao động (quan hệ nghịch chiều); khi lương giảm, cả ảnh hưởng thay thế và ảnh hưởng quy mô đều làm tăng cầu lao động.",
          "Ngắn hạn là khoảng thời gian doanh nghiệp chỉ có thể thay đổi số lượng lao động cần thuê (vốn, nhà xưởng, máy móc cố định).",
          "Sản phẩm biên (MPE) là phần sản lượng thay đổi khi thuê thêm 1 lao động (các yếu tố khác không đổi). Giá trị sản phẩm biên (VMPE = P × MPE) là phần giá trị thay đổi khi thuê thêm 1 lao động.",
          "Điều kiện tối đa hóa lợi nhuận ngắn hạn: W = VMPE. Trong dài hạn: thuê đúng và đủ số lượng vốn và lao động tại mức sản lượng tối ưu.",
          "Đường cầu lao động ngắn hạn của ngành dốc hơn đường cầu lao động ngắn hạn của một doanh nghiệp riêng lẻ.",
          "Đường cầu lao động co giãn khi |Ed| > 1. Cầu lao động không bị ảnh hưởng trực tiếp bởi sở thích, nghề nghiệp của người lao động (đó là nhân tố cung).",
          "Chi phí điều chỉnh lực lượng lao động tăng mạnh hoặc Nhà nước tăng mức phí BHXH làm giảm cầu lao động; tăng hỗ trợ tín dụng giúp doanh nghiệp tăng cầu lao động."
        ]
      },
      {
        "id": "4.4",
        "title": "Cân bằng thị trường lao động và Thị trường lao động Việt Nam",
        "points": [
          "Lương cân bằng miền Nam cao hơn miền Bắc → lao động di chuyển vào Nam → cung lao động giảm ở miền Bắc và tăng ở miền Nam.",
          "Chính sách di dân quy mô lớn làm thay đổi cân bằng thị trường lao động. Đại dịch kéo dài (SARS, COVID-19) làm giảm cả cung và cầu lao động.",
          "Khi cung và cầu lao động ít co giãn, tăng lương tối thiểu làm tỷ lệ thất nghiệp tăng ít.",
          "Thị trường lao động Việt Nam: ra đời muộn so với các nước và các thị trường khác trong nước; dư cung tập trung nhiều ở lao động phổ thông.",
          "Hội nhập: tự do di chuyển lao động có kỹ năng được áp dụng khi Việt Nam gia nhập Hiệp định di chuyển thể nhân AEC trong ASEAN."
        ]
      }
    ],
    "definitions": [
      {
        "term": "Mức lương giới hạn",
        "desc": "Mức lương tối thiểu mà người lao động muốn có để chấp nhận tham gia làm việc."
      },
      {
        "term": "Sản phẩm biên của lao động (MPE)",
        "desc": "Phần sản lượng thay đổi do thuê thêm 1 người lao động khi các yếu tố đầu vào khác không đổi."
      },
      {
        "term": "Giá trị sản phẩm biên (VMPE)",
        "desc": "Phần giá trị thay đổi do thuê thêm 1 người lao động khi các yếu tố đầu vào khác không đổi (VMPE = P × MPE)."
      }
    ],
    "formulas": [
      {
        "name": "Điều kiện tối đa hóa lợi nhuận ngắn hạn",
        "exprHtml": "<span class=\"math-group\"><i class=\"math-var\">W</i> <span>= VMPE =</span> <i class=\"math-var\">P</i> <span>&times; MPE</span></span>",
        "noteHtml": "Doanh nghiệp thuê thêm lao động cho đến khi mức tiền lương (<i class=\"math-var\">W</i>) bằng giá trị sản phẩm biên của lao động (VMPE)."
      },
      {
        "name": "Độ co giãn của cầu lao động theo tiền lương",
        "exprHtml": "<span class=\"math-group\"><i class=\"math-var\">E</i><sub>d</sub> <span>=</span> <span class=\"frac\"><span class=\"num\">% &Delta;<i class=\"math-var\">L</i></span><span class=\"den\">% &Delta;<i class=\"math-var\">W</i></span></span></span> <span class=\"math-group\"><span>&rArr; % &Delta;<i class=\"math-var\">L</i> = <i class=\"math-var\">E</i><sub>d</sub> &times; (% &Delta;<i class=\"math-var\">W</i>)</span></span>",
        "noteHtml": "|<i class=\"math-var\">E</i><sub>d</sub>| &gt; 1: cầu lao động co giãn; |<i class=\"math-var\">E</i><sub>d</sub>| &lt; 1: cầu lao động ít co giãn; |<i class=\"math-var\">E</i><sub>d</sub>| = 0: hoàn toàn không co giãn."
      }
    ],
    "models": [
      {
        "name": "Mô hình Cung lao động Tân cổ điển",
        "desc": "Tối ưu tại điểm tiếp xúc đường ngân sách và đường bàng quan; cân bằng giữa hiệu ứng thay thế và hiệu ứng thu nhập tạo ra đường cung cá nhân cong về sau."
      }
    ],
    "examples": [
      "Nếu hệ số co giãn cầu lao động bằng -0,5 và tiền công tăng 10% → % thay đổi việc làm = (-0,5) × 10% = -5% (việc làm giảm 5%)."
    ],
    "examTips": [
      "Phân biệt cực kỹ: Đường cung cá nhân (cong dốc lên và cong về sau) vs. Đường cung thị trường (đường thẳng dốc lên).",
      "Phân biệt MPE (sản lượng thay đổi) với VMPE (giá trị thay đổi), và điều kiện tối đa hóa lợi nhuận W = VMPE (không phải W = p × VMPE).",
      "Đường cầu ngắn hạn của ngành DỐC HƠN đường cầu ngắn hạn của doanh nghiệp riêng lẻ."
    ],
    "verifyNotes": []
  },
  {
    "chapter": 5,
    "title": "Năng suất lao động",
    "overview": "Bản chất năng suất lao động, phân biệt tăng năng suất lao động với tăng cường độ lao động, lao động sống và lao động vật hóa, các chỉ tiêu đo lường và thực trạng năng suất lao động Việt Nam.",
    "sections": [
      {
        "id": "5.1",
        "title": "Khái niệm, phân biệt Tăng NSLĐ và Tăng cường độ lao động",
        "points": [
          "Năng suất lao động là sức sản xuất của lao động cụ thể có ích, đo bằng kết quả đầu ra trên nguồn lực đầu vào là lao động.",
          "Trong sản xuất có 2 loại chi phí lao động: chi phí lao động sống (sức lực con người bỏ ra ngay trong quá trình sản xuất → nêu rõ hiệu quả lao động cá nhân) và chi phí lao động vật hóa / quá khứ (giá trị máy móc, nguyên vật liệu). Hao phí lao động sống + vật hóa biểu hiện hiệu quả lao động xã hội (NSLĐ xã hội).",
          "Tăng NSLĐ: thay đổi cách thức lao động, làm giảm nhẹ lao động, giảm thời gian lao động xã hội cần thiết và giảm giá trị 1 đơn vị hàng hóa, tăng tiền lương thực tế cho người lao động.",
          "Tăng cường độ lao động: tăng mức độ khẩn trương của lao động, tăng lượng lao động hao phí trong đơn vị thời gian, giá trị 1 đơn vị hàng hóa KHÔNG ĐỔI; tăng quá mức dẫn đến suy kiệt sức lao động và bệnh nghề nghiệp."
        ]
      },
      {
        "id": "5.2",
        "title": "Các chỉ tiêu đo lường năng suất lao động",
        "points": [
          "Chỉ tiêu hiện vật: ưu điểm trực quan, không chịu ảnh hưởng của giá cả và các nhân tố khác; nhược điểm không thể cộng gộp hay so sánh giữa các sản phẩm khác nhau.",
          "Chỉ tiêu hiện vật quy ước (quy đổi): khắc phục nhược điểm chỉ tiêu hiện vật bằng cách quy đổi các sản phẩm về một sản phẩm chuẩn theo tỷ số lượng lao động hao phí.",
          "Chỉ tiêu giá trị: phạm vi so sánh rộng rãi giữa các ngành, quốc gia; nhược điểm chịu ảnh hưởng biến động giá cả nên khi áp dụng phải loại trừ yếu tố giá cả.",
          "Chỉ tiêu thời gian lao động (lượng lao động hao phí): phản ánh trực tiếp mức tiết kiệm thời gian để sản xuất một đơn vị sản phẩm."
        ]
      },
      {
        "id": "5.3",
        "title": "Nhân tố tăng NSLĐ và thực trạng NSLĐ Việt Nam",
        "points": [
          "Chính sách tốt nhất thúc đẩy tăng NSLĐ xã hội là Phát triển khoa học - công nghệ.",
          "Giai đoạn 2015–2018: ngành có mức NSLĐ cao nhất cả nước là Khai khoáng.",
          "Năm 2017 theo 3 khu vực kinh tế: mức NSLĐ cao nhất là Công nghiệp - Xây dựng (133,7 triệu đồng/LĐ), thấp nhất là Nông, lâm, ngư nghiệp (39,7 triệu đồng/LĐ).",
          "Giai đoạn 2011–2018 theo 3 khu vực: ngành có TỐC ĐỘ tăng NSLĐ bình quân cao nhất là Nông, lâm, ngư nghiệp (khoảng 4,8%/năm).",
          "Năm 2017 theo khu vực doanh nghiệp: Doanh nghiệp ngoài nhà nước có mức NSLĐ thấp nhất.",
          "Năm 2022: NSLĐ toàn nền kinh tế Việt Nam theo giá hiện hành vào khoảng 180–190 triệu đồng/lao động (thực tế 188,1 triệu đồng/LĐ)."
        ]
      }
    ],
    "definitions": [
      {
        "term": "Năng suất lao động",
        "desc": "Sức sản xuất của lao động cụ thể có ích, phản ánh hiệu quả hoạt động lao động trong một đơn vị thời gian."
      },
      {
        "term": "Chi phí lao động sống",
        "desc": "Sức lực con người trực tiếp bỏ ra ngay trong quá trình sản xuất."
      },
      {
        "term": "Cường độ lao động",
        "desc": "Mức độ khẩn trương, căng thẳng của lao động trong một đơn vị thời gian."
      }
    ],
    "formulas": [
      {
        "name": "Phần trăm tăng năng suất lao động theo thời gian hao phí",
        "exprHtml": "<span class=\"math-group\"><span>&Delta;<i class=\"math-var\">W</i>% =</span> <span class=\"big-paren\">(</span><span class=\"frac\"><span class=\"num\"><i class=\"math-var\">t</i><sub>0</sub></span><span class=\"den\"><i class=\"math-var\">t</i><sub>1</sub></span></span> <span>&minus; 1</span><span class=\"big-paren\">)</span> <span>&times; 100%</span></span>",
        "noteHtml": "Năng suất lao động tỷ lệ nghịch với thời gian hao phí trên 1 sản phẩm. Ví dụ giảm từ 10 phút xuống 7 phút: (<span class=\"frac frac-sm\"><span class=\"num\">10</span><span class=\"den\">7</span></span> &minus; 1) &times; 100% = <strong>42,86%</strong>."
      },
      {
        "name": "Năng suất lao động hiện vật quy ước (quy đổi)",
        "exprHtml": "<span class=\"math-group\"><i class=\"math-var\">W</i><sub>qđ</sub> <span>=</span> <span class=\"frac\"><span class=\"num\">&Sigma;(<i class=\"math-var\">Q</i><sub>i</sub> &times; <i class=\"math-var\">K</i><sub>i</sub>)</span><span class=\"den\"><i class=\"math-var\">L</i></span></span></span> <span class=\"math-group\" style=\"margin-left:10px;\"><span>với</span> <i class=\"math-var\">K</i><sub>i</sub> <span>=</span> <span class=\"frac\"><span class=\"num\"><i class=\"math-var\">t</i><sub>i</sub></span><span class=\"den\"><i class=\"math-var\">t</i><sub>chuẩn</sub></span></span></span>",
        "noteHtml": "Nếu tính năng suất lao động bình quân giờ thì mẫu số là Tổng số giờ làm việc = <i class=\"math-var\">L</i> &times; Số ngày làm việc &times; Số giờ/ngày."
      },
      {
        "name": "Năng suất lao động theo chỉ tiêu giá trị",
        "exprHtml": "<span class=\"math-group\"><i class=\"math-var\">W</i><sub>gt</sub> <span>=</span> <span class=\"frac\"><span class=\"num\">&Sigma;(<i class=\"math-var\">Q</i><sub>i</sub> &times; <i class=\"math-var\">P</i><sub>i</sub>)</span><span class=\"den\"><i class=\"math-var\">L</i></span></span></span>",
        "noteHtml": "Trong đó <i class=\"math-var\">Q</i><sub>i</sub> là sản lượng và <i class=\"math-var\">P</i><sub>i</sub> là đơn giá bán của từng loại sản phẩm (cần thống nhất đơn vị tiền tệ trước khi cộng)."
      }
    ],
    "models": [
      {
        "name": "Bảng đối chiếu Tăng NSLĐ vs. Tăng CĐLĐ",
        "desc": "Tăng NSLĐ: giảm giá trị 1 ĐV hàng hóa, giảm nhẹ lao động, không suy kiệt. Tăng CĐLĐ: giá trị 1 ĐV hàng hóa không đổi, tăng lượng lao động hao phí, quá mức gây suy kiệt."
      }
    ],
    "examples": [
      {
        "html": "Sản phẩm A (25.000 SP, 10h/SP), B (34.000 SP, 5h/SP), C (18.000 SP, 15h/SP), 150 lao động &rarr; Quy đổi theo A: <i class=\"math-var\">W</i><sub>qđ</sub> = <span class=\"frac frac-sm\"><span class=\"num\">25.000 &times; 1 + 34.000 &times; 0,5 + 18.000 &times; 1,5</span><span class=\"den\">150</span></span> = <span class=\"frac frac-sm\"><span class=\"num\">69.000</span><span class=\"den\">150</span></span> = <strong>460 SPA quy đổi/người</strong>."
      }
    ],
    "examTips": [
      "Đọc thật kỹ câu hỏi về số liệu 3 ngành: MỨC NSLĐ cao nhất (2017) là Công nghiệp - Xây dựng, còn TỐC ĐỘ tăng NSLĐ cao nhất (2011–2018) là Nông, lâm, ngư nghiệp.",
      "Cẩn thận câu Q171 (20 phút → 12 phút): công thức đúng ra 66,67%, nhưng đề tham khảo gốc đánh dấu 40% (câu đã được gắn cờ answer_mismatch)."
    ],
    "verifyNotes": [
      "Câu Q171 trong đề tham khảo gốc đánh dấu 40% (tỷ lệ giảm thời gian) thay vì 66,67% (tỷ lệ tăng NSLĐ)."
    ]
  },
  {
    "chapter": 6,
    "title": "Tiền lương",
    "overview": "Bản chất và chức năng tiền lương, các yếu tố ảnh hưởng và nguyên tắc tổ chức tiền lương, chế độ tiền lương cấp bậc, lương cơ sở, lương tối thiểu vùng, hệ số điều chỉnh Kđc và các hình thức trả lương.",
    "sections": [
      {
        "id": "6.1",
        "title": "Bản chất, tiền lương danh nghĩa – thực tế và chức năng tiền lương",
        "points": [
          "Trong nền kinh tế thị trường, bản chất tiền lương là giá cả của hàng hóa sức lao động.",
          "Theo C. Mác, giá trị sức lao động gồm: chi phí nuôi sống bản thân người lao động, chi phí nuôi sống gia đình người lao động, chi phí đào tạo và nâng cao trình độ (không bao gồm chi phí đi du lịch).",
          "Tiền lương thực tế tỷ lệ thuận với tiền lương danh nghĩa và tỷ lệ nghịch với chỉ số giá cả (giá xăng/giá cả tăng gấp đôi thì tiền lương thực tế giảm một nửa).",
          "4 chức năng của tiền lương: thước đo giá trị lao động, tái sản xuất sức lao động, tích lũy (Nhà nước quy định bắt buộc qua đóng BHXH bắt buộc), và kích thích sản xuất (điều kiện cần là phải đảm bảo chức năng thước đo giá trị và chức năng tái sản xuất sức lao động)."
        ]
      },
      {
        "id": "6.2",
        "title": "Các yếu tố ảnh hưởng và nguyên tắc tổ chức tiền lương",
        "points": [
          "Các yếu tố thuộc về công việc ảnh hưởng đến tiền lương gồm: khối lượng công việc, độ phức tạp của công việc và phạm vi công việc.",
          "Các yếu tố thuộc về bản thân người lao động: trình độ chuyên môn, mức độ hoàn thành công việc, tiềm năng phát triển (tình trạng hôn nhân, hoàn cảnh gia đình, dân tộc, tôn giáo, màu da KHÔNG phải căn cứ trả lương).",
          "Nguyên tắc trả lương công bằng: trả lương như nhau khi số lượng và chất lượng lao động như nhau không phân biệt tuổi tác, tôn giáo, dân tộc; trả lương khác nhau căn cứ vào trình độ lành nghề."
        ]
      },
      {
        "id": "6.3",
        "title": "Chế độ tiền lương, lương cơ sở, lương tối thiểu vùng và hệ số Kđc",
        "points": [
          "Chế độ tiền lương cấp bậc là văn bản quy định của Nhà nước làm căn cứ trả lương cho công nhân.",
          "Mức lương cơ sở: đến 01/01/2020 là 1.490.000 đồng/tháng; từ 01/07/2024 là 2.340.000 đồng/tháng. Khi Nhà nước tăng tiền lương cơ sở sẽ trực tiếp làm tăng chi tiêu thường xuyên của ngân sách nhà nước.",
          "Mức lương tối thiểu vùng năm 2020 (NĐ 90/2019/NĐ-CP, hiệu lực từ 01/01): Vùng I = 4.420.000đ, Vùng II = 3.920.000đ, Vùng III = 3.430.000đ, Vùng IV = 3.070.000đ.",
          "Mức lương tối thiểu vùng năm 2024 (NĐ 74/2024/NĐ-CP, hiệu lực từ 01/07/2024): Vùng I = 4.960.000đ, Vùng II = 4.410.000đ, Vùng III = 3.860.000đ, Vùng IV = 3.450.000đ.",
          "Hệ số điều chỉnh tiền lương tối thiểu tăng thêm gồm K1 (theo vùng: quan hệ cung cầu lao động, giá thuê nhân công và giá cả sinh hoạt) và K2 (theo ngành: vị trí vai trò của từng ngành trong phát triển kinh tế và mức độ hấp dẫn của ngành trong thu hút lao động)."
        ]
      },
      {
        "id": "6.4",
        "title": "Hình thức trả lương và thời giờ làm việc",
        "points": [
          "Thời giờ làm việc do Bộ luật Lao động điều chỉnh. Theo Điều 105 BLLĐ 2019, thời giờ làm việc bình thường không quá 8 giờ/ngày và không quá 48 giờ/tuần.",
          "Trả lương theo thời gian áp dụng cho công chức, viên chức, công việc khó định mức, sản xuất thử nghiệm hóa chất; không áp dụng cho công nhân may mặc sản xuất sản phẩm hàng loạt (dùng trả lương theo sản phẩm).",
          "Khi trả lương theo sản phẩm, nếu xây dựng mức sản lượng thấp sẽ làm đơn giá sản phẩm tăng."
        ]
      }
    ],
    "definitions": [
      {
        "term": "Tiền lương",
        "desc": "Giá cả của hàng hóa sức lao động trong nền kinh tế thị trường."
      },
      {
        "term": "Chế độ tiền lương cấp bậc",
        "desc": "Văn bản quy định của Nhà nước làm căn cứ trả lương cho công nhân trực tiếp sản xuất."
      }
    ],
    "formulas": [
      {
        "name": "Chỉ số tiền lương thực tế",
        "exprHtml": "<span class=\"math-group\"><i class=\"math-var\">I</i><sub>tltt</sub> <span>=</span> <span class=\"frac\"><span class=\"num\"><i class=\"math-var\">I</i><sub>tldn</sub></span><span class=\"den\"><i class=\"math-var\">I</i><sub>gc</sub></span></span></span>",
        "noteHtml": "Trong đó <i class=\"math-var\">I</i><sub>tldn</sub> là chỉ số tiền lương danh nghĩa, <i class=\"math-var\">I</i><sub>gc</sub> là chỉ số giá cả. Nếu giá cả tăng gấp đôi (<i class=\"math-var\">I</i><sub>gc</sub> = 2) mà lương danh nghĩa không đổi thì lương thực tế giảm một nửa."
      },
      {
        "name": "Hệ số điều chỉnh tiền lương tối thiểu tăng thêm",
        "exprHtml": "<span class=\"math-group\"><i class=\"math-var\">K</i><sub>đc</sub> <span>=</span> <i class=\"math-var\">K</i><sub>1</sub> <span>+</span> <i class=\"math-var\">K</i><sub>2</sub></span>",
        "noteHtml": "Chỉ gồm 2 thành phần: <i class=\"math-var\">K</i><sub>1</sub> (hệ số điều chỉnh theo vùng) và <i class=\"math-var\">K</i><sub>2</sub> (hệ số điều chỉnh theo ngành)."
      },
      {
        "name": "Đơn giá sản phẩm",
        "exprHtml": "<span class=\"math-group\"><span>ĐG =</span> <span class=\"frac\"><span class=\"num\"><i class=\"math-var\">L</i></span><span class=\"den\"><i class=\"math-var\">M</i><sub>sl</sub></span></span> <span>=</span> <i class=\"math-var\">L</i> <span>&times;</span> <i class=\"math-var\">M</i><sub>tg</sub></span>",
        "noteHtml": "Mức sản lượng (<i class=\"math-var\">M</i><sub>sl</sub>) xây dựng thấp sẽ làm đơn giá sản phẩm (ĐG) tăng lên."
      },
      {
        "name": "Chia lương tập thể theo phương pháp hệ số điều chỉnh",
        "exprHtml": "<span class=\"math-group\"><i class=\"math-var\">H</i><sub>đc</sub> <span>=</span> <span class=\"frac\"><span class=\"num\">Tổng quỹ lương sản phẩm</span><span class=\"den\">Tổng quỹ lương cấp bậc</span></span></span> <span class=\"math-group\"><span>&rArr; TL<sub>i</sub> = TL<sub>cb, i</sub> &times;</span> <i class=\"math-var\">H</i><sub>đc</sub></span>",
        "noteHtml": "Mức lương giờ tối thiểu = <span class=\"frac frac-sm\"><span class=\"num\">Lương tối thiểu chung</span><span class=\"den\">26 ngày &times; 8 giờ = 208 giờ</span></span>. Tiền lương cấp bậc của công nhân <i class=\"math-var\">i</i>: TL<sub>cb, i</sub> = Lương giờ tối thiểu &times; <i class=\"math-var\">K</i><sub>i</sub> &times; Số giờ thực tế."
      }
    ],
    "models": [
      {
        "name": "Quy trình bài tập chia lương tập thể",
        "desc": "Bước 1: Tính tổng mức lương giờ cấp bậc công việc → Bước 2: Tính đơn giá tập thể & Tổng quỹ lương SP → Bước 3: Tính lương cấp bậc từng công nhân và tổng quỹ lương cấp bậc → Bước 4: Tính hệ số điều chỉnh và lương thực lĩnh từng người."
      }
    ],
    "examples": [
      "Công nhân A (lương ngày 120.000đ = 15.000đ/h × 120h = 1,8 triệu), B (30.000đ/h × 100h = 3 triệu), C (35.000đ/h × 110h = 3,85 triệu) → Tổng lương cấp bậc nhóm = 8,65 triệu đồng."
    ],
    "examTips": [
      "Học thuộc bảng lương tối thiểu vùng 2020 (I: 4,42tr; II: 3,92tr) và 2024 (I: 4,96tr; IV: 3,45tr), cùng lương cơ sở (1/1/2020: 1,49tr; 1/7/2024: 2,34tr).",
      "Phân biệt căn cứ của K1 (vùng: cung cầu, giá thuê nhân công, giá sinh hoạt) và K2 (ngành: vị trí vai trò, mức độ hấp dẫn)."
    ],
    "verifyNotes": [
      "Câu Q211 trong đề gốc ghi 'Tính tiền hưu trong hệ thống chính sách cần dựa vào' với đáp án 3 hệ số điều chỉnh — không khớp Luật BHXH lẫn công thức Kđc = K1 + K2 (đã gắn cờ answer_mismatch)."
    ]
  },
  {
    "chapter": 7,
    "title": "Một số vấn đề trong xã hội (ASXH, BHXH, Việc làm & Thất nghiệp)",
    "overview": "Hệ thống an sinh xã hội theo UNDP và ESCAP, bảo hiểm xã hội và bảo hiểm thất nghiệp, phân loại thất nghiệp và các chỉ tiêu đo lường thất nghiệp.",
    "sections": [
      {
        "id": "7.1",
        "title": "An sinh xã hội (ASXH)",
        "points": [
          "Theo UNDP (2005 tại Việt Nam), hệ thống ASXH gồm: Bảo hiểm xã hội, Trợ giúp xã hội và Trợ cấp cho đối tượng bảo trợ xã hội (KHÔNG tách riêng Bảo hiểm thất nghiệp).",
          "Theo ESCAP, bảo hiểm tai nạn lao động thuộc nhóm Bảo hiểm xã hội.",
          "Sử dụng quỹ BHXH đầu tư ngoài ngành (rủi ro cao) dẫn đến vi phạm nguyên tắc Đảm bảo tính bền vững về tài chính của hệ thống ASXH."
        ]
      },
      {
        "id": "7.2",
        "title": "Bảo hiểm xã hội (BHXH) và Bảo hiểm thất nghiệp (BHTN)",
        "points": [
          "Nguồn hình thành quỹ BHXH: đóng góp của người sử dụng lao động, người lao động, hỗ trợ ngân sách nhà nước, tiền sinh lời đầu tư quỹ (KHÔNG thu từ tổ chức công đoàn).",
          "Mục đích sử dụng quỹ BHXH: chi trả các chế độ BHXH, chi phí quản lý bộ máy BHXH, đầu tư bảo toàn tăng trưởng quỹ (KHÔNG chi cho hoạt động kinh doanh sinh lời rủi ro cao).",
          "BHXH bắt buộc gồm 5 chế độ: Ốm đau, Thai sản, Hưu trí, Tử tuất, Tai nạn lao động – bệnh nghề nghiệp (không gồm BHTN). Khác biệt giữa BHXH bắt buộc và BHXH tự nguyện nằm ở chế độ Tai nạn lao động, bệnh nghề nghiệp (và ốm đau).",
          "Theo Luật BHXH 2014, tiền lương tháng đóng BHXH bắt buộc đối với người hưởng lương do Nhà nước quy định là tiền lương theo ngạch, bậc, cấp bậc quân hàm và các khoản phụ cấp chức vụ, phụ cấp thâm niên vượt khung, phụ cấp thâm niên nghề (nếu có).",
          "Thời gian hưởng trợ cấp thất nghiệp (Luật Việc làm 2013): đóng đủ 12–36 tháng hưởng 3 tháng; sau đó cứ thêm đủ 12 tháng hưởng thêm 1 tháng (tối đa 12 tháng). Đóng 50 tháng → hưởng tối đa 4 tháng (36 + 12 = 48 tháng, dư 2 tháng bảo lưu)."
        ]
      },
      {
        "id": "7.3",
        "title": "Việc làm và Thất nghiệp",
        "points": [
          "Phương hướng giải quyết việc làm hợp lý nhất ở khu vực thành thị: xây dựng các cơ sở công nghiệp, dịch vụ quy mô nhỏ, kỹ thuật tiên tiến, cần nhiều lao động.",
          "Thất nghiệp tự nhiên là mức thất nghiệp mà nền kinh tế thông thường phải chịu (tồn tại ngay cả khi tiền lương ở mức cân bằng), gồm: Thất nghiệp tạm thời và Thất nghiệp cơ cấu.",
          "Thất nghiệp tạm thời (sinh viên mới ra trường tìm việc, người chuyển việc tìm đãi ngộ tốt hơn, người nội trợ quay lại tìm việc) không thể loại bỏ hoàn toàn và giúp phân bổ NNL hiệu quả hơn (không phải 'không mong muốn đối với xã hội'). Trợ cấp thất nghiệp làm tăng thất nghiệp tạm thời vì giảm áp lực tài chính phải tìm việc ngay.",
          "Thất nghiệp cơ cấu xảy ra do mất cân khớp kỹ năng khi cơ cấu ngành thay đổi, buộc người lao động phải đào tạo lại nghề mới (nông dân mất ruộng chờ đào tạo lại, công nhân cơ khí chuyển sang sửa chữa xe máy)."
        ]
      }
    ],
    "definitions": [
      {
        "term": "Thất nghiệp tự nhiên",
        "desc": "Mức thất nghiệp bình thường luôn tồn tại ngay cả khi thị trường lao động cân bằng, gồm thất nghiệp tạm thời và thất nghiệp cơ cấu."
      },
      {
        "term": "Thất nghiệp cơ cấu",
        "desc": "Thất nghiệp phát sinh do sự không phù hợp giữa kỹ năng của người lao động với yêu cầu của cơ cấu ngành nghề mới, đòi hỏi phải đào tạo lại."
      }
    ],
    "formulas": [
      {
        "name": "Tỷ lệ thất nghiệp",
        "exprHtml": "<span class=\"math-group\"><i class=\"math-var\">u</i> <span>=</span> <span class=\"frac\"><span class=\"num\">Số người thất nghiệp</span><span class=\"den\">Lực lượng lao động</span></span> <span>&times; 100%</span></span>",
        "noteHtml": "Mẫu số là <strong>Lực lượng lao động</strong> (= Người có việc làm + Người thất nghiệp), không chia cho tổng dân số."
      },
      {
        "name": "Thời gian hưởng trợ cấp thất nghiệp tối đa",
        "exprHtml": "<span>3 tháng (đóng đủ 12–36 tháng) + 1 tháng cho mỗi 12 tháng đóng thêm</span>",
        "noteHtml": "Tối đa không quá 12 tháng trợ cấp; số tháng đóng lẻ chưa đủ 12 tháng được bảo lưu cho lần hưởng tiếp theo."
      }
    ],
    "models": [
      {
        "name": "Cấu trúc thất nghiệp",
        "desc": "Thất nghiệp thực tế = Thất nghiệp tự nhiên (Tạm thời + Cơ cấu) + Thất nghiệp chu kỳ."
      }
    ],
    "examples": [
      "Đóng BHTN 50 tháng: 36 tháng đầu → 3 tháng trợ cấp; 12 tháng tiếp → 1 tháng trợ cấp; còn 2 tháng lẻ bảo lưu → Tổng tối đa 4 tháng.",
      {
        "html": "Dân số trong độ tuổi 60 triệu, mất sức 1 triệu, chưa có nhu cầu tìm việc 10,5 triệu, có việc làm 45 triệu &rarr; LLLĐ = 48,5 triệu, thất nghiệp = 3,5 triệu &rarr; <i class=\"math-var\">u</i> = <span class=\"frac frac-sm\"><span class=\"num\">3,5</span><span class=\"den\">48,5</span></span> &times; 100% &approx; <strong>7,22%</strong> (đề làm tròn 7,23%)."
      }
    ],
    "examTips": [
      "Nhớ 2 điểm hay bẫy về BHXH: Quỹ BHXH KHÔNG thu từ công đoàn; KHÔNG chi kinh doanh sinh lời; BHXH bắt buộc có 5 chế độ (KHÔNG gồm BHTN).",
      "Phân biệt UNDP (không tách BHTN) và ESCAP (bảo hiểm tai nạn lao động thuộc BHXH).",
      "Phân biệt thất nghiệp tạm thời (tìm việc/chuyển việc bình thường) với thất nghiệp cơ cấu (ngành thu hẹp/mất ruộng phải học nghề mới)."
    ],
    "verifyNotes": []
  }
];
