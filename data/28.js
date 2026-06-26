if (!window.thuVienDe) window.thuVienDe = {};

window.thuVienDe[28] = [
  {
    "question": "Dữ liệu dùng để cập nhật tham số cho mô hình học máy được gọi là:",
    "options": [
      {
        "text": "A. Dữ liệu huấn luyện (training data)",
        "isCorrect": true
      },
      {
        "text": "B. Dữ liệu huấn luyện (training data) và kiểm định (validation data)",
        "isCorrect": false
      },
      {
        "text": "C. Dữ liệu ẩn (hidden data)",
        "isCorrect": false
      },
      {
        "text": "D. Dữ liệu kiểm tra/kiểm nghiệm (test data)",
        "isCorrect": false
      }
    ],
    "explanation": "Dữ liệu huấn luyện (training data) được sử dụng để tối ưu hóa mô hình và cập nhật các tham số."
  },
  {
    "question": "Học sâu đặc biệt hiệu quả trong lĩnh vực nào sau đây?",
    "options": [
      {
        "text": "A. Quản lý bộ nhớ vật lý của hệ điều hành máy tính",
        "isCorrect": false
      },
      {
        "text": "B. Giải các bài toán đại số tuyến tính đơn giản",
        "isCorrect": false
      },
      {
        "text": "C. Nhận dạng hình ảnh và thị giác máy tính",
        "isCorrect": true
      },
      {
        "text": "D. Thực hiện phép sắp xếp dữ liệu theo thứ tự tăng dần",
        "isCorrect": false
      }
    ],
    "explanation": "Học sâu (Deep Learning) đặc biệt nổi bật và hiệu quả trong các lĩnh vực dữ liệu phi cấu trúc như Thị giác máy tính (Computer Vision) và Xử lý ngôn ngữ tự nhiên (NLP)."
  },
  {
    "question": "Trong một nơ-ron nhân tạo, vai trò chính của các ma trận trọng số (weight) là gì?",
    "options": [
      {
        "text": "A. Giới hạn số lượng dữ liệu được sử dụng khi huấn luyện mạng",
        "isCorrect": false
      },
      {
        "text": "B. Điều chỉnh mức độ ảnh hưởng của từng đầu vào lên đầu ra của nơ-ron",
        "isCorrect": true
      },
      {
        "text": "C. Xác định trực tiếp tốc độ học của toàn bộ mô hình mạng nơ-ron",
        "isCorrect": false
      },
      {
        "text": "D. Quy định số lượng lớp ẩn xuất hiện trong mạng nơ-ron sâu",
        "isCorrect": false
      }
    ],
    "explanation": "Trọng số (weight) xác định mức độ quan trọng hay sự đóng góp của một đặc trưng đầu vào đối với đầu ra của nơ-ron đó."
  },
  {
    "question": "Một mạng MLP có kiến trúc 18 -> 14 -> 10 -> 2, trong đó, đầu vào có 18 nơ-ron; 2 lớp ẩn lần lượt có 14 và 10 nơ-ron; và lớp đầu ra có 2 nơ-ron. Tính tổng số tham số học của mạng, trường hợp không sử dụng bias?",
    "options": [
      {
        "text": "A. 237",
        "isCorrect": false
      },
      {
        "text": "B. 340",
        "isCorrect": false
      },
      {
        "text": "C. 412",
        "isCorrect": true
      },
      {
        "text": "D. 438",
        "isCorrect": false
      }
    ],
    "explanation": "Số tham số (không bias) là tổng các tham số của các ma trận trọng số giữa các lớp liên tiếp: (18 * 14) + (14 * 10) + (10 * 2) = 252 + 140 + 20 = 412 tham số."
  },
  {
    "question": "Thuật toán nào thường gây dao động mạnh hơn trong quá trình tối ưu?",
    "options": [
      {
        "text": "A. Momentum với cơ chế tích lũy hướng gradient trước đó",
        "isCorrect": false
      },
      {
        "text": "B. Adam với hệ số học (learning rate) thích nghi cho từng trọng số",
        "isCorrect": false
      },
      {
        "text": "C. Batch Gradient Descent trên tập dữ liệu đầy đủ",
        "isCorrect": false
      },
      {
        "text": "D. SGD với cập nhật theo từng mẫu dữ liệu riêng lẻ",
        "isCorrect": true
      }
    ],
    "explanation": "SGD (Stochastic Gradient Descent) cập nhật tham số dựa trên từng mẫu dữ liệu đơn lẻ, do đó hướng cập nhật chứa nhiều nhiễu và gây dao động mạnh trong quá trình hội tụ."
  },
  {
    "question": "Một dấu hiệu của underfitting là gì?",
    "options": [
      {
        "text": "A. Độ chính xác trên tập huấn luyện gần 100% nhưng tập xác thực rất thấp",
        "isCorrect": false
      },
      {
        "text": "B. Gradient của mọi tầng luôn dao động cực lớn",
        "isCorrect": false
      },
      {
        "text": "C. Hàm mất mát trên tập xác thực luôn bằng đúng giá trị 0",
        "isCorrect": false
      },
      {
        "text": "D. Độ chính xác rất thấp trên cả tập huấn luyện và tập xác thực",
        "isCorrect": true
      }
    ],
    "explanation": "Underfitting là hiện tượng mô hình quá đơn giản, chưa học được các quy luật của dữ liệu, dẫn đến hiệu suất rất kém trên cả tập huấn luyện (train) và tập xác thực (validation)."
  },
  {
    "question": "Một lợi ích của khởi tạo He (He initialization) là gì?",
    "options": [
      {
        "text": "A. Đảm bảo mô hình luôn tránh được overfitting",
        "isCorrect": false
      },
      {
        "text": "B. Loại bỏ hoàn toàn nhu cầu dùng batch normalization",
        "isCorrect": false
      },
      {
        "text": "C. Hỗ trợ giảm vanishing gradient khi dùng ReLU",
        "isCorrect": true
      },
      {
        "text": "D. Làm cho mọi gradient trong mạng bằng nhau",
        "isCorrect": false
      }
    ],
    "explanation": "Khởi tạo He được thiết kế để sử dụng cùng các hàm kích hoạt thuộc họ ReLU, giúp giữ cho phương sai của các neuron ổn định qua nhiều tầng mạng, từ đó giảm hiện tượng vanishing gradient."
  },
  {
    "question": "Trong CNN, kernel được xác định bằng cách nào?",
    "options": [
      {
        "text": "A. Hoàn toàn ngẫu nhiên sau mỗi lần dự đoán",
        "isCorrect": false
      },
      {
        "text": "B. Thông qua kinh nghiệm của người phát triển mô hình",
        "isCorrect": false
      },
      {
        "text": "C. Thông qua quá trình huấn luyện mô hình",
        "isCorrect": true
      },
      {
        "text": "D. Bằng cách sao chép trực tiếp từ dữ liệu đầu vào",
        "isCorrect": false
      }
    ],
    "explanation": "Kernel (các bộ lọc) là các tham số học (learnable parameters). Chúng được khởi tạo ban đầu và được tự động tinh chỉnh qua quá trình huấn luyện bằng thuật toán lan truyền ngược."
  },
  {
    "question": "Một feature map trong CNN được tạo ra từ đâu?",
    "options": [
      {
        "text": "A. Quá trình mã hóa nhân bằng one-hot encoding",
        "isCorrect": false
      },
      {
        "text": "B. Việc chuẩn hóa dữ liệu theo giá trị trung bình",
        "isCorrect": false
      },
      {
        "text": "C. Phép cộng toàn bộ neuron trong mạng CNN",
        "isCorrect": false
      },
      {
        "text": "D. Kết quả tích chập giữa kernel và dữ liệu đầu vào",
        "isCorrect": true
      }
    ],
    "explanation": "Feature map được tạo ra bằng cách trượt một bộ lọc (kernel) qua lại trên toàn bộ diện tích của dữ liệu đầu vào và thực hiện phép nhân chập."
  },
  {
    "question": "Cho ảnh đầu vào kích thước 28 x 28 x 3. Một lớp tích chập sử dụng:- kernel: 3 x 3,- stride = 1,- padding = 1,- filters = 128. Kích thước feature map đầu ra là:",
    "options": [
      {
        "text": "A. 27 x 27 x 128",
        "isCorrect": false
      },
      {
        "text": "B. 30 x 30 x 128",
        "isCorrect": false
      },
      {
        "text": "C. 26 x 26 x 128",
        "isCorrect": false
      },
      {
        "text": "D. 28 x 28 x 128",
        "isCorrect": true
      }
    ],
    "explanation": "Công thức tính kích thước không gian: (W - K + 2*P)/S + 1 = (28 - 3 + 2*1)/1 + 1 = 28. Do số lượng filter là 128 nên độ sâu feature map là 128. Đầu ra là 28 x 28 x 128."
  },
  {
    "question": "VGGNet nổi tiếng với đặc điểm nào?",
    "options": [
      {
        "text": "A. Thay convolution bằng mạng hồi quy tuyến tính",
        "isCorrect": false
      },
      {
        "text": "B. Chỉ sử dụng kernel kích thước cực lớn 11x11",
        "isCorrect": false
      },
      {
        "text": "C. Loại bỏ hoàn toàn các lớp activation function",
        "isCorrect": false
      },
      {
        "text": "D. Dùng nhiều kernel kích thước nhỏ 3x3 liên tiếp",
        "isCorrect": true
      }
    ],
    "explanation": "Kiến trúc VGGNet được biết đến với việc sử dụng liên tiếp nhiều kernel nhỏ 3x3 thay vì dùng kernel lớn, giúp tăng độ sâu mô hình, tăng các lớp phi tuyến tính và giảm số lượng tham số học."
  },
  {
    "question": "Kiến trúc CNN nào được thiết kế cho phát hiện đối tượng nhanh?",
    "options": [
      {
        "text": "A. AlexNet",
        "isCorrect": false
      },
      {
        "text": "B. VGG11",
        "isCorrect": false
      },
      {
        "text": "C. LeNet-5",
        "isCorrect": false
      },
      {
        "text": "D. YOLO",
        "isCorrect": true
      }
    ],
    "explanation": "YOLO (You Only Look Once) là một mạng học sâu có kiến trúc end-to-end chuyên phục vụ bài toán Object Detection (phát hiện đối tượng) cho tốc độ thực thi rất nhanh (đạt chuẩn thời gian thực)."
  },
  {
    "question": "Đối với bài toán classification ảnh cơ bản trên tập dữ liệu nhỏ như MNIST, kiến trúc nào là lựa chọn hợp lý?",
    "options": [
      {
        "text": "A. YOLO vì tối ưu cho phát hiện đối tượng nhanh",
        "isCorrect": false
      },
      {
        "text": "B. LeNet-5 vì độ đơn giản và hiệu quả cho dữ liệu nhỏ",
        "isCorrect": true
      },
      {
        "text": "C. EfficientNet-B7 vì quy mô mạng rất lớn",
        "isCorrect": false
      },
      {
        "text": "D. U-Net vì phù hợp cho phân đoạn ảnh y khoa",
        "isCorrect": false
      }
    ],
    "explanation": "LeNet-5 là kiến trúc mạng nơ-ron tích chập sơ khai gọn nhẹ, được phát triển chuyên biệt cho bài toán nhận diện chữ số viết tay (MNIST) nên cực kỳ hiệu quả đối với bài toán và dữ liệu nhỏ này."
  },
  {
    "question": "Trong RNN, mỗi bước thời gian thường tương ứng với điều gì?",
    "options": [
      {
        "text": "A. Một phần tử hoặc trạng thái trong chuỗi dữ liệu",
        "isCorrect": true
      },
      {
        "text": "B. Một lớp kết nối đầy đủ (fully connected) riêng biệt độc lập",
        "isCorrect": false
      },
      {
        "text": "C. Một thuật toán tối ưu hóa mới của mạng",
        "isCorrect": false
      },
      {
        "text": "D. Một tập dữ liệu hoàn chỉnh của toàn hệ thống",
        "isCorrect": false
      }
    ],
    "explanation": "Trong cấu trúc Recurrent Neural Network xử lý dữ liệu tuần tự, mỗi timestep t sẽ làm việc với một phần tử tại vị trí t của chuỗi (như từ thứ t trong câu hoặc dữ liệu tại thời điểm t)."
  },
  {
    "question": "Khi chuỗi dữ liệu quá dài, RNN cơ bản thường gặp vấn đề gì?",
    "options": [
      {
        "text": "A. Khó duy trì thông tin từ các bước rất xa",
        "isCorrect": true
      },
      {
        "text": "B. Không thể tạo ra bất kỳ đầu ra nào",
        "isCorrect": false
      },
      {
        "text": "C. Không thể xử lý dữ liệu ngắn hạn đơn giản",
        "isCorrect": false
      },
      {
        "text": "D. Hidden state luôn tăng vô hạn sau mỗi bước",
        "isCorrect": false
      }
    ],
    "explanation": "RNN tiêu chuẩn thường mắc phải sự cố Vanishing Gradient (Triệt tiêu đạo hàm), làm cho trọng số không thể cập nhật hiệu quả để học được sự phụ thuộc đối với các thông tin nằm quá xa trong chuỗi."
  },
  {
    "question": "Một ưu điểm của GRU trong thực tế là gì?",
    "options": [
      {
        "text": "A. Không cần lan truyền ngược qua thời gian",
        "isCorrect": false
      },
      {
        "text": "B. Loại bỏ hoàn toàn nguy cơ vanishing gradient",
        "isCorrect": false
      },
      {
        "text": "C. Chỉ sử dụng được với dữ liệu chuỗi ngắn",
        "isCorrect": false
      },
      {
        "text": "D. Kiến trúc gọn hơn nhưng vẫn học được phụ thuộc dài hạn",
        "isCorrect": true
      }
    ],
    "explanation": "GRU (Gated Recurrent Unit) gộp các cổng lại giúp giảm thiểu số lượng tham số học so với LSTM, nhưng hiệu năng về việc ghi nhớ ngữ cảnh dài hạn vẫn được duy trì."
  },
  {
    "question": "Trong Long Short-Term Memory, cell state thường được ký hiệu như thế nào?",
    "options": [
      {
        "text": "A. Kích thước batch của dữ liệu đầu vào",
        "isCorrect": false
      },
      {
        "text": "B. Giá trị loss của mô hình tại mỗi epoch",
        "isCorrect": false
      },
      {
        "text": "C. Ma trận trọng số của fully connected layer",
        "isCorrect": false
      },
      {
        "text": "D. Vector lưu trữ thông tin xuyên suốt nhiều bước",
        "isCorrect": true
      }
    ],
    "explanation": "Cell state trong LSTM hoạt động như một băng chuyền chính mang thông tin cốt lõi (vector trạng thái) lưu giữ trí nhớ dài hạn truyền qua các timestep."
  },
  {
    "question": "Tính tổng số tham số học của một lớp GRU có:- input size d = 16,- hidden size h = 40,- sử dụng bias = True.",
    "options": [
      {
        "text": "A. 4920",
        "isCorrect": false
      },
      {
        "text": "B. 2736",
        "isCorrect": false
      },
      {
        "text": "C. 2040",
        "isCorrect": false
      },
      {
        "text": "D. 6840",
        "isCorrect": true
      }
    ],
    "explanation": "Công thức tính số tham số của GRU tiêu chuẩn là 3 * (h * d + h * h + h) = 3 * (40*16 + 40*40 + 40) = 3 * (640 + 1600 + 40) = 3 * 2280 = 6840 tham số."
  },
  {
    "question": "Trong bài toán sinh văn bản dài, kiến trúc nào thường phù hợp hơn RNN cơ bản?",
    "options": [
      {
        "text": "A. LSTM vì duy trì ngữ cảnh dài hạn hiệu quả hơn",
        "isCorrect": true
      },
      {
        "text": "B. Mọi RNN đều hoạt động giống hệt nhau trên chuỗi dài",
        "isCorrect": false
      },
      {
        "text": "C. RNN cơ bản vì luôn có ít lỗi dự đoán tích lũy hơn",
        "isCorrect": false
      },
      {
        "text": "D. RNN cơ bản vì không cần lưu trạng thái trước đó",
        "isCorrect": false
      }
    ],
    "explanation": "LSTM được thiết kế với cơ chế cổng (Gates) và Cell state giúp giải quyết nhược điểm quên thông tin dài hạn của RNN, rất phù hợp cho việc sinh các văn bản dài yêu cầu nắm bắt ngữ cảnh ở xa."
  },
  {
    "question": "Trong huấn luyện RNN, padding thường được dùng để làm gì?",
    "options": [
      {
        "text": "A. Loại bỏ hoàn toàn dữ liệu thiếu nhãn",
        "isCorrect": false
      },
      {
        "text": "B. Tăng số lượng hidden state của mô hình",
        "isCorrect": false
      },
      {
        "text": "C. Đồng nhất độ dài chuỗi trong cùng một batch",
        "isCorrect": true
      },
      {
        "text": "D. Chuyển đổi chuỗi văn bản thành ảnh RGB",
        "isCorrect": false
      }
    ],
    "explanation": "Các chuỗi dữ liệu tuần tự thực tế (như các câu) thường không bằng nhau, do đó padding được dùng để chèn thêm các ký tự rỗng giúp đồng nhất chiều dài để xử lý ma trận song song theo batch."
  }
];
