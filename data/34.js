if (!window.thuVienDe) window.thuVienDe = {};

window.thuVienDe[34] = [
  {
    "question": "Ứng dụng: Hệ thống phát hiện gian lận giao dịch thẻ tín dụng. Những phát biểu nào về Tập huấn luyện là đúng?\n(i) Tập huấn luyện và tập kiểm nghiệm có thể trùng nhau.\n(ii) Tập huấn luyện chỉ chứa giao dịch mà không cần nhãn.\n(iii) Tập huấn luyện dùng để huấn luyện thuật toán học có giám sát.\n(iv) Tập huấn luyện bao gồm giao dịch (đầu vào) và nhãn (gian lận/không gian lận).",
    "options": [
      {
        "text": "A. (i) (ii) (iii)",
        "isCorrect": false
      },
      {
        "text": "B. Cả 4 phát biểu trên.",
        "isCorrect": false
      },
      {
        "text": "C. (i) (iii) (iv)",
        "isCorrect": false
      },
      {
        "text": "D. (iii) (iv)",
        "isCorrect": true
      }
    ],
    "explanation": "Phát hiện gian lận là bài toán phân loại (Classification), thuộc nhóm Học có giám sát (Supervised Learning). Do đó, dữ liệu bắt buộc phải có Đầu vào (thông tin giao dịch) và Đầu ra/Nhãn (Gian lận hay không) như phát biểu iii và iv. Phát biểu (i) sai vì gây rò rỉ dữ liệu (Data leakage)."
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
        "text": "C. Mô hình có số lượng phép tính và tham số rất lớn",
        "isCorrect": true
      },
      {
        "text": "D. Không thể sử dụng GPU hoặc TPU trong quá trình học",
        "isCorrect": false
      }
    ],
    "explanation": "Các mô hình Học sâu (Deep Learning) hiện đại chứa từ hàng chục triệu đến hàng trăm tỷ tham số. Quá trình cập nhật trọng số thông qua lan truyền ngược (Backpropagation) đòi hỏi một lượng phép nhân ma trận khổng lồ, ngốn rất nhiều chu kỳ tính toán và thời gian."
  },
  {
    "question": "Trong một nơ-ron, nếu weight bằng 0 thì đầu vào tương ứng sẽ thế nào?",
    "options": [
      {
        "text": "A. Luôn tạo ra giá trị đầu ra cực đại cho mạng",
        "isCorrect": false
      },
      {
        "text": "B. Không ảnh hưởng đến đầu ra của nơ-ron",
        "isCorrect": true
      },
      {
        "text": "C. Khiến bias tự động tăng lên theo mỗi epoch",
        "isCorrect": false
      },
      {
        "text": "D. Làm hàm kích hoạt trở thành hàm tuyến tính",
        "isCorrect": false
      }
    ],
    "explanation": "Toán học của nơ-ron là tổng có trọng số: $z = \\sum (w_i \\times x_i) + b$. Nếu trọng số $w_i = 0$, thì phép nhân $0 \\times x_i$ sẽ luôn bằng $0$, bất kể tín hiệu đầu vào $x_i$ có lớn đến đâu. Nghĩa là đầu vào đó bị triệt tiêu hoàn toàn và không đóng góp gì cho đầu ra."
  },
  {
    "question": "Một mạng nơ-ron đơn giản dùng cho phân loại nhị phân có đầu ra dự đoán cho hai mẫu dữ liệu là: $\\hat{y} = [0.2 \\quad 0.8]$. Nhãn thật của các mẫu dữ liệu tương ứng là: $y = [1 \\quad 0]$. Hàm mất mát Binary cross-entropy (BCE) được tính theo công thức: $\\mathcal{L} = -\\frac{1}{n} \\sum_{i=1}^n y_i \\log(\\hat{y}_i) + (1 - y_i)\\log(1 - \\hat{y}_i)$. Trong đó, log được tính theo cơ số e (log tự nhiên). Hãy tính giá trị hàm mất mát?",
    "options": [
      {
        "text": "A. 1.5104",
        "isCorrect": false
      },
      {
        "text": "B. 1.1542",
        "isCorrect": false
      },
      {
        "text": "C. 1.6094",
        "isCorrect": true
      },
      {
        "text": "D. 1.9657",
        "isCorrect": false
      }
    ],
    "explanation": "Tính Loss cho mẫu 1 ($y=1, \\hat{y}=0.2$): $-(1 \\times \\ln(0.2) + 0) \\approx 1.6094$. Tính Loss cho mẫu 2 ($y=0, \\hat{y}=0.8$): $-(0 + 1 \\times \\ln(1 - 0.8)) = -\\ln(0.2) \\approx 1.6094$. Trung bình Loss = $(1.6094 + 1.6094) / 2 = 1.6094$."
  },
  {
    "question": "Adam thường hội tụ nhanh nhờ đặc điểm nào?",
    "options": [
      {
        "text": "A. Loại bỏ hoàn toàn ảnh hưởng của hàm mất mát mô hình",
        "isCorrect": false
      },
      {
        "text": "B. Chỉ cập nhật bias mà không cập nhật các trọng số khác",
        "isCorrect": false
      },
      {
        "text": "C. Không cần tính gradient trong các bước lan truyền ngược",
        "isCorrect": false
      },
      {
        "text": "D. Kết hợp momentum và learning rate thích nghi linh hoạt",
        "isCorrect": true
      }
    ],
    "explanation": "Thuật toán Adam (Adaptive Moment Estimation) vượt trội vì nó kết hợp cả hai ưu điểm: Quán tính (Momentum) để vượt qua các vùng yên ngựa/dao động nhỏ, và Tốc độ học thích nghi (Adaptive Learning Rate - giống RMSProp) tự động điều chỉnh learning rate lớn/nhỏ cho từng trọng số độc lập."
  },
  {
    "question": "Một nhược điểm của mạng quá sâu là gì?",
    "options": [
      {
        "text": "A. Dễ gặp vấn đề tiêu biến hoặc bùng nổ đạo hàm",
        "isCorrect": true
      },
      {
        "text": "B. Không thể học được các đặc trưng phi tuyến phức tạp",
        "isCorrect": false
      },
      {
        "text": "C. Không thể áp dụng thuật toán Adam để tối ưu",
        "isCorrect": false
      },
      {
        "text": "D. Luôn gây underfitting trên mọi tập dữ liệu lớn",
        "isCorrect": false
      }
    ],
    "explanation": "Khi mạng nơ-ron quá sâu, thuật toán lan truyền ngược phải nhân liên tiếp rất nhiều ma trận gradient (theo quy tắc chuỗi Chain Rule). Nếu các giá trị nhỏ hơn 1, nó sẽ tụt về 0 rất nhanh (Vanishing Gradient). Nếu lớn hơn 1, nó khuếch đại vô hạn (Exploding Gradient)."
  },
  {
    "question": "Một nguyên nhân gây exploding gradient là gì?",
    "options": [
      {
        "text": "A. Số lượng epoch ít hơn số lớp trong mạng sâu",
        "isCorrect": false
      },
      {
        "text": "B. Nhiều phép nhân gradient liên tiếp với giá trị lớn",
        "isCorrect": true
      },
      {
        "text": "C. Hàm ReLU luôn tạo gradient bằng đúng giá trị 1",
        "isCorrect": false
      },
      {
        "text": "D. Batch size quá nhỏ trong mọi bước huấn luyện",
        "isCorrect": false
      }
    ],
    "explanation": "Exploding Gradient (Đạo hàm bùng nổ) là hệ quả trực tiếp của việc nhân dồn (tích lũy) quá nhiều ma trận trọng số và đạo hàm có giá trị lớn hơn 1 qua nhiều tầng mạng trong quá trình Backpropagation."
  },
  {
    "question": "CNN thường học đặc trưng theo thứ tự nào?",
    "options": [
      {
        "text": "A. Từ nhãn dữ liệu rồi mới đến feature map",
        "isCorrect": false
      },
      {
        "text": "B. Từ cạnh đơn giản đến hình dạng và đối tượng phức tạp",
        "isCorrect": true
      },
      {
        "text": "C. Từ đối tượng hoàn chỉnh rồi mới đến pixel cơ bản",
        "isCorrect": false
      },
      {
        "text": "D. Từ màu sắc rồi bỏ qua toàn bộ hình dạng",
        "isCorrect": false
      }
    ],
    "explanation": "Đây là đặc tính phân cấp (Hierarchical Learning) của CNN. Các lớp chập đầu tiên học các chi tiết thấp (Low-level features) như cạnh, góc, đường gờ. Các lớp sâu hơn ghép chúng lại thành kết cấu (Texture), bộ phận (Parts), và cuối cùng là vật thể hoàn chỉnh (High-level features)."
  },
  {
    "question": "Depth trong CNN thường đề cập đến điều gì?",
    "options": [
      {
        "text": "A. Số lượng feature map hoặc kênh đặc trưng của dữ liệu",
        "isCorrect": true
      },
      {
        "text": "B. Số lượng mẫu dữ liệu trong tập kiểm thử",
        "isCorrect": false
      },
      {
        "text": "C. Tổng số điểm ảnh có trong ảnh đầu vào",
        "isCorrect": false
      },
      {
        "text": "D. Kích thước chiều rộng của toàn bộ feature map",
        "isCorrect": false
      }
    ],
    "explanation": "Trong cấu trúc một khối dữ liệu hình hộp (Tensor) của CNN, $Width \\times Height$ thể hiện không gian ảnh, còn $Depth$ (chiều sâu / Channels) chính là số lượng bộ lọc (Filters) được áp dụng tại lớp đó, tương ứng với số Feature Map sinh ra."
  },
  {
    "question": "Tính tổng số tham số học của một lớp tích chập có:- input channels = 512,- output channels (filters) = 16,- kernel size = 11 x 11,- sử dụng bias = True.",
    "options": [
      {
        "text": "A. 991248",
        "isCorrect": true
      },
      {
        "text": "B. 1936",
        "isCorrect": false
      },
      {
        "text": "C. 991233",
        "isCorrect": false
      },
      {
        "text": "D. 990992",
        "isCorrect": false
      }
    ],
    "explanation": "Công thức tính tham số của Conv Layer: $Params = (C_{in} \\times K_w \\times K_h + 1_{bias}) \\times C_{out}$. Thay số ta có: $(512 \\times 11 \\times 11 + 1) \\times 16 = (512 \\times 121 + 1) \\times 16 = (61952 + 1) \\times 16 = 61953 \\times 16 = 991,248$ tham số."
  },
  {
    "question": "DenseNet có đặc điểm nào?",
    "options": [
      {
        "text": "A. Chỉ có một feature map duy nhất toàn mạng",
        "isCorrect": false
      },
      {
        "text": "B. Không sử dụng convolution trong mạng",
        "isCorrect": false
      },
      {
        "text": "C. Các lớp được kết nối dày đặc với nhau",
        "isCorrect": true
      },
      {
        "text": "D. Mỗi lớp hoàn toàn độc lập với lớp khác",
        "isCorrect": false
      }
    ],
    "explanation": "DenseNet (Densely Connected Convolutional Networks) kết nối mỗi layer với MỌI layer trước đó trong cùng một block. Thay vì dùng phép cộng (như ResNet), nó nối (concatenate) các feature map lại với nhau, giúp tái sử dụng đặc trưng cực kỳ hiệu quả."
  },
  {
    "question": "ResNet giải quyết vấn đề gì?",
    "options": [
      {
        "text": "A. Thiếu dữ liệu huấn luyện trong học máy",
        "isCorrect": false
      },
      {
        "text": "B. Không thể dùng pooling trong CNN",
        "isCorrect": false
      },
      {
        "text": "C. Hiện tượng suy giảm hiệu năng ở mạng rất sâu",
        "isCorrect": true
      },
      {
        "text": "D. Ảnh đầu vào có kích thước quá nhỏ",
        "isCorrect": false
      }
    ],
    "explanation": "Khi CNN được thiết kế quá sâu (ví dụ hàng trăm lớp), mô hình không những hội tụ chậm mà Error Rate lại tăng cao (Degradation problem). ResNet giải quyết vấn đề này bằng Residual Connections (kết nối tắt), cho phép gradient 'nhảy cóc' qua các layer mà không bị triệt tiêu."
  },
  {
    "question": "Khi triển khai mô hình nhận dạng ảnh trên điện thoại thông minh có tài nguyên hạn chế, kiến trúc nào thường phù hợp nhất?",
    "options": [
      {
        "text": "A. MobileNet vì tối ưu số phép tính và kích thước mô hình",
        "isCorrect": true
      },
      {
        "text": "B. ResNet-152 vì độ sâu cực lớn của kiến trúc",
        "isCorrect": false
      },
      {
        "text": "C. DenseNet-201 vì kết nối dày đặc giữa mọi lớp",
        "isCorrect": false
      },
      {
        "text": "D. VGG19 vì có rất nhiều tham số và fully connected layer",
        "isCorrect": false
      }
    ],
    "explanation": "MobileNet được tinh chỉnh riêng cho môi trường di động (Edge/Mobile devices). Nhờ kỹ thuật Depthwise Separable Convolution, mô hình này nhẹ đi gấp nhiều lần và giảm lượng phép tính (FLOPs) đáng kể mà không làm giảm quá nhiều độ chính xác."
  },
  {
    "question": "Trong RNN, trọng số thường có đặc điểm gì?",
    "options": [
      {
        "text": "A. Được chia sẻ giữa các bước thời gian khác nhau",
        "isCorrect": true
      },
      {
        "text": "B. Chỉ tồn tại tại bước cuối cùng của chuỗi",
        "isCorrect": false
      },
      {
        "text": "C. Không được cập nhật trong quá trình học",
        "isCorrect": false
      },
      {
        "text": "D. Thay đổi hoàn toàn độc lập ở từng bước",
        "isCorrect": false
      }
    ],
    "explanation": "Đặc trưng lớn nhất giúp RNN xử lý được chuỗi có độ dài tùy ý là 'Weight Sharing' (Chia sẻ trọng số). Cùng một ma trận trọng số $W_{hh}$ và $W_{xh}$ sẽ được sử dụng lặp đi lặp lại ở tất cả các timestep $t=1, 2, 3...$"
  },
  {
    "question": "Điểm khác biệt chính của RNN so với mạng truyền thẳng (Feed-Forward) là gì?",
    "options": [
      {
        "text": "A. RNN không cần quá trình lan truyền ngược lỗi",
        "isCorrect": false
      },
      {
        "text": "B. RNN loại bỏ hoàn toàn hàm kích hoạt phi tuyến",
        "isCorrect": false
      },
      {
        "text": "C. RNN có trạng thái ẩn lưu thông tin từ bước trước",
        "isCorrect": true
      },
      {
        "text": "D. RNN chỉ dùng cho dữ liệu hình ảnh màu RGB",
        "isCorrect": false
      }
    ],
    "explanation": "Mạng truyền thẳng (MLP, CNN) không có khái niệm thời gian: xử lý xong một ảnh là quên. Mạng RNN có vòng lặp (Recurrent loop), tạo ra Trạng thái ẩn (Hidden State) đóng vai trò như 'bộ nhớ' để mang thông tin từ quá khứ áp dụng vào việc dự đoán tương lai."
  },
  {
    "question": "Trong LSTM, hidden state khác cell state ở điểm nào?",
    "options": [
      {
        "text": "A. Hai thành phần luôn có giá trị giống hệt nhau",
        "isCorrect": false
      },
      {
        "text": "B. Hidden state không thay đổi theo thời gian",
        "isCorrect": false
      },
      {
        "text": "C. Hidden state là đầu ra ngắn hạn của mô hình",
        "isCorrect": true
      },
      {
        "text": "D. Hidden state lưu toàn bộ bộ nhớ dài hạn",
        "isCorrect": false
      }
    ],
    "explanation": "Trong mô hình Long Short-Term Memory, Cell State ($c_t$) đóng vai trò là băng chuyền trí nhớ dài hạn (Long-term). Trong khi đó, Hidden state ($h_t$) được trích lọc từ $c_t$ qua Output Gate, hoạt động như bộ nhớ ngắn hạn và là giá trị đầu ra (Activation) trực tiếp của LSTM tại bước thời gian đó."
  },
  {
    "question": "Một đặc điểm của Bidirectional LSTM là gì?",
    "options": [
      {
        "text": "A. Không có cell state trong toàn bộ mô hình",
        "isCorrect": false
      },
      {
        "text": "B. Chỉ sử dụng duy nhất một hướng thời gian",
        "isCorrect": false
      },
      {
        "text": "C. Kết hợp thông tin từ cả quá khứ và tương lai",
        "isCorrect": true
      },
      {
        "text": "D. Loại bỏ hoàn toàn các cổng ghi nhớ",
        "isCorrect": false
      }
    ],
    "explanation": "Trong ngôn ngữ tự nhiên, nghĩa của một từ phụ thuộc vào cả từ đứng trước và từ đứng sau. Bi-LSTM chạy hai mạng song song (đọc xuôi và đọc ngược), cho phép mô hình thu thập ngữ cảnh trọn vẹn từ cả hai chiều 'quá khứ' và 'tương lai'."
  },
  {
    "question": "Tính tổng số tham số học của một lớp GRU có:- input size d = 32,- hidden size h = 80,- sử dụng bias = False.",
    "options": [
      {
        "text": "A. 26880",
        "isCorrect": true
      },
      {
        "text": "B. 19200",
        "isCorrect": false
      },
      {
        "text": "C. 7680",
        "isCorrect": false
      },
      {
        "text": "D. 10752",
        "isCorrect": false
      }
    ],
    "explanation": "Công thức tính tham số của mạng GRU không dùng bias (gồm 3 cổng) là: $Params = 3 \\times (h \\times d + h \\times h)$. Thay số ta được: $3 \\times (80 \\times 32 + 80 \\times 80) = 3 \\times (2560 + 6400) = 3 \\times 8960 = 26880$ tham số."
  },
  {
    "question": "So với RNN cơ bản, LSTM thường có chi phí gì cao hơn?",
    "options": [
      {
        "text": "A. Bộ nhớ và số phép tính do nhiều cổng điều khiển",
        "isCorrect": true
      },
      {
        "text": "B. Tốc độ đọc dữ liệu từ bộ nhớ lưu trữ chậm hơn",
        "isCorrect": false
      },
      {
        "text": "C. Kích thước dữ liệu đầu vào yêu cầu lớn hơn",
        "isCorrect": false
      },
      {
        "text": "D. Số lượng batch cần huấn luyện luôn nhiều hơn",
        "isCorrect": false
      }
    ],
    "explanation": "Do chứa tới 4 mạng nơ-ron nhỏ bên trong để tính toán cho các Cổng (Forget, Input, Cell, Output), LSTM có khối lượng tính toán ma trận lớn gấp 4 lần so với một mạng RNN cơ bản, gây tiêu tốn tài nguyên bộ nhớ cực mạnh."
  },
  {
    "question": "Một chiến lược thường dùng để giảm chi phí thực thi (inference) của mô hình lớn là gì?",
    "options": [
      {
        "text": "A. Tăng batch size vô hạn để giảm số lượng trọng số cần học",
        "isCorrect": false
      },
      {
        "text": "B. Loại bỏ toàn bộ activation function khác các tầng ẩn",
        "isCorrect": false
      },
      {
        "text": "C. Chuyển attention thành fully connected layer kích thước lớn",
        "isCorrect": false
      },
      {
        "text": "D. Quantization nhằm giảm kích thước và độ chính xác số học của tham số",
        "isCorrect": true
      }
    ],
    "explanation": "Lượng tử hóa (Quantization) là kỹ thuật ép kiểu các trọng số mô hình từ số thực Float32 xuống dạng số nguyên Int8. Mặc dù làm giảm nhẹ độ nét của số học, nó giúp mô hình thu nhỏ dung lượng đi 4 lần và chạy cực kỳ nhanh khi dự đoán thực tế (Inference)."
  }
];
