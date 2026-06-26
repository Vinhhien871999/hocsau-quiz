if (!window.thuVienDe) window.thuVienDe = {};

window.thuVienDe[12] = [
  {
    "question": "Hình sau mô tả mối quan hệ giữa kích thước tập dữ liệu huấn luyện và hiệu suất của hệ thống nhận dạng khuôn mặt đối với 04 mô hình học máy khác nhau. Căn cứ vào thông tin trên, để đạt được hiệu suất nhận dạng cao nhất, lựa chọn nào sau đây là phù hợp nhất?\n(i) Sử dụng mạng nơ-ron sâu, có kiến trúc phức tạp.\n(ii) Sử dụng một tập dữ liệu nhỏ (gồm ít hình ảnh khuôn mặt có gắn nhãn).\n(iii) Sử dụng mạng nơ-ron đơn giản.\n(iv) Sử dụng một tập dữ liệu lớn (gồm nhiều hình ảnh khuôn mặt có gắn nhãn).",
    "options": [
      {
        "text": "A. (iv) và (iii)",
        "isCorrect": false
      },
      {
        "text": "B. (iv) và (i)",
        "isCorrect": true
      },
      {
        "text": "C. (ii) và (i)",
        "isCorrect": false
      },
      {
        "text": "D. (ii) và (iii)",
        "isCorrect": false
      }
    ],
    "explanation": "Dựa trên biểu đồ nổi tiếng của Andrew Ng, đường cong hiệu suất (performance) cao nhất thuộc về 'Large neural net' (Mạng nơ-ron lớn/sâu) khi nó được cung cấp một 'Amount of data' (Lượng dữ liệu) khổng lồ."
  },
  {
    "question": "Một chiến lược quan trọng để giảm hạn chế của học sâu là gì?",
    "options": [
      {
        "text": "A. Sử dụng các phương pháp chính quy hóa (regularization) trong huấn luyện mạng",
        "isCorrect": false
      },
      {
        "text": "B. Giữ nguyên mọi siêu tham số trong toàn bộ quá trình học",
        "isCorrect": false
      },
      {
        "text": "C. Tăng số epoch liên tục mà không theo dõi hiệu năng validation",
        "isCorrect": false
      },
      {
        "text": "D. Kết hợp dữ liệu chất lượng, tối ưu mô hình và kiểm thử phù hợp",
        "isCorrect": true
      }
    ],
    "explanation": "Chiến lược toàn diện và hiệu quả nhất là một quy trình kết hợp (Pipeline) chuẩn chỉnh: Dữ liệu đầu vào phải tốt (Data-centric), kiến trúc mô hình phải phù hợp và quá trình đánh giá (Validation/Testing) phải nghiêm ngặt. Phương án A chỉ là một kỹ thuật nhỏ nằm trong toàn bộ chiến lược này."
  },
  {
    "question": "Điều gì xảy ra khi đầu vào của sigmoid rất lớn và dương?",
    "options": [
      {
        "text": "A. Hàm sigmoid trở thành hàm bậc hai phi tuyến",
        "isCorrect": false
      },
      {
        "text": "B. Đầu ra tiến gần đến giá trị -1",
        "isCorrect": false
      },
      {
        "text": "C. Đầu ra luôn bằng chính giá trị đầu vào",
        "isCorrect": false
      },
      {
        "text": "D. Đầu ra tiến gần đến giá trị 1",
        "isCorrect": true
      }
    ],
    "explanation": "Hàm Sigmoid có công thức $f(x) = \\frac{1}{1 + e^{-x}}$. Khi $x$ tiến tới dương vô cùng, $e^{-x}$ tiến về 0, do đó $f(x)$ sẽ tiến sát về giá trị 1 (trạng thái bão hòa dương)."
  },
  {
    "question": "Một mạng nơ-ron đơn giản dùng cho phân loại nhị phân có đầu ra dự đoán cho hai mẫu dữ liệu là: $\\hat{y} = [0.3 \\quad 0.5]$. Nhãn thật của các mẫu dữ liệu tương ứng là: $y = [1 \\quad 1]$. Hàm mất mát Binary cross-entropy (BCE) được tính theo công thức: $\\mathcal{L} = -\\frac{1}{n} \\sum_{i=1}^n y_i \\log(\\hat{y}_i) + (1 - y_i)\\log(1 - \\hat{y}_i)$. Trong đó, log được tính theo cơ số e (log tự nhiên). Hãy tính giá trị hàm mất mát?",
    "options": [
      {
        "text": "A. 0.9486",
        "isCorrect": true
      },
      {
        "text": "B. 0.7525",
        "isCorrect": false
      },
      {
        "text": "C. 1.3685",
        "isCorrect": false
      },
      {
        "text": "D. 1.019",
        "isCorrect": false
      }
    ],
    "explanation": "Tính Loss cho từng mẫu. Mẫu 1 ($y=1, \\hat{y}=0.3$): $-(1 \\times \\ln(0.3) + 0) = -(-1.20397) = 1.20397$. Mẫu 2 ($y=1, \\hat{y}=0.5$): $-(1 \\times \\ln(0.5) + 0) = -(-0.69314) = 0.69314$. Trung bình Loss = $(1.20397 + 0.69314) / 2 = 1.89711 / 2 \\approx 0.94855$ (làm tròn thành 0.9486)."
  },
  {
    "question": "Trong SGD, thứ tự dữ liệu thường được xáo trộn nhằm mục đích gì?",
    "options": [
      {
        "text": "A. Giúp quá trình học ít bị phụ thuộc vào thứ tự mẫu dữ liệu",
        "isCorrect": true
      },
      {
        "text": "B. Đảm bảo mọi gradient luôn có giá trị bằng nhau",
        "isCorrect": false
      },
      {
        "text": "C. Giảm kích thước batch xuống một phần tử cố định",
        "isCorrect": false
      },
      {
        "text": "D. Tăng số lượng trọng số xuất hiện trong mỗi lớp ẩn",
        "isCorrect": false
      }
    ],
    "explanation": "Việc xáo trộn (Shuffle) dữ liệu sau mỗi epoch giúp đảm bảo các mini-batch chứa các mẫu ngẫu nhiên, không bị thiên lệch bởi thứ tự sắp xếp ban đầu của dataset. Điều này ngăn mô hình học các chu kỳ giả (cycles) và giúp gradient tiến về cực tiểu ổn định hơn."
  },
  {
    "question": "Một cách giảm overfitting là gì?",
    "options": [
      {
        "text": "A. Loại bỏ hoàn toàn hàm kích hoạt phi tuyến khỏi mạng",
        "isCorrect": false
      },
      {
        "text": "B. Thu thập thêm dữ liệu huấn luyện đa dạng hơn",
        "isCorrect": true
      },
      {
        "text": "C. Giảm kích thước dữ liệu kiểm thử xuống rất nhỏ",
        "isCorrect": false
      },
      {
        "text": "D. Tăng mạnh số epoch mà không dùng regularization",
        "isCorrect": false
      }
    ],
    "explanation": "Thu thập thêm dữ liệu (hoặc sử dụng Data Augmentation) là cách cơ bản và bền vững nhất để giảm Overfitting. Khi mô hình nhìn thấy nhiều biến thể hơn của dữ liệu thực tế, nó sẽ học được các quy luật tổng quát thay vì học vẹt (ghi nhớ) các điểm dữ liệu cũ."
  },
  {
    "question": "Một vai trò của bộ tối ưu Adam trong các vấn đề gradient là gì?",
    "options": [
      {
        "text": "A. Giúp cập nhật ổn định hơn nhờ tốc độ học thích nghi",
        "isCorrect": true
      },
      {
        "text": "B. Loại bỏ hoàn toàn vanishing gradient trong mạng sâu",
        "isCorrect": false
      },
      {
        "text": "C. Giảm số lượng nơ-ron cần sử dụng trong mỗi lớp",
        "isCorrect": false
      },
      {
        "text": "D. Đảm bảo mô hình không bao giờ bị overfitting",
        "isCorrect": false
      }
    ],
    "explanation": "Adam (Adaptive Moment Estimation) điều chỉnh Learning Rate linh hoạt cho từng tham số (thích nghi) dựa trên quán tính bậc 1 và bậc 2 của gradient. Nó kết hợp ưu điểm của cả Momentum và RMSprop, giúp mô hình hội tụ nhanh và mượt mà hơn."
  },
  {
    "question": "ReLU trong CNN là loại lớp gì?",
    "options": [
      {
        "text": "A. Hàm kích hoạt giúp tạo tính phi tuyến cho mô hình",
        "isCorrect": true
      },
      {
        "text": "B. Thuật toán tối ưu hóa trọng số theo gradient",
        "isCorrect": false
      },
      {
        "text": "C. Cơ chế chuẩn hóa dữ liệu theo từng batch",
        "isCorrect": false
      },
      {
        "text": "D. Hàm mất mát dùng để đo sai số phân loại",
        "isCorrect": false
      }
    ],
    "explanation": "ReLU (Rectified Linear Unit) là một Hàm kích hoạt (Activation Function). Nó biến đổi kết quả tích chập tuyến tính thành phi tuyến ($f(x) = \\max(0, x)$), giúp mạng nơ-ron có thể học được các ranh giới phân loại phức tạp."
  },
  {
    "question": "Khi dùng kernel lớn, nhược điểm nào có thể xảy ra?",
    "options": [
      {
        "text": "A. Mô hình không còn khả năng học đặc trưng ảnh",
        "isCorrect": false
      },
      {
        "text": "B. Feature map luôn giữ nguyên kích thước ban đầu",
        "isCorrect": false
      },
      {
        "text": "C. CNN tự động chuyển sang học không giám sát",
        "isCorrect": false
      },
      {
        "text": "D. Số lượng phép tính và tham số thường tăng lên",
        "isCorrect": true
      }
    ],
    "explanation": "Kernel càng lớn (ví dụ $7 \\times 7$ hoặc $11 \\times 11$) thì số lượng trọng số chứa bên trong nó càng nhiều. Điều này dẫn đến sự bùng nổ về số lượng phép nhân ma trận cần thực hiện ở mỗi bước trượt, làm chậm quá trình huấn luyện và tốn nhiều RAM hơn."
  },
  {
    "question": "Cho ảnh đầu vào kích thước $96 \\times 96 \\times 3$. Một lớp tích chập sử dụng:- kernel: $3 \\times 3$,- stride = 1,- padding = 2,- filters = 128. Kích thước feature map đầu ra là:",
    "options": [
      {
        "text": "A. $97 \\times 97 \\times 120$",
        "isCorrect": false
      },
      {
        "text": "B. $98 \\times 98 \\times 128$",
        "isCorrect": true
      },
      {
        "text": "C. $94 \\times 94 \\times 128$",
        "isCorrect": false
      },
      {
        "text": "D. $96 \\times 96 \\times 128$",
        "isCorrect": false
      }
    ],
    "explanation": "Sử dụng công thức tính kích thước đầu ra: $Size = \\lfloor \\frac{W - K + 2P}{S} \\rfloor + 1$. Thay các số liệu vào: $\\lfloor \\frac{96 - 3 + 2 \\times 2}{1} \\rfloor + 1 = 96 - 3 + 4 + 1 = 98$. Số filter là 128 nên ma trận đầu ra là $98 \\times 98 \\times 128$."
  },
  {
    "question": "Residual connection trong ResNet giúp điều gì?",
    "options": [
      {
        "text": "A. Tăng kích thước ảnh đầu vào tự động",
        "isCorrect": false
      },
      {
        "text": "B. Giảm số lượng dữ liệu huấn luyện cần dùng",
        "isCorrect": false
      },
      {
        "text": "C. Hỗ trợ gradient lan truyền hiệu quả hơn",
        "isCorrect": true
      },
      {
        "text": "D. Chuyển feature map thành dữ liệu nhị phân",
        "isCorrect": false
      }
    ],
    "explanation": "Kết nối thặng dư (Residual/Skip Connection) tạo ra một 'đường tắt' cộng trực tiếp tín hiệu đầu vào vào đầu ra của một khối mạng. Nó tạo ra một tuyến đường thông thoáng để gradient có thể lan truyền ngược về các lớp đầu tiên mà không bị triệt tiêu (vanishing gradient)."
  },
  {
    "question": "Điểm nổi bật của AlexNet so với các CNN trước đó là gì?",
    "options": [
      {
        "text": "A. Loại bỏ hoàn toàn lớp convolution trong mạng",
        "isCorrect": false
      },
      {
        "text": "B. Sử dụng GPU và ReLU để tăng hiệu quả huấn luyện",
        "isCorrect": true
      },
      {
        "text": "C. Chỉ sử dụng fully connected duy nhất",
        "isCorrect": false
      },
      {
        "text": "D. Thay thế toàn bộ pooling bằng chuẩn hóa batch",
        "isCorrect": false
      }
    ],
    "explanation": "AlexNet (2012) tạo ra cơn địa chấn trong giới AI vì hai điểm cải tiến cực kỳ mang tính thực tiễn: Tiên phong sử dụng hàm ReLU (thay cho Tanh/Sigmoid) để tăng tốc độ hội tụ và viết mã tối ưu để huấn luyện song song trên 2 chiếc GPU Nvidia GTX 580."
  },
  {
    "question": "Nếu cần phát hiện vật thể nhỏ trong ảnh độ phân giải cao, yếu tố nào quan trọng nhất khi chọn CNN?",
    "options": [
      {
        "text": "A. Giảm feature map xuống kích thước tối thiểu sớm",
        "isCorrect": false
      },
      {
        "text": "B. Khả năng giữ đặc trưng không gian chi tiết của mạng",
        "isCorrect": true
      },
      {
        "text": "C. Loại bỏ toàn bộ skip connection trong mô hình",
        "isCorrect": false
      },
      {
        "text": "D. Chỉ sử dụng fully connected layer thật lớn",
        "isCorrect": false
      }
    ],
    "explanation": "Với các vật thể rất nhỏ, nếu mạng CNN thực hiện downsample (Pooling hoặc Stride lớn) quá nhanh ở những tầng đầu, vật thể nhỏ đó sẽ bị thu gọn thành dưới 1 pixel và biến mất hoàn toàn. Việc duy trì độ phân giải không gian (spatial features) ở mức cao là yếu tố sống còn."
  },
  {
    "question": "Mạng hồi tiếp (Recurrent Neural Network) được thiết kế chủ yếu để xử lý loại dữ liệu nào?",
    "options": [
      {
        "text": "A. Dữ liệu ảnh hai chiều cố định kích thước",
        "isCorrect": false
      },
      {
        "text": "B. Dữ liệu dạng bảng không có thứ tự thời gian",
        "isCorrect": false
      },
      {
        "text": "C. Dữ liệu tuần tự như văn bản hoặc chuỗi thời gian",
        "isCorrect": true
      },
      {
        "text": "D. Dữ liệu đồ thị mạng xã hội nhiều đỉnh",
        "isCorrect": false
      }
    ],
    "explanation": "RNN sinh ra để nắm bắt dòng chảy thông tin theo thời gian. Nhờ Trạng thái ẩn (Hidden state) hoạt động như một bộ nhớ, nó xử lý xuất sắc các chuỗi tuần tự (Sequence Data) như các câu văn bản dài hoặc chuỗi giá trị chứng khoán."
  },
  {
    "question": "Trong RNN, mỗi bước thời gian thường tương ứng với điều gì?",
    "options": [
      {
        "text": "A. Một tập dữ liệu hoàn chỉnh của toàn hệ thống",
        "isCorrect": false
      },
      {
        "text": "B. Một thuật toán tối ưu hóa mới của mạng",
        "isCorrect": false
      },
      {
        "text": "C. Một lớp kết nối đầy đủ (fully connected) riêng biệt độc lập",
        "isCorrect": false
      },
      {
        "text": "D. Một phần tử hoặc trạng thái trong chuỗi dữ liệu",
        "isCorrect": true
      }
    ],
    "explanation": "RNN hoạt động bằng cách nạp dần dữ liệu. Mỗi bước thời gian (timestep $t$) sẽ tiến hành xử lý một phần tử đơn lẻ trong chuỗi đầu vào (ví dụ: quét qua 1 khung hình trong video, hoặc đọc 1 từ vựng duy nhất trong một câu văn)."
  },
  {
    "question": "Trong bài toán dịch máy, encoder của mô hình seq2seq thường làm gì?",
    "options": [
      {
        "text": "A. Loại bỏ hoàn toàn thông tin ngữ nghĩa câu",
        "isCorrect": false
      },
      {
        "text": "B. Chuyển đổi dữ liệu văn bản thành ảnh màu",
        "isCorrect": false
      },
      {
        "text": "C. Mã hóa chuỗi đầu vào thành biểu diễn ngữ cảnh",
        "isCorrect": true
      },
      {
        "text": "D. Sinh trực tiếp toàn bộ chuỗi đầu ra cuối cùng",
        "isCorrect": false
      }
    ],
    "explanation": "Bộ mã hóa (Encoder) làm nhiệm vụ đọc toàn bộ câu ở ngôn ngữ gốc, phân tích ý nghĩa và nén tất cả các thông tin đó lại thành một vector trạng thái duy nhất (Context vector), đóng vai trò là biểu diễn ngữ cảnh gửi sang Decoder."
  },
  {
    "question": "Trong Long Short-Term Memory, cell state thường được ký hiệu như thế nào?",
    "options": [
      {
        "text": "A. Giá trị loss của mô hình tại mỗi epoch",
        "isCorrect": false
      },
      {
        "text": "B. Vector lưu trữ thông tin xuyên suốt nhiều bước",
        "isCorrect": true
      },
      {
        "text": "C. Ma trận trọng số của fully connected layer",
        "isCorrect": false
      },
      {
        "text": "D. Kích thước batch của dữ liệu đầu vào",
        "isCorrect": false
      }
    ],
    "explanation": "Cell state ($C_t$) là trái tim của kiến trúc LSTM. Nó hoạt động như một băng chuyền thông tin trực tiếp chạy dọc qua toàn bộ chuỗi theo thời gian, giúp bảo toàn bộ nhớ dài hạn và ngăn chặn triệt để hiện tượng Vanishing Gradient."
  },
  {
    "question": "Tính tổng số tham số học của một lớp GRU có:- input size d = 32,- hidden size h = 20,- sử dụng bias = True.",
    "options": [
      {
        "text": "A. 3180",
        "isCorrect": true
      },
      {
        "text": "B. 5088",
        "isCorrect": false
      },
      {
        "text": "C. 3120",
        "isCorrect": false
      },
      {
        "text": "D. 3308",
        "isCorrect": false
      }
    ],
    "explanation": "Áp dụng công thức tham số chuẩn cho mạng GRU có bias (3 cổng): $Params = 3 \\times (h \\times d + h^2 + h)$. \nThay số vào: $3 \\times (20 \\times 32 + 20^2 + 20) = 3 \\times (640 + 400 + 20) = 3 \\times 1060 = 3180$ tham số."
  },
  {
    "question": "Một khác biệt về biểu diễn bộ nhớ giữa LSTM và GRU là gì?",
    "options": [
      {
        "text": "A. GRU có thêm một bộ nhớ dài hạn độc lập thứ hai",
        "isCorrect": false
      },
      {
        "text": "B. LSTM tách riêng hidden state và cell state rõ ràng",
        "isCorrect": true
      },
      {
        "text": "C. GRU không sử dụng recurrent connection giữa các bước",
        "isCorrect": false
      },
      {
        "text": "D. LSTM không truyền hidden state sang bước tiếp theo",
        "isCorrect": false
      }
    ],
    "explanation": "Kiến trúc LSTM sử dụng hai luồng trạng thái song song: Cell State ($C_t$ - nhớ dài hạn) và Hidden State ($h_t$ - nhớ ngắn hạn và xuất tín hiệu). Mạng GRU tối ưu hóa bằng cách hòa trộn luôn hai luồng này lại với nhau chỉ còn duy nhất một trạng thái ẩn $h_t$."
  },
  {
    "question": "Vì sao residual connection giúp tối ưu mạng rất sâu hiệu quả hơn?",
    "options": [
      {
        "text": "A. Cho phép gradient lan truyền trực tiếp qua các đường tắt ổn định",
        "isCorrect": true
      },
      {
        "text": "B. Giảm số lượng convolution cần thiết xuống đúng một tầng",
        "isCorrect": false
      },
      {
        "text": "C. Đảm bảo mọi tầng học cùng một biểu diễn dữ liệu giống nhau",
        "isCorrect": false
      },
      {
        "text": "D. Loại bỏ hoàn toàn nhu cầu dùng activation function phi tuyến",
        "isCorrect": false
      }
    ],
    "explanation": "Trong quá trình lan truyền ngược, các hàm phi tuyến hoặc các trọng số nhỏ thường triệt tiêu gradient. Residual connection (đường tắt) cho phép đạo hàm đi vòng qua các lớp này để truyền thẳng về các lớp trước với biên độ lớn ($gradient \\times 1$), giải quyết gọn gàng hiện tượng Degradation/Vanishing gradient."
  }
];
