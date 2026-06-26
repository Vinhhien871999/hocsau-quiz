if (!window.thuVienDe) window.thuVienDe = {};

window.thuVienDe[2] = [
  {
    "question": "Ứng dụng: Hệ thống khuyến nghị phim (movie recommender) dựa trên lịch sử người dùng. Những phát biểu nào về Tập huấn luyện là đúng? (i) Tập huấn luyện có thể là tập kiểm tra. (ii) Tập huấn luyện gồm dữ liệu đầu vào (tương tác người dùng) và đầu ra mong muốn (rating/like). (iii) Tập huấn luyện chỉ cần lịch sử mà không cần nhãn đánh giá. (iv) Tập huấn luyện được dùng để huấn luyện mô hình có giám sát.",
    "options": [
      {
        "text": "A. (ii) (iv)",
        "isCorrect": true
      },
      {
        "text": "B. Cả 4 phát biểu trên.",
        "isCorrect": false
      },
      {
        "text": "C. Không có phát biểu nào đúng.",
        "isCorrect": false
      },
      {
        "text": "D. (ii) (iii)",
        "isCorrect": false
      }
    ],
    "explanation": "Hệ thống gợi ý dựa trên lịch sử tương tác và điểm đánh giá (rating) là bài toán học có giám sát (Supervised Learning). Do đó, dữ liệu bắt buộc phải có đầu vào và đầu ra/nhãn (như phát biểu ii và iv)."
  },
  {
    "question": "Một ưu điểm của học sâu trong dữ liệu lớn là gì?",
    "options": [
      {
        "text": "A. Có khả năng khai thác các quan hệ phức tạp trong dữ liệu",
        "isCorrect": true
      },
      {
        "text": "B. Không cần tối ưu hóa tham số trong huấn luyện mô hình",
        "isCorrect": false
      },
      {
        "text": "C. Chỉ hoạt động với dữ liệu có ít chiều đặc trưng",
        "isCorrect": false
      },
      {
        "text": "D. Không phụ thuộc vào phần cứng tăng tốc tính toán",
        "isCorrect": false
      }
    ],
    "explanation": "Điểm mạnh nhất của Deep Learning so với Machine Learning truyền thống là khả năng tự động học biểu diễn (representation learning) và khai thác các mẫu (patterns) phi tuyến cực kỳ phức tạp trên lượng dữ liệu lớn."
  },
  {
    "question": "Hàm kích hoạt nào có thể cho đầu ra âm?",
    "options": [
      {
        "text": "A. sigmoid",
        "isCorrect": false
      },
      {
        "text": "B. tanh",
        "isCorrect": true
      },
      {
        "text": "C. ReLU",
        "isCorrect": false
      },
      {
        "text": "D. softmax",
        "isCorrect": false
      }
    ],
    "explanation": "Hàm tanh (Hyperbolic Tangent) có tập giá trị đầu ra nằm trong khoảng [-1, 1], do đó nó có thể sinh ra giá trị âm. Sigmoid ra [0, 1], ReLU ra [0, +∞), Softmax ra xác suất [0, 1]."
  },
  {
    "question": "Một mạng nơ-ron đơn giản dùng cho phân loại nhị phân có đầu ra dự đoán cho hai mẫu dữ liệu là: $ \\hat{y} = [0.1 \\quad 0.2] $. Nhãn thật của các mẫu tương ứng là: $ y = [0 \\quad 0] $. Hàm mất mát Binary cross-entropy (BCE) được tính theo công thức: $ \\mathcal{L} = -\\frac{1}{n} \\sum_{i=1}^n y_i \\log(\\hat{y}_i) + (1 - y_i)\\log(1 - \\hat{y}_i) $ (log tự nhiên). Hãy tính giá trị hàm mất mát?",
    "options": [
      {
        "text": "A. 0.1838",
        "isCorrect": false
      },
      {
        "text": "B. 0.1643",
        "isCorrect": true
      },
      {
        "text": "C. 0.2370",
        "isCorrect": false
      },
      {
        "text": "D. 0.1011",
        "isCorrect": false
      }
    ],
    "explanation": "Do y = [0, 0], phần đầu công thức y_i*log(...) sẽ bằng 0. Ta chỉ tính nửa sau: -0.5 * (1*ln(0.9) + 1*ln(0.8)) = -0.5 * (-0.10536 - 0.22314) = 0.16425."
  },
  {
    "question": "Một lợi ích của mini-batch Gradient Descent là gì?",
    "options": [
      {
        "text": "A. Đảm bảo gradient luôn chính xác tuyệt đối mọi thời điểm",
        "isCorrect": false
      },
      {
        "text": "B. Loại bỏ hoàn toàn nhu cầu sử dụng dữ liệu kiểm thử",
        "isCorrect": false
      },
      {
        "text": "C. Cân bằng giữa tốc độ tính toán và độ ổn định cập nhật",
        "isCorrect": true
      },
      {
        "text": "D. Không còn cần lan truyền ngược trong mạng nơ-ron sâu",
        "isCorrect": false
      }
    ],
    "explanation": "Mini-batch kết hợp ưu điểm của Batch GD (ổn định) và Stochastic GD (nhanh, linh hoạt), giúp tận dụng phần cứng song song (như GPU) mà vẫn giữ được hướng hội tụ tốt."
  },
  {
    "question": "Một nguyên nhân phổ biến gây underfitting là gì?",
    "options": [
      {
        "text": "A. Dữ liệu huấn luyện bị lặp lại quá nhiều lần liên tiếp",
        "isCorrect": false
      },
      {
        "text": "B. Mạng có quá nhiều lớp ẩn và tham số cần tối ưu",
        "isCorrect": false
      },
      {
        "text": "C. Mô hình quá đơn giản so với độ phức tạp của dữ liệu",
        "isCorrect": true
      },
      {
        "text": "D. Kích thước lô dữ liệu (batch size) quá lớn khiến mô hình ghi nhớ",
        "isCorrect": false
      }
    ],
    "explanation": "Underfitting xảy ra khi mô hình không đủ 'sức chứa' (capacity) hoặc quá đơn giản (VD: dùng hồi quy tuyến tính cho bài toán phân loại ảnh), dẫn đến không học được đặc trưng của dữ liệu."
  },
  {
    "question": "Hàm tanh cũng có thể gây vanishing gradient vì sao?",
    "options": [
      {
        "text": "A. Tanh chỉ hoạt động với dữ liệu nhị phân đơn giản",
        "isCorrect": false
      },
      {
        "text": "B. Đạo hàm nhỏ khi đầu vào rơi vào vùng bão hòa",
        "isCorrect": true
      },
      {
        "text": "C. Hàm tanh không hỗ trợ lan truyền ngược gradient",
        "isCorrect": false
      },
      {
        "text": "D. Đầu ra của tanh luôn lớn hơn 1 trong mọi trường hợp",
        "isCorrect": false
      }
    ],
    "explanation": "Giống như Sigmoid, khi giá trị đầu vào x quá lớn hoặc quá nhỏ, hàm tanh sẽ tiến về 1 hoặc -1 (vùng bão hòa). Tại đây đường tiếp tuyến gần như nằm ngang, đạo hàm tiến về 0 khiến mạng không thể học tiếp."
  },
  {
    "question": "Fully connected layer trong CNN thường nằm ở đâu?",
    "options": [
      {
        "text": "A. Gần cuối mạng để thực hiện phân loại đầu ra",
        "isCorrect": true
      },
      {
        "text": "B. Chỉ xuất hiện trong các mạng hồi quy tuyến tính",
        "isCorrect": false
      },
      {
        "text": "C. Ngay trước lớp tích chập đầu tiên của mạng",
        "isCorrect": false
      },
      {
        "text": "D. Xen kẽ giữa mọi lớp pooling của mô hình",
        "isCorrect": false
      }
    ],
    "explanation": "Trong kiến trúc CNN, các lớp Convolution dùng để trích xuất đặc trưng. Sau khi có được vector đặc trưng cuối cùng, ta làm phẳng (flatten) và đưa vào Fully Connected layer ở cuối để làm nhiệm vụ phân loại."
  },
  {
    "question": "Average pooling thực hiện thao tác gì?",
    "options": [
      {
        "text": "A. Chọn phần tử lớn nhất của toàn bộ ma trận ảnh",
        "isCorrect": false
      },
      {
        "text": "B. Tăng số lượng bộ lọc trong lớp tích chập",
        "isCorrect": false
      },
      {
        "text": "C. Tính giá trị trung bình của từng vùng đặc trưng nhỏ",
        "isCorrect": true
      },
      {
        "text": "D. Xóa bỏ toàn bộ dữ liệu ở các vùng biên ảnh",
        "isCorrect": false
      }
    ],
    "explanation": "Pooling làm giảm độ phân giải không gian của Feature map. Max Pooling lấy giá trị lớn nhất (đặc trưng nổi bật nhất), còn Average Pooling sẽ lấy trung bình cộng của cửa sổ trượt."
  },
  {
    "question": "Cho ảnh đầu vào kích thước $ 28 \\times 28 \\times 3 $. Một lớp tích chập sử dụng: kernel: $ 3 \\times 3 $, stride = 1, padding = 3, filters = 16. Kích thước feature map đầu ra là:",
    "options": [
      {
        "text": "A. 12 x 12 x 16",
        "isCorrect": false
      },
      {
        "text": "B. 32 x 32 x 16",
        "isCorrect": true
      },
      {
        "text": "C. 10 x 10 x 16",
        "isCorrect": false
      },
      {
        "text": "D. 11 x 11 x 16",
        "isCorrect": false
      }
    ],
    "explanation": "Công thức tính: Output = (W - K + 2*P)/S + 1 = (28 - 3 + 2*3)/1 + 1 = 31 + 1 = 32. Vì có 16 filters nên đầu ra sẽ có 16 channels. Kết quả: 32x32x16."
  },
  {
    "question": "GoogleNet giới thiệu thành phần nào nổi tiếng?",
    "options": [
      {
        "text": "A. Recurrent block cho chuỗi thời gian dài",
        "isCorrect": false
      },
      {
        "text": "B. Attention đa đầu trong mạng ngôn ngữ lớn",
        "isCorrect": false
      },
      {
        "text": "C. Module Inception kết hợp nhiều kích thước kernel (1x1, 3x3, 5x5) song song",
        "isCorrect": true
      },
      {
        "text": "D. Residual block với skip connection",
        "isCorrect": false
      }
    ],
    "explanation": "Kiến trúc GoogleNet (Inception v1) nổi tiếng với Module Inception. Thay vì chọn 1 kích thước bộ lọc, nó áp dụng đồng thời các filter 1x1, 3x3, 5x5 và max pooling rồi nối (concatenate) kết quả lại."
  },
  {
    "question": "DenseNet có đặc điểm gì nổi bật về kiến trúc?",
    "options": [
      {
        "text": "A. Các lớp được kết nối dày đặc với nhau thông qua concatenation",
        "isCorrect": true
      },
      {
        "text": "B. Chỉ có một feature map duy nhất toàn mạng",
        "isCorrect": false
      },
      {
        "text": "C. Không sử dụng convolution trong mạng",
        "isCorrect": false
      },
      {
        "text": "D. Mỗi lớp hoàn toàn độc lập với lớp khác",
        "isCorrect": false
      }
    ],
    "explanation": "Trong DenseNet (Densely Connected Convolutional Networks), mỗi layer nhận toàn bộ feature map của tất cả các layer trước đó làm đầu vào, giúp giải quyết vanishing gradient và tái sử dụng đặc trưng xuất sắc."
  },
  {
    "question": "Nếu cần phát hiện vật thể nhỏ trong ảnh độ phân giải cao, yếu tố nào quan trọng trong CNN?",
    "options": [
      {
        "text": "A. Chỉ sử dụng fully connected layer thật lớn",
        "isCorrect": false
      },
      {
        "text": "B. Giảm feature map xuống kích thước tối thiểu sớm",
        "isCorrect": false
      },
      {
        "text": "C. Loại bỏ toàn bộ skip connection trong mô hình",
        "isCorrect": false
      },
      {
        "text": "D. Khả năng giữ đặc trưng không gian chi tiết của mạng",
        "isCorrect": true
      }
    ],
    "explanation": "Với vật thể nhỏ, nếu dùng pooling hoặc stride quá mạnh ở những layer đầu (B), mạng sẽ làm mất hoàn toàn thông tin không gian (spatial info). Việc giữ lại chi tiết độ phân giải cao là tối quan trọng."
  },
  {
    "question": "Khi chuỗi dữ liệu quá dài, RNN cơ bản thường gặp vấn đề gì?",
    "options": [
      {
        "text": "A. Không thể xử lý dữ liệu ngắn hạn đơn giản",
        "isCorrect": false
      },
      {
        "text": "B. Không thể tạo ra bất kỳ đầu ra nào",
        "isCorrect": false
      },
      {
        "text": "C. Khó duy trì thông tin từ các bước rất xa (Vanishing Gradient)",
        "isCorrect": true
      },
      {
        "text": "D. Hidden state luôn tăng vô hạn sau mỗi bước",
        "isCorrect": false
      }
    ],
    "explanation": "Đây là bài toán phụ thuộc xa (Long-term dependency). Khi lan truyền ngược qua nhiều timestep, gradient bị nhân liên tiếp và triệt tiêu về 0, khiến RNN quên thông tin ở đầu chuỗi."
  },
  {
    "question": "Ý nghĩa quan trọng nhất của bộ nhớ (hidden state) trong RNN là gì?",
    "options": [
      {
        "text": "A. Giúp mạng loại bỏ hoàn toàn dữ liệu quá khứ",
        "isCorrect": false
      },
      {
        "text": "B. Chuyển đổi dữ liệu chuỗi thành ảnh hai chiều",
        "isCorrect": false
      },
      {
        "text": "C. Tăng kích thước hidden state sau mỗi epoch",
        "isCorrect": false
      },
      {
        "text": "D. Giúp mô hình khai thác thông tin từ các bước trước",
        "isCorrect": true
      }
    ],
    "explanation": "Hidden state đóng vai trò như 'bộ nhớ ngắn hạn', mang thông tin tóm tắt từ timestep t-1 truyền sang t, giúp mô hình hiểu được ngữ cảnh của chuỗi (như một câu văn)."
  },
  {
    "question": "Reset gate trong Gated Recurrent Unit (GRU) có chức năng gì?",
    "options": [
      {
        "text": "A. Loại bỏ dữ liệu huấn luyện bị thiếu nhãn",
        "isCorrect": false
      },
      {
        "text": "B. Kiểm soát lượng thông tin quá khứ cần bỏ qua",
        "isCorrect": true
      },
      {
        "text": "C. Tăng số chiều của vector đầu vào chuỗi",
        "isCorrect": false
      },
      {
        "text": "D. Xóa toàn bộ trọng số của mô hình học",
        "isCorrect": false
      }
    ],
    "explanation": "GRU sử dụng Reset Gate để quyết định xem bao nhiêu phần của trạng thái ẩn trước đó (hidden state h_{t-1}) nên bị lờ đi/bỏ qua khi tính toán trạng thái hiện tại."
  },
  {
    "question": "Trong RNN nhiều lớp, lợi ích của stacked RNN (nhiều lớp RNN chồng lên nhau) là gì?",
    "options": [
      {
        "text": "A. Học đặc trưng tuần tự ở nhiều mức trừu tượng",
        "isCorrect": true
      },
      {
        "text": "B. Chỉ giữ lại dữ liệu của bước thời gian cuối",
        "isCorrect": false
      },
      {
        "text": "C. Giảm hidden state xuống còn một giá trị scalar",
        "isCorrect": false
      },
      {
        "text": "D. Loại bỏ hoàn toàn nhu cầu dùng activation function",
        "isCorrect": false
      }
    ],
    "explanation": "Giống như CNN học từ cạnh/góc lên đến khuôn mặt, Stacked RNN cho phép mạng học các đặc trưng chuỗi phức tạp hơn: Lớp dưới học âm vị ngữ pháp cơ bản, lớp trên học ý nghĩa toàn câu."
  },
  {
    "question": "Tính tổng số tham số học của một lớp LSTM có: input size d = 16, hidden size h = 100, sử dụng bias = True.",
    "options": [
      {
        "text": "A. 7424",
        "isCorrect": false
      },
      {
        "text": "B. 46928",
        "isCorrect": false
      },
      {
        "text": "C. 46800",
        "isCorrect": true
      },
      {
        "text": "D. 46400",
        "isCorrect": false
      }
    ],
    "explanation": "LSTM có 4 cổng (Forget, Input, Cell, Output). Số tham số = 4 * (h*d + h^2 + h) = 4 * (100*16 + 100*100 + 100) = 4 * (1600 + 10000 + 100) = 4 * 11700 = 46800 tham số."
  },
  {
    "question": "Khi dữ liệu huấn luyện hạn chế, GRU thường có lợi thế gì so với LSTM?",
    "options": [
      {
        "text": "A. Không cần hidden state để học phụ thuộc chuỗi",
        "isCorrect": false
      },
      {
        "text": "B. Có số lượng cổng lớn hơn để biểu diễn phức tạp hơn",
        "isCorrect": false
      },
      {
        "text": "C. Ít tham số hơn nên nguy cơ overfitting thấp hơn",
        "isCorrect": true
      },
      {
        "text": "D. Luôn học được ngữ cảnh dài tốt hơn mọi mô hình khác",
        "isCorrect": false
      }
    ],
    "explanation": "Do GRU kết hợp các cổng lại (chỉ còn 2 cổng thay vì 3 cổng như LSTM tiêu chuẩn), số lượng tham số ít hơn hẳn. Điều này giúp mô hình bớt cồng kềnh, dễ hội tụ và tránh Overfitting khi tập dữ liệu nhỏ."
  },
  {
    "question": "Một nguyên nhân khiến self-supervised learning ngày càng phổ biến trong học sâu là gì?",
    "options": [
      {
        "text": "A. Giảm phụ thuộc vào dữ liệu gán nhãn thủ công quy mô lớn",
        "isCorrect": true
      },
      {
        "text": "B. Không cần bất kỳ dữ liệu huấn luyện nào để học biểu diễn",
        "isCorrect": false
      },
      {
        "text": "C. Self-supervised learning luôn chính xác hơn supervised learning",
        "isCorrect": false
      },
      {
        "text": "D. Gradient của self-supervised model luôn ổn định hơn CNN và RNN",
        "isCorrect": false
      }
    ],
    "explanation": "Thu thập dữ liệu thì dễ nhưng gán nhãn (labeling) thì tốn rất nhiều tiền bạc và thời gian. Self-supervised learning tận dụng chính dữ liệu không nhãn để tạo ra tín hiệu giám sát (VD: che đi 1 từ trong câu và bắt mô hình đoán), giúp tiết kiệm cực lớn chi phí tạo nhãn."
  }
];
