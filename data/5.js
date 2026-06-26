if (!window.thuVienDe) window.thuVienDe = {};

window.thuVienDe[5] = [
  {
    "question": "Ứng dụng: Hệ thống phát hiện tấn công dựa trên phát hiện bất thường trong lưu lượng mạng (network anomaly detection). Những phát biểu nào về Tập huấn luyện là đúng?\n(i) Tập huấn luyện và tập kiểm tra phải khác nhau.\n(ii) Tập huấn luyện gồm mẫu lưu lượng (đầu vào) và nhãn (bình thường/tấn công) nếu là học có giám sát.\n(iii) Tập huấn luyện sẽ được dùng để huấn luyện mô hình giám sát khi có nhãn.\n(iv) Tập huấn luyện luôn chỉ chứa dữ liệu đầu vào mà không cần nhãn.",
    "options": [
      {
        "text": "A. Cả 4 phát biểu trên.",
        "isCorrect": false
      },
      {
        "text": "B. (i) (ii) (iii)",
        "isCorrect": true
      },
      {
        "text": "C. (ii) (iii)",
        "isCorrect": false
      },
      {
        "text": "D. (ii) (i) (iv)",
        "isCorrect": false
      }
    ],
    "explanation": "Phát biểu (i) đúng vì tập huấn luyện và tập kiểm tra phải được chia tách độc lập để tránh rò rỉ dữ liệu (Data Leakage). Phát biểu (ii) và (iii) đúng với định nghĩa của bài toán phân loại có giám sát (Supervised Learning). Phát biểu (iv) sai vì nếu là học có giám sát thì bắt buộc phải có nhãn."
  },
  {
    "question": "Trong y tế, học sâu có thể hỗ trợ nhiệm vụ nào?",
    "options": [
      {
        "text": "A. Thay thế hoàn toàn bác sĩ trong mọi quyết định điều trị",
        "isCorrect": false
      },
      {
        "text": "B. Loại bỏ hoàn toàn sai số trong dữ liệu y khoa",
        "isCorrect": false
      },
      {
        "text": "C. Tự động sản xuất Thiết bị y tế không cần con người",
        "isCorrect": false
      },
      {
        "text": "D. Phân tích ảnh X-quang và hỗ trợ chẩn đoán bệnh",
        "isCorrect": true
      }
    ],
    "explanation": "Học sâu đặc biệt xuất sắc trong bài toán Thị giác máy tính. Các mạng CNN (như U-Net, ResNet) được ứng dụng rộng rãi để phân tích các ảnh y khoa (X-quang, MRI, CT) giúp phát hiện khối u, điểm bất thường nhằm \"hỗ trợ\" bác sĩ chẩn đoán chính xác và nhanh chóng hơn."
  },
  {
    "question": "Hàm softmax thường được dùng nhiều nhất trong trường hợp nào?",
    "options": [
      {
        "text": "A. Hồi quy tuyến tính với dữ liệu liên tục một chiều",
        "isCorrect": false
      },
      {
        "text": "B. Loại bỏ hoàn toàn bias trong tầng đầu ra của mạng",
        "isCorrect": false
      },
      {
        "text": "C. Giảm kích thước ảnh đầu vào trong mạng CNN",
        "isCorrect": false
      },
      {
        "text": "D. Phân loại nhiều lớp với đầu ra dạng xác suất",
        "isCorrect": true
      }
    ],
    "explanation": "Hàm Softmax thường được đặt ở tầng đầu ra (Output layer) của các bài toán phân loại đa lớp (Multi-class Classification). Nó biến đổi một vector các giá trị thực (logits) thành một phân phối xác suất, trong đó mỗi giá trị nằm trong khoảng (0, 1) và tổng của tất cả các giá trị bằng đúng 1."
  },
  {
    "question": "Cho một mạng MLP 1 lớp nơ-ron với ma trận trọng số $W = \\begin{bmatrix} -1.7 & 1.1 & -1.5 \\\\ 2.3 & 2.5 & 2.8 \\end{bmatrix}$, với hệ số bias $b = \\begin{bmatrix} -1.5 \\\\ 4.5 \\end{bmatrix}$. Tính đầu ra của mạng, với hàm kích hoạt tanh và đầu vào $x = [-2.0 \\quad 7.5 \\quad 4.0]^T$?",
    "options": [
      {
        "text": "A. $[0.9845 \\quad 1.0]^T$",
        "isCorrect": false
      },
      {
        "text": "B. $[0.9965 \\quad 1.0]^T$",
        "isCorrect": false
      },
      {
        "text": "C. $[0.9995 \\quad 1.0]^T$",
        "isCorrect": true
      },
      {
        "text": "D. $[1.0 \\quad 1.0]^T$",
        "isCorrect": false
      }
    ],
    "explanation": "Dòng 1: $z_1 = (-1.7 \\times -2.0) + (1.1 \\times 7.5) + (-1.5 \\times 4.0) - 1.5 = 3.4 + 8.25 - 6.0 - 1.5 = 4.15$. Qua kích hoạt: $\\tanh(4.15) \\approx 0.9995$. \nDòng 2: $z_2 = (2.3 \\times -2.0) + (2.5 \\times 7.5) + (2.8 \\times 4.0) + 4.5 = -4.6 + 18.75 + 11.2 + 4.5 = 29.85$. Qua kích hoạt: $\\tanh(29.85) \\approx 1.0$. \nKết quả: $[0.9995 \\quad 1.0]^T$."
  },
  {
    "question": "Một nguyên nhân khiến SGD có thể thoát khỏi cực tiểu cục bộ là gì?",
    "options": [
      {
        "text": "A. Bias được khởi tạo ngẫu nhiên sau mỗi epoch huấn luyện",
        "isCorrect": false
      },
      {
        "text": "B. Hàm mất mát tự động chuyển thành dạng phi tuyến mạnh",
        "isCorrect": false
      },
      {
        "text": "C. Gradient nhiễu do cập nhật trên từng mẫu dữ liệu nhỏ",
        "isCorrect": true
      },
      {
        "text": "D. SGD luôn sử dụng learning rate tăng dần theo thời gian",
        "isCorrect": false
      }
    ],
    "explanation": "Stochastic Gradient Descent (SGD) tính toán gradient trên một mẫu duy nhất (hoặc mini-batch) thay vì toàn bộ tập dữ liệu. Điều này sinh ra một lượng 'nhiễu' (noise) khiến đường đi cập nhật của nó zig-zag và dao động mạnh, đôi khi động lượng này vô tình giúp nó văng ra khỏi các hố cực tiểu cục bộ (local minima) nông."
  },
  {
    "question": "Một vai trò của bộ tối ưu Adam trong các vấn đề gradient là gì?",
    "options": [
      {
        "text": "A. Giúp cập nhật ổn định hơn nhờ tốc độ học thích nghi",
        "isCorrect": true
      },
      {
        "text": "B. Giảm số lượng nơ-ron cần sử dụng trong mỗi lớp",
        "isCorrect": false
      },
      {
        "text": "C. Loại bỏ hoàn toàn vanishing gradient trong mạng sâu",
        "isCorrect": false
      },
      {
        "text": "D. Đảm bảo mô hình không bao giờ bị overfitting",
        "isCorrect": false
      }
    ],
    "explanation": "Adam (Adaptive Moment Estimation) vượt trội vì nó tự động điều chỉnh tỷ lệ học (Learning rate) riêng biệt cho từng trọng số dựa trên các mô-men (moment) quá khứ của gradient. Nó giảm learning rate cho các trọng số đã cập nhật nhiều và tăng cho các trọng số thưa thớt, giúp mô hình hội tụ cực kỳ nhanh và ổn định."
  },
  {
    "question": "Khởi tạo trọng số (weight initialization) không phù hợp có thể dẫn đến điều gì?",
    "options": [
      {
        "text": "A. Độ chính xác tập huấn luyện luôn giữ nguyên qua mọi epoch",
        "isCorrect": false
      },
      {
        "text": "B. Hàm mất mát trên tập xác thực luôn thấp hơn tập huấn luyện",
        "isCorrect": false
      },
      {
        "text": "C. Mạng không còn cần sử dụng dữ liệu kiểm thử",
        "isCorrect": false
      },
      {
        "text": "D. Vanishing gradient hoặc exploding gradient trong huấn luyện",
        "isCorrect": true
      }
    ],
    "explanation": "Nếu khởi tạo trọng số ban đầu quá nhỏ, khi nhân liên tiếp qua nhiều tầng, gradient sẽ bị triệt tiêu dần về 0 (Vanishing). Ngược lại, nếu khởi tạo quá lớn, giá trị sẽ khuếch đại vô hạn (Exploding). Các phương pháp khởi tạo chuẩn như Xavier/Glorot hay He initialization sinh ra để ngăn chặn điều này."
  },
  {
    "question": "Stride bằng 1 có ý nghĩa gì?",
    "options": [
      {
        "text": "A. Mạng chỉ sử dụng đúng một lớp pooling",
        "isCorrect": false
      },
      {
        "text": "B. Kernel bỏ qua toàn bộ hàng và cột biên",
        "isCorrect": false
      },
      {
        "text": "C. Kernel di chuyển từng ô một trên dữ liệu đầu vào",
        "isCorrect": true
      },
      {
        "text": "D. Mỗi lần tích chập tạo ra hai feature map",
        "isCorrect": false
      }
    ],
    "explanation": "Stride (bước nhảy) xác định quãng đường mà bộ lọc (kernel) trượt đi sau mỗi phép tính tích chập. Stride = 1 nghĩa là bộ lọc sẽ dịch chuyển từ từ, trượt qua từng pixel (từng ô) một trên ảnh đầu vào mà không bỏ nhảy qua ô nào."
  },
  {
    "question": "Stride trong phép tích chập biểu diễn điều gì?",
    "options": [
      {
        "text": "A. Kích thước của toàn bộ tập dữ liệu huấn luyện",
        "isCorrect": false
      },
      {
        "text": "B. Bước di chuyển của kernel trên dữ liệu đầu vào",
        "isCorrect": true
      },
      {
        "text": "C. Số lượng lớp fully connected trong mạng CNN",
        "isCorrect": false
      },
      {
        "text": "D. Tốc độ cập nhật trọng số trong lan truyền ngược",
        "isCorrect": false
      }
    ],
    "explanation": "Stride chính là 'sải bước' di chuyển. Nó quyết định khoảng cách (tính bằng số pixel/ô) mà Kernel dịch chuyển trên không gian ma trận (theo chiều ngang và chiều dọc) để thực hiện phép nhân chập tiếp theo."
  },
  {
    "question": "Tính tổng số tham số học của một lớp tích chập có:- input channels = 512,- output channels (filters) = 256,- kernel size = 3 x 3,- sử dụng bias = True.",
    "options": [
      {
        "text": "A. 4609",
        "isCorrect": false
      },
      {
        "text": "B. 1179904",
        "isCorrect": true
      },
      {
        "text": "C. 1179649",
        "isCorrect": false
      },
      {
        "text": "D. 75497472",
        "isCorrect": false
      }
    ],
    "explanation": "Công thức tính: $Params = (C_{in} \\times K_w \\times K_h + 1_{bias}) \\times C_{out}$. Ráp số liệu vào: $(512 \\times 3 \\times 3 + 1) \\times 256 = (4608 + 1) \\times 256 = 4609 \\times 256 = 1,179,904$ tham số."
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
        "text": "C. Loại bỏ hoàn toàn pooling trong mạng",
        "isCorrect": false
      },
      {
        "text": "D. Thực hiện nhiều phép tích chập song song",
        "isCorrect": true
      }
    ],
    "explanation": "Inception Module là một cấu trúc gom cụm thông minh: Nó chạy song song các phép tích chập có kích thước kernel khác nhau ($1\\times1, 3\\times3, 5\\times5$) cùng với phép max pooling tại cùng một tầng. Việc này cho phép mạng tự động trích xuất các đặc trưng ảnh ở nhiều độ phân giải/kích thước khác nhau cùng một lúc."
  },
  {
    "question": "Điểm mạnh chính của DenseNet so với mạng truyền thống là gì?",
    "options": [
      {
        "text": "A. Không cần sử dụng activation function phi tuyến",
        "isCorrect": false
      },
      {
        "text": "B. Chỉ dùng pooling thay cho convolution layer",
        "isCorrect": false
      },
      {
        "text": "C. Loại bỏ hoàn toàn số lượng tham số cần học",
        "isCorrect": false
      },
      {
        "text": "D. Tăng luồng thông tin giữa các lớp trong mạng",
        "isCorrect": true
      }
    ],
    "explanation": "Trong DenseNet (Densely Connected Convolutional Networks), mỗi layer được kết nối trực tiếp với TẤT CẢ các layer đứng trước nó. Điều này tối đa hóa luồng truyền tải thông tin (và luồng gradient) đi xuyên suốt từ đầu đến cuối mạng, giúp mạng học cực tốt mà không cần quá nhiều tham số."
  },
  {
    "question": "Khi cần tránh hiện tượng vanishing gradient trong mạng rất sâu, giải pháp phù hợp nhất là gì?",
    "options": [
      {
        "text": "A. LeNet-5 với số lớp convolution tối thiểu",
        "isCorrect": false
      },
      {
        "text": "B. VGG19 với nhiều fully connected layer",
        "isCorrect": false
      },
      {
        "text": "C. ResNet với residual learning hiệu quả",
        "isCorrect": true
      },
      {
        "text": "D. AlexNet với ReLU ở các tầng giữa",
        "isCorrect": false
      }
    ],
    "explanation": "ResNet (Residual Network) sinh ra để đánh bại hiện tượng Vanishing Gradient ở các mạng cực sâu. Thông qua cầu nối tắt (Skip Connections), nó cho phép tín hiệu gradient 'nhảy cóc' lướt qua các tầng phi tuyến, giữ cho đạo hàm không bị suy biến về 0."
  },
  {
    "question": "Hàm kích hoạt thường dùng trong trạng thái ẩn (hidden state) của RNN là gì?",
    "options": [
      {
        "text": "A. Linear activation cho toàn bộ mô hình",
        "isCorrect": false
      },
      {
        "text": "B. Tanh hoặc sigmoid để tạo tính phi tuyến",
        "isCorrect": true
      },
      {
        "text": "C. Softmax cho mọi bước thời gian liên tục",
        "isCorrect": false
      },
      {
        "text": "D. Không sử dụng hàm kích hoạt nào",
        "isCorrect": false
      }
    ],
    "explanation": "Trong tầng ẩn của RNN cơ bản, hàm Tanh thường được sử dụng mặc định. Nó giới hạn giá trị đầu ra rơi vào trong khoảng $[-1, 1]$, giúp điều hòa sự bùng nổ dữ liệu khi mạng lặp đi lặp lại việc nhân ma trận trạng thái ẩn hàng trăm lần theo thời gian."
  },
  {
    "question": "Trong RNN, thông tin từ quá khứ được truyền qua đâu?",
    "options": [
      {
        "text": "A. Chỉ qua dữ liệu đầu vào ở bước cuối cùng",
        "isCorrect": false
      },
      {
        "text": "B. Qua nhãn dữ liệu của tập huấn luyện",
        "isCorrect": false
      },
      {
        "text": "C. Qua kích thước batch trong quá trình học",
        "isCorrect": false
      },
      {
        "text": "D. Hidden state giữa các bước thời gian liên tiếp",
        "isCorrect": true
      }
    ],
    "explanation": "Hidden state (trạng thái ẩn) chính là 'bộ nhớ' của RNN. Tại bước thời gian $t$, mạng nơ-ron nhận trạng thái ẩn của bước $t-1$ (mang thông tin ngữ cảnh quá khứ) kết hợp với input hiện tại $x_t$ để tính toán."
  },
  {
    "question": "Bidirectional RNN có đặc điểm gì?",
    "options": [
      {
        "text": "A. Chỉ hoạt động với chuỗi độ dài cố định",
        "isCorrect": false
      },
      {
        "text": "B. Xử lý chuỗi theo cả hai hướng thời gian",
        "isCorrect": true
      },
      {
        "text": "C. Loại bỏ hoàn toàn lan truyền ngược lỗi",
        "isCorrect": false
      },
      {
        "text": "D. Chỉ dùng một hidden state duy nhất toàn mạng",
        "isCorrect": false
      }
    ],
    "explanation": "Bi-RNN (RNN hai chiều) sử dụng song song hai mạng ẩn độc lập: một mạng đọc chuỗi từ trái qua phải (xuôi tương lai), mạng còn lại đọc từ phải qua trái (ngược về quá khứ). Chúng kết hợp lại để đưa ra kết quả am hiểu toàn vẹn ngữ cảnh xung quanh một từ."
  },
  {
    "question": "Input gate trong Long Short-Term Memory dùng để làm gì?",
    "options": [
      {
        "text": "A. Chuyển chuỗi văn bản thành ảnh RGB",
        "isCorrect": false
      },
      {
        "text": "B. Kiểm soát thông tin mới được ghi vào bộ nhớ",
        "isCorrect": true
      },
      {
        "text": "C. Loại bỏ hoàn toàn dữ liệu đầu vào nhiễu",
        "isCorrect": false
      },
      {
        "text": "D. Cập nhật learning rate theo từng epoch",
        "isCorrect": false
      }
    ],
    "explanation": "Input Gate (Cổng đầu vào) trong cấu trúc LSTM hoạt động như một màng lọc. Nó sẽ tính toán xem với lượng thông tin mới (candidate values) ở bước thời gian hiện tại, những phần nào thực sự có giá trị để quyết định cho phép ghi/cập nhật vào bộ nhớ cốt lõi (Cell state)."
  },
  {
    "question": "Tính tổng số tham số học của một lớp RNN có:- input size d = 8,- hidden size h = 40,- sử dụng bias = False.",
    "options": [
      {
        "text": "A. 1600",
        "isCorrect": false
      },
      {
        "text": "B. 320",
        "isCorrect": false
      },
      {
        "text": "C. 384",
        "isCorrect": false
      },
      {
        "text": "D. 1920",
        "isCorrect": true
      }
    ],
    "explanation": "Công thức tính tham số mạng RNN cơ bản (Vanilla RNN) không có bias: $Params = (h \\times d) + (h \\times h)$. Thay số: $(40 \\times 8) + (40 \\times 40) = 320 + 1600 = 1920$ tham số."
  },
  {
    "question": "Trong xử lý phụ thuộc dài hạn, RNN cơ bản yếu hơn LSTM chủ yếu vì lý do nào?",
    "options": [
      {
        "text": "A. Gradient dễ suy giảm qua nhiều bước thời gian",
        "isCorrect": true
      },
      {
        "text": "B. Trọng số của RNN không được cập nhật khi học",
        "isCorrect": false
      },
      {
        "text": "C. Hidden state của RNN luôn có giá trị cố định",
        "isCorrect": false
      },
      {
        "text": "D. RNN không sử dụng hàm kích hoạt phi tuyến",
        "isCorrect": false
      }
    ],
    "explanation": "Đây là nhược điểm chí mạng của Vanilla RNN (Vanishing Gradient). Khi câu văn quá dài (ví dụ: 100 từ), quá trình nhân dồn gradient qua 100 hàm tanh sẽ khiến độ lớn của đạo hàm tụt nhanh về 0, làm cho trọng số không thể cập nhật được các thông tin liên kết ở đầu câu."
  },
  {
    "question": "Một mô hình dùng dropout quá cao thường dẫn đến hậu quả gì?",
    "options": [
      {
        "text": "A. Gradient exploding xuất hiện ở toàn bộ tầng convolution",
        "isCorrect": false
      },
      {
        "text": "B. Batch normalization không còn khả năng chuẩn hóa dữ liệu",
        "isCorrect": false
      },
      {
        "text": "C. Validation accuracy luôn cao hơn training accuracy đáng kể",
        "isCorrect": false
      },
      {
        "text": "D. Mô hình mất quá nhiều thông tin và dễ underfitting",
        "isCorrect": true
      }
    ],
    "explanation": "Dropout là kỹ thuật \"tắt\" ngẫu nhiên các nơ-ron để chống học vẹt (Overfitting). Tuy nhiên, nếu bạn setup tỷ lệ dropout quá khắc nghiệt (ví dụ 0.8 hoặc 0.9), mạng sẽ bị mất kết nối quá nhiều, thông tin bị đánh rơi nghiêm trọng khiến mô hình không thể học được (Underfitting)."
  }
];
