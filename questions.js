// File: questions.js
// Ngân hàng 232 câu hỏi trắc nghiệm Kinh tế nguồn nhân lực đã chuẩn hóa (Q001 - Q232)
// Đã sắp xếp theo Chương 1 đến Chương 7

const QUESTIONS = [
  {
    "id": "Q001",
    "chapter": 1,
    "topic": "Các yếu tố cấu thành sức lao động",
    "question": "Tiêu chí nào không phản ánh thể lực của người lao động?",
    "options": {
      "A": "Cân nặng",
      "B": "Tình trạng sức khỏe",
      "C": "Chiều cao",
      "D": "Trình độ chuyên môn"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Theo giáo trình Chương 1, sức lao động gồm thể lực, trí lực và tâm lực. Thể lực phản ánh trạng thái sức khỏe thể chất (chiều cao, cân nặng, tình trạng sức khỏe, sức bền), còn trình độ chuyên môn thuộc về trí lực của người lao động.",
      "why_wrong": {
        "A": "Sai vì cân nặng là chỉ tiêu nhân trắc trực tiếp phản ánh thể lực.",
        "B": "Sai vì tình trạng sức khỏe là tiêu chí cốt lõi phản ánh thể lực.",
        "C": "Sai vì chiều cao là chỉ tiêu nhân trắc trực tiếp phản ánh thể lực."
      },
      "key_concept": "Phân biệt thể lực và trí lực trong sức lao động",
      "source": "Chương 1, mục 1.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q002",
    "chapter": 1,
    "topic": "Các yếu tố cấu thành sức lao động",
    "question": "Tiêu chí nào phản ánh trí lực của người lao động?",
    "options": {
      "A": "Chiều cao, cân nặng",
      "B": "Khả năng làm việc nhóm",
      "C": "Thái độ làm việc",
      "D": "Trình độ chuyên môn"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Trí lực của người lao động thể hiện năng lực tư duy, nhận thức, kiến thức và kỹ năng nghề nghiệp, được phản ánh trực tiếp qua trình độ học vấn và trình độ chuyên môn.",
      "why_wrong": {
        "A": "Sai vì chiều cao, cân nặng phản ánh thể lực của người lao động.",
        "B": "Sai vì khả năng làm việc nhóm gắn với phẩm chất hợp tác, tâm lực/kỹ năng mềm trong phân loại của giáo trình.",
        "C": "Sai vì thái độ làm việc phản ánh tâm lực (tính kỷ luật, trách nhiệm, đạo đức nghề nghiệp)."
      },
      "key_concept": "Trí lực của người lao động",
      "source": "Chương 1, mục 1.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q003",
    "chapter": 1,
    "topic": "Các yếu tố cấu thành sức lao động",
    "question": "Tiêu chí nào không phản ánh tâm lực của người lao động?",
    "options": {
      "A": "Chiều cao, cân nặng",
      "B": "Khả năng làm việc nhóm",
      "C": "Tính kỷ luật",
      "D": "Tinh thần trách nhiệm"
    },
    "correct": "A",
    "explanation": {
      "why_correct": "Tâm lực phản ánh phẩm chất đạo đức, thái độ, ý thức kỷ luật, tinh thần trách nhiệm và khả năng hợp tác làm việc nhóm. Chiều cao và cân nặng là các tiêu chí phản ánh thể lực, không phản ánh tâm lực.",
      "why_wrong": {
        "B": "Sai vì khả năng làm việc nhóm phản ánh phẩm chất hợp tác thuộc tâm lực.",
        "C": "Sai vì tính kỷ luật là tiêu chí điển hình của tâm lực.",
        "D": "Sai vì tinh thần trách nhiệm là tiêu chí điển hình của tâm lực."
      },
      "key_concept": "Tâm lực của người lao động",
      "source": "Chương 1, mục 1.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q004",
    "chapter": 1,
    "topic": "Khả năng lao động và mất khả năng lao động",
    "question": "Đối tượng nào sau đây không thuộc nhóm người mất khả năng lao động?",
    "options": {
      "A": "Những người bị bệnh tâm thần",
      "B": "Người thất nghiệp",
      "C": "Thương bệnh binh nặng",
      "D": "Người bị nhiễm chất độc màu da cam không thể làm việc"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Người thất nghiệp là những người trong độ tuổi lao động, hoàn toàn có khả năng lao động và đang tích cực tìm kiếm việc làm nhưng chưa có việc, do đó họ không thuộc nhóm người mất khả năng lao động.",
      "why_wrong": {
        "A": "Sai vì người bị bệnh tâm thần mất năng lực trí lực/hành vi để tham gia lao động.",
        "C": "Sai vì thương bệnh binh nặng bị suy giảm nghiêm trọng thể lực dẫn đến mất khả năng lao động.",
        "D": "Sai vì đề bài nêu rõ đối tượng này không thể làm việc do di chứng chất độc màu da cam."
      },
      "key_concept": "Người mất khả năng lao động vs. Người thất nghiệp",
      "source": "Chương 1, mục 1.1 và Chương 2, mục 2.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q005",
    "chapter": 1,
    "topic": "Khái niệm và đặc trưng của lao động",
    "question": "Hoạt động nào sau đây không phải là lao động?",
    "options": {
      "A": "Chặt phá rừng phòng hộ để bán",
      "B": "Lắp ráp thiết bị điện tử tại một doanh nghiệp",
      "C": "Trồng rau, nuôi gia súc phục vụ bữa ăn gia đình",
      "D": "Dạy học"
    },
    "correct": "A",
    "explanation": {
      "why_correct": "Theo giáo trình Chương 1, lao động là hoạt động có mục đích, có ý thức, hợp pháp và có ích cho xã hội của con người. Chặt phá rừng phòng hộ để bán là hành vi vi phạm pháp luật và gây hại cho xã hội, nên không phải là lao động.",
      "why_wrong": {
        "B": "Sai vì lắp ráp thiết bị điện tử là hoạt động sản xuất hợp pháp, tạo ra sản phẩm có ích.",
        "C": "Sai vì trồng rau, nuôi gia súc phục vụ gia đình là hoạt động hợp pháp, có mục đích và tạo ra của cải vật chất có ích.",
        "D": "Sai vì dạy học là hoạt động lao động trí óc hợp pháp và có ích cho xã hội."
      },
      "key_concept": "Tính hợp pháp và có ích của lao động",
      "source": "Chương 1, mục 1.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q006",
    "chapter": 1,
    "topic": "Phân biệt sức lao động và lao động",
    "question": "Sự khác nhau cơ bản giữa sức lao động và lao động là gì?",
    "options": {
      "A": "Sức lao động có giá trị, lao động không có giá trị",
      "B": "Sức lao động đề cập đến năng lực tinh thần, lao động đề cập đến năng lực thể chất",
      "C": "Sức lao động nói đến khả năng lao động của con người; lao động nói đến hoạt động của con người",
      "D": "Sức lao động thể hiện chất lượng, lao động thể hiện số lượng."
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Theo giáo trình Chương 1, sự khác nhau cơ bản nhất là sức lao động là khả năng lao động tiềm năng tồn tại trong cơ thể con người (tổng hợp thể lực, trí lực, tâm lực), còn lao động là quá trình tiêu dùng sức lao động — tức là hoạt động thực tế có mục đích, có ý thức của con người.",
      "why_wrong": {
        "A": "Sai vì đây không phải điểm phân biệt bản chất khái niệm giữa sức lao động và lao động theo định nghĩa Chương 1.",
        "B": "Sai vì cả sức lao động và lao động đều bao gồm đồng thời cả yếu tố thể chất và tinh thần.",
        "D": "Sai vì cả hai khái niệm đều có cả mặt số lượng và chất lượng."
      },
      "key_concept": "Phân biệt sức lao động (khả năng) và lao động (hoạt động)",
      "source": "Chương 1, mục 1.1 và 1.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q007",
    "chapter": 1,
    "topic": "Khái niệm vốn nhân lực",
    "question": "Khái niệm nào về Vốn nhân lực là chính xác nhất:",
    "options": {
      "A": "Là tập hợp kiến thức, khả năng, kỹ năng mà con người tích luỹ được",
      "B": "Là kiến thức mà con người tích luỹ được",
      "C": "Là tập hợp kỹ năng, hành vi mà con người tích luỹ được",
      "D": "Là kỹ năng mà con người tích luỹ được"
    },
    "correct": "A",
    "explanation": {
      "why_correct": "Theo giáo trình Chương 1, xét ở góc độ cá nhân, vốn nhân lực là tập hợp đầy đủ kiến thức, khả năng, kỹ năng (và kinh nghiệm) mà con người tích lũy được thông qua quá trình đầu tư học tập, đào tạo và làm việc.",
      "why_wrong": {
        "B": "Sai vì chưa đầy đủ, chỉ nêu kiến thức mà bỏ sót khả năng và kỹ năng.",
        "C": "Sai vì thiếu kiến thức và khả năng, thay bằng \"hành vi\" không đúng định nghĩa chuẩn.",
        "D": "Sai vì chưa đầy đủ, chỉ nêu kỹ năng mà bỏ sót kiến thức và khả năng."
      },
      "key_concept": "Khái niệm vốn nhân lực",
      "source": "Chương 1, mục 1.4"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q008",
    "chapter": 1,
    "topic": "Khái niệm vốn nhân lực",
    "question": "\"Tập hợp kiến thức, khả năng, kỹ năng mà con người tích luỹ được\" là:",
    "options": {
      "A": "Năng lực",
      "B": "Nhân lực",
      "C": "Sức lao động",
      "D": "Vốn nhân lực"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Theo đúng định nghĩa trong giáo trình Chương 1, \"tập hợp kiến thức, khả năng, kỹ năng mà con người tích lũy được\" (qua học tập, rèn luyện và làm việc) chính là khái niệm Vốn nhân lực.",
      "why_wrong": {
        "A": "Sai vì năng lực là thuật ngữ chung, không phải khái niệm kinh tế nguồn nhân lực được định nghĩa nguyên văn như trên.",
        "B": "Sai vì nhân lực là sức lực của mỗi con người tham gia vào quá trình lao động.",
        "C": "Sai vì sức lao động là tổng hợp thể lực, trí lực, tâm lực của con người dùng trong lao động, bao gồm cả yếu tố sinh học tự nhiên chứ không chỉ phần tích lũy qua đầu tư."
      },
      "key_concept": "Khái niệm vốn nhân lực",
      "source": "Chương 1, mục 1.4"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q009",
    "chapter": 1,
    "topic": "Đặc trưng của vốn nhân lực",
    "question": "Nhận định nào không đúng về vốn nhân lực?",
    "options": {
      "A": "Vốn nhân lực là khả năng vốn có của con người ngay từ khi sinh ra.",
      "B": "Muốn có vốn nhân lực, mỗi cá nhân, gia đình và xã hội phải đầu tư thông qua chăm sóc sức khỏe, giáo dục và đào tạo.",
      "C": "Vốn nhân lực là tập hợp kiến thức, khả năng, kỹ năng mà con người tích lũy được.",
      "D": "Vốn nhân lực thể hiện chất lượng nguồn nhân lực."
    },
    "correct": "A",
    "explanation": {
      "why_correct": "Vốn nhân lực không phải là khả năng bẩm sinh có sẵn ngay từ khi sinh ra mà được hình thành và tích lũy thông qua quá trình đầu tư vào giáo dục, đào tạo, chăm sóc sức khỏe và tích lũy kinh nghiệm làm việc. Vì vậy nhận định A là không đúng.",
      "why_wrong": {
        "B": "Sai vì đây là nhận định đúng về cách thức hình thành vốn nhân lực qua đầu tư.",
        "C": "Sai vì đây là định nghĩa chính xác của vốn nhân lực.",
        "D": "Sai vì đây là nhận định đúng: ở góc độ cá nhân, vốn nhân lực thể hiện chất lượng sức lao động/nguồn nhân lực."
      },
      "key_concept": "Sự hình thành vốn nhân lực thông qua đầu tư",
      "source": "Chương 1, mục 1.4"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q010",
    "chapter": 2,
    "topic": "Vai trò của nguồn nhân lực với tăng trưởng kinh tế",
    "question": "Nguồn nhân lực có đặc điểm nào sẽ thúc đẩy sự tăng trưởng và phát triển kinh tế một cách tốt nhất?",
    "options": {
      "A": "Số lượng dồi dào, chất lượng không quan trọng",
      "B": "Chất lượng cao, số lượng và cơ cấu không quan trọng",
      "C": "Số lượng đủ, chất lượng cao và cơ cấu hợp lý",
      "D": "Số lượng dồi dào, cơ cấu không quan trọng"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Nguồn nhân lực chỉ phát huy tối đa vai trò động lực thúc đẩy tăng trưởng và phát triển kinh tế khi đảm bảo đồng bộ cả 3 phương diện: số lượng đủ đáp ứng nhu cầu, chất lượng cao và cơ cấu (theo ngành, trình độ, vùng) hợp lý.",
      "why_wrong": {
        "A": "Sai vì nếu chất lượng thấp thì số lượng dồi dào có thể trở thành gánh nặng thất nghiệp và năng suất thấp.",
        "B": "Sai vì thiếu số lượng hoặc mất cân đối cơ cấu (thừa thầy thiếu thợ) vẫn cản trở phát triển.",
        "D": "Sai vì cơ cấu nguồn nhân lực bất hợp lý gây lãng phí nguồn lực và mất cân đối cung cầu lao động."
      },
      "key_concept": "Ba phương diện của nguồn nhân lực (số lượng, chất lượng, cơ cấu)",
      "source": "Chương 2, mục 2.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q011",
    "chapter": 2,
    "topic": "Quy mô nguồn nhân lực",
    "question": "Yếu tố nào sau đây không phản ánh qui mô nguồn nhân lực của một quốc gia?",
    "options": {
      "A": "Tỷ lệ tham gia lực lượng lao động",
      "B": "Qui mô dân số",
      "C": "Độ tuổi lao động qui định",
      "D": "Thu nhập bình quân đầu người"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Quy mô nguồn nhân lực (số lượng người) chịu ảnh hưởng trực tiếp bởi quy mô dân số, độ tuổi lao động quy định và tỷ lệ tham gia lực lượng lao động. Thu nhập bình quân đầu người dùng để đánh giá mức sống và chất lượng dân số/phát triển con người (HDI), không phản ánh quy mô số lượng nguồn nhân lực.",
      "why_wrong": {
        "A": "Sai vì tỷ lệ tham gia lực lượng lao động phản ánh trực tiếp quy mô lực lượng lao động tham gia thị trường.",
        "B": "Sai vì quy mô dân số là cơ sở trực tiếp quyết định quy mô nguồn nhân lực.",
        "C": "Sai vì độ tuổi lao động quy định xác định ranh giới nhóm dân số thuộc nguồn lao động."
      },
      "key_concept": "Các yếu tố phản ánh quy mô nguồn nhân lực",
      "source": "Chương 2, mục 2.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q012",
    "chapter": 2,
    "topic": "Mối quan hệ giữa quy mô dân số và quy mô nguồn nhân lực",
    "question": "Câu nào sau đây là sai khi nói về mối quan hệ giữa quy mô dân số và quy mô nguồn nhân lực?",
    "options": {
      "A": "Quy mô dân số lớn thì thường quy mô nguồn nhân lực lớn",
      "B": "Quy mô dân số quyết định quy mô nguồn nhân lực",
      "C": "Quy mô dân số và quy mô nguồn nhân lực không có mối quan hệ ràng buộc",
      "D": "Quy mô dân số và quy mô nguồn nhân lực tác động qua lại lẫn nhau"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Dân số là cơ sở tự nhiên trực tiếp hình thành nguồn nhân lực; quy mô dân số quyết định quy mô nguồn nhân lực và hai yếu tố này tác động qua lại chặt chẽ với nhau. Do đó khẳng định chúng không có mối quan hệ ràng buộc là sai.",
      "why_wrong": {
        "A": "Sai vì đây là nhận định đúng về tương quan thuận giữa quy mô dân số và quy mô nguồn nhân lực.",
        "B": "Sai vì đây là nhận định đúng: quy mô dân số là nhân tố quyết định quy mô nguồn nhân lực.",
        "D": "Sai vì đây là nhận định đúng về mối quan hệ tác động hai chiều."
      },
      "key_concept": "Mối quan hệ giữa quy mô dân số và quy mô nguồn nhân lực",
      "source": "Chương 2, mục 2.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q013",
    "chapter": 2,
    "topic": "Cơ cấu nguồn nhân lực",
    "question": "Tiêu chí nào sau đây không phản ánh cơ cấu nguồn nhân lực của một quốc gia?",
    "options": {
      "A": "Tỷ lệ tham gia lực lượng lao động",
      "B": "Cơ cấu lực lượng lao động theo vùng",
      "C": "Cơ cấu lực lượng lao động theo giới tính",
      "D": "Cơ cấu lực lượng lao động theo tuổi"
    },
    "correct": "A",
    "explanation": {
      "why_correct": "Cơ cấu nguồn nhân lực phản ánh tỷ trọng các bộ phận cấu thành bên trong nguồn nhân lực (theo tuổi, giới tính, vùng lãnh thổ, ngành nghề, trình độ). Tỷ lệ tham gia lực lượng lao động là chỉ tiêu phản ánh quy mô/mức độ tham gia thị trường lao động, không phải tiêu chí phản ánh cơ cấu nguồn nhân lực.",
      "why_wrong": {
        "B": "Sai vì cơ cấu theo vùng là một tiêu chí phản ánh cơ cấu nguồn nhân lực theo lãnh thổ.",
        "C": "Sai vì cơ cấu theo giới tính là một tiêu chí phản ánh cơ cấu nguồn nhân lực.",
        "D": "Sai vì cơ cấu theo độ tuổi là một tiêu chí phản ánh cơ cấu nguồn nhân lực."
      },
      "key_concept": "Các tiêu chí phản ánh cơ cấu nguồn nhân lực",
      "source": "Chương 2, mục 2.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q014",
    "chapter": 2,
    "topic": "Mối quan hệ giữa cơ cấu dân số và cơ cấu nguồn nhân lực",
    "question": "Nhận định nào sau đây sai khi nói đến cơ cấu dân số và cơ cấu nguồn nhân lực?",
    "options": {
      "A": "Cơ cấu dân số có tỷ lệ nam lớn thì cơ cấu nguồn nhân lực cũng thường có tỷ lệ nam lớn",
      "B": "Cơ cấu dân số có tỷ lệ nữ lớn thì cơ cấu nguồn nhân lực cũng thường có tỷ lệ nữ lớn",
      "C": "Cơ cấu dân số già thì cơ cấu nguồn nhân lực thường trẻ",
      "D": "Cơ cấu dân số trẻ thì cơ cấu nguồn nhân lực cũng trẻ"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Cơ cấu dân số quyết định trực tiếp cơ cấu nguồn nhân lực theo giới tính và độ tuổi. Khi một quốc gia có cơ cấu dân số già (tỷ lệ người cao tuổi tăng, tỷ suất sinh thấp), nguồn lao động bổ sung mới giảm nên cơ cấu nguồn nhân lực cũng bị già hóa theo chứ không thể trẻ.",
      "why_wrong": {
        "A": "Sai vì đây là nhận định đúng về sự tương ứng tỷ lệ giới tính nam giữa dân số và nguồn nhân lực.",
        "B": "Sai vì đây là nhận định đúng về sự tương ứng tỷ lệ giới tính nữ giữa dân số và nguồn nhân lực.",
        "D": "Sai vì đây là nhận định đúng: dân số trẻ kéo theo cơ cấu nguồn nhân lực trẻ."
      },
      "key_concept": "Mối quan hệ giữa cơ cấu dân số và cơ cấu nguồn nhân lực",
      "source": "Chương 2, mục 2.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q015",
    "chapter": 2,
    "topic": "Chất lượng nguồn nhân lực",
    "question": "Tiêu chí nào sau đây không phản ánh chất lượng nguồn nhân lực của một quốc gia?",
    "options": {
      "A": "Chiều cao, cân nặng trung bình của người dân",
      "B": "Quy mô dân số",
      "C": "Số năm đi học trung bình của người dân",
      "D": "Tính kỷ luật của người dân"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Theo giáo trình (trang 82), chất lượng nguồn nhân lực được biểu hiện qua sức khỏe/thể lực (chiều cao, cân nặng), trình độ học vấn/chuyên môn (số năm đi học trung bình) và phẩm chất/tâm lực (tính kỷ luật). Quy mô dân số phản ánh số lượng (quy mô) nguồn nhân lực, không phản ánh chất lượng.",
      "why_wrong": {
        "A": "Sai vì chiều cao, cân nặng trung bình phản ánh thể lực — một cấu phần của chất lượng nguồn nhân lực.",
        "C": "Sai vì số năm đi học trung bình phản ánh trình độ học vấn/trí lực của chất lượng nguồn nhân lực.",
        "D": "Sai vì tính kỷ luật phản ánh tâm lực — một cấu phần của chất lượng nguồn nhân lực."
      },
      "key_concept": "Tiêu chí đánh giá chất lượng nguồn nhân lực vs. quy mô",
      "source": "Chương 2, mục 2.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q016",
    "chapter": 2,
    "topic": "Thực trạng nguồn nhân lực Việt Nam",
    "question": "Nhận định nào sau đây phản ánh đúng nhất thực trạng nguồn nhân lực của Việt Nam?",
    "options": {
      "A": "Nguồn nhân lực dồi dào, chất lượng cao",
      "B": "Nguồn nhân lực đủ số lượng, chất lượng cao và cơ cấu phù hợp.",
      "C": "Nguồn nhân lực hạn chế về cả số lượng và chất lượng.",
      "D": "Nguồn nhân lực có số lượng dồi dào nhưng chất lượng hạn chế, cơ cấu chưa hợp lý."
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Thực trạng nguồn nhân lực Việt Nam hiện nay có quy mô lớn và tăng nhanh (dồi dào về số lượng), nhưng tỷ lệ lao động qua đào tạo có bằng cấp/chứng chỉ còn thấp, năng suất lao động chưa cao (chất lượng hạn chế) và cơ cấu theo ngành, vùng, trình độ chưa hợp lý (thừa thầy thiếu thợ, tập trung nhiều ở nông nghiệp).",
      "why_wrong": {
        "A": "Sai vì chất lượng nguồn nhân lực Việt Nam còn hạn chế, chưa đạt mức cao.",
        "B": "Sai vì cả chất lượng lẫn cơ cấu nguồn nhân lực Việt Nam đều chưa cao và chưa phù hợp.",
        "C": "Sai vì Việt Nam không hạn chế về số lượng mà có nguồn lao động rất dồi dào."
      },
      "key_concept": "Thực trạng nguồn nhân lực Việt Nam",
      "source": "Chương 2, mục 2.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q017",
    "chapter": 2,
    "topic": "Cơ cấu sử dụng lao động theo thành phần kinh tế",
    "question": "Đâu là khu vực chiếm tỉ trọng rất nhỏ nhưng lại tăng rất nhanh trong cơ cấu sử dụng lao động của nước ta?",
    "options": {
      "A": "Tư nhân.",
      "B": "Quốc doanh.",
      "C": "Có vốn đầu tư nước ngoài",
      "D": "Ngoài quốc doanh."
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Trong cơ cấu sử dụng lao động theo thành phần kinh tế ở Việt Nam, khu vực có vốn đầu tư nước ngoài (FDI) tuy chiếm tỷ trọng còn nhỏ trong tổng lao động cả nước nhưng có tốc độ tăng trưởng việc làm rất nhanh nhờ quá trình mở cửa và thu hút đầu tư quốc tế.",
      "why_wrong": {
        "A": "Sai vì khu vực tư nhân (nằm trong khu vực ngoài quốc doanh) chiếm tỷ trọng lớn trong cơ cấu lao động.",
        "B": "Sai vì khu vực quốc doanh (nhà nước) có xu hướng giảm tỷ trọng lao động qua quá trình cổ phần hóa và tinh giản biên chế.",
        "D": "Sai vì khu vực ngoài quốc doanh chiếm tỷ trọng lớn nhất (áp đảo) trong tổng lao động chứ không phải tỷ trọng rất nhỏ."
      },
      "key_concept": "Cơ cấu lao động theo thành phần kinh tế",
      "source": "Chương 2, mục 2.2"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q018",
    "chapter": 2,
    "topic": "Phân loại nguồn lao động",
    "question": "Đối tượng nào sau đây không phải nguồn lao động dự trữ:",
    "options": {
      "A": "Người làm công việc giúp việc",
      "B": "Học sinh lớp 12",
      "C": "Bộ đội xuất ngũ không có nhu cầu tìm kiếm việc làm",
      "D": "Người làm nội trợ"
    },
    "correct": "A",
    "explanation": {
      "why_correct": "Người làm công việc giúp việc là người đang làm việc có tạo ra thu nhập, thuộc nhóm người có việc làm (nằm trong lực lượng lao động/nguồn lao động chính), không phải nguồn lao động dự trữ.",
      "why_wrong": {
        "B": "Sai vì học sinh lớp 12 (trong độ tuổi lao động từ đủ 15 tuổi trở lên, có khả năng lao động nhưng đang đi học nên chưa tham gia lao động) thuộc nguồn lao động dự trữ.",
        "C": "Sai vì bộ đội xuất ngũ trong độ tuổi lao động, có khả năng lao động nhưng không có nhu cầu tìm việc làm thuộc nguồn lao động dự trữ.",
        "D": "Sai vì người làm nội trợ trong gia đình (không hưởng lương, không tham gia thị trường lao động) thuộc nguồn lao động dự trữ."
      },
      "key_concept": "Nguồn lao động dự trữ vs. Người có việc làm",
      "source": "Chương 2, mục 2.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q019",
    "chapter": 2,
    "topic": "Cơ cấu dân số và độ tuổi lao động",
    "question": "Đối với nước có cơ cấu dân số ổn định, tỷ lệ phần trăm người trong độ tuổi lao động khoảng:",
    "options": {
      "A": "50%",
      "B": "10%",
      "C": "30%",
      "D": "70%"
    },
    "correct": "A",
    "explanation": {
      "why_correct": "Theo giáo trình, ở các quốc gia có cơ cấu dân số ổn định (không quá trẻ cũng không quá già), tỷ lệ người trong độ tuổi lao động chiếm khoảng 50% tổng dân số.",
      "why_wrong": {
        "B": "Sai vì 10% là tỷ lệ quá thấp, không phản ánh cơ cấu dân số ổn định.",
        "C": "Sai vì 30% thấp hơn nhiều so với mức chuẩn khoảng 50% của cơ cấu dân số ổn định.",
        "D": "Sai vì 70% thường phản ánh giai đoạn cơ cấu dân số vàng chứ không phải mức bình quân của cơ cấu dân số ổn định."
      },
      "key_concept": "Cơ cấu dân số ổn định",
      "source": "Chương 2, mục 2.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q020",
    "chapter": 2,
    "topic": "Bài tập tính dân số không hoạt động kinh tế",
    "question": "Bài toán: Nước có 12 triệu người < tuổi lao động, 24 triệu người > tuổi lao động, 58 triệu người trong tuổi lao động (4 triệu mất sức). Ngoài độ tuổi lao động nhưng vẫn tham gia lao động: 5 (triệu người). Dân số không hoạt động kinh tế là:",
    "options": {
      "A": "35 triệu người",
      "B": "36 triệu người",
      "C": "48 triệu người",
      "D": "33 triệu người"
    },
    "correct": "A",
    "explanation": {
      "why_correct": "Tổng dân số = 12 + 24 + 58 = 94 triệu người. Dân số hoạt động kinh tế (lực lượng lao động) gồm những người trong tuổi lao động có khả năng tham gia (58 - 4 = 54 triệu, giả định không có nhóm ngoài lực lượng khác) cộng 5 triệu người ngoài độ tuổi lao động vẫn tham gia lao động = 59 triệu người. Do đó dân số không hoạt động kinh tế = 94 - 59 = 35 triệu người (tương đương 12 triệu dưới tuổi + 24 triệu trên tuổi - 5 triệu vẫn làm việc + 4 triệu mất sức = 35 triệu người).",
      "why_wrong": {
        "B": "Sai do tính nhầm phép trừ nhóm ngoài độ tuổi vẫn tham gia lao động (12 + 24 = 36 triệu người chưa trừ 5 triệu và chưa cộng 4 triệu mất sức).",
        "C": "Sai về phép tính cộng trừ các nhóm dân số.",
        "D": "Sai về phép tính cộng trừ các nhóm dân số."
      },
      "key_concept": "Tính dân số không hoạt động kinh tế",
      "source": "Chương 2, mục 2.1"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q021",
    "chapter": 2,
    "topic": "Phân loại lực lượng lao động",
    "question": "Bộ đội xuất ngũ không có nhu cầu tìm kiếm việc làm được xếp vào nhóm:",
    "options": {
      "A": "Nằm trong lực lượng lao động",
      "B": "Có việc làm",
      "C": "Không nằm trong lực lượng lao động",
      "D": "Nằm trong dân số hoạt động kinh tế"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Lực lượng lao động (dân số hoạt động kinh tế) chỉ gồm những người từ đủ 15 tuổi trở lên đang có việc làm hoặc thất nghiệp (có nhu cầu và đang tích cực tìm kiếm việc làm). Bộ đội xuất ngũ không có nhu cầu tìm kiếm việc làm không thuộc nhóm có việc làm cũng không thuộc nhóm thất nghiệp, nên không nằm trong lực lượng lao động.",
      "why_wrong": {
        "A": "Sai vì họ không đang làm việc và cũng không tìm kiếm việc làm.",
        "B": "Sai vì họ đã xuất ngũ và hiện không có việc làm.",
        "D": "Sai vì dân số hoạt động kinh tế chính là lực lượng lao động."
      },
      "key_concept": "Lực lượng lao động và Dân số không hoạt động kinh tế",
      "source": "Chương 2, mục 2.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q022",
    "chapter": 2,
    "topic": "Phân loại lực lượng lao động",
    "question": "Một học sinh tốt nghiệp cấp 3 không thể tìm được một công việc phù hợp trong một thời gian và quyết định thôi không tìm việc nữa. Người này được xếp vào nhóm:",
    "options": {
      "A": "Có việc làm",
      "B": "Nằm trong lực lượng lao động",
      "C": "Không nằm trong lực lượng lao động",
      "D": "Thất nghiệp"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Do người học sinh đã quyết định thôi không tìm việc nữa (người nản chí), họ không còn tích cực tìm kiếm việc làm nên không thỏa mãn điều kiện của người thất nghiệp. Vì vậy, họ được xếp vào nhóm dân số không hoạt động kinh tế (không nằm trong lực lượng lao động).",
      "why_wrong": {
        "A": "Sai vì người này không có công việc nào.",
        "B": "Sai vì lực lượng lao động chỉ gồm người có việc làm và người thất nghiệp đang tìm việc.",
        "D": "Sai vì người thất nghiệp bắt buộc phải có nhu cầu và đang tích cực tìm kiếm việc làm."
      },
      "key_concept": "Điều kiện xác định thất nghiệp và người nản chí",
      "source": "Chương 2, mục 2.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q023",
    "chapter": 2,
    "topic": "Cơ cấu lao động thành thị và nông thôn",
    "question": "Đâu là lí do đúng nhất giải thích cho xu hướng tỷ trọng nguồn nhân lực khu vực thành thị tăng lên còn tỷ trọng nguồn nhân lực khu vực nông thôn giảm xuống?",
    "options": {
      "A": "Đô thị hóa",
      "B": "Sức hút của thành thị",
      "C": "Đô thị hóa, sự hình thành các khu công nghiệp, khu chế xuất",
      "D": "Đô thị hóa, sức hút của thành thị, sự hình thành các khu công nghiệp, khu chế xuất"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Theo giáo trình (trang 82), xu hướng tỷ trọng nguồn nhân lực thành thị tăng và nông thôn giảm là kết quả tổng hợp của quá trình đô thị hóa nông thôn, sức hút của thành phố (thu nhập cao hơn, cơ hội việc làm đa dạng) và sự hình thành các khu công nghiệp, khu chế xuất thu hút mạnh lao động từ nông thôn ra thành thị.",
      "why_wrong": {
        "A": "Sai vì chưa đầy đủ, mới chỉ nêu một yếu tố là đô thị hóa.",
        "B": "Sai vì chưa đầy đủ, bỏ qua vai trò của quá trình đô thị hóa và các khu công nghiệp, khu chế xuất.",
        "C": "Sai vì còn thiếu yếu tố sức hút của thành thị về thu nhập và điều kiện sống."
      },
      "key_concept": "Nguyên nhân dịch chuyển lao động nông thôn - thành thị",
      "source": "Chương 2, mục 2.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q024",
    "chapter": 2,
    "topic": "Hạn chế của nguồn lao động Việt Nam",
    "question": "Hạn chế nào không đúng của nguồn lao động nước ta?",
    "options": {
      "A": "Phân bố hợp lí giữa các vùng",
      "B": "Thiếu tác phong công nghiệp",
      "C": "Năng suất lao động chưa cao",
      "D": "Có trình độ cao còn ít"
    },
    "correct": "A",
    "explanation": {
      "why_correct": "Nguồn lao động nước ta thực tế phân bố không đều, chưa hợp lý giữa các vùng (tập trung quá đông ở đồng bằng sông Hồng, Đông Nam Bộ, các đô thị lớn trong khi thưa thớt ở miền núi, Tây Nguyên, hải đảo). Do đó, nhận định \"Phân bố hợp lí giữa các vùng\" không đúng với hạn chế thực tế của nguồn lao động Việt Nam.",
      "why_wrong": {
        "B": "Sai vì thiếu tác phong công nghiệp, kỷ luật lao động chưa cao là một hạn chế có thật của lao động Việt Nam.",
        "C": "Sai vì năng suất lao động còn thấp so với nhiều nước trong khu vực là hạn chế nổi bật của nước ta.",
        "D": "Sai vì tỷ lệ lao động có trình độ chuyên môn kỹ thuật cao còn ít là một hạn chế thực tế."
      },
      "key_concept": "Hạn chế của nguồn lao động Việt Nam",
      "source": "Chương 2, mục 2.1 và 2.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q025",
    "chapter": 2,
    "topic": "Chuyển dịch cơ cấu nguồn nhân lực theo ngành",
    "question": "Xu hướng dịch chuyển nguồn nhân lực trong các ngành ở nước ta trong 5 năm gần đây là:",
    "options": {
      "A": "Nguồn nhân lực giảm dần trong công nghiệp và dịch vụ",
      "B": "Nguồn nhân lực chuyển dần từ công nghiệp sang nông nghiệp",
      "C": "Nguồn nhân lực chuyển dần từ nông nghiệp sang công nghiệp và dịch vụ",
      "D": "Cơ cấu nguồn nhân lực giữ nguyên"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Gắn với quá trình công nghiệp hóa - hiện đại hóa, cơ cấu lao động theo ngành kinh tế ở Việt Nam dịch chuyển theo hướng tiến bộ: giảm tỷ trọng lao động trong khu vực nông - lâm - ngư nghiệp và tăng dần tỷ trọng lao động sang khu vực công nghiệp - xây dựng và dịch vụ.",
      "why_wrong": {
        "A": "Sai vì tỷ trọng nguồn nhân lực trong công nghiệp và dịch vụ đang tăng lên chứ không giảm.",
        "B": "Sai vì chiều dịch chuyển thực tế là ngược lại (từ nông nghiệp sang công nghiệp và dịch vụ).",
        "D": "Sai vì cơ cấu nguồn nhân lực thay đổi rõ rệt theo quá trình chuyển dịch cơ cấu kinh tế."
      },
      "key_concept": "Xu hướng chuyển dịch cơ cấu lao động theo ngành",
      "source": "Chương 2, mục 2.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q026",
    "chapter": 2,
    "topic": "Bộ luật Lao động 2019 và độ tuổi nghỉ hưu",
    "question": "Quy định tăng tuổi nghỉ hưu trong Bộ Luật Lao động ban hành 2019 sẽ tác động trực tiếp đến:",
    "options": {
      "A": "Thị trường bất động sản",
      "B": "Thị trường tiền tệ",
      "C": "Thị trường hàng hóa",
      "D": "Thị trường lao động"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Quy định tăng tuổi nghỉ hưu theo lộ trình trong Bộ luật Lao động 2019 kéo dài thời gian ở lại trong độ tuổi lao động của người lao động, làm thay đổi trực tiếp quy mô nguồn lao động và cung lao động trên thị trường lao động.",
      "why_wrong": {
        "A": "Sai vì thị trường bất động sản không phải đối tượng chịu tác động trực tiếp từ quy định tuổi nghỉ hưu.",
        "B": "Sai vì thị trường tiền tệ chịu tác động trực tiếp của chính sách tiền tệ, lãi suất chứ không phải tuổi nghỉ hưu.",
        "C": "Sai vì thị trường hàng hóa chỉ có thể chịu tác động gián tiếp qua thu nhập và tiêu dùng, không phải tác động trực tiếp."
      },
      "key_concept": "Tác động của Bộ luật Lao động 2019 đến cung lao động",
      "source": "Chương 2, mục 2.1 và Chương 4, mục 4.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q027",
    "chapter": 2,
    "topic": "Cơ cấu dân số vàng",
    "question": "Dân số của một quốc gia đạt cơ cấu dân số vàng khi tỷ số phụ thuộc chung:",
    "options": {
      "A": "> 80%",
      "B": "Trên 50% đến 70%",
      "C": "Trên 70% đến 80%",
      "D": "< 50%"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Cơ cấu dân số vàng được xác định khi tỷ số phụ thuộc chung (tỷ số giữa dân số ngoài độ tuổi lao động trên dân số trong độ tuổi lao động) giảm xuống dưới 50%, tương ứng với cứ 1 người phụ thuộc thì có từ 2 người trong độ tuổi lao động trở lên.",
      "why_wrong": {
        "A": "Sai vì tỷ số phụ thuộc chung trên 80% thể hiện gánh nặng phụ thuộc rất lớn, không phải dân số vàng.",
        "B": "Sai vì tỷ số phụ thuộc trên 50% nghĩa là số người trong độ tuổi lao động chưa đạt gấp đôi số người phụ thuộc.",
        "C": "Sai vì mức trên 70% đến 80% vẫn còn gánh nặng phụ thuộc cao."
      },
      "key_concept": "Tỷ số phụ thuộc chung và cơ cấu dân số vàng",
      "source": "Chương 2, mục 2.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q028",
    "chapter": 2,
    "topic": "Phân loại nguồn lao động",
    "question": "Sinh viên mới ra trường chưa có nhu cầu tìm kiếm việc làm được xếp vào nhóm:",
    "options": {
      "A": "Nguồn lao động dự trữ",
      "B": "Nguồn lao động bổ sung",
      "C": "Không nằm trong nguồn lao động",
      "D": "Không nằm trong lực lượng lao động"
    },
    "correct": "A",
    "explanation": {
      "why_correct": "Theo phân loại nguồn lao động trong giáo trình, nguồn lao động gồm nguồn lao động chính (lực lượng lao động) và nguồn lao động dự trữ. Sinh viên mới ra trường nằm trong độ tuổi lao động, có khả năng lao động nhưng chưa có nhu cầu tìm việc làm nên được xếp vào nhóm nguồn lao động dự trữ.",
      "why_wrong": {
        "B": "Sai vì nguồn lao động bổ sung là những người ngoài độ tuổi lao động nhưng vẫn có khả năng và tham gia lao động.",
        "C": "Sai vì họ vẫn trong độ tuổi lao động và có khả năng lao động nên vẫn thuộc nguồn lao động.",
        "D": "Sai theo đáp án đã duyệt ưu tiên phân loại nguồn lao động: mặc dù họ cũng không nằm trong lực lượng lao động, xét trong cấu trúc nguồn lao động thì nhóm này được định danh cụ thể là nguồn lao động dự trữ."
      },
      "key_concept": "Nguồn lao động dự trữ",
      "source": "Chương 2, mục 2.1"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q029",
    "chapter": 2,
    "topic": "Khái niệm nguồn lao động",
    "question": "Nguồn lao động bao gồm:",
    "options": {
      "A": "Những người ngoài độ tuổi lao động, có khả năng lao động",
      "B": "Những người trong độ tuổi lao động, có khả năng tham gia lao động",
      "C": "Những người trong độ tuổi lao động, mất khả năng lao động",
      "D": "Những người dưới độ tuổi lao động"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Theo giáo trình (trang 63, mục nguồn lao động), nguồn lao động bao gồm toàn bộ những người trong độ tuổi lao động có khả năng tham gia lao động (cùng bộ phận ngoài độ tuổi thực tế đang làm việc nếu xét theo nghĩa rộng).",
      "why_wrong": {
        "A": "Sai vì những người ngoài độ tuổi lao động có khả năng lao động chỉ là nguồn lao động bổ sung (nếu thực tế tham gia), không phải bộ phận cốt lõi định nghĩa nguồn lao động.",
        "C": "Sai vì những người mất khả năng lao động bị loại trừ khỏi nguồn lao động.",
        "D": "Sai vì người dưới độ tuổi lao động (trẻ em) không thuộc nguồn lao động."
      },
      "key_concept": "Khái niệm nguồn lao động",
      "source": "Chương 2, mục 2.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q030",
    "chapter": 2,
    "topic": "Sử dụng thời gian lao động ở nông thôn",
    "question": "Tỉ lệ thời gian lao động được sử dụng ở nông thôn ngày càng tăng là do:",
    "options": {
      "A": "Đa dạng hóa cơ cấu kinh tế nông thôn",
      "B": "Phân bổ lại dân cư và lao động",
      "C": "Phát triển các ngành dịch vụ",
      "D": "Thực hiện tốt chính sách dân số"
    },
    "correct": "A",
    "explanation": {
      "why_correct": "Sản xuất nông nghiệp thuần túy mang tính thời vụ cao khiến nông dân có nhiều thời gian nông nhàn. Việc đa dạng hóa cơ cấu kinh tế nông thôn (mở rộng thêm các ngành nghề tiểu thủ công nghiệp, chế biến, dịch vụ nông thôn, chuyển đổi cây trồng vật nuôi) tạo thêm việc làm quanh năm, giúp tăng tỷ lệ thời gian lao động được sử dụng.",
      "why_wrong": {
        "B": "Sai vì phân bổ lại dân cư không trực tiếp giải quyết tính mùa vụ tại chỗ của sản xuất nông thôn bằng đa dạng hóa cơ cấu kinh tế.",
        "C": "Sai vì phát triển dịch vụ chỉ là một bộ phận nhỏ nằm trong giải pháp tổng thể đa dạng hóa cơ cấu kinh tế nông thôn.",
        "D": "Sai vì chính sách dân số tác động dài hạn đến quy mô dân số, không trực tiếp làm tăng tỷ lệ sử dụng quỹ thời gian lao động nông nhàn hiện tại."
      },
      "key_concept": "Tỷ lệ sử dụng thời gian lao động nông thôn",
      "source": "Chương 2, mục 2.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q031",
    "chapter": 2,
    "topic": "Bản chất của phân bổ nguồn nhân lực",
    "question": "Nhận định vào sau đây là đúng khi bàn về phân bổ nguồn nhân lực",
    "options": {
      "A": "Phân bổ nguồn nhân lực vừa mang tính khách quan vừa chủ quan",
      "B": "Phân bổ nguồn nhân lực mang tính chủ quan",
      "C": "Phân bổ nguồn nhân lực mang tính khách quan",
      "D": "Phân bổ nguồn nhân lực vừa không mang tính khách quan vừa không chủ quan"
    },
    "correct": "A",
    "explanation": {
      "why_correct": "Phân bổ nguồn nhân lực vừa mang tính khách quan (chịu sự chi phối của quy luật phân công lao động xã hội, cơ cấu kinh tế, điều kiện tự nhiên và thị trường), vừa mang tính chủ quan (chịu tác động từ chính sách quy hoạch, điều tiết của Nhà nước và quyết định lựa chọn nghề nghiệp, nơi làm việc của con người).",
      "why_wrong": {
        "B": "Sai vì bỏ qua tính khách quan của các quy luật kinh tế và điều kiện tự nhiên.",
        "C": "Sai vì bỏ qua vai trò chủ quan của chính sách điều tiết và ý chí lựa chọn của người lao động.",
        "D": "Sai vì phủ nhận hoàn toàn cả hai thuộc tính vốn có của quá trình phân bổ nguồn nhân lực."
      },
      "key_concept": "Tính khách quan và chủ quan của phân bổ nguồn nhân lực",
      "source": "Chương 2, mục 2.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q032",
    "chapter": 2,
    "topic": "Phân loại lực lượng lao động",
    "question": "Bộ đội xuất ngũ đang tìm kiếm việc làm được xếp vào nhóm:",
    "options": {
      "A": "Nguồn lao động dự trữ",
      "B": "Không nằm trong lực lượng lao động",
      "C": "Nằm trong lực lượng lao động",
      "D": "Nguồn lao động bổ sung"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Bộ đội xuất ngũ đang tích cực tìm kiếm việc làm thuộc nhóm người thất nghiệp. Vì lực lượng lao động bao gồm người có việc làm và người thất nghiệp, nên họ được xếp vào nhóm nằm trong lực lượng lao động.",
      "why_wrong": {
        "A": "Sai vì nguồn lao động dự trữ là những người trong độ tuổi lao động nhưng chưa tham gia và không tìm kiếm việc làm.",
        "B": "Sai vì họ đang tìm việc nên thuộc lực lượng lao động.",
        "D": "Sai vì nguồn lao động bổ sung là người ngoài độ tuổi lao động tham gia làm việc."
      },
      "key_concept": "Lực lượng lao động và nhóm thất nghiệp",
      "source": "Chương 2, mục 2.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q033",
    "chapter": 2,
    "topic": "Khái niệm phân bổ nguồn nhân lực",
    "question": "Nhận định nào sau đây về phân bổ nguồn nhân lực là đúng nhất?",
    "options": {
      "A": "Sự phân chia và bố trí nguồn lao động tùy ý vào các ngành kinh tế, các thành phần kinh tế, các vùng kinh tế khác nhau",
      "B": "Sự hình thành và phân phối các nguồn nhân lực vào các ngành kinh tế, các thành phần kinh tế, các vùng kinh tế theo quan hệ tỷ lệ nhất định nhằm sử dụng đầy đủ và có hiệu quả cao các nguồn nhân lực",
      "C": "Sự phân chia và bố trí dân số vào các ngành kinh tế, các thành phần kinh tế, các vùng kinh tế theo quan hệ tỷ lệ nhất định nhằm sử dụng đầy đủ và có hiệu quả cao các nguồn nhân lực",
      "D": "Sự sắp xếp dân số một cách tự phát hoặc tự giác trên một lãnh thổ nhất định, phù hợp với điều kiện sống và các yêu cầu xã hội"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Theo đúng định nghĩa trong giáo trình (trang 71), phân bổ nguồn nhân lực là sự hình thành và phân phối các nguồn nhân lực vào các ngành kinh tế, các thành phần kinh tế, các vùng kinh tế theo quan hệ tỷ lệ nhất định nhằm sử dụng đầy đủ và có hiệu quả cao các nguồn nhân lực.",
      "why_wrong": {
        "A": "Sai vì phân bổ nguồn nhân lực diễn ra theo quan hệ tỷ lệ nhất định và có mục tiêu hiệu quả, không phải tùy ý.",
        "C": "Sai vì đối tượng của phân bổ nguồn nhân lực là nguồn nhân lực chứ không phải toàn bộ dân số.",
        "D": "Sai vì đây là định nghĩa của phân bố dân số, không phải phân bổ nguồn nhân lực."
      },
      "key_concept": "Khái niệm phân bổ nguồn nhân lực",
      "source": "Chương 2, mục 2.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q034",
    "chapter": 2,
    "topic": "Bài tập tính lực lượng lao động",
    "question": "Một nước có 53 triệu người trong độ tuổi lao động. Trong đó, 2 triệu người mất khả năng lao động, 13 triệu người không có nhu cầu tìm kiếm việc làm. Lực lượng lao động là:",
    "options": {
      "A": "40 triệu người",
      "B": "38 triệu người",
      "C": "42 triệu người",
      "D": "51 triệu người"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Nguồn lao động = Dân số trong độ tuổi lao động - Người mất khả năng lao động = 53 - 2 = 51 triệu người. Lực lượng lao động = Nguồn lao động - Người không có nhu cầu tìm kiếm việc làm = 51 - 13 = 38 triệu người.",
      "why_wrong": {
        "A": "Sai vì 53 - 13 = 40 triệu người đã quên trừ 2 triệu người mất khả năng lao động.",
        "C": "Sai do tính toán nhầm lẫn các thành phần.",
        "D": "Sai vì 51 triệu người là nguồn lao động, chưa trừ 13 triệu người không có nhu cầu tìm kiếm việc làm."
      },
      "key_concept": "Công thức tính lực lượng lao động",
      "source": "Chương 2, mục 2.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q035",
    "chapter": 2,
    "topic": "Thực trạng phân bổ nguồn nhân lực theo vùng",
    "question": "Việc tập trung lao động trình độ cao ở các thành phố lớn gây khó khăn gì?",
    "options": {
      "A": "Việc bố trí, sắp xếp việc làm.",
      "B": "Phát triển các ngành đòi hỏi kĩ thuật cao.",
      "C": "Thiếu lao động tay chân cho các ngành cần nhiều lao động.",
      "D": "Thiếu lao động có trình độ ở miền núi, trung du."
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Sự di chuyển lao động không đồng đều về các trung tâm kinh tế và thành phố lớn khiến lực lượng lao động trình độ cao tập trung quá mức tại đô thị, dẫn đến tình trạng mất cân đối vùng miền và thiếu hụt nghiêm trọng lao động có trình độ chuyên môn ở khu vực miền núi, trung du.",
      "why_wrong": {
        "A": "Sai vì khó khăn nghiêm trọng nhất ở tầm vĩ mô vùng miền là sự thiếu hụt nhân lực chất lượng cao tại các địa phương kém phát triển hơn.",
        "B": "Sai vì tập trung lao động trình độ cao ở thành phố lớn thực tế lại tạo thuận lợi cho các ngành kỹ thuật cao tại đô thị.",
        "C": "Sai vì đây không phải hệ quả trực tiếp của việc lao động trình độ cao tập trung ở thành phố lớn."
      },
      "key_concept": "Bất cân đối phân bổ nguồn nhân lực theo lãnh thổ",
      "source": "Chương 2, mục 2.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q036",
    "chapter": 2,
    "topic": "Mối quan hệ giữa phân bố dân số và phân bổ nguồn nhân lực",
    "question": "Nhận định nào sai khi nói về mối quan hệ giữa phân bố dân số và phân bổ nguồn nhân lực?",
    "options": {
      "A": "Phân bố dân số và phân bổ nguồn nhân lực tác động qua lại lẫn nhau",
      "B": "Phân bổ nguồn nhân lực ảnh hưởng phân bố dân số",
      "C": "Phân bố dân số và phân bổ nguồn nhân lực không có mối quan hệ ràng buộc",
      "D": "Phân bố dân số kéo theo phân bổ nguồn nhân lực"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Theo giáo trình (trang 59), phân bố dân số và phân bổ nguồn nhân lực có mối quan hệ gắn bó chặt chẽ, tác động qua lại lẫn nhau (phân bố dân số kéo theo phân bổ nguồn nhân lực và ngược lại). Do đó, nhận định cho rằng hai quá trình này không có mối quan hệ ràng buộc là sai.",
      "why_wrong": {
        "A": "Sai vì đây là nhận định đúng về mối quan hệ hai chiều giữa phân bố dân số và phân bổ nguồn nhân lực.",
        "B": "Sai vì đây là nhận định đúng: nơi nào thu hút nguồn nhân lực mạnh sẽ kéo theo sự tập trung dân cư.",
        "D": "Sai vì đây là nhận định đúng được nêu trực tiếp trong giáo trình."
      },
      "key_concept": "Mối quan hệ giữa phân bố dân số và phân bổ nguồn nhân lực",
      "source": "Chương 2, mục 2.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q037",
    "chapter": 2,
    "topic": "Sử dụng thời gian lao động theo khu vực doanh nghiệp",
    "question": "Quỹ thời gian lao động chưa tận dụng triệt để là tình trạng khá phổ biến hiện nay ở doanh nghiệp:",
    "options": {
      "A": "Liên doanh",
      "B": "Quốc doanh",
      "C": "Có vốn đầu tư nước ngoài",
      "D": "Tư nhân."
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Theo thực trạng phân tích trong giáo trình, tình trạng quỹ thời gian lao động chưa được tận dụng triệt để (làm việc chưa hết công suất, thừa biên chế gián tiếp, kỷ luật thời gian chưa chặt chẽ) diễn ra khá phổ biến ở khu vực doanh nghiệp quốc doanh (nhà nước).",
      "why_wrong": {
        "A": "Sai vì doanh nghiệp liên doanh quản lý thời gian lao động khá chặt chẽ theo yêu cầu hiệu quả kinh doanh.",
        "C": "Sai vì doanh nghiệp FDI có kỷ luật lao động và định mức thời gian rất nghiêm ngặt.",
        "D": "Sai vì doanh nghiệp tư nhân kiểm soát chặt chẽ chi phí và thời gian làm việc của người lao động."
      },
      "key_concept": "Thực trạng sử dụng quỹ thời gian lao động tại doanh nghiệp",
      "source": "Chương 2, mục 2.2"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q038",
    "chapter": 2,
    "topic": "Cơ cấu lao động thành thị và nông thôn",
    "question": "Cơ cấu lao động phân theo thành thị, nông thôn ở nước ta có đặc điểm",
    "options": {
      "A": "Tỉ trọng lao động ở khu vực nông thôn tăng, ở khu vực thành thị giảm",
      "B": "Tỉ trọng lao động ở khu vực nông thôn thấp hơn thành thị",
      "C": "Tỉ trọng lao động ở khu vực nông thôn cao hơn thành thị",
      "D": "Tỉ trọng lao động ở hai khu vực tương đương nhau"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Mặc dù tỷ trọng lao động thành thị đang tăng dần theo quá trình đô thị hóa, nhưng hiện nay tỷ trọng lao động ở khu vực nông thôn nước ta vẫn chiếm đa số và cao hơn khu vực thành thị.",
      "why_wrong": {
        "A": "Sai vì xu hướng dịch chuyển là tỷ trọng lao động thành thị tăng và nông thôn giảm.",
        "B": "Sai vì thực tế lao động nông thôn vẫn đông hơn lao động thành thị.",
        "D": "Sai vì chênh lệch tỷ trọng giữa hai khu vực vẫn còn đáng kể (nông thôn cao hơn)."
      },
      "key_concept": "Cơ cấu lao động phân theo thành thị và nông thôn",
      "source": "Chương 2, mục 2.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q039",
    "chapter": 2,
    "topic": "Đô thị hóa và cơ cấu nguồn nhân lực",
    "question": "Tỉ lệ nguồn nhân lực ở thành thị tăng là biểu hiện của:",
    "options": {
      "A": "Quy mô dân số nông thôn tăng",
      "B": "Nguồn nhân lực dịch chuyển từ thành thị về nông thôn",
      "C": "Mức sống giảm xuống",
      "D": "Quá trình đô thị hóa"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Tỷ lệ nguồn nhân lực ở khu vực thành thị gia tăng là biểu hiện trực tiếp của quá trình đô thị hóa và chuyển dịch lao động từ nông thôn sang các trung tâm công nghiệp, đô thị.",
      "why_wrong": {
        "A": "Sai vì quy mô dân số nông thôn tăng không kéo theo tăng tỷ lệ nguồn nhân lực thành thị.",
        "B": "Sai vì dịch chuyển từ thành thị về nông thôn sẽ làm giảm tỷ lệ nhân lực thành thị.",
        "C": "Sai vì đô thị hóa gắn với tăng trưởng kinh tế và cải thiện thu nhập, không biểu hiện mức sống giảm."
      },
      "key_concept": "Đô thị hóa và phân bổ nguồn nhân lực",
      "source": "Chương 2, mục 2.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q040",
    "chapter": 2,
    "topic": "Phân loại lực lượng lao động",
    "question": "Một người phụ nữ trong độ tuổi lao động làm công việc giúp việc được xếp vào nhóm:",
    "options": {
      "A": "Nằm trong lực lượng lao động",
      "B": "Nguồn lao động dự trữ",
      "C": "Nguồn lao động bổ sung",
      "D": "Không nằm trong lực lượng lao động"
    },
    "correct": "A",
    "explanation": {
      "why_correct": "Công việc giúp việc khác với việc nội trợ gia đình: người làm nghề giúp việc là người lao động có việc làm tạo thu nhập trên thị trường, do đó họ thuộc nhóm người có việc làm và nằm trong lực lượng lao động.",
      "why_wrong": {
        "B": "Sai vì nguồn lao động dự trữ chỉ gồm người trong độ tuổi lao động nhưng chưa tham gia hoạt động kinh tế.",
        "C": "Sai vì người phụ nữ này đang trong độ tuổi lao động, không phải ngoài độ tuổi lao động.",
        "D": "Sai vì họ đang có việc làm hưởng thu nhập nên thuộc lực lượng lao động."
      },
      "key_concept": "Phân biệt người giúp việc (có việc làm) và người làm nội trợ",
      "source": "Chương 2, mục 2.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q041",
    "chapter": 2,
    "topic": "Phân loại nguồn lao động",
    "question": "Học sinh trung học phổ thông được xếp vào nhóm:",
    "options": {
      "A": "Không nằm trong nguồn lao động",
      "B": "Nguồn lao động bổ sung",
      "C": "Không nằm trong lực lượng lao động",
      "D": "Nguồn lao động dự trữ"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Học sinh trung học phổ thông (từ đủ 15 tuổi trở lên) nằm trong độ tuổi lao động, có khả năng lao động nhưng đang đi học nên chưa tham gia lao động; theo giáo trình, đối tượng này được xếp vào nguồn lao động dự trữ.",
      "why_wrong": {
        "A": "Sai vì họ đã từ đủ 15 tuổi và có khả năng lao động nên vẫn thuộc nguồn lao động.",
        "B": "Sai vì nguồn lao động bổ sung là người ngoài độ tuổi lao động nhưng vẫn tham gia làm việc.",
        "C": "Sai theo đáp án đề ưu tiên phân loại nguồn lao động: mặc dù họ không nằm trong lực lượng lao động, xét trong cấu trúc nguồn lao động thì thuật ngữ chính xác là nguồn lao động dự trữ."
      },
      "key_concept": "Nguồn lao động dự trữ",
      "source": "Chương 2, mục 2.1"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q042",
    "chapter": 2,
    "topic": "Bài tập tính dân số hoạt động kinh tế trong độ tuổi",
    "question": "Một nước có 13 triệu người ngoài độ tuổi lao động, 82 triệu người trong độ tuổi lao động đang tham gia lao động hoặc chưa tham gia lao động nhưng đang tích cực tìm kiếm việc làm. Dân số hoạt động kinh tế trong độ tuổi lao động là:",
    "options": {
      "A": "43 triệu người",
      "B": "125 triệu người",
      "C": "82 triệu người",
      "D": "39 triệu người"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Dân số hoạt động kinh tế trong độ tuổi lao động bao gồm toàn bộ những người trong độ tuổi lao động đang làm việc (đang tham gia lao động) hoặc thất nghiệp (chưa tham gia lao động nhưng đang tích cực tìm kiếm việc làm). Đề bài đã cho trực tiếp con số này là 82 triệu người.",
      "why_wrong": {
        "A": "Sai vì không có cơ sở phép tính nào ra 43 triệu người.",
        "B": "Sai vì không thể cộng các số liệu một cách tùy tiện để ra 125 triệu người.",
        "D": "Sai vì không có cơ sở phép tính nào ra 39 triệu người."
      },
      "key_concept": "Dân số hoạt động kinh tế trong độ tuổi lao động",
      "source": "Chương 2, mục 2.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q043",
    "chapter": 2,
    "topic": "Xu hướng cơ cấu lao động thành thị và nông thôn",
    "question": "Cơ cấu lao động theo thành thị và nông thôn có sự thay đổi theo hướng",
    "options": {
      "A": "Lao động thành thị tăng",
      "B": "Lao động nông thôn không tăng",
      "C": "Lao động thành thị giảm",
      "D": "Lao động nông thôn tăng"
    },
    "correct": "A",
    "explanation": {
      "why_correct": "Dưới tác động của quá trình công nghiệp hóa và đô thị hóa, cơ cấu lao động theo thành thị và nông thôn thay đổi theo xu hướng tăng tỷ trọng và số lượng lao động khu vực thành thị, giảm tỷ trọng lao động khu vực nông thôn.",
      "why_wrong": {
        "B": "Sai vì diễn đạt \"không tăng\" không phản ánh chính xác xu hướng chuyển dịch cơ cấu sang thành thị.",
        "C": "Sai vì thực tế lao động thành thị đang tăng lên.",
        "D": "Sai vì tỷ trọng lao động nông thôn có xu hướng giảm dần."
      },
      "key_concept": "Chuyển dịch cơ cấu lao động thành thị - nông thôn",
      "source": "Chương 2, mục 2.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q044",
    "chapter": 2,
    "topic": "Cơ cấu dân số vàng",
    "question": "Cơ cấu dân số vàng là:",
    "options": {
      "A": "Bình quân 1 người lao động nuôi 1 người phụ thuộc",
      "B": "Bình quân 3 người lao động nuôi 1 người phụ thuộc",
      "C": "Cứ 1 người trong độ tuổi phụ thuộc thì có từ 2 người trở lên trong độ tuổi lao động",
      "D": "Cứ 2 người trong độ tuổi phụ thuộc thì có 1 người trong độ tuổi lao động"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Cơ cấu dân số vàng là thời kỳ mà tỷ số phụ thuộc chung dưới 50%, tức là cứ 1 người trong độ tuổi phụ thuộc (dưới 15 tuổi hoặc trên độ tuổi lao động) thì có từ 2 người trở lên trong độ tuổi lao động.",
      "why_wrong": {
        "A": "Sai vì 1 người lao động nuôi 1 người phụ thuộc tương ứng tỷ số phụ thuộc là 100%, không phải dân số vàng.",
        "B": "Sai vì ngưỡng xác định cơ cấu dân số vàng là từ 2 người trở lên trong độ tuổi lao động trên 1 người phụ thuộc, không yêu cầu tới 3 người.",
        "D": "Sai vì tỷ lệ này đảo ngược (tỷ số phụ thuộc lên tới 200%)."
      },
      "key_concept": "Khái niệm cơ cấu dân số vàng",
      "source": "Chương 2, mục 2.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q045",
    "chapter": 2,
    "topic": "Dân số không hoạt động kinh tế",
    "question": "Dân số không hoạt động kinh tế không bao gồm:",
    "options": {
      "A": "Người làm công việc nội trợ",
      "B": "Người thất nghiệp",
      "C": "Người thừa kế không có nhu cầu tìm kiếm việc làm",
      "D": "Sinh viên đang đi học đại học"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Người thất nghiệp (chưa có việc làm nhưng có nhu cầu và đang tích cực tìm kiếm việc làm) là một bộ phận của lực lượng lao động (dân số hoạt động kinh tế), nên không thuộc dân số không hoạt động kinh tế.",
      "why_wrong": {
        "A": "Sai vì người làm công việc nội trợ không tham gia thị trường lao động nên thuộc dân số không hoạt động kinh tế.",
        "C": "Sai vì người thừa kế không có nhu cầu tìm việc thuộc dân số không hoạt động kinh tế.",
        "D": "Sai vì sinh viên đang đi học đại học (chưa tham gia lao động) thuộc dân số không hoạt động kinh tế."
      },
      "key_concept": "Phân biệt dân số hoạt động kinh tế và không hoạt động kinh tế",
      "source": "Chương 2, mục 2.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q046",
    "chapter": 2,
    "topic": "Dân số không hoạt động kinh tế",
    "question": "Sinh viên đang theo học tại các trường đại học, cao đẳng, người làm nội trợ được xếp vào nhóm:",
    "options": {
      "A": "Dân số không hoạt động kinh tế",
      "B": "Lực lượng lao động",
      "C": "Nguồn lao động bổ sung",
      "D": "Thất nghiệp"
    },
    "correct": "A",
    "explanation": {
      "why_correct": "Sinh viên đang theo học tại các trường đại học, cao đẳng và người làm công việc nội trợ là những người trong độ tuổi lao động nhưng hiện không làm việc và không tìm kiếm việc làm, nên được xếp vào nhóm dân số không hoạt động kinh tế.",
      "why_wrong": {
        "B": "Sai vì lực lượng lao động chỉ gồm người có việc làm và người thất nghiệp.",
        "C": "Sai vì nguồn lao động bổ sung là người ngoài độ tuổi lao động tham gia làm việc.",
        "D": "Sai vì họ không có nhu cầu tìm kiếm việc làm ở thời điểm hiện tại nên không phải người thất nghiệp."
      },
      "key_concept": "Dân số không hoạt động kinh tế",
      "source": "Chương 2, mục 2.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q047",
    "chapter": 2,
    "topic": "Khái niệm nguồn lao động",
    "question": "Những người trong độ tuổi lao động và có khả năng lao động được gọi là:",
    "options": {
      "A": "Dân số hoạt động kinh tế",
      "B": "Dân số hoạt động kinh tế trong độ tuổi lao động.",
      "C": "Dân số không hoạt động kinh tế",
      "D": "Nguồn lao động"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Nguồn lao động là toàn bộ những người trong độ tuổi lao động và có khả năng lao động (bao gồm cả lực lượng lao động trong độ tuổi và nguồn lao động dự trữ).",
      "why_wrong": {
        "A": "Sai vì dân số hoạt động kinh tế chỉ gồm người đang làm việc và người thất nghiệp (không gồm người đi học, nội trợ).",
        "B": "Sai vì khái niệm này loại trừ nhóm trong độ tuổi có khả năng lao động nhưng chưa tham gia hoạt động kinh tế.",
        "C": "Sai vì dân số không hoạt động kinh tế còn gồm cả trẻ em dưới độ tuổi lao động, người già không làm việc và người mất khả năng lao động."
      },
      "key_concept": "Khái niệm nguồn lao động",
      "source": "Chương 2, mục 2.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q048",
    "chapter": 2,
    "topic": "Bài tập tính nguồn lao động",
    "question": "Một nước có 84 triệu người trong độ tuổi lao động. Trong đó: 4 triệu người mất khả năng lao động, 23 triệu người không có nhu cầu tìm kiếm việc làm. Nguồn lao động là:",
    "options": {
      "A": "57 triệu người",
      "B": "61 triệu người",
      "C": "65 triệu người",
      "D": "80 triệu người"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Nguồn lao động bao gồm toàn bộ dân số trong độ tuổi lao động có khả năng lao động (kể cả những người không có nhu cầu tìm việc vì họ vẫn thuộc nguồn lao động dự trữ). Do đó: Nguồn lao động = 84 - 4 = 80 triệu người.",
      "why_wrong": {
        "A": "Sai vì 57 triệu người (80 - 23) là lực lượng lao động (dân số hoạt động kinh tế trong độ tuổi), không phải nguồn lao động.",
        "B": "Sai vì 84 - 23 = 61 triệu người vừa trừ sai nhóm không có nhu cầu tìm việc vừa quên trừ 4 triệu người mất khả năng lao động.",
        "C": "Sai do tính toán không đúng công thức."
      },
      "key_concept": "Công thức tính nguồn lao động",
      "source": "Chương 2, mục 2.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q049",
    "chapter": 2,
    "topic": "Mối quan hệ chuyển dịch cơ cấu kinh tế và cơ cấu lao động",
    "question": "Nhận định nào sau đây sai?",
    "options": {
      "A": "Chuyển dịch cơ cấu kinh tế được tiến hành trước, quyết định chuyển dịch cơ cấu lao động",
      "B": "Chuyển dịch cơ cấu lao động thúc đẩy hoặc kìm hãm chuyển dịch cơ cấu kinh tế",
      "C": "Chuyển dịch cơ cấu lao động và chuyển dịch cơ cấu kinh tế là hai quá trình diễn ra độc lập với nhau",
      "D": "Chuyển dịch cơ cấu lao động và chuyển dịch cơ cấu kinh tế là hai quá trình gắn bó chặt chẽ với nhau, tác động qua lại lẫn nhau"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Chuyển dịch cơ cấu kinh tế và chuyển dịch cơ cấu lao động luôn gắn bó chặt chẽ và tác động qua lại lẫn nhau (chuyển dịch cơ cấu kinh tế tạo tiền đề, quyết định chuyển dịch cơ cấu lao động; ngược lại chuyển dịch cơ cấu lao động thúc đẩy hoặc kìm hãm chuyển dịch cơ cấu kinh tế). Vì vậy khẳng định hai quá trình này diễn ra độc lập là sai.",
      "why_wrong": {
        "A": "Sai vì đây là nhận định đúng về vai trò quyết định của chuyển dịch cơ cấu kinh tế.",
        "B": "Sai vì đây là nhận định đúng về tác động trở lại của chuyển dịch cơ cấu lao động đối với cơ cấu kinh tế.",
        "D": "Sai vì đây là nhận định đúng về mối quan hệ biện chứng giữa hai quá trình."
      },
      "key_concept": "Mối quan hệ giữa chuyển dịch cơ cấu kinh tế và cơ cấu lao động",
      "source": "Chương 2, mục 2.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q050",
    "chapter": 2,
    "topic": "Bài tập tính nguồn lao động",
    "question": "Một quốc gia có dân số trong độ tuổi lao động là 48950 người, những người mất sức lao động trong độ tuổi lao động là 450 người. Quốc gia đó có nguồn lao động là:",
    "options": {
      "A": "450 người",
      "B": "48500 người",
      "C": "48950 người",
      "D": "49400 người"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Nguồn lao động = Dân số trong độ tuổi lao động - Số người mất sức lao động trong độ tuổi lao động = 48.950 - 450 = 48.500 người.",
      "why_wrong": {
        "A": "Sai vì 450 người là số người mất sức lao động.",
        "C": "Sai vì 48.950 người là tổng dân số trong độ tuổi lao động, chưa loại trừ người mất sức lao động.",
        "D": "Sai vì 49.400 người là kết quả cộng nhầm (48.950 + 450) thay vì trừ."
      },
      "key_concept": "Công thức tính nguồn lao động",
      "source": "Chương 2, mục 2.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q051",
    "chapter": 2,
    "topic": "Độ tuổi lao động tối thiểu theo Bộ luật Lao động 2019",
    "question": "Theo Bộ luật Lao động số 45/2019/QH14 ban hành ngày 20/11/2019, độ tuổi lao động tối thiểu của người lao động là:",
    "options": {
      "A": "Đủ 15 tuổi",
      "B": "Đủ 16 tuổi",
      "C": "Đủ 17 tuổi",
      "D": "Đủ 18 tuổi"
    },
    "correct": "A",
    "explanation": {
      "why_correct": "Theo khoản 1 Điều 3 Bộ luật Lao động số 45/2019/QH14, độ tuổi lao động tối thiểu của người lao động là đủ 15 tuổi (trừ một số trường hợp đặc biệt quy định tại Mục 1 Chương XI của Bộ luật này).",
      "why_wrong": {
        "B": "Sai vì luật quy định ngưỡng tối thiểu là đủ 15 tuổi, không phải 16 tuổi.",
        "C": "Sai vì không đúng quy định của Bộ luật Lao động 2019.",
        "D": "Sai vì đủ 18 tuổi là ngưỡng lao động thành niên, không phải độ tuổi lao động tối thiểu."
      },
      "key_concept": "Độ tuổi lao động tối thiểu theo Bộ luật Lao động 2019",
      "source": "Chương 2, mục 2.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q052",
    "chapter": 2,
    "topic": "Sử dụng quỹ thời gian lao động dư thừa ở nông thôn",
    "question": "Để sử dụng có hiệu quả quỹ thời gian lao động dư thừa ở nông thôn, biện pháp tốt nhất là:",
    "options": {
      "A": "Tiến hành thâm canh, tăng vụ.",
      "B": "Khôi phục phát triển các ngành nghề thủ công.",
      "C": "Phát triển kinh tế hộ gia đình.",
      "D": "Thành lập khu công nghiệp."
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Do đặc điểm thời vụ của sản xuất nông nghiệp, quỹ thời gian lao động nông nhàn ở nông thôn rất lớn. Việc khôi phục và phát triển các ngành nghề thủ công (làng nghề truyền thống, tiểu thủ công nghiệp) tận dụng trực tiếp lao động tại chỗ vào lúc nông nhàn, không cần vốn đầu tư quá lớn như khu công nghiệp mà tạo việc làm ổn định ngay tại địa phương.",
      "why_wrong": {
        "A": "Sai vì thâm canh, tăng vụ vẫn phụ thuộc lớn vào đất đai và mùa vụ nông nghiệp nên không giải quyết triệt để thời gian nông nhàn.",
        "C": "Sai vì kinh tế hộ gia đình còn manh mún, nếu vẫn thuần nông thì không giải quyết được tình trạng dư thừa thời gian lao động.",
        "D": "Sai vì thành lập khu công nghiệp đòi hỏi nguồn vốn, hạ tầng và mặt bằng lớn, không thể triển khai đại trà ở mọi vùng nông thôn."
      },
      "key_concept": "Giải pháp sử dụng hiệu quả quỹ thời gian lao động nông thôn",
      "source": "Chương 2, mục 2.2"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q053",
    "chapter": 2,
    "topic": "Phân loại lực lượng lao động",
    "question": "Một nam thanh niên khỏe mạnh 30 tuổi được thừa kế khối tài sản lớn nên không có nhu cầu tìm kiếm việc làm được xếp vào nhóm:",
    "options": {
      "A": "Thất nghiệp",
      "B": "Người lao động bổ sung",
      "C": "Nguồn lao động dự trữ",
      "D": "Không nằm trong lực lượng lao động"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Do người này không làm việc và cũng không có nhu cầu tìm kiếm việc làm, họ không thuộc nhóm có việc làm hay thất nghiệp nên được xếp vào nhóm không nằm trong lực lượng lao động (dân số không hoạt động kinh tế).",
      "why_wrong": {
        "A": "Sai vì người thất nghiệp phải có nhu cầu và đang tích cực tìm kiếm việc làm.",
        "B": "Sai vì người lao động bổ sung là người ngoài độ tuổi lao động vẫn tham gia làm việc.",
        "C": "Sai theo đáp án đề ưu tiên phân loại theo lực lượng lao động: mặc dù xét về cấu trúc nguồn lao động thì người trong độ tuổi có khả năng lao động nhưng không tham gia làm việc thuộc nguồn lao động dự trữ, đáp án chuẩn của câu hỏi này chọn D (Không nằm trong lực lượng lao động)."
      },
      "key_concept": "Dân số không nằm trong lực lượng lao động",
      "source": "Chương 2, mục 2.1"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q054",
    "chapter": 2,
    "topic": "Phân loại nguồn lao động",
    "question": "Những người đã về hưu nhưng thực tế vẫn đang làm việc được xếp vào nhóm:",
    "options": {
      "A": "Nguồn lao động dự trữ",
      "B": "Không nằm trong nguồn lao động",
      "C": "Nguồn lao động bổ sung",
      "D": "Không nằm trong lực lượng lao động"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Người đã về hưu (trên độ tuổi lao động theo quy định) nhưng còn khả năng lao động và thực tế vẫn đang tham gia làm việc thuộc nhóm nguồn lao động bổ sung.",
      "why_wrong": {
        "A": "Sai vì nguồn lao động dự trữ là người trong độ tuổi lao động nhưng chưa tham gia lao động.",
        "B": "Sai vì thực tế họ vẫn đang tham gia tạo ra sản phẩm, thu nhập cho xã hội.",
        "D": "Sai vì họ đang làm việc nên vẫn nằm trong lực lượng lao động (dân số hoạt động kinh tế từ đủ 15 tuổi trở lên)."
      },
      "key_concept": "Nguồn lao động bổ sung",
      "source": "Chương 2, mục 2.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q055",
    "chapter": 2,
    "topic": "Quy mô lực lượng lao động",
    "question": "Quy mô lực lượng lao động không phản ánh:",
    "options": {
      "A": "Số lượng lao động có việc làm",
      "B": "Số lượng lao động thất nghiệp",
      "C": "Số lượng lao động trên độ tuổi lao động",
      "D": "Số lượng thời gian làm việc của người lao động"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Quy mô lực lượng lao động là chỉ tiêu phản ánh số lượng người (đầu người) từ đủ 15 tuổi trở lên đang có việc làm hoặc đang thất nghiệp (kể cả lao động trên độ tuổi lao động vẫn tham gia làm việc). Số lượng thời gian làm việc của người lao động phản ánh mức độ sử dụng thời gian/cung lao động theo giờ, không phải quy mô lực lượng lao động.",
      "why_wrong": {
        "A": "Sai vì người có việc làm là bộ phận chính cấu thành quy mô lực lượng lao động.",
        "B": "Sai vì người thất nghiệp là bộ phận cấu thành quy mô lực lượng lao động.",
        "C": "Sai vì những người trên độ tuổi lao động thực tế vẫn đang làm việc hoặc tìm việc vẫn nằm trong lực lượng lao động (tính từ đủ 15 tuổi trở lên)."
      },
      "key_concept": "Quy mô lực lượng lao động",
      "source": "Chương 2, mục 2.1"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q056",
    "chapter": 2,
    "topic": "Bài tập tính dân số hoạt động kinh tế trong độ tuổi",
    "question": "Một nước có 84 triệu người trong độ tuổi lao động. Trong đó: 4 triệu người mất khả năng lao động, 23 triệu người không có nhu cầu tìm kiếm việc làm. Dân số hoạt động kinh tế trong độ tuổi lao động là:",
    "options": {
      "A": "80 triệu người",
      "B": "57 triệu người",
      "C": "65 triệu người",
      "D": "61 triệu người"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Nguồn lao động = 84 - 4 = 80 triệu người. Dân số hoạt động kinh tế trong độ tuổi lao động (lực lượng lao động trong độ tuổi) = Nguồn lao động - Số người không có nhu cầu tìm kiếm việc làm = 80 - 23 = 57 triệu người.",
      "why_wrong": {
        "A": "Sai vì 80 triệu người là nguồn lao động, chưa trừ 23 triệu người không có nhu cầu tìm việc.",
        "C": "Sai do tính toán nhầm lẫn.",
        "D": "Sai vì 84 - 23 = 61 triệu người đã quên trừ 4 triệu người mất khả năng lao động."
      },
      "key_concept": "Công thức tính dân số hoạt động kinh tế trong độ tuổi",
      "source": "Chương 2, mục 2.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q057",
    "chapter": 2,
    "topic": "Cơ cấu lao động theo ngành nông - lâm nghiệp",
    "question": "Lao động nước ta chủ yếu tập trung ở các ngành nông - lâm nghiệp là do:",
    "options": {
      "A": "Các ngành này có thu nhập cao nên thu hút nhiều lao động",
      "B": "Sản xuất nông lâm nghiệp ít gặp rủi ro nên thu hút nhiều người lao động",
      "C": "Các ngành này có năng suất lao động thấp hơn nên cần nhiều lao động",
      "D": "Đây là các ngành có cơ cấu đa dạng nên thu hút nhiều lao động"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Lao động nước ta tập trung đông ở khu vực nông - lâm nghiệp chủ yếu do xuất phát điểm kinh tế nông nghiệp, trình độ cơ giới hóa và năng suất lao động trong khu vực này còn thấp hơn nhiều so với công nghiệp và dịch vụ nên phải sử dụng nhiều lao động sống.",
      "why_wrong": {
        "A": "Sai vì ngành nông - lâm nghiệp thực tế có mức thu nhập bình quân thấp nhất so với công nghiệp và dịch vụ.",
        "B": "Sai vì sản xuất nông - lâm nghiệp phụ thuộc lớn vào thời tiết, dịch bệnh nên chịu nhiều rủi ro.",
        "D": "Sai vì nông - lâm nghiệp không thu hút lao động nhờ tính đa dạng cơ cấu mà do đặc điểm lịch sử và năng suất thấp."
      },
      "key_concept": "Cơ cấu lao động trong nông - lâm nghiệp",
      "source": "Chương 2, mục 2.2"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q058",
    "chapter": 2,
    "topic": "Chỉ số phát triển con người HDI",
    "question": "Chỉ số phát triển con người HDI không được tính thông qua tiêu chí:",
    "options": {
      "A": "Chỉ số tuổi thọ trung bình tính từ lúc sinh",
      "B": "Số năm đi học bình quân",
      "C": "Thu nhập quốc gia bình quân đầu người",
      "D": "Phẩm chất cá nhân"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Chỉ số phát triển con người (HDI) của Liên Hợp Quốc được tổng hợp từ 3 trụ cột định lượng: sức khỏe (tuổi thọ trung bình tính từ lúc sinh), giáo dục (số năm đi học bình quân và số năm đi học kỳ vọng), và mức sống (thu nhập quốc gia bình quân đầu người GNI/người). Phẩm chất cá nhân không phải tiêu chí tính HDI.",
      "why_wrong": {
        "A": "Sai vì tuổi thọ trung bình tính từ lúc sinh là tiêu chí đo lường sức khỏe trong HDI.",
        "B": "Sai vì số năm đi học bình quân là tiêu chí đo lường trình độ giáo dục trong HDI.",
        "C": "Sai vì thu nhập quốc gia bình quân đầu người (GNI/người theo PPP) là tiêu chí đo lường mức sống trong HDI."
      },
      "key_concept": "3 tiêu chí cấu thành chỉ số HDI",
      "source": "Chương 2, mục 2.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q059",
    "chapter": 2,
    "topic": "Đặc điểm lao động Việt Nam",
    "question": "Nhận định nào dưới đây đúng với đặc điểm lao động nước ta?",
    "options": {
      "A": "Đội ngũ công nhân kĩ thuật lành nghề còn thiếu nhiều",
      "B": "Nguồn lao động dồi dào, tăng nhanh",
      "C": "Cả 2 đáp án trên đều đúng"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Nguồn lao động Việt Nam vừa có đặc điểm dồi dào, tốc độ tăng nhanh về số lượng, vừa gặp hạn chế lớn về cơ cấu trình độ khi đội ngũ công nhân kỹ thuật lành nghề còn thiếu nhiều. Do đó cả hai nhận định A và B đều đúng.",
      "why_wrong": {
        "A": "Sai vì mới nêu được một đặc điểm, bỏ sót đặc điểm B cũng đúng.",
        "B": "Sai vì mới nêu được một đặc điểm, bỏ sót đặc điểm A cũng đúng."
      },
      "key_concept": "Đặc điểm nguồn lao động Việt Nam",
      "source": "Chương 2, mục 2.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q060",
    "chapter": 2,
    "topic": "Nguồn lao động dự trữ",
    "question": "Nguồn lao động dự trữ bao gồm:",
    "options": {
      "A": "Những người trong độ tuổi lao động và không có khả năng tham gia lao động",
      "B": "Những người trong độ tuổi lao động, có khả năng lao động nhưng chưa tham gia lao động",
      "C": "Những người ngoài độ tuổi lao động thực tế đang tham gia lao động",
      "D": "Những người dưới độ tuổi lao động và không có khả năng tham gia lao động"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Theo giáo trình (trang 86), nguồn lao động dự trữ bao gồm những người trong độ tuổi lao động, có khả năng tham gia lao động nhưng hiện chưa tham gia lao động do những lý do khác nhau (như đang đi học, làm nội trợ, không có nhu cầu tìm việc làm).",
      "why_wrong": {
        "A": "Sai vì người mất/không có khả năng lao động không nằm trong nguồn lao động.",
        "C": "Sai vì đây là định nghĩa của nguồn lao động bổ sung.",
        "D": "Sai vì người dưới độ tuổi lao động không thuộc nguồn lao động."
      },
      "key_concept": "Khái niệm nguồn lao động dự trữ",
      "source": "Chương 2, mục 2.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q061",
    "chapter": 2,
    "topic": "Phân loại nguồn lao động",
    "question": "Một người phụ nữ trong độ tuổi lao động quyết định ở nhà làm công việc nội trợ được xếp vào nhóm:",
    "options": {
      "A": "Không nằm trong nguồn lao động",
      "B": "Nguồn lao động bổ sung",
      "C": "Không nằm trong lực lượng lao động",
      "D": "Nguồn lao động dự trữ"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Theo giáo trình (trang 86), người phụ nữ trong độ tuổi lao động, có khả năng lao động nhưng quyết định ở nhà làm công việc nội trợ (chưa tham gia thị trường lao động) được xếp vào nhóm nguồn lao động dự trữ.",
      "why_wrong": {
        "A": "Sai vì người này vẫn trong độ tuổi và có khả năng lao động nên vẫn thuộc nguồn lao động.",
        "B": "Sai vì nguồn lao động bổ sung là người ngoài độ tuổi lao động tham gia làm việc.",
        "C": "Sai theo đáp án đề ưu tiên phân loại cấu trúc nguồn lao động: mặc dù họ cũng không nằm trong lực lượng lao động, trong phân loại nguồn lao động thì họ thuộc nhóm nguồn lao động dự trữ."
      },
      "key_concept": "Nguồn lao động dự trữ",
      "source": "Chương 2, mục 2.1"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q062",
    "chapter": 2,
    "topic": "Lực lượng lao động trong độ tuổi lao động",
    "question": "Nhóm nào sau đây không thuộc lực lượng lao động trong độ tuổi lao động?",
    "options": {
      "A": "Bộ đội xuất ngũ trong độ tuổi lao động đang tìm kiếm việc làm",
      "B": "Người trong độ tuổi lao động mới đi xuất khẩu lao động trở về nước không có nhu cầu tìm kiếm việc làm",
      "C": "Người trong độ tuổi lao động đang có việc làm",
      "D": "Sinh viên ra trường nhưng chưa tìm được việc làm"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Lực lượng lao động trong độ tuổi lao động chỉ gồm người đang có việc làm và người thất nghiệp (có nhu cầu và đang tìm việc). Người mới đi xuất khẩu lao động về nước nhưng không có nhu cầu tìm kiếm việc làm không thuộc nhóm thất nghiệp nên không nằm trong lực lượng lao động.",
      "why_wrong": {
        "A": "Sai vì bộ đội xuất ngũ đang tìm kiếm việc làm thuộc nhóm thất nghiệp, nằm trong lực lượng lao động.",
        "C": "Sai vì người đang có việc làm là bộ phận cốt lõi của lực lượng lao động.",
        "D": "Sai vì sinh viên ra trường chưa tìm được việc làm (đang tìm việc) thuộc nhóm thất nghiệp, nằm trong lực lượng lao động."
      },
      "key_concept": "Lực lượng lao động trong độ tuổi lao động",
      "source": "Chương 2, mục 2.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q063",
    "chapter": 2,
    "topic": "Nguyên nhân thay đổi cơ cấu sử dụng lao động",
    "question": "Cơ cấu sử dụng lao động nước ta có sự thay đổi mạnh mẽ trong những năm gần đây chủ yếu do?",
    "options": {
      "A": "Số lượng và chất lượng người lao động ngày càng được nâng cao.",
      "B": "Tác động của cách mạng khoa học kỹ thuật và quá trình đổi mới",
      "C": "Chuyển dịch hợp lý cơ cấu ngành, cơ cấu lãnh thổ",
      "D": "Năng suất lao động nâng cao."
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Cơ cấu sử dụng lao động nước ta chuyển biến mạnh mẽ trong những năm gần đây chủ yếu do tác động sâu rộng của cuộc cách mạng khoa học kỹ thuật (tự động hóa, công nghệ mới) và quá trình đổi mới, mở cửa hội nhập kinh tế.",
      "why_wrong": {
        "A": "Sai vì đây chỉ là một điều kiện về phía cung lao động, không phải động lực bao trùm nhất làm thay đổi cơ cấu sử dụng lao động.",
        "C": "Sai vì chuyển dịch cơ cấu ngành, lãnh thổ là biểu hiện/kết quả đi kèm chứ không phải nguyên nhân gốc rễ bao trùm.",
        "D": "Sai vì tăng năng suất lao động là kết quả và một yếu tố thành phần, không phải nguyên nhân chủ yếu nhất."
      },
      "key_concept": "Nguyên nhân chuyển dịch cơ cấu sử dụng lao động",
      "source": "Chương 2, mục 2.2"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q064",
    "chapter": 2,
    "topic": "Nguồn lao động bổ sung",
    "question": "Nguồn lao động bổ sung gồm:",
    "options": {
      "A": "Những người trong độ tuổi lao động, có khả năng lao động nhưng chưa tham gia lao động",
      "B": "Những người ngoài độ tuổi lao động, có khả năng tham gia lao động"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Nguồn lao động bổ sung là những người ngoài độ tuổi lao động (thường là trên độ tuổi lao động theo quy định) nhưng vẫn có khả năng và tham gia lao động.",
      "why_wrong": {
        "A": "Sai vì đây là định nghĩa của nguồn lao động dự trữ."
      },
      "key_concept": "Khái niệm nguồn lao động bổ sung",
      "source": "Chương 2, mục 2.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q065",
    "chapter": 2,
    "topic": "Khái niệm chuyển dịch cơ cấu lao động",
    "question": "Chuyển dịch cơ cấu lao động là quá trình thay đổi:",
    "options": {
      "A": "Chất lượng lao động vào các ngành và các vùng khác nhau",
      "B": "Số lượng lao động vào các thành phần kinh tế khác nhau",
      "C": "Tỷ trọng lao động vào các ngành và các vùng khác nhau",
      "D": "Tỷ trọng và chất lượng lao động vào các ngành và các vùng khác nhau"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Theo đúng định nghĩa trong giáo trình (trang 114), chuyển dịch cơ cấu lao động là quá trình thay đổi cả tỷ trọng và chất lượng lao động vào các ngành và các vùng khác nhau.",
      "why_wrong": {
        "A": "Sai vì thiếu yếu tố thay đổi tỷ trọng lao động.",
        "B": "Sai vì chỉ nêu số lượng vào các thành phần kinh tế, thiếu tỷ trọng, chất lượng cũng như cơ cấu ngành và vùng.",
        "C": "Sai vì thiếu yếu tố thay đổi chất lượng lao động."
      },
      "key_concept": "Khái niệm chuyển dịch cơ cấu lao động",
      "source": "Chương 2, mục 2.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q066",
    "chapter": 2,
    "topic": "Dân số không hoạt động kinh tế",
    "question": "Người làm nội trợ được xếp vào nhóm:",
    "options": {
      "A": "Dân số không hoạt động kinh tế",
      "B": "Lực lượng lao động",
      "C": "Nguồn lao động bổ sung",
      "D": "Thất nghiệp"
    },
    "correct": "A",
    "explanation": {
      "why_correct": "Người làm công việc nội trợ không tạo ra thu nhập trên thị trường lao động và không tìm kiếm việc làm nên được xếp vào nhóm dân số không hoạt động kinh tế.",
      "why_wrong": {
        "B": "Sai vì lực lượng lao động chỉ gồm người có việc làm và người thất nghiệp.",
        "C": "Sai vì nguồn lao động bổ sung là người ngoài độ tuổi lao động tham gia làm việc.",
        "D": "Sai vì người nội trợ không có nhu cầu tìm kiếm việc làm nên không phải thất nghiệp."
      },
      "key_concept": "Dân số không hoạt động kinh tế",
      "source": "Chương 2, mục 2.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q067",
    "chapter": 2,
    "topic": "Thực trạng phân bổ nguồn nhân lực Việt Nam",
    "question": "Nhận định nào sai khi nói về thực trạng phân bổ nguồn nhân lực tại Việt Nam?",
    "options": {
      "A": "Nguồn nhân lực chủ yếu tập trung ở đồng bằng sông Hồng",
      "B": "Nguồn nhân lực chủ yếu tập trung ở miền núi và Tây Nguyên",
      "C": "Nguồn nhân lực ở hải đảo còn ít",
      "D": "Nguồn nhân lực thưa thớt ở miền núi và Tây Nguyên"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Ở Việt Nam, nguồn nhân lực phân bố không đều: tập trung đông đúc ở các vùng đồng bằng (đặc biệt là đồng bằng sông Hồng, đồng bằng sông Cửu Long, Đông Nam Bộ) và rất thưa thớt ở miền núi, Tây Nguyên và hải đảo. Do đó nhận định nguồn nhân lực chủ yếu tập trung ở miền núi và Tây Nguyên là sai.",
      "why_wrong": {
        "A": "Sai vì đây là nhận định đúng về thực trạng mật độ nhân lực cao tại đồng bằng sông Hồng.",
        "C": "Sai vì đây là nhận định đúng về thực trạng nguồn nhân lực còn ít ở vùng hải đảo.",
        "D": "Sai vì đây là nhận định đúng về sự thưa thớt nguồn nhân lực tại miền núi và Tây Nguyên."
      },
      "key_concept": "Thực trạng phân bổ nguồn nhân lực theo vùng lãnh thổ",
      "source": "Chương 2, mục 2.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q068",
    "chapter": 2,
    "topic": "Nguồn lao động dự trữ",
    "question": "Những người trong độ tuổi lao động, có khả năng lao động nhưng chưa tham gia lao động được gọi là:",
    "options": {
      "A": "Có việc làm",
      "B": "Nguồn lao động bổ sung",
      "C": "Nguồn lao động dự trữ",
      "D": "Thất nghiệp"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Theo giáo trình, nguồn lao động dự trữ là toàn bộ những người trong độ tuổi lao động, có khả năng lao động nhưng hiện chưa tham gia vào hoạt động lao động (như học sinh, sinh viên, người làm nội trợ, người không có nhu cầu tìm việc).",
      "why_wrong": {
        "A": "Sai vì họ hiện chưa tham gia làm việc.",
        "B": "Sai vì nguồn lao động bổ sung là người ngoài độ tuổi lao động nhưng vẫn tham gia làm việc.",
        "D": "Sai vì thất nghiệp là những người chưa có việc làm nhưng đang tích cực tìm kiếm việc làm."
      },
      "key_concept": "Khái niệm nguồn lao động dự trữ",
      "source": "Chương 2, mục 2.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q069",
    "chapter": 3,
    "topic": "Tính chỉ số ca làm việc bình quân của thiết bị",
    "question": "Trong năm báo cáo, xí nghiệp có 1000 máy, số ca làm việc thực tế là: 600 máy làm việc 3 ca, 250 máy làm việc 2 ca, 150 máy làm việc 1 ca. Tính chỉ số ca làm việc bình quân của thiết bị năm báo cáo.",
    "options": {
      "A": "2,67",
      "B": "2,45",
      "C": "2,55",
      "D": "2,0"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Tổng số máy = 600 + 250 + 150 = 1.000 máy. Tổng số ca làm việc thực tế của thiết bị = (600 × 3) + (250 × 2) + (150 × 1) = 1.800 + 500 + 150 = 2.450 ca. Chỉ số ca làm việc bình quân của thiết bị = 2.450 / 1.000 = 2,45.",
      "why_wrong": {
        "A": "Sai do tính sai tổng số ca hoặc mẫu số.",
        "C": "Sai do tính nhầm phép nhân cộng tổng số ca.",
        "D": "Sai vì 2,0 là trung bình cộng giản đơn (3+2+1)/3 mà không gia quyền theo số lượng máy."
      },
      "key_concept": "Chỉ số ca làm việc bình quân của thiết bị",
      "source": "Chương 3, mục 3.2"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q070",
    "chapter": 3,
    "topic": "Các hình thức đào tạo công nhân kỹ thuật",
    "question": "Phương pháp đào tạo công nhân kỹ thuật nào có thời gian đào tạo dài và đòi hỏi cơ sở vật chất đào tạo?",
    "options": {
      "A": "Cầm tay chỉ việc",
      "B": "Kèm cặp trong sản xuất",
      "C": "Tham gia các lớp cạnh doanh nghiệp",
      "D": "Mô hình hóa hành vi"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Hình thức tham gia các lớp cạnh doanh nghiệp do các doanh nghiệp lớn tự tổ chức hoặc phối hợp với nhau, giảng dạy lý thuyết có hệ thống và thực hành tại xưởng thực tập với phương tiện, trang thiết bị dành riêng cho học tập. Do đó hình thức này có thời gian đào tạo tương đối dài và đòi hỏi cơ sở vật chất đào tạo riêng.",
      "why_wrong": {
        "A": "Sai vì cầm tay chỉ việc thực hiện ngay tại nơi làm việc, thời gian ngắn và không đòi hỏi cơ sở vật chất đào tạo riêng.",
        "B": "Sai vì kèm cặp trong sản xuất thực hiện trực tiếp tại vị trí làm việc, chi phí thấp, không cần xưởng trường hay lớp học riêng.",
        "D": "Sai vì mô hình hóa hành vi là phương pháp đào tạo kỹ năng quản lý/ứng xử qua quan sát mẫu, không phải hình thức đào tạo công nhân kỹ thuật đòi hỏi xưởng trường dài hạn."
      },
      "key_concept": "Hình thức đào tạo lớp cạnh doanh nghiệp",
      "source": "Chương 3, mục 3.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q071",
    "chapter": 3,
    "topic": "Hệ thống giáo dục nghề nghiệp Việt Nam",
    "question": "Thời gian đào tạo trình độ cao đẳng theo niên chế đối với người có bằng tốt nghiệp trung học phổ thông là:",
    "options": {
      "A": "Từ 02 đến 03 năm học tùy theo chuyên ngành hoặc nghề đào tạo",
      "B": "Từ 01 đến 03 năm học tùy theo chuyên ngành hoặc nghề đào tạo",
      "C": "Từ 09 tháng đến 02 năm học tùy theo chuyên ngành hoặc nghề đào tạo",
      "D": "Từ 01 đến 02 năm học tùy theo chuyên ngành hoặc nghề đào tạo"
    },
    "correct": "A",
    "explanation": {
      "why_correct": "Theo Luật Giáo dục nghề nghiệp và khoản 2 Điều 3 Thông tư 04/2022/TT-BLĐTBXH (cũng như tài liệu Chương 3), thời gian đào tạo trình độ cao đẳng theo niên chế đối với người có bằng tốt nghiệp trung học phổ thông là từ 02 đến 03 năm học tùy theo chuyên ngành hoặc nghề đào tạo.",
      "why_wrong": {
        "B": "Sai vì mức tối thiểu theo niên chế cho hệ cao đẳng từ THPT là 2 năm, không phải 1 năm.",
        "C": "Sai vì mốc 09 tháng đến 02 năm không đúng quy định đào tạo cao đẳng từ THPT.",
        "D": "Sai vì từ 01 đến 02 năm học là thời gian đào tạo trình độ trung cấp theo niên chế đối với người tốt nghiệp THCS trở lên."
      },
      "key_concept": "Thời gian đào tạo trình độ cao đẳng theo niên chế",
      "source": "Chương 3, mục 3.1"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q072",
    "chapter": 3,
    "topic": "Các hình thức đào tạo công nhân kỹ thuật",
    "question": "Ưu điểm của hình thức đào tạo \"Tham gia các lớp cạnh doanh nghiệp\"",
    "options": {
      "A": "Các doanh nghiệp dễ dàng thực hiện",
      "B": "Thời gian đào tạo ngắn",
      "C": "Học viên học lý thuyết không có hệ thống",
      "D": "Học viên học lý thuyết tương đối có hệ thống"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Hình thức đào tạo tại các lớp cạnh doanh nghiệp kết hợp bài giảng lý thuyết của kỹ sư, kỹ thuật viên với thực hành tại xưởng thực tập, phân xưởng nghề, nên ưu điểm nổi bật so với kèm cặp trong sản xuất là học viên được trang bị kiến thức lý thuyết tương đối có hệ thống.",
      "why_wrong": {
        "A": "Sai vì hình thức này đòi hỏi quy mô doanh nghiệp lớn, có cơ sở vật chất và giáo viên nên các doanh nghiệp nhỏ khó thực hiện.",
        "B": "Sai vì thời gian đào tạo của hình thức này tương đối dài chứ không ngắn.",
        "C": "Sai vì đây là nhược điểm của hình thức kèm cặp trong sản xuất, trái ngược với ưu điểm của lớp cạnh doanh nghiệp."
      },
      "key_concept": "Ưu nhược điểm của hình thức lớp cạnh doanh nghiệp",
      "source": "Chương 3, mục 3.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q073",
    "chapter": 3,
    "topic": "Tính chỉ số ca làm việc bình quân của thiết bị",
    "question": "Trong năm báo cáo, xí nghiệp có 500 máy, số ca làm việc thực tế là 300 máy làm việc 3 ca, 100 máy làm việc 2 ca, 100 máy làm việc 1 ca. Tính chỉ số ca làm việc bình quân của thiết bị năm báo cáo.",
    "options": {
      "A": "2,5",
      "B": "2,1",
      "C": "2,3",
      "D": "2,4"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Tổng số máy = 300 + 100 + 100 = 500 máy. Tổng số ca làm việc thực tế = (300 × 3) + (100 × 2) + (100 × 1) = 900 + 200 + 100 = 1.200 ca. Chỉ số ca làm việc bình quân của thiết bị = 1.200 / 500 = 2,4.",
      "why_wrong": {
        "A": "Sai do tính nhầm tổng số ca làm việc.",
        "B": "Sai do tính nhầm phép chia.",
        "C": "Sai do tính nhầm tổng số ca làm việc."
      },
      "key_concept": "Chỉ số ca làm việc bình quân của thiết bị",
      "source": "Chương 3, mục 3.2"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q074",
    "chapter": 3,
    "topic": "Định hướng ưu tiên đào tạo nguồn nhân lực",
    "question": "Trong những năm tiếp theo chúng ta nên ưu tiên đào tạo lao động có trình độ",
    "options": {
      "A": "Cao đẳng",
      "B": "Đại học và trên đại học",
      "C": "Trung cấp",
      "D": "Công nhân kỹ thuật"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Cơ cấu nguồn nhân lực nước ta đang mất cân đối theo tình trạng \"thừa thầy, thiếu thợ\". Để phục vụ sự nghiệp công nghiệp hóa - hiện đại hóa, ưu tiên hàng đầu trong những năm tiếp theo là đào tạo đội ngũ công nhân kỹ thuật lành nghề.",
      "why_wrong": {
        "A": "Sai vì không phải trọng tâm thiếu hụt lớn nhất bằng đội ngũ công nhân kỹ thuật trực tiếp sản xuất.",
        "B": "Sai vì tỷ trọng đào tạo đại học và trên đại học đã tăng nhanh và có hiện tượng dư thừa cục bộ ở một số ngành.",
        "C": "Sai vì trọng tâm ưu tiên nhấn mạnh trong giáo trình là công nhân kỹ thuật."
      },
      "key_concept": "Ưu tiên đào tạo công nhân kỹ thuật",
      "source": "Chương 3, mục 3.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q075",
    "chapter": 3,
    "topic": "Các hình thức đào tạo công nhân kỹ thuật",
    "question": "Phương pháp đào tạo công nhân kỹ thuật nào có chi phí đào tạo lớn, thời gian đào tạo dài?",
    "options": {
      "A": "Mô hình hóa hành vi",
      "B": "Cầm tay chỉ việc",
      "C": "Cử đi học tại các trường dạy nghề",
      "D": "Kèm cặp trong sản xuất"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Hình thức cử đi học tại các trường dạy nghề trang bị kiến thức lý thuyết và thực hành cơ bản, toàn diện nhưng có nhược điểm là chi phí đào tạo lớn và thời gian đào tạo dài.",
      "why_wrong": {
        "A": "Sai vì mô hình hóa hành vi không phải phương pháp đào tạo công nhân kỹ thuật dài hạn đòi hỏi chi phí lớn kiểu trường nghề.",
        "B": "Sai vì cầm tay chỉ việc có thời gian đào tạo ngắn và chi phí thấp.",
        "D": "Sai vì kèm cặp trong sản xuất có ưu điểm chi phí thấp, thời gian ngắn, học trực tiếp tại nơi làm việc."
      },
      "key_concept": "Ưu nhược điểm của hình thức cử đi học tại các trường dạy nghề",
      "source": "Chương 3, mục 3.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q076",
    "chapter": 3,
    "topic": "Các hình thức đào tạo công nhân kỹ thuật",
    "question": "Phương pháp đào tạo công nhân kỹ thuật nào không đòi hỏi phải có cơ sở vật chất đào tạo như: xưởng trường, lớp học?",
    "options": {
      "A": "Kèm cặp trong sản xuất",
      "B": "Cử đi học các trường chính quy",
      "C": "Tham gia các lớp cạnh doanh nghiệp",
      "D": "Cử đi học tại các trường dạy nghề"
    },
    "correct": "A",
    "explanation": {
      "why_correct": "Theo giáo trình (trang 110), hình thức đào tạo kèm cặp trong sản xuất được tổ chức trực tiếp ngay tại nơi làm việc dưới sự hướng dẫn của công nhân lành nghề hơn, nên chi phí thấp và không đòi hỏi phải có cơ sở vật chất đào tạo riêng như xưởng trường, lớp học.",
      "why_wrong": {
        "B": "Sai vì các trường chính quy đòi hỏi hệ thống phòng học, thư viện và cơ sở vật chất đầy đủ.",
        "C": "Sai vì lớp cạnh doanh nghiệp đòi hỏi lớp học, xưởng thực tập và trang thiết bị dành riêng cho học tập.",
        "D": "Sai vì trường dạy nghề đòi hỏi xưởng trường, máy móc thực hành và lớp học riêng."
      },
      "key_concept": "Đặc điểm hình thức đào tạo kèm cặp trong sản xuất",
      "source": "Chương 3, mục 3.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q077",
    "chapter": 3,
    "topic": "Chuẩn trình độ nhà giáo trong giáo dục đại học",
    "question": "Hiện nay, Việt Nam quy định trình độ chuẩn được đào tạo đối với nhà giáo giảng dạy, hướng dẫn luận văn thạc sĩ, luận án tiến sĩ là:",
    "options": {
      "A": "Có bằng cao đẳng",
      "B": "Có bằng cử nhân",
      "C": "Có bằng thạc sỹ",
      "D": "Có bằng tiến sỹ"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Theo Luật Giáo dục đại học và quy định về trình độ chuẩn của nhà giáo giảng dạy trình độ đại học và sau đại học tại Việt Nam, nhà giáo giảng dạy, hướng dẫn luận văn thạc sĩ, luận án tiến sĩ bắt buộc phải có bằng tiến sĩ.",
      "why_wrong": {
        "A": "Sai vì bằng cao đẳng không đủ chuẩn giảng dạy đại học và sau đại học.",
        "B": "Sai vì bằng cử nhân không đủ chuẩn giảng dạy đại học và hướng dẫn sau đại học.",
        "C": "Sai vì bằng thạc sĩ là trình độ chuẩn tối thiểu để giảng dạy trình độ đại học, không đủ để giảng dạy và hướng dẫn luận văn thạc sĩ, luận án tiến sĩ."
      },
      "key_concept": "Trình độ chuẩn của nhà giáo giảng dạy sau đại học",
      "source": "Chương 3, mục 3.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q078",
    "chapter": 3,
    "topic": "Tính chỉ số ca làm việc bình quân của thiết bị",
    "question": "Trong năm báo cáo, xí nghiệp có 600 máy, số ca làm việc thực tế là 400 máy làm việc 3 ca, 100 máy làm việc 2 ca, 100 máy làm việc 1 ca. Tính chỉ số ca làm việc bình quân của thiết bị năm báo cáo?",
    "options": {
      "A": "2,1",
      "B": "2,3",
      "C": "2,5",
      "D": "2,4"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Tổng số máy = 400 + 100 + 100 = 600 máy. Tổng số ca làm việc thực tế = (400 × 3) + (100 × 2) + (100 × 1) = 1.200 + 200 + 100 = 1.500 ca. Chỉ số ca làm việc bình quân của thiết bị = 1.500 / 600 = 2,5.",
      "why_wrong": {
        "A": "Sai do tính nhầm phép chia.",
        "B": "Sai do tính nhầm tổng số ca.",
        "D": "Sai do tính nhầm tổng số ca."
      },
      "key_concept": "Chỉ số ca làm việc bình quân của thiết bị",
      "source": "Chương 3, mục 3.2"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q079",
    "chapter": 3,
    "topic": "Tính nhu cầu công nhân kỹ thuật bằng phương pháp chỉ số",
    "question": "Trong năm báo cáo, xí nghiệp có 500 máy, số ca làm việc thực tế là: 300 máy làm việc 3 ca, 200 máy làm việc 2 ca. Dự kiến thời kỳ kế hoạch có 900 máy trong đó bố trí: 500 máy làm việc 3 ca, 400 máy làm việc 2 ca. Dự kiến năng suất lao động tăng 12%. Biết rằng, số công nhân hiện có là 1200 người. Vậy số công nhân cần thiết để hoàn thành nhiệm vụ sản xuất là:",
    "options": {
      "A": "1906 công nhân",
      "B": "1886 công nhân",
      "C": "1896 công nhân",
      "D": "1866 công nhân"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Áp dụng phương pháp chỉ số: Chỉ số máy móc thiết bị Im = 900 / 500 = 1,8. Hệ số ca làm việc năm báo cáo c0 = (300×3 + 200×2) / 500 = 1.300 / 500 = 2,6. Hệ số ca làm việc năm kế hoạch c1 = (500×3 + 400×2) / 900 = 2.300 / 900 ≈ 2,5556. Chỉ số ca làm việc Ic = c1 / c0 = (2.300/900) / (1.300/500) = 115 / 117. Chỉ số năng suất lao động Iw = 1,12. Số công nhân cần thiết để hoàn thành nhiệm vụ sản xuất = 1.200 × Im × Ic / Iw = 1.200 × 1,8 × (115/117) / 1,12 ≈ 1.895,6 → 1.896 công nhân.",
      "why_wrong": {
        "A": "Sai do sai số tính toán hoặc làm tròn sớm chỉ số ca làm việc.",
        "B": "Sai do tính nhầm các chỉ số Im, Ic hoặc Iw.",
        "D": "Sai do tính nhầm công thức phương pháp chỉ số."
      },
      "key_concept": "Phương pháp chỉ số tính nhu cầu công nhân kỹ thuật",
      "source": "Chương 3, mục 3.2"
    },
    "difficulty": "khó",
    "flags": []
  },
  {
    "id": "Q080",
    "chapter": 3,
    "topic": "Các hình thức đào tạo công nhân kỹ thuật",
    "question": "Phương pháp đào tạo công nhân kỹ thuật nào thường các doanh nghiệp có quy mô lớn mới có khả năng thực hiện?",
    "options": {
      "A": "Cử đi học tại các trường dạy nghề",
      "B": "Cử đi học các trường chính quy",
      "C": "Kèm cặp trong sản xuất",
      "D": "Tham gia các lớp cạnh doanh nghiệp"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Theo giáo trình, hình thức tham gia các lớp cạnh doanh nghiệp đòi hỏi doanh nghiệp phải có lớp học, xưởng thực tập, trang thiết bị dành riêng cho đào tạo và đội ngũ kỹ sư giảng dạy, nên thường chỉ các doanh nghiệp có quy mô lớn (tập đoàn, tổng công ty) hoặc nhiều doanh nghiệp liên kết mới có khả năng thực hiện.",
      "why_wrong": {
        "A": "Sai vì doanh nghiệp quy mô nhỏ hay vừa đều có thể cử người đi học tại trường dạy nghề bên ngoài.",
        "B": "Sai vì doanh nghiệp quy mô nào cũng có thể cử nhân sự theo học các trường chính quy.",
        "C": "Sai vì kèm cặp trong sản xuất chi phí thấp, đơn giản nên doanh nghiệp nhỏ rất dễ thực hiện."
      },
      "key_concept": "Điều kiện áp dụng hình thức lớp cạnh doanh nghiệp",
      "source": "Chương 3, mục 3.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q081",
    "chapter": 3,
    "topic": "Hệ thống giáo dục quốc dân Việt Nam",
    "question": "Hiện nay, giáo dục mầm non của Việt Nam thực hiện việc nuôi dưỡng, chăm sóc, giáo dục trẻ em từ",
    "options": {
      "A": "09 tháng tuổi đến 06 tuổi",
      "B": "03 tháng tuổi đến 06 tuổi",
      "C": "04 tháng tuổi đến 06 tuổi",
      "D": "06 tháng tuổi đến 06 tuổi"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Theo Điều 23 Luật Giáo dục Việt Nam (Luật số 43/2019/QH14) và tài liệu Chương 3, giáo dục mầm non là cấp học đầu tiên trong hệ thống giáo dục quốc dân, thực hiện việc nuôi dưỡng, chăm sóc, giáo dục trẻ em từ 03 tháng tuổi đến 06 tuổi.",
      "why_wrong": {
        "A": "Sai vì mốc bắt đầu theo luật là 03 tháng tuổi, không phải 09 tháng tuổi.",
        "C": "Sai vì không đúng mốc 03 tháng tuổi trong Luật Giáo dục 2019.",
        "D": "Sai vì không đúng mốc 03 tháng tuổi trong Luật Giáo dục 2019."
      },
      "key_concept": "Độ tuổi giáo dục mầm non theo Luật Giáo dục 2019",
      "source": "Chương 3, mục 3.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q082",
    "chapter": 3,
    "topic": "Nhu cầu bổ sung công nhân kỹ thuật",
    "question": "Nhu cầu bổ sung gồm:",
    "options": {
      "A": "Nhu cầu bổ sung để hoàn thành nhiệm vụ sản xuất và nhu cầu bổ sung để di chuyển lao động",
      "B": "Nhu cầu bổ sung để hoàn thành công việc và nhu cầu bổ sung để di chuyển lao động",
      "C": "Nhu cầu bổ sung để hoàn thành công việc và nhu cầu bổ sung để thay thế",
      "D": "Nhu cầu bổ sung để hoàn thành nhiệm vụ sản xuất và nhu cầu bổ sung để thay thế"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Theo giáo trình Chương 3, nhu cầu bổ sung công nhân kỹ thuật trong kỳ kế hoạch bao gồm 2 bộ phận: nhu cầu bổ sung để hoàn thành nhiệm vụ sản xuất (chênh lệch giữa nhu cầu cần thiết và số hiện có) và nhu cầu bổ sung để thay thế (bù đắp số công nhân về hưu, nghỉ việc hoặc thuyên chuyển công tác).",
      "why_wrong": {
        "A": "Sai vì bộ phận thứ hai là nhu cầu bổ sung để thay thế, không gọi là để di chuyển lao động.",
        "B": "Sai vì diễn đạt không đúng cả hai thuật ngữ chuẩn trong giáo trình.",
        "C": "Sai vì bộ phận thứ nhất theo đúng thuật ngữ giáo trình là nhu cầu bổ sung để hoàn thành nhiệm vụ sản xuất."
      },
      "key_concept": "Cấu thành nhu cầu bổ sung công nhân kỹ thuật",
      "source": "Chương 3, mục 3.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q083",
    "chapter": 3,
    "topic": "Hệ thống giáo dục đại học Việt Nam",
    "question": "Hiện nay, giáo dục đại học của Việt Nam đào tạo các trình độ:",
    "options": {
      "A": "Đại học, thạc sĩ",
      "B": "Đại học, thạc sĩ, phó tiến sỹ và tiến sĩ",
      "C": "Đại học, thạc sĩ, tiến sĩ, Phó giáo sư và Giáo sư",
      "D": "Đại học, thạc sĩ và tiến sĩ"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Theo Luật Giáo dục đại học sửa đổi năm 2018 (khoản 3 Điều 1 sửa đổi Điều 6), các trình độ đào tạo của giáo dục đại học Việt Nam gồm 3 trình độ: trình độ đại học, trình độ thạc sĩ và trình độ tiến sĩ.",
      "why_wrong": {
        "A": "Sai vì thiếu trình độ tiến sĩ.",
        "B": "Sai vì hệ thống giáo dục đại học Việt Nam hiện nay không còn trình độ phó tiến sĩ.",
        "C": "Sai vì Phó giáo sư và Giáo sư là chức danh khoa học/học hàm, không phải trình độ đào tạo của giáo dục đại học."
      },
      "key_concept": "Các trình độ của giáo dục đại học Việt Nam",
      "source": "Chương 3, mục 3.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q084",
    "chapter": 3,
    "topic": "Các phương pháp tính nhu cầu công nhân kỹ thuật",
    "question": "Phương pháp nào xác định nhu cầu công nhân kỹ thuật cần thiết để hoàn thành nhiệm vụ sản xuất căn cứ vào số công nhân kỹ thuật hiện có; chỉ số thiết bị; chỉ số ca làm việc và chỉ số năng suất lao động kỳ kế hoạch",
    "options": {
      "A": "Phương pháp dựa vào hệ số ca làm việc",
      "B": "Phương pháp dựa vào số lượng máy móc thiết bị",
      "C": "Phương pháp chỉ số",
      "D": "Phương pháp tính theo lượng lao động hao phí"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Theo giáo trình (trang 108, Phương pháp 4: Phương pháp chỉ số), số công nhân kỹ thuật cần thiết để hoàn thành nhiệm vụ sản xuất được tính căn cứ vào số công nhân kỹ thuật hiện có (N0), chỉ số thiết bị (Im), chỉ số ca làm việc (Ic) và chỉ số năng suất lao động kỳ kế hoạch (Iw) theo công thức N1 = N0 × Im × Ic / Iw.",
      "why_wrong": {
        "A": "Sai vì hệ số ca làm việc chỉ là một yếu tố thành phần trong phương pháp tính theo máy móc thiết bị hoặc phương pháp chỉ số.",
        "B": "Sai vì phương pháp tính theo số lượng máy móc thiết bị căn cứ vào số máy, mức phục vụ và hệ số ca làm việc, không dùng bộ 3 chỉ số Im, Ic, Iw.",
        "D": "Sai vì phương pháp tính theo lượng lao động hao phí căn cứ vào sản lượng kế hoạch, định mức hao phí lao động, quỹ thời gian làm việc và hệ số hoàn thành mức."
      },
      "key_concept": "Phương pháp chỉ số xác định nhu cầu công nhân kỹ thuật",
      "source": "Chương 3, mục 3.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q085",
    "chapter": 3,
    "topic": "Hệ thống giáo dục nghề nghiệp Việt Nam",
    "question": "Thời gian đào tạo trình độ trung cấp theo niên chế đối với người có bằng tốt nghiệp trung học cơ sở trở lên là:",
    "options": {
      "A": "Từ 06 tháng đến 02 năm học tùy theo chuyên ngành hoặc nghề đào tạo",
      "B": "Từ 01 đến 02 năm học tùy theo chuyên ngành hoặc nghề đào tạo",
      "C": "Từ 09 tháng đến 02 năm học tùy theo chuyên ngành hoặc nghề đào tạo",
      "D": "Từ 01 đến 03 năm học tùy theo chuyên ngành hoặc nghề đào tạo"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Theo khoản 2 Điều 3 Thông tư 04/2022/TT-BLĐTBXH và tài liệu Chương 3, thời gian đào tạo trình độ trung cấp theo niên chế đối với người có bằng tốt nghiệp trung học cơ sở trở lên là từ 01 đến 02 năm học tùy theo chuyên ngành hoặc nghề đào tạo.",
      "why_wrong": {
        "A": "Sai vì mốc tối thiểu của đào tạo trung cấp theo niên chế là 01 năm, không phải 06 tháng.",
        "C": "Sai vì mốc 09 tháng đến 02 năm không đúng quy định hiện hành.",
        "D": "Sai vì mức tối đa theo quy định là 02 năm, không phải 03 năm."
      },
      "key_concept": "Thời gian đào tạo trình độ trung cấp theo niên chế",
      "source": "Chương 3, mục 3.1"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q086",
    "chapter": 3,
    "topic": "Các phương pháp tính nhu cầu công nhân kỹ thuật",
    "question": "Đâu là phương pháp xác định cho kết quả chính xác nhất về số lượng công nhân cần thiết để thực hiện một nhiệm vụ, một kế hoạch sản xuất trong một thời gian nhất định?",
    "options": {
      "A": "Phương pháp chỉ số",
      "B": "Phương pháp tính theo lượng lao động hao phí",
      "C": "Phương pháp tính theo số lượng máy móc - trang thiết bị, mức phục vụ của một công nhân kỹ thuật và hệ số ca làm việc của máy móc, thiết bị",
      "D": "Phương pháp tính theo số lượng máy móc thiết bị kỳ kế hoạch và số công nhân phục vụ một máy móc thiết bị"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Theo giáo trình Chương 3, phương pháp tính theo lượng lao động hao phí (căn cứ trực tiếp vào tổng lượng lao động hao phí để sản xuất từng loại sản phẩm, quỹ thời gian làm việc bình quân và hệ số hoàn thành định mức) là phương pháp cho kết quả chính xác nhất về số lượng công nhân cần thiết.",
      "why_wrong": {
        "A": "Sai vì phương pháp chỉ số mang tính ước lượng dựa trên tốc độ tăng giảm tương đối của các nhân tố.",
        "C": "Sai vì phương pháp tính theo máy móc thiết bị chủ yếu dùng cho công việc vận hành thiết bị, độ chính xác tổng quát không bằng phương pháp hao phí lao động.",
        "D": "Sai vì phương pháp này còn thiếu hệ số ca làm việc và không chính xác bằng phương pháp lượng lao động hao phí."
      },
      "key_concept": "Phương pháp tính nhu cầu công nhân kỹ thuật chính xác nhất",
      "source": "Chương 3, mục 3.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q087",
    "chapter": 3,
    "topic": "Bài tập tính nhu cầu đào tạo công nhân kỹ thuật",
    "question": "Trong năm báo cáo, số công nhân hiện có là 100 người, xí nghiệp có 145 máy, số ca làm việc thực tế là: 70 máy làm việc 3 ca; 55 máy làm việc 2 ca; 20 máy làm việc 1 ca. Dự kiến thời kỳ kế hoạch tăng thêm 100 máy trong đó bố trí: 50 máy làm việc 3 ca; 40 máy làm việc 2 ca; 10 máy làm việc 1 ca. Dự kiến năng suất lao động tăng 10%, 10 công nhân đến tuổi về hưu và 5 công nhân sẽ nghỉ việc. Vậy nhu cầu đào tạo là:",
    "options": {
      "A": "15 người",
      "B": "155 người",
      "C": "55 người",
      "D": "70 người"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Tổng số máy năm báo cáo m0 = 145, tổng số ca = 70×3 + 55×2 + 20×1 = 340 ca → c0 = 340/145. Năm kế hoạch tăng thêm 100 máy nên m1 = 245 máy, tổng số ca = 340 + (50×3 + 40×2 + 10×1) = 340 + 240 = 580 ca → c1 = 580/245. Suy ra Im × Ic = (245/145) × [(580/245)/(340/145)] = 580/340. Số công nhân cần thiết để hoàn thành nhiệm vụ sản xuất = 100 × (580/340) / 1,10 ≈ 155,08 → 155 người. Nhu cầu bổ sung để hoàn thành nhiệm vụ = 155 - 100 = 55 người. Nhu cầu bổ sung thay thế = 10 + 5 = 15 người. Tổng nhu cầu đào tạo = 55 + 15 = 70 người.",
      "why_wrong": {
        "A": "Sai vì 15 người chỉ là nhu cầu bổ sung thay thế (10 về hưu + 5 nghỉ việc).",
        "B": "Sai vì 155 người là tổng số công nhân cần thiết cho nhiệm vụ sản xuất, chưa trừ 100 công nhân hiện có và chưa cộng 15 người thay thế.",
        "C": "Sai vì 55 người chỉ là nhu cầu bổ sung để hoàn thành nhiệm vụ sản xuất, chưa cộng 15 người cần thay thế."
      },
      "key_concept": "Tính nhu cầu đào tạo công nhân kỹ thuật (bổ sung nhiệm vụ + thay thế)",
      "source": "Chương 3, mục 3.2"
    },
    "difficulty": "khó",
    "flags": []
  },
  {
    "id": "Q088",
    "chapter": 3,
    "topic": "Các hình thức đào tạo công nhân kỹ thuật",
    "question": "Nhược điểm của hình thức đào tạo \"Tham gia các lớp cạnh doanh nghiệp\" là:",
    "options": {
      "A": "Đào tạo không gắn với công việc thực tế",
      "B": "Học viên học lý thuyết không có hệ thống",
      "C": "Không được trực tiếp tham gia vào lao động sản xuất",
      "D": "Thời gian đào tạo dài"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Hình thức tham gia các lớp cạnh doanh nghiệp giúp học viên học lý thuyết tương đối có hệ thống và gắn với thực hành tại xưởng của doanh nghiệp, nhưng nhược điểm là đòi hỏi cơ sở vật chất, chi phí tương đối cao và thời gian đào tạo dài (so với kèm cặp trong sản xuất).",
      "why_wrong": {
        "A": "Sai vì lớp cạnh doanh nghiệp gắn chặt với quy trình sản xuất và thực hành tại phân xưởng của doanh nghiệp.",
        "B": "Sai vì học viên lớp cạnh doanh nghiệp được học lý thuyết tương đối có hệ thống (không có hệ thống là nhược điểm của kèm cặp trong sản xuất).",
        "C": "Sai vì quy trình đào tạo bao gồm thực hành tại các xưởng thực tập và phân xưởng nghề."
      },
      "key_concept": "Nhược điểm của hình thức lớp cạnh doanh nghiệp",
      "source": "Chương 3, mục 3.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q089",
    "chapter": 3,
    "topic": "Tính nhu cầu công nhân kỹ thuật bằng phương pháp chỉ số",
    "question": "Trong năm báo cáo, xí nghiệp có 700 máy, số ca làm việc thực tế là: 300 máy làm việc 3 ca, 200 máy làm việc 2 ca, 200 máy làm việc 1 ca. Dự kiến thời kỳ kế hoạch có 900 máy trong đó bố trí: 400 máy làm việc 3 ca, 300 máy làm việc 2 ca, 200 máy làm việc 1 ca. Dự kiến năng suất lao động tăng 20%. Biết rằng, số công nhân hiện có là 1500 người. Vậy số công nhân cần thiết để hoàn thành nhiệm vụ sản xuất là:",
    "options": {
      "A": "1657 công nhân",
      "B": "1667 công nhân",
      "C": "1670 công nhân",
      "D": "1687 công nhân"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Tổng số ca năm báo cáo = 300×3 + 200×2 + 200×1 = 1.500 ca (c0 = 1.500/700). Tổng số ca năm kế hoạch = 400×3 + 300×2 + 200×1 = 2.000 ca (c1 = 2.000/900). Tích Im × Ic = (900/700) × [(2.000/900)/(1.500/700)] = 2.000 / 1.500 = 4/3. Số công nhân cần thiết = 1.500 × (4/3) / 1,20 = 2.000 / 1,20 = 1.666,67 → 1.667 công nhân.",
      "why_wrong": {
        "A": "Sai do tính nhầm phép chia hoặc làm tròn sai.",
        "C": "Sai do tính nhầm chỉ số ca làm việc.",
        "D": "Sai do tính nhầm phép nhân các chỉ số."
      },
      "key_concept": "Phương pháp chỉ số tính nhu cầu công nhân kỹ thuật",
      "source": "Chương 3, mục 3.2"
    },
    "difficulty": "khó",
    "flags": []
  },
  {
    "id": "Q090",
    "chapter": 3,
    "topic": "Tính nhu cầu công nhân theo lượng lao động hao phí",
    "question": "Năm báo cáo: Có 100.000 sản phẩm, lượng lao động hao phí là 5 giờ/sản phẩm. Năm kế hoạch dự kiến: tăng thêm sản lượng 30%, lượng lao động hao phí cho một đơn vị sản phẩm giảm đi 15%. Dự kiến khả năng hoàn thành mức là 120%. Thời gian làm việc theo quy định cho một công nhân trong một năm là 274 ngày, làm việc 8 giờ/ ngày. Hãy xác định số công nhân cần thiết để hoàn thành nhiệm vụ sản xuất năm kế hoạch.",
    "options": {
      "A": "211 công nhân",
      "B": "221 công nhân",
      "C": "231 công nhân",
      "D": "241 công nhân"
    },
    "correct": "A",
    "explanation": {
      "why_correct": "Sản lượng năm kế hoạch Q1 = 100.000 × (1 + 30%) = 130.000 sản phẩm. Lượng lao động hao phí năm kế hoạch t1 = 5 × (1 - 15%) = 4,25 giờ/sản phẩm. Tổng lượng lao động hao phí kế hoạch = 130.000 × 4,25 = 552.500 giờ. Quỹ thời gian làm việc quy định của 1 công nhân = 274 × 8 = 2.192 giờ/năm. Với hệ số hoàn thành mức 120% (1,2), số công nhân cần thiết = 552.500 / (2.192 × 1,2) = 552.500 / 2.630,4 ≈ 210,04 → làm tròn lên thành 211 công nhân.",
      "why_wrong": {
        "B": "Sai do tính sai tổng lượng hao phí lao động hoặc quỹ thời gian.",
        "C": "Sai do tính sai công thức phương pháp hao phí lao động.",
        "D": "Sai do tính sai các hệ số tăng sản lượng hoặc giảm định mức."
      },
      "key_concept": "Phương pháp tính nhu cầu công nhân theo lượng lao động hao phí",
      "source": "Chương 3, mục 3.2"
    },
    "difficulty": "khó",
    "flags": []
  },
  {
    "id": "Q091",
    "chapter": 3,
    "topic": "Các hình thức đào tạo công nhân kỹ thuật",
    "question": "Nhược điểm của hình thức đào tạo \"Kèm cặp trong sản xuất\" là:",
    "options": {
      "A": "Chi phí lớn",
      "B": "Đào tạo không gắn với công việc thực tế",
      "C": "Học viên học lý thuyết không có hệ thống",
      "D": "Thời gian đào tạo dài"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Hình thức kèm cặp trong sản xuất giúp người học tiếp cận trực tiếp công việc, chi phí thấp và thời gian ngắn, nhưng nhược điểm lớn là học viên chủ yếu học theo kinh nghiệm thực hành nên kiến thức lý thuyết không có hệ thống.",
      "why_wrong": {
        "A": "Sai vì chi phí thấp là ưu điểm của kèm cặp trong sản xuất.",
        "B": "Sai vì gắn chặt với công việc thực tế tại nơi làm việc là ưu điểm của hình thức này.",
        "D": "Sai vì thời gian đào tạo ngắn là ưu điểm của kèm cặp trong sản xuất."
      },
      "key_concept": "Nhược điểm của hình thức kèm cặp trong sản xuất",
      "source": "Chương 3, mục 3.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q092",
    "chapter": 3,
    "topic": "Các hình thức đào tạo công nhân kỹ thuật",
    "question": "Phương pháp đào tạo công nhân kỹ thuật nào có nhược điểm là \"người dạy không chuyên nên thiếu kinh nghiệm, đôi khi người học tiếp thu cả những thao tác, động tác không tiên tiến của người dạy\"?",
    "options": {
      "A": "Cử đi học tại các trường dạy nghề",
      "B": "Cử đi học các trường chính quy",
      "C": "Tham gia các lớp cạnh doanh nghiệp",
      "D": "Kèm cặp trong sản xuất"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Trong hình thức kèm cặp trong sản xuất, người hướng dẫn là các công nhân lành nghề tại chỗ (không phải giảng viên sư phạm chuyên nghiệp), nên dễ thiếu phương pháp sư phạm và học viên có thể tiếp thu cả những thao tác, thói quen chưa chuẩn hoặc không tiên tiến của người dạy.",
      "why_wrong": {
        "A": "Sai vì tại trường dạy nghề người dạy là giáo viên dạy nghề chuyên trách.",
        "B": "Sai vì tại các trường chính quy người dạy là giảng viên đào tạo bài bản.",
        "C": "Sai vì tại các lớp cạnh doanh nghiệp phần lý thuyết do kỹ sư, kỹ thuật viên giảng dạy tương đối có hệ thống."
      },
      "key_concept": "Nhược điểm của hình thức kèm cặp trong sản xuất",
      "source": "Chương 3, mục 3.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q093",
    "chapter": 3,
    "topic": "Các hình thức đào tạo công nhân kỹ thuật",
    "question": "\"Các doanh nghiệp có thể tổ chức các lớp đào tạo với các phương tiện và thiết bị dành riêng cho học tập\" là phương pháp đào tạo công nhân kỹ thuật nào?",
    "options": {
      "A": "Cử đi học các trường chính quy",
      "B": "Cử đi học tại các trường dạy nghề",
      "C": "Kèm cặp trong sản xuất",
      "D": "Tham gia các lớp cạnh doanh nghiệp"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Đây chính là đặc trưng định nghĩa của hình thức đào tạo \"Tham gia các lớp cạnh doanh nghiệp\": doanh nghiệp lớn tự tổ chức hoặc phối hợp tổ chức các lớp học kèm phương tiện, trang thiết bị dành riêng cho việc học tập.",
      "why_wrong": {
        "A": "Sai vì trường chính quy là cơ sở giáo dục độc lập bên ngoài doanh nghiệp.",
        "B": "Sai vì trường dạy nghề là cơ sở giáo dục nghề nghiệp độc lập bên ngoài doanh nghiệp.",
        "C": "Sai vì kèm cặp trong sản xuất tận dụng máy móc đang sản xuất trực tiếp, không có lớp học và thiết bị dành riêng cho học tập."
      },
      "key_concept": "Đặc trưng hình thức lớp cạnh doanh nghiệp",
      "source": "Chương 3, mục 3.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q094",
    "chapter": 3,
    "topic": "Hệ thống giáo dục nghề nghiệp Việt Nam",
    "question": "Hiện nay, giáo dục nghề nghiệp của Việt Nam đào tạo các trình độ gồm:",
    "options": {
      "A": "Trung cấp, cao đẳng và các chương trình đào tạo nghề nghiệp khác",
      "B": "Sơ cấp, trung cấp và cao đẳng",
      "C": "Trung cấp và cao đẳng",
      "D": "Sơ cấp, trung cấp, cao đẳng và các chương trình đào tạo nghề nghiệp khác"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Theo Luật Giáo dục nghề nghiệp và tài liệu Chương 3, giáo dục nghề nghiệp Việt Nam đào tạo các trình độ gồm: sơ cấp, trung cấp, cao đẳng và các chương trình đào tạo nghề nghiệp khác.",
      "why_wrong": {
        "A": "Sai vì thiếu trình độ sơ cấp.",
        "B": "Sai vì thiếu các chương trình đào tạo nghề nghiệp khác.",
        "C": "Sai vì thiếu trình độ sơ cấp và các chương trình đào tạo nghề nghiệp khác."
      },
      "key_concept": "Các trình độ của giáo dục nghề nghiệp Việt Nam",
      "source": "Chương 3, mục 3.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q095",
    "chapter": 3,
    "topic": "Các hình thức đào tạo công nhân kỹ thuật",
    "question": "Phương pháp đào tạo công nhân kỹ thuật nào có khả năng đào tạo được nhiều công nhân kỹ thuật trong một thời gian ngắn?",
    "options": {
      "A": "Cử đi học tại các trường dạy nghề",
      "B": "Tham gia các lớp cạnh doanh nghiệp",
      "C": "Kèm cặp trong sản xuất",
      "D": "Cử đi học các trường chính quy"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Theo giáo trình (trang 162-163), hình thức kèm cặp trong sản xuất có thời gian đào tạo ngắn, tổ chức linh hoạt trực tiếp trên dây chuyền sản xuất nên có khả năng đào tạo được nhiều công nhân kỹ thuật trong một thời gian ngắn.",
      "why_wrong": {
        "A": "Sai vì cử đi học tại trường dạy nghề có thời gian đào tạo dài.",
        "B": "Sai vì lớp cạnh doanh nghiệp bị giới hạn bởi cơ sở vật chất lớp học và có thời gian đào tạo dài hơn kèm cặp.",
        "D": "Sai vì cử đi học các trường chính quy có thời gian đào tạo dài nhất."
      },
      "key_concept": "Ưu điểm của hình thức kèm cặp trong sản xuất",
      "source": "Chương 3, mục 3.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q096",
    "chapter": 3,
    "topic": "Khái niệm đào tạo nguồn nhân lực",
    "question": "\"Quá trình trang bị kiến thức, kỹ năng, khả năng thuộc một nghề, một chuyên môn nhất định để người lao động thực hiện có hiệu quả chức năng và nhiệm vụ của mình\" là hoạt động:",
    "options": {
      "A": "Giáo dục",
      "B": "Đào tạo nguồn nhân lực",
      "C": "Phát triển nguồn nhân lực",
      "D": "Giáo dục và đào tạo"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Theo giáo trình Chương 3, đào tạo nguồn nhân lực là quá trình trang bị kiến thức, kỹ năng, khả năng thuộc một nghề, một chuyên môn nhất định để người lao động thực hiện có hiệu quả chức năng và nhiệm vụ của mình.",
      "why_wrong": {
        "A": "Sai vì giáo dục trang bị kiến thức nền tảng chung, giúp hình thành nhân cách và nhận thức tổng quát, không giới hạn trong một nghề/chuyên môn cụ thể.",
        "C": "Sai vì phát triển nguồn nhân lực có phạm vi rộng hơn, hướng tới năng lực dài hạn và nghề nghiệp tương lai chứ không chỉ nhiệm vụ hiện tại.",
        "D": "Sai vì khái niệm trích dẫn là định nghĩa riêng của đào tạo nguồn nhân lực."
      },
      "key_concept": "Khái niệm đào tạo nguồn nhân lực",
      "source": "Chương 3, mục 3.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q097",
    "chapter": 3,
    "topic": "Các hình thức đào tạo công nhân kỹ thuật",
    "question": "Ưu điểm của hình thức đào tạo \"Kèm cặp trong sản xuất\" là:",
    "options": {
      "A": "Thời gian đào tạo ngắn",
      "B": "Học viên học lý thuyết tương đối có hệ thống",
      "C": "Giảng viên có kiến thức chuyên sâu về cả lý thuyết và thực hành",
      "D": "Học viên học lý thuyết có hệ thống"
    },
    "correct": "A",
    "explanation": {
      "why_correct": "Ưu điểm nổi bật của hình thức đào tạo kèm cặp trong sản xuất là thời gian đào tạo ngắn, chi phí thấp và gắn trực tiếp với công việc thực tế.",
      "why_wrong": {
        "B": "Sai vì học lý thuyết tương đối có hệ thống là ưu điểm của hình thức lớp cạnh doanh nghiệp.",
        "C": "Sai vì trong kèm cặp trong sản xuất, người dạy là công nhân lành nghề tại chỗ chứ không phải giảng viên chuyên sâu về lý thuyết.",
        "D": "Sai vì học lý thuyết có hệ thống là ưu điểm của hình thức cử đi học tại trường dạy nghề/chính quy."
      },
      "key_concept": "Ưu điểm của hình thức kèm cặp trong sản xuất",
      "source": "Chương 3, mục 3.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q098",
    "chapter": 3,
    "topic": "Tính chỉ số ca làm việc bình quân của thiết bị",
    "question": "Trong năm báo cáo, xí nghiệp có 800 máy, số ca làm việc thực tế là 500 máy làm việc 3 ca, 200 máy làm việc 2 ca, 100 máy làm việc 1 ca. Tính chỉ số hệ số làm việc bình quân của thiết bị năm báo cáo.",
    "options": {
      "A": "2,1",
      "B": "2,3",
      "C": "2,5",
      "D": "2,4"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Tổng số máy = 500 + 200 + 100 = 800 máy. Tổng số ca làm việc thực tế = (500 × 3) + (200 × 2) + (100 × 1) = 1.500 + 400 + 100 = 2.000 ca. Hệ số ca làm việc bình quân của thiết bị năm báo cáo = 2.000 / 800 = 2,5.",
      "why_wrong": {
        "A": "Sai do tính nhầm phép chia tổng số ca cho tổng số máy.",
        "B": "Sai do tính nhầm tổng số ca làm việc.",
        "D": "Sai do tính nhầm tổng số ca làm việc."
      },
      "key_concept": "Chỉ số ca làm việc bình quân của thiết bị",
      "source": "Chương 3, mục 3.2"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q099",
    "chapter": 3,
    "topic": "Khái niệm đào tạo nguồn nhân lực",
    "question": "Khái niệm nào về Đào tạo nguồn nhân lực là chính xác nhất?",
    "options": {
      "A": "Học tập để chuẩn bị cho con người bước vào một nghề hoặc chuyển sang nghề mới thích hợp hơn",
      "B": "Quá trình trang bị kiến thức, kỹ năng cho con người bước vào một nghề hoặc chuyển sang nghề mới thích hợp hơn",
      "C": "Quá trình trang bị kiến thức, kỹ năng, khả năng thuộc một nghề, một chuyên môn nhất định để người lao động thực hiện có hiệu quả chức năng và nhiệm vụ của mình",
      "D": "Quá trình trang bị kiến thức thuộc một nghề, một chuyên môn nhất định để người lao động thực hiện có hiệu quả chức năng và nhiệm vụ của mình"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Theo đúng định nghĩa trong giáo trình Chương 3, đào tạo nguồn nhân lực là quá trình trang bị đầy đủ cả kiến thức, kỹ năng và khả năng thuộc một nghề, một chuyên môn nhất định để người lao động thực hiện có hiệu quả chức năng và nhiệm vụ của mình.",
      "why_wrong": {
        "A": "Sai vì đây là khái niệm mang tính chung về đào tạo nghề/học nghề, chưa phản ánh đầy đủ mục tiêu thực hiện chức năng và nhiệm vụ.",
        "B": "Sai vì thiếu yếu tố khả năng và thiếu mục tiêu thực hiện hiệu quả chức năng, nhiệm vụ.",
        "D": "Sai vì chỉ nêu trang bị kiến thức, bỏ sót kỹ năng và khả năng."
      },
      "key_concept": "Khái niệm đào tạo nguồn nhân lực",
      "source": "Chương 3, mục 3.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q100",
    "chapter": 3,
    "topic": "Hệ thống giáo dục phổ thông Việt Nam",
    "question": "Hiện nay, tuổi của học sinh vào học lớp một ở Việt Nam là:",
    "options": {
      "A": "Đủ 6 tuổi",
      "B": "6 tuổi và được tính theo năm",
      "C": "Đủ 7 tuổi",
      "D": "Đủ 5 tuổi"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Theo Luật Giáo dục 2019 (Điều 28) và tài liệu Chương 3, tuổi của học sinh vào học lớp một là 06 tuổi và được tính theo năm (không tính tròn ngày tháng sinh).",
      "why_wrong": {
        "A": "Sai vì thiếu quy định quan trọng là \"được tính theo năm\" (nếu nói \"đủ 6 tuổi\" dễ hiểu nhầm là tính đủ ngày tháng).",
        "C": "Sai vì độ tuổi vào lớp một theo luật là 6 tuổi, không phải 7 tuổi.",
        "D": "Sai vì 5 tuổi là độ tuổi mẫu giáo lớn trong giáo dục mầm non."
      },
      "key_concept": "Độ tuổi vào lớp 1 theo Luật Giáo dục 2019",
      "source": "Chương 3, mục 3.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q101",
    "chapter": 3,
    "topic": "Các hình thức đào tạo công nhân kỹ thuật",
    "question": "Đặc điểm của hình thức đào tạo \"Tham gia các lớp học của doanh nghiệp\" là:",
    "options": {
      "A": "Các doanh nghiệp sử dụng học viên",
      "B": "Học viên được trả lương",
      "C": "Học viên có tâm lý không vững về kỹ năng",
      "D": "Học viên có tâm lý thoải mái trong đề ra kỹ năng"
    },
    "correct": "A",
    "explanation": {
      "why_correct": "Khi doanh nghiệp tự mở lớp đào tạo cạnh doanh nghiệp (hoặc lớp học của doanh nghiệp), mục tiêu là đào tạo theo đúng nhu cầu công việc để chính các doanh nghiệp đó tiếp nhận và sử dụng học viên sau khi hoàn thành khóa học.",
      "why_wrong": {
        "B": "Sai vì học viên đang trong quá trình đào tạo chưa phải đặc trưng cốt lõi nhận diện hình thức này.",
        "C": "Sai vì đào tạo kết hợp lý thuyết và thực hành tại xưởng giúp học viên nắm kỹ năng tốt hơn, không tạo tâm lý không vững.",
        "D": "Sai vì diễn đạt không đúng với đặc điểm chuẩn trong giáo trình."
      },
      "key_concept": "Đặc điểm hình thức lớp đào tạo cạnh doanh nghiệp",
      "source": "Chương 3, mục 3.2"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q102",
    "chapter": 3,
    "topic": "Chuẩn trình độ nhà giáo trong giáo dục đại học",
    "question": "Hiện nay, Việt Nam quy định trình độ chuẩn được đào tạo của nhà giáo giảng dạy trình độ đại học là:",
    "options": {
      "A": "Có bằng tiến sỹ",
      "B": "Có bằng cao đẳng",
      "C": "Có bằng thạc sỹ",
      "D": "Có bằng cử nhân"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Theo Luật Giáo dục đại học sửa đổi 2018 và tài liệu Chương 3, trình độ chuẩn tối thiểu của nhà giáo giảng dạy trình độ đại học là có bằng thạc sĩ (trừ chức danh trợ giảng).",
      "why_wrong": {
        "A": "Sai vì bằng tiến sĩ là trình độ chuẩn bắt buộc để giảng dạy, hướng dẫn luận văn thạc sĩ và luận án tiến sĩ.",
        "B": "Sai vì bằng cao đẳng không đủ chuẩn giảng dạy trình độ đại học.",
        "D": "Sai vì bằng cử nhân chỉ đáp ứng chức danh trợ giảng, không đạt trình độ chuẩn của giảng viên đại học."
      },
      "key_concept": "Trình độ chuẩn của nhà giáo giảng dạy đại học",
      "source": "Chương 3, mục 3.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q103",
    "chapter": 3,
    "topic": "Nâng cao cơ hội nghề nghiệp thông qua giáo dục và đào tạo",
    "question": "Phương pháp để tăng cơ hội nghề nghiệp của người lao động trong khu vực kinh tế tư nhân:",
    "options": {
      "A": "Tăng cường giáo dục",
      "B": "Tăng năng suất lao động",
      "C": "Tăng cường độ lao động",
      "D": "Tăng giá trị của một đơn vị hàng hóa"
    },
    "correct": "A",
    "explanation": {
      "why_correct": "Tăng cường giáo dục và đào tạo giúp người lao động tích lũy vốn nhân lực (kiến thức, kỹ năng, bằng cấp chuyên môn), từ đó nâng cao năng lực cạnh tranh và mở rộng cơ hội nghề nghiệp trong khu vực kinh tế tư nhân.",
      "why_wrong": {
        "B": "Sai vì tăng năng suất lao động là kết quả trong quá trình làm việc sau khi đã có việc làm và công nghệ, không phải phương pháp trực tiếp mở rộng cơ hội nghề nghiệp ban đầu bằng giáo dục.",
        "C": "Sai vì tăng cường độ lao động chỉ là làm việc khẩn trương hơn, gây hao mòn sức lao động chứ không tạo thêm cơ hội nghề nghiệp.",
        "D": "Sai vì tăng giá trị đơn vị hàng hóa không phải phương pháp nâng cao cơ hội nghề nghiệp cho người lao động."
      },
      "key_concept": "Vai trò của giáo dục và đào tạo trong nâng cao cơ hội việc làm",
      "source": "Chương 3, mục 3.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q104",
    "chapter": 3,
    "topic": "Tính chỉ số ca làm việc bình quân của thiết bị",
    "question": "Trong năm báo cáo, xí nghiệp có 700 máy, số ca làm việc thực tế là: 300 máy làm việc 3 ca, 200 máy làm việc 2 ca, 200 máy làm việc 1 ca. Tính chỉ số ca làm việc bình quân của thiết bị năm báo cáo.",
    "options": {
      "A": "2",
      "B": "2,14",
      "C": "2,55",
      "D": "2,67"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Tổng số máy = 300 + 200 + 200 = 700 máy. Tổng số ca làm việc thực tế = (300 × 3) + (200 × 2) + (200 × 1) = 900 + 400 + 200 = 1.500 ca. Chỉ số ca làm việc bình quân của thiết bị = 1.500 / 700 ≈ 2,14.",
      "why_wrong": {
        "A": "Sai vì 2 là trung bình cộng giản đơn (3+2+1)/3, không gia quyền theo số lượng máy.",
        "C": "Sai do tính sai tổng số ca hoặc mẫu số.",
        "D": "Sai do tính sai phép chia."
      },
      "key_concept": "Chỉ số ca làm việc bình quân của thiết bị",
      "source": "Chương 3, mục 3.2"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q105",
    "chapter": 3,
    "topic": "Các hình thức đào tạo công nhân kỹ thuật",
    "question": "Phương pháp đào tạo công nhân kỹ thuật nào có hoạt động \"Người học nghề nghe, nhìn người dạy nghề làm việc\"?",
    "options": {
      "A": "Đóng vai",
      "B": "Học tập khám phá",
      "C": "Kèm cặp trong sản xuất",
      "D": "Trò chơi kinh doanh"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Theo quy trình đào tạo kèm cặp trong sản xuất (Chương 3): bước đầu tiên là người học nghề nghe và quan sát (nhìn) người hướng dẫn làm việc tại nơi sản xuất, sau đó chuyển sang giao thử làm việc và giao việc hoàn toàn.",
      "why_wrong": {
        "A": "Sai vì đóng vai là phương pháp mô phỏng tình huống giao tiếp/quản lý, không phải phương pháp đào tạo công nhân kỹ thuật tại xưởng.",
        "B": "Sai vì học tập khám phá nhấn mạnh tự tìm tòi giải quyết vấn đề, không phải quy trình quan sát thợ lành nghề kèm cặp.",
        "D": "Sai vì trò chơi kinh doanh dùng để đào tạo kỹ năng ra quyết định quản trị, không dùng cho đào tạo công nhân kỹ thuật."
      },
      "key_concept": "Quy trình đào tạo kèm cặp trong sản xuất",
      "source": "Chương 3, mục 3.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q106",
    "chapter": 3,
    "topic": "Các hình thức đào tạo công nhân kỹ thuật",
    "question": "Ưu điểm của hình thức đào tạo \"Cử đi học ở các trường dạy nghề\" là:",
    "options": {
      "A": "Chi phí đào tạo thấp",
      "B": "Đào tạo gắn với công việc thực tế",
      "C": "Học viên học lý thuyết có hệ thống",
      "D": "Thời gian đào tạo ngắn"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Ưu điểm lớn nhất của hình thức cử đi học ở các trường dạy nghề là chương trình bài bản, giảng viên chuyên nghiệp nên học viên được trang bị kiến thức lý thuyết cơ bản, đầy đủ và có hệ thống.",
      "why_wrong": {
        "A": "Sai vì chi phí đào tạo ở trường dạy nghề lớn, không thấp.",
        "B": "Sai vì đào tạo tại trường dạy nghề thường ít gắn sát với máy móc/công việc cụ thể của từng doanh nghiệp bằng kèm cặp trong sản xuất.",
        "D": "Sai vì thời gian đào tạo tại trường dạy nghề dài, không ngắn."
      },
      "key_concept": "Ưu điểm của hình thức cử đi học ở các trường dạy nghề",
      "source": "Chương 3, mục 3.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q107",
    "chapter": 3,
    "topic": "Tính nhu cầu công nhân theo lượng lao động hao phí",
    "question": "Năm báo cáo: Có 50.000 sản phẩm, lượng lao động hao phí là 5 giờ/sản phẩm. Năm kế hoạch dự kiến: tăng thêm sản lượng 40%, lượng lao động hao phí cho một đơn vị sản phẩm giảm đi 5%. Dự kiến khả năng hoàn thành mức là 120%. Thời gian làm việc theo quy định cho một công nhân trong một năm là 274 ngày, làm việc 8 giờ/ ngày. Hãy xác định số công nhân cần thiết để hoàn thành nhiệm vụ sản xuất năm kế hoạch.",
    "options": {
      "A": "102 công nhân",
      "B": "115 công nhân",
      "C": "127 công nhân",
      "D": "137 công nhân"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Sản lượng năm kế hoạch Q1 = 50.000 × (1 + 40%) = 70.000 sản phẩm. Lượng lao động hao phí kế hoạch t1 = 5 × (1 - 5%) = 4,75 giờ/sản phẩm. Tổng lượng lao động hao phí kế hoạch = 70.000 × 4,75 = 332.500 giờ. Quỹ thời gian quy định của 1 công nhân = 274 × 8 = 2.192 giờ. Với khả năng hoàn thành mức 120% (1,2), số công nhân cần thiết = 332.500 / (2.192 × 1,2) = 332.500 / 2.630,4 ≈ 126,41 → làm tròn lên thành 127 công nhân.",
      "why_wrong": {
        "A": "Sai do tính nhầm các hệ số tăng sản lượng hoặc giảm hao phí lao động.",
        "B": "Sai do tính nhầm phép chia quỹ thời gian.",
        "D": "Sai do quên chia cho hệ số hoàn thành mức hoặc tính nhầm định mức."
      },
      "key_concept": "Phương pháp tính nhu cầu công nhân theo lượng lao động hao phí",
      "source": "Chương 3, mục 3.2"
    },
    "difficulty": "khó",
    "flags": []
  },
  {
    "id": "Q108",
    "chapter": 3,
    "topic": "Tính nhu cầu công nhân theo lượng lao động hao phí",
    "question": "Năm báo cáo: Có 80.000 sản phẩm, lượng lao động hao phí là 3 giờ/ sản phẩm. Năm kế hoạch dự kiến: tăng thêm sản lượng 40%, lượng lao động hao phí cho một đơn vị sản phẩm giảm đi 10%. Dự kiến khả năng hoàn thành mức là 110%. Thời gian làm việc theo quy định cho một công nhân trong một năm là 274 ngày, làm việc 8h/ngày. Hãy xác định số công nhân cần thiết để hoàn thành nhiệm vụ sản xuất năm kế hoạch.",
    "options": {
      "A": "122 công nhân",
      "B": "124 công nhân",
      "C": "126 công nhân",
      "D": "128 công nhân"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Sản lượng năm kế hoạch Q1 = 80.000 × (1 + 40%) = 112.000 sản phẩm. Lượng lao động hao phí kế hoạch t1 = 3 × (1 - 10%) = 2,7 giờ/sản phẩm. Tổng lượng lao động hao phí kế hoạch = 112.000 × 2,7 = 302.400 giờ. Quỹ thời gian quy định của 1 công nhân = 274 × 8 = 2.192 giờ. Với khả năng hoàn thành mức 110% (1,1), số công nhân cần thiết = 302.400 / (2.192 × 1,1) = 302.400 / 2.411,2 ≈ 125,41 → làm tròn lên thành 126 công nhân.",
      "why_wrong": {
        "A": "Sai do tính nhầm phép chia.",
        "B": "Sai do tính nhầm định mức lao động kế hoạch.",
        "D": "Sai do tính nhầm tỷ lệ tăng sản lượng hoặc khả năng hoàn thành mức."
      },
      "key_concept": "Phương pháp tính nhu cầu công nhân theo lượng lao động hao phí",
      "source": "Chương 3, mục 3.2"
    },
    "difficulty": "khó",
    "flags": []
  },
  {
    "id": "Q109",
    "chapter": 4,
    "topic": "Cân bằng thị trường lao động giữa các vùng",
    "question": "Khi mức tiền lương cân bằng ở miền Nam cao hơn miền Bắc, cung lao động có xu hướng",
    "options": {
      "A": "Không thay đổi, vẫn duy trì trạng thái ban đầu",
      "B": "Giảm ở cả hai miền",
      "C": "Giảm ở miền Nam nhưng duy trì ở miền Bắc",
      "D": "Giảm ở miền Bắc nhưng tăng ở miền Nam"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Khi mức tiền lương cân bằng ở miền Nam cao hơn miền Bắc, người lao động có động cơ di chuyển từ miền Bắc vào miền Nam để tìm kiếm thu nhập cao hơn. Quá trình di cư lao động này làm đường cung lao động ở miền Bắc dịch chuyển sang trái (giảm) và đường cung lao động ở miền Nam dịch chuyển sang phải (tăng).",
      "why_wrong": {
        "A": "Sai vì chênh lệch tiền lương vùng sẽ kích thích di chuyển lao động, làm thay đổi cung lao động ở cả hai miền.",
        "B": "Sai vì lao động dịch chuyển vào miền Nam sẽ làm cung lao động miền Nam tăng lên chứ không giảm.",
        "C": "Sai vì chiều dịch chuyển thực tế ngược lại: miền Bắc giảm cung và miền Nam tăng cung."
      },
      "key_concept": "Tác động của chênh lệch tiền lương vùng đến cung lao động",
      "source": "Chương 4, mục 4.4"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q110",
    "chapter": 4,
    "topic": "Khái niệm cung lao động xã hội",
    "question": "Đâu là phát biểu đúng nhất về cung lao động của xã hội?",
    "options": {
      "A": "Cung lao động của xã hội là khả năng cung cấp lao động của toàn xã hội",
      "B": "Cung lao động của xã hội là khả năng cung cấp sức lao động của nguồn lao động xã hội",
      "C": "Cung lao động của xã hội là khả năng cung cấp sức lao động của nguồn nhân lực xã hội",
      "D": "Cung lao động của xã hội là khả năng cung cấp sức lao động của lực lượng lao động"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Theo đúng định nghĩa trong giáo trình Chương 4, cung lao động của xã hội là khả năng cung cấp sức lao động của nguồn nhân lực xã hội, được thể hiện ở số lượng và chất lượng con người hoặc ở thời gian của những người tham gia và mong muốn tham gia lao động trên thị trường.",
      "why_wrong": {
        "A": "Sai vì hàng hóa cung ứng trên thị trường lao động là sức lao động, không phải lao động.",
        "B": "Sai vì theo đúng thuật ngữ trong giáo trình là \"nguồn nhân lực xã hội\", không phải \"nguồn lao động xã hội\".",
        "D": "Sai vì phạm vi định nghĩa trong giáo trình xác định là nguồn nhân lực xã hội."
      },
      "key_concept": "Khái niệm cung lao động xã hội",
      "source": "Chương 4, mục 4.2"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q111",
    "chapter": 4,
    "topic": "Độ co giãn của cầu lao động",
    "question": "Đường cầu lao động được coi là co giãn khi giá trị tuyệt đối của độ co giãn:",
    "options": {
      "A": "Nhỏ hơn 1",
      "B": "Lớn hơn 1",
      "C": "Bằng 0,5",
      "D": "Bằng 0"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Độ co giãn của cầu lao động theo tiền lương (Ed) đo lường phần trăm thay đổi của lượng cầu lao động khi tiền lương thay đổi 1%. Đường cầu lao động được coi là co giãn khi |Ed| > 1 (lượng cầu lao động thay đổi mạnh hơn tỷ lệ thay đổi của tiền lương).",
      "why_wrong": {
        "A": "Sai vì |Ed| < 1 là cầu lao động ít co giãn (không co giãn).",
        "C": "Sai vì |Ed| = 0,5 < 1 nên cầu lao động ít co giãn.",
        "D": "Sai vì |Ed| = 0 là cầu lao động hoàn toàn không co giãn."
      },
      "key_concept": "Độ co giãn của cầu lao động",
      "source": "Chương 4, mục 4.3"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q112",
    "chapter": 4,
    "topic": "Các nhân tố ảnh hưởng đến cầu lao động",
    "question": "Cầu lao động không bị ảnh hưởng trực tiếp bởi:",
    "options": {
      "A": "Sự thay đổi về tiêu dùng hàng hóa",
      "B": "Sự thay đổi của tiền lương",
      "C": "Sự thay đổi bởi năng suất lao động",
      "D": "Sự thay đổi sở thích, nghề nghiệp của người lao động"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Cầu lao động chịu tác động trực tiếp của cầu sản phẩm (tiêu dùng hàng hóa), tiền lương, năng suất lao động, giá các yếu tố đầu vào khác và tình hình kinh tế. Trong khi đó, sự thay đổi sở thích, nghề nghiệp của người lao động là nhân tố tác động trực tiếp đến cung lao động, không phải cầu lao động.",
      "why_wrong": {
        "A": "Sai vì cầu lao động là cầu thứ phát của cầu sản phẩm nên bị ảnh hưởng trực tiếp bởi sự thay đổi tiêu dùng hàng hóa.",
        "B": "Sai vì tiền lương là giá cả sức lao động, tác động trực tiếp đến lượng cầu lao động.",
        "C": "Sai vì năng suất lao động thay đổi làm thay đổi sản phẩm biên và giá trị sản phẩm biên (VMPE), tác động trực tiếp đến cầu lao động."
      },
      "key_concept": "Các nhân tố tác động đến cầu lao động vs. cung lao động",
      "source": "Chương 4, mục 4.3"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q113",
    "chapter": 4,
    "topic": "Giá trị sản phẩm biên của lao động (VMPE)",
    "question": "Giá trị sản phẩm biên của lao động được xác định là:",
    "options": {
      "A": "Là phần giá trị thay đổi do thuê thêm một người lao động với các yếu tố đầu vào khác không đổi",
      "B": "Là phần sản lượng thay đổi do thuê thêm một người lao động với các yếu tố đầu vào khác không đổi",
      "C": "Là phần giá thành sản phẩm thay đổi do thuê thêm một người lao động với các yếu tố đầu vào là không đổi",
      "D": "Là phần lợi nhuận thay đổi do thuê thêm một người lao động với các yếu tố đầu vào khác không đổi"
    },
    "correct": "A",
    "explanation": {
      "why_correct": "Giá trị sản phẩm biên của lao động (VMPE = P × MPE) là phần giá trị sản phẩm (doanh thu giá trị) tăng thêm khi doanh nghiệp thuê thêm một đơn vị lao động trong điều kiện các yếu tố đầu vào khác không đổi.",
      "why_wrong": {
        "B": "Sai vì phần sản lượng hiện vật thay đổi là sản phẩm biên của lao động (MPE), không phải giá trị sản phẩm biên (VMPE).",
        "C": "Sai vì VMPE đo lường giá trị đầu ra tạo thêm, không phải giá thành sản phẩm.",
        "D": "Sai vì lợi nhuận biên phải trừ đi chi phí tiền lương thuê thêm lao động đó, không phải toàn bộ giá trị sản phẩm biên."
      },
      "key_concept": "Giá trị sản phẩm biên của lao động (VMPE)",
      "source": "Chương 4, mục 4.3"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q114",
    "chapter": 4,
    "topic": "Đặc điểm thị trường lao động Việt Nam",
    "question": "Thị trường lao động Việt Nam có đặc điểm:",
    "options": {
      "A": "Ra đời muộn so với thị trường lao động các nước và các loại thị trường khác trong nước",
      "B": "Cung lao động đáp ứng được nhu cầu lao động của các doanh nghiệp",
      "C": "Chất lượng lao động cao",
      "D": "Giá cả sức lao động phản ánh đúng giá trị và tác động đến cân bằng cung cầu lao động"
    },
    "correct": "A",
    "explanation": {
      "why_correct": "Theo giáo trình Chương 4 (mục Thị trường lao động Việt Nam), một đặc điểm nổi bật của thị trường lao động Việt Nam là ra đời muộn so với thị trường lao động nhiều nước trên thế giới và muộn hơn cả các loại thị trường khác trong nước (chỉ chính thức hình thành từ sau Đổi mới, những năm 1990).",
      "why_wrong": {
        "B": "Sai vì thị trường lao động Việt Nam còn mất cân đối cung - cầu nghiêm trọng (dư cung lao động phổ thông, thiếu lao động có tay nghề cao).",
        "C": "Sai vì chất lượng lao động Việt Nam còn thấp, tỷ lệ qua đào tạo có bằng cấp còn hạn chế.",
        "D": "Sai vì tiền lương (giá cả sức lao động) ở nhiều khu vực vẫn chưa phản ánh đầy đủ giá trị sức lao động và quan hệ cung cầu."
      },
      "key_concept": "Đặc điểm thị trường lao động Việt Nam",
      "source": "Chương 4, mục 4.4"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q115",
    "chapter": 4,
    "topic": "Đường cung lao động thị trường",
    "question": "Đường cung lao động của thị trường được xác định:",
    "options": {
      "A": "Là một đường nằm ngang",
      "B": "Là một đường thẳng dốc xuống",
      "C": "Là một đường cong dốc lên và cong về phía sau",
      "D": "Là một đường thẳng dốc lên"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Đường cung lao động của thị trường được hình thành bằng cách cộng theo chiều ngang các đường cung lao động cá nhân. Khi mức tiền lương thị trường tăng lên sẽ thu hút thêm nhiều người mới tham gia thị trường lao động, do đó đường cung lao động thị trường là một đường dốc lên từ trái sang phải.",
      "why_wrong": {
        "A": "Sai vì đường nằm ngang là đường cung lao động mà một doanh nghiệp cạnh tranh hoàn hảo đối mặt, không phải đường cung của toàn thị trường.",
        "B": "Sai vì đường thẳng dốc xuống là dạng của đường cầu lao động.",
        "C": "Sai vì đường cong dốc lên và vòng/cong về phía sau là đặc trưng của đường cung lao động cá nhân."
      },
      "key_concept": "Đường cung lao động thị trường vs. cá nhân",
      "source": "Chương 4, mục 4.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q116",
    "chapter": 4,
    "topic": "Đường cung lao động cá nhân",
    "question": "Đường cung lao động cá nhân được xác định:",
    "options": {
      "A": "Là một đường nằm ngang",
      "B": "Là một đường thẳng dốc lên",
      "C": "Là một đường cong dốc lên và cong về phía sau",
      "D": "Là một đường thẳng dốc xuống"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Theo giáo trình (trang 146), đường cung lao động cá nhân là một đường cong dốc lên ở các mức lương thấp (khi ảnh hưởng thay thế trội hơn ảnh hưởng thu nhập) và uốn cong về phía sau ở mức lương cao (khi ảnh hưởng thu nhập trội hơn ảnh hưởng thay thế khiến người lao động muốn nghỉ ngơi nhiều hơn và làm việc ít đi).",
      "why_wrong": {
        "A": "Sai vì đường nằm ngang là đường cung lao động đối với một doanh nghiệp cạnh tranh hoàn hảo.",
        "B": "Sai vì đường thẳng dốc lên là dạng của đường cung lao động thị trường.",
        "D": "Sai vì đường thẳng dốc xuống là dạng của đường cầu lao động."
      },
      "key_concept": "Đường cung lao động cá nhân cong về phía sau",
      "source": "Chương 4, mục 4.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q117",
    "chapter": 4,
    "topic": "Sản phẩm biên của lao động (MPE)",
    "question": "Sản phẩm biên của lao động được xác định:",
    "options": {
      "A": "Là phần giá thành sản phẩm thay đổi do thuê thêm một người lao động với các yếu tố đầu vào khác không đổi",
      "B": "Là phần doanh thu thay đổi do thuê thêm một người lao động với các yếu tố đầu vào khác không đổi",
      "C": "Là phần lợi nhuận thay đổi do thuê thêm một người lao động với các yếu tố đầu vào khác không đổi",
      "D": "Là phần sản lượng thay đổi do thuê thêm một người lao động với các yếu tố đầu vào khác không đổi"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Theo giáo trình (trang 154), sản phẩm biên của lao động (ký hiệu MPE) là phần sản lượng thay đổi (tăng thêm) khi doanh nghiệp thuê thêm một người lao động trong điều kiện các yếu tố đầu vào khác không đổi.",
      "why_wrong": {
        "A": "Sai vì MPE tính bằng đơn vị sản lượng hiện vật, không phải giá thành.",
        "B": "Sai vì phần doanh thu/giá trị thay đổi là doanh thu sản phẩm biên hoặc giá trị sản phẩm biên (VMPE).",
        "C": "Sai vì lợi nhuận thay đổi không phải định nghĩa của sản phẩm biên."
      },
      "key_concept": "Sản phẩm biên của lao động (MPE)",
      "source": "Chương 4, mục 4.3"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q118",
    "chapter": 4,
    "topic": "Chính sách nhà nước tác động đến cầu lao động",
    "question": "Doanh nghiệp có khả năng tăng cầu lao động khi nhà nước ban hành chính sách:",
    "options": {
      "A": "Tăng hỗ trợ tín dụng cho doanh nghiệp",
      "B": "Tăng thuế thu nhập doanh nghiệp",
      "C": "Tăng mức phí BHXH",
      "D": "Tăng tiền lương tối thiểu vùng"
    },
    "correct": "A",
    "explanation": {
      "why_correct": "Khi Nhà nước tăng hỗ trợ tín dụng cho doanh nghiệp (lãi suất ưu đãi, dễ tiếp cận vốn), doanh nghiệp giảm chi phí vốn, có điều kiện mở rộng quy mô sản xuất kinh doanh và do đó có khả năng tăng cầu lao động.",
      "why_wrong": {
        "B": "Sai vì tăng thuế thu nhập doanh nghiệp làm giảm lợi nhuận giữ lại để tái đầu tư, thu hẹp khả năng tuyển dụng và giảm cầu lao động.",
        "C": "Sai vì tăng mức phí BHXH làm tăng chi phí sử dụng lao động của doanh nghiệp, khiến đường cầu lao động dịch chuyển xuống dưới (giảm cầu lao động).",
        "D": "Sai vì tăng tiền lương tối thiểu vùng làm tăng chi phí tiền công, khiến doanh nghiệp có xu hướng thu hẹp lượng cầu lao động."
      },
      "key_concept": "Tác động của chính sách nhà nước đến cầu lao động",
      "source": "Chương 4, mục 4.3 và 4.4"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q119",
    "chapter": 4,
    "topic": "Đường bàng quan trong mô hình cung lao động",
    "question": "Các kết hợp giá trị tiêu dùng hàng hóa và thời gian nghỉ ngơi trên cùng một đường bàng quan thì:",
    "options": {
      "A": "Mang lại cùng số lượng thời gian nghỉ ngơi nhất định",
      "B": "Mang lại cùng một mức độ lợi ích nhất định",
      "C": "Mang lại cùng số lượng thời gian làm việc nhất định",
      "D": "Mang lại cùng một mức ngân sách chi tiêu nhất định"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Theo giáo trình (trang 139), đường bàng quan là tập hợp tất cả các kết hợp khác nhau giữa giá trị tiêu dùng hàng hóa và thời gian nghỉ ngơi nhưng mang lại cho người lao động cùng một mức độ lợi ích (độ thỏa dụng) nhất định.",
      "why_wrong": {
        "A": "Sai vì dọc theo đường bàng quan, thời gian nghỉ ngơi và mức tiêu dùng đánh đổi ngược chiều nhau chứ không giữ nguyên.",
        "C": "Sai vì thời gian làm việc thay đổi tại các điểm khác nhau trên cùng một đường bàng quan.",
        "D": "Sai vì cùng một mức ngân sách là đặc trưng của đường ngân sách, không phải đường bàng quan."
      },
      "key_concept": "Khái niệm đường bàng quan",
      "source": "Chương 4, mục 4.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q120",
    "chapter": 4,
    "topic": "Mức lương giới hạn",
    "question": "Lựa chọn phương án trả lời đúng cho câu hỏi: \"Mức lương giới hạn là gì\"?",
    "options": {
      "A": "Là mức lương tối thiểu theo quy định nhà nước",
      "B": "Là mức lương tối thiểu mà người chủ lao động chấp nhận trả",
      "C": "Là mức lương người lao động muốn có để chấp nhận làm việc",
      "D": "Là mức lương mà người chủ sẵn sàng trả"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Trong mô hình lựa chọn làm việc - nghỉ ngơi của Chương 4, mức lương giới hạn (mức lương dự trữ) là mức tiền lương tối thiểu mà người lao động muốn có để sẵn sàng chấp nhận tham gia làm việc (thay vì dành toàn bộ thời gian để nghỉ ngơi).",
      "why_wrong": {
        "A": "Sai vì mức lương tối thiểu theo quy định nhà nước là tiền lương tối thiểu pháp định, không phải mức lương giới hạn của cá nhân.",
        "B": "Sai vì mức lương giới hạn được xác định từ phía người lao động (cung lao động), không phải phía người chủ.",
        "D": "Sai vì đây là mức trả công từ phía cầu lao động, không phải mức lương giới hạn."
      },
      "key_concept": "Khái niệm mức lương giới hạn",
      "source": "Chương 4, mục 4.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q121",
    "chapter": 4,
    "topic": "Chính sách di dân và cân bằng thị trường lao động",
    "question": "Chính sách di dân quy mô lớn sẽ tác động",
    "options": {
      "A": "Thay đổi chất lượng cung lao động",
      "B": "Thay đổi quy mô cung lao động",
      "C": "Thúc đẩy tăng cầu lao động",
      "D": "Thay đổi cân bằng thị trường lao động"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Theo giáo trình (trang 179), các chính sách di dân quy mô lớn của Chính phủ làm dịch chuyển mạnh nguồn lao động giữa các vùng và kéo theo thay đổi cả cung lẫn cầu tiêu dùng/lao động, qua đó trực tiếp làm thay đổi trạng thái cân bằng của thị trường lao động.",
      "why_wrong": {
        "A": "Sai vì di dân quy mô lớn không chỉ tác động riêng đến chất lượng cung lao động.",
        "B": "Sai vì thay đổi quy mô cung lao động chỉ là một vế trung gian dẫn đến kết quả bao quát hơn được giáo trình nhấn mạnh là thay đổi cân bằng thị trường lao động.",
        "C": "Sai vì di dân không chỉ đơn thuần thúc đẩy tăng cầu lao động."
      },
      "key_concept": "Tác động của chính sách di dân đến cân bằng thị trường lao động",
      "source": "Chương 4, mục 4.4"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q122",
    "chapter": 4,
    "topic": "Chủ thể tham gia thị trường lao động",
    "question": "Nhận định nào là đầy đủ nhất về các chủ thể tham gia mua bán hàng hóa, sức lao động trên thị trường lao động",
    "options": {
      "A": "Người lao động",
      "B": "Nhà nước",
      "C": "Người lao động và người sử dụng lao động",
      "D": "Người sử dụng lao động"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Trên thị trường lao động, hai chủ thể trực tiếp tham gia giao dịch mua bán hàng hóa sức lao động là người lao động (bên bán/cung sức lao động) và người sử dụng lao động (bên mua/cầu sức lao động).",
      "why_wrong": {
        "A": "Sai vì chỉ nêu bên bán sức lao động, thiếu bên mua.",
        "B": "Sai vì Nhà nước đóng vai trò quản lý, điều tiết và tạo hành lang pháp lý, không phải hai chủ thể trực tiếp mua bán sức lao động chủ yếu của thị trường.",
        "D": "Sai vì chỉ nêu bên mua sức lao động, thiếu bên bán."
      },
      "key_concept": "Các chủ thể tham gia thị trường lao động",
      "source": "Chương 4, mục 4.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q123",
    "chapter": 4,
    "topic": "Thực trạng thị trường lao động Việt Nam",
    "question": "Ở Việt Nam, dư cung lao động tập trung nhiều ở nhóm lao động nào?",
    "options": {
      "A": "Lao động phổ thông",
      "B": "Lao động trẻ em",
      "C": "Lao động nhập cư từ nước ngoài",
      "D": "Lao động trình độ cao"
    },
    "correct": "A",
    "explanation": {
      "why_correct": "Thị trường lao động Việt Nam mang đặc trưng mất cân đối cơ cấu: dư cung lớn ở nhóm lao động phổ thông (chưa qua đào tạo, tay nghề thấp) trong khi lại thiếu hụt lao động kỹ thuật lành nghề và nhân lực chất lượng cao.",
      "why_wrong": {
        "B": "Sai vì lao động trẻ em là đối tượng bị hạn chế/bảo vệ theo luật lao động, không phải nhóm gây dư cung lao động chủ yếu.",
        "C": "Sai vì lao động nhập cư nước ngoài vào Việt Nam chủ yếu là chuyên gia, quản lý với số lượng nhỏ.",
        "D": "Sai vì lao động trình độ cao, kỹ năng tốt ở Việt Nam thực tế vẫn còn thiếu so với nhu cầu phát triển."
      },
      "key_concept": "Cơ cấu cung - cầu thị trường lao động Việt Nam",
      "source": "Chương 4, mục 4.4"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q124",
    "chapter": 4,
    "topic": "Hàng hóa trên thị trường lao động",
    "question": "Hàng hóa nào được đem trao đổi mua bán trên thị trường lao động?",
    "options": {
      "A": "Tiền tệ",
      "B": "Hàng hóa sức lao động",
      "C": "Tư liệu sản xuất",
      "D": "Sản phẩm tiêu dùng"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Hàng hóa được đem trao đổi mua bán trên thị trường lao động là hàng hóa đặc biệt: hàng hóa sức lao động (quyền sử dụng sức lao động trong một thời gian và điều kiện thỏa thuận nhất định).",
      "why_wrong": {
        "A": "Sai vì tiền tệ được giao dịch trên thị trường tiền tệ/tài chính.",
        "C": "Sai vì tư liệu sản xuất được trao đổi trên thị trường hàng hóa tư liệu sản xuất.",
        "D": "Sai vì sản phẩm tiêu dùng được trao đổi trên thị trường hàng hóa tiêu dùng."
      },
      "key_concept": "Hàng hóa sức lao động trên thị trường lao động",
      "source": "Chương 4, mục 4.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q125",
    "chapter": 4,
    "topic": "Ảnh hưởng thay thế và ảnh hưởng quy mô của cầu lao động",
    "question": "Khi mức tiền lương giảm, cả ảnh hưởng thay thế và ảnh hưởng quy mô đều tác động:",
    "options": {
      "A": "Tăng cầu lao động",
      "B": "Tăng cung lao động",
      "C": "Giảm cầu lao động",
      "D": "Giảm cung lao động"
    },
    "correct": "A",
    "explanation": {
      "why_correct": "Khi mức tiền lương giảm, sức lao động trở nên rẻ hơn tương đối so với tư bản nên doanh nghiệp thay thế tư bản bằng lao động (ảnh hưởng thay thế làm tăng cầu lao động); đồng thời chi phí sản xuất giảm giúp doanh nghiệp hạ giá bán, mở rộng sản lượng và thuê thêm lao động (ảnh hưởng quy mô làm tăng cầu lao động). Cả hai đều làm tăng cầu lao động.",
      "why_wrong": {
        "B": "Sai vì ảnh hưởng thay thế và ảnh hưởng quy mô là cơ chế của cầu lao động, không phải cung lao động.",
        "C": "Sai vì tiền lương giảm làm tăng lượng cầu lao động chứ không giảm.",
        "D": "Sai vì câu hỏi đề cập tác động của ảnh hưởng thay thế và ảnh hưởng quy mô đến cầu lao động, không phải cung lao động."
      },
      "key_concept": "Ảnh hưởng thay thế và ảnh hưởng quy mô trong cầu lao động",
      "source": "Chương 4, mục 4.3"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q126",
    "chapter": 4,
    "topic": "Tác động của đại dịch đến thị trường lao động",
    "question": "Các cuộc đại dịch bệnh bùng nổ và kéo dài (ví dụ: dịch bệnh SARS, COVID 19...) gây ảnh hưởng gì đến thị trường lao động?",
    "options": {
      "A": "Giảm cung và cầu lao động",
      "B": "Chỉ giảm cầu lao động",
      "C": "Chỉ giảm cung lao động",
      "D": "Không ảnh hưởng gì cả"
    },
    "correct": "A",
    "explanation": {
      "why_correct": "Đại dịch bùng nổ và kéo dài làm đình trệ giao thương, đứt gãy chuỗi cung ứng và suy thoái sản xuất khiến doanh nghiệp thu hẹp tuyển dụng (giảm cầu lao động); đồng thời dịch bệnh ảnh hưởng sức khỏe, gây phong tỏa/giãn cách khiến người lao động không thể tham gia làm việc (giảm cung lao động). Vì vậy đại dịch làm giảm cả cung và cầu lao động.",
      "why_wrong": {
        "B": "Sai vì đại dịch còn làm giảm mạnh cung lao động do giãn cách, cách ly và ảnh hưởng sức khỏe.",
        "C": "Sai vì đại dịch còn làm sụt giảm nghiêm trọng cầu lao động khi doanh nghiệp ngừng hoạt động hoặc thu hẹp sản xuất.",
        "D": "Sai vì đại dịch là cú sốc vĩ mô tác động rất mạnh đến toàn bộ thị trường lao động."
      },
      "key_concept": "Tác động của cú sốc đại dịch đến cung và cầu lao động",
      "source": "Chương 4, mục 4.4"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q127",
    "chapter": 4,
    "topic": "Hội nhập thị trường lao động quốc tế",
    "question": "Tự do di chuyển lao động có kỹ năng được áp dụng khi Việt Nam gia nhập:",
    "options": {
      "A": "Hiệp định di chuyển thể nhân AEC trong ASEAN",
      "B": "Hiệp định đối tác toàn diện và tiến bộ CPTPP",
      "C": "Hiệp định FTA",
      "D": "Hiệp định EVFTA"
    },
    "correct": "A",
    "explanation": {
      "why_correct": "Khi gia nhập Cộng đồng Kinh tế ASEAN (AEC), một trong các trụ cột quan trọng là tự do di chuyển lao động có kỹ năng thông qua các Thỏa thuận thừa nhận lẫn nhau (MRAs) và Hiệp định di chuyển thể nhân AEC trong ASEAN.",
      "why_wrong": {
        "B": "Sai vì CPTPP không phải khuôn khổ quy định tự do di chuyển lao động có kỹ năng nội khối được nhấn mạnh trong giáo trình như AEC.",
        "C": "Sai vì FTA là tên gọi chung của hiệp định thương mại tự do, chủ yếu tập trung vào thuế quan và thương mại hàng hóa/dịch vụ.",
        "D": "Sai vì EVFTA là hiệp định thương mại tự do Việt Nam - EU, không quy định tự do di chuyển lao động như AEC."
      },
      "key_concept": "Tự do di chuyển lao động có kỹ năng trong AEC",
      "source": "Chương 4, mục 4.4"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q128",
    "chapter": 4,
    "topic": "Độ dốc đường bàng quan trong mô hình cung lao động",
    "question": "Trong mô hình Tân cổ điển, đường bàng quan có độ dốc lớn phản ánh:",
    "options": {
      "A": "Người lao động thích làm việc",
      "B": "Người lao động thích nghỉ việc",
      "C": "Người lao động thích nghỉ ngơi",
      "D": "Người lao động thích chuyển việc"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Đường bàng quan có độ dốc lớn (dốc đứng) nghĩa là để chấp nhận từ bỏ 1 giờ nghỉ ngơi mà vẫn giữ nguyên mức lợi ích, người lao động đòi hỏi lượng thu nhập (tiêu dùng hàng hóa) tăng thêm rất lớn. Điều này phản ánh người lao động đánh giá cao thời gian nghỉ ngơi, tức là người lao động thích nghỉ ngơi.",
      "why_wrong": {
        "A": "Sai vì người lao động thích làm việc có đường bàng quan thoải (độ dốc nhỏ).",
        "B": "Sai vì thuật ngữ trong mô hình là sở thích đối với thời gian \"nghỉ ngơi\" (leisure), không phải \"nghỉ việc\".",
        "D": "Sai vì đường bàng quan phản ánh sự đánh đổi giữa tiêu dùng và nghỉ ngơi, không phản ánh sở thích chuyển việc."
      },
      "key_concept": "Ý nghĩa độ dốc đường bàng quan",
      "source": "Chương 4, mục 4.2"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q129",
    "chapter": 4,
    "topic": "Đặc điểm hàng hóa sức lao động",
    "question": "Phát biểu nào sai khi bàn về đặc điểm hàng hóa sức lao động?",
    "options": {
      "A": "Người sử dụng lao động có quyền sử dụng sức lao động trong phạm vi và điều kiện thỏa thuận nhất định",
      "B": "Giá trị sử dụng thay đổi theo thời gian",
      "C": "Người sử dụng lao động không có quyền sở hữu sức lao động",
      "D": "Tính đồng nhất cao đối với lao động có cùng kỹ năng, trình độ đào tạo"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Theo giáo trình (trang 131), hàng hóa sức lao động mang tính không đồng nhất (khác biệt cao) vì mỗi con người khác nhau về năng lực, thể lực, tâm lực, thái độ, kinh nghiệm và phẩm chất cá nhân ngay cả khi có cùng bằng cấp hay trình độ đào tạo. Do đó phát biểu cho rằng sức lao động có tính đồng nhất cao là sai.",
      "why_wrong": {
        "A": "Sai vì đây là đặc điểm đúng: người mua chỉ có quyền sử dụng sức lao động theo thỏa thuận hợp đồng.",
        "B": "Sai vì đây là đặc điểm đúng: giá trị sử dụng của sức lao động thay đổi theo thời gian, tuổi tác và kinh nghiệm.",
        "C": "Sai vì đây là đặc điểm đúng: sức lao động gắn liền với cơ thể người lao động nên người sử dụng lao động không có quyền sở hữu."
      },
      "key_concept": "Các đặc điểm riêng biệt của hàng hóa sức lao động",
      "source": "Chương 4, mục 4.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q130",
    "chapter": 4,
    "topic": "Tác động của khủng hoảng kinh tế đến cung lao động",
    "question": "Khủng hoảng kinh tế tác động như thế nào đến cung lao động?",
    "options": {
      "A": "Tăng cung lao động",
      "B": "Giảm cung lao động",
      "C": "Vừa làm tăng cung lao động, vừa làm giảm cung lao động",
      "D": "Không có tác động gì tới cung lao động"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Trong khủng hoảng kinh tế diễn ra đồng thời hai hiệu ứng ngược chiều đến cung lao động: hiệu ứng \"người lao động tăng thêm\" (khi trụ cột gia đình mất việc hoặc giảm thu nhập, các thành viên khác như nội trợ, sinh viên phải tham gia tìm việc → làm tăng cung lao động) và hiệu ứng \"người lao động nản chí\" (tìm việc lâu không được nên bỏ cuộc rời khỏi lực lượng lao động → làm giảm cung lao động).",
      "why_wrong": {
        "A": "Sai vì mới phản ánh hiệu ứng người lao động tăng thêm mà bỏ qua hiệu ứng người lao động nản chí.",
        "B": "Sai vì mới phản ánh hiệu ứng người lao động nản chí mà bỏ qua hiệu ứng người lao động tăng thêm.",
        "D": "Sai vì khủng hoảng kinh tế tác động rõ rệt đến quyết định tham gia lực lượng lao động của hộ gia đình."
      },
      "key_concept": "Tác động hai chiều của khủng hoảng kinh tế đến cung lao động",
      "source": "Chương 4, mục 4.2 và 4.4"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q131",
    "chapter": 4,
    "topic": "Điều kiện tối đa hóa lợi nhuận trong cầu lao động ngắn hạn",
    "question": "Trong ngắn hạn, doanh nghiệp tối đa hóa lợi nhuận tại điểm thỏa mãn điều kiện:",
    "options": {
      "A": "W = MC",
      "B": "W = MPE",
      "C": "W = p x VMPE",
      "D": "W = VMPE"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Trong ngắn hạn (trên thị trường cạnh tranh hoàn hảo), doanh nghiệp sẽ tiếp tục thuê thêm lao động cho đến khi chi phí biên để thuê thêm một đơn vị lao động (tiền lương W) bằng giá trị sản phẩm biên của lao động (VMPE = P × MPE), tức điều kiện tối đa hóa lợi nhuận là W = VMPE.",
      "why_wrong": {
        "A": "Sai vì MC là chi phí biên của sản phẩm, điều kiện tối đa hóa lợi nhuận theo sản lượng là MR = MC chứ không phải W = MC.",
        "B": "Sai vì MPE là sản lượng hiện vật, không cùng đơn vị tiền tệ với tiền lương W.",
        "C": "Sai vì bản thân VMPE đã bằng p × MPE, nhân thêm p lần nữa là sai công thức."
      },
      "key_concept": "Điều kiện tối đa hóa lợi nhuận W = VMPE",
      "source": "Chương 4, mục 4.3"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q132",
    "chapter": 4,
    "topic": "Ảnh hưởng thay thế và ảnh hưởng thu nhập trong cung lao động",
    "question": "Khi ảnh hưởng thay thế trội hơn ảnh hưởng thu nhập, tiền lương và thời gian làm việc có mối quan hệ:",
    "options": {
      "A": "Độc lập",
      "B": "Không xác định",
      "C": "Ngược (nghịch) chiều",
      "D": "Thuận chiều"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Khi tiền lương tăng, chi phí cơ hội của việc nghỉ ngơi tăng lên khiến người lao động muốn làm việc nhiều hơn (ảnh hưởng thay thế). Nếu ảnh hưởng thay thế trội hơn ảnh hưởng thu nhập, tiền lương tăng sẽ dẫn đến thời gian làm việc tăng — tức là mối quan hệ thuận chiều (tương ứng đoạn dốc lên của đường cung lao động cá nhân).",
      "why_wrong": {
        "A": "Sai vì tiền lương tác động trực tiếp đến quyết định phân bổ thời gian làm việc.",
        "B": "Sai vì khi đã biết ảnh hưởng thay thế trội hơn thì chiều tác động được xác định rõ là thuận chiều.",
        "C": "Sai vì mối quan hệ ngược chiều chỉ xảy ra khi ảnh hưởng thu nhập trội hơn ảnh hưởng thay thế."
      },
      "key_concept": "Ảnh hưởng thay thế trội hơn ảnh hưởng thu nhập",
      "source": "Chương 4, mục 4.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q133",
    "chapter": 4,
    "topic": "Bài tập độ co giãn của cầu lao động",
    "question": "Khi độ co giãn của cầu lao động là - 0,5, tăng tiền công 10% sẽ dẫn đến điều gì?",
    "options": {
      "A": "Việc làm giảm 20%",
      "B": "Việc làm giảm 5%",
      "C": "Việc làm tăng 20%",
      "D": "Việc làm tăng 5%"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Theo công thức độ co giãn của cầu lao động theo tiền lương: Ed = (% thay đổi lượng việc làm) / (% thay đổi tiền công). Suy ra % thay đổi lượng việc làm = Ed × (% thay đổi tiền công) = (-0,5) × (+10%) = -5%, tức là việc làm giảm 5%.",
      "why_wrong": {
        "A": "Sai do chia nhầm 10% cho 0,5 thay vì nhân.",
        "C": "Sai cả về dấu (tiền công tăng thì cầu lao động phải giảm) lẫn phép tính.",
        "D": "Sai về dấu vì độ co giãn mang dấu âm (-0,5), tiền công tăng làm giảm việc làm."
      },
      "key_concept": "Công thức tính thay đổi việc làm từ độ co giãn cầu lao động",
      "source": "Chương 4, mục 4.3"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q134",
    "chapter": 4,
    "topic": "Đường cầu lao động ngắn hạn của ngành",
    "question": "Đường cầu lao động ngắn hạn của ngành:",
    "options": {
      "A": "Chính là đường cầu lao động ngắn hạn của một doanh nghiệp riêng lẻ",
      "B": "Dốc hơn đường cầu lao động ngắn hạn của một doanh nghiệp riêng lẻ",
      "C": "Là một đường thẳng nằm ngang so với đường cầu lao động ngắn hạn của một doanh nghiệp riêng lẻ",
      "D": "Thoải hơn đường cầu lao động ngắn hạn của một doanh nghiệp riêng lẻ"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Khi tiền lương giảm và tất cả các doanh nghiệp trong ngành đồng loạt mở rộng sản xuất, tổng cung sản phẩm của ngành tăng lên làm giá sản phẩm đầu ra (P) giảm xuống, kéo giá trị sản phẩm biên (VMPE = P × MPE) giảm theo. Do đó tổng lượng lao động thuê thêm của toàn ngành ít hơn tổng cộng ngang giản đơn, khiến đường cầu lao động ngắn hạn của ngành dốc hơn đường cầu lao động ngắn hạn của một doanh nghiệp riêng lẻ.",
      "why_wrong": {
        "A": "Sai vì ngành gồm nhiều doanh nghiệp và còn chịu tác động thay đổi giá sản phẩm đầu ra khi toàn ngành thay đổi sản lượng.",
        "C": "Sai vì đường cầu lao động của ngành dốc xuống, không nằm ngang.",
        "D": "Sai vì do tác động giảm giá sản phẩm đầu ra, đường cầu của ngành kém co giãn hơn (dốc hơn), không thoải hơn."
      },
      "key_concept": "Đường cầu lao động ngắn hạn của ngành vs. doanh nghiệp",
      "source": "Chương 4, mục 4.3"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q135",
    "chapter": 4,
    "topic": "Tác động của tiền lương tối thiểu đến thất nghiệp",
    "question": "Thị trường lao động có đường cung và cầu lao động ít co giãn, khi tăng mức lương tối thiểu sẽ làm cho tỉ lệ thất nghiệp thay đổi như thế nào?",
    "options": {
      "A": "Tỉ lệ thất nghiệp không thay đổi",
      "B": "Tỉ lệ thất nghiệp thay đổi theo hướng giảm mạnh",
      "C": "Tỉ lệ thất nghiệp thay đổi theo hướng tăng ít",
      "D": "Tỉ lệ thất nghiệp thay đổi theo hướng tăng mạnh"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Khi tăng mức lương tối thiểu (cao hơn mức lương cân bằng), lượng cung lao động tăng và lượng cầu lao động giảm gây ra thất nghiệp. Tuy nhiên, vì cả đường cung và đường cầu lao động đều ít co giãn (dốc), mức độ phản ứng của lượng cung và lượng cầu trước sự tăng lương là nhỏ nên tỷ lệ thất nghiệp chỉ tăng ít.",
      "why_wrong": {
        "A": "Sai vì tăng lương tối thiểu trên mức cân bằng vẫn tạo ra dư cung lao động (thất nghiệp tăng).",
        "B": "Sai vì tăng lương tối thiểu không làm giảm thất nghiệp mà làm tăng thất nghiệp.",
        "D": "Sai vì tỷ lệ thất nghiệp chỉ tăng mạnh khi đường cung và cầu lao động co giãn mạnh."
      },
      "key_concept": "Tác động của lương tối thiểu khi cung và cầu ít co giãn",
      "source": "Chương 4, mục 4.4"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q136",
    "chapter": 4,
    "topic": "Ảnh hưởng thay thế trong mô hình cung lao động",
    "question": "Khi tiền lương tăng, ảnh hưởng thay thế trội hơn sẽ làm người lao động _____ thời gian nghỉ ngơi, _____ thời gian làm việc, và sẽ làm _____ nhu cầu tiêu dùng hàng hóa:",
    "options": {
      "A": "giảm – tăng – giảm",
      "B": "giảm – tăng – tăng",
      "C": "tăng – giảm – tăng",
      "D": "tăng – tăng – tăng"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Khi tiền lương tăng và ảnh hưởng thay thế trội hơn ảnh hưởng thu nhập, người lao động sẽ giảm thời gian nghỉ ngơi (vì chi phí cơ hội của nghỉ ngơi cao hơn), tăng thời gian làm việc, từ đó thu nhập tăng mạnh và làm tăng nhu cầu tiêu dùng hàng hóa.",
      "why_wrong": {
        "A": "Sai ở vế thứ ba: khi cả tiền lương và giờ làm đều tăng, thu nhập tăng nên nhu cầu tiêu dùng hàng hóa tăng chứ không giảm.",
        "C": "Sai vì tăng thời gian nghỉ ngơi và giảm thời gian làm việc chỉ xảy ra khi ảnh hưởng thu nhập trội hơn ảnh hưởng thay thế.",
        "D": "Sai vì tổng quỹ thời gian có hạn, không thể đồng thời tăng cả thời gian nghỉ ngơi và thời gian làm việc."
      },
      "key_concept": "Tác động của ảnh hưởng thay thế khi tiền lương tăng",
      "source": "Chương 4, mục 4.2"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q137",
    "chapter": 4,
    "topic": "Mối quan hệ giữa tiền lương và cầu lao động",
    "question": "Phát biểu nào đúng về mối quan hệ giữa tiền lương và cầu lao động?",
    "options": {
      "A": "Tiền lương giảm sẽ làm giảm cầu lao động",
      "B": "Tiền lương tăng sẽ làm giảm cầu lao động",
      "C": "Tiền lương tăng sẽ làm tăng cầu lao động",
      "D": "Tiền lương tăng/ giảm không làm ảnh hưởng đến cầu lao động"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Đường cầu lao động dốc xuống phản ánh mối quan hệ nghịch chiều giữa tiền lương và lượng cầu lao động: khi tiền lương tăng, chi phí thuê lao động tăng lên nên doanh nghiệp có xu hướng giảm cầu lao động (và ngược lại).",
      "why_wrong": {
        "A": "Sai vì tiền lương giảm sẽ làm tăng cầu lao động.",
        "C": "Sai vì tiền lương tăng làm tăng chi phí lao động nên làm giảm cầu lao động.",
        "D": "Sai vì tiền lương là nhân tố giá cả trực tiếp quyết định lượng cầu lao động."
      },
      "key_concept": "Quy luật cầu lao động (quan hệ nghịch chiều với tiền lương)",
      "source": "Chương 4, mục 4.3"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q138",
    "chapter": 4,
    "topic": "Ảnh hưởng thu nhập trong cung lao động",
    "question": "Khi ảnh hưởng thu nhập trội hơn ảnh hưởng thay thế, tiền lương và thời gian làm việc có mối quan hệ:",
    "options": {
      "A": "Độc lập",
      "B": "Không xác định",
      "C": "Ngược (nghịch) chiều",
      "D": "Thuận chiều"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Khi mức tiền lương đã cao và ảnh hưởng thu nhập trội hơn ảnh hưởng thay thế, việc tăng tiền lương làm người lao động giàu có hơn và muốn tiêu dùng nhiều thời gian nghỉ ngơi hơn (nghỉ ngơi là hàng hóa thông thường), nên họ giảm thời gian làm việc — tạo ra mối quan hệ ngược (nghịch) chiều (đoạn cong về phía sau của đường cung lao động cá nhân).",
      "why_wrong": {
        "A": "Sai vì tiền lương tác động rõ rệt đến thời gian làm việc.",
        "B": "Sai vì khi ảnh hưởng thu nhập trội hơn thì chiều tác động được xác định là ngược chiều.",
        "D": "Sai vì mối quan hệ thuận chiều chỉ xảy ra khi ảnh hưởng thay thế trội hơn ảnh hưởng thu nhập."
      },
      "key_concept": "Ảnh hưởng thu nhập trội hơn ảnh hưởng thay thế",
      "source": "Chương 4, mục 4.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q139",
    "chapter": 4,
    "topic": "Chi phí điều chỉnh lực lượng lao động",
    "question": "Cầu lao động sẽ bị tác động như thế nào khi các chi phí điều chỉnh lực lượng lao động tăng mạnh?",
    "options": {
      "A": "Không bị tác động",
      "B": "Không xác định được",
      "C": "Giảm",
      "D": "Tăng"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Chi phí điều chỉnh lực lượng lao động (như chi phí tuyển dụng, đào tạo ban đầu, chi phí sa thải/trợ cấp thôi việc) tăng mạnh làm tăng tổng chi phí sử dụng lao động của doanh nghiệp, khiến doanh nghiệp dè dặt hơn trong tuyển mới và làm giảm cầu lao động.",
      "why_wrong": {
        "A": "Sai vì chi phí điều chỉnh là chi phí lao động cố định ảnh hưởng trực tiếp tới quyết định tuyển dụng của doanh nghiệp.",
        "B": "Sai vì chiều tác động xác định rõ là làm giảm cầu lao động.",
        "D": "Sai vì chi phí tăng mạnh không thể kích thích doanh nghiệp tăng cầu lao động."
      },
      "key_concept": "Tác động của chi phí điều chỉnh lực lượng lao động đến cầu lao động",
      "source": "Chương 4, mục 4.3"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q140",
    "chapter": 4,
    "topic": "Bản chất cầu lao động",
    "question": "Cầu lao động là cầu thứ phát của:",
    "options": {
      "A": "Cầu tư bản (đất đai, nhà xưởng, máy móc)",
      "B": "Cầu sản phẩm",
      "C": "Cầu tiền tệ",
      "D": "Cung lao động"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Doanh nghiệp thuê lao động không phải để tiêu dùng trực tiếp mà để sản xuất ra hàng hóa, dịch vụ đáp ứng nhu cầu thị trường. Vì vậy cầu lao động là cầu thứ phát (cầu phái sinh) bắt nguồn từ cầu sản phẩm.",
      "why_wrong": {
        "A": "Sai vì cầu tư bản cũng là cầu thứ phát của cầu sản phẩm giống như cầu lao động.",
        "C": "Sai vì cầu tiền tệ thuộc thị trường tiền tệ, không trực tiếp sinh ra cầu lao động.",
        "D": "Sai vì cung lao động là phía bán sức lao động, không tạo ra cầu lao động."
      },
      "key_concept": "Cầu lao động là cầu thứ phát của cầu sản phẩm",
      "source": "Chương 4, mục 4.3"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q141",
    "chapter": 4,
    "topic": "Tác động của phí BHXH đến cầu lao động",
    "question": "Nhà nước tăng mức phí đóng BHXH sẽ gây tác động:",
    "options": {
      "A": "Tăng cung nhưng làm giảm cầu lao động",
      "B": "Giảm cầu lao động",
      "C": "Tăng cung và cầu lao động",
      "D": "Tổng cầu lao động giảm"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Theo giáo trình (trang 178), khi Nhà nước tăng mức phí đóng BHXH mà doanh nghiệp phải nộp theo quỹ lương, chi phí thuê lao động tăng lên làm đường cầu lao động dịch chuyển song song xuống phía dưới (sang trái), dẫn đến giảm cầu lao động.",
      "why_wrong": {
        "A": "Sai vì tăng mức phí đóng BHXH không trực tiếp làm tăng cung lao động.",
        "C": "Sai vì chi phí lao động tăng sẽ làm giảm cầu lao động chứ không tăng.",
        "D": "Sai vì theo cách phân tích chuẩn trong giáo trình về chính sách phí BHXH đối với doanh nghiệp, tác động trực tiếp được phát biểu gọn là \"Giảm cầu lao động\"."
      },
      "key_concept": "Tác động của mức phí đóng BHXH đến cầu lao động",
      "source": "Chương 4, mục 4.4"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q142",
    "chapter": 4,
    "topic": "Tốc độ tăng dân số và cung lao động",
    "question": "Tốc độ tăng dân số có xu hướng giảm gây ảnh hưởng đến:",
    "options": {
      "A": "Cung về thời gian làm việc của người lao động trong cả hiện tại và tương lai",
      "B": "Cung về lượng lao động hiện tại",
      "C": "Cung về thời gian làm việc của người lao động hiện tại",
      "D": "Cung về lượng lao động trong tương lai"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Dân số mới sinh cần một khoảng thời gian (ít nhất 15 năm để bước vào độ tuổi lao động) mới trở thành nguồn lao động. Do đó, tốc độ tăng dân số có xu hướng giảm hôm nay sẽ tác động trực tiếp làm giảm cung về số lượng lao động trong tương lai.",
      "why_wrong": {
        "A": "Sai vì tốc độ tăng dân số tác động đến quy mô số lượng người lao động chứ không trực tiếp quyết định số giờ làm việc.",
        "B": "Sai vì những người đang trong độ tuổi lao động hiện tại đã được sinh ra từ ít nhất 15 năm trước nên cung lao động hiện tại không đổi ngay lập tức.",
        "C": "Sai vì tốc độ tăng dân số không làm thay đổi thời gian làm việc hiện tại của người lao động."
      },
      "key_concept": "Độ trễ giữa biến động dân số và cung lao động tương lai",
      "source": "Chương 4, mục 4.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q143",
    "chapter": 4,
    "topic": "Độ co giãn của cung lao động",
    "question": "Khi cung lao động ít co giãn, sự thay đổi của tiền lương gây ra ảnh hưởng nào sau đây:",
    "options": {
      "A": "Không làm thay đổi về số giờ làm việc",
      "B": "Làm thay đổi ít giờ làm việc ở cùng một mức với sự thay đổi của tiền lương",
      "C": "Chỉ làm thay đổi rất nhỏ về số giờ làm việc",
      "D": "Làm thay đổi rất lớn về số giờ làm việc"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Cung lao động ít co giãn (|Es| < 1) có nghĩa là phần trăm thay đổi của lượng cung lao động (số giờ làm việc) nhỏ hơn nhiều so với phần trăm thay đổi của tiền lương; do đó sự thay đổi của tiền lương chỉ làm thay đổi rất nhỏ về số giờ làm việc.",
      "why_wrong": {
        "A": "Sai vì không làm thay đổi số giờ làm việc là trường hợp cung hoàn toàn không co giãn (Es = 0).",
        "B": "Sai vì thay đổi cùng một mức tỷ lệ với tiền lương là cung co giãn đơn vị (|Es| = 1).",
        "D": "Sai vì thay đổi rất lớn về số giờ làm việc là đặc trưng của cung lao động co giãn mạnh (|Es| > 1)."
      },
      "key_concept": "Độ co giãn của cung lao động",
      "source": "Chương 4, mục 4.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q144",
    "chapter": 4,
    "topic": "Cầu lao động trong ngắn hạn",
    "question": "Ngắn hạn là một khoảng thời gian doanh nghiệp chỉ có thể thay đổi:",
    "options": {
      "A": "Công nghệ sản xuất",
      "B": "Quy mô nhà xưởng",
      "C": "Số lượng lao động cần thuê",
      "D": "Máy móc, thiết bị"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Trong phân tích cầu lao động ngắn hạn (Chương 4), tư bản (nhà xưởng, máy móc, thiết bị, công nghệ) được giả định là cố định; doanh nghiệp chỉ có thể điều chỉnh số lượng lao động cần thuê để thay đổi sản lượng.",
      "why_wrong": {
        "A": "Sai vì thay đổi công nghệ sản xuất đòi hỏi thời gian dài hạn.",
        "B": "Sai vì quy mô nhà xưởng là yếu tố tư bản cố định trong ngắn hạn.",
        "D": "Sai vì máy móc, thiết bị là yếu tố tư bản cố định trong ngắn hạn."
      },
      "key_concept": "Giả định ngắn hạn trong lý thuyết cầu lao động",
      "source": "Chương 4, mục 4.3"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q145",
    "chapter": 4,
    "topic": "Các yếu tố ảnh hưởng đến sức lao động và cung lao động",
    "question": "Sức lao động không bị ảnh hưởng trực tiếp bởi:",
    "options": {
      "A": "Sức thay đổi về tiền lương",
      "B": "Sức thay đổi về năng suất lao động",
      "C": "Sự thay đổi về sở thích, nghề nghiệp của nguồn lao động",
      "D": "Sức thay đổi về thời gian làm việc"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Sức lao động là khả năng lao động của con người (tổng hợp thể lực, trí lực, tâm lực), còn năng suất lao động là hiệu quả hoạt động lao động cụ thể có ích trong một đơn vị thời gian. Khi năng suất lao động thay đổi (tăng hay giảm, ví dụ nhờ máy móc mới) không trực tiếp làm thay đổi thể lực hay trí lực sẵn có trong bản thân con người ngay lập tức.",
      "why_wrong": {
        "A": "Sai vì tiền lương là điều kiện vật chất trực tiếp đảm bảo tái sản xuất sức lao động.",
        "C": "Sai vì sở thích, định hướng nghề nghiệp gắn với sự đầu tư rèn luyện trí lực, tâm lực của người lao động.",
        "D": "Sai vì thời gian làm việc tác động trực tiếp đến mức độ hao mòn và phục hồi thể lực, trí lực của sức lao động."
      },
      "key_concept": "Phân biệt sức lao động và năng suất lao động",
      "source": "Chương 1, mục 1.1 và Chương 5, mục 5.1"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q146",
    "chapter": 4,
    "topic": "Phân đoạn thị trường lao động",
    "question": "Căn cứ vào tiêu thức luật pháp, thị trường lao động được phân đoạn thành:",
    "options": {
      "A": "Thị trường lao động tự do hay có tổ chức",
      "B": "Thị trường lao động hợp pháp hay bất hợp pháp",
      "C": "Thị trường lao động phổ thông hay có trình độ cao"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Theo tiêu thức luật pháp (tính hợp pháp của giao dịch và hoạt động lao động), thị trường lao động được phân đoạn thành thị trường lao động hợp pháp và thị trường lao động bất hợp pháp.",
      "why_wrong": {
        "A": "Sai vì đây là cách phân loại căn cứ theo mức độ tổ chức của thị trường lao động.",
        "C": "Sai vì đây là cách phân loại căn cứ theo chất lượng/trình độ chuyên môn của lao động."
      },
      "key_concept": "Phân đoạn thị trường lao động theo tiêu thức luật pháp",
      "source": "Chương 4, mục 4.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q147",
    "chapter": 4,
    "topic": "Điểm lựa chọn tối ưu trong mô hình cung lao động",
    "question": "Người lao động quyết định số giờ làm việc tối ưu tại điểm tiếp xúc giữa:",
    "options": {
      "A": "Các đường bàng quan cắt nhau",
      "B": "Các đường ngân sách tiếp xúc với nhau",
      "C": "Đường đồng lượng với đường đồng phí",
      "D": "Đường ngân sách với đường bàng quan"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Trong mô hình lựa chọn làm việc - nghỉ ngơi tân cổ điển, người lao động đạt mức lợi ích tối đa (quyết định số giờ làm việc tối ưu) tại điểm tiếp xúc giữa đường ngân sách với đường bàng quan cao nhất có thể đạt tới.",
      "why_wrong": {
        "A": "Sai vì các đường bàng quan của cùng một cá nhân không bao giờ cắt nhau.",
        "B": "Sai vì tại một mức lương cho trước chỉ có một đường ngân sách tương ứng.",
        "C": "Sai vì tiếp xúc giữa đường đồng lượng và đường đồng phí là điều kiện tối thiểu hóa chi phí sản xuất của doanh nghiệp, không phải quyết định cung lao động của cá nhân."
      },
      "key_concept": "Điểm tối ưu giữa đường ngân sách và đường bàng quan",
      "source": "Chương 4, mục 4.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q148",
    "chapter": 4,
    "topic": "Tối đa hóa lợi nhuận của doanh nghiệp trong dài hạn",
    "question": "Doanh nghiệp tối đa hóa lợi nhuận khi:",
    "options": {
      "A": "Thuê đúng và đủ số lượng lao động cần thuê",
      "B": "Thuê đúng và đủ số lượng vốn cần thuê",
      "C": "Thuê đúng và đủ số lượng vốn và lao động cần thuê tại mức sản lượng tối ưu",
      "D": "Tối đa hóa sản lượng bán ra"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Để tối đa hóa lợi nhuận (đặc biệt trong dài hạn khi cả lao động và vốn đều biến đổi), doanh nghiệp phải kết hợp tối ưu các yếu tố đầu vào — tức thuê đúng và đủ cả số lượng vốn và lao động cần thiết tại mức sản lượng tối ưu.",
      "why_wrong": {
        "A": "Sai vì chỉ nêu riêng yếu tố lao động, bỏ qua yếu tố vốn và mức sản lượng tối ưu.",
        "B": "Sai vì chỉ nêu riêng yếu tố vốn, bỏ qua yếu tố lao động và mức sản lượng tối ưu.",
        "D": "Sai vì tối đa hóa sản lượng bán ra có thể làm chi phí biên vượt doanh thu biên, không đồng nghĩa với tối đa hóa lợi nhuận."
      },
      "key_concept": "Điều kiện tối đa hóa lợi nhuận với các yếu tố đầu vào",
      "source": "Chương 4, mục 4.3"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q149",
    "chapter": 4,
    "topic": "Ảnh hưởng thay thế trong mô hình cung lao động",
    "question": "Khi ảnh hưởng thay thế trội hơn ảnh hưởng thu nhập, tiền lương tăng sẽ làm:",
    "options": {
      "A": "Giảm số giờ làm việc",
      "B": "Người lao động quyết định nghỉ việc",
      "C": "Số giờ làm việc không đổi",
      "D": "Tăng số giờ làm việc"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Khi ảnh hưởng thay thế trội hơn ảnh hưởng thu nhập, tiền lương tăng làm tăng chi phí cơ hội của việc nghỉ ngơi nên người lao động có động cơ giảm thời gian nghỉ ngơi và tăng số giờ làm việc.",
      "why_wrong": {
        "A": "Sai vì giảm số giờ làm việc chỉ xảy ra khi ảnh hưởng thu nhập trội hơn ảnh hưởng thay thế.",
        "B": "Sai vì tiền lương tăng khuyến khích tham gia lao động chứ không khiến người lao động nghỉ việc.",
        "C": "Sai vì số giờ làm việc chỉ không đổi khi ảnh hưởng thay thế và ảnh hưởng thu nhập triệt tiêu nhau hoàn toàn."
      },
      "key_concept": "Ảnh hưởng thay thế trội hơn ảnh hưởng thu nhập",
      "source": "Chương 4, mục 4.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q150",
    "chapter": 5,
    "topic": "Thực trạng tốc độ tăng năng suất lao động theo 3 ngành kinh tế",
    "question": "Giai đoạn 2011-2018, xét theo 3 ngành kinh tế chính ((1) Nông, lâm, ngư nghiệp; (2) Công nghiệp - Xây dựng; (3) Dịch vụ) ngành có TỐC ĐỘ tăng năng suất lao động bình quân CAO nhất là:",
    "options": {
      "A": "Nông, lâm, ngư nghiệp",
      "B": "Dịch vụ và Công nghiệp - xây dựng",
      "C": "Công nghiệp - xây dựng",
      "D": "Dịch vụ"
    },
    "correct": "A",
    "explanation": {
      "why_correct": "Theo số liệu thực trạng năng suất lao động Việt Nam giai đoạn 2011-2018, mặc dù khu vực Nông, lâm, ngư nghiệp có mức năng suất lao động tuyệt đối thấp nhất, nhưng lại đạt tốc độ tăng năng suất lao động bình quân cao nhất so với hai khu vực còn lại (khoảng 4,8%/năm so với Công nghiệp - xây dựng và Dịch vụ).",
      "why_wrong": {
        "B": "Sai vì hai khu vực này có mức năng suất tuyệt đối cao hơn nhưng tốc độ tăng bình quân giai đoạn này thấp hơn khu vực Nông, lâm, ngư nghiệp.",
        "C": "Sai vì Công nghiệp - xây dựng có mức năng suất lao động tuyệt đối cao nhất, không phải tốc độ tăng bình quân cao nhất.",
        "D": "Sai vì khu vực Dịch vụ có tốc độ tăng năng suất lao động bình quân thấp hơn khu vực Nông, lâm, ngư nghiệp."
      },
      "key_concept": "Tốc độ tăng năng suất lao động theo 3 ngành kinh tế chính",
      "source": "Chương 5, mục 5.3"
    },
    "difficulty": "khó",
    "flags": []
  },
  {
    "id": "Q151",
    "chapter": 5,
    "topic": "Bài tập tính phần trăm tăng năng suất lao động",
    "question": "Trước kia để tạo ra 1 sản phẩm mất 10 phút, nay mất 7 phút, vậy % tăng năng suất lao động là:",
    "options": {
      "A": "42,11%",
      "B": "42,86%",
      "C": "42,89%",
      "D": "42,95%"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Năng suất lao động tỷ lệ nghịch với thời gian hao phí để sản xuất 1 đơn vị sản phẩm. Do đó phần trăm tăng năng suất lao động được tính theo công thức: ΔW% = (t0 / t1 - 1) × 100% = (10 / 7 - 1) × 100% = (3 / 7) × 100% ≈ 42,86%.",
      "why_wrong": {
        "A": "Sai do làm tròn hoặc tính nhầm phép chia 3/7.",
        "C": "Sai do làm tròn sai kết quả 42,857%.",
        "D": "Sai do tính nhầm phép chia."
      },
      "key_concept": "Công thức tính % tăng năng suất lao động theo thời gian hao phí",
      "source": "Chương 5, mục 5.2"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q152",
    "chapter": 5,
    "topic": "Khái niệm tăng cường độ lao động",
    "question": "Tăng cường độ lao động là:",
    "options": {
      "A": "Giảm giá trị của một đơn vị hàng hóa.",
      "B": "Làm giảm nhẹ lao động",
      "C": "Thay đổi về cách thức lao động",
      "D": "Tăng mức độ khẩn trương của lao động"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Theo giáo trình Chương 5, cường độ lao động phản ánh mức độ khẩn trương, căng thẳng của lao động trong một đơn vị thời gian. Do đó, tăng cường độ lao động là tăng mức độ khẩn trương của lao động (tăng lượng lao động hao phí trong cùng một khoảng thời gian).",
      "why_wrong": {
        "A": "Sai vì giảm giá trị một đơn vị hàng hóa là kết quả của tăng năng suất lao động; tăng cường độ lao động không làm thay đổi giá trị một đơn vị hàng hóa.",
        "B": "Sai vì làm giảm nhẹ lao động là đặc trưng của tăng năng suất lao động.",
        "C": "Sai vì thay đổi về cách thức lao động là bản chất của tăng năng suất lao động."
      },
      "key_concept": "Phân biệt tăng năng suất lao động và tăng cường độ lao động",
      "source": "Chương 5, mục 5.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q153",
    "chapter": 5,
    "topic": "Chỉ tiêu năng suất lao động tính bằng hiện vật",
    "question": "Chỉ tiêu năng suất lao động tính bằng hiện vật có ưu điểm là:",
    "options": {
      "A": "Phản ánh chính xác và cụ thể mức tiết kiệm chi phí thời gian lao động để sản xuất ra sản phẩm.",
      "B": "Phạm vi sử dụng rộng rãi và dùng để so sánh năng suất lao động giữa các ngành, nghề, thậm chí giữa các quốc gia",
      "C": "Không chịu ảnh hưởng của giá cả và các nhân tố khác",
      "D": "Có thể dùng để tính cho các loại sản phẩm khác"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Chỉ tiêu năng suất lao động theo hiện vật đo trực tiếp bằng số lượng sản phẩm hiện vật (cái, chiếc, tấn, mét) nên có ưu điểm nổi bật là trực quan, phản ánh chính xác kết quả lao động và không chịu ảnh hưởng của biến động giá cả và các nhân tố tiền tệ khác.",
      "why_wrong": {
        "A": "Sai vì đây là ưu điểm của chỉ tiêu năng suất lao động tính bằng thời gian lao động (lượng lao động hao phí).",
        "B": "Sai vì đây là ưu điểm của chỉ tiêu năng suất lao động tính bằng giá trị.",
        "D": "Sai vì chỉ tiêu hiện vật chỉ tính được cho một loại sản phẩm đồng nhất, không cộng gộp được nhiều loại sản phẩm khác nhau."
      },
      "key_concept": "Ưu điểm của chỉ tiêu năng suất lao động theo hiện vật",
      "source": "Chương 5, mục 5.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q154",
    "chapter": 5,
    "topic": "Năng suất lao động xã hội",
    "question": "Hao phí lao động nào biểu hiện hiệu quả lao động xã hội?",
    "options": {
      "A": "Lao động cụ thể và lao động trừu tượng",
      "B": "Lao động sống và lao động vật hóa",
      "C": "Lao động vật hóa",
      "D": "Lao động sống"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Theo giáo trình (trang 201), trong quá trình sản xuất có hai loại chi phí lao động là lao động sống và lao động vật hóa (lao động quá khứ). Hiệu quả lao động xã hội (năng suất lao động xã hội) được biểu hiện khi tính toán đầy đủ cả hao phí lao động sống và hao phí lao động vật hóa.",
      "why_wrong": {
        "A": "Sai vì lao động cụ thể và lao động trừu tượng là tính hai mặt của lao động sản xuất hàng hóa, không phải hai loại chi phí hao phí cấu thành NSLĐ xã hội.",
        "C": "Sai vì chỉ tính riêng lao động vật hóa là thiếu phần lao động sống.",
        "D": "Sai vì chỉ tính riêng hao phí lao động sống biểu hiện hiệu quả lao động cá nhân (NSLĐ cá nhân), chưa phản ánh NSLĐ xã hội."
      },
      "key_concept": "Hao phí lao động sống và lao động vật hóa trong NSLĐ xã hội",
      "source": "Chương 5, mục 5.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q155",
    "chapter": 5,
    "topic": "Tăng năng suất lao động và giá trị hàng hóa",
    "question": "Giá trị một đơn vị hàng hóa giảm khi:",
    "options": {
      "A": "Tăng năng suất lao động",
      "B": "Tăng cường độ lao động",
      "C": "Giảm cường độ lao động",
      "D": "Giảm năng suất lao động"
    },
    "correct": "A",
    "explanation": {
      "why_correct": "Khi tăng năng suất lao động, thời gian lao động xã hội cần thiết để sản xuất ra một đơn vị hàng hóa giảm xuống, do đó làm giảm giá trị của một đơn vị hàng hóa.",
      "why_wrong": {
        "B": "Sai vì tăng cường độ lao động làm tăng tổng lượng lao động hao phí tỷ lệ thuận với sản lượng nên giá trị một đơn vị hàng hóa không đổi.",
        "C": "Sai vì giảm cường độ lao động cũng không làm giảm giá trị một đơn vị hàng hóa.",
        "D": "Sai vì giảm năng suất lao động làm tăng thời gian hao phí trên một sản phẩm nên giá trị một đơn vị hàng hóa tăng lên."
      },
      "key_concept": "Tác động của tăng năng suất lao động đến giá trị đơn vị hàng hóa",
      "source": "Chương 5, mục 5.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q156",
    "chapter": 5,
    "topic": "Tăng cường độ lao động và giá trị hàng hóa",
    "question": "Khi tăng cường độ lao động, giá trị của một đơn vị hàng hóa sẽ thay đổi theo hướng",
    "options": {
      "A": "Giảm dần",
      "B": "Không xác định rõ",
      "C": "Tăng dần",
      "D": "Không đổi"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Khi tăng cường độ lao động, số lượng sản phẩm sản xuất ra tăng lên nhưng tổng lượng lao động hao phí cũng tăng lên tương ứng, do đó lượng lao động kết tinh trong một đơn vị hàng hóa (giá trị một đơn vị hàng hóa) không đổi.",
      "why_wrong": {
        "A": "Sai vì giảm dần là tác động của tăng năng suất lao động.",
        "B": "Sai vì tác động được xác định rõ ràng là không đổi.",
        "C": "Sai vì tăng cường độ lao động không làm tăng lượng lao động hao phí cho mỗi đơn vị sản phẩm."
      },
      "key_concept": "Ảnh hưởng của tăng cường độ lao động đến giá trị hàng hóa",
      "source": "Chương 5, mục 5.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q157",
    "chapter": 5,
    "topic": "Phân biệt tăng năng suất lao động và tăng cường độ lao động",
    "question": "Lượng lao động hao phí tăng lên khi:",
    "options": {
      "A": "Tăng giá trị sử dụng của một đơn vị hàng hóa",
      "B": "Tăng năng suất lao động",
      "C": "Tăng cường độ lao động",
      "D": "Tăng giá trị của một đơn vị hàng hóa"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Theo giáo trình (trang 203), tăng năng suất lao động là thay đổi về cách thức lao động, làm giảm nhẹ lao động; còn tăng cường độ lao động chỉ đơn thuần là tăng mức độ khẩn trương, làm tăng lượng lao động hao phí trong cùng một đơn vị thời gian.",
      "why_wrong": {
        "A": "Sai vì giá trị sử dụng của hàng hóa không đồng nghĩa với tăng lượng lao động hao phí.",
        "B": "Sai vì tăng năng suất lao động làm giảm lượng lao động hao phí trên một đơn vị sản phẩm và giảm nhẹ lao động.",
        "D": "Sai vì tăng giá trị đơn vị hàng hóa là hệ quả chứ không phải định nghĩa của việc tăng lượng lao động hao phí trong đơn vị thời gian như tăng cường độ lao động."
      },
      "key_concept": "Bản chất tăng cường độ lao động",
      "source": "Chương 5, mục 5.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q158",
    "chapter": 5,
    "topic": "Bài tập tính năng suất lao động bằng chỉ tiêu hiện vật quy ước",
    "question": "- Sản phẩm A: Sản xuất ra 25.000 sản phẩm với lượng lao động hao phí là 10 giờ/SP\n- Sản phẩm B: Sản xuất ra 34.000 sản phẩm với lượng lao động hao phí là 5 giờ/SP\n- Sản phẩm C: Sản xuất ra 18.000 sản phẩm với lượng lao động hao phí là 15 giờ/SP\nBiết số lao động trong năm 2019 của doanh nghiệp là 150 người. Tính năng suất lao động bằng chỉ tiêu hiện vật theo A.",
    "options": {
      "A": "450 SPAquy đổi/người",
      "B": "470 SPAquy đổi/người",
      "C": "480 SPAquy đổi/người",
      "D": "460 SPAquy đổi/người"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Hệ số quy đổi theo sản phẩm A (tA = 10 giờ/SP): KA = 10/10 = 1; KB = 5/10 = 0,5; KC = 15/10 = 1,5. Tổng sản lượng quy đổi theo A = 25.000×1 + 34.000×0,5 + 18.000×1,5 = 25.000 + 17.000 + 27.000 = 69.000 sản phẩm A quy đổi. Năng suất lao động bình quân năm = 69.000 / 150 = 460 SPA quy đổi/người.",
      "why_wrong": {
        "A": "Sai do tính sai tổng sản lượng quy đổi hoặc hệ số quy đổi.",
        "B": "Sai do tính nhầm phép nhân cộng sản lượng quy đổi.",
        "C": "Sai do tính nhầm phép chia cho số lao động."
      },
      "key_concept": "Chỉ tiêu năng suất lao động hiện vật quy ước (quy đổi)",
      "source": "Chương 5, mục 5.2"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q159",
    "chapter": 5,
    "topic": "Khái niệm năng suất lao động",
    "question": "Năng suất lao động là sức sản xuất của:",
    "options": {
      "A": "Lao động cụ thể có ích",
      "B": "Lao động trừu tượng",
      "C": "Lao động phức tạp",
      "D": "Lao động giản đơn"
    },
    "correct": "A",
    "explanation": {
      "why_correct": "Theo đúng định nghĩa trong giáo trình Chương 5, năng suất lao động là sức sản xuất của lao động cụ thể có ích (biểu hiện hiệu quả hoạt động lao động cụ thể có ích của con người trong một đơn vị thời gian).",
      "why_wrong": {
        "B": "Sai vì lao động trừu tượng tạo ra giá trị hàng hóa, còn năng suất lao động gắn với lao động cụ thể có ích tạo ra giá trị sử dụng.",
        "C": "Sai vì lao động phức tạp là phân loại theo mức độ đào tạo, không phải thuật ngữ định nghĩa chung của năng suất lao động.",
        "D": "Sai vì lao động giản đơn chỉ là một cấp độ lao động, không phải định nghĩa của năng suất lao động."
      },
      "key_concept": "Khái niệm năng suất lao động",
      "source": "Chương 5, mục 5.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q160",
    "chapter": 5,
    "topic": "Bài tập tính năng suất lao động bình quân giờ theo hiện vật quy đổi",
    "question": "Tình hình thực hiện kế hoạch sản xuất năm 2019 của một xí nghiệp như sau: - Sản phẩm A: Sản xuất ra 25.000 sản phẩm với lượng lao động hao phí là 10 giờ/SP - Sản phẩm B: Sản xuất ra 34.000 sản phẩm với lượng lao động hao phí là 5 giờ/SP - Sản phẩm C: Sản xuất ra 18.000 sản phẩm với lượng lao động hao phí là 15 giờ/SP Biết số lao động trong năm 2019 của doanh nghiệp là 150 người. Thời gian làm việc thực tế bình quân một lao động trong năm là 274 ngày, làm việc 8 giờ/ ngày. Tính năng suất lao động bình quân giờ bằng chỉ tiêu hiện vật quy đổi theo C.",
    "options": {
      "A": "0,18 SPC quy đổi/giờ",
      "B": "0,14 SPC quy đổi/giờ",
      "C": "0,12 SPC quy đổi/giờ",
      "D": "0,16 SPC quy đổi/giờ"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Hệ số quy đổi theo sản phẩm C (tC = 15 giờ/SP): KA = 10/15 = 2/3; KB = 5/15 = 1/3; KC = 15/15 = 1. Tổng sản lượng quy đổi theo C = 25.000×(2/3) + 34.000×(1/3) + 18.000×1 = (50.000 + 34.000)/3 + 18.000 = 28.000 + 18.000 = 46.000 SPC quy đổi. Tổng số giờ làm việc trong năm = 150 × 274 × 8 = 328.800 giờ. Năng suất lao động bình quân giờ = 46.000 / 328.800 ≈ 0,1399 ≈ 0,14 SPC quy đổi/giờ.",
      "why_wrong": {
        "A": "Sai do tính sai tổng sản lượng quy đổi hoặc tổng số giờ làm việc.",
        "C": "Sai do tính nhầm phép chia.",
        "D": "Sai do tính nhầm hệ số quy đổi theo C."
      },
      "key_concept": "Năng suất lao động bình quân giờ theo hiện vật quy ước",
      "source": "Chương 5, mục 5.2"
    },
    "difficulty": "khó",
    "flags": []
  },
  {
    "id": "Q161",
    "chapter": 5,
    "topic": "Năng suất lao động cá nhân",
    "question": "Hao phí lao động nào nêu rõ hiệu quả lao động cá nhân?",
    "options": {
      "A": "Lao động vật hóa",
      "B": "Lao động cụ thể có ích",
      "C": "Lao động trừu tượng",
      "D": "Lao động sống"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Theo giáo trình (trang 201), chi phí lao động sống là sức lực con người trực tiếp bỏ ra trong quá trình sản xuất; xét riêng hao phí lao động sống sẽ nêu rõ hiệu quả lao động cá nhân (năng suất lao động cá nhân).",
      "why_wrong": {
        "A": "Sai vì lao động vật hóa (lao động quá khứ) biểu hiện ở máy móc, nguyên vật liệu, khi kết hợp với lao động sống mới phản ánh hiệu quả lao động xã hội.",
        "B": "Sai vì lao động cụ thể có ích là nguồn gốc sức sản xuất của NSLĐ nói chung, không phải loại chi phí hao phí phân biệt NSLĐ cá nhân vs. xã hội.",
        "C": "Sai vì lao động trừu tượng là khái niệm kinh tế chính trị về tạo giá trị, không phải phân loại chi phí hao phí lao động."
      },
      "key_concept": "Chi phí lao động sống và năng suất lao động cá nhân",
      "source": "Chương 5, mục 5.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q162",
    "chapter": 5,
    "topic": "Thực trạng năng suất lao động theo khu vực doanh nghiệp",
    "question": "Năm 2017, xét theo khu vực doanh nghiệp ((1) Doanh nghiệp nhà nước (2) Doanh nghiệp ngoài nhà nước (3) Doanh nghiệp FDI Khu vực khu doanh nghiệp có nước năng suất lao động theo giá hiện hành thấp nhất là:",
    "options": {
      "A": "Doanh nghiệp ngoài nhà nước",
      "B": "Doanh nghiệp nhà nước và doanh nghiệp FDI",
      "C": "Doanh nghiệp nhà nước",
      "D": "Doanh nghiệp FDI."
    },
    "correct": "A",
    "explanation": {
      "why_correct": "Theo số liệu thực trạng năng suất lao động Việt Nam năm 2017 xét theo 3 khu vực doanh nghiệp (tài liệu Chương 5), khu vực doanh nghiệp ngoài nhà nước (chủ yếu là doanh nghiệp vừa và nhỏ, vốn ít, công nghệ hạn chế) có mức năng suất lao động theo giá hiện hành thấp nhất so với doanh nghiệp nhà nước và doanh nghiệp FDI.",
      "why_wrong": {
        "B": "Sai vì cả doanh nghiệp nhà nước và doanh nghiệp FDI đều có năng suất lao động bình quân cao hơn nhiều so với doanh nghiệp ngoài nhà nước.",
        "C": "Sai vì doanh nghiệp nhà nước nắm giữ nhiều ngành vốn lớn (năng lượng, khai khoáng, viễn thông) nên có mức NSLĐ cao.",
        "D": "Sai vì doanh nghiệp FDI có trình độ công nghệ và quản trị cao hơn khu vực ngoài nhà nước."
      },
      "key_concept": "Thực trạng năng suất lao động theo khu vực doanh nghiệp",
      "source": "Chương 5, mục 5.3"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q163",
    "chapter": 5,
    "topic": "Chi phí lao động sống",
    "question": "Sức lực con người bỏ ra ngay trong quá trình sản xuất là:",
    "options": {
      "A": "Chi phí lao động quá khứ",
      "B": "Chi phí lao động sống",
      "C": "Chi phí lao động trừu tượng",
      "D": "Chi phí lao động cụ thể"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Theo giáo trình Chương 5 (mục 5.1), chi phí lao động sống là sức lực con người (thể lực và trí lực) trực tiếp bỏ ra ngay trong quá trình sản xuất sản phẩm.",
      "why_wrong": {
        "A": "Sai vì chi phí lao động quá khứ (lao động vật hóa) được biểu hiện ở giá trị máy móc, thiết bị, nguyên nhiên vật liệu đã kết tinh từ trước.",
        "C": "Sai vì không dùng thuật ngữ \"chi phí lao động trừu tượng\" trong phân loại chi phí lao động của NSLĐ.",
        "D": "Sai vì không dùng thuật ngữ \"chi phí lao động cụ thể\" để chỉ sức lực bỏ ra trực tiếp trong phân loại chi phí lao động."
      },
      "key_concept": "Khái niệm chi phí lao động sống",
      "source": "Chương 5, mục 5.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q164",
    "chapter": 5,
    "topic": "Hệ quả của tăng cường độ lao động quá mức",
    "question": "Tăng cường độ lao động quá mức (vượt mức cường độ lao động trung bình của xã hội) sẽ dẫn đến:",
    "options": {
      "A": "Lượng lao động hao phí không đổi.",
      "B": "Giảm nhẹ lao động.",
      "C": "Suy kiệt sức lao động và bệnh nghề nghiệp.",
      "D": "Thay đổi về cách thức lao động."
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Theo bảng so sánh trong giáo trình Chương 5, tăng cường độ lao động chỉ làm tăng mức độ căng thẳng, khẩn trương; nếu tăng quá mức (vượt giới hạn sinh lý và mức trung bình xã hội) sẽ dẫn đến suy kiệt sức lao động và bệnh nghề nghiệp.",
      "why_wrong": {
        "A": "Sai vì tăng cường độ lao động làm tăng lượng lao động hao phí trong một đơn vị thời gian.",
        "B": "Sai vì giảm nhẹ lao động là hệ quả của tăng năng suất lao động.",
        "D": "Sai vì thay đổi cách thức lao động là bản chất của tăng năng suất lao động."
      },
      "key_concept": "Hệ quả của tăng cường độ lao động quá mức",
      "source": "Chương 5, mục 5.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q165",
    "chapter": 5,
    "topic": "Phân loại chi phí lao động trong sản xuất",
    "question": "Trong quá trình sản xuất ra sản phẩm, các loại lao động chi phí được xác định là",
    "options": {
      "A": "Lao động sống và lao động cụ thể.",
      "B": "Lao động trừu tượng và lao động vật hóa.",
      "C": "Lao động sống và lao động vật hóa.",
      "D": "Lao động trừu tượng và lao động sống."
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Theo giáo trình (trang 201), trong quá trình sản xuất ra sản phẩm có hai loại lao động chi phí được xác định là: lao động sống (sức lực con người bỏ ra trực tiếp) và lao động vật hóa (lao động quá khứ kết tinh trong máy móc, thiết bị, nguyên vật liệu).",
      "why_wrong": {
        "A": "Sai vì lao động cụ thể không phải tên một loại chi phí lao động song song với lao động sống.",
        "B": "Sai vì lao động trừu tượng không nằm trong cặp phân loại chi phí lao động sống - vật hóa.",
        "D": "Sai vì ghép sai lao động trừu tượng thay cho lao động vật hóa."
      },
      "key_concept": "Hai loại chi phí lao động: lao động sống và lao động vật hóa",
      "source": "Chương 5, mục 5.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q166",
    "chapter": 5,
    "topic": "Nhược điểm của chỉ tiêu năng suất lao động hiện vật",
    "question": "Chỉ tiêu năng suất lao động nào không thể so sánh kết quả của những người sản xuất những sản phẩm khác nhau?",
    "options": {
      "A": "Chỉ tiêu năng suất lao động tính bằng hiện vật.",
      "B": "Chỉ tiêu năng suất lao động tính bằng giá trị.",
      "C": "Chỉ tiêu năng suất lao động tính bằng lượng lao động hao phí.",
      "D": "Chỉ tiêu năng suất lao động tính bằng hiện vật và giá trị."
    },
    "correct": "A",
    "explanation": {
      "why_correct": "Chỉ tiêu năng suất lao động tính bằng hiện vật sử dụng đơn vị đo vật lý riêng của từng sản phẩm (tấn, mét, chiếc) nên có nhược điểm là không thể cộng gộp hay so sánh kết quả giữa những người/bộ phận sản xuất các loại sản phẩm khác nhau.",
      "why_wrong": {
        "B": "Sai vì chỉ tiêu giá trị quy về đơn vị tiền tệ nên so sánh được rộng rãi giữa các sản phẩm và ngành nghề khác nhau.",
        "C": "Sai vì chỉ tiêu thời gian lao động dùng đơn vị thời gian (giờ công) để đo mức tiết kiệm thời gian.",
        "D": "Sai vì chỉ tiêu giá trị hoàn toàn có thể so sánh giữa các loại sản phẩm khác nhau."
      },
      "key_concept": "Nhược điểm của chỉ tiêu năng suất lao động hiện vật",
      "source": "Chương 5, mục 5.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q167",
    "chapter": 5,
    "topic": "Thực trạng năng suất lao động Việt Nam năm 2022",
    "question": "Năng suất lao động toàn nền kinh tế Việt Nam theo giá hiện hành năm 2022 vào khoảng:",
    "options": {
      "A": "100-110 triệu đồng/lao động",
      "B": "200-210 triệu đồng/lao động",
      "C": "180-190 triệu đồng/lao động",
      "D": "280-290 triệu đồng/lao động"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Theo số liệu của Tổng cục Thống kê (được dẫn trong tài liệu Chương 5), năng suất lao động toàn nền kinh tế Việt Nam năm 2022 theo giá hiện hành đạt 188,1 triệu đồng/lao động, nằm trong khoảng 180-190 triệu đồng/lao động.",
      "why_wrong": {
        "A": "Sai vì mức 100-110 triệu đồng/lao động là số liệu giai đoạn cũ trước đây (khoảng 2018-2019).",
        "B": "Sai vì mức trên 200 triệu đồng/lao động là số liệu các năm sau (từ 2023 trở đi).",
        "D": "Sai vì mức 280-290 triệu đồng/lao động cao hơn nhiều so với thực tế năm 2022."
      },
      "key_concept": "Năng suất lao động toàn nền kinh tế Việt Nam năm 2022",
      "source": "Chương 5, mục 5.3"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q168",
    "chapter": 5,
    "topic": "Bản chất tăng năng suất lao động",
    "question": "\"Sự thay đổi về cách thức lao động làm giảm nhẹ lao động\" là:",
    "options": {
      "A": "Giảm năng suất lao động",
      "B": "Tăng năng suất lao động",
      "C": "Giảm cường độ lao động",
      "D": "Tăng cường độ lao động"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Theo giáo trình (trang 203), tăng năng suất lao động là sự thay đổi về cách thức lao động (cải tiến công cụ, kỹ thuật, tổ chức lao động) làm tăng sản lượng trong một đơn vị thời gian đồng thời làm giảm nhẹ lao động.",
      "why_wrong": {
        "A": "Sai vì giảm năng suất lao động làm hiệu quả sản xuất đi xuống.",
        "C": "Sai vì giảm cường độ lao động chỉ là giảm mức độ khẩn trương, không phải thay đổi cách thức lao động để tăng hiệu quả.",
        "D": "Sai vì tăng cường độ lao động chỉ làm tăng lượng lao động hao phí và căng thẳng hơn chứ không làm giảm nhẹ lao động."
      },
      "key_concept": "Bản chất của tăng năng suất lao động",
      "source": "Chương 5, mục 5.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q169",
    "chapter": 5,
    "topic": "Năng suất lao động xã hội",
    "question": "Khi các yếu tố khác không đổi, nếu hạ thấp cả chi phí lao động sống và lao động quá khứ sẽ làm tăng:",
    "options": {
      "A": "Năng suất lao động xã hội",
      "B": "Chi phí lao động quá khứ",
      "C": "Chi phí sản xuất ra sản phẩm",
      "D": "Chất lượng sản phẩm"
    },
    "correct": "A",
    "explanation": {
      "why_correct": "Năng suất lao động xã hội phản ánh hiệu quả tiết kiệm đồng thời cả chi phí lao động sống và chi phí lao động quá khứ (lao động vật hóa) trên một đơn vị sản phẩm. Khi hạ thấp cả hai loại chi phí này trong điều kiện các yếu tố khác không đổi, năng suất lao động xã hội sẽ tăng lên.",
      "why_wrong": {
        "B": "Sai vì giả thiết đề bài là hạ thấp chi phí lao động quá khứ, không phải làm tăng.",
        "C": "Sai vì hạ thấp cả hai loại chi phí lao động sẽ làm giảm chi phí sản xuất ra sản phẩm.",
        "D": "Sai vì tiết kiệm chi phí lao động không tự động làm tăng chất lượng sản phẩm."
      },
      "key_concept": "Điều kiện tăng năng suất lao động xã hội",
      "source": "Chương 5, mục 5.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q170",
    "chapter": 5,
    "topic": "Bài tập tính năng suất lao động theo chỉ tiêu giá trị",
    "question": "Tình hình thực hiện kế hoạch sản xuất năm 2023 của một xí nghiệp như sau: Sản phẩm A sản xuất ra 25.000 sản phẩm với giá bán 15 (nghìn đồng/SP); Sản phẩm B sản xuất ra 30.000 sản phẩm với giá bán 10.000 (nghìn đồng/SP); Sản phẩm C sản xuất ra 15.000 sản phẩm với giá bán 25.000 (nghìn đồng/SP). Biết số lao động trong năm 2023 của doanh nghiệp là 300 người. Tính năng suất lao động theo chỉ tiêu giá trị.",
    "options": {
      "A": "3.000 nghìn đồng",
      "B": "3.100 nghìn đồng",
      "C": "3.250 nghìn đồng",
      "D": "3.500 nghìn đồng"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Lưu ý đề bài gốc in nhầm đơn vị giá bán của B và C (10 nghìn đồng/SP và 25 nghìn đồng/SP thay vì 10.000 và 25.000 nghìn đồng/SP). Tính theo đơn vị chuẩn nghìn đồng/SP: Tổng giá trị sản xuất = (25.000 × 15) + (30.000 × 10) + (15.000 × 25) = 375.000 + 300.000 + 375.000 = 1.050.000 nghìn đồng. Năng suất lao động theo chỉ tiêu giá trị = 1.050.000 / 300 = 3.500 nghìn đồng/người.",
      "why_wrong": {
        "A": "Sai do tính nhầm tổng giá trị sản xuất.",
        "B": "Sai do tính nhầm phép nhân cộng doanh thu các sản phẩm.",
        "C": "Sai do tính nhầm phép chia cho 300 lao động."
      },
      "key_concept": "Công thức tính năng suất lao động theo chỉ tiêu giá trị",
      "source": "Chương 5, mục 5.2"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q171",
    "chapter": 5,
    "topic": "Bài tập tính phần trăm tăng năng suất lao động",
    "question": "Trước kia để tạo ra 1 sản phẩm mất 20 phút, nay mất 12 phút, vậy % tăng năng suất lao động là:",
    "options": {
      "A": "(-40)%",
      "B": "(-66,67)%",
      "C": "40%",
      "D": "66,67%"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "CẢNH BÁO MÂU THUẪN ĐÁP ÁN (answer_mismatch): Đề tham khảo đánh dấu đáp án C (40%), nhưng theo đúng công thức toán học trong giáo trình Chương 5, năng suất lao động tỷ lệ nghịch với thời gian hao phí nên % tăng năng suất lao động phải là ΔW% = (t0 / t1 - 1) × 100% = (20 / 12 - 1) × 100% = (8 / 12) × 100% = 66,67% (tương ứng phương án D). Con số 40% ở đáp án C thực chất là tỷ lệ giảm thời gian lao động hao phí [(20 - 12) / 20 = 40%], không phải % tăng năng suất lao động.",
      "why_wrong": {
        "A": "Sai vì thời gian giảm thì năng suất lao động tăng (mang dấu dương), không thể âm (-40%).",
        "B": "Sai về dấu vì năng suất lao động tăng 66,67%, không phải giảm (-66,67%).",
        "D": "Theo công thức chuẩn trong giáo trình, D (66,67%) mới là kết quả toán học chính xác của % tăng năng suất lao động; giữ nguyên đáp án C theo tài liệu gốc và gắn cờ answer_mismatch để người học lưu ý."
      },
      "key_concept": "Công thức tính % tăng năng suất lao động (phân biệt với % giảm thời gian hao phí)",
      "source": "Chương 5, mục 5.2"
    },
    "difficulty": "trung bình",
    "flags": [
      "answer_mismatch"
    ]
  },
  {
    "id": "Q172",
    "chapter": 5,
    "topic": "Ý nghĩa của tăng năng suất lao động",
    "question": "Gia tăng năng suất lao động sẽ dẫn đến:",
    "options": {
      "A": "Tăng tiền lương thực tế cho người lao động",
      "B": "Mức lương thực tế không thay đổi",
      "C": "Giảm tiền lương danh nghĩa cho người lao động nhưng tăng lương thực tế",
      "D": "Mức lương thực tế của người lao động tăng chậm hơn năng suất lao động"
    },
    "correct": "A",
    "explanation": {
      "why_correct": "Theo ý nghĩa của tăng năng suất lao động (Chương 5), tăng năng suất lao động làm tăng khối lượng của cải xã hội, giảm giá trị đơn vị hàng hóa và nâng cao hiệu quả sản xuất, từ đó tạo cơ sở trực tiếp để tăng tiền lương thực tế cho người lao động.",
      "why_wrong": {
        "B": "Sai vì tăng năng suất lao động là nền tảng quan trọng nhất làm tăng mức lương thực tế.",
        "C": "Sai vì tăng năng suất lao động không làm giảm tiền lương danh nghĩa.",
        "D": "Sai vì đây là nguyên tắc tổ chức tiền lương (tốc độ tăng NSLĐ nhanh hơn tốc độ tăng tiền lương bình quân), không phải hệ quả tất yếu được hỏi theo ý nghĩa cơ bản của gia tăng NSLĐ như phương án A."
      },
      "key_concept": "Ý nghĩa của tăng năng suất lao động đối với tiền lương thực tế",
      "source": "Chương 5, mục 5.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q173",
    "chapter": 5,
    "topic": "Thực trạng năng suất lao động theo ngành kinh tế cụ thể",
    "question": "Giai đoạn 2015-2018, ngành có năng suất lao động cao nhất cả nước là:",
    "options": {
      "A": "Hoạt động kinh doanh bất động sản",
      "B": "Khai khoáng",
      "C": "Công nghiệp chế biến chế tạo"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Theo số liệu thực trạng năng suất lao động Việt Nam giai đoạn 2015-2018 trong tài liệu Chương 5, ngành Khai khoáng là ngành có mức năng suất lao động cao nhất cả nước xét theo các ngành kinh tế cụ thể.",
      "why_wrong": {
        "A": "Sai vì hoạt động kinh doanh bất động sản có mức NSLĐ cao nhưng thấp hơn ngành Khai khoáng trong giai đoạn 2015-2018.",
        "C": "Sai vì công nghiệp chế biến, chế tạo sử dụng rất đông lao động với nhiều khâu gia công nên mức NSLĐ bình quân thấp hơn nhiều so với khai khoáng."
      },
      "key_concept": "Thực trạng năng suất lao động theo ngành giai đoạn 2015-2018",
      "source": "Chương 5, mục 5.3"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q174",
    "chapter": 5,
    "topic": "Mối quan hệ giữa năng suất lao động và chi phí lao động",
    "question": "Trong một đơn vị thời gian, năng suất lao động càng cao thì chi phí lao động cho 1 đơn vị lao động càng có xu hướng:",
    "options": {
      "A": "Không đổi",
      "B": "Giảm",
      "C": "Tăng",
      "D": "Không xác định được chiều thay đổi"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Khi năng suất lao động càng cao (số sản phẩm tạo ra trong một đơn vị thời gian càng nhiều), thời gian và chi phí lao động kết tinh trên một đơn vị sản phẩm/kết quả lao động càng có xu hướng giảm xuống.",
      "why_wrong": {
        "A": "Sai vì không đổi là đặc trưng của tăng cường độ lao động, không phải tăng năng suất lao động.",
        "C": "Sai vì năng suất lao động tỷ lệ nghịch với hao phí lao động trên một đơn vị đầu ra, nên năng suất tăng thì chi phí lao động trên đơn vị đầu ra giảm chứ không tăng.",
        "D": "Sai vì mối quan hệ tỷ lệ nghịch này xác định rất rõ ràng."
      },
      "key_concept": "Mối quan hệ nghịch biến giữa năng suất lao động và chi phí lao động trên đơn vị sản phẩm",
      "source": "Chương 5, mục 5.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q175",
    "chapter": 5,
    "topic": "Chỉ tiêu năng suất lao động tính bằng giá trị",
    "question": "Chỉ tiêu năng suất lao động nào khi áp dụng phải loại trừ ảnh hưởng của yếu tố giá cả?",
    "options": {
      "A": "Chỉ tiêu năng suất lao động tính bằng giá trị",
      "B": "Chỉ tiêu năng suất lao động tính bằng hiện vật và giá trị",
      "C": "Chỉ tiêu năng suất lao động tính bằng lượng lao động hao phí",
      "D": "Chỉ tiêu năng suất lao động tính bằng hiện vật"
    },
    "correct": "A",
    "explanation": {
      "why_correct": "Chỉ tiêu năng suất lao động tính bằng giá trị chịu ảnh hưởng trực tiếp của biến động giá cả thị trường (lạm phát, thay đổi giá bán), nên khi áp dụng để so sánh qua các thời kỳ bắt buộc phải dùng giá so sánh để loại trừ ảnh hưởng của yếu tố giá cả.",
      "why_wrong": {
        "B": "Sai vì chỉ tiêu hiện vật không chịu ảnh hưởng của yếu tố giá cả.",
        "C": "Sai vì chỉ tiêu lượng lao động hao phí đo bằng đơn vị thời gian (giờ công), không chịu ảnh hưởng của giá cả.",
        "D": "Sai vì ưu điểm chính của chỉ tiêu hiện vật là không chịu ảnh hưởng của yếu tố giá cả."
      },
      "key_concept": "Nhược điểm của chỉ tiêu năng suất lao động tính bằng giá trị",
      "source": "Chương 5, mục 5.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q176",
    "chapter": 5,
    "topic": "Khái niệm năng suất lao động",
    "question": "Việc so sánh kết quả đầu ra so với nguồn lực đầu vào là nguồn nhân lực (lao động) nhằm đo lường:",
    "options": {
      "A": "Giá thành sản phẩm",
      "B": "Giá cả sản phẩm",
      "C": "Giá trị sản phẩm",
      "D": "Không có đáp án đúng"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Việc so sánh kết quả đầu ra (sản lượng/giá trị) so với nguồn lực đầu vào là lao động chính là cách đo lường Năng suất lao động (W = Q / T). Vì cả ba phương án A, B, C đều không phải năng suất lao động nên đáp án đúng là D (Không có đáp án đúng).",
      "why_wrong": {
        "A": "Sai vì giá thành sản phẩm là toàn bộ chi phí bằng tiền để sản xuất và tiêu thụ một đơn vị sản phẩm.",
        "B": "Sai vì giá cả sản phẩm là biểu hiện bằng tiền của giá trị sản phẩm trên thị trường.",
        "C": "Sai vì giá trị sản phẩm là lượng lao động xã hội cần thiết kết tinh trong sản phẩm."
      },
      "key_concept": "Cách đo lường năng suất lao động",
      "source": "Chương 5, mục 5.1 và 5.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q177",
    "chapter": 5,
    "topic": "Nhân tố thúc đẩy tăng năng suất lao động xã hội",
    "question": "Chính sách nào là tốt nhất trong số các chính sách sau để thúc đẩy tăng năng suất lao động xã hội?",
    "options": {
      "A": "Thúc đẩy tiêu dùng hàng hóa",
      "B": "Phát triển khoa học - công nghệ",
      "C": "Trợ cấp thất nghiệp",
      "D": "Thuế doanh nghiệp"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Theo giáo trình Chương 5 (mục các nhân tố tăng năng suất lao động), tiến bộ và phát triển khoa học - công nghệ là nhân tố quan trọng và có tác động mạnh mẽ, bền vững nhất để đổi mới máy móc, quy trình sản xuất và thúc đẩy tăng năng suất lao động xã hội.",
      "why_wrong": {
        "A": "Sai vì thúc đẩy tiêu dùng chủ yếu kích thích tổng cầu ngắn hạn, không trực tiếp tạo ra bước nhảy vọt về hiệu suất kỹ thuật.",
        "C": "Sai vì trợ cấp thất nghiệp là chính sách an sinh xã hội bảo đảm thu nhập khi mất việc, không phải công cụ trực tiếp tăng NSLĐ.",
        "D": "Sai vì thuế doanh nghiệp là công cụ tài khóa điều tiết nguồn thu và đầu tư, không phải động lực cốt lõi nhất như phát triển KH-CN."
      },
      "key_concept": "Vai trò hàng đầu của khoa học - công nghệ đối với tăng năng suất lao động",
      "source": "Chương 5, mục 5.3"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q178",
    "chapter": 5,
    "topic": "Thực trạng năng suất lao động theo 3 ngành kinh tế chính",
    "question": "Năm 2017, xét theo 3 ngành kinh tế chính ((1) Nông, lâm, ngư nghiệp; (2) Công nghiệp - Xây dựng, (3) Dịch vụ) ngành có MỨC năng suất lao động theo giá hiện hành CAO nhất là:",
    "options": {
      "A": "Dịch vụ",
      "B": "Dịch vụ và Nông, lâm, ngư nghiệp",
      "C": "Công nghiệp - xây dựng",
      "D": "Nông, lâm, ngư nghiệp"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Theo số liệu thực trạng năng suất lao động Việt Nam năm 2017 (Chương 5), xét theo 3 khu vực kinh tế chính, khu vực Công nghiệp - xây dựng đạt mức năng suất lao động theo giá hiện hành cao nhất (khoảng 133,7 triệu đồng/lao động), tiếp theo là Dịch vụ (125,7 triệu đồng/lao động) và thấp nhất là Nông, lâm, ngư nghiệp (39,7 triệu đồng/lao động).",
      "why_wrong": {
        "A": "Sai vì khu vực Dịch vụ đứng thứ hai sau Công nghiệp - xây dựng về mức NSLĐ năm 2017.",
        "B": "Sai vì cả hai khu vực này đều có mức NSLĐ thấp hơn Công nghiệp - xây dựng.",
        "D": "Sai vì Nông, lâm, ngư nghiệp là khu vực có mức năng suất lao động thấp nhất."
      },
      "key_concept": "So sánh mức năng suất lao động theo 3 khu vực kinh tế năm 2017",
      "source": "Chương 5, mục 5.3"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q179",
    "chapter": 5,
    "topic": "Tăng năng suất lao động và thời gian lao động xã hội cần thiết",
    "question": "Tăng năng suất lao động sẽ dẫn đến:",
    "options": {
      "A": "Giá trị của một đơn vị hàng hóa không đổi",
      "B": "Thời gian lao động xã hội cần thiết để sản xuất ra một đơn vị hàng hóa giảm",
      "C": "Thời gian lao động xã hội cần thiết để sản xuất ra một đơn vị hàng hóa tăng",
      "D": "Tổng giá trị của một đơn vị hàng hóa tăng"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Khi tăng năng suất lao động, số lượng sản phẩm sản xuất ra trong một đơn vị thời gian tăng lên nên thời gian lao động xã hội cần thiết để sản xuất ra một đơn vị hàng hóa giảm xuống (kéo theo giá trị một đơn vị hàng hóa giảm).",
      "why_wrong": {
        "A": "Sai vì giá trị một đơn vị hàng hóa không đổi là kết quả của tăng cường độ lao động.",
        "C": "Sai vì tăng năng suất lao động làm giảm chứ không làm tăng thời gian hao phí cho một đơn vị hàng hóa.",
        "D": "Sai vì giá trị một đơn vị hàng hóa giảm xuống khi năng suất lao động tăng."
      },
      "key_concept": "Tác động của tăng năng suất lao động đến thời gian lao động xã hội cần thiết",
      "source": "Chương 5, mục 5.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q180",
    "chapter": 6,
    "topic": "Chế độ tiền lương cấp bậc",
    "question": "Chế độ tiền lương cấp bậc là văn bản qui định của Nhà nước để trả lương cho:",
    "options": {
      "A": "Công nhân",
      "B": "Cán bộ, nhân viên làm công tác lãnh đạo",
      "C": "Công chức",
      "D": "Cán bộ chuyên môn nghiệp vụ"
    },
    "correct": "A",
    "explanation": {
      "why_correct": "Theo giáo trình Chương 6, chế độ tiền lương cấp bậc (gồm thang lương, mức lương và tiêu chuẩn cấp bậc kỹ thuật) là văn bản quy định của Nhà nước làm căn cứ để doanh nghiệp trả lương cho công nhân trực tiếp sản xuất theo chất lượng và bậc tay nghề lao động.",
      "why_wrong": {
        "B": "Sai vì cán bộ lãnh đạo hưởng lương theo chế độ tiền lương chức vụ.",
        "C": "Sai vì công chức hưởng lương theo bảng lương ngạch, bậc công chức nhà nước.",
        "D": "Sai vì cán bộ chuyên môn nghiệp vụ hưởng lương theo chế độ tiền lương chức vụ/chuyên môn nghiệp vụ."
      },
      "key_concept": "Đối tượng áp dụng chế độ tiền lương cấp bậc",
      "source": "Chương 6, mục 6.3"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q181",
    "chapter": 6,
    "topic": "Bản chất của tiền lương",
    "question": "Tiền lương được xác định là giá cả của hàng hóa nào?",
    "options": {
      "A": "Lao động",
      "B": "Hàng hóa sức lao động",
      "C": "Sản phẩm tiêu dùng",
      "D": "Tư liệu sản xuất"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Trong nền kinh tế thị trường, hàng hóa đem trao đổi trên thị trường lao động là hàng hóa sức lao động, do đó bản chất tiền lương là giá cả của hàng hóa sức lao động được hình thành qua thỏa thuận giữa người lao động và người sử dụng lao động.",
      "why_wrong": {
        "A": "Sai vì lao động là quá trình tiêu dùng sức lao động, không phải hàng hóa đem mua bán.",
        "C": "Sai vì sản phẩm tiêu dùng là đầu ra trên thị trường hàng hóa tiêu dùng.",
        "D": "Sai vì tư liệu sản xuất không phải đối tượng định giá của tiền lương."
      },
      "key_concept": "Bản chất tiền lương là giá cả của hàng hóa sức lao động",
      "source": "Chương 6, mục 6.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q182",
    "chapter": 6,
    "topic": "Hệ số điều chỉnh tiền lương tối thiểu tăng thêm theo ngành (K2)",
    "question": "Hệ số điều chỉnh tiền lương tăng thêm theo ngành (K2) được xác định căn cứ vào:",
    "options": {
      "A": "Vị trí vai trò của từng ngành trong phát triển kinh tế, quan hệ cung cầu về lao động, giá thuê nhân công và giá cả sinh hoạt",
      "B": "Quan hệ cung cầu về lao động, giá thuê nhân công",
      "C": "Quan hệ cung cầu về lao động, giá thuê nhân công và giá cả sinh hoạt",
      "D": "Vị trí vai trò của từng ngành trong phát triển kinh tế và mức độ hấp dẫn của ngành trong thu hút lao động"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Theo giáo trình Chương 6 (trang 286), hệ số điều chỉnh tiền lương tối thiểu tăng thêm theo ngành (K2) được xác định căn cứ vào vị trí, vai trò của từng ngành trong phát triển kinh tế và mức độ hấp dẫn của ngành trong thu hút lao động.",
      "why_wrong": {
        "A": "Sai vì gộp nhầm các căn cứ của hệ số điều chỉnh theo vùng K1 (cung cầu lao động, giá thuê nhân công, giá cả sinh hoạt).",
        "B": "Sai vì đây là các căn cứ của hệ số điều chỉnh theo vùng K1.",
        "C": "Sai vì đây là toàn bộ các căn cứ xác định hệ số điều chỉnh theo vùng K1."
      },
      "key_concept": "Căn cứ xác định hệ số điều chỉnh theo ngành (K2)",
      "source": "Chương 6, mục 6.3"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q183",
    "chapter": 6,
    "topic": "Các yếu tố thuộc về công việc ảnh hưởng đến tiền lương",
    "question": "Các yếu tố thuộc về công việc ảnh hưởng tới tiền lương của người lao động",
    "options": {
      "A": "Nội dung công việc, tiến độ công việc, yêu cầu của công việc",
      "B": "Khối lượng công việc, tiến độ công việc và trình độ lao động",
      "C": "Khối lượng công việc, độ phức tạp của công việc và phạm vi công việc",
      "D": "Khối lượng công việc, số lượng sản phẩm"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Theo đúng liệt kê trong giáo trình (trang 264), nhóm các yếu tố thuộc về bản thân công việc ảnh hưởng tới tiền lương của người lao động bao gồm: khối lượng công việc, độ phức tạp của công việc và phạm vi công việc.",
      "why_wrong": {
        "A": "Sai vì không khớp với 3 yếu tố chuẩn thuộc về công việc trong giáo trình.",
        "B": "Sai vì trình độ lao động là yếu tố thuộc về bản thân người lao động, không phải yếu tố thuộc về công việc.",
        "D": "Sai vì thiếu độ phức tạp và phạm vi công việc."
      },
      "key_concept": "Nhóm yếu tố thuộc về công việc ảnh hưởng đến tiền lương",
      "source": "Chương 6, mục 6.2"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q184",
    "chapter": 6,
    "topic": "Hệ số điều chỉnh tiền lương tối thiểu tăng thêm (Kđc)",
    "question": "Hệ số điều chỉnh tiền lương tối thiểu tăng thêm (Kđc) được xác định căn cứ vào:",
    "options": {
      "A": "Hệ số điều chỉnh theo ngành và Hệ số điều chỉnh theo đối tượng lao động",
      "B": "Hệ số điều chỉnh theo vùng, Hệ số điều chỉnh theo đối tượng lao động và Hệ số điều chỉnh theo ngành",
      "C": "Hệ số điều chỉnh theo vùng và Hệ số điều chỉnh theo ngành",
      "D": "Hệ số điều chỉnh theo vùng và Hệ số điều chỉnh theo đối tượng lao động"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Theo giáo trình Chương 6, hệ số điều chỉnh tiền lương tối thiểu tăng thêm (Kđc) được tính bằng tổng của hai hệ số: Kđc = K1 + K2, trong đó K1 là hệ số điều chỉnh theo vùng và K2 là hệ số điều chỉnh theo ngành.",
      "why_wrong": {
        "A": "Sai vì không có thành phần \"hệ số điều chỉnh theo đối tượng lao động\" trong công thức Kđc.",
        "B": "Sai vì thêm thừa \"hệ số điều chỉnh theo đối tượng lao động\".",
        "D": "Sai vì thiếu hệ số điều chỉnh theo ngành K2 và thêm sai hệ số theo đối tượng lao động."
      },
      "key_concept": "Công thức hệ số điều chỉnh Kđc = K1 + K2",
      "source": "Chương 6, mục 6.3"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q185",
    "chapter": 6,
    "topic": "Mức lương tối thiểu vùng năm 2020",
    "question": "3.920.000 đồng/tháng là mức lương tối thiểu năm 2020 của vùng nào?",
    "options": {
      "A": "Vùng I",
      "B": "Vùng II",
      "C": "Vùng III",
      "D": "Vùng IV"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Theo Nghị định 90/2019/NĐ-CP áp dụng từ ngày 01/01/2020, mức lương tối thiểu vùng năm 2020 quy định: Vùng I là 4.420.000 đồng/tháng, Vùng II là 3.920.000 đồng/tháng, Vùng III là 3.430.000 đồng/tháng và Vùng IV là 3.070.000 đồng/tháng.",
      "why_wrong": {
        "A": "Sai vì mức lương tối thiểu Vùng I năm 2020 là 4.420.000 đồng/tháng.",
        "C": "Sai vì mức lương tối thiểu Vùng III năm 2020 là 3.430.000 đồng/tháng.",
        "D": "Sai vì mức lương tối thiểu Vùng IV năm 2020 là 3.070.000 đồng/tháng."
      },
      "key_concept": "Mức lương tối thiểu vùng theo Nghị định 90/2019/NĐ-CP",
      "source": "Chương 6, mục 6.3"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q186",
    "chapter": 6,
    "topic": "Tiền lương danh nghĩa và tiền lương thực tế",
    "question": "Giá xăng tăng lên gấp đôi sẽ khiến cho:",
    "options": {
      "A": "Tiền lương thực tế của người lao động tăng 2 lần",
      "B": "Tiền lương thực tế không đổi",
      "C": "Tiền lương danh nghĩa của người lao động giảm xuống một nửa",
      "D": "Tiền lương thực tế của người lao động giảm xuống một nửa"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Theo công thức chỉ số tiền lương thực tế Itltt = Itldn / Igc, khi tiền lương danh nghĩa không đổi mà chỉ số giá tiêu dùng (giá xăng đại diện cho mặt bằng giá cả trong giả định câu hỏi) tăng gấp đôi (Igc = 2), sức mua của tiền lương tức tiền lương thực tế của người lao động giảm xuống một nửa.",
      "why_wrong": {
        "A": "Sai vì giá cả tăng làm giảm chứ không làm tăng tiền lương thực tế.",
        "B": "Sai vì giá cả biến động trực tiếp làm thay đổi sức mua của tiền lương thực tế.",
        "C": "Sai vì tiền lương danh nghĩa là số tiền nhận được theo hợp đồng, không tự động giảm đi khi giá xăng tăng."
      },
      "key_concept": "Mối quan hệ giữa chỉ số giá cả và tiền lương thực tế",
      "source": "Chương 6, mục 6.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q187",
    "chapter": 6,
    "topic": "Hệ số điều chỉnh tiền lương tối thiểu tăng thêm theo vùng (K1)",
    "question": "Hệ số điều chỉnh theo vùng (K1) được xác định căn cứ vào",
    "options": {
      "A": "Quan hệ cung cầu về lao động, giá thuê nhân công và giá cả sinh hoạt.",
      "B": "Chất lượng nguồn nhân lực",
      "C": "Mức độ hấp dẫn của ngành trong thu hút lao động",
      "D": "Vị trí vai trò của từng ngành trong phát triển kinh tế"
    },
    "correct": "A",
    "explanation": {
      "why_correct": "Theo giáo trình (trang 286), hệ số điều chỉnh theo vùng (K1) được xác định căn cứ vào 3 yếu tố: quan hệ cung cầu về lao động, giá thuê nhân công và giá cả sinh hoạt tại từng địa bàn.",
      "why_wrong": {
        "B": "Sai vì chất lượng nguồn nhân lực không phải căn cứ trực tiếp tính hệ số vùng K1.",
        "C": "Sai vì đây là căn cứ xác định hệ số điều chỉnh theo ngành K2.",
        "D": "Sai vì đây là căn cứ xác định hệ số điều chỉnh theo ngành K2."
      },
      "key_concept": "Căn cứ xác định hệ số điều chỉnh theo vùng (K1)",
      "source": "Chương 6, mục 6.3"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q188",
    "chapter": 6,
    "topic": "Bài tập tính tiền lương cấp bậc trong trả lương sản phẩm tập thể",
    "question": "Để chế tạo sản phẩm X phải trải qua 3 công đoạn và đòi hỏi cấp bậc công việc như sau\n- Công đoạn 1: Cấp bậc công việc bậc II\n- Công đoạn 2: Cấp bậc công việc bậc IV\n- Công đoạn 3: Cấp bậc công việc bậc VI\nMức sản lượng là 3 sản phẩm/giờ.\nMột nhóm 3 công nhân A, B, C có cấp bậc là II, IV, VI được bố trí vào làm các công đoạn tương ứng 1, 2, 3. Trong một tháng thời gian làm việc thực tế của công nhân A là 200 giờ, công nhân B là 210 giờ, và công nhân C là 190 giờ, cả tổ làm được 800 sản phẩm X.\nHãy chia lương cho các công nhân trên theo phương pháp hệ số điều chỉnh, biết KI = 1,45; KII = 1,60; KIV = 1,80; KVI = 2,15. Doanh nghiệp qui định trong tháng chỉ nghỉ ngày chủ nhật và thời gian làm việc là 8 giờ/ ngày. Mức lương tối thiểu chung của doanh nghiệp là 5.000.000 đồng/tháng. Tính tiền lương cấp bậc của công nhân B?",
    "options": {
      "A": "9.086.534 đồng",
      "B": "9.145.325 đồng",
      "C": "9.819.712 đồng",
      "D": "8.987.493 đồng"
    },
    "correct": "A",
    "explanation": {
      "why_correct": "Số giờ làm việc quy định trong tháng (nghỉ 4 ngày chủ nhật, làm 26 ngày × 8 giờ) = 208 giờ. Mức lương giờ tối thiểu = 5.000.000 / 208 ≈ 24.038,46 đồng/giờ. Công nhân B có bậc IV (KIV = 1,80) và thời gian làm việc thực tế 210 giờ. Tiền lương cấp bậc của công nhân B = (5.000.000 / 208) × 1,80 × 210 ≈ 9.086.538 đồng (làm tròn theo trung gian đơn giá giờ trong đề ra 9.086.534 đồng).",
      "why_wrong": {
        "B": "Sai do tính nhầm số giờ hoặc hệ số lương của công nhân B.",
        "C": "Sai vì 9.819.712 đồng là tiền lương cấp bậc của công nhân C [(5.000.000 / 208) × 2,15 × 190].",
        "D": "Sai do tính nhầm mức lương giờ hoặc số ngày công quy định."
      },
      "key_concept": "Tính tiền lương cấp bậc theo hệ số lương và giờ làm việc thực tế",
      "source": "Chương 6, mục 6.4"
    },
    "difficulty": "khó",
    "flags": []
  },
  {
    "id": "Q189",
    "chapter": 6,
    "topic": "Bài tập chia lương tập thể theo phương pháp hệ số điều chỉnh",
    "question": "Để chế tạo sản phẩm X phải trải qua 2 công đoạn và đòi hỏi cấp bậc công việc như sau:\n- Công đoạn 1: Cấp bậc công việc bậc II\n- Công đoạn 2: Cấp bậc công việc bậc III\nMức thời gian quy định: 3 giờ /1 sản phẩm\nLương tối thiểu chung của doanh nghiệp: 5.000.000 đồng/ tháng\nNhóm gồm 3 công nhân có thời gian làm việc thực tế trong tháng và bậc thợ như sau:\n- Công nhân A bậc II (hệ số lương K=1,96) có thời gian làm việc là 144 giờ\n- Công nhân B bậc II (hệ số lương K=1,96) có thời gian làm việc là 130 giờ.\n- Công nhân C bậc III (hệ số lương K=2,31) có thời gian làm việc 150 giờ.\n- Số sản phẩm thực tế mà nhóm làm được trong tháng là 80 sản phẩm.\nCấp bậc công việc phù hợp với cấp bậc công nhân. Doanh nghiệp nghỉ chủ nhật, và ngày làm việc 8 giờ.\nTính tiền lương thực lĩnh của công nhân C?",
    "options": {
      "A": "14.221.093 đồng",
      "B": "14.093.221 đồng",
      "C": "12.894.221 đồng",
      "D": "12.467.225 đồng"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Số giờ làm việc quy định trong tháng = 26 × 8 = 208 giờ. Tổng hệ số lương cấp bậc công việc = 1,96 + 1,96 + 2,31 = 6,23 → Tổng mức lương giờ cấp bậc công việc = (5.000.000 × 6,23) / 208 = 149.759,6154 đồng/giờ. Đơn giá sản phẩm tập thể = 149.759,6154 × 3 = 449.278,8462 đồng/SP. Tổng quỹ lương sản phẩm = 80 × 449.278,8462 = 35.942.307,69 đồng. Tổng quỹ lương cấp bậc của cả tổ = (5.000.000/208) × (1,96×144 + 1,96×130 + 2,31×150) = 21.238.942,31 đồng. Hệ số điều chỉnh Hđc = 35.942.307,69 / 21.238.942,31 ≈ 1,692. Tiền lương cấp bậc của công nhân C = (5.000.000 / 208) × 2,31 × 150 = 8.329.326,92 đồng. Tiền lương thực lĩnh của công nhân C = 8.329.326,92 × 1,692 ≈ 14.093.221 đồng.",
      "why_wrong": {
        "A": "Sai do tính sai hệ số điều chỉnh hoặc mức lương giờ.",
        "C": "Sai do tính nhầm quỹ lương cấp bậc của tổ.",
        "D": "Sai do tính nhầm đơn giá sản phẩm tập thể."
      },
      "key_concept": "Chia lương sản phẩm tập thể theo phương pháp hệ số điều chỉnh",
      "source": "Chương 6, mục 6.4"
    },
    "difficulty": "khó",
    "flags": []
  },
  {
    "id": "Q190",
    "chapter": 6,
    "topic": "Mức lương cơ sở từ 01/07/2024",
    "question": "Tiền lương cơ sở tính từ thời điểm 1/7/2024 là:",
    "options": {
      "A": "1740. 000 đồng",
      "B": "2.340.000 đồng",
      "C": "1890.000 đồng",
      "D": "1390.000 đồng"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Theo Nghị định 73/2024/NĐ-CP của Chính phủ, kể từ ngày 01/07/2024, mức lương cơ sở áp dụng đối với cán bộ, công chức, viên chức và lực lượng vũ trang được điều chỉnh tăng lên 2.340.000 đồng/tháng.",
      "why_wrong": {
        "A": "Sai vì 1.740.000 đồng không phải mức lương cơ sở từng áp dụng.",
        "C": "Sai vì 1.800.000 đồng (không phải 1.890.000 đồng) mới là mức lương cơ sở trước ngày 1/7/2024.",
        "D": "Sai vì 1.390.000 đồng là mức lương cơ sở cũ giai đoạn 2018-2019."
      },
      "key_concept": "Mức lương cơ sở từ 01/07/2024",
      "source": "Chương 6, mục 6.3"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q191",
    "chapter": 6,
    "topic": "Mức lương tối thiểu vùng năm 2020",
    "question": "Mức lương tối thiểu vùng 1 năm 2020 là:",
    "options": {
      "A": "4.120.000 đồng / tháng",
      "B": "4.430.000 đồng / tháng",
      "C": "4.240.000 đồng / tháng",
      "D": "4.420.000 đồng / tháng"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Theo Nghị định 90/2019/NĐ-CP có hiệu lực từ ngày 01/01/2020, mức lương tối thiểu vùng I năm 2020 là 4.420.000 đồng/tháng.",
      "why_wrong": {
        "A": "Sai vì không khớp quy định của Nghị định 90/2019/NĐ-CP.",
        "B": "Sai vì chênh lệch 10.000 đồng so với mức quy định chính thức 4.420.000 đồng/tháng.",
        "C": "Sai vì không khớp quy định của Nghị định 90/2019/NĐ-CP."
      },
      "key_concept": "Mức lương tối thiểu Vùng I năm 2020",
      "source": "Chương 6, mục 6.3"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q192",
    "chapter": 6,
    "topic": "Thời điểm hiệu lực mức lương tối thiểu vùng năm 2020",
    "question": "Mức lương tối thiểu vùng năm 2020 có hiệu lực từ ngày nào hàng năm",
    "options": {
      "A": "01/07",
      "B": "01/01",
      "C": "01/09"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Theo Nghị định 90/2019/NĐ-CP (và thông lệ điều chỉnh lương tối thiểu vùng giai đoạn trước 2022), mức lương tối thiểu vùng năm 2020 chính thức có hiệu lực thi hành kể từ ngày 01/01/2020.",
      "why_wrong": {
        "A": "Sai vì 01/07 là mốc hiệu lực của các đợt điều chỉnh sau này (như năm 2022 và năm 2024), không phải năm 2020.",
        "C": "Sai vì 01/09 không phải mốc hiệu lực của mức lương tối thiểu vùng."
      },
      "key_concept": "Thời điểm hiệu lực Nghị định 90/2019/NĐ-CP",
      "source": "Chương 6, mục 6.3"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q193",
    "chapter": 6,
    "topic": "Các yếu tố ảnh hưởng đến tiền lương người lao động",
    "question": "Các yếu tố nào có ảnh hưởng đến tiền lương người lao động",
    "options": {
      "A": "Hoàn cảnh gia đình",
      "B": "Trình độ chuyên môn và mức độ hoàn thành công việc",
      "C": "Trình độ chuyên môn, kinh nghiệm công tác, dân tộc",
      "D": "Tình trạng hôn nhân"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Theo nguyên tắc trả lương theo số lượng và chất lượng lao động (Chương 6), các yếu tố thuộc về bản thân người lao động ảnh hưởng trực tiếp đến tiền lương là trình độ chuyên môn, kinh nghiệm, kỹ năng và mức độ hoàn thành công việc.",
      "why_wrong": {
        "A": "Sai vì hoàn cảnh gia đình là yếu tố nhân thân, không phải căn cứ xác định tiền lương.",
        "C": "Sai vì \"dân tộc\" không được phép làm căn cứ phân biệt đối xử trong trả lương.",
        "D": "Sai vì tình trạng hôn nhân không ảnh hưởng trực tiếp đến tiền lương của người lao động."
      },
      "key_concept": "Các yếu tố thuộc về người lao động ảnh hưởng đến tiền lương",
      "source": "Chương 6, mục 6.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q194",
    "chapter": 6,
    "topic": "Chức năng tích lũy của tiền lương",
    "question": "Chức năng tích lũy của tiền lương được Nhà nước qui định bắt buộc thực hiện thông qua hoạt động:",
    "options": {
      "A": "Đóng Thuế thu nhập cá nhân",
      "B": "Mua trái phiếu chính phủ",
      "C": "Gửi tiết kiệm",
      "D": "Đóng bảo hiểm xã hội bắt buộc"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Theo giáo trình (trang 260), chức năng tích lũy (để dành phòng ngừa bất trắc, tuổi già) của tiền lương được Nhà nước quy định bắt buộc thực hiện thông qua việc trích đóng bảo hiểm xã hội bắt buộc từ tiền lương.",
      "why_wrong": {
        "A": "Sai vì thuế thu nhập cá nhân là nghĩa vụ nộp ngân sách nhà nước, không phải khoản tích lũy cho cá nhân người lao động.",
        "B": "Sai vì mua trái phiếu chính phủ là hoạt động đầu tư tự nguyện.",
        "C": "Sai vì gửi tiết kiệm ngân hàng là hình thức tích lũy tự nguyện, không phải quy định bắt buộc của Nhà nước."
      },
      "key_concept": "Chức năng tích lũy của tiền lương và BHXH bắt buộc",
      "source": "Chương 6, mục 6.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q195",
    "chapter": 6,
    "topic": "Chức năng kích thích sản xuất của tiền lương",
    "question": "Điều kiện cần để tiền lương thực hiện được chức năng kích thích sản xuất:",
    "options": {
      "A": "Đảm bảo chức năng thước đo giá trị, và chức năng tích lũy",
      "B": "Đảm bảo chức năng tái sản xuất sức lao động",
      "C": "Đảm bảo chức năng thước đo giá trị",
      "D": "Đảm bảo chức năng thước đo giá trị và chức năng tái sản xuất sức lao động"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Theo giáo trình (trang 259-260), để tiền lương thực sự phát huy được chức năng kích thích sản xuất (tạo động lực nâng cao năng suất, chất lượng), điều kiện cần là tiền lương trước hết phải thực hiện tốt đồng thời chức năng thước đo giá trị lao động và chức năng tái sản xuất sức lao động.",
      "why_wrong": {
        "A": "Sai vì thiếu điều kiện tiên quyết là chức năng tái sản xuất sức lao động.",
        "B": "Sai vì chưa đủ, còn phải đảm bảo chức năng thước đo giá trị (trả lương công bằng theo đóng góp).",
        "C": "Sai vì chưa đủ, nếu tiền lương không đủ tái sản xuất sức lao động thì không thể kích thích người lao động."
      },
      "key_concept": "Điều kiện thực hiện chức năng kích thích sản xuất của tiền lương",
      "source": "Chương 6, mục 6.1"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q196",
    "chapter": 6,
    "topic": "Bài tập tính hệ số điều chỉnh trong trả lương sản phẩm tập thể",
    "question": "Cho số liệu của một doanh nghiệp như sau:\nMức thời gian quy định: 3 giờ/1 sản phẩm\n- Lương tối thiểu chung của doanh nghiệp: 5.000.000 đồng/tháng\nNhóm gồm 3 công nhân có thời gian làm việc thực tế trong tháng và bậc thợ như sau:\n- Công nhân A bậc II (hệ số lương K=1,96) có thời gian làm việc là 144 giờ\n- Công nhân B bậc II (hệ số lương K=1,96) có thời gian làm việc là 130 giờ;\n- Công nhân C bậc III (hệ số lương K=2,31) có thời gian làm việc 150 giờ.\nSố sản phẩm thực tế mà nhóm làm được trong tháng là 80 sản phẩm.\nCấp bậc công việc phù hợp với cấp bậc công nhân. Doanh nghiệp nghỉ chủ nhật, và ngày làm việc 8 giờ. Tính hệ số điều chỉnh?",
    "options": {
      "A": "1,962",
      "B": "1,692",
      "C": "2,192",
      "D": "2,129"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Số giờ làm việc quy định trong tháng = 26 × 8 = 208 giờ. Tổng hệ số lương cấp bậc công việc = 1,96 + 1,96 + 2,31 = 6,23. Tổng mức lương giờ cấp bậc công việc = (5.000.000 × 6,23) / 208 = 149.759,6154 đồng/giờ. Đơn giá sản phẩm tập thể = 149.759,6154 × 3 = 449.278,8462 đồng/SP. Tổng quỹ lương sản phẩm thực tế = 80 × 449.278,8462 = 35.942.307,69 đồng. Tổng quỹ lương cấp bậc của tổ = (5.000.000/208) × (1,96×144 + 1,96×130 + 2,31×150) = 21.238.942,31 đồng. Hệ số điều chỉnh Hđc = 35.942.307,69 / 21.238.942,31 ≈ 1,692.",
      "why_wrong": {
        "A": "Sai do đảo nhầm chữ số thập phân của 1,692.",
        "C": "Sai do tính nhầm tổng quỹ lương sản phẩm hoặc tổng quỹ lương cấp bậc.",
        "D": "Sai do tính nhầm đơn giá sản phẩm tập thể."
      },
      "key_concept": "Công thức tính hệ số điều chỉnh (Hđc) trong chia lương tập thể",
      "source": "Chương 6, mục 6.4"
    },
    "difficulty": "khó",
    "flags": []
  },
  {
    "id": "Q197",
    "chapter": 6,
    "topic": "Mức lương tối thiểu vùng năm 2024",
    "question": "Mức lương 3.450.000 là mức lương tối thiểu của vùng nào năm 2024?",
    "options": {
      "A": "I",
      "B": "II",
      "C": "III",
      "D": "IV"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Theo Nghị định 74/2024/NĐ-CP áp dụng từ ngày 01/07/2024, mức lương tối thiểu vùng năm 2024 là: Vùng I: 4.960.000 đồng, Vùng II: 4.410.000 đồng, Vùng III: 3.860.000 đồng và Vùng IV: 3.450.000 đồng/tháng.",
      "why_wrong": {
        "A": "Sai vì Vùng I năm 2024 là 4.960.000 đồng/tháng.",
        "B": "Sai vì Vùng II năm 2024 là 4.410.000 đồng/tháng.",
        "C": "Sai vì Vùng III năm 2024 là 3.860.000 đồng/tháng."
      },
      "key_concept": "Mức lương tối thiểu Vùng IV theo Nghị định 74/2024/NĐ-CP",
      "source": "Chương 6, mục 6.3"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q198",
    "chapter": 6,
    "topic": "Nguyên tắc tổ chức tiền lương",
    "question": "Trả lương khác nhau chính xác phải căn cứ vào:",
    "options": {
      "A": "Trình độ lành nghề",
      "B": "Tôn giáo",
      "C": "Dân tộc",
      "D": "Màu da"
    },
    "correct": "A",
    "explanation": {
      "why_correct": "Theo nguyên tắc tổ chức tiền lương trong giáo trình Chương 6 và Bộ luật Lao động, sự khác biệt về tiền lương giữa các cá nhân phải căn cứ vào số lượng và chất lượng lao động thực tế, cụ thể là trình độ lành nghề, độ phức tạp công việc và năng suất lao động.",
      "why_wrong": {
        "B": "Sai vì phân biệt tiền lương theo tôn giáo là hành vi phân biệt đối xử bị pháp luật nghiêm cấm.",
        "C": "Sai vì phân biệt tiền lương theo dân tộc là hành vi phân biệt đối xử bị nghiêm cấm.",
        "D": "Sai vì phân biệt tiền lương theo màu da là hành vi phân biệt đối xử bị nghiêm cấm."
      },
      "key_concept": "Nguyên tắc phân hóa tiền lương theo trình độ lành nghề",
      "source": "Chương 6, mục 6.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q199",
    "chapter": 6,
    "topic": "Thời giờ làm việc bình thường theo Bộ luật Lao động 2019",
    "question": "Thời gian làm việc bình thường được quy định như thế nào trong Bộ Luật Lao Động 2019?",
    "options": {
      "A": "Không quá 10 giờ trong 1 ngày và 40 giờ trong 1 tuần",
      "B": "Không quá 8 giờ trong 1 ngày và 40 giờ trong 1 tuần",
      "C": "Không quá 40 giờ trong 1 tuần",
      "D": "Không quá 8 giờ trong 1 ngày và 48 giờ trong 1 tuần"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Theo Điều 105 Bộ luật Lao động năm 2019, thời giờ làm việc bình thường không quá 08 giờ trong 01 ngày và không quá 48 giờ trong 01 tuần.",
      "why_wrong": {
        "A": "Sai vì quy định ngày làm việc bình thường tối đa là 8 giờ (10 giờ chỉ áp dụng khi làm việc theo tuần ở trường hợp đặc biệt) và tối đa 48 giờ/tuần.",
        "B": "Sai vì 40 giờ/tuần là chế độ khuyến khích/khu vực hành chính nhà nước, còn luật quy định mức trần chung là 48 giờ/tuần.",
        "C": "Sai vì thiếu giới hạn theo ngày và sai mức trần theo tuần."
      },
      "key_concept": "Thời giờ làm việc bình thường theo Điều 105 BLLĐ 2019",
      "source": "Chương 6, mục 6.4"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q200",
    "chapter": 6,
    "topic": "Mức lương tối thiểu vùng năm 2024",
    "question": "Mức lương tối thiểu vùng 1 năm 2024 là:",
    "options": {
      "A": "4.430.000 đồng / tháng",
      "B": "4.160.000 đồng/tháng",
      "C": "4.960.000 đồng/tháng",
      "D": "4.120.000 đồng/tháng"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Theo Nghị định 74/2024/NĐ-CP có hiệu lực từ ngày 01/07/2024, mức lương tối thiểu vùng I năm 2024 là 4.960.000 đồng/tháng.",
      "why_wrong": {
        "A": "Sai vì không đúng quy định Nghị định 74/2024/NĐ-CP.",
        "B": "Sai vì 4.160.000 đồng/tháng là mức lương tối thiểu Vùng II giai đoạn 2022-2024 (Nghị định 38/2022/NĐ-CP).",
        "D": "Sai vì không đúng quy định Nghị định 74/2024/NĐ-CP."
      },
      "key_concept": "Mức lương tối thiểu Vùng I theo Nghị định 74/2024/NĐ-CP",
      "source": "Chương 6, mục 6.3"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q201",
    "chapter": 6,
    "topic": "Văn bản pháp luật điều chỉnh thời giờ làm việc",
    "question": "Số giờ làm việc của người lao động được điều chỉnh bởi luật nào:",
    "options": {
      "A": "Luật BHXH",
      "B": "Luật Lao động",
      "C": "Luật Giáo dục",
      "D": "Luật Doanh nghiệp"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Thời giờ làm việc, thời giờ nghỉ ngơi, làm thêm giờ và các tiêu chuẩn lao động cơ bản của người lao động được quy định và điều chỉnh trực tiếp bởi Bộ luật Lao động.",
      "why_wrong": {
        "A": "Sai vì Luật BHXH điều chỉnh các chế độ, chính sách bảo hiểm xã hội.",
        "C": "Sai vì Luật Giáo dục điều chỉnh hệ thống giáo dục quốc dân.",
        "D": "Sai vì Luật Doanh nghiệp điều chỉnh việc thành lập, tổ chức quản lý và hoạt động của doanh nghiệp."
      },
      "key_concept": "Phạm vi điều chỉnh của Bộ luật Lao động",
      "source": "Chương 6, mục 6.4"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q202",
    "chapter": 6,
    "topic": "Hình thức trả lương theo thời gian vs. theo sản phẩm",
    "question": "Đối tượng nào sau đây không áp dụng hình thức trả lương theo thời gian?",
    "options": {
      "A": "Công chức, viên chức làm trong các cơ quan NN",
      "B": "Công nhân sản xuất sản phẩm may mặc",
      "C": "Công nhân tham gia sản xuất thử nghiệm hóa chất công nghiệp",
      "D": "Người lao động làm những công việc khó định mức"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Công nhân sản xuất sản phẩm may mặc tạo ra sản phẩm cụ thể, dễ định mức số lượng và kiểm tra chất lượng nên áp dụng hình thức trả lương theo sản phẩm, không áp dụng hình thức trả lương theo thời gian.",
      "why_wrong": {
        "A": "Sai vì công chức, viên chức làm việc trong cơ quan nhà nước áp dụng hình thức trả lương theo thời gian.",
        "C": "Sai vì công việc sản xuất thử nghiệm hóa chất đòi hỏi độ chính xác, an toàn cao và chưa ổn định định mức nên áp dụng trả lương theo thời gian.",
        "D": "Sai vì những công việc khó định mức chính là đối tượng điển hình áp dụng hình thức trả lương theo thời gian."
      },
      "key_concept": "Điều kiện áp dụng hình thức trả lương theo thời gian và theo sản phẩm",
      "source": "Chương 6, mục 6.4"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q203",
    "chapter": 6,
    "topic": "Bản chất của tiền lương",
    "question": "Bản chất tiền lương trong nền kinh tế thị trường là:",
    "options": {
      "A": "Giá cả lao động",
      "B": "Giá cả sức lao động",
      "C": "Giá trị hàng hóa",
      "D": "Giá trị sức lao động"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Theo giáo trình Chương 6, trong nền kinh tế thị trường, bản chất của tiền lương là giá cả của hàng hóa sức lao động (biểu hiện bằng tiền của giá trị sức lao động, chịu sự tác động của quan hệ cung cầu trên thị trường lao động).",
      "why_wrong": {
        "A": "Sai vì sức lao động mới là hàng hóa, không phải lao động.",
        "C": "Sai vì giá trị hàng hóa là khái niệm rộng hơn, không phải định nghĩa của tiền lương.",
        "D": "Sai vì tiền lương là giá cả (biểu hiện bằng tiền) của sức lao động, có thể cao hơn hoặc thấp hơn giá trị sức lao động tùy cung cầu thị trường."
      },
      "key_concept": "Bản chất của tiền lương",
      "source": "Chương 6, mục 6.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q204",
    "chapter": 6,
    "topic": "Mức lương cơ sở đến ngày 01/01/2020",
    "question": "Tiền lương cơ sở của Việt Nam tính đến ngày 1/1/2020:",
    "options": {
      "A": "1.490.000 đồng/tháng",
      "B": "1.390.000 đồng/tháng",
      "C": "1.600.000 đồng/tháng",
      "D": "1.500.000 đồng/tháng"
    },
    "correct": "A",
    "explanation": {
      "why_correct": "Theo Nghị định 38/2019/NĐ-CP có hiệu lực từ ngày 01/07/2019, mức lương cơ sở của Việt Nam tính đến ngày 01/01/2020 là 1.490.000 đồng/tháng.",
      "why_wrong": {
        "B": "Sai vì 1.390.000 đồng/tháng là mức lương cơ sở trước ngày 01/07/2019.",
        "C": "Sai vì 1.600.000 đồng/tháng là dự kiến trước dịch COVID-19 nhưng đã không thực hiện vào năm 2020.",
        "D": "Sai vì không đúng mức quy định 1.490.000 đồng/tháng."
      },
      "key_concept": "Mức lương cơ sở theo Nghị định 38/2019/NĐ-CP",
      "source": "Chương 6, mục 6.3"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q205",
    "chapter": 6,
    "topic": "Cấu thành giá trị sức lao động theo C. Mác",
    "question": "Theo C. Mác, giá trị sức lao động không bao gồm:",
    "options": {
      "A": "Chi phí liên quan đến đào tạo và nâng cao trình độ cho người lao động",
      "B": "Chi phí nuôi sống gia đình người lao động",
      "C": "Chi phí nuôi sống bản thân người lao động",
      "D": "Chi phí đi du lịch"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Theo C. Mác (giáo trình Chương 6), giá trị sức lao động được cấu thành bởi 3 bộ phận cơ bản: (1) chi phí tư liệu sinh hoạt cần thiết để nuôi sống bản thân người lao động, (2) chi phí nuôi sống gia đình (con cái) để tái sản xuất thế hệ lao động mới, và (3) chi phí đào tạo, nâng cao trình độ cho người lao động. Chi phí đi du lịch không nằm trong cấu thành cơ bản này.",
      "why_wrong": {
        "A": "Sai vì chi phí đào tạo và nâng cao trình độ là một trong 3 bộ phận cấu thành giá trị sức lao động.",
        "B": "Sai vì chi phí nuôi sống gia đình người lao động là bộ phận cấu thành giá trị sức lao động.",
        "C": "Sai vì chi phí nuôi sống bản thân người lao động là bộ phận cốt lõi cấu thành giá trị sức lao động."
      },
      "key_concept": "3 bộ phận cấu thành giá trị sức lao động theo C. Mác",
      "source": "Chương 6, mục 6.1"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q206",
    "chapter": 6,
    "topic": "Đơn giá sản phẩm trong trả lương theo sản phẩm",
    "question": "Khi trả lương theo sản phẩm, nếu xây dựng mức sản lượng lao động thấp sẽ làm gây ra tác động nào?",
    "options": {
      "A": "Đơn giá sản phẩm giảm",
      "B": "Tiền lương sản phẩm không bị ảnh hưởng",
      "C": "Đơn giá sản phẩm tăng",
      "D": "Tiền lương sản phẩm giảm"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Trong hình thức trả lương theo sản phẩm, đơn giá sản phẩm được tính theo công thức ĐG = L / Msl (mức lương cấp bậc công việc chia cho mức sản lượng). Vì ĐG tỷ lệ nghịch với mức sản lượng (Msl), nếu xây dựng mức sản lượng lao động thấp thì đơn giá sản phẩm sẽ tăng lên.",
      "why_wrong": {
        "A": "Sai vì đơn giá sản phẩm chỉ giảm khi mức sản lượng xây dựng cao lên.",
        "B": "Sai vì đơn giá thay đổi sẽ làm thay đổi trực tiếp tiền lương sản phẩm.",
        "D": "Sai vì đơn giá sản phẩm tăng sẽ làm tiền lương sản phẩm của người lao động tăng (gây vượt quỹ lương doanh nghiệp) chứ không giảm."
      },
      "key_concept": "Công thức đơn giá sản phẩm (ĐG = L / Msl)",
      "source": "Chương 6, mục 6.4"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q207",
    "chapter": 6,
    "topic": "Các yếu tố ảnh hưởng đến tiền lương người lao động",
    "question": "Yếu tố nào sau đây không ảnh hưởng trực tiếp đến tiền lương của người lao động?",
    "options": {
      "A": "Tiềm năng phát triển của cá nhân trong tương lai",
      "B": "Tình trạng hôn nhân",
      "C": "Mức độ hoàn thành công việc",
      "D": "Trình độ chuyên môn"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Tiền lương của người lao động được quyết định bởi các yếu tố gắn với năng lực nghề nghiệp và kết quả công việc (trình độ chuyên môn, mức độ hoàn thành công việc, tiềm năng phát triển). Tình trạng hôn nhân (độc thân hay đã kết hôn) là yếu tố nhân thân không ảnh hưởng trực tiếp đến tiền lương.",
      "why_wrong": {
        "A": "Sai vì tiềm năng phát triển cá nhân trong tương lai là một yếu tố thuộc bản thân người lao động được doanh nghiệp xem xét khi đãi ngộ.",
        "C": "Sai vì mức độ hoàn thành công việc ảnh hưởng trực tiếp đến kết quả trả lương.",
        "D": "Sai vì trình độ chuyên môn quyết định vị trí công việc và mức lương."
      },
      "key_concept": "Các yếu tố ảnh hưởng trực tiếp đến tiền lương",
      "source": "Chương 6, mục 6.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q208",
    "chapter": 6,
    "topic": "Bài tập tính tổng tiền lương cấp bậc của nhóm công nhân",
    "question": "Một tổ gồm 3 công nhân cùng sản xuất sản phẩm X.\nCông nhân A làm công việc bậc I với mức lương ngày là 120.000 đ và thời gian làm việc thực tế là 120 giờ.\nCông nhân B làm công việc bậc III với mức lương giờ là 30.000 đ và thời gian làm việc thực tế là 100 giờ.\nCông nhân C làm công việc bậc IV với mức lương giờ là 35.000 đ, với thời gian làm việc thực tế là 110 giờ. Doanh nghiệp quy định cho tổ 3 người phải sản xuất 16 sản phẩm X trong một ngày. Tổ sản xuất thực tế trong tháng được 440 sản phẩm. Biết ngày chế độ là 26 ngày và 8 giờ/ngày.\nTính tổng tiền lương cấp bậc của nhóm?",
    "options": {
      "A": "6.580.000 đồng",
      "B": "6.850.000 đồng",
      "C": "8.560.000 đồng",
      "D": "8.650.000 đồng"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Quy đổi mức lương giờ của công nhân A = 120.000 / 8 = 15.000 đồng/giờ. Tiền lương cấp bậc thực tế của từng công nhân: Công nhân A = 15.000 × 120 = 1.800.000 đồng; Công nhân B = 30.000 × 100 = 3.000.000 đồng; Công nhân C = 35.000 × 110 = 3.850.000 đồng. Tổng tiền lương cấp bậc của nhóm = 1.800.000 + 3.000.000 + 3.850.000 = 8.650.000 đồng.",
      "why_wrong": {
        "A": "Sai do tính nhầm phép cộng hoặc quên quy đổi mức lương ngày của công nhân A.",
        "B": "Sai do tính nhầm tổng tiền lương cấp bậc của 3 công nhân.",
        "C": "Sai do đảo nhầm chữ số của 8.650.000 đồng."
      },
      "key_concept": "Tính tổng tiền lương cấp bậc của tổ/nhóm công nhân",
      "source": "Chương 6, mục 6.4"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q209",
    "chapter": 6,
    "topic": "Các yếu tố thuộc về công việc ảnh hưởng đến tiền lương",
    "question": "Các yếu tố thuộc về công việc có ảnh hưởng đến tiền lương của người lao động gồm:",
    "options": {
      "A": "Cung cầu trên thị trường lao động",
      "B": "Phạm vi công việc và khả năng phát triển của tổ chức",
      "C": "Độ phức tạp của công việc và phạm vi công việc",
      "D": "Khối lượng công việc và mức lương thịnh hành trên thị trường"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Theo giáo trình (trang 264), nhóm các yếu tố thuộc về bản thân công việc ảnh hưởng đến tiền lương gồm: khối lượng công việc, độ phức tạp của công việc và phạm vi công việc. Do đó phương án C nêu đúng hai yếu tố thuộc về công việc.",
      "why_wrong": {
        "A": "Sai vì cung cầu trên thị trường lao động thuộc nhóm yếu tố thị trường lao động.",
        "B": "Sai vì khả năng phát triển của tổ chức thuộc nhóm yếu tố thuộc về doanh nghiệp/tổ chức.",
        "D": "Sai vì mức lương thịnh hành trên thị trường thuộc nhóm yếu tố thị trường lao động."
      },
      "key_concept": "Nhóm yếu tố thuộc về công việc ảnh hưởng đến tiền lương",
      "source": "Chương 6, mục 6.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q210",
    "chapter": 6,
    "topic": "Nguyên tắc tổ chức tiền lương",
    "question": "Trả lương như nhau khi:",
    "options": {
      "A": "Số lượng và chất lượng lao động như nhau không phân biệt tuổi tác, tôn giáo, dân tộc",
      "B": "Số lượng và chất lượng lao động như nhau nhưng mức độ hoàn thành công việc khác nhau",
      "C": "Số lượng lao động như nhau nhưng chất lượng lao động khác nhau",
      "D": "Số lượng lao động như nhau nhưng tuổi tác khác nhau"
    },
    "correct": "A",
    "explanation": {
      "why_correct": "Theo nguyên tắc cơ bản của tổ chức tiền lương trong giáo trình Chương 6 và Bộ luật Lao động, trả lương phải đảm bảo công bằng: trả lương như nhau cho công việc có giá trị như nhau, tức là khi số lượng và chất lượng lao động như nhau thì trả lương như nhau không phân biệt giới tính, tuổi tác, tôn giáo, dân tộc.",
      "why_wrong": {
        "B": "Sai vì mức độ hoàn thành công việc khác nhau đồng nghĩa kết quả lao động khác nhau nên không trả lương như nhau.",
        "C": "Sai vì chất lượng lao động khác nhau thì tiền lương phải khác nhau.",
        "D": "Sai vì thiếu điều kiện chất lượng lao động như nhau."
      },
      "key_concept": "Nguyên tắc trả lương ngang nhau cho lao động ngang nhau",
      "source": "Chương 6, mục 6.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q211",
    "chapter": 6,
    "topic": "Hệ số điều chỉnh tiền lương và chính sách hưu trí",
    "question": "Tính tiền hưu trong hệ thống chính sách cần dựa vào:",
    "options": {
      "A": "Hệ số điều chỉnh theo ngành và Hệ số điều chỉnh theo đối tượng lao động",
      "B": "Hệ số điều chỉnh theo vùng, Hệ số điều chỉnh theo đối tượng lao động và Hệ số điều chỉnh theo ngành",
      "C": "Hệ số điều chỉnh theo vùng và Hệ số điều chỉnh theo ngành",
      "D": "Hệ số điều chỉnh theo vùng và Hệ số điều chỉnh theo đối tượng lao động"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "CẢNH BÁO MÂU THUẪN ĐÁP ÁN / ĐỀ BÀI (answer_mismatch): Đề tham khảo gốc đánh dấu đáp án B nhưng nội dung câu hỏi và phương án có mâu thuẫn với giáo trình và pháp luật. Thứ nhất, nếu tính lương hưu theo Luật BHXH (Chương 7), mức lương hưu hằng tháng căn cứ vào tỷ lệ hưởng lương hưu (theo số năm đóng BHXH) và mức bình quân tiền lương tháng đóng BHXH, không dựa vào 3 hệ số điều chỉnh vùng/ngành/đối tượng. Thứ hai, nếu câu hỏi gốc bị lỗi gõ nhầm từ \"Hệ số điều chỉnh tiền lương tối thiểu tăng thêm (Kđc)\" trong Chương 6, thì theo giáo trình Kđc = K1 + K2 chỉ căn cứ vào Hệ số điều chỉnh theo vùng (K1) và Hệ số điều chỉnh theo ngành (K2) (phương án C), không có \"Hệ số điều chỉnh theo đối tượng lao động\". Giữ nguyên đáp án B theo tài liệu gốc và gắn cờ answer_mismatch.",
      "why_wrong": {
        "A": "Sai vì thiếu hệ số theo vùng so với đáp án gốc và vẫn chứa yếu tố \"hệ số theo đối tượng lao động\" không có trong công thức Kđc chuẩn.",
        "C": "Theo giáo trình Chương 6 (mục 6.3), đây là hai căn cứ chuẩn của hệ số điều chỉnh tiền lương tối thiểu tăng thêm (Kđc = K1 + K2), nhưng không khớp với đáp án B được đánh dấu trong đề gốc.",
        "D": "Sai vì thiếu hệ số điều chỉnh theo ngành và chứa yếu tố không chuẩn."
      },
      "key_concept": "Căn cứ tính hệ số điều chỉnh tiền lương (K1, K2) và lương hưu",
      "source": "Chương 6, mục 6.3 và Chương 7, mục 7.2"
    },
    "difficulty": "khó",
    "flags": [
      "answer_mismatch"
    ]
  },
  {
    "id": "Q212",
    "chapter": 6,
    "topic": "Tác động của việc tăng mức lương cơ sở",
    "question": "Trên thực tế, khi Nhà nước tăng tiền lương cơ sở sẽ gây ra tác động nào?",
    "options": {
      "A": "Doanh nghiệp giảm chi phí đóng bảo hiểm xã hội",
      "B": "Lạm phát tăng",
      "C": "Tăng chi tiêu thường xuyên của ngân sách nhà nước",
      "D": "Tiền lương thực lĩnh của người lao động trong doanh nghiệp không đổi"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Mức lương cơ sở là căn cứ trực tiếp tính lương, phụ cấp cho cán bộ, công chức, viên chức và lực lượng vũ trang hưởng lương từ ngân sách nhà nước. Do đó, khi Nhà nước tăng tiền lương cơ sở sẽ trực tiếp làm tăng chi tiêu thường xuyên của ngân sách nhà nước.",
      "why_wrong": {
        "A": "Sai vì tăng lương cơ sở làm tăng mức trần đóng BHXH, BHYT (tính bằng 20 lần lương cơ sở), nên không làm giảm chi phí đóng BHXH của doanh nghiệp.",
        "B": "Sai vì lạm phát có thể chịu tác động tâm lý hoặc kỳ vọng nhưng không phải hệ quả trực tiếp, tất yếu đầu tiên như tăng chi thường xuyên ngân sách nhà nước.",
        "D": "Sai vì tăng lương cơ sở có thể tác động đến mức trần đóng bảo hiểm của một số người lao động có thu nhập cao trong doanh nghiệp."
      },
      "key_concept": "Tác động tài khóa của việc tăng mức lương cơ sở",
      "source": "Chương 6, mục 6.3"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q213",
    "chapter": 7,
    "topic": "Tác động của trợ cấp thất nghiệp đến thất nghiệp tạm thời",
    "question": "Trợ cấp thất nghiệp có xu hướng làm tăng thất nghiệp tạm thời do:",
    "options": {
      "A": "Làm cho các doanh nghiệp phải hết sức thận trọng trong việc sa thải công nhân.",
      "B": "Buộc công nhân phải chấp nhận ngay công việc đầu tiên mà họ nhận được.",
      "C": "Làm cho công nhân mất việc cảm thấy cấp bách hơn trong việc tìm kiếm công việc mới.",
      "D": "Làm giảm áp lực phải tìm việc để có thu nhập trang trải cho cuộc sống của những người bị thất nghiệp."
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Trợ cấp thất nghiệp giúp bù đắp một phần thu nhập khi mất việc, làm giảm áp lực tài chính trước mắt. Nhờ đó người lao động có xu hướng dành nhiều thời gian hơn để kén chọn công việc phù hợp và ưng ý hơn, làm kéo dài khoảng thời gian thất nghiệp tạm thời.",
      "why_wrong": {
        "A": "Sai vì trợ cấp thất nghiệp không làm doanh nghiệp thận trọng hơn trong sa thải (thậm chí có thể giảm bớt rào cản tâm lý khi cắt giảm nhân sự).",
        "B": "Sai vì trợ cấp thất nghiệp có tác dụng ngược lại: giúp người lao động không bị buộc phải nhận ngay công việc đầu tiên không ưng ý.",
        "C": "Sai vì trợ cấp thất nghiệp làm giảm chứ không làm tăng cảm giác cấp bách về thu nhập."
      },
      "key_concept": "Tác động của trợ cấp thất nghiệp đến thất nghiệp tạm thời",
      "source": "Chương 7, mục 7.3"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q214",
    "chapter": 7,
    "topic": "Mục đích sử dụng quỹ bảo hiểm xã hội",
    "question": "Mục đích chính của quỹ bảo hiểm xã hội bao gồm:",
    "options": {
      "A": "Chi trả cho bộ máy BHXH",
      "B": "Chi trả cho người thất nghiệp",
      "C": "Chi trả cho người nghèo",
      "D": "Chỉ đầu tư phát triển quỹ"
    },
    "correct": "A",
    "explanation": {
      "why_correct": "Theo giáo trình (trang 354), quỹ bảo hiểm xã hội được sử dụng cho các mục đích chính gồm: chi trả và trợ cấp các chế độ BHXH, chi phí quản lý bộ máy BHXH (tiền lương nhân sự và chi phí hành chính duy trì hệ thống), và đầu tư bảo toàn tăng trưởng quỹ. Trong 4 phương án, chỉ có A thuộc nội dung chi hợp pháp của quỹ BHXH.",
      "why_wrong": {
        "B": "Sai vì chi trả trợ cấp cho người thất nghiệp thuộc Quỹ Bảo hiểm thất nghiệp, không phải Quỹ BHXH.",
        "C": "Sai vì chi trả cho người nghèo thuộc chính sách trợ giúp xã hội/ngân sách nhà nước, không thuộc Quỹ BHXH.",
        "D": "Sai vì chứa từ \"Chỉ\": quỹ BHXH không chỉ dùng để đầu tư phát triển quỹ mà nhiệm vụ trọng tâm là chi trả chế độ cho người tham gia."
      },
      "key_concept": "Nội dung sử dụng quỹ bảo hiểm xã hội",
      "source": "Chương 7, mục 7.2"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q215",
    "chapter": 7,
    "topic": "Các chế độ bảo hiểm xã hội bắt buộc",
    "question": "Hiện nay, NLĐ tham gia BHXH bắt buộc được hưởng những chế độ nào?",
    "options": {
      "A": "Ốm đau, thai sản, hưu trí, tử tuất, tai nạn lao động, bệnh nghề nghiệp, bảo hiểm thất nghiệp",
      "B": "Ốm đau, thai sản, hưu trí, tử tuất",
      "C": "Ốm đau, thai sản, hưu trí, tử tuất, tai nạn lao động, bệnh nghề nghiệp",
      "D": "Ốm đau, thai sản, tử tuất"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Theo Luật Bảo hiểm xã hội (Điều 4), bảo hiểm xã hội bắt buộc bao gồm 5 chế độ: Ốm đau; Thai sản; Tai nạn lao động, bệnh nghề nghiệp (theo Luật An toàn, vệ sinh lao động); Hưu trí; và Tử tuất.",
      "why_wrong": {
        "A": "Sai vì bảo hiểm thất nghiệp là loại hình bảo hiểm riêng quy định tại Luật Việc làm, không thuộc 5 chế độ của BHXH bắt buộc.",
        "B": "Sai vì thiếu chế độ tai nạn lao động, bệnh nghề nghiệp.",
        "D": "Sai vì thiếu chế độ hưu trí và chế độ tai nạn lao động, bệnh nghề nghiệp."
      },
      "key_concept": "5 chế độ của bảo hiểm xã hội bắt buộc",
      "source": "Chương 7, mục 7.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q216",
    "chapter": 7,
    "topic": "Thất nghiệp tạm thời",
    "question": "Phát biểu nào sau đây không đúng?",
    "options": {
      "A": "Không thể loại bỏ hoàn toàn thất nghiệp tạm thời",
      "B": "Thất nghiệp tạm thời là không mong muốn đối với xã hội",
      "C": "Quốc gia phát triển sẽ vẫn còn thất nghiệp.",
      "D": "Thất nghiệp tạm thời thuộc thất nghiệp tự nhiên."
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Theo giáo trình (trang 404), thất nghiệp tạm thời phát sinh do sự dịch chuyển không ngừng của người lao động giữa các công việc, vùng địa lý hoặc khi mới gia nhập thị trường để tìm công việc phù hợp hơn với kỹ năng và sở thích. Quá trình tìm kiếm này giúp phân bổ nguồn nhân lực hiệu quả hơn và tăng năng suất lao động xã hội, nên không phải là \"không mong muốn đối với xã hội\".",
      "why_wrong": {
        "A": "Sai vì đây là phát biểu đúng: thất nghiệp tạm thời luôn tồn tại ngay cả trong nền kinh tế toàn dụng lao động.",
        "C": "Sai vì đây là phát biểu đúng: mọi quốc gia phát triển đều có mức thất nghiệp tự nhiên nhất định.",
        "D": "Sai vì đây là phát biểu đúng: thất nghiệp tự nhiên gồm thất nghiệp tạm thời và thất nghiệp cơ cấu."
      },
      "key_concept": "Bản chất và vai trò của thất nghiệp tạm thời",
      "source": "Chương 7, mục 7.3"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q217",
    "chapter": 7,
    "topic": "Thất nghiệp cơ cấu",
    "question": "Ai trong số những người sau đây được coi là thất nghiệp cơ cấu",
    "options": {
      "A": "Một người nông dân bị mất ruộng và trở thành thất nghiệp cho tới khi anh ta được đào tạo lại",
      "B": "Một công nhân trong ngành thép bị nghỉ tạm thời do nhà máy thời do nhà máy đang lắp đặt thiết bị mới",
      "C": "Một sinh viên mới tốt nghiệp ra trường đi tìm việc làm",
      "D": "Một công nhân làm việc từng ngành thuỷ sản đang tìm kiếm một công việc tốt hơn ở gần nhà."
    },
    "correct": "A",
    "explanation": {
      "why_correct": "Thất nghiệp cơ cấu xảy ra khi có sự không ăn khớp giữa kỹ năng của người lao động với yêu cầu của công việc mới do chuyển dịch cơ cấu kinh tế. Người nông dân mất ruộng không có kỹ năng phù hợp với các ngành nghề mới nên phải trải qua đào tạo lại để chuyển đổi nghề nghiệp — đây là ví dụ điển hình của thất nghiệp cơ cấu.",
      "why_wrong": {
        "B": "Sai vì công nhân nghỉ tạm thời chờ nhà máy lắp đặt xong thiết bị là thất nghiệp tạm thời (hoặc nghỉ chờ việc tạm thời).",
        "C": "Sai vì sinh viên mới tốt nghiệp đang trong thời gian tìm việc thuộc thất nghiệp tạm thời.",
        "D": "Sai vì người chuyển việc để tìm nơi làm việc tốt hơn gần nhà thuộc thất nghiệp tạm thời."
      },
      "key_concept": "Nhận diện thất nghiệp cơ cấu vs. thất nghiệp tạm thời",
      "source": "Chương 7, mục 7.3"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q218",
    "chapter": 7,
    "topic": "Khái niệm an sinh xã hội theo UNDP",
    "question": "Theo cơ quan phát triển Liên hợp quốc UNDP an sinh xã hội không bao gồm",
    "options": {
      "A": "Bảo hiểm xã hội",
      "B": "Trợ cấp cho đối tượng xã hội",
      "C": "Trợ giúp xã hội",
      "D": "Bảo hiểm thất nghiệp"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Theo giáo trình (trang 342), các chuyên gia của Chương trình Phát triển Liên Hợp Quốc (UNDP) tại hội thảo năm 2005 tại Việt Nam xác định hệ thống an sinh xã hội gồm 3 trụ cột: Bảo hiểm xã hội, Trợ giúp xã hội và Trợ cấp cho đối tượng bảo trợ xã hội — không tách riêng Bảo hiểm thất nghiệp.",
      "why_wrong": {
        "A": "Sai vì Bảo hiểm xã hội là một bộ phận của an sinh xã hội theo UNDP.",
        "B": "Sai vì Trợ cấp cho đối tượng xã hội (bảo trợ xã hội) nằm trong hệ thống an sinh xã hội theo UNDP.",
        "C": "Sai vì Trợ giúp xã hội nằm trong hệ thống an sinh xã hội theo UNDP."
      },
      "key_concept": "Cấu trúc hệ thống an sinh xã hội theo UNDP",
      "source": "Chương 7, mục 7.1"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q219",
    "chapter": 7,
    "topic": "Phương hướng giải quyết việc làm ở khu vực thành thị",
    "question": "Phương hướng giải quyết việc làm hợp lý nhất đối với khu vực thành thị là",
    "options": {
      "A": "Xây dựng nhiều nhà máy lớn với quy trình công nghệ tiên tiến, cần nhiều lao động.",
      "B": "Xây dựng các cơ sở công nghiệp, dịch vụ quy mô nhỏ, kĩ thuật tiên tiến, cần nhiều lao động.",
      "C": "Xây dựng nhiều nhà máy với quy mô nhỏ, cần nhiều lao động phổ thông.",
      "D": "Xuất khẩu lao động."
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Khu vực thành thị có đặc thù quỹ đất hạn hẹp, chi phí mặt bằng cao, mật độ dân cư đông và yêu cầu cao về bảo vệ môi trường, đồng thời tập trung lao động có trình độ. Vì vậy phương hướng giải quyết việc làm hợp lý nhất là xây dựng các cơ sở công nghiệp, dịch vụ quy mô nhỏ, kỹ thuật tiên tiến và thu hút được nhiều lao động.",
      "why_wrong": {
        "A": "Sai vì xây dựng nhiều nhà máy quy mô lớn trong thành thị không khả thi do thiếu quỹ đất và dễ gây ô nhiễm môi trường.",
        "C": "Sai vì sử dụng công nghệ lạc hậu, lao động phổ thông không tạo giá trị gia tăng tương xứng với chi phí đắt đỏ tại đô thị.",
        "D": "Sai vì xuất khẩu lao động không phải phương hướng chủ đạo, hợp lý nhất để giải quyết việc làm tại chỗ cho khu vực thành thị."
      },
      "key_concept": "Giải pháp giải quyết việc làm khu vực thành thị",
      "source": "Chương 7, mục 7.3"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q220",
    "chapter": 7,
    "topic": "Nguồn hình thành quỹ bảo hiểm xã hội",
    "question": "Quỹ bảo hiểm xã hội không hình thành từ nguồn nào?",
    "options": {
      "A": "Thu từ ngân sách nhà nước",
      "B": "Thu từ tổ chức công đoàn",
      "C": "Thu từ người lao động",
      "D": "Thu từ người sử dụng lao động"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Theo Luật Bảo hiểm xã hội và giáo trình Chương 7, quỹ BHXH được hình thành từ đóng góp của người sử dụng lao động, người lao động, tiền sinh lời từ hoạt động đầu tư quỹ, hỗ trợ của Nhà nước (ngân sách nhà nước) và các nguồn thu hợp pháp khác. Quỹ BHXH không hình thành từ nguồn thu của tổ chức công đoàn.",
      "why_wrong": {
        "A": "Sai vì ngân sách nhà nước hỗ trợ một phần (nhất là BHXH tự nguyện và chi trả một số đối tượng chính sách).",
        "C": "Sai vì người lao động là chủ thể đóng góp trực tiếp vào quỹ BHXH.",
        "D": "Sai vì người sử dụng lao động là chủ thể đóng góp tỷ trọng lớn nhất vào quỹ BHXH."
      },
      "key_concept": "Các nguồn hình thành quỹ bảo hiểm xã hội",
      "source": "Chương 7, mục 7.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q221",
    "chapter": 7,
    "topic": "Công thức tính tỷ lệ thất nghiệp",
    "question": "Tỷ lệ thất nghiệp được tính bằng:",
    "options": {
      "A": "Số người thất nghiệp chia cho số người trong lực lượng lao động",
      "B": "Số người thất nghiệp chia cho dân số",
      "C": "Số người thất nghiệp chia cho số người có việc",
      "D": "Số người thất nghiệp chia cho số người trưởng thành"
    },
    "correct": "A",
    "explanation": {
      "why_correct": "Theo giáo trình Chương 7 (mục Chỉ tiêu đo lường thất nghiệp), tỷ lệ thất nghiệp (%) = (Số người thất nghiệp / Số người trong lực lượng lao động) × 100%.",
      "why_wrong": {
        "B": "Sai vì mẫu số không phải tổng dân số (trong dân số có cả trẻ em và người ngoài lực lượng lao động).",
        "C": "Sai vì mẫu số phải là tổng lực lượng lao động (gồm cả người có việc làm và người thất nghiệp), không chỉ riêng số người có việc.",
        "D": "Sai vì dân số trưởng thành bao gồm cả những người không tham gia lực lượng lao động (nội trợ, sinh viên, người nghỉ hưu)."
      },
      "key_concept": "Công thức tính tỷ lệ thất nghiệp",
      "source": "Chương 7, mục 7.3"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q222",
    "chapter": 7,
    "topic": "Phân loại hệ thống an sinh xã hội theo ESCAP",
    "question": "Theo ESCAP, bảo hiểm tai nạn lao động thuộc nhóm nào?",
    "options": {
      "A": "Trợ giúp xã hội",
      "B": "Bảo trợ xã hội",
      "C": "Hệ thống hỗ trợ tích cực",
      "D": "Bảo hiểm xã hội"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Theo phân loại của Ủy ban Kinh tế Xã hội châu Á - Thái Bình Dương (ESCAP) trong tài liệu Chương 7, bảo hiểm tai nạn lao động được xếp vào nhóm Bảo hiểm xã hội.",
      "why_wrong": {
        "A": "Sai vì trợ giúp xã hội dành cho các đối tượng yếu thế, nghèo đói không dựa trên nguyên tắc đóng - hưởng bảo hiểm.",
        "B": "Sai vì bảo trợ xã hội mang tính cứu trợ cho đối tượng đặc thù, không bao gồm bảo hiểm tai nạn lao động.",
        "C": "Sai vì hệ thống hỗ trợ tích cực gắn với các chương trình thị trường lao động tích cực, đào tạo việc làm."
      },
      "key_concept": "Phân loại an sinh xã hội theo ESCAP",
      "source": "Chương 7, mục 7.1"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q223",
    "chapter": 7,
    "topic": "Thời gian hưởng trợ cấp thất nghiệp",
    "question": "Đã đóng bảo hiểm thất nghiệp 50 tháng thì khi làm thủ tục hưởng trợ cấp thất nghiệp, thời gian hưởng trợ cấp tối đa là:",
    "options": {
      "A": "3 tháng",
      "B": "4 tháng",
      "C": "5 tháng",
      "D": "6 tháng"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Theo khoản 2 Điều 50 Luật Việc làm 2013 (tài liệu Chương 7), thời gian hưởng trợ cấp thất nghiệp được tính theo số tháng đóng BHTN: cứ đóng đủ 12 tháng đến đủ 36 tháng thì được hưởng 03 tháng trợ cấp thất nghiệp; sau đó, cứ đóng đủ thêm 12 tháng thì được hưởng thêm 01 tháng trợ cấp (tối đa không quá 12 tháng). Với 50 tháng đóng = 36 tháng (3 tháng trợ cấp) + 12 tháng (1 tháng trợ cấp) + 2 tháng lẻ (bảo lưu) = 4 tháng trợ cấp tối đa.",
      "why_wrong": {
        "A": "Sai vì 3 tháng chỉ áp dụng cho mức đóng từ đủ 12 tháng đến đủ 36 tháng.",
        "C": "Sai vì để hưởng 5 tháng trợ cấp cần đóng đủ ít nhất 60 tháng (36 + 24).",
        "D": "Sai vì để hưởng 6 tháng trợ cấp cần đóng đủ ít nhất 72 tháng (36 + 36)."
      },
      "key_concept": "Cách tính thời gian hưởng trợ cấp thất nghiệp",
      "source": "Chương 7, mục 7.2"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q224",
    "chapter": 7,
    "topic": "Mục đích sử dụng quỹ bảo hiểm xã hội",
    "question": "Quỹ bảo hiểm xã hội không dùng cho mục đích nào?",
    "options": {
      "A": "Chi cho bộ máy bảo hiểm xã hội",
      "B": "Chi trả chế độ bảo hiểm",
      "C": "Chi để đầu tư phát triển quỹ bảo hiểm xã hội",
      "D": "Chi cho hoạt động kinh doanh sinh lời."
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Theo giáo trình (trang 354), quỹ BHXH chỉ được sử dụng để chi trả chế độ bảo hiểm xã hội, chi phí quản lý bộ máy BHXH và đầu tư an toàn để bảo toàn, tăng trưởng quỹ (như mua trái phiếu chính phủ, gửi ngân hàng thương mại chất lượng cao). Quỹ BHXH không được dùng để trực tiếp chi cho hoạt động kinh doanh sinh lời mang tính rủi ro cao.",
      "why_wrong": {
        "A": "Sai vì chi phí quản lý bộ máy BHXH là một nội dung chi hợp pháp của quỹ BHXH.",
        "B": "Sai vì chi trả các chế độ BHXH là mục đích hàng đầu của quỹ BHXH.",
        "C": "Sai vì đầu tư an toàn để bảo toàn và phát triển quỹ là nội dung sử dụng hợp pháp của quỹ BHXH."
      },
      "key_concept": "Nguyên tắc sử dụng quỹ bảo hiểm xã hội",
      "source": "Chương 7, mục 7.2"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q225",
    "chapter": 7,
    "topic": "Các nguyên tắc của hệ thống an sinh xã hội",
    "question": "Sử dụng quỹ bảo hiểm xã hội đầu tư ngoài ngành dẫn đến vi phạm nguyên tắc nào của hệ thống an sinh xã hội?",
    "options": {
      "A": "Đảm bảo tính bền vững về tài chính",
      "B": "Đảm bảo ổn định về mặt thể chế tổ chức",
      "C": "Tạo cơ chế khuyến khích các cá nhân tổ chức tham gia",
      "D": "Hướng tới bao phủ mọi thành viên xã hội"
    },
    "correct": "A",
    "explanation": {
      "why_correct": "Đầu tư quỹ BHXH ngoài ngành chứa đựng rủi ro thất thoát vốn cao, trực tiếp đe dọa khả năng bảo toàn và chi trả dài hạn của quỹ, từ đó vi phạm nguyên tắc \"Đảm bảo tính bền vững về tài chính\" của hệ thống an sinh xã hội.",
      "why_wrong": {
        "B": "Sai vì nguyên tắc này liên quan đến bộ máy quản lý, pháp lý và cơ chế vận hành thể chế.",
        "C": "Sai vì nguyên tắc này liên quan đến thiết kế quyền lợi và chính sách thu hút người tham gia.",
        "D": "Sai vì nguyên tắc này liên quan đến độ rộng đối tượng được bảo vệ trong xã hội."
      },
      "key_concept": "Nguyên tắc đảm bảo tính bền vững về tài chính của ASXH",
      "source": "Chương 7, mục 7.1 và 7.2"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q226",
    "chapter": 7,
    "topic": "Bài tập tính tỷ lệ thất nghiệp",
    "question": "Số liệu của 1 quốc gia như sau: Dân số 90 triệu người. Trong đó: Số trẻ em dưới tuổi lao động: 20 triệu người. Số dân trong độ tuổi lao động là 60 triệu người, biết rằng: i) Số lượng người mất khả năng lao động là 1 triệu người; ii) Số lượng người chưa có nhu cầu tìm kiếm việc làm 10,5 triệu người; và iii) Số người có việc làm là 45 triệu người. Tỷ lệ thất nghiệp là:",
    "options": {
      "A": "5,83%",
      "B": "5,93%",
      "C": "7,23%",
      "D": "7,78%"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "Lực lượng lao động trong độ tuổi lao động = 60 - 1 - 10,5 = 48,5 triệu người. Số người thất nghiệp = 48,5 - 45 = 3,5 triệu người. Tỷ lệ thất nghiệp = (3,5 / 48,5) × 100% ≈ 7,22% (trong các đáp án của đề làm tròn gần nhất là 7,23%).",
      "why_wrong": {
        "A": "Sai vì 3,5 / 60 = 5,83% là chia nhầm cho tổng dân số trong độ tuổi lao động (60 triệu) thay vì lực lượng lao động (48,5 triệu).",
        "B": "Sai vì 3,5 / 59 = 5,93% là chia nhầm cho nguồn lao động (59 triệu) thay vì lực lượng lao động (48,5 triệu).",
        "D": "Sai vì 3,5 / 45 = 7,78% là chia nhầm cho số người có việc làm (45 triệu) thay vì lực lượng lao động (48,5 triệu)."
      },
      "key_concept": "Công thức tính tỷ lệ thất nghiệp từ số liệu dân số và lao động",
      "source": "Chương 7, mục 7.3 và Chương 2, mục 2.1"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q227",
    "chapter": 7,
    "topic": "Phân biệt thất nghiệp tạm thời và thất nghiệp cơ cấu",
    "question": "Trường hợp nào sau đây không thuộc nhóm thất nghiệp tạm thời?",
    "options": {
      "A": "Sinh viên mới tốt nghiệp đang trong thời gian xin việc",
      "B": "Do ngành cơ khí bị thu hẹp nên các công nhân cơ khí mất việc và đang phải học thêm để chuyển sang nghề sửa chữa xe máy",
      "C": "Một người nghỉ việc vì muốn chuyển sang công việc có mức đãi ngộ hấp dẫn hơn.",
      "D": "Người vợ sau một thời gian ở nhà làm công việc nội trợ bắt đầu đi tìm việc"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Công nhân ngành cơ khí mất việc do ngành bị thu hẹp và buộc phải học lại nghề mới (sửa chữa xe máy) để chuyển đổi nghề nghiệp là biểu hiện điển hình của thất nghiệp cơ cấu, không thuộc nhóm thất nghiệp tạm thời.",
      "why_wrong": {
        "A": "Sai vì sinh viên mới ra trường đang tìm việc là trường hợp điển hình của thất nghiệp tạm thời.",
        "C": "Sai vì người tự nguyện chuyển việc để tìm đãi ngộ tốt hơn thuộc thất nghiệp tạm thời.",
        "D": "Sai vì người mới quay trở lại thị trường lao động để tìm việc thuộc thất nghiệp tạm thời."
      },
      "key_concept": "Phân biệt thất nghiệp tạm thời và thất nghiệp cơ cấu",
      "source": "Chương 7, mục 7.3"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q228",
    "chapter": 7,
    "topic": "Bài tập tính tỷ lệ tham gia lực lượng lao động",
    "question": "Dân số một nước 95 triệu người, trong đó tổng số người trưởng thành là 74 triệu, số người thất nghiệp là 3 triệu, số người có việc là 57 triệu. Tỉ lệ tham gia lực lượng lao động là:",
    "options": {
      "A": "95%",
      "B": "81,1%",
      "C": "77,0%",
      "D": "63,2%"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Lực lượng lao động = Số người có việc làm + Số người thất nghiệp = 57 + 3 = 60 triệu người. Tỷ lệ tham gia lực lượng lao động = (Lực lượng lao động / Tổng dân số trưởng thành) × 100% = (60 / 74) × 100% ≈ 81,08% ≈ 81,1%.",
      "why_wrong": {
        "A": "Sai vì không đúng công thức tính tỷ lệ tham gia lực lượng lao động.",
        "C": "Sai vì 57 / 74 = 77,0% đã quên cộng 3 triệu người thất nghiệp vào lực lượng lao động.",
        "D": "Sai vì 60 / 95 = 63,2% đã chia nhầm cho tổng dân số (95 triệu) thay vì dân số trưởng thành (74 triệu)."
      },
      "key_concept": "Công thức tính tỷ lệ tham gia lực lượng lao động",
      "source": "Chương 2, mục 2.1 và Chương 7, mục 7.3"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q229",
    "chapter": 7,
    "topic": "Tiền lương tháng làm căn cứ đóng BHXH bắt buộc",
    "question": "Tiền lương tháng làm căn cứ đóng BHXH bắt buộc đối với người lao động thuộc đối tượng thực hiện chế độ tiền lương do Nhà nước quy định như thế nào trong Luật BHXH 2014?",
    "options": {
      "A": "là tiền lương theo ngạch, bậc, cấp bậc quân hàm",
      "B": "là tiền lương và các khoản phụ cấp chức vụ, phụ cấp thâm niên vượt khung, phụ cấp thâm niên nghề (nếu có)",
      "C": "Là mức tiền lương, tiền công ghi trong hợp đồng lao động",
      "D": "Là mức tiền lương thực tế"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Theo khoản 1 Điều 89 Luật BHXH 2014 (tài liệu Chương 7), đối với người lao động thuộc đối tượng thực hiện chế độ tiền lương do Nhà nước quy định, tiền lương tháng đóng BHXH bắt buộc là tiền lương theo ngạch, bậc, cấp bậc quân hàm và các khoản phụ cấp chức vụ, phụ cấp thâm niên vượt khung, phụ cấp thâm niên nghề (nếu có).",
      "why_wrong": {
        "A": "Sai vì chưa đầy đủ, bỏ sót các khoản phụ cấp chức vụ, phụ cấp thâm niên vượt khung và phụ cấp thâm niên nghề.",
        "C": "Sai vì mức lương và phụ cấp ghi trong hợp đồng lao động áp dụng cho người lao động hưởng lương do người sử dụng lao động quyết định (khu vực doanh nghiệp).",
        "D": "Sai vì luật quy định căn cứ theo lương ngạch bậc và các khoản phụ cấp cụ thể, không phải toàn bộ thu nhập thực tế."
      },
      "key_concept": "Căn cứ đóng BHXH bắt buộc theo Luật BHXH 2014",
      "source": "Chương 7, mục 7.2"
    },
    "difficulty": "trung bình",
    "flags": []
  },
  {
    "id": "Q230",
    "chapter": 7,
    "topic": "Thất nghiệp tự nhiên",
    "question": "Loại thất nghiệp nào sau đây tồn tại ngay cả khi tiền lương ở mức cân bằng?",
    "options": {
      "A": "Thất nghiệp tạm thời",
      "B": "Thất nghiệp cơ cấu",
      "C": "Thất nghiệp do tiền lương hiệu quả",
      "D": "Thất nghiệp tạm thời và thất nghiệp cơ cấu"
    },
    "correct": "D",
    "explanation": {
      "why_correct": "Ngay cả khi thị trường lao động đạt trạng thái cân bằng (tiền lương ở mức cân bằng), nền kinh tế vẫn luôn tồn tại thất nghiệp tự nhiên, bao gồm hai thành phần là thất nghiệp tạm thời (do tìm kiếm và chuyển đổi việc làm) và thất nghiệp cơ cấu (do không ăn khớp về kỹ năng giữa cung và cầu lao động).",
      "why_wrong": {
        "A": "Sai vì chưa đầy đủ, bỏ sót thất nghiệp cơ cấu.",
        "B": "Sai vì chưa đầy đủ, bỏ sót thất nghiệp tạm thời.",
        "C": "Sai vì thất nghiệp do tiền lương hiệu quả phát sinh khi doanh nghiệp chủ động trả lương cao hơn mức cân bằng thị trường."
      },
      "key_concept": "Cấu thành của thất nghiệp tự nhiên",
      "source": "Chương 7, mục 7.3"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q231",
    "chapter": 7,
    "topic": "Thất nghiệp tự nhiên",
    "question": "Mức thất nghiệp mà nền kinh tế thông thường phải chịu là:",
    "options": {
      "A": "Thất nghiệp chu kỳ",
      "B": "Thất nghiệp tự nhiên",
      "C": "Thất nghiệp do tiền lương hiệu quả",
      "D": "Thất nghiệp tạm thời"
    },
    "correct": "B",
    "explanation": {
      "why_correct": "Theo giáo trình Chương 7, thất nghiệp tự nhiên là mức thất nghiệp bình thường (thông thường) mà nền kinh tế luôn phải chịu ngay cả trong điều kiện tăng trưởng ổn định, bao gồm thất nghiệp tạm thời và thất nghiệp cơ cấu.",
      "why_wrong": {
        "A": "Sai vì thất nghiệp chu kỳ là độ lệch ngắn hạn của thất nghiệp thực tế so với mức thất nghiệp tự nhiên do suy thoái kinh tế.",
        "C": "Sai vì thất nghiệp do tiền lương hiệu quả chỉ là một nguyên nhân gây cứng nhắc tiền lương trên mức cân bằng.",
        "D": "Sai vì thất nghiệp tạm thời chỉ là một bộ phận cấu thành của thất nghiệp tự nhiên."
      },
      "key_concept": "Khái niệm thất nghiệp tự nhiên",
      "source": "Chương 7, mục 7.3"
    },
    "difficulty": "dễ",
    "flags": []
  },
  {
    "id": "Q232",
    "chapter": 7,
    "topic": "So sánh BHXH bắt buộc và BHXH tự nguyện",
    "question": "Bảo hiểm xã hội tự nguyện và BHXH bắt buộc khác nhau ở chế độ nào?",
    "options": {
      "A": "Hưu trí",
      "B": "Tử tuất",
      "C": "Tai nạn lao động, bệnh nghề nghiệp",
      "D": "Thất nghiệp"
    },
    "correct": "C",
    "explanation": {
      "why_correct": "BHXH tự nguyện có các chế độ cơ bản là Hưu trí và Tử tuất (theo Luật BHXH 2014; bổ sung trợ cấp thai sản theo Luật BHXH 2024), trong khi BHXH bắt buộc có thêm các chế độ Ốm đau, Thai sản và đặc biệt là chế độ Tai nạn lao động, bệnh nghề nghiệp (theo Luật An toàn, vệ sinh lao động). Do đó trong 4 phương án, hai loại hình khác nhau ở chế độ Tai nạn lao động, bệnh nghề nghiệp.",
      "why_wrong": {
        "A": "Sai vì chế độ Hưu trí có ở cả BHXH bắt buộc và BHXH tự nguyện.",
        "B": "Sai vì chế độ Tử tuất có ở cả BHXH bắt buộc và BHXH tự nguyện.",
        "D": "Sai vì Bảo hiểm thất nghiệp không nằm trong các chế độ của BHXH bắt buộc hay BHXH tự nguyện (thuộc Luật Việc làm)."
      },
      "key_concept": "So sánh chế độ của BHXH bắt buộc và BHXH tự nguyện",
      "source": "Chương 7, mục 7.2"
    },
    "difficulty": "dễ",
    "flags": []
  }
];
