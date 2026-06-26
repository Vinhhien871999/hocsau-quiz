if (!window.thuVienDe) window.thuVienDe = {};

window.thuVienDe[33] = [
  {
    "question": "Giả sử bạn muốn sử dụng học máy để xây dựng hệ thống chấm điểm tín dụng. Bạn có sẵn một tập dữ liệu lớn bao gồm thông tin tín dụng của khách hàng (đầu vào A) và đủ điều kiện vay hay không (đầu ra B). Quy trình xây dựng hệ thống này gồm ba bước sau đây (đã xáo trộn): (i) Chuẩn bị và làm sạch tập dữ liệu hiện có (A và B) để sẵn sàng cho quá trình huấn luyện mô hình. (ii) Huấn luyện một mô hình học máy sử dụng tập dữ liệu đã có, với đầu vào A và đầu ra B. (iii) Sử dụng mô hình đã huấn luyện để dự đoán cho dữ liệu mới. Hãy sắp xếp các bước trên theo thứ tự đúng để xây dựng hệ thống này?",
    "options": [
      {
        "text": "A. (i) (iii) (ii)",
        "isCorrect": false
      },
      {
        "text": "B. (ii) (iii) (i)",
        "isCorrect": false
      },
      {
        "text": "C. (i) (ii) (iii)",
        "isCorrect": true
      },
      {
        "text": "D. (ii) (i) (iii)",
        "isCorrect": false
      }
    ],
    "explanation": "Quy trình chuẩn xác của một pipeline Học máy luôn là: Tiền xử lý và làm sạch dữ liệu (i) -> Đưa vào huấn luyện mô hình (ii) -> Đem mô hình ra thực tế để suy luận/dự đoán (iii)."
  },
  {
    "question": "Một hạn chế của học sâu trong các bài toán nhỏ là gì?",
    "options": [
      {
        "text": "A. Luôn cho độ chính xác thấp hơn các mô hình tuyến tính",
        "isCorrect": false
      },
      {
        "text": "B. Không thể áp dụng cho dữ liệu dạng bảng",
        "isCorrect": false
      },
      {
        "text": "C. Có thể không hiệu quả khi dữ liệu và tài nguyên quá hạn chế",
        "isCorrect": true
      },
      {
        "text": "D. Không hỗ trợ huấn luyện bằng thuật toán Adam",
        "isCorrect": false
      }
    ],
    "explanation": "Học sâu (Deep Learning) rất 'đói' dữ liệu. Nếu dữ liệu quá ít, mô hình sẽ dễ dàng bị Overfitting (học vẹt). Lúc này, các thuật toán Machine Learning truyền thống (như SVM, Random Forest) lại hoạt động hiệu quả và tiết kiệm tài nguyên hơn."
  },
  {
    "question": "Trong công thức của một nơ-ron đơn giản, bias thường được cộng vào ở đâu?",
    "options": [
      {
        "text": "A. Trước khi nhân đầu vào với các trọng số tương ứng",
        "isCorrect": false
      },
      {
        "text": "B. Sau khi tính hàm mất mát của toàn bộ mô hình",
        "isCorrect": false
      },
      {
        "text": "C. Trước bước chuẩn hóa dữ liệu đầu vào cho mạng",
        "isCorrect": false
      },
      {
        "text": "D. Sau khi tính tổng có trọng số của các đầu vào",
        "isCorrect": true
      }
    ],
    "explanation": "Công thức tuyến tính cơ bản của một nơ-ron là $z = \\sum (w_i \\times x_i) + b$. Do đó, bias ($b$) được cộng vào sau khi đã tính xong tổng các tích của đầu vào ($x$) và trọng số ($w$)."
  },
  {
    "question": "Một mạng MLP có kiến trúc 16 → 8 → 5 → 3, trong đó, đầu vào có 16 nơ-ron; 2 lớp ẩn lần lượt có 8 và 5 nơ-ron; và lớp đầu ra có 3 nơ-ron. Tính tổng số tham số học của mạng, trường hợp có sử dụng bias?",
    "options": [
      {
        "text": "A. 199",
        "isCorrect": true
      },
      {
        "text": "B. 183",
        "isCorrect": false
      },
      {
        "text": "C. 212",
        "isCorrect": false
      },
      {
        "text": "D. 215",
        "isCorrect": false
      }
    ],
    "explanation": "Công thức tham số có bias: $(N_{in} \\times N_{out}) + N_{out\\_bias}$. Lớp 1 (16->8): $16 \\times 8 + 8 = 136$. Lớp 2 (8->5): $8 \\times 5 + 5 = 45$. Lớp 3 (5->3): $5 \\times 3 + 3 = 18$. Tổng cộng: $136 + 45 + 18 = 199$ tham số."
  },
  {
    "question": "Khi learning rate giảm dần theo thời gian, điều gì thường đạt được?",
    "options": [
      {
        "text": "A. Quá trình hội tụ ổn định hơn gần vùng tối ưu",
        "isCorrect": true
      },
      {
        "text": "B. Bias của mọi nơ-ron sẽ trở thành giá trị âm",
        "isCorrect": false
      },
      {
        "text": "C. Mô hình không còn cần sử dụng batch dữ liệu nữa",
        "isCorrect": false
      },
      {
        "text": "D. Gradient sẽ luôn tăng mạnh sau mỗi lần cập nhật",
        "isCorrect": false
      }
    ],
    "explanation": "Chiến lược Learning Rate Decay khởi đầu với tốc độ học lớn để học nhanh, và giảm dần về cuối giúp các bước nhảy nhỏ lại, tránh việc mô hình đi lướt qua (overshoot) điểm cực tiểu toàn cục, giúp hội tụ ổn định và mịn màng hơn."
  },
  {
    "question": "Tại sao mạng sâu dễ gặp hiện tượng đạo hàm tiêu biến (vanishing gradient) hơn mạng nông?",
    "options": [
      {
        "text": "A. Mạng sâu không thể sử dụng hàm kích hoạt ReLU",
        "isCorrect": false
      },
      {
        "text": "B. Batch size của mạng sâu luôn nhỏ hơn đáng kể",
        "isCorrect": false
      },
      {
        "text": "C. Hàm mất mát của mạng sâu luôn lớn hơn mạng nông",
        "isCorrect": false
      },
      {
        "text": "D. Đạo hàm bị nhân lặp lại qua nhiều tầng lan truyền ngược",
        "isCorrect": true
      }
    ],
    "explanation": "Theo quy tắc chuỗi (Chain Rule) trong lan truyền ngược, gradient ở các lớp đầu là tích của rất nhiều gradient ở các lớp sau. Nếu dùng các hàm như Sigmoid/Tanh (đạo hàm luôn < 1), việc nhân liên tiếp các số nhỏ hơn 1 sẽ khiến giá trị triệt tiêu về 0 rất nhanh."
  },
  {
    "question": "Một đặc điểm của underfitting là gì?",
    "options": [
      {
        "text": "A. Mô hình ghi nhớ cả nhiễu và ngoại lệ trong tập huấn luyện",
        "isCorrect": false
      },
      {
        "text": "B. Mô hình không học được quy luật quan trọng của dữ liệu",
        "isCorrect": true
      },
      {
        "text": "C. Exploding gradient xuất hiện ở mọi lớp của mạng",
        "isCorrect": false
      },
      {
        "text": "D. Độ chính xác trên tập xác thực luôn lớn hơn 99% sau huấn luyện",
        "isCorrect": false
      }
    ],
    "explanation": "Underfitting (chưa khớp) chỉ tình trạng mô hình quá đơn giản (VD: dùng đường thẳng để khớp dữ liệu hình parabol), dẫn đến việc không thể học được các mẫu và quy luật nội tại của dữ liệu, biểu hiện là Loss rất cao ngay trên tập Training."
  },
  {
    "question": "Một CNN sâu thường có đặc điểm nào?",
    "options": [
      {
        "text": "A. Chỉ chứa duy nhất một lớp convolution duy nhất",
        "isCorrect": false
      },
      {
        "text": "B. Luôn có tốc độ huấn luyện nhanh hơn mạng nông",
        "isCorrect": false
      },
      {
        "text": "C. Bao gồm nhiều lớp để học đặc trưng phức tạp hơn",
        "isCorrect": true
      },
      {
        "text": "D. Không sử dụng bất kỳ hàm kích hoạt phi tuyến nào",
        "isCorrect": false
      }
    ],
    "explanation": "Mạng CNN sâu (như VGG, ResNet) xếp chồng nhiều lớp tích chập liên tiếp. Các lớp nông phát hiện cạnh/góc, các lớp sâu hơn tổng hợp thông tin để nhận diện ra kết cấu, bộ phận, và các vật thể vô cùng phức tạp."
  },
  {
    "question": "Nếu không sử dụng padding, kích thước feature map thường sẽ như thế nào?",
    "options": [
      {
        "text": "A. Giảm dần sau mỗi lần thực hiện tích chập",
        "isCorrect": true
      },
      {
        "text": "B. Giữ nguyên hoàn toàn như ảnh đầu vào",
        "isCorrect": false
      },
      {
        "text": "C. Tăng lên theo số lượng lớp tích chập",
        "isCorrect": false
      },
      {
        "text": "D. Không thay đổi dù stride bằng bao nhiêu",
        "isCorrect": false
      }
    ],
    "explanation": "Khi không dùng padding (Valid Padding), bộ lọc không thể quét tràn ra khỏi ranh giới ảnh. Kết quả là các viền ảnh bị bỏ qua, khiến cho chiều rộng và chiều cao của ảnh bị hao hụt sau mỗi lớp mạng."
  },
  {
    "question": "Tính tổng số tham số học của một lớp tích chập có:- input channels = 64,- output channels (filters) = 8,- kernel size = 3 x 3,- sử dụng bias = True.",
    "options": [
      {
        "text": "A. 72",
        "isCorrect": false
      },
      {
        "text": "B. 4616",
        "isCorrect": true
      },
      {
        "text": "C. 147456",
        "isCorrect": false
      },
      {
        "text": "D. 4608",
        "isCorrect": false
      }
    ],
    "explanation": "Công thức tham số lớp Conv: $Params = (C_{in} \\times K_w \\times K_h + 1_{bias}) \\times C_{out}$. Thay số: $(64 \\times 3 \\times 3 + 1) \\times 8 = (576 + 1) \\times 8 = 577 \\times 8 = 4616$ tham số."
  },
  {
    "question": "MobileNet sử dụng kỹ thuật nào để giảm tính toán?",
    "options": [
      {
        "text": "A. Attention đa đầu trong toàn bộ kiến trúc",
        "isCorrect": false
      },
      {
        "text": "B. Kernel kích thước rất lớn cho mọi lớp",
        "isCorrect": false
      },
      {
        "text": "C. Depthwise separable convolution hiệu quả hơn",
        "isCorrect": true
      },
      {
        "text": "D. Fully connected layer cực lớn cuối mạng",
        "isCorrect": false
      }
    ],
    "explanation": "Depthwise Separable Convolution (Tích chập tách biệt chiều) chia phép Conv tiêu chuẩn thành 2 bước nhỏ: Depthwise Conv (chỉ lọc không gian từng kênh) và Pointwise Conv (trộn các kênh), giúp tiết kiệm tính toán tới 8-9 lần."
  },
  {
    "question": "MobileNet phù hợp với ứng dụng nào?",
    "options": [
      {
        "text": "A. Ứng dụng AI chạy trực tiếp trên điện thoại",
        "isCorrect": true
      },
      {
        "text": "B. Máy chủ GPU hiệu năng cực cao chuyên dụng",
        "isCorrect": false
      },
      {
        "text": "C. Hệ thống phân tích dữ liệu thiên văn lớn",
        "isCorrect": false
      },
      {
        "text": "D. Mô hình dịch tự động quy mô hàng tỷ tham số",
        "isCorrect": false
      }
    ],
    "explanation": "MobileNet (như tên gọi của nó) là mạng CNN Lightweight được Google thiết kế tối ưu hóa cực đoan về dung lượng và số phép nhân ma trận, để chạy mượt mà trên Edge Devices (điện thoại di động, vi điều khiển)."
  },
  {
    "question": "Nếu cần mô hình nhẹ để triển khai trên thiết bị IoT chạy pin, kiến trúc nào phù hợp nhất?",
    "options": [
      {
        "text": "A. SqueezeNet vì kích thước mô hình rất nhỏ",
        "isCorrect": true
      },
      {
        "text": "B. ResNet-152 vì độ sâu mạng rất cao",
        "isCorrect": false
      },
      {
        "text": "C. VGG19 vì có số lượng tham số cực lớn",
        "isCorrect": false
      },
      {
        "text": "D. DenseNet-264 vì kết nối mọi lớp với nhau",
        "isCorrect": false
      }
    ],
    "explanation": "SqueezeNet sử dụng các khối 'Fire Module' có khả năng nén kích thước mô hình cực kỳ nhỏ (chỉ vài MB, nhỏ hơn AlexNet 50 lần), rất phù hợp với IoT nơi bộ nhớ RAM và Flash cực kỳ khiêm tốn."
  },
  {
    "question": "Trạng thái ẩn (hidden state) trong RNN có vai trò gì?",
    "options": [
      {
        "text": "A. Chuyển đổi dữ liệu chuỗi thành ảnh nhị phân",
        "isCorrect": false
      },
      {
        "text": "B. Loại bỏ hoàn toàn nhiễu trong dữ liệu chuỗi",
        "isCorrect": false
      },
      {
        "text": "C. Lưu trữ thông tin ngữ cảnh từ các bước trước đó",
        "isCorrect": true
      },
      {
        "text": "D. Tăng kích thước dữ liệu vào sau mỗi bước",
        "isCorrect": false
      }
    ],
    "explanation": "Trạng thái ẩn chính là 'bộ nhớ' của RNN. Nó giữ lại và cập nhật những thông tin trọng tâm đã đọc từ đầu chuỗi đến thời điểm hiện tại, tạo ra ngữ cảnh (context) để dự đoán bước tiếp theo."
  },
  {
    "question": "Bộ nhớ trong RNN chủ yếu được biểu diễn bởi thành phần nào?",
    "options": [
      {
        "text": "A. Learning rate trong quá trình tối ưu hóa",
        "isCorrect": false
      },
      {
        "text": "B. Kích thước batch của dữ liệu huấn luyện",
        "isCorrect": false
      },
      {
        "text": "C. Hàm mất mát của toàn bộ mô hình",
        "isCorrect": false
      },
      {
        "text": "D. Hidden state được cập nhật qua từng bước",
        "isCorrect": true
      }
    ],
    "explanation": "Trong RNN, khái niệm 'Memory' (bộ nhớ) được định lượng cụ thể bằng vector Trạng thái ẩn (Hidden State), giá trị này liên tục được cập nhật quay vòng sau mỗi timestep (bước thời gian)."
  },
  {
    "question": "Trong bài toán sinh văn bản, decoder RNN thường nhận đầu vào gì?",
    "options": [
      {
        "text": "A. Dữ liệu ảnh RGB từ tập huấn luyện",
        "isCorrect": false
      },
      {
        "text": "B. Từ trước đó cùng hidden state hiện tại",
        "isCorrect": true
      },
      {
        "text": "C. Toàn bộ chuỗi đầu ra hoàn chỉnh ngay từ đầu",
        "isCorrect": false
      },
      {
        "text": "D. Chỉ learning rate của mô hình huấn luyện",
        "isCorrect": false
      }
    ],
    "explanation": "Đây là cơ chế tự hồi quy (Auto-regressive). Ở mỗi bước sinh từ, Decoder sẽ nhận trạng thái ẩn (ngữ cảnh hiện tại) kết hợp với chính từ vừa mới dự đoán ra ở bước trước để làm căn cứ suy luận tiếp từ tiếp theo."
  },
  {
    "question": "Một lợi ích của Bidirectional RNN là gì?",
    "options": [
      {
        "text": "A. Không cần dữ liệu tuần tự để huấn luyện",
        "isCorrect": false
      },
      {
        "text": "B. Giảm hidden state xuống còn một chiều duy nhất",
        "isCorrect": false
      },
      {
        "text": "C. Loại bỏ hoàn toàn hiện tượng overfitting",
        "isCorrect": false
      },
      {
        "text": "D. Khai thác được cả ngữ cảnh trước và sau",
        "isCorrect": true
      }
    ],
    "explanation": "Bidirectional RNN (Bi-RNN) chạy dữ liệu qua hai lớp ẩn: một đọc từ đầu câu, một đọc từ cuối câu. Khi đánh giá một từ ở giữa, nó kết hợp thông tin của cả từ đi trước và từ đi sau để hiểu sâu ý nghĩa ngữ cảnh."
  },
  {
    "question": "Tính tổng số tham số học của một lớp GRU có:- input size d = 16,- hidden size h = 50,- sử dụng bias = False.",
    "options": [
      {
        "text": "A. 9900",
        "isCorrect": true
      },
      {
        "text": "B. 7500",
        "isCorrect": false
      },
      {
        "text": "C. 9772",
        "isCorrect": false
      },
      {
        "text": "D. 3168",
        "isCorrect": false
      }
    ],
    "explanation": "Công thức GRU khi KHÔNG có bias: $Params = 3 \\times (h \\times d + h \\times h)$. Thay số: $3 \\times (50 \\times 16 + 50 \\times 50) = 3 \\times (800 + 2500) = 3 \\times 3300 = 9900$ tham số."
  },
  {
    "question": "Khi so sánh về số lượng tham số, nhận định nào thường đúng?",
    "options": [
      {
        "text": "A. Ba kiến trúc luôn có số tham số tương đương nhau",
        "isCorrect": false
      },
      {
        "text": "B. RNN cơ bản luôn có số tham số lớn nhất",
        "isCorrect": false
      },
      {
        "text": "C. GRU luôn có nhiều tham số hơn mọi biến thể LSTM",
        "isCorrect": false
      },
      {
        "text": "D. LSTM thường có nhiều tham số hơn GRU và RNN cơ bản",
        "isCorrect": true
      }
    ],
    "explanation": "RNN cơ bản chỉ có 1 khối trọng số. GRU có 3 cổng (Gate) nên có 3 khối. LSTM phức tạp nhất với 4 cổng (Forget, Input, Cell, Output) nên lượng tham số của nó thường gấp 4 lần RNN và lớn hơn GRU với cùng một cấu hình size."
  },
  {
    "question": "Một mô hình dùng dropout quá cao thường dẫn đến hậu quả gì?",
    "options": [
      {
        "text": "A. Batch normalization không còn khả năng chuẩn hóa dữ liệu",
        "isCorrect": false
      },
      {
        "text": "B. Mô hình mất quá nhiều thông tin và dễ underfitting",
        "isCorrect": true
      },
      {
        "text": "C. Gradient exploding xuất hiện ở toàn bộ tầng convolution",
        "isCorrect": false
      },
      {
        "text": "D. Validation accuracy luôn cao hơn training accuracy đáng kể",
        "isCorrect": false
      }
    ],
    "explanation": "Dropout giúp chống overfitting bằng cách vô hiệu hóa ngẫu nhiên một tỷ lệ nơ-ron (vd: 0.2 hoặc 0.5). Tuy nhiên, nếu bạn thiết lập Dropout quá cao (vd: 0.9), mạng sẽ bị mất gần như toàn bộ thông tin luân chuyển, trở nên mù mờ và dẫn tới underfitting."
  }
];
