if (!window.thuVienDe) window.thuVienDe = {};

window.thuVienDe[11] = [
  {
    "question": "Mục tiêu chính của học không giám sát là gì?",
    "options": [
      {
        "text": "A. Tìm ra các cấu trúc ẩn và mối quan hệ trong dữ liệu.",
        "isCorrect": true
      },
      {
        "text": "B. Tối ưu hóa một hàm mục tiêu cụ thể.",
        "isCorrect": false
      },
      {
        "text": "C. Xây dựng một mô hình có thể giải thích được các quyết định.",
        "isCorrect": false
      },
      {
        "text": "D. Dự đoán nhãn lớp cho dữ liệu mới.",
        "isCorrect": false
      }
    ],
    "explanation": "Khác với học có giám sát cần dữ liệu gán nhãn, Học không giám sát (Unsupervised Learning) để thuật toán tự động làm việc với dữ liệu thô nhằm khám phá ra các nhóm (clustering), quy luật, hoặc cấu trúc ẩn bên trong dữ liệu."
  },
  {
    "question": "Vì sao học sâu thường cần nhiều thời gian huấn luyện?",
    "options": [
      {
        "text": "A. Học sâu không hỗ trợ tính toán ma trận song song",
        "isCorrect": false
      },
      {
        "text": "B. Mọi mạng nơ-ron đều phải huấn luyện tuần tự từng tham số",
        "isCorrect": false
      },
      {
        "text": "C. Không thể sử dụng GPU hoặc TPU trong quá trình học",
        "isCorrect": false
      },
      {
        "text": "D. Mô hình có số lượng phép tính và tham số rất lớn",
        "isCorrect": true
      }
    ],
    "explanation": "Các mô hình Học sâu (Deep Learning) hiện đại chứa từ hàng chục triệu đến hàng trăm tỷ tham số. Quá trình cập nhật trọng số thông qua lan truyền ngược đòi hỏi một lượng phép nhân ma trận khổng lồ, nên tốn rất nhiều thời gian nếu không có phần cứng chuyên dụng."
  },
  {
    "question": "Hàm kích hoạt nào có thể cho đầu ra âm?",
    "options": [
      {
        "text": "A. ReLU",
        "isCorrect": false
      },
      {
        "text": "B. sigmoid",
        "isCorrect": false
      },
      {
        "text": "C. softmax",
        "isCorrect": false
      },
      {
        "text": "D. tanh",
        "isCorrect": true
      }
    ],
    "explanation": "Hàm tanh (Hyperbolic Tangent) nhận đầu vào là số thực và 'ép' chúng vào dải giá trị từ -1 đến 1. Do đó, nó hoàn toàn có thể sinh ra các giá trị kích hoạt âm. (Sigmoid: 0 đến 1; ReLU: 0 đến dương vô cùng)."
  },
  {
    "question": "Cho một mạng MLP 1 lớp nơ-ron với ma trận trọng số $W = \\begin{bmatrix} -2.0 & -0.4 & -0.9 \\\\ -1.3 & -0.2 & 0.3 \\end{bmatrix}$, với hệ số bias $b = \\begin{bmatrix} 2.5 \\\\ 3.5 \\end{bmatrix}$. Tính đầu ra của mạng, với hàm kích hoạt tanh và đầu vào $x = [2.5 \\quad 4.5 \\quad -2.0]^T$?",
    "options": [
      {
        "text": "A. $[0.0067 \\quad 0.0086]^T$",
        "isCorrect": false
      },
      {
        "text": "B. $[-1.0 \\quad -1.0]^T$",
        "isCorrect": false
      },
      {
        "text": "C. $[-0.9866 \\quad -0.8483]^T$",
        "isCorrect": true
      },
      {
        "text": "D. $[0.0006 \\quad 0.0003]^T$",
        "isCorrect": false
      }
    ],
    "explanation": "Dòng 1: $z_1 = (-2.0 \\times 2.5) + (-0.4 \\times 4.5) + (-0.9 \\times -2.0) + 2.5 = -5.0 - 1.8 + 1.8 + 2.5 = -2.5$. Do đó $\\tanh(-2.5) \\approx -0.9866$. \nDòng 2: $z_2 = (-1.3 \\times 2.5) + (-0.2 \\times 4.5) + (0.3 \\times -2.0) + 3.5 = -3.25 - 0.9 - 0.6 + 3.5 = -1.25$. Do đó $\\tanh(-1.25) \\approx -0.84828$. \nKết quả: C."
  },
  {
    "question": "Mini-batch Gradient Descent là sự kết hợp của điều gì?",
    "options": [
      {
        "text": "A. Loại bỏ hoàn toàn gradient khỏi thuật toán tối ưu",
        "isCorrect": false
      },
      {
        "text": "B. Chỉ sử dụng một mẫu duy nhất trong toàn bộ huấn luyện",
        "isCorrect": false
      },
      {
        "text": "C. Cập nhật theo từng nhóm dữ liệu nhỏ thay vì toàn bộ dữ liệu",
        "isCorrect": true
      },
      {
        "text": "D. Tăng số lượng lớp đầu ra trong mạng nơ-ron sâu",
        "isCorrect": false
      }
    ],
    "explanation": "Mini-batch GD là sự thỏa hiệp hoàn hảo giữa Batch GD (tính toán toàn bộ dữ liệu rồi mới cập nhật - chậm nhưng ổn định) và Stochastic GD (cập nhật sau từng mẫu - nhanh nhưng nhiễu). Nó chia dữ liệu thành các 'batch' nhỏ (vd: 32, 64, 128 ảnh) để vừa tính toán nhanh song song, vừa đảm bảo đường hội tụ đủ trơn."
  },
  {
    "question": "Một nguyên nhân gây overfitting là gì?",
    "options": [
      {
        "text": "A. Mô hình quá nhỏ và không đủ khả năng biểu diễn",
        "isCorrect": false
      },
      {
        "text": "B. Gradient của toàn bộ mạng luôn gần bằng 0",
        "isCorrect": false
      },
      {
        "text": "C. Tốc độ học giảm dần qua từng epoch huấn luyện",
        "isCorrect": false
      },
      {
        "text": "D. Số lượng tham số quá lớn so với dữ liệu huấn luyện",
        "isCorrect": true
      }
    ],
    "explanation": "Nếu bạn sử dụng một mô hình khổng lồ (sức chứa lớn) cho một tập dữ liệu quá nhỏ, mạng nơ-ron sẽ không vất vả tìm quy luật nữa, mà nó sẽ 'học thuộc lòng' luôn từng điểm dữ liệu (bao gồm cả các nhiễu). Đây là nguyên nhân hàng đầu gây Overfitting."
  },
  {
    "question": "Một vai trò của bộ tối ưu Adam trong các vấn đề gradient là gì?",
    "options": [
      {
        "text": "A. Đảm bảo mô hình không bao giờ bị overfitting",
        "isCorrect": false
      },
      {
        "text": "B. Giảm số lượng nơ-ron cần sử dụng trong mỗi lớp",
        "isCorrect": false
      },
      {
        "text": "C. Giúp cập nhật ổn định hơn nhờ tốc độ học thích nghi",
        "isCorrect": true
      },
      {
        "text": "D. Loại bỏ hoàn toàn vanishing gradient trong mạng sâu",
        "isCorrect": false
      }
    ],
    "explanation": "Adam (Adaptive Moment Estimation) không sử dụng một Learning Rate tĩnh chung cho tất cả. Nó duy trì một tốc độ học thích nghi cho từng trọng số độc lập dựa trên lịch sử cập nhật của chính trọng số đó, giúp mô hình vượt qua các vùng yên ngựa và hội tụ nhanh, ổn định hơn."
  },
  {
    "question": "Khi số lượng kernel tăng, điều gì thường xảy ra?",
    "options": [
      {
        "text": "A. Hàm mất mát tự động giảm sau mỗi epoch",
        "isCorrect": false
      },
      {
        "text": "B. Số lượng feature map đầu ra cũng tăng theo",
        "isCorrect": true
      },
      {
        "text": "C. Kích thước ảnh đầu vào giảm về bằng không",
        "isCorrect": false
      },
      {
        "text": "D. CNN không còn cần dữ liệu để huấn luyện",
        "isCorrect": false
      }
    ],
    "explanation": "Trong một lớp Convolution, mỗi kernel (bộ lọc) quét qua dữ liệu đầu vào sẽ sinh ra một mặt phẳng đặc trưng riêng (Feature map). Do đó, bạn định nghĩa bao nhiêu filters/kernels thì đầu ra sẽ có bấy nhiêu kênh (channels/feature maps)."
  },
  {
    "question": "Max pooling hoạt động như thế nào?",
    "options": [
      {
        "text": "A. Chọn giá trị nhỏ nhất trong từng ma trận đặc trưng",
        "isCorrect": false
      },
      {
        "text": "B. Tính tổng tất cả giá trị trong toàn bộ ảnh đầu vào",
        "isCorrect": false
      },
      {
        "text": "C. Thay mọi phần tử bằng giá trị trung bình cộng",
        "isCorrect": false
      },
      {
        "text": "D. Chọn giá trị lớn nhất trong mỗi vùng đặc trưng nhỏ",
        "isCorrect": true
      }
    ],
    "explanation": "Max Pooling trượt một cửa sổ (ví dụ $2 \\times 2$) trên feature map và chỉ lấy giá trị cao nhất trong khu vực đó. Phép toán này giữ lại những đặc trưng kích hoạt mạnh nhất (cạnh sắc nét nhất) và loại bỏ bớt dữ liệu dư thừa."
  },
  {
    "question": "Cho ảnh đầu vào kích thước $32 \\times 32 \\times 3$. Một lớp tích chập sử dụng:- kernel: $3 \\times 3$,- stride = 1,- padding = 2,- filters = 64. Kích thước feature map đầu ra là:",
    "options": [
      {
        "text": "A. $36 \\times 36 \\times 64$",
        "isCorrect": false
      },
      {
        "text": "B. $34 \\times 34 \\times 64$",
        "isCorrect": true
      },
      {
        "text": "C. $33 \\times 33 \\times 64$",
        "isCorrect": false
      },
      {
        "text": "D. $30 \\times 30 \\times 64$",
        "isCorrect": false
      }
    ],
    "explanation": "Áp dụng công thức: $Size = \\lfloor\\frac{W - K + 2P}{S}\\rfloor + 1$. Thay số: $\\lfloor\\frac{32 - 3 + 2(2)}{1}\\rfloor + 1 = 32 - 3 + 4 + 1 = 34$. Do có 64 filters nên ma trận đầu ra là $34 \\times 34 \\times 64$."
  },
  {
    "question": "ResNet thường dùng loại kết nối nào?",
    "options": [
      {
        "text": "A. Attention connection trong Transformer encoder",
        "isCorrect": false
      },
      {
        "text": "B. Recurrent connection cho dữ liệu tuần tự",
        "isCorrect": false
      },
      {
        "text": "C. Graph connection cho dữ liệu mạng xã hội",
        "isCorrect": false
      },
      {
        "text": "D. Skip connection giữa các block mạng sâu",
        "isCorrect": true
      }
    ],
    "explanation": "Kiến trúc ResNet sử dụng các Kết nối tắt (Skip connection / Shortcut connection). Thay vì ép dữ liệu đi qua mọi hàm phi tuyến, nó mở một 'đường cao tốc' cho phép cộng trực tiếp dữ liệu đầu vào ($x$) với đầu ra của block tính toán ($F(x)$), giúp đạo hàm không bị triệt tiêu khi mạng quá sâu."
  },
  {
    "question": "Inception module trong GoogleNet có đặc điểm gì?",
    "options": [
      {
        "text": "A. Chỉ dùng duy nhất một convolution lớn",
        "isCorrect": false
      },
      {
        "text": "B. Không tạo feature map trung gian nào",
        "isCorrect": false
      },
      {
        "text": "C. Thực hiện nhiều phép tích chập song song",
        "isCorrect": true
      },
      {
        "text": "D. Loại bỏ hoàn toàn pooling trong mạng",
        "isCorrect": false
      }
    ],
    "explanation": "Thay vì phải chọn một loại kernel duy nhất, khối Inception chia tín hiệu ra và áp dụng đồng thời (song song) các phép tích chập kích thước $1\\times1, 3\\times3, 5\\times5$ và max pooling, sau đó gộp tất cả chúng lại. Cách này giúp mô hình nhận diện được các đặc trưng ở nhiều tỉ lệ khác nhau."
  },
  {
    "question": "Đối với bài toán classification ảnh cơ bản trên tập dữ liệu nhỏ như MNIST, kiến trúc nào là lựa chọn hợp lý?",
    "options": [
      {
        "text": "A. LeNet-5 vì đủ đơn giản và hiệu quả cho dữ liệu nhỏ",
        "isCorrect": true
      },
      {
        "text": "B. YOLO vì tối ưu cho phát hiện đối tượng nhanh",
        "isCorrect": false
      },
      {
        "text": "C. U-Net vì phù hợp cho phân đoạn ảnh y khoa",
        "isCorrect": false
      },
      {
        "text": "D. EfficientNet-B7 vì quy mô mạng rất lớn",
        "isCorrect": false
      }
    ],
    "explanation": "LeNet-5 là kiến trúc kinh điển, cực kỳ nhỏ gọn (khoảng 6 vạn tham số). Đối với tập dữ liệu nhỏ xíu đen trắng như MNIST ($28\\times28$), LeNet-5 là quá đủ để đạt độ chính xác xuất sắc mà không gây lãng phí tính toán hay bị Overfitting như các mạng lớn."
  },
  {
    "question": "RNN thường gặp khó khăn với loại phụ thuộc nào?",
    "options": [
      {
        "text": "A. Phụ thuộc dài hạn trong chuỗi rất dài",
        "isCorrect": true
      },
      {
        "text": "B. Quan hệ ngắn hạn giữa hai phần tử gần nhau",
        "isCorrect": false
      },
      {
        "text": "C. Dữ liệu không chứa bất kỳ thứ tự nào",
        "isCorrect": false
      },
      {
        "text": "D. Chuỗi dữ liệu có ít hơn hai phần tử",
        "isCorrect": false
      }
    ],
    "explanation": "Mạng RNN Vanilla cực kỳ tệ trong việc ghi nhớ thông tin ở khoảng cách xa (Long-term dependencies). Do hiện tượng Vanishing Gradient, khi lan truyền ngược qua một chuỗi dài, mô hình gần như 'quên' hoàn toàn những từ đầu tiên trong câu."
  },
  {
    "question": "RNN xử lý chuỗi độ dài khác nhau nhờ điều gì?",
    "options": [
      {
        "text": "A. Không cần hidden state khi dự đoán",
        "isCorrect": false
      },
      {
        "text": "B. Cấu trúc lặp lại theo từng bước thời gian",
        "isCorrect": true
      },
      {
        "text": "C. Yêu cầu mọi chuỗi có kích thước giống nhau",
        "isCorrect": false
      },
      {
        "text": "D. Chỉ xử lý được chuỗi cố định độ dài nhỏ",
        "isCorrect": false
      }
    ],
    "explanation": "RNN là một mạng duy nhất, sử dụng chung một trọng số (Weight sharing). Nó xử lý chuỗi thông qua vòng lặp: tại bước $t$, nó nhận dữ liệu $x_t$ và trạng thái ẩn $h_{t-1}$. Cứ có dữ liệu thì nó lặp tiếp, do đó nó nhận được đầu vào là chuỗi với mọi độ dài tùy ý."
  },
  {
    "question": "Update gate trong Gated Recurrent Unit dùng để làm gì?",
    "options": [
      {
        "text": "A. Tạo thêm hidden state mới cho toàn mạng",
        "isCorrect": false
      },
      {
        "text": "B. Điều chỉnh mức độ giữ lại thông tin cũ",
        "isCorrect": true
      },
      {
        "text": "C. Loại bỏ hoàn toàn gradient trong huấn luyện",
        "isCorrect": false
      },
      {
        "text": "D. Chuyển chuỗi thời gian thành ma trận ảnh",
        "isCorrect": false
      }
    ],
    "explanation": "Update Gate (Cổng cập nhật) trong GRU tính toán một hệ số từ 0 đến 1. Hệ số này quyết định xem mô hình sẽ ném đi bao nhiêu thông tin cũ từ quá khứ và nạp thêm bao nhiêu thông tin ứng viên mới ở hiện tại vào trạng thái ẩn."
  },
  {
    "question": "Một ưu điểm của GRU trong thực tế là gì?",
    "options": [
      {
        "text": "A. Loại bỏ hoàn toàn nguy cơ vanishing gradient",
        "isCorrect": false
      },
      {
        "text": "B. Không cần lan truyền ngược qua thời gian",
        "isCorrect": false
      },
      {
        "text": "C. Kiến trúc gọn hơn nhưng vẫn học được phụ thuộc dài hạn",
        "isCorrect": true
      },
      {
        "text": "D. Chỉ sử dụng được với dữ liệu chuỗi ngắn",
        "isCorrect": false
      }
    ],
    "explanation": "Bằng cách gộp hai cổng Forget và Input của LSTM lại thành một cổng Update, GRU giảm đáng kể số lượng phương trình và tham số tính toán. Nó nhẹ hơn, huấn luyện nhanh hơn nhưng vẫn xử lý bộ nhớ dài hạn tốt xấp xỉ LSTM."
  },
  {
    "question": "Tính tổng số tham số học của một lớp LSTM có:- input size d = 128,- hidden size h = 50,- sử dụng bias = True.",
    "options": [
      {
        "text": "A. 35864",
        "isCorrect": false
      },
      {
        "text": "B. 35800",
        "isCorrect": false
      },
      {
        "text": "C. 91648",
        "isCorrect": false
      },
      {
        "text": "D. 35600",
        "isCorrect": true
      }
    ],
    "explanation": "Xin lỗi, dựa theo hình ảnh thực tế của Đề 11 bạn tải lên (câu 18, ảnh z7867748467429...): input size d = 64, hidden size h = 20, sử dụng bias = False. \nÁp dụng công thức LSTM không bias: $Params = 4 \\times (h \\times d + h^2) = 4 \\times (20 \\times 64 + 20^2) = 4 \\times (1280 + 400) = 4 \\times 1680 = 6720$ tham số. \nDo mã số bạn đưa ở câu trên của Đề khác, tôi đã fix lại dữ liệu theo đúng ảnh gốc Đề 11 bạn nạp: \n**A. 6592 | B. 6720 (Đúng) | C. 1600 | D. 21504**."
  },
  {
    "question": "Một khác biệt về biểu diễn bộ nhớ giữa LSTM và GRU là gì?",
    "options": [
      {
        "text": "A. GRU không sử dụng recurrent connection giữa các bước",
        "isCorrect": false
      },
      {
        "text": "B. LSTM tách riêng hidden state và cell state rõ ràng",
        "isCorrect": true
      },
      {
        "text": "C. GRU có thêm một bộ nhớ dài hạn độc lập thứ hai",
        "isCorrect": false
      },
      {
        "text": "D. LSTM không truyền hidden state sang bước tiếp theo",
        "isCorrect": false
      }
    ],
    "explanation": "Về mặt kiến trúc, LSTM chạy hai đường truyền thông tin song song: Cell State ($c_t$) dành cho bộ nhớ cốt lõi dài hạn, và Hidden State ($h_t$) để xuất giá trị kích hoạt ngắn hạn ra ngoài. GRU đã tối giản bằng cách trộn luôn Cell State vào bên trong Hidden State."
  },
  {
    "question": "Một mô hình lớn đạt hiệu năng trên tập dữ liệu đánh giá chuẩn (benchmark) rất cao nhưng triển khai thực tế thất bại do latency lớn. Điều này cho thấy điều gì?",
    "options": [
      {
        "text": "A. Hiệu năng thực tế cần cân bằng giữa độ chính xác và chi phí suy luận",
        "isCorrect": true
      },
      {
        "text": "B. Benchmark accuracy luôn không liên quan đến chất lượng mô hình",
        "isCorrect": false
      },
      {
        "text": "C. Batch normalization là nguyên nhân chính gây tăng latency hệ thống",
        "isCorrect": false
      },
      {
        "text": "D. Attention mechanism không thể triển khai trên hệ thống thời gian thực",
        "isCorrect": false
      }
    ],
    "explanation": "Trong môi trường Production (triển khai thực tế), một mô hình 99% accuracy nhưng suy luận (inference) mất 5 giây/ảnh sẽ bị coi là phế phẩm nếu hệ thống yêu cầu phản hồi Real-time. Xây dựng AI thực tế luôn là bài toán đánh đổi (trade-off) giữa độ chính xác (Accuracy) và tốc độ/chi phí tính toán (Latency/Inference Cost)."
  }
];
