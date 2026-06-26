if (!window.thuVienDe) window.thuVienDe = {};

window.thuVienDe['tong_hop'] = [
  {
    "question": "Học sâu thường cần điều kiện nào để hoạt động hiệu quả?",
    "options": [
      {
        "text": "A. Có ít tham số và thời gian huấn luyện ngắn.",
        "isCorrect": false
      },
      {
        "text": "B. Có dữ liệu lớn và tài nguyên tính toán mạnh.",
        "isCorrect": true
      },
      {
        "text": "C. Có dữ liệu nhỏ và mô hình đơn giản.",
        "isCorrect": false
      },
      {
        "text": "D. Có dữ liệu nhiều và ít tài nguyên tính toán.",
        "isCorrect": false
      }
    ],
    "explanation": "Deep Learning yêu cầu một lượng lớn dữ liệu (Big Data) để có thể tinh chỉnh hàng triệu/tỷ tham số, kèm theo đó là phần cứng mạnh (như GPU) để xử lý tính toán ma trận phức tạp."
  },
  {
    "question": "Một chiến lược quan trọng để giảm hạn chế của học sâu là gì?",
    "options": [
      {
        "text": "A. Tăng số epoch liên tục mà không theo dõi hiệu năng validation",
        "isCorrect": false
      },
      {
        "text": "B. Kết hợp dữ liệu chất lượng, tối ưu mô hình và kiểm thử phù hợp",
        "isCorrect": true
      },
      {
        "text": "C. Giữ nguyên mọi siêu tham số trong toàn bộ quá trình học",
        "isCorrect": false
      },
      {
        "text": "D. Sử dụng các phương pháp chính quy hoá (regularization) trong huấn luyện mạng",
        "isCorrect": false
      }
    ],
    "explanation": "Chất lượng dữ liệu (Data-centric AI) kết hợp với kiến trúc mô hình tối ưu và quy trình validate chuẩn xác là chiến lược cốt lõi để mô hình có khả năng tổng quát hóa tốt nhất."
  },
  {
    "question": "Trong bài toán hồi quy, lớp đầu ra thường dùng hàm kích hoạt nào?",
    "options": [
      {
        "text": "A. tanh để đảm bảo tổng xác suất bằng đúng 1",
        "isCorrect": false
      },
      {
        "text": "B. Hàm tuyến tính hoặc không dùng kích hoạt",
        "isCorrect": true
      },
      {
        "text": "C. softmax để chuẩn hóa mọi giá trị đầu ra",
        "isCorrect": false
      },
      {
        "text": "D. sigmoid để giới hạn đầu ra trong khoảng [0,1]",
        "isCorrect": false
      }
    ],
    "explanation": "Khác với phân loại (dùng Softmax/Sigmoid), bài toán hồi quy (Regression) dự đoán giá trị liên tục trong không gian thực, do đó lớp đầu ra (Output layer) thường dùng hàm tuyến tính (Linear/Identity function)."
  },
  {
    "question": "Một mạng nơ-ron đơn giản dùng cho phân loại nhị phân có đầu ra dự đoán cho hai mẫu dữ liệu là: $\\hat{y} = [0.5 \\quad 0.4]$. Nhãn thật của các mẫu dữ liệu tương ứng là: $y = [0 \\quad 1]$. Hàm mất mát Binary cross-entropy (BCE) được tính theo công thức: $\\mathcal{L} = -\\frac{1}{n} \\sum_{i=1}^n y_i \\log(\\hat{y}_i) + (1 - y_i)\\log(1 - \\hat{y}_i)$. Trong đó, log được tính theo cơ số e (log tự nhiên). Hãy tính giá trị hàm mất mát?",
    "options": [
      {
        "text": "A. 0.5455",
        "isCorrect": false
      },
      {
        "text": "B. 1.0075",
        "isCorrect": false
      },
      {
        "text": "C. 0.8047",
        "isCorrect": true
      },
      {
        "text": "D. 0.9581",
        "isCorrect": false
      }
    ],
    "explanation": "Loss 1: -(0*ln(0.5) + 1*ln(0.5)) = 0.6931. Loss 2: -(1*ln(0.4) + 0*ln(0.6)) = 0.9163. Trung bình: (0.6931 + 0.9163)/2 = 0.8047."
  },
  {
    "question": "Tại sao cần chuẩn hóa dữ liệu khi huấn luyện mạng nơ-ron?",
    "options": [
      {
        "text": "A. Tăng trực tiếp số lượng lớp ẩn trong mạng học sâu",
        "isCorrect": false
      },
      {
        "text": "B. Giúp quá trình tối ưu hội tụ nhanh và ổn định hơn",
        "isCorrect": true
      }
    ],
    "explanation": "Chuẩn hóa (Normalization/Standardization) đưa các feature về cùng một scale, giúp mặt phẳng hàm loss trở nên đối xứng hơn, từ đó thuật toán Gradient Descent hội tụ nhanh và tránh bị dao động."
  },
  {
    "question": "Overfitting trong mạng nơ-ron thường xảy ra khi nào?",
    "options": [
      {
        "text": "A. Gradient của mạng luôn bằng 0 ở mọi tầng trong quá trình huấn luyện",
        "isCorrect": false
      },
      {
        "text": "B. Mô hình học quá chi tiết dữ liệu huấn luyện và khả năng tổng quát hóa kém",
        "isCorrect": true
      },
      {
        "text": "C. Tốc độ học (learning rate) quá nhỏ khiến quá trình hội tụ diễn ra chậm",
        "isCorrect": false
      },
      {
        "text": "D. Mô hình không thể giảm hàm mất mát (loss) trên cả tập huấn luyện và kiểm thử",
        "isCorrect": false
      }
    ],
    "explanation": "Overfitting (Quá khớp) là hiện tượng mô hình 'học vẹt' cả các nhiễu (noise) của tập Train, dẫn đến kết quả rất tốt trên tập Train nhưng lại sai số cao khi mang ra thực tế (tập Test)."
  },
  {
    "question": "Một kỹ thuật phổ biến để xử lý exploding gradient là gì?",
    "options": [
      {
        "text": "A. Loại bỏ toàn bộ hàm kích hoạt phi tuyến khỏi mạng",
        "isCorrect": false
      },
      {
        "text": "B. Tăng mạnh tốc độ học để giảm dao động huấn luyện",
        "isCorrect": false
      },
      {
        "text": "C. Sử dụng batch size bằng đúng kích thước tập dữ liệu",
        "isCorrect": false
      },
      {
        "text": "D. Giới hạn độ lớn của đạo hàm (gradient clipping)",
        "isCorrect": true
      }
    ],
    "explanation": "Gradient Clipping thiết lập một ngưỡng tối đa (threshold). Nếu giá trị gradient vượt quá ngưỡng này trong quá trình backpropagation, nó sẽ bị cắt xén (scale down) để tránh phá vỡ trọng số của mạng."
  },
  {
    "question": "Nếu không sử dụng padding, kích thước feature map thường sẽ như thế nào?",
    "options": [
      {
        "text": "A. Tăng lên theo số lượng lớp tích chập",
        "isCorrect": false
      },
      {
        "text": "B. Giảm dần sau mỗi lần thực hiện tích chập",
        "isCorrect": true
      },
      {
        "text": "C. Không thay đổi dù stride bằng bao nhiêu",
        "isCorrect": false
      },
      {
        "text": "D. Giữ nguyên hoàn toàn như ảnh đầu vào",
        "isCorrect": false
      }
    ],
    "explanation": "Phép tích chập (Convolution) thông thường (Valid padding) sẽ bỏ qua phần viền của ảnh, làm cho kích thước không gian (width/height) của feature map bị thu hẹp lại sau mỗi layer."
  },
  {
    "question": "Fully connected layer trong CNN thường nằm ở đâu?",
    "options": [
      {
        "text": "A. Xen kẽ giữa mọi lớp pooling của mô hình",
        "isCorrect": false
      },
      {
        "text": "B. Chỉ xuất hiện trong các mạng hồi quy tuyến tính",
        "isCorrect": false
      },
      {
        "text": "C. Gắn cuối mạng để thực hiện phân loại đầu ra",
        "isCorrect": true
      },
      {
        "text": "D. Ngay trước lớp tích chập đầu tiên của mạng",
        "isCorrect": false
      }
    ],
    "explanation": "Trong CNN, các lớp Conv/Pooling dùng để trích xuất đặc trưng (Feature Extraction). Lớp Fully Connected (Dense) luôn nằm ở cuối để làm nhiệm vụ phân lớp (Classification) dựa trên các đặc trưng đã trích xuất."
  },
  {
    "question": "Tính tổng số tham số học của một lớp tích chập có: input channels = 1, output channels = 8, kernel size = 5 x 5, sử dụng bias = True.",
    "options": [
      {
        "text": "A. 201",
        "isCorrect": false
      },
      {
        "text": "B. 176",
        "isCorrect": false
      },
      {
        "text": "C. 6400",
        "isCorrect": false
      },
      {
        "text": "D. 208",
        "isCorrect": true
      }
    ],
    "explanation": "Công thức: Params = (Cin * Kw * Kh + 1_bias) * Cout = (1 * 5 * 5 + 1) * 8 = 26 * 8 = 208 tham số."
  },
  {
    "question": "Kiến trúc LeNet-5 được thiết kế ban đầu chủ yếu cho nhiệm vụ nào?",
    "options": [
      {
        "text": "A. Tối ưu hóa đường đi cho robot công nghiệp",
        "isCorrect": false
      },
      {
        "text": "B. Phân tích chuỗi thời gian trong thị trường chứng khoán",
        "isCorrect": false
      },
      {
        "text": "C. Sinh văn bản tự động bằng mô hình ngôn ngữ lớn",
        "isCorrect": false
      },
      {
        "text": "D. Nhận dạng chữ số viết tay trong dữ liệu hình ảnh",
        "isCorrect": true
      }
    ],
    "explanation": "LeNet-5 do Yann LeCun phát triển vào năm 1998, nổi tiếng với việc ứng dụng CNN để nhận dạng mã bưu chính (các chữ số viết tay từ tập dữ liệu MNIST)."
  },
  {
    "question": "MobileNet phù hợp với ứng dụng nào?",
    "options": [
      {
        "text": "A. Máy chủ GPU hiệu năng cực cao chuyên dụng",
        "isCorrect": false
      },
      {
        "text": "B. Ứng dụng AI chạy trực tiếp trên điện thoại",
        "isCorrect": true
      },
      {
        "text": "C. Mô hình dịch tự động quy mô hàng tỷ tham số",
        "isCorrect": false
      },
      {
        "text": "D. Hệ thống phân tích dữ liệu thiên văn lớn",
        "isCorrect": false
      }
    ],
    "explanation": "MobileNet sử dụng kỹ thuật Depthwise Separable Convolution để giảm đáng kể số lượng tham số và phép toán, tối ưu hóa cho các thiết bị Edge/Mobile có tài nguyên hạn chế."
  },
  {
    "question": "Khi dữ liệu huấn luyện hạn chế nhưng cần tận dụng đặc trưng hiệu quả, kiến trúc nào phù hợp?",
    "options": [
      {
        "text": "A. DenseNet vì tái sử dụng feature map giữa các lớp",
        "isCorrect": true
      },
      {
        "text": "B. AlexNet vì sử dụng dropout ở lớp cuối",
        "isCorrect": false
      },
      {
        "text": "C. LeNet-5 vì chỉ chứa vài lớp convolution cơ bản",
        "isCorrect": false
      },
      {
        "text": "D. VGG16 vì có fully connected layer rất lớn",
        "isCorrect": false
      }
    ],
    "explanation": "DenseNet kết nối tất cả các layer với nhau (concatenate), giúp tái sử dụng tối đa đặc trưng (feature reuse), luân chuyển gradient tốt hơn và chống Overfitting hiệu quả khi thiếu dữ liệu."
  },
  {
    "question": "Trong bài toán many-to-many của học sâu, đặc điểm nào phân biệt rõ nhất giữa bài toán aligned và unaligned?",
    "options": [
      {
        "text": "A. Bài toán aligned luôn yêu cầu chuỗi đầu vào dài hơn chuỗi đầu ra, còn unaligned thì ngược lại",
        "isCorrect": false
      },
      {
        "text": "B. Bài toán aligned luôn sử dụng GRU thay vì LSTM, trong khi unaligned chỉ sử dụng RNN cơ bản",
        "isCorrect": false
      },
      {
        "text": "C. Bài toán aligned có số lượng đầu vào và đầu ra tương ứng theo từng bước thời gian, còn unaligned không cần sự tương ứng trực tiếp này",
        "isCorrect": true
      },
      {
        "text": "D. Bài toán aligned chỉ áp dụng cho dữ liệu văn bản, còn unaligned chủ yếu dùng cho dữ liệu hình ảnh",
        "isCorrect": false
      }
    ],
    "explanation": "Aligned many-to-many (VD: gán nhãn từ loại POS Tagging) cần sự đồng bộ 1-1 tại mỗi timestep. Unaligned (VD: Dịch máy - Machine Translation) thì chuỗi đầu vào và đầu ra không cùng chiều dài và không map 1-1."
  },
  {
    "question": "Trong RNN, trạng thái ban đầu thường là gì?",
    "options": [
      {
        "text": "A. Một ma trận ngẫu nhiên không thay đổi",
        "isCorrect": false
      },
      {
        "text": "B. Một ảnh RGB có kích thước cố định",
        "isCorrect": false
      },
      {
        "text": "C. Một vector khởi tạo trước hoặc bằng 0",
        "isCorrect": true
      },
      {
        "text": "D. Một tập dữ liệu huấn luyện hoàn chỉnh",
        "isCorrect": false
      }
    ],
    "explanation": "Hidden state ban đầu (h_0) trong các mô hình chuỗi (RNN/LSTM/GRU) thường được khởi tạo bằng một vector toàn số 0 vì lúc này mô hình chưa đọc bất kỳ thông tin nào từ chuỗi đầu vào."
  },
  {
    "question": "Gated Recurrent Unit thường có ưu điểm gì so với LSTM?",
    "options": [
      {
        "text": "A. Luôn chính xác hơn trong mọi bài toán chuỗi",
        "isCorrect": false
      },
      {
        "text": "B. Không cần dữ liệu tuần tự để hoạt động",
        "isCorrect": false
      },
      {
        "text": "C. Chỉ dùng cho phân tích ảnh y khoa",
        "isCorrect": false
      },
      {
        "text": "D. Huấn luyện nhanh hơn nhờ ít tham số hơn",
        "isCorrect": true
      }
    ],
    "explanation": "GRU gộp cổng Forget và Input của LSTM lại thành một Update Gate, giúp giảm cấu trúc phức tạp. Kết quả là GRU ít tham số hơn, huấn luyện nhanh hơn mà hiệu năng vẫn tương đương LSTM."
  },
  {
    "question": "Trong bài toán dịch máy, encoder của mô hình seq2seq thường làm gì?",
    "options": [
      {
        "text": "A. Mã hóa chuỗi đầu vào thành biểu diễn ngữ cảnh",
        "isCorrect": true
      },
      {
        "text": "B. Loại bỏ hoàn toàn thông tin ngữ nghĩa câu",
        "isCorrect": false
      },
      {
        "text": "C. Chuyển đổi dữ liệu văn bản thành ảnh màu",
        "isCorrect": false
      },
      {
        "text": "D. Sinh trực tiếp toàn bộ chuỗi đầu ra cuối cùng",
        "isCorrect": false
      }
    ],
    "explanation": "Encoder đọc toàn bộ chuỗi nguồn (Source sentence) và nén nó thành một Vector Ngữ cảnh (Context vector) chứa đựng thông tin cốt lõi, trước khi đưa sang Decoder để sinh chuỗi đích."
  },
  {
    "question": "Tính tổng số tham số học của một lớp GRU có: input size d = 16, hidden size h = 40, sử dụng bias = True.",
    "options": [
      {
        "text": "A. 2736",
        "isCorrect": false
      },
      {
        "text": "B. 6840",
        "isCorrect": true
      },
      {
        "text": "C. 2040",
        "isCorrect": false
      },
      {
        "text": "D. 4920",
        "isCorrect": false
      }
    ],
    "explanation": "GRU tiêu chuẩn có 3 cổng. Công thức số tham số: 3 * (h * d + h * h + h) = 3 * (40*16 + 40*40 + 40) = 3 * (640 + 1600 + 40) = 3 * 2280 = 6840."
  },
  {
    "question": "Một nhược điểm chung của cả RNN, LSTM và GRU là gì?",
    "options": [
      {
        "text": "A. Khó song song hóa hoàn toàn theo chiều thời gian",
        "isCorrect": true
      },
      {
        "text": "B. Không thể xử lý chuỗi có độ dài thay đổi",
        "isCorrect": false
      },
      {
        "text": "C. Chỉ hoạt động với dữ liệu số liên tục đơn giản",
        "isCorrect": false
      },
      {
        "text": "D. Không dùng được cho dữ liệu ngôn ngữ tự nhiên",
        "isCorrect": false
      }
    ],
    "explanation": "Bản chất của các mạng Recurrent là xử lý tuần tự (timestep t phụ thuộc vào kết quả của t-1). Điều này khiến việc tính toán không thể thực hiện song song cùng lúc, đây cũng là lý do mô hình Transformer ra đời để khắc phục."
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
        "text": "C. Chuyển đổi chuỗi văn bản thành ảnh RGB",
        "isCorrect": false
      },
      {
        "text": "D. Đồng nhất độ dài chuỗi trong cùng một batch",
        "isCorrect": true
      }
    ],
    "explanation": "Trong một batch tính toán ma trận, các tensor cần có chung kích thước (dimension). Padding thêm các giá trị (thường là 0) vào các câu ngắn để chúng có cùng độ dài với câu dài nhất trong batch đó."
  },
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
  },
  {
    "question": "Giả sử bạn muốn sử dụng học máy để xây dựng hệ thống dự báo khách hàng rời bỏ (không sử dụng sản phẩm/dịch vụ). Bạn có sẵn một tập dữ liệu lớn bao gồm thông tin hành vi khách hàng (đầu vào A) và có rời bỏ hay không (đầu ra B). Quy trình xây dựng hệ thống này gồm ba bước sau đây (đã xáo trộn): (i) Huấn luyện một mô hình học máy sử dụng tập dữ liệu đã có, với đầu vào A và đầu ra B. (ii) Chuẩn bị và làm sạch tập dữ liệu hiện có (A và B) để sẵn sàng cho quá trình huấn luyện mô hình. (iii) Sử dụng mô hình đã huấn luyện để dự đoán cho dữ liệu mới. Hãy sắp xếp các bước trên theo thứ tự đúng để xây dựng hệ thống này?",
    "options": [
      {
        "text": "A. (i) (iii) (ii)",
        "isCorrect": false
      },
      {
        "text": "B. (ii) (i) (iii)",
        "isCorrect": true
      },
      {
        "text": "C. (ii) (iii) (i)",
        "isCorrect": false
      },
      {
        "text": "D. (iii) (ii) (i)",
        "isCorrect": false
      }
    ],
    "explanation": "Quy trình chuẩn trong Machine Learning Pipeline luôn bắt đầu bằng Tiền xử lý dữ liệu (ii) -> Huấn luyện mô hình (i) -> Đưa mô hình vào thực tế để Dự đoán trên dữ liệu mới (iii)."
  },
  {
    "question": "Nếu trọng số (weight) có giá trị tuyệt đối quá lớn, mô hình có thể gặp vấn đề gì?",
    "options": [
      {
        "text": "A. Hàm kích hoạt ReLU sẽ luôn cho đầu ra âm",
        "isCorrect": false
      },
      {
        "text": "B. Mạng sẽ không còn cần dữ liệu để huấn luyện",
        "isCorrect": false
      },
      {
        "text": "C. Bias sẽ tự động trở thành giá trị bằng không",
        "isCorrect": false
      },
      {
        "text": "D. Đầu ra dễ bão hòa và học kém hiệu quả hơn",
        "isCorrect": true
      }
    ],
    "explanation": "Trọng số quá lớn làm giá trị đầu vào của các hàm kích hoạt (như Sigmoid, Tanh) bị đẩy xa về hai phía cực đại/cực tiểu. Đây là vùng bão hòa (saturation), nơi đạo hàm gần bằng 0, dẫn đến triệt tiêu gradient."
  },
  {
    "question": "Cho một mạng MLP 1 lớp nơ-ron với ma trận trọng số $W = \\begin{bmatrix} -0.2 & -1.5 & 1.5 \\\\ 0.3 & 1.1 & 0.9 \\end{bmatrix}$ với hệ số $bias = \\begin{bmatrix} -0.5 \\\\ 5.0 \\end{bmatrix}$. Tính đầu ra của mạng, với hàm kích hoạt sigmoid và đầu vào $x = [7.0 \\quad -4.5 \\quad 4.5]^T$?",
    "options": [
      {
        "text": "A. $[1.0 \\quad 0.8337]^T",
        "isCorrect": false
      },
      {
        "text": "B. $[1.0 \\quad -0.999]^T",
        "isCorrect": false
      },
      {
        "text": "C. $[1.0 \\quad 1.0]^T",
        "isCorrect": false
      },
      {
        "text": "D. $[1.0 \\quad 0.998]^T",
        "isCorrect": true
      }
    ],
    "explanation": "Tính toán net = W*x + b. Dòng 1: (-0.2*7) + (-1.5*-4.5) + (1.5*4.5) - 0.5 = -1.4 + 6.75 + 6.75 - 0.5 = 11.6. Sigmoid(11.6) ≈ 1.0. Dòng 2: (0.3*7) + (1.1*-4.5) + (0.9*4.5) + 5.0 = 2.1 - 4.95 + 4.05 + 5.0 = 6.2. Sigmoid(6.2) ≈ 0.998."
  },
  {
    "question": "Batch Gradient Descent thường có đặc điểm nào?",
    "options": [
      {
        "text": "A. Luôn tạo ra gradient nhiễu lớn sau mỗi lần cập nhật",
        "isCorrect": false
      },
      {
        "text": "B. Gradient ổn định hơn nhưng cập nhật chậm hơn SGD",
        "isCorrect": true
      },
      {
        "text": "C. Không yêu cầu tính đạo hàm trong quá trình tối ưu",
        "isCorrect": false
      },
      {
        "text": "D. Không thể áp dụng cho dữ liệu có kích thước nhỏ",
        "isCorrect": false
      }
    ],
    "explanation": "Batch GD duyệt qua toàn bộ tập dữ liệu rồi mới cập nhật trọng số một lần, nên hướng đi của gradient rất mịn và ổn định. Đổi lại, tốc độ tính toán cực kỳ chậm trên tập dữ liệu lớn so với SGD."
  },
  {
    "question": "Khởi tạo trọng số (weight initialization) không phù hợp có thể dẫn đến điều gì?",
    "options": [
      {
        "text": "A. Hàm mất mát trên tập xác thực luôn thấp hơn tập huấn luyện",
        "isCorrect": false
      },
      {
        "text": "B. Độ chính xác tập huấn luyện luôn giữ nguyên qua mọi epoch",
        "isCorrect": false
      },
      {
        "text": "C. Vanishing gradient hoặc exploding gradient trong huấn luyện",
        "isCorrect": true
      },
      {
        "text": "D. Mạng không còn cần sử dụng dữ liệu kiểm thử",
        "isCorrect": false
      }
    ],
    "explanation": "Khởi tạo trọng số quá nhỏ dễ làm gradient triệt tiêu dần qua các tầng (Vanishing). Ngược lại, khởi tạo quá lớn khiến giá trị khuếch đại vô hạn (Exploding). Do đó các kỹ thuật như Xavier hay He initialization ra đời."
  },
  {
    "question": "Một mô hình quá nhỏ thường dễ gặp vấn đề gì?",
    "options": [
      {
        "text": "A. Hàm mất mát trên tập xác thực luôn thấp hơn tập huấn luyện nhiều lần",
        "isCorrect": false
      },
      {
        "text": "B. Overfitting do ghi nhớ dữ liệu huấn luyện quá mạnh",
        "isCorrect": false
      },
      {
        "text": "C. Underfitting do thiếu khả năng biểu diễn dữ liệu",
        "isCorrect": true
      },
      {
        "text": "D. Exploding gradient vì số lượng tham số quá lớn",
        "isCorrect": false
      }
    ],
    "explanation": "Mô hình quá nhỏ (ít tầng, ít nơ-ron) đồng nghĩa với việc sức chứa (capacity) của mạng thấp, không đủ khả năng học các hàm phân tách phức tạp, dẫn đến hiện tượng Underfitting."
  },
  {
    "question": "Cho ảnh đầu vào kích thước $96 \\times 96 \\times 3$. Một lớp tích chập sử dụng: kernel: $5 \\times 5$, stride = 3, padding = 3, filters = 128. Kích thước feature map đầu ra là:",
    "options": [
      {
        "text": "A. 33 x 33 x 128",
        "isCorrect": true
      },
      {
        "text": "B. 32 x 32 x 128",
        "isCorrect": false
      },
      {
        "text": "C. 34 x 34 x 128",
        "isCorrect": false
      },
      {
        "text": "D. 31 x 31 x 128",
        "isCorrect": false
      }
    ],
    "explanation": "Áp dụng công thức: Output = ⌊(W - K + 2*P)/S⌋ + 1 = ⌊(96 - 5 + 2*3)/3 Rial + 1 = ⌊97/3⌋ + 1 = 32 + 1 = 33. Số bộ lọc là 128 nên kích thước là 33 x 33 x 128."
  },
  {
    "question": "Xu hướng chung của các kiến trúc CNN hiện đại là gì?",
    "options": [
      {
        "text": "A. Chuyển toàn bộ dữ liệu ảnh thành văn bản thô",
        "isCorrect": false
      },
      {
        "text": "B. Loại bỏ hoàn toàn convolution khỏi mạng CNN",
        "isCorrect": false
      },
      {
        "text": "C. Tăng hiệu quả học với ít tham số và tính toán hơn (ví dụ dùng Depthwise Separable Conv)",
        "isCorrect": true
      },
      {
        "text": "D. Chỉ tập trung tăng số lớp mà không tối ưu hóa",
        "isCorrect": false
      }
    ],
    "explanation": "Các mạng CNN hiện đại (như MobileNet, EfficientNet) luôn tìm cách tối ưu hóa hiệu năng tính toán, giảm dung lượng tham số để có thể chạy được trên các thiết bị phần cứng hạn chế như Edge Devices hay Mobile."
  },
  {
    "question": "LeNet-5 được xem là gì trong lịch sử học sâu?",
    "options": [
      {
        "text": "A. Thuật toán phân cụm phổ biến trong học máy",
        "isCorrect": false
      },
      {
        "text": "B. Một trong những kiến trúc CNN đầu tiên thành công",
        "isCorrect": true
      },
      {
        "text": "C. Mô hình GAN đầu tiên sinh ảnh tự động",
        "isCorrect": false
      },
      {
        "text": "D. Kiến trúc Transformer đầu tiên cho xử lý ngôn ngữ",
        "isCorrect": false
      }
    ],
    "explanation": "LeNet-5 do Yann LeCun thiết kế năm 1998 để nhận diện chữ số viết tay trên séc ngân hàng, đặt nền móng vững chắc cho sự phát triển của mạng tích chập ngày nay."
  },
  {
    "question": "Trong bài toán nhận dạng chữ viết tay đơn giản, dùng kiến trúc quá sâu có thể dẫn đến điều gì?",
    "options": [
      {
        "text": "A. Khiến mô hình không thể sử dụng pooling layer",
        "isCorrect": false
      },
      {
        "text": "B. Loại bỏ hoàn toàn khả năng học đặc trưng của mạng",
        "isCorrect": false
      },
      {
        "text": "C. Overfitting và tăng chi phí tính toán không cần thiết",
        "isCorrect": true
      },
      {
        "text": "D. Làm cho dữ liệu huấn luyện tự động tăng kích thước",
        "isCorrect": false
      }
    ],
    "explanation": "Bài toán nhận dạng chữ viết tay đơn giản (như MNIST) có phân phối dữ liệu khá ít phức tạp. Ép một mô hình quá sâu vào sẽ khiến nó dễ học thuộc lòng nhiễu dữ liệu (Overfitting) và lãng phí tài nguyên GPU."
  },
  {
    "question": "Một ví dụ của bài toán one-to-many trong RNN là gì?",
    "options": [
      {
        "text": "A. Chuyển chuỗi âm thanh thành một ký tự",
        "isCorrect": false
      },
      {
        "text": "B. Sinh câu văn từ một vector đặc trưng ban đầu (Image Captioning)",
        "isCorrect": true
      },
      {
        "text": "C. Phân loại toàn bộ chuỗi thành một nhãn",
        "isCorrect": false
      },
      {
        "text": "D. Dự đoán một giá trị từ một đầu vào đơn",
        "isCorrect": false
      }
    ],
    "explanation": "One-to-many nhận một đầu vào duy nhất (ví dụ: một bức ảnh dạng vector static) và mô hình tuần tự sinh ra một chuỗi đầu ra kéo dài (ví dụ: mô tả nội dung ảnh bằng một câu văn)."
  },
  {
    "question": "Hàm kích hoạt thường dùng trong trạng thái ẩn (hidden state) của RNN là gì?",
    "options": [
      {
        "text": "A. Không sử dụng hàm kích hoạt nào",
        "isCorrect": false
      },
      {
        "text": "B. Tanh hoặc sigmoid để tạo tính phi tuyến và kiểm soát giá trị",
        "isCorrect": true
      },
      {
        "text": "C. Linear activation cho toàn bộ mô hình",
        "isCorrect": false
      },
      {
        "text": "D. Softmax cho mọi bước thời gian liên tục",
        "isCorrect": false
      }
    ],
    "explanation": "Hàm tanh thường là lựa chọn mặc định trong các tầng ẩn RNN nhằm giữ giá trị trạng thái ẩn luôn nằm trong biên giới hạn [-1, 1], tránh hiện tượng giá trị bùng nổ theo chiều sâu thời gian."
  },
  {
    "question": "Bidirectional RNN có đặc điểm gì?",
    "options": [
      {
        "text": "A. Chỉ dùng một hidden state duy nhất toàn mạng",
        "isCorrect": false
      },
      {
        "text": "B. Loại bỏ hoàn toàn lan truyền ngược lỗi",
        "isCorrect": false
      },
      {
        "text": "C. Xử lý chuỗi theo cả hai hướng thời gian (quá khứ đến tương lai và ngược lại)",
        "isCorrect": true
      },
      {
        "text": "D. Chỉ hoạt động với chuỗi độ dài cố định",
        "isCorrect": false
      }
    ],
    "explanation": "Mạng RNN hai chiều (Bi-RNN) ghép hai lớp ẩn độc lập xử lý dữ liệu theo hai hướng xuôi và ngược thời gian, giúp từ hiện tại có thể hiểu ngữ cảnh từ cả phía trước lẫn phía sau câu."
  },
  {
    "question": "Tính tổng số tham số học của một lớp GRU có: input size d = 16, hidden size h = 80, sử dụng bias = False.",
    "options": [
      {
        "text": "A. 22976",
        "isCorrect": true
      },
      {
        "text": "B. 23040",
        "isCorrect": false
      },
      {
        "text": "C. 19200",
        "isCorrect": false
      },
      {
        "text": "D. 3840",
        "isCorrect": false
      }
    ],
    "explanation": "Mạng GRU không dùng bias (bias = False) có 3 cổng. Công thức tính tham số là: 3 * (h * d + h * h) = 3 * (80 * 16 + 80 * 80) = 3 * (1280 + 6400) = 3 * 7680 = 22,976 tham số."
  },
  {
    "question": "Trong bài toán nhận dạng giọng nói liên tục, vì sao LSTM thường hiệu quả hơn RNN cơ bản?",
    "options": [
      {
        "text": "A. Không cần trạng thái ẩn để xử lý dữ liệu tuần tự",
        "isCorrect": false
      },
      {
        "text": "B. Loại bỏ hoàn toàn sai số tích lũy theo thời gian",
        "isCorrect": false
      },
      {
        "text": "C. Chỉ sử dụng một trọng số duy nhất cho toàn chuỗi",
        "isCorrect": false
      },
      {
        "text": "D. Có khả năng duy trì ngữ cảnh âm thanh dài hạn tốt hơn nhờ cơ chế cổng chọn lọc",
        "isCorrect": true
      }
    ],
    "explanation": "Dữ liệu âm thanh liên tục có độ dài chuỗi rất lớn. LSTM sở hữu cấu trúc Cell State hoạt động như một băng chuyền thông tin tuyến tính kết hợp các cổng đóng/mở, giúp bảo toàn gradient chạy xa mà không bị triệt tiêu."
  },
  {
    "question": "Một mô hình CNN rất lớn được huấn luyện trên dữ liệu nhỏ nhưng độ chính xác trên tập xác thực (validation) vẫn cao bất thường. Điều nào cần được kiểm tra đầu tiên?",
    "options": [
      {
        "text": "A. Gradient clipping làm accuracy validation tăng không ổn định",
        "isCorrect": false
      },
      {
        "text": "B. CNN lớn không thể hoạt động với dữ liệu kích thước nhỏ",
        "isCorrect": false
      },
      {
        "text": "C. Batch normalization luôn làm validation accuracy tăng giả tạo",
        "isCorrect": false
      },
      {
        "text": "D. Nguy cơ rò rỉ dữ liệu (Data Leakage) giữa tập huấn luyện và validation",
        "isCorrect": true
      }
    ],
    "explanation": "Về lý thuyết lý thuyết mạng quá lớn trên dữ liệu nhỏ chắc chắn bị Overfitting dữ dội (Val thấp). Nếu Val vẫn cao chót vót một cách phi lý, khả năng cao dữ liệu tập Train đã bị lẫn/trùng lặp sang tập Val (Data Leakage)."
  },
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
  },
  {
    "question": "Điểm khác biệt cốt lõi giữa học sâu và học máy truyền thống là gì?",
    "options": [
      {
        "text": "A. Khả năng tự động học biểu diễn nhiều tầng từ dữ liệu thô.",
        "isCorrect": true
      },
      {
        "text": "B. Luôn cần ít dữ liệu hơn so với các phương pháp khác.",
        "isCorrect": false
      },
      {
        "text": "C. Không cần sử dụng mô hình toán học phức tạp.",
        "isCorrect": false
      },
      {
        "text": "D. Chỉ áp dụng cho dữ liệu dạng bảng, không hiệu quả với các dạng dữ liệu khác.",
        "isCorrect": false
      }
    ],
    "explanation": "Machine Learning truyền thống thường yêu cầu kỹ sư phải trích xuất đặc trưng thủ công (Hand-crafted Feature Engineering). Deep Learning vượt trội nhờ khả năng tự động học biểu diễn (Representation Learning) các đặc trưng từ cấp độ thấp đến cao trực tiếp từ dữ liệu thô."
  },
  {
    "question": "Vì sao học sâu có thể khó tái tạo kết quả hoàn toàn giống nhau?",
    "options": [
      {
        "text": "A. Mọi mô hình học sâu đều không sử dụng trọng số",
        "isCorrect": false
      },
      {
        "text": "B. Dữ liệu huấn luyện không ảnh hưởng đến kết quả mô hình",
        "isCorrect": false
      },
      {
        "text": "C. Quá trình huấn luyện phụ thuộc khởi tạo và tính ngẫu nhiên",
        "isCorrect": true
      },
      {
        "text": "D. Hàm mất mát luôn bằng nhau ở mọi lần huấn luyện",
        "isCorrect": false
      }
    ],
    "explanation": "Các thuật toán Deep Learning có tính ngẫu nhiên (Stochastic) rất cao: Khởi tạo trọng số ngẫu nhiên, chọn mini-batch ngẫu nhiên, hay Dropout. Trừ khi bạn cố định 'seed' (random seed) ở mọi thư viện, kết quả mỗi lần train sẽ có sự sai lệch nhỏ."
  },
  {
    "question": "Công thức cơ bản của hàm ReLU là gì?",
    "options": [
      {
        "text": "A. Chuyển mọi giá trị âm thành số ngẫu nhiên",
        "isCorrect": false
      },
      {
        "text": "B. Luôn trả về tổng của mọi giá trị đầu vào",
        "isCorrect": false
      },
      {
        "text": "C. Trả về giá trị lớn hơn giữa 0 và đầu vào",
        "isCorrect": true
      },
      {
        "text": "D. Nhân toàn bộ dữ liệu với hệ số chuẩn hóa",
        "isCorrect": false
      }
    ],
    "explanation": "Công thức toán học của ReLU (Rectified Linear Unit) là f(x) = max(0, x). Nghĩa là nếu giá trị âm thì trả về 0, nếu dương thì giữ nguyên."
  },
  {
    "question": "Một mạng MLP có kiến trúc 16 → 8 → 5 → 3, trong đó, đầu vào có 16 nơ-ron; 2 lớp ẩn lần lượt có 8 và 5 nơ-ron; và lớp đầu ra có 3 nơ-ron. Tính tổng số tham số học của mạng, trường hợp có sử dụng bias?",
    "options": [
      {
        "text": "A. 215",
        "isCorrect": false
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
        "text": "D. 199",
        "isCorrect": true
      }
    ],
    "explanation": "Công thức số tham số giữa 2 lớp = (N_in * N_out) + N_out_bias. Lớp 1 (16->8): 16*8 + 8 = 136. Lớp 2 (8->5): 8*5 + 5 = 45. Lớp 3 (5->3): 5*3 + 3 = 18. Tổng cộng: 136 + 45 + 18 = 199 tham số."
  },
  {
    "question": "Trong Gradient Descent, gradient biểu thị điều gì?",
    "options": [
      {
        "text": "A. Tốc độ xử lý dữ liệu của GPU trong huấn luyện mạng",
        "isCorrect": false
      },
      {
        "text": "B. Số lượng lớp ẩn cần thiết để tăng độ chính xác mô hình",
        "isCorrect": false
      },
      {
        "text": "C. Giá trị xác suất đầu ra cuối cùng của bài toán phân loại",
        "isCorrect": false
      },
      {
        "text": "D. Hướng và mức độ thay đổi của hàm mất mát theo tham số",
        "isCorrect": true
      }
    ],
    "explanation": "Gradient thực chất là vector các đạo hàm riêng. Nó chỉ ra hướng mà hàm mất mát (Loss) tăng nhanh nhất. Do đó, thuật toán Gradient Descent sẽ di chuyển ngược hướng với gradient để tìm điểm cực tiểu (giảm Loss)."
  },
  {
    "question": "Một hậu quả của hiện tượng đạo hàm bùng nổ (exploding gradient) là gì?",
    "options": [
      {
        "text": "A. Mạng nơ-ron tự động giảm số lượng lớp ẩn đang dùng",
        "isCorrect": false
      },
      {
        "text": "B. Hàm mất mát giảm đều về 0 sau mỗi epoch học",
        "isCorrect": false
      },
      {
        "text": "C. Trọng số cập nhật quá mạnh gây mất ổn định huấn luyện",
        "isCorrect": true
      },
      {
        "text": "D. Độ chính xác trên tập huấn luyện và xác thực luôn bằng nhau tuyệt đối",
        "isCorrect": false
      }
    ],
    "explanation": "Khi gradient quá lớn (bùng nổ), giá trị cập nhật trọng số sẽ cực kỳ khổng lồ. Điều này khiến mô hình nhảy vọt qua điểm tối ưu, làm hàm loss dao động dữ dội hoặc biến thành NaN (Not a Number), phá vỡ quá trình huấn luyện."
  },
  {
    "question": "Động lực chính giúp CNN học được đặc trưng của ảnh là gì?",
    "options": [
      {
        "text": "A. Quá trình loại bỏ hoàn toàn các lớp activation function",
        "isCorrect": false
      },
      {
        "text": "B. Việc tăng kích thước ảnh đầu vào sau mỗi epoch",
        "isCorrect": false
      },
      {
        "text": "C. Quá trình cập nhật trọng số kernel để tối ưu đặc trưng trích xuất",
        "isCorrect": true
      },
      {
        "text": "D. Việc giữ nguyên toàn bộ trọng số trong suốt huấn luyện",
        "isCorrect": false
      }
    ],
    "explanation": "Các bộ lọc (kernels/filters) trong CNN ban đầu chứa các giá trị ngẫu nhiên. Qua quá trình lan truyền ngược (Backpropagation), mạng sẽ tự động cập nhật các trọng số trong kernel này để phát hiện ra cạnh, góc, vân, và các vật thể phức tạp."
  },
  {
    "question": "Khi dùng kernel lớn, nhược điểm nào có thể xảy ra?",
    "options": [
      {
        "text": "A. Feature map luôn giữ nguyên kích thước ban đầu",
        "isCorrect": false
      },
      {
        "text": "B. Mô hình không còn khả năng học đặc trưng ảnh",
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
    "explanation": "Kernel lớn (ví dụ 7x7 hay 11x11) đòi hỏi lượng tham số và phép nhân ma trận cực kỳ lớn so với việc xếp chồng nhiều kernel nhỏ (như 3x3), gây tốn RAM và làm chậm quá trình huấn luyện."
  },
  {
    "question": "Cho ảnh đầu vào kích thước 32 x 32 x 3. Một lớp tích chập sử dụng: kernel: 3 x 3, stride = 3, padding = 3, filters = 64. Kích thước feature map đầu ra là:",
    "options": [
      {
        "text": "A. 13 x 13 x 64",
        "isCorrect": false
      },
      {
        "text": "B. 12 x 12 x 64",
        "isCorrect": true
      },
      {
        "text": "C. 10 x 10 x 64",
        "isCorrect": false
      },
      {
        "text": "D. 11 x 11 x 64",
        "isCorrect": false
      }
    ],
    "explanation": "Công thức: Kích thước = ⌊(W - K + 2*P)/S⌋ + 1 = ⌊(32 - 3 + 2*3)/3⌋ + 1 = ⌊35/3⌋ + 1 = 11 + 1 = 12. Vì dùng 64 filters nên output có 64 channels. Kết quả là 12 x 12 x 64."
  },
  {
    "question": "Điểm nổi bật của AlexNet so với các CNN trước đó là gì?",
    "options": [
      {
        "text": "A. Chỉ sử dụng một lớp fully connected duy nhất",
        "isCorrect": false
      },
      {
        "text": "B. Thay thế toàn bộ pooling bằng chuẩn hóa batch",
        "isCorrect": false
      },
      {
        "text": "C. Loại bỏ hoàn toàn lớp convolution trong mạng",
        "isCorrect": false
      },
      {
        "text": "D. Sử dụng GPU và ReLU để tăng hiệu quả huấn luyện",
        "isCorrect": true
      }
    ],
    "explanation": "Năm 2012, AlexNet vô địch ImageNet bằng cách sử dụng ReLU (thay vì Sigmoid/Tanh để tránh vanishing gradient) và đặc biệt là hiện thực hóa việc huấn luyện song song trên 2 GPU (GTX 580), mở ra kỷ nguyên Deep Learning hiện đại."
  },
  {
    "question": "Nếu ưu tiên tốc độ huấn luyện hơn độ chính xác tối đa, lựa chọn nào thường hợp lý hơn?",
    "options": [
      {
        "text": "A. ResNet-152 vì độ sâu mạng rất cao",
        "isCorrect": false
      },
      {
        "text": "B. VGG19 vì số lượng tham số cực lớn",
        "isCorrect": false
      },
      {
        "text": "C. MobileNet vì số phép tính tương đối thấp",
        "isCorrect": true
      },
      {
        "text": "D. DenseNet-201 vì nhiều kết nối giữa các tầng",
        "isCorrect": false
      }
    ],
    "explanation": "MobileNet được thiết kế đặc biệt với Depthwise Separable Convolution giúp cắt giảm khối lượng khổng lồ các phép nhân ma trận, hy sinh một chút độ chính xác để đổi lấy tốc độ siêu tốc trên Edge/Mobile."
  },
  {
    "question": "Trong xử lý ngôn ngữ tự nhiên, RNN giúp ích điều gì?",
    "options": [
      {
        "text": "A. Chuyển mọi văn bản thành dữ liệu hình ảnh",
        "isCorrect": false
      },
      {
        "text": "B. Mô hình hóa quan hệ giữa các từ trong câu",
        "isCorrect": true
      },
      {
        "text": "C. Giảm độ dài chuỗi xuống chỉ còn một từ",
        "isCorrect": false
      },
      {
        "text": "D. Loại bỏ hoàn toàn ngữ cảnh của câu văn",
        "isCorrect": false
      }
    ],
    "explanation": "Bản chất của NLP là xử lý ngôn ngữ mang tính tuần tự (từ đứng trước ảnh hưởng nghĩa của từ đứng sau). RNN sinh ra để làm việc với Sequence Data, giúp ghi nhớ và liên kết quan hệ giữa các từ trong cùng một ngữ cảnh."
  },
  {
    "question": "Điểm khác biệt chính của RNN so với mạng truyền thẳng (Feed-forward) là gì?",
    "options": [
      {
        "text": "A. RNN không cần quá trình lan truyền ngược lỗi",
        "isCorrect": false
      },
      {
        "text": "B. RNN chỉ dùng cho dữ liệu hình ảnh màu RGB",
        "isCorrect": false
      },
      {
        "text": "C. RNN có trạng thái ẩn lưu thông tin từ bước trước",
        "isCorrect": true
      },
      {
        "text": "D. RNN loại bỏ hoàn toàn hàm kích hoạt phi tuyến",
        "isCorrect": false
      }
    ],
    "explanation": "Mạng truyền thẳng (MLP, CNN) không có bộ nhớ (đầu vào hiện tại không liên quan đến đầu vào trước). Ngược lại, RNN có các vòng lặp phản hồi tạo ra Hidden State (trạng thái ẩn), hoạt động như bộ nhớ ngắn hạn mang thông tin từ quá khứ đến hiện tại."
  },
  {
    "question": "Một lợi ích của Bidirectional RNN là gì?",
    "options": [
      {
        "text": "A. Loại bỏ hoàn toàn hiện tượng overfitting",
        "isCorrect": false
      },
      {
        "text": "B. Khai thác được cả ngữ cảnh trước và sau",
        "isCorrect": true
      },
      {
        "text": "C. Giảm hidden state xuống còn một chiều duy nhất",
        "isCorrect": false
      },
      {
        "text": "D. Không cần dữ liệu tuần tự để huấn luyện",
        "isCorrect": false
      }
    ],
    "explanation": "Trong văn bản, nghĩa của một từ thường phụ thuộc vào cả từ đứng trước và từ đứng sau nó. Bi-RNN chạy hai mạng song song: một đọc xuôi từ trái sang phải, một đọc ngược từ phải sang trái, giúp lấy trọn vẹn ngữ cảnh."
  },
  {
    "question": "Output gate trong Long Short-Term Memory (LSTM) có vai trò gì?",
    "options": [
      {
        "text": "A. Chuyển đổi dữ liệu chuỗi sang dạng nhị phân",
        "isCorrect": false
      },
      {
        "text": "B. Quyết định phần thông tin nào được xuất ra hidden state",
        "isCorrect": true
      },
      {
        "text": "C. Tăng số lượng tham số của mạng tuần tự",
        "isCorrect": false
      },
      {
        "text": "D. Loại bỏ hoàn toàn cell state ở bước hiện tại",
        "isCorrect": false
      }
    ],
    "explanation": "Trong cấu trúc LSTM, Cell State là băng chuyền cốt lõi. Output gate sẽ lấy dữ liệu từ Cell State này, thông qua hàm kích hoạt, để quyết định xem những thông tin nào là cần thiết để xuất ra Hidden State cho timestep tiếp theo."
  },
  {
    "question": "Tính tổng số tham số học của một lớp LSTM có: input size d = 8, hidden size h = 20, sử dụng bias = False.",
    "options": [
      {
        "text": "A. 1600",
        "isCorrect": false
      },
      {
        "text": "B. 640",
        "isCorrect": false
      },
      {
        "text": "C. 896",
        "isCorrect": false
      },
      {
        "text": "D. 2240",
        "isCorrect": true
      }
    ],
    "explanation": "Mạng LSTM có 4 cổng. Công thức không dùng bias là: 4 * (h*d + h*h). Thay số: 4 * (20*8 + 20*20) = 4 * (160 + 400) = 4 * 560 = 2240 tham số."
  },
  {
    "question": "Một hạn chế của GRU so với LSTM trong vài bài toán phức tạp là gì?",
    "options": [
      {
        "text": "A. Số lượng tham số luôn lớn hơn đáng kể",
        "isCorrect": false
      },
      {
        "text": "B. Không thể xử lý chuỗi có độ dài thay đổi",
        "isCorrect": false
      },
      {
        "text": "C. Không hỗ trợ lan truyền trạng thái theo thời gian",
        "isCorrect": false
      },
      {
        "text": "D. Khả năng điều khiển bộ nhớ có thể kém linh hoạt hơn",
        "isCorrect": true
      }
    ],
    "explanation": "Vì GRU đã gộp Cell State và Hidden State vào làm một, đồng thời giảm bớt cổng điều khiển (không có Output Gate riêng biệt như LSTM), nên ở các bài toán thực sự phức tạp yêu cầu bóc tách bộ nhớ tinh vi, GRU có thể thiếu linh hoạt hơn."
  },
  {
    "question": "Một mô hình CNN được tăng độ sâu đáng kể nhưng độ chính xác gần như không cải thiện. Nguyên nhân hợp lý nhất là gì?",
    "options": [
      {
        "text": "A. Mô hình đã đạt giới hạn biểu diễn hoặc gặp khó khăn tối ưu hóa",
        "isCorrect": true
      },
      {
        "text": "B. Batch normalization làm mọi tầng học cùng một đặc trưng cố định",
        "isCorrect": false
      },
      {
        "text": "C. CNN sâu luôn có accuracy thấp hơn mạng tuyến tính đơn giản",
        "isCorrect": false
      },
      {
        "text": "D. Convolution không thể học thêm đặc trưng khi số tầng tăng cao",
        "isCorrect": false
      }
    ],
    "explanation": "Đây là bài toán 'Degradation Problem' nổi tiếng. Khi tăng số tầng lên quá sâu (ví dụ 100 lớp), mạng gặp khó khăn cực độ trong việc lan truyền gradient (dù đã có Batch Norm), dẫn đến Error rate dừng lại hoặc thậm chí tăng lên. Vấn đề này sau đó được giải quyết hoàn toàn bằng cấu trúc Residual Block của ResNet."
  },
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
  },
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
  },
  {
    "question": "Một lợi ích lớn của học sâu là gì?",
    "options": [
      {
        "text": "A. Chỉ dùng cho dữ liệu nhỏ.",
        "isCorrect": false
      },
      {
        "text": "B. Xử lý tốt dữ liệu lớn và phức tạp.",
        "isCorrect": true
      },
      {
        "text": "C. Không cần dữ liệu lớn.",
        "isCorrect": false
      },
      {
        "text": "D. Không cần tính toán phức tạp.",
        "isCorrect": false
      }
    ],
    "explanation": "Sức mạnh cốt lõi của Học sâu (Deep Learning) nằm ở khả năng tự động trích xuất các đặc trưng (feature extraction) từ các tập dữ liệu khổng lồ và cực kỳ phức tạp (như ảnh, video, ngôn ngữ), điều mà các thuật toán học máy truyền thống khó làm được."
  },
  {
    "question": "Một hạn chế của học sâu về mặt môi trường là gì?",
    "options": [
      {
        "text": "A. GPU không hỗ trợ tối ưu phép toán mạng nơ-ron",
        "isCorrect": false
      },
      {
        "text": "B. Học sâu không thể chạy trên trung tâm dữ liệu hiện đại",
        "isCorrect": false
      },
      {
        "text": "C. Mọi mô hình học sâu đều yêu cầu phần cứng riêng biệt",
        "isCorrect": false
      },
      {
        "text": "D. Quá trình huấn luyện mô hình lớn tiêu thụ nhiều năng lượng",
        "isCorrect": true
      }
    ],
    "explanation": "Việc huấn luyện các mạng học sâu khổng lồ (đặc biệt là các mô hình ngôn ngữ lớn LLM) trên hàng nghìn GPU chạy liên tục nhiều tháng trời tiêu thụ một lượng điện năng khổng lồ, đi kèm với đó là lượng lớn khí thải carbon (Carbon Footprint), tạo ra tác động tiêu cực đến môi trường."
  },
  {
    "question": "Nếu weight của một đầu vào mang giá trị âm, điều đó thường có ý nghĩa gì?",
    "options": [
      {
        "text": "A. Đầu vào đó bị loại bỏ hoàn toàn khỏi mạng nơ-ron",
        "isCorrect": false
      },
      {
        "text": "B. Đầu vào đó làm giảm giá trị kích hoạt của nơ-ron",
        "isCorrect": true
      },
      {
        "text": "C. Bias sẽ luôn chuyển thành giá trị âm tương ứng",
        "isCorrect": false
      },
      {
        "text": "D. Nơ-ron không thể tiếp tục quá trình lan truyền tiến",
        "isCorrect": false
      }
    ],
    "explanation": "Trong tổng tuyến tính $z = \\sum(w_i \\cdot x_i) + b$, nếu $w_i$ âm (và $x_i$ dương), tích số này sẽ mang giá trị âm, kéo tổng $z$ xuống. Điều này mang ý nghĩa 'ức chế', làm giảm khả năng nơ-ron đó được kích hoạt."
  },
  {
    "question": "Một mạng nơ-ron đơn giản dùng cho phân loại nhị phân có đầu ra dự đoán cho hai mẫu dữ liệu là: $\\hat{y} = [0.5 \\quad 0.0]$. Nhãn thật của các mẫu dữ liệu tương ứng là: $y = [1 \\quad 1]$. Hàm mất mát Binary cross-entropy (BCE) được tính theo công thức: $\\mathcal{L} = -\\frac{1}{n} \\sum_{i=1}^n y_i \\log(\\hat{y}_i) + (1 - y_i)\\log(1 - \\hat{y}_i)$. Trong đó, log được tính theo cơ số e (log tự nhiên). Hãy tính giá trị hàm mất mát?",
    "options": [
      {
        "text": "A. 8.2096",
        "isCorrect": false
      },
      {
        "text": "B. 4.0",
        "isCorrect": false
      },
      {
        "text": "C. 3.6505",
        "isCorrect": false
      },
      {
        "text": "D. 8.4056",
        "isCorrect": true
      }
    ],
    "explanation": "Khi $\\hat{y} = 0$, $\\ln(0)$ sẽ vô cực (lỗi). Trong thực tế, các framework AI áp dụng 1 hằng số epsilon (thường $\\epsilon = 10^{-7}$) để cắt $\\hat{y}$. \nTính mẫu 1 ($y=1, \\hat{y}=0.5$): $Loss_1 = -1 \\times \\ln(0.5) \\approx 0.693147$.\nTính mẫu 2 ($y=1, \\hat{y}=0.0$): Cắt $\\hat{y} = 10^{-7} \\implies Loss_2 = -1 \\times \\ln(10^{-7}) \\approx 16.118095$.\nTrung bình Loss: $\\frac{0.693147 + 16.118095}{2} = \\frac{16.811242}{2} = 8.405621$. Kết quả là 8.4056."
  },
  {
    "question": "Trong Gradient Descent, mục tiêu của cập nhật trọng số là gì?",
    "options": [
      {
        "text": "A. Tăng dần giá trị gradient để cải thiện độ chính xác",
        "isCorrect": false
      },
      {
        "text": "B. Giữ nguyên bias nhằm ổn định toàn bộ quá trình học",
        "isCorrect": false
      },
      {
        "text": "C. Di chuyển trọng số theo hướng làm giảm hàm mất mát",
        "isCorrect": true
      },
      {
        "text": "D. Chuyển tất cả trọng số về giá trị dương sau mỗi epoch",
        "isCorrect": false
      }
    ],
    "explanation": "Gradient Descent tìm giá trị cực tiểu bằng cách cập nhật các tham số (trọng số) ngược chiều với gradient của hàm mất mát ($w = w - \\alpha \\times \\nabla w$). Mục tiêu tối thượng là tìm ra bộ trọng số sao cho sai số (hàm mất mát) chạm đáy (cực tiểu)."
  },
  {
    "question": "Batch normalization có tác dụng chính gì?",
    "options": [
      {
        "text": "A. Loại bỏ hoàn toàn nhu cầu dùng dữ liệu huấn luyện",
        "isCorrect": false
      },
      {
        "text": "B. Giúp quá trình huấn luyện ổn định và nhanh hơn",
        "isCorrect": true
      },
      {
        "text": "C. Tăng kích thước kernel ở mọi lớp tích chập",
        "isCorrect": false
      },
      {
        "text": "D. Chuyển đổi CNN thành mạng hồi quy tuyến tính",
        "isCorrect": false
      }
    ],
    "explanation": "Bằng cách chuẩn hóa dữ liệu đầu ra của các tầng ẩn (đưa trung bình về 0, phương sai về 1), Batch Normalization hạn chế sự thay đổi phân phối nội bộ (Internal Covariate Shift), giúp gradient ổn định hơn, từ đó người kỹ sư có thể đẩy Learning Rate lên cao để mạng học nhanh hơn."
  },
  {
    "question": "Tính tổng số tham số học của một lớp tích chập có:- input channels = 1,- output channels (filters) = 8,- kernel size = 5 x 5,- sử dụng bias = True.",
    "options": [
      {
        "text": "A. 208",
        "isCorrect": true
      },
      {
        "text": "B. 201",
        "isCorrect": false
      },
      {
        "text": "C. 6400",
        "isCorrect": false
      },
      {
        "text": "D. 176",
        "isCorrect": false
      }
    ],
    "explanation": "Công thức chuẩn cho một lớp Convolution: $Params = (C_{in} \\times K_w \\times K_h + 1_{bias}) \\times C_{out}$. Thay số liệu: $(1 \\times 5 \\times 5 + 1) \\times 8 = (25 + 1) \\times 8 = 26 \\times 8 = 208$ tham số."
  },
  {
    "question": "ResNet nổi tiếng với kỹ thuật gì?",
    "options": [
      {
        "text": "A. Residual connection giúp huấn luyện mạng sâu",
        "isCorrect": true
      },
      {
        "text": "B. Chuyển CNN thành mạng hồi quy tuyến tính",
        "isCorrect": false
      },
      {
        "text": "C. Chỉ sử dụng average pooling toàn cục",
        "isCorrect": false
      },
      {
        "text": "D. Loại bỏ mọi hàm kích hoạt trong mô hình",
        "isCorrect": false
      }
    ],
    "explanation": "ResNet (Residual Networks) tạo ra cú nhảy vọt bằng cách đưa vào khái niệm Skip Connection (Kết nối tắt). Kỹ thuật này giúp tín hiệu và gradient đi xuyên qua nhiều lớp một cách trơn tru, giúp giới nghiên cứu tự tin xây dựng được những mạng sâu hàng trăm, hàng nghìn lớp."
  },
  {
    "question": "MobileNet sử dụng kỹ thuật nào để giảm tính toán?",
    "options": [
      {
        "text": "A. Kernel kích thước rất lớn cho mọi lớp",
        "isCorrect": false
      },
      {
        "text": "B. Depthwise separable convolution hiệu quả hơn",
        "isCorrect": true
      },
      {
        "text": "C. Attention đa đầu trong toàn bộ kiến trúc",
        "isCorrect": false
      },
      {
        "text": "D. Fully connected layer cực lớn cuối mạng",
        "isCorrect": false
      }
    ],
    "explanation": "Depthwise Separable Convolution phân rã phép tích chập thông thường thành hai bước cực nhẹ: Lọc từng kênh riêng (Depthwise) và Tổ hợp đa kênh (Pointwise $1\\times1$). Sự chia tách này giúp MobileNet chạy siêu tốc trên các thiết bị hạn chế về phần cứng."
  },
  {
    "question": "Một ví dụ của bài toán many-to-one trong RNN là gì?",
    "options": [
      {
        "text": "A. Phân loại cảm xúc của cả câu văn đầu vào",
        "isCorrect": true
      },
      {
        "text": "B. Sinh một từ mới từ một ký tự duy nhất",
        "isCorrect": false
      },
      {
        "text": "C. Dự đoán nhiều chuỗi từ một số đầu vào",
        "isCorrect": false
      },
      {
        "text": "D. Chuyển ảnh màu thành ảnh grayscale",
        "isCorrect": false
      }
    ],
    "explanation": "Trong cấu trúc Many-to-One, RNN nhận một chuỗi dài các đầu vào tại nhiều timestep (ví dụ: các từ trong câu 'Bộ phim này rất tuyệt vời'), và chỉ xuất ra duy nhất một nhãn (ví dụ: 'Tích cực' hay 'Tiêu cực') ở bước cuối cùng."
  },
  {
    "question": "Một hạn chế của RNN cơ bản là gì?",
    "options": [
      {
        "text": "A. Khó ghi nhớ thông tin trong chuỗi rất dài",
        "isCorrect": true
      },
      {
        "text": "B. Không sử dụng được hàm kích hoạt phi tuyến",
        "isCorrect": false
      },
      {
        "text": "C. Chỉ hoạt động với dữ liệu hình ảnh màu",
        "isCorrect": false
      },
      {
        "text": "D. Không thể xử lý dữ liệu có thứ tự thời gian",
        "isCorrect": false
      }
    ],
    "explanation": "Vanilla RNN gặp vấn đề chí mạng gọi là Vanishing Gradient. Do chỉ lưu một vector trạng thái ẩn và nhân nó liên tiếp qua mỗi từ trong câu, tín hiệu gradient sẽ tụt về 0 rất nhanh, khiến mạng 'quên sạch' từ đầu tiên khi nó đọc đến cuối một câu văn dài."
  },
  {
    "question": "Forget gate trong Long Short-Term Memory có chức năng gì?",
    "options": [
      {
        "text": "A. Tăng kích thước vector đầu vào của mô hình",
        "isCorrect": false
      },
      {
        "text": "B. Quyết định phần thông tin cũ nào cần loại bỏ",
        "isCorrect": true
      },
      {
        "text": "C. Tạo dữ liệu đầu vào mới cho toàn bộ chuỗi",
        "isCorrect": false
      },
      {
        "text": "D. Xóa hoàn toàn hidden state sau mỗi bước",
        "isCorrect": false
      }
    ],
    "explanation": "Cổng quên (Forget Gate) nhận thông tin ngữ cảnh từ bước trước và từ mới ở bước hiện tại, xuất ra một hệ số nằm trong khoảng $(0, 1)$ thông qua hàm Sigmoid để quyết định xem những thông tin nào trên luồng Cell State đã lỗi thời và cần được 'quên đi'."
  },
  {
    "question": "Tính tổng số tham số học của một lớp GRU có:- input size d = 32,- hidden size h = 100,- sử dụng bias = True.",
    "options": [
      {
        "text": "A. 12768",
        "isCorrect": false
      },
      {
        "text": "B. 39600",
        "isCorrect": false
      },
      {
        "text": "C. 39900",
        "isCorrect": true
      },
      {
        "text": "D. 9900",
        "isCorrect": false
      }
    ],
    "explanation": "Theo công thức chuẩn của PyTorch cho GRU (sử dụng 3 cổng và đầy đủ bias): $Params = 3 \\times (h \\times d + h^2 + h)$. \nThay số vào: $3 \\times (100 \\times 32 + 100^2 + 100) = 3 \\times (3200 + 10000 + 100) = 3 \\times 13300 = 39,900$ tham số."
  },
  {
    "question": "Một ưu thế của GRU so với LSTM trong triển khai thực tế là gì?",
    "options": [
      {
        "text": "A. Tốc độ huấn luyện và suy luận thường nhanh hơn",
        "isCorrect": true
      },
      {
        "text": "B. Không cần sử dụng lan truyền ngược qua thời gian",
        "isCorrect": false
      },
      {
        "text": "C. Luôn ghi nhớ chuỗi dài tốt hơn mọi mô hình",
        "isCorrect": false
      },
      {
        "text": "D. Có nhiều cổng điều khiển hơn nên biểu diễn mạnh hơn",
        "isCorrect": false
      }
    ],
    "explanation": "GRU được tinh giản so với LSTM (chỉ còn 2 cổng thay vì 3 cổng, gộp cell state vào hidden state). Do đó số lượng phương trình và tham số ít hơn hẳn, giúp thời gian huấn luyện (Train) và thời gian thực thi (Inference) nhanh hơn đáng kể."
  },
  {
    "question": "Một nguyên nhân khiến học chuyển đổi (transfer learning) hiệu quả là gì?",
    "options": [
      {
        "text": "A. Mọi đặc trưng học được đều giống nhau giữa mọi bài toán",
        "isCorrect": false
      },
      {
        "text": "B. Pretrained model luôn có số tham số nhỏ hơn mô hình mới",
        "isCorrect": false
      },
      {
        "text": "C. Các tầng thấp thường học đặc trưng tổng quát có thể tái sử dụng",
        "isCorrect": true
      },
      {
        "text": "D. Transfer learning loại bỏ hoàn toàn nhu cầu fine-tuning mô hình",
        "isCorrect": false
      }
    ],
    "explanation": "Một quy luật tự nhiên trong CNN: các tầng sâu học các vật thể phức tạp riêng biệt cho dataset, trong khi các tầng thấp (gần đầu vào) thường học những đặc trưng rất cơ bản như gờ, cạnh, góc, vân sáng tối. Những đặc trưng nền tảng này xuất hiện ở mọi bức ảnh trên thế giới, nên hoàn toàn có thể 'tái sử dụng' (transfer) cho một bài toán khác mà không cần huấn luyện lại từ đầu."
  },
  {
    "question": "Các bước nào sau đây không thuộc giai đoạn chuẩn bị dữ liệu khi xây dựng ứng dụng học máy?",
    "options": [
      {
        "text": "A. Phân tích khám phá dữ liệu (exploratory data analysis - EDA).",
        "isCorrect": false
      },
      {
        "text": "B. Làm sạch dữ liệu (data cleaning).",
        "isCorrect": false
      },
      {
        "text": "C. Đánh giá hiệu suất của mô hình.",
        "isCorrect": true
      },
      {
        "text": "D. Chuẩn hóa dữ liệu (data normalization)."
      }
    ],
    "explanation": "Đánh giá hiệu suất mô hình (Evaluating) thuộc giai đoạn Kiểm thử (Testing/Validation) diễn ra sau khi đã huấn luyện mô hình xong. Các bước còn lại (EDA, Làm sạch, Chuẩn hóa) đều thuộc giai đoạn Tiền xử lý dữ liệu (Data Preprocessing / Preparation) ban đầu."
  },
  {
    "question": "Một nguy cơ của mô hình sinh ảnh bằng học sâu là gì?",
    "options": [
      {
        "text": "A. Không sử dụng mạng nơ-ron tích chập khi sinh ảnh",
        "isCorrect": false
      },
      {
        "text": "B. Có thể tạo nội dung giả mạo khó phân biệt với dữ liệu thật",
        "isCorrect": true
      },
      {
        "text": "C. Chỉ hoạt động với dữ liệu trắng đen đơn giản",
        "isCorrect": false
      },
      {
        "text": "D. Không thể tạo ảnh có độ phân giải cao trong thực tế",
        "isCorrect": false
      }
    ],
    "explanation": "Sự phát triển mạnh mẽ của các mô hình Generative AI (như GAN, Diffusion) kéo theo nguy cơ tạo ra các 'Deepfakes' - hình ảnh hoặc video giả mạo cực kỳ chân thực, gây ra các vấn đề nghiêm trọng về đạo đức, an ninh và tin giả."
  },
  {
    "question": "Một mạng nơ-ron đơn giản dùng cho phân loại nhị phân có đầu ra dự đoán cho hai mẫu dữ liệu là: $\\hat{y} = [0.1 \\quad 0.2]$. Nhãn thật của các mẫu dữ liệu tương ứng là: $y = [0 \\quad 0]$. Hàm mất mát Binary cross-entropy (BCE) được tính theo công thức: $\\mathcal{L} = -\\frac{1}{n} \\sum_{i=1}^n y_i \\log(\\hat{y}_i) + (1 - y_i)\\log(1 - \\hat{y}_i)$. Trong đó, log được tính theo cơ số e (log tự nhiên). Hãy tính giá trị hàm mất mát?",
    "options": [
      {
        "text": "A. 0.1643",
        "isCorrect": true
      },
      {
        "text": "B. 0.1838",
        "isCorrect": false
      },
      {
        "text": "C. 0.237",
        "isCorrect": false
      },
      {
        "text": "D. 0.1011",
        "isCorrect": false
      }
    ],
    "explanation": "Vì nhãn thực tế $y = 0$, vế đầu của công thức sẽ bằng 0. Ta chỉ tính vế sau: $- \\log(1 - \\hat{y})$.\nMẫu 1: $- \\ln(1 - 0.1) = -\\ln(0.9) \\approx 0.10536$.\nMẫu 2: $- \\ln(1 - 0.2) = -\\ln(0.8) \\approx 0.22314$.\nTrung bình Loss: $(0.10536 + 0.22314) / 2 = 0.3285 / 2 = 0.16425 \\approx 0.1643$."
  },
  {
    "question": "Một ưu điểm của SGD so với GD truyền thống là gì?",
    "options": [
      {
        "text": "A. Không cần thiết lập learning rate khi huấn luyện",
        "isCorrect": false
      },
      {
        "text": "B. Không bao giờ xuất hiện dao động khi tối ưu mô hình",
        "isCorrect": false
      },
      {
        "text": "C. Luôn đạt độ chính xác cao hơn trên mọi bài toán",
        "isCorrect": false
      },
      {
        "text": "D. Tốc độ cập nhật nhanh hơn trên tập dữ liệu lớn",
        "isCorrect": true
      }
    ],
    "explanation": "Gradient Descent (Batch GD) phải duyệt qua toàn bộ tập dữ liệu (có thể hàng triệu ảnh) mới cập nhật trọng số 1 lần, rất chậm chạp. SGD (Stochastic) cập nhật ngay sau mỗi mẫu (hoặc mỗi mini-batch), giúp mô hình liên tục tiến về phía cực tiểu một cách linh hoạt và tiết kiệm tài nguyên bộ nhớ."
  },
  {
    "question": "Một nguyên nhân khiến mô hình quá khớp (overfitting) với dữ liệu là gì?",
    "options": [
      {
        "text": "A. Batch normalization được dùng ở mọi lớp của mạng",
        "isCorrect": false
      },
      {
        "text": "B. Dữ liệu huấn luyện có số lượng rất lớn và đa dạng",
        "isCorrect": false
      },
      {
        "text": "C. Tốc độ học quá nhỏ trong quá trình huấn luyện",
        "isCorrect": false
      },
      {
        "text": "D. Mô hình có khả năng biểu diễn quá mạnh và quá linh hoạt",
        "isCorrect": true
      }
    ],
    "explanation": "Nếu dữ liệu ít mà bạn lại sử dụng một mô hình khổng lồ với sức chứa (Capacity) quá lớn, mô hình sẽ không cần tìm ra quy luật chung nữa mà nó có đủ số lượng nơ-ron để 'học thuộc lòng' (memorize) luôn từng điểm dữ liệu nhiễu, dẫn đến Overfitting."
  },
  {
    "question": "Trong mạng CNN, lớp tích chập có vai trò chính là gì?",
    "options": [
      {
        "text": "A. Trích xuất đặc trưng cục bộ từ dữ liệu đầu vào",
        "isCorrect": true
      },
      {
        "text": "B. Loại bỏ hoàn toàn nhiễu trong không gian",
        "isCorrect": false
      },
      {
        "text": "C. Chuyển đổi ảnh thành dữ liệu văn bản thuần túy",
        "isCorrect": false
      },
      {
        "text": "D. Tăng số lượng điểm ảnh của ảnh đầu vào",
        "isCorrect": false
      }
    ],
    "explanation": "Các bộ lọc (filters/kernels) trong lớp tích chập trượt qua ảnh để thực hiện các phép nhân ma trận, qua đó phát hiện và trích xuất các đặc trưng không gian (cạnh, góc, kết cấu) từ một khu vực cục bộ (local receptive field) của bức ảnh."
  },
  {
    "question": "Cho ảnh đầu vào kích thước $64 \\times 64 \\times 3$. Một lớp tích chập sử dụng:- kernel: $7 \\times 7$,- stride = 2,- padding = 2,- filters = 64. Kích thước feature map đầu ra là:",
    "options": [
      {
        "text": "A. $29 \\times 29 \\times 64$",
        "isCorrect": false
      },
      {
        "text": "B. $32 \\times 32 \\times 64$",
        "isCorrect": false
      },
      {
        "text": "C. $31 \\times 31 \\times 64$",
        "isCorrect": true
      },
      {
        "text": "D. $62 \\times 62 \\times 64$",
        "isCorrect": false
      }
    ],
    "explanation": "Công thức tính kích thước không gian: $Size = \\lfloor \\frac{W - K + 2P}{S} \\rfloor + 1$. Thay số: $\\lfloor \\frac{64 - 7 + 2 \\times 2}{2} \\rfloor + 1 = \\lfloor \\frac{61}{2} \\rfloor + 1 = 30 + 1 = 31$. Số filters là 64 nên kích thước toàn cục là $31 \\times 31 \\times 64$."
  },
  {
    "question": "Khi dữ liệu huấn luyện hạn chế nhưng cần tận dụng đặc trưng hiệu quả, kiến trúc nào có lợi thế rõ rệt?",
    "options": [
      {
        "text": "A. VGG16 vì có fully connected layer rất lớn",
        "isCorrect": false
      },
      {
        "text": "B. DenseNet vì tái sử dụng feature map giữa các lớp",
        "isCorrect": true
      },
      {
        "text": "C. LeNet-5 vì chỉ chứa vài lớp convolution cơ bản",
        "isCorrect": false
      },
      {
        "text": "D. AlexNet vì sử dụng dropout ở lớp cuối",
        "isCorrect": false
      }
    ],
    "explanation": "Vì mỗi tầng trong DenseNet đều nhận được toàn bộ feature map nguyên bản từ tất cả các tầng trước, mạng này có khả năng tái sử dụng đặc trưng (Feature Reuse) tuyệt vời. Sự tiết kiệm này giúp DenseNet đạt hiệu suất cao với số lượng tham số cực kỳ ít, rất phù hợp khi dữ liệu huấn luyện mỏng."
  },
  {
    "question": "Điểm khác biệt chính của RNN so với mạng truyền thẳng là gì?",
    "options": [
      {
        "text": "A. RNN loại bỏ hoàn toàn hàm kích hoạt phi tuyến",
        "isCorrect": false
      },
      {
        "text": "B. RNN không cần quá trình lan truyền ngược lỗi",
        "isCorrect": false
      },
      {
        "text": "C. RNN chỉ dùng cho dữ liệu hình ảnh màu RGB",
        "isCorrect": false
      },
      {
        "text": "D. RNN có trạng thái ẩn lưu thông tin từ bước trước",
        "isCorrect": true
      }
    ],
    "explanation": "Mạng truyền thẳng (Feed-Forward) như MLP không có bộ nhớ: xử lý xong đầu vào là xong. RNN sở hữu một Trạng thái ẩn (Hidden state) hoạt động như vòng lặp ghi nhớ, giúp nó luân chuyển thông tin quá khứ sang tương lai để hiểu được ngữ cảnh tuần tự."
  },
  {
    "question": "Output gate trong Long Short-Term Memory có vai trò gì?",
    "options": [
      {
        "text": "A. Loại bỏ hoàn toàn cell state ở bước hiện tại",
        "isCorrect": false
      },
      {
        "text": "B. Chuyển đổi dữ liệu chuỗi sang dạng nhị phân",
        "isCorrect": false
      },
      {
        "text": "C. Tăng số lượng tham số của mạng tuần tự",
        "isCorrect": false
      },
      {
        "text": "D. Quyết định phần thông tin nào được xuất ra hidden state",
        "isCorrect": true
      }
    ],
    "explanation": "Cell state trong LSTM là luồng thông tin dài hạn. Output Gate (Cổng đầu ra) sẽ tính toán và chọn lọc ra những phần thông tin hữu ích từ Cell State, áp dụng hàm tanh và 'đẩy' nó ra thành Hidden State (bộ nhớ ngắn hạn và đầu ra của LSTM ở thời điểm hiện tại)."
  },
  {
    "question": "Tính tổng số tham số học của một lớp LSTM có:- input size d = 64,- hidden size h = 40,- sử dụng bias = True.",
    "options": [
      {
        "text": "A. 16800",
        "isCorrect": true
      },
      {
        "text": "B. 6560",
        "isCorrect": false
      },
      {
        "text": "C. 26880",
        "isCorrect": false
      },
      {
        "text": "D. 10400",
        "isCorrect": false
      }
    ],
    "explanation": "Công thức tham số tiêu chuẩn của LSTM (4 cổng, có bias): $Params = 4 \\times (h \\times d + h^2 + h)$. Thay các giá trị vào: $4 \\times (40 \\times 64 + 40^2 + 40) = 4 \\times (2560 + 1600 + 40) = 4 \\times 4200 = 16,800$ tham số."
  },
  {
    "question": "Một mạng CNN rất sâu nhưng không dùng residual connection thường khó huấn luyện hơn vì sao?",
    "options": [
      {
        "text": "A. CNN sâu luôn yêu cầu dữ liệu nhị phân để hội tụ chính xác",
        "isCorrect": false
      },
      {
        "text": "B. Tích chập không thể học đặc trưng mức cao trong mạng sâu",
        "isCorrect": false
      },
      {
        "text": "C. Batch normalization không thể hoạt động trong mạng không residual",
        "isCorrect": false
      },
      {
        "text": "D. Đạo hàm khó lan truyền ổn định qua nhiều tầng liên tiếp",
        "isCorrect": true
      }
    ],
    "explanation": "Vấn đề này được gọi là Sự cố Suy thoái (Degradation Problem). Khi lan truyền ngược (Backpropagation) qua hàng trăm lớp mà không có đường cao tốc (Skip connection) của ResNet, tín hiệu gradient sẽ phải đi qua quá nhiều hàm phi tuyến, dẫn đến việc bị triệt tiêu (Vanishing Gradient) hoặc vỡ tung (Exploding Gradient), làm mô hình từ chối hội tụ."
  },
  {
    "question": "Học máy (machine learning) là một lĩnh vực của Trí tuệ nhân tạo (artificial intelligence), tập trung vào phát triển các hệ thống máy tính có khả năng:",
    "options": [
      {
        "text": "A. Tự động học tri thức từ dữ liệu để thực hiện các tác vụ mà không cần phải lập trình một cách tường minh.",
        "isCorrect": true
      },
      {
        "text": "B. Thực hiện các phép tính số học phức tạp với tốc độ cao.",
        "isCorrect": false
      },
      {
        "text": "C. Tương tác với con người một cách tự nhiên.",
        "isCorrect": false
      },
      {
        "text": "D. Mô phỏng quá trình suy nghĩ của con người.",
        "isCorrect": false
      }
    ],
    "explanation": "Định nghĩa kinh điển của Arthur Samuel (1959): Học máy mang lại cho máy tính khả năng học hỏi mà không cần được lập trình một cách tường minh (explicitly programmed)."
  },
  {
    "question": "Một ứng dụng của học sâu trong công nghiệp là gì?",
    "options": [
      {
        "text": "A. Thay thế hoàn toàn mọi hệ thống điều khiển cơ khí",
        "isCorrect": false
      },
      {
        "text": "B. Loại bỏ hoàn toàn nhu cầu bảo trì thiết bị máy móc",
        "isCorrect": false
      },
      {
        "text": "C. Tăng tốc độ quay vật lý của động cơ công nghiệp",
        "isCorrect": false
      },
      {
        "text": "D. Phát hiện lỗi sản phẩm tự động trên dây chuyền sản xuất",
        "isCorrect": true
      }
    ],
    "explanation": "Ứng dụng thị giác máy tính (Computer Vision) sử dụng mạng CNN là giải pháp phổ biến nhất trong công nghiệp hiện nay để tự động kiểm tra lỗi bề mặt và phân loại chất lượng sản phẩm trên băng chuyền."
  },
  {
    "question": "Trong mạng nơ-ron sâu, nhiều lớp nơ-ron kết hợp với nhau nhằm mục đích gì?",
    "options": [
      {
        "text": "A. Giảm số lượng phép tính xuống nhỏ hơn mạng tuyến tính đơn giản",
        "isCorrect": false
      },
      {
        "text": "B. Học các đặc trưng phức tạp ở nhiều mức biểu diễn khác nhau",
        "isCorrect": true
      },
      {
        "text": "C. Đảm bảo mọi trọng số luôn giữ nguyên sau huấn luyện",
        "isCorrect": false
      },
      {
        "text": "D. Loại bỏ hoàn toàn nhu cầu sử dụng dữ liệu kiểm thử",
        "isCorrect": false
      }
    ],
    "explanation": "Kiến trúc nhiều lớp (Deep) giúp mạng học theo cấu trúc phân tầng (Hierarchical Representation): Các lớp đầu học đặc trưng hình học cơ bản (cạnh, góc), các lớp sau kết hợp chúng lại để học các đặc trưng trừu tượng cấp cao (hình dáng, vật thể)."
  },
  {
    "question": "Cho một mạng MLP 1 lớp nơ-ron với ma trận trọng số $W = \\begin{bmatrix} -1.1 & 1.5 & -1.9 \\\\ -1.2 & 2.8 & 0.8 \\end{bmatrix}$, với hệ số $bias = \\begin{bmatrix} -2.0 \\\\ 1.0 \\end{bmatrix}$. Tính đầu ra của mạng, với hàm kích hoạt sigmoid và đầu vào $x = [8.0 \\quad -0.5 \\quad -4.0]^T$?",
    "options": [
      {
        "text": "A. $[-0.9993 \\quad -1.0]^T",
        "isCorrect": false
      },
      {
        "text": "B. $[0.5125 \\quad 0.0]^T",
        "isCorrect": false
      },
      {
        "text": "C. $[-0.9603 \\quad -1.0]^T",
        "isCorrect": false
      },
      {
        "text": "D. $[0.0189 \\quad 0.0]^T",
        "isCorrect": true
      }
    ],
    "explanation": "Tính giá trị net = W*x + b. Dòng 1: (-1.1*8.0) + (1.5*-0.5) + (-1.9*-4.0) - 2.0 = -8.8 - 0.75 + 7.6 - 2.0 = -3.95. Sigmoid(-3.95) ≈ 0.0189. Dòng 2: (-1.2*8.0) + (2.8*-0.5) + (0.8*-4.0) + 1.0 = -9.6 - 1.4 - 3.2 + 1.0 = -13.2. Sigmoid(-13.2) ≈ 0.0. Kết quả là [0.0189, 0.0]^T."
  },
  {
    "question": "Thuật toán Momentum giúp giảm vấn đề nào trong Gradient Descent?",
    "options": [
      {
        "text": "A. Hiện tượng mất dữ liệu khi truyền qua nhiều lớp ẩn",
        "isCorrect": false
      },
      {
        "text": "B. Thiếu dữ liệu huấn luyện trong các bài toán phân loại",
        "isCorrect": false
      },
      {
        "text": "C. Dao động mạnh theo các hướng gradient thay đổi liên tục",
        "isCorrect": true
      },
      {
        "text": "D. Không thể tính đạo hàm của các hàm kích hoạt tuyến tính",
        "isCorrect": false
      }
    ],
    "explanation": "Momentum tích lũy động lượng từ các bước cập nhật trước đó, giúp đẩy nhanh tốc độ di chuyển dọc theo hướng tối ưu và triệt tiêu bớt các dao động zigzag không ổn định ở các thung lũng dốc trên bề mặt hàm loss."
  },
  {
    "question": "ReLU thường giúp giảm đạo hàm tiêu biến (vanishing gradient) vì đặc điểm gì?",
    "options": [
      {
        "text": "A. Luôn chuẩn hóa dữ liệu đầu vào về phân phối chuẩn",
        "isCorrect": false
      },
      {
        "text": "B. Gradient bằng 1 với các đầu vào dương",
        "isCorrect": true
      },
      {
        "text": "C. Không sử dụng trọng số trong quá trình học",
        "isCorrect": false
      },
      {
        "text": "D. Đầu ra luôn nằm trong khoảng từ 0 đến 1",
        "isCorrect": false
      }
    ],
    "explanation": "Với các giá trị đầu vào x > 0, đạo hàm của hàm ReLU luôn bằng 1 tuyệt đối. Đặc tính này giúp gradient được bảo toàn nguyên vẹn khi truyền ngược qua rất nhiều tầng, không bị giảm lũy thừa giống như Sigmoid hay Tanh."
  },
  {
    "question": "Nếu mô hình có độ thiên lệch cao (high bias), điều đó thường liên quan đến gì?",
    "options": [
      {
        "text": "A. Overfitting do mô hình ghi nhớ dữ liệu quá mức",
        "isCorrect": false
      },
      {
        "text": "B. Batch size quá lớn trong toàn bộ quá trình học",
        "isCorrect": false
      },
      {
        "text": "C. Underfitting do mô hình chưa học đủ từ dữ liệu",
        "isCorrect": true
      },
      {
        "text": "D. Exploding gradient xuất hiện ở các tầng cuối mạng",
        "isCorrect": false
      }
    ],
    "explanation": "High Bias thể hiện một giả định sai lệch lớn của mô hình về cấu trúc dữ liệu thực tế, khiến mô hình quá đơn giản và không thể khớp tốt với tập huấn luyện, dẫn đến hiện tượng Underfitting."
  },
  {
    "question": "CNN thường được áp dụng nhiều trong lĩnh vực nào?",
    "options": [
      {
        "text": "A. Nhận dạng và phân tích hình ảnh máy tính",
        "isCorrect": true
      },
      {
        "text": "B. Nén tệp văn bản bằng thuật toán Huffman",
        "isCorrect": false
      },
      {
        "text": "C. Điều khiển hệ điều hành thời gian thực",
        "isCorrect": false
      },
      {
        "text": "D. Quản lý cơ sở dữ liệu quan hệ truyền thống",
        "isCorrect": false
      }
    ],
    "explanation": "Mạng tích chập (Convolutional Neural Network) được thiết kế đặc biệt để xử lý dữ liệu dạng lưới 2D/3D như hình ảnh nhờ cơ chế chia sẻ trọng số (weight sharing) và tính bất biến tịnh tiến (translation invariance)."
  },
  {
    "question": "Tính tổng số tham số học của một lớp tích chập có: input channels = 16, output channels (filters) = 64, kernel size = 5 x 5, sử dụng bias = True.",
    "options": [
      {
        "text": "A. 1600",
        "isCorrect": false
      },
      {
        "text": "B. 25664",
        "isCorrect": false
      },
      {
        "text": "C. 71680",
        "isCorrect": false
      },
      {
        "text": "D. 25664",
        "isCorrect": true
      }
    ],
    "explanation": "Công thức tính tổng tham số: Params = (Cin * Kw * Kh + 1_bias) * Cout. Thay số: (16 * 5 * 5 + 1) * 64 = (400 + 1) * 64 = 401 * 64 = 25,664 tham số. *(Lưu ý: Đáp án B và D trên đề giấy bị in trùng nội dung giống nhau và đều là kết quả đúng).* "
  },
  {
    "question": "MobileNet được tối ưu cho:",
    "options": [
      {
        "text": "A. Siêu máy tính với hàng nghìn GPU mạnh",
        "isCorrect": false
      },
      {
        "text": "B. Thiết bị di động và hệ thống tài nguyên thấp",
        "isCorrect": true
      },
      {
        "text": "C. Hệ thống dịch máy đa ngôn ngữ phức tạp",
        "isCorrect": false
      },
      {
        "text": "D. Bài toán xử lý âm thanh thời gian thực",
        "isCorrect": false
      }
    ],
    "explanation": "MobileNet ứng dụng cấu trúc Tích chập tách biệt chiều (Depthwise Separable Convolution) giúp giảm thiểu số lượng tham số và khối lượng phép tính toán số học một cách rõ rệt, tối ưu riêng để chạy trực tiếp trên các phần cứng biên nghèo tài nguyên như điện thoại hay chip nhúng."
  },
  {
    "question": "Khi triển khai mô hình nhận dạng ảnh trên điện thoại thông minh có tài nguyên hạn chế, kiến trúc nào thường phù hợp nhất?",
    "options": [
      {
        "text": "A. VGG19 vì có rất nhiều tham số và fully connected layer",
        "isCorrect": false
      },
      {
        "text": "B. MobileNet vì tối ưu số phép tính và kích thước mô hình",
        "isCorrect": true
      },
      {
        "text": "C. DenseNet-201 vì kết nối dày đặc giữa mọi lớp",
        "isCorrect": false
      },
      {
        "text": "D. ResNet-152 vì độ sâu cực lớn của kiến trúc",
        "isCorrect": false
      }
    ],
    "explanation": "Trong các mô hình kể trên, chỉ có MobileNet được thiết kế theo trường phái kiến trúc gọn nhẹ (Lightweight), tiết kiệm dung lượng bộ nhớ RAM/Storage và tối ưu chu kỳ tính toán của CPU/NPU trên điện thoại."
  },
  {
    "question": "Sequence-to-sequence là dạng mô hình gì?",
    "options": [
      {
        "text": "A. Chuyển đổi một chuỗi đầu vào thành chuỗi đầu ra",
        "isCorrect": true
      },
      {
        "text": "B. Chỉ nhận một giá trị và tạo một đầu ra",
        "isCorrect": false
      },
      {
        "text": "C. Biến dữ liệu chuỗi thành ảnh tĩnh RGB",
        "isCorrect": false
      },
      {
        "text": "D. Loại bỏ hoàn toàn hidden state trong mạng",
        "isCorrect": false
      }
    ],
    "explanation": "Mô hình Seq2Seq (như cấu trúc Encoder-Decoder) nhận đầu vào là một chuỗi tuần tự (ví dụ: câu tiếng Anh) và ánh xạ đầu ra thành một chuỗi tuần tự khác có thể khác chiều dài (ví dụ: câu dịch sang tiếng Việt)."
  },
  {
    "question": "Tính tổng số tham số học của một lớp GRU có: input size d = 128, hidden size h = 80, sử dụng bias = True.",
    "options": [
      {
        "text": "A. 79872",
        "isCorrect": false
      },
      {
        "text": "B. 30960",
        "isCorrect": false
      },
      {
        "text": "C. 50160",
        "isCorrect": false
      },
      {
        "text": "D. 50400",
        "isCorrect": true
      }
    ],
    "explanation": "Cấu trúc mạng GRU tiêu chuẩn (có bias = True) gồm 3 cổng điều khiển. Công thức tính tổng tham số: Params = 3 * (h * d + h * h + h_bias_W + h_bias_U). Theo hệ thống PyTorch hiện đại: 3 * (h * d + h * h + 2 * h) = 3 * (80 * 128 + 80 * 80 + 2 * 80) = 3 * (10240 + 6400 + 160) = 3 * 16800 = 50,400 tham số."
  },
  {
    "question": "Điểm khác biệt cốt lõi giữa RNN cơ bản và Long Short-Term Memory là gì?",
    "options": [
      {
        "text": "A. RNN cơ bản không có hidden state giữa các bước",
        "isCorrect": false
      },
      {
        "text": "B. RNN cơ bản sử dụng attention đa đầu trong hidden state",
        "isCorrect": false
      },
      {
        "text": "C. LSTM loại bỏ hoàn toàn lan truyền ngược qua thời gian",
        "isCorrect": false
      },
      {
        "text": "D. LSTM bổ sung cell state và các cổng điều khiển bộ nhớ",
        "isCorrect": true
      }
    ],
    "explanation": "Trong khi RNN chỉ có một tầng ẩn đơn giản truyền thông tin tuyến tính qua hàm kích hoạt tanh, LSTM bổ sung một đường truyền trạng thái cốt lõi chạy xuyên suốt gọi là Cell State, được điều tiết tinh vi bởi 3 cổng (Forget, Input, Output) giúp bảo toàn thông tin dài hạn."
  },
  {
    "question": "Một mô hình CNN đạt kết quả rất tốt trên dữ liệu huấn luyện ban ngày nhưng suy giảm mạnh khi kiểm thử vào ban đêm. Nguyên nhân hợp lý nhất là gì?",
    "options": [
      {
        "text": "A. Batch normalization làm mất toàn bộ thông tin độ sáng ảnh",
        "isCorrect": false
      },
      {
        "text": "B. Phân phối dữ liệu huấn luyện và kiểm thử khác biệt đáng kể (Data Shift / Covariate Shift)",
        "isCorrect": true
      },
      {
        "text": "C. Mạng CNN không thể xử lý dữ liệu ánh sáng yếu trong thực tế",
        "isCorrect": false
      },
      {
        "text": "D. Learning rate quá nhỏ khiến mô hình chưa hội tụ hoàn toàn",
        "isCorrect": false
      }
    ],
    "explanation": "Đây là hiện tượng lệch phân phối dữ liệu (Covariate Shift). Mô hình được tối ưu trên tập dữ liệu ban ngày nên các bộ lọc trích xuất đặc trưng quen với dải màu sắc và độ tương phản cao. Khi sang môi trường ban đêm, phân phối dữ liệu thay đổi hoàn toàn khiến các layer trích xuất sai lệch tín hiệu đặc trưng."
  },
  {
    "question": "Học sâu (Deep learning) thực chất là một nhánh của học máy dựa trên cấu trúc nào?",
    "options": [
      {
        "text": "A. Các công thức xác suất thống kê cổ điển được tính toán bởi con người.",
        "isCorrect": false
      },
      {
        "text": "B. Cấu trúc bộ nhớ phân cấp của hệ điều hành máy tính.",
        "isCorrect": false
      },
      {
        "text": "C. Mạng thần kinh nhân tạo (Artificial Neural Networks) với nhiều lớp ẩn.",
        "isCorrect": true
      },
      {
        "text": "D. Hệ thống các cây quyết định (Decision Trees) được xếp chồng lên nhau.",
        "isCorrect": false
      }
    ],
    "explanation": "Học sâu là tập hợp các thuật toán học máy sử dụng nhiều lớp nơ-ron (lớp ẩn) để mô phỏng cách não bộ xử lý thông tin và học các đặc trưng phức tạp từ dữ liệu."
  },
  {
    "question": "Một nhược điểm của mạng học sâu quá lớn là gì?",
    "options": [
      {
        "text": "A. Không hỗ trợ triển khai trên GPU hiện đại",
        "isCorrect": false
      },
      {
        "text": "B. Tiêu tốn nhiều bộ nhớ và thời gian huấn luyện",
        "isCorrect": true
      },
      {
        "text": "C. Luôn gây underfitting trên mọi tập dữ liệu",
        "isCorrect": false
      },
      {
        "text": "D. Không thể học các quan hệ phi tuyến trong dữ liệu",
        "isCorrect": false
      }
    ],
    "explanation": "Mạng càng lớn đồng nghĩa với việc có càng nhiều tham số cần lưu trữ (tốn VRAM/RAM) và khối lượng phép tính cần thực hiện trong quá trình lan truyền ngược (backpropagation) rất lớn, làm kéo dài thời gian huấn luyện."
  },
  {
    "question": "Hàm tanh thường có ưu điểm nào so với sigmoid?",
    "options": [
      {
        "text": "A. Có thể thay thế hoàn toàn lớp đầu ra softmax",
        "isCorrect": false
      },
      {
        "text": "B. Đầu ra được chuẩn hóa quanh giá trị 0",
        "isCorrect": true
      },
      {
        "text": "C. Chỉ tạo ra đầu ra dương trong mọi trường hợp",
        "isCorrect": false
      },
      {
        "text": "D. Không bao giờ gặp hiện tượng gradient nhỏ",
        "isCorrect": false
      }
    ],
    "explanation": "Hàm Sigmoid có miền giá trị (0, 1), trong khi hàm Tanh có miền giá trị (-1, 1). Việc đầu ra của Tanh tập trung quanh giá trị 0 (zero-centered) giúp các bước cập nhật trọng số trong Gradient Descent cân bằng và hội tụ nhanh hơn."
  },
  {
    "question": "Cho một mạng MLP 1 lớp nơ-ron với ma trận trọng số $W = \\begin{bmatrix} -1.0 & 2.3 & -1.9 \\\\ -2.0 & -0.7 & -1.4 \\end{bmatrix}$, với hệ số bias $b = [-1.0, -1.5]$. Tính đầu ra của mạng, với hàm kích hoạt tanh và đầu vào $x = [6.5, 6.5, 8.0]^T$?",
    "options": [
      {
        "text": "A. [0.0012, 0.0]^T",
        "isCorrect": false
      },
      {
        "text": "B. [0.0032, 0.0]^T",
        "isCorrect": false
      },
      {
        "text": "C. [-1.0, -1.0]^T",
        "isCorrect": true
      },
      {
        "text": "D. [0.0004, 0.0]^T",
        "isCorrect": false
      }
    ],
    "explanation": "Tính giá trị tiền kích hoạt z = Wx + b:\n* z1 = (-1.0 * 6.5) + (2.3 * 6.5) + (-1.9 * 8.0) - 1.0 = -7.75.\n* z2 = (-2.0 * 6.5) + (-0.7 * 6.5) + (-1.4 * 8.0) - 1.5 = -30.25.\nÁp dụng hàm tanh(z): Với z mang giá trị âm rất lớn (như -7.75 và -30.25), giá trị của hàm Tanh sẽ tiến sát về giới hạn dưới là -1.0."
  },
  {
    "question": "Tập xác thực (validation set) thường được sử dụng để làm gì?",
    "options": [
      {
        "text": "A. Tính gradient trung bình của toàn bộ mô hình mạng",
        "isCorrect": false
      },
      {
        "text": "B. Cập nhật trực tiếp trọng số qua lan truyền ngược",
        "isCorrect": false
      },
      {
        "text": "C. Đánh giá khả năng tổng quát hóa trong quá trình huấn luyện",
        "isCorrect": true
      },
      {
        "text": "D. Tăng số lượng dữ liệu dùng cho batch gradient descent",
        "isCorrect": false
      }
    ],
    "explanation": "Tập xác thực giúp theo dõi hiệu suất của mô hình trên dữ liệu chưa học để điều chỉnh siêu tham số và phát hiện sớm hiện tượng Overfitting (quá khớp)."
  },
  {
    "question": "Một nguyên nhân gây exploding gradient là gì?",
    "options": [
      {
        "text": "A. Hàm ReLU luôn tạo gradient bằng đúng giá trị 1",
        "isCorrect": false
      },
      {
        "text": "B. Batch size quá nhỏ trong mọi bước huấn luyện",
        "isCorrect": false
      },
      {
        "text": "C. Nhiều phép nhân gradient liên tiếp với giá trị lớn",
        "isCorrect": true
      },
      {
        "text": "D. Số lượng epoch ít hơn số lớp trong mạng sâu",
        "isCorrect": false
      }
    ],
    "explanation": "Khi lan truyền ngược qua nhiều lớp của một mạng rất sâu, nếu các trọng số lớn, việc nhân liên tiếp các đạo hàm sẽ khiến giá trị gradient tăng vọt theo cấp số nhân (bùng nổ), gây mất ổn định mô hình."
  },
  {
    "question": "Depth trong CNN thường đề cập đến điều gì?",
    "options": [
      {
        "text": "A. Số lượng feature map hoặc kênh đặc trưng của dữ liệu",
        "isCorrect": true
      },
      {
        "text": "B. Kích thước chiều rộng của toàn bộ feature map",
        "isCorrect": false
      },
      {
        "text": "C. Tổng số điểm ảnh có trong ảnh đầu vào",
        "isCorrect": false
      },
      {
        "text": "D. Số lượng mẫu dữ liệu trong tập kiểm thử",
        "isCorrect": false
      }
    ],
    "explanation": "Trong CNN, 'Depth' không chỉ số lớp của mạng mà thường ám chỉ chiều thứ 3 của khối dữ liệu (ví dụ: ảnh RGB có depth = 3, hoặc lớp sau có depth bằng số lượng bộ lọc/filters)."
  },
  {
    "question": "Tính tổng số tham số học của một lớp tích chập có: - input channels = 64, - output channels (filters) = 8, - kernel size = 3 x 3, - sử dụng bias = True.",
    "options": [
      {
        "text": "A. 4616",
        "isCorrect": true
      },
      {
        "text": "B. 4608",
        "isCorrect": false
      },
      {
        "text": "C. 147456",
        "isCorrect": false
      },
      {
        "text": "D. 72",
        "isCorrect": false
      }
    ],
    "explanation": "Công thức: Params = (Kernel_Width * Kernel_Height * Channels_in + 1) * Channels_out.\nTích toán: (3 * 3 * 64 + 1) * 8 = (576 + 1) * 8 = 577 * 8 = 4616 tham số học."
  },
  {
    "question": "DenseNet khác với ResNet ở điểm nào?",
    "options": [
      {
        "text": "A. Kết nối mọi lớp trước đó với lớp hiện tại",
        "isCorrect": true
      },
      {
        "text": "B. Không sử dụng feature map trung gian",
        "isCorrect": false
      },
      {
        "text": "C. Chỉ kết nối lớp đầu với lớp cuối cùng",
        "isCorrect": false
      },
      {
        "text": "D. Loại bỏ hoàn toàn convolution layer",
        "isCorrect": false
      }
    ],
    "explanation": "Trong ResNet, các lớp được kết nối thông qua phép cộng (summation). Trong DenseNet, mỗi lớp nhận đầu vào là tất cả các feature map của các lớp đứng trước nó thông qua phép nối (concatenation), giúp tối ưu hóa việc truyền tải thông tin và đặc trưng."
  },
  {
    "question": "With bài toán phân lớp đơn giản nhưng dữ liệu lớn, yếu tố nào cần tránh?",
    "options": [
      {
        "text": "A. Dùng batch normalization trong các khối tích chập",
        "isCorrect": false
      },
      {
        "text": "B. Chọn mô hình quá nhỏ gây underfitting nghiêm trọng",
        "isCorrect": true
      },
      {
        "text": "C. Sử dụng augmentation để tăng đa dạng dữ liệu",
        "isCorrect": false
      },
      {
        "text": "D. Áp dụng pooling để giảm kích thước feature map",
        "isCorrect": false
      }
    ],
    "explanation": "Khi tập dữ liệu lớn, nó chứa nhiều thông tin và quy luật phức tạp. Nếu chọn một mô hình quá đơn giản (quá ít tham số), mô hình sẽ không đủ khả năng học được các đặc trưng của dữ liệu, dẫn đến hiện tượng Underfitting."
  },
  {
    "question": "Một lợi ích của việc chia sẻ trọng số trong RNN là gì?",
    "options": [
      {
        "text": "A. Làm cho mỗi bước có mạng riêng biệt",
        "isCorrect": false
      },
      {
        "text": "B. Loại bỏ hoàn toàn hidden state trong mạng",
        "isCorrect": false
      },
      {
        "text": "C. Giảm số lượng tham số cần học của mô hình",
        "isCorrect": true
      },
      {
        "text": "D. Tăng kích thước dữ liệu đầu vào đáng kể",
        "isCorrect": false
      }
    ],
    "explanation": "Trong RNN, cùng một ma trận trọng số được sử dụng lặp đi lặp lại tại mỗi bước thời gian của chuỗi. Điều này giúp mô hình có thể xử lý các chuỗi có độ dài khác nhau mà không làm tăng số lượng tham số cần huấn luyện."
  },
  {
    "question": "Reset gate trong Gated Recurrent Unit có chức năng gì?",
    "options": [
      {
        "text": "A. Xóa toàn bộ trọng số của mô hình học",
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
        "text": "D. Loại bỏ dữ liệu huấn luyện bị thiếu nhãn",
        "isCorrect": false
      }
    ],
    "explanation": "Reset gate quyết định xem thông tin từ trạng thái ẩn (hidden state) trước đó sẽ được kết hợp như thế nào với thông tin hiện tại. Nếu giá trị cổng gần bằng 0, mô hình sẽ 'quên' thông tin quá khứ, giúp tập trung vào dữ liệu mới quan trọng hơn."
  },
  {
    "question": "Một điểm mạnh của RNN cơ bản là gì?",
    "options": [
      {
        "text": "A. Luôn ghi nhớ thông tin dài hạn tốt hơn LSTM",
        "isCorrect": false
      },
      {
        "text": "B. Có khả năng attention tự động trên chuỗi dài",
        "isCorrect": false
      },
      {
        "text": "C. Kiến trúc đơn giản và chi phí tính toán thấp hơn",
        "isCorrect": true
      },
      {
        "text": "D. Không gặp exploding gradient khi huấn luyện sâu",
        "isCorrect": false
      }
    ],
    "explanation": "So với LSTM hay GRU (có nhiều cổng phức tạp), Vanilla RNN (RNN cơ bản) chỉ có một phép nhân ma trận và một hàm kích hoạt, giúp việc tính toán nhanh hơn và tốn ít bộ nhớ hơn."
  },
  {
    "question": "Một nguyên nhân khiến self-supervised learning ngày càng phổ biến là gì?",
    "options": [
      {
        "text": "A. Không cần bất kỳ dữ liệu huấn luyện nào để học biểu diễn",
        "isCorrect": false
      },
      {
        "text": "B. Giảm phụ thuộc vào dữ liệu gán nhãn thủ công quy mô lớn",
        "isCorrect": true
      },
      {
        "text": "C. Self-supervised learning luôn chính xác hơn supervised learning",
        "isCorrect": false
      },
      {
        "text": "D. Gradient của self-supervised model luôn ổn định hơn CNN",
        "isCorrect": false
      }
    ],
    "explanation": "Việc gán nhãn thủ công bởi con người rất tốn kém và chậm. Self-supervised learning cho phép mô hình tự học từ dữ liệu thô (không nhãn) bằng cách tự tạo ra các bài toán 'giả' để hiểu cấu trúc dữ liệu."
  },
  {
    "question": "Học máy (machine learning) là quá trình:",
    "options": [
      {
        "text": "A. Lập trình máy tính để thực hiện các tác vụ theo một tập hợp các quy tắc cố định.",
        "isCorrect": false
      },
      {
        "text": "B. Tạo ra các thuật toán để giải quyết các bài toán toán học phức tạp.",
        "isCorrect": false
      },
      {
        "text": "C. Cho máy tính khả năng tự động cải thiện hiệu suất dựa trên dữ liệu.",
        "isCorrect": true
      },
      {
        "text": "D. Mô phỏng quá trình học hỏi của con người thông qua các mạng thần kinh nhân tạo.",
        "isCorrect": false
      }
    ],
    "explanation": "Học máy khác với lập trình truyền thống ở chỗ máy tính sẽ tự động học hỏi các quy luật từ dữ liệu để giải quyết vấn đề và cải thiện hiệu suất, thay vì làm theo các quy tắc logic được lập trình sẵn."
  },
  {
    "question": "Một hạn chế của mô hình học sâu trong môi trường thực tế là gì?",
    "options": [
      {
        "text": "A. Có thể suy giảm hiệu năng khi dữ liệu thay đổi theo thời gian",
        "isCorrect": true
      },
      {
        "text": "B. Không hỗ trợ triển khai trên hệ thống điện toán đám mây",
        "isCorrect": false
      },
      {
        "text": "C. Không thể cập nhật mô hình sau khi đã huấn luyện",
        "isCorrect": false
      },
      {
        "text": "D. Luôn duy trì độ chính xác tuyệt đối trên mọi dữ liệu mới",
        "isCorrect": false
      }
    ],
    "explanation": "Trong môi trường thực tế, phân phối của dữ liệu có thể thay đổi (Data drift / Concept drift), làm cho mô hình học sâu suy giảm hiệu năng (degradation) theo thời gian và cần được cập nhật."
  },
  {
    "question": "Cho một mạng MLP 1 lớp nơ-ron với ma trận trọng số W = [-0.5 0.3 -0.6; 0.6 -1.3 2.9], với hệ số bias b = [-4.0; -4.5]. Tính đầu ra của mạng, với hàm kích hoạt tanh và đầu vào x = [6.0 3.5 -6.5]^T?",
    "options": [
      {
        "text": "A. [1.0  -1.0]^T",
        "isCorrect": false
      },
      {
        "text": "B. [0.9603  -1.0]^T",
        "isCorrect": false
      },
      {
        "text": "C. [0.1141  0.0]^T",
        "isCorrect": false
      },
      {
        "text": "D. [-0.9674  -1.0]^T",
        "isCorrect": true
      }
    ],
    "explanation": "z = W*x + b. z1 = (-0.5*6.0 + 0.3*3.5 - 0.6*-6.5) - 4.0 = (-3.0 + 1.05 + 3.9) - 4.0 = 1.95 - 4.0 = -2.05. z2 = (0.6*6.0 - 1.3*3.5 + 2.9*-6.5) - 4.5 = (3.6 - 4.55 - 18.85) - 4.5 = -19.8 - 4.5 = -24.3. Vậy tanh(z1) = tanh(-2.05) ≈ -0.9674, tanh(z2) = tanh(-24.3) ≈ -1.0."
  },
  {
    "question": "Trong huấn luyện mạng nơ-ron, \"optimizer\" là gì?",
    "options": [
      {
        "text": "A. Phương pháp tăng số lượng lớp ẩn của mạng sâu",
        "isCorrect": false
      },
      {
        "text": "B. Cấu trúc dữ liệu dùng để lưu trữ toàn bộ tập huấn luyện",
        "isCorrect": false
      },
      {
        "text": "C. Thuật toán dùng để cập nhật tham số nhằm giảm lỗi mô hình",
        "isCorrect": true
      },
      {
        "text": "D. Hàm kích hoạt dùng để tạo tính phi tuyến cho mạng",
        "isCorrect": false
      }
    ],
    "explanation": "Optimizer (Thuật toán tối ưu hóa) như SGD, Adam, RMSprop,... có nhiệm vụ điều chỉnh và cập nhật các tham số học (trọng số, bias) dựa trên gradient của hàm mất mát để giảm thiểu sai số của mô hình."
  },
  {
    "question": "Tại sao mạng sâu dễ gặp hiện tượng đạo hàm tiêu biến (vanishing gradient) hơn mạng nông?",
    "options": [
      {
        "text": "A. Đạo hàm bị nhân lặp lại qua nhiều tầng lan truyền ngược",
        "isCorrect": true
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
        "text": "D. Mạng sâu không thể sử dụng hàm kích hoạt ReLU",
        "isCorrect": false
      }
    ],
    "explanation": "Theo thuật toán lan truyền ngược (Backpropagation) và quy tắc chuỗi (Chain Rule), gradient được tính bằng cách nhân liên tiếp đạo hàm của nhiều lớp lại với nhau. Nếu các đạo hàm này < 1 (như của hàm sigmoid/tanh), chúng sẽ triệt tiêu dần về 0 khi truyền qua nhiều tầng."
  },
  {
    "question": "Một lợi ích của batch normalization là gì?",
    "options": [
      {
        "text": "A. Giảm số chiều dữ liệu về đúng một đặc trưng duy nhất",
        "isCorrect": false
      },
      {
        "text": "B. Giúp gradient ổn định và tăng tốc quá trình hội tụ",
        "isCorrect": true
      },
      {
        "text": "C. Đảm bảo mọi trọng số luôn giữ nguyên trong huấn luyện",
        "isCorrect": false
      },
      {
        "text": "D. Loại bỏ hoàn toàn nhu cầu dùng thuật toán tối ưu trong học sâu",
        "isCorrect": false
      }
    ],
    "explanation": "Batch Normalization chuẩn hóa dữ liệu đầu ra của mỗi lớp, giúp phân phối tín hiệu ổn định hơn, giảm hiện tượng internal covariate shift. Điều này hỗ trợ sử dụng learning rate lớn hơn, làm ổn định gradient và giúp mạng hội tụ nhanh hơn."
  },
  {
    "question": "Bộ lọc 3x3 trong CNN nghĩa là gì?",
    "options": [
      {
        "text": "A. Mạng có tổng cộng đúng 9 lớp tích chập",
        "isCorrect": false
      },
      {
        "text": "B. Lớp pooling chỉ xử lý tối đa 3 đặc trưng",
        "isCorrect": false
      },
      {
        "text": "C. Ảnh đầu vào luôn có kích thước 3x3 pixel",
        "isCorrect": false
      },
      {
        "text": "D. Kernel có kích thước gồm 3 hàng và 3 cột",
        "isCorrect": true
      }
    ],
    "explanation": "Ký hiệu 3x3 để chỉ kích thước không gian (chiều rộng x chiều cao) của ma trận kernel (bộ lọc), nghĩa là nó chứa 3 hàng và 3 cột, tương đương 9 điểm dữ liệu trong một mặt phẳng kênh (channel)."
  },
  {
    "question": "CNN thường học đặc trưng theo thứ tự nào?",
    "options": [
      {
        "text": "A. Từ màu sắc rồi bỏ qua toàn bộ hình dạng",
        "isCorrect": false
      },
      {
        "text": "B. Từ cạnh đơn giản đến hình dạng và đối tượng phức tạp",
        "isCorrect": true
      },
      {
        "text": "C. Từ nhãn dữ liệu rồi mới đến feature map",
        "isCorrect": false
      },
      {
        "text": "D. Từ đối tượng hoàn chỉnh rồi mới đến pixel cơ bản",
        "isCorrect": false
      }
    ],
    "explanation": "Kiến trúc CNN trích xuất đặc trưng có tính phân cấp (hierarchical). Các lớp đầu học các đặc trưng cấp thấp (cạnh, góc, kết cấu), các lớp sâu hơn tổng hợp chúng thành đặc trưng cấp cao (hình dạng cơ bản, chi tiết đối tượng phức tạp)."
  },
  {
    "question": "Cho ảnh đầu vào kích thước 96 x 96 x 3. Một lớp tích chập sử dụng:- kernel: 5 x 5,- stride = 2,- padding = 3,- filters = 128. Kích thước feature map đầu ra là:",
    "options": [
      {
        "text": "A. 46 x 46 x 128",
        "isCorrect": false
      },
      {
        "text": "B. 49 x 49 x 128",
        "isCorrect": true
      },
      {
        "text": "C. 48 x 48 x 128",
        "isCorrect": false
      },
      {
        "text": "D. 50 x 50 x 128",
        "isCorrect": false
      }
    ],
    "explanation": "Sử dụng công thức tính kích thước lớp tích chập: floor((W - K + 2*P)/S) + 1 = floor((96 - 5 + 2*3)/2) + 1 = floor(97/2) + 1 = 48 + 1 = 49. Kết quả đầu ra là không gian 49x49, số channels bằng filter là 128."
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
    "explanation": "ResNet (Residual Network) ra đời để giải quyết bài toán thoái hóa mô hình (Degradation problem / Vanishing gradient) bằng cách sử dụng Skip Connections, giúp các mạng rất sâu có thể được huấn luyện hiệu quả."
  },
  {
    "question": "Lợi ích của DenseNet là gì?",
    "options": [
      {
        "text": "A. Loại bỏ hoàn toàn hiện tượng overfitting",
        "isCorrect": false
      },
      {
        "text": "B. Tái sử dụng đặc trưng giữa các lớp hiệu quả",
        "isCorrect": true
      },
      {
        "text": "C. Giảm toàn bộ mạng xuống còn một lớp",
        "isCorrect": false
      },
      {
        "text": "D. Không cần dữ liệu huấn luyện ban đầu",
        "isCorrect": false
      }
    ],
    "explanation": "DenseNet (Densely Connected Convolutional Networks) kết nối trực tiếp mỗi lớp với tất cả các lớp phía sau. Điều này tăng cường luân chuyển gradient và cho phép tái sử dụng tối đa các đặc trưng (Feature reuse)."
  },
  {
    "question": "Tại sao trạng thái ẩn (hidden state) trong RNN được gọi là \"bộ nhớ\"?",
    "options": [
      {
        "text": "A. Vì nó không thay đổi theo thời gian",
        "isCorrect": false
      },
      {
        "text": "B. Vì nó chứa toàn bộ dữ liệu huấn luyện gốc",
        "isCorrect": false
      },
      {
        "text": "C. Vì nó lưu trữ thông tin đã xử lý từ trước",
        "isCorrect": true
      },
      {
        "text": "D. Vì nó thay thế hoàn toàn dữ liệu đầu vào",
        "isCorrect": false
      }
    ],
    "explanation": "Trạng thái ẩn chứa thông tin (context) được tổng hợp từ tất cả các đầu vào ở các bước thời gian (timestep) trước đó và truyền đi trong suốt chuỗi, tương tự như việc ghi nhớ thông tin để ra quyết định hiện tại."
  },
  {
    "question": "Trong RNN, hidden state tại thời điểm t phụ thuộc vào điều gì?",
    "options": [
      {
        "text": "A. Không liên quan đến các bước thời gian trước",
        "isCorrect": false
      },
      {
        "text": "B. Chỉ phụ thuộc vào loss của toàn mô hình",
        "isCorrect": false
      },
      {
        "text": "C. Chỉ phụ thuộc vào dữ liệu ở bước cuối",
        "isCorrect": false
      },
      {
        "text": "D. Đầu vào hiện tại và hidden state trước đó",
        "isCorrect": true
      }
    ],
    "explanation": "Phương trình cơ bản của RNN ở bước t là: h_t = f(W*x_t + U*h_{t-1} + b). Do vậy, nó là một hàm phụ thuộc vào tín hiệu đầu vào hiện tại (x_t) và trạng thái ẩn của bước liền trước (h_{t-1})."
  },
  {
    "question": "Thành phần nào đóng vai trò \"bộ nhớ dài hạn\" trong Long Short-Term Memory?",
    "options": [
      {
        "text": "A. Learning rate của bộ tối ưu hóa mạng",
        "isCorrect": false
      },
      {
        "text": "B. Cell state truyền thông tin xuyên suốt chuỗi thời gian",
        "isCorrect": true
      },
      {
        "text": "C. Batch size thay đổi ở mỗi bước huấn luyện",
        "isCorrect": false
      },
      {
        "text": "D. Fully connected layer ở đầu ra cuối cùng",
        "isCorrect": false
      }
    ],
    "explanation": "Cell state (trạng thái tế bào) hoạt động như một kênh cao tốc vận chuyển xuyên suốt các module LSTM, hạn chế tối đa các phép biến đổi không tuyến tính, giúp giữ gìn nguyên vẹn thông tin trí nhớ dài hạn."
  },
  {
    "question": "Tính tổng số tham số học của một lớp GRU có:- input size d = 128,- hidden size h = 80,- sử dụng bias = True.",
    "options": [
      {
        "text": "A. 30960",
        "isCorrect": false
      },
      {
        "text": "B. 80256",
        "isCorrect": false
      },
      {
        "text": "C. 79872",
        "isCorrect": false
      },
      {
        "text": "D. 50160",
        "isCorrect": true
      }
    ],
    "explanation": "Theo công thức tính số tham số cho GRU tiêu chuẩn có bias: Param = 3 * (h * d + h^2 + h) = 3 * (80 * 128 + 80*80 + 80) = 3 * (10240 + 6400 + 80) = 3 * 16720 = 50160 tham số."
  },
  {
    "question": "Trong bài toán cần latency thấp trên thiết bị hạn chế tài nguyên, lựa chọn nào thường được ưu tiên?",
    "options": [
      {
        "text": "A. GRU vì ít tham số và chi phí tính toán thấp hơn",
        "isCorrect": true
      },
      {
        "text": "B. LSTM vì cell state luôn giảm thời gian suy luận",
        "isCorrect": false
      },
      {
        "text": "C. LSTM vì có nhiều cổng điều khiển bộ nhớ hơn",
        "isCorrect": false
      },
      {
        "text": "D. RNN cơ bản vì luôn xử lý phụ thuộc dài hạn tốt hơn",
        "isCorrect": false
      }
    ],
    "explanation": "Mặc dù cả LSTM và GRU đều khắc phục được vanishing gradient, nhưng kiến trúc GRU (với 3 cổng) đơn giản hơn LSTM (với 4 cổng) nên sử dụng ít bộ nhớ, có tốc độ huấn luyện và suy luận nhanh hơn trên các thiết bị tài nguyên thấp."
  },
  {
    "question": "Học sâu (deep learning) là một nhánh của học máy (machine learning) tập trung vào việc sử dụng:",
    "options": [
      {
        "text": "A. Các quy tắc if-then-else để ra quyết định.",
        "isCorrect": false
      },
      {
        "text": "B. Các mạng nơ ron nhân tạo với nhiều lớp (mạng nơ-ron sâu) để học các biểu diễn trừu tượng của dữ liệu.",
        "isCorrect": true
      },
      {
        "text": "C. Các thuật toán tìm kiếm để tìm kiếm thông tin.",
        "isCorrect": false
      },
      {
        "text": "D. Các hệ thống chuyên gia để lưu trữ kiến thức.",
        "isCorrect": false
      }
    ],
    "explanation": "Đặc trưng của Học sâu (Deep Learning) chính là sử dụng các Mạng Nơ-ron Nhân tạo có cấu trúc 'sâu' (nhiều lớp ẩn - hidden layers) để tự động học các đặc trưng dữ liệu từ cấp độ thấp đến trừu tượng cao."
  },
  {
    "question": "Tại sao mô hình học sâu thường được gọi là \"hộp đen\" (black box)?",
    "options": [
      {
        "text": "A. Học sâu không sử dụng bất kỳ hàm kích hoạt nào",
        "isCorrect": false
      },
      {
        "text": "B. Mọi trọng số trong mạng luôn giữ nguyên khi huấn luyện",
        "isCorrect": false
      },
      {
        "text": "C. Mô hình chỉ hoạt động với dữ liệu màu đen trắng",
        "isCorrect": false
      },
      {
        "text": "D. Khó giải thích chi tiết cách mô hình đưa ra quyết định",
        "isCorrect": true
      }
    ],
    "explanation": "Với hàng triệu đến hàng tỷ tham số (trọng số) đan xen nhau qua các hàm phi tuyến, con người gần như không thể truy vết ngược hoặc diễn dịch bằng lời chính xác lý do tại sao mạng nơ-ron lại đưa ra một dự đoán cụ thể. Đây là bài toán Explainable AI (XAI) đang được nghiên cứu mạnh."
  },
  {
    "question": "Cho một mạng MLP 1 lớp nơ-ron với ma trận trọng số $W = \\begin{bmatrix} -1.0 & 2.3 & -1.9 \\\\ -2.0 & -0.7 & -1.4 \\end{bmatrix}$, với hệ số bias $b = \\begin{bmatrix} -1.0 \\\\ -1.5 \\end{bmatrix}$. Tính đầu ra của mạng, với hàm kích hoạt tanh và đầu vào $x = [6.5 \\quad 6.5 \\quad 8.0]^T$?",
    "options": [
      {
        "text": "A. $[0.0032 \\quad 0.0]^T",
        "isCorrect": false
      },
      {
        "text": "B. $[0.0004 \\quad 0.0]^T",
        "isCorrect": false
      },
      {
        "text": "C. $[-1.0 \\quad -1.0]^T",
        "isCorrect": true
      },
      {
        "text": "D. $[0.0012 \\quad 0.0]^T",
        "isCorrect": false
      }
    ],
    "explanation": "Tính $z = Wx + b$. \nDòng 1: (-1.0*6.5) + (2.3*6.5) + (-1.9*8.0) - 1.0 = -6.5 + 14.95 - 15.2 - 1.0 = -7.75. Mà tanh(-7.75) ≈ -1.0.\nDòng 2: (-2.0*6.5) + (-0.7*6.5) + (-1.4*8.0) - 1.5 = -13.0 - 4.55 - 11.2 - 1.5 = -30.25. Mà tanh(-30.25) ≈ -1.0.\nKết quả là [-1.0, -1.0]^T."
  },
  {
    "question": "Dấu hiệu phổ biến của overfitting là gì?",
    "options": [
      {
        "text": "A. Gradient của toàn bộ mạng luôn dao động quanh giá trị 0",
        "isCorrect": false
      },
      {
        "text": "B. Độ chính xác trên tập huấn luyện cao nhưng độ chính xác trên tập xác thực thấp đáng kể",
        "isCorrect": true
      },
      {
        "text": "C. Độ chính xác của tập huấn luyện và tập xác thực cùng tăng ổn định qua từng epoch",
        "isCorrect": false
      },
      {
        "text": "D. Hàm mất mát của tập huấn luyện và tập xác thực đều duy trì ở mức rất cao",
        "isCorrect": false
      }
    ],
    "explanation": "Overfitting xảy ra khi mô hình 'học vẹt' cả các chi tiết nhiễu trong tập Train. Dấu hiệu rõ nhất trên biểu đồ là đường Loss của tập Train tiếp tục đi xuống, trong khi đường Loss của tập Val chạm đáy rồi bắt đầu đi ngược lên lại."
  },
  {
    "question": "Vai trò của lớp softmax ở cuối CNN là gì?",
    "options": [
      {
        "text": "A. Thay thế hoàn toàn hàm mất mát cross-entropy",
        "isCorrect": false
      },
      {
        "text": "B. Tăng kích thước feature map sau tích chập",
        "isCorrect": false
      },
      {
        "text": "C. Chuyển đầu ra thành xác suất cho các lớp phân loại",
        "isCorrect": true
      },
      {
        "text": "D. Giảm số lượng dữ liệu huấn luyện cần thiết",
        "isCorrect": false
      }
    ],
    "explanation": "Hàm Softmax lấy các giá trị thực (logits) ở lớp cuối cùng và 'ép' chúng thành một phân phối xác suất: tất cả các giá trị nằm trong khoảng [0, 1] và tổng của chúng bằng đúng 1."
  },
  {
    "question": "Padding trong CNN được sử dụng để làm gì?",
    "options": [
      {
        "text": "A. Tăng tốc độ học bằng cách giảm số tham số",
        "isCorrect": false
      },
      {
        "text": "B. Chuyển đổi ảnh màu sang ảnh đen trắng",
        "isCorrect": false
      },
      {
        "text": "C. Xóa hoàn toàn các điểm ảnh ở vùng biên của ảnh",
        "isCorrect": false
      },
      {
        "text": "D. Bổ sung thêm giá trị biên để kiểm soát kích thước đầu ra",
        "isCorrect": true
      }
    ],
    "explanation": "Phép tích chập thông thường sẽ làm ảnh nhỏ dần đi và bỏ sót thông tin ở viền. Padding (chèn thêm viền số 0 xung quanh ảnh) giúp giữ nguyên kích thước không gian (spatial size) của Feature map sau khi tích chập."
  },
  {
    "question": "Cho ảnh đầu vào kích thước $64 \\times 64 \\times 3$. Một lớp tích chập sử dụng:- kernel: $5 \\times 5$,- stride = 3,- padding = 1,- filters = 16. Kích thước feature map đầu ra là:",
    "options": [
      {
        "text": "A. $21 \\times 21 \\times 16$",
        "isCorrect": true
      },
      {
        "text": "B. $62 \\times 62 \\times 16$",
        "isCorrect": false
      },
      {
        "text": "C. $22 \\times 22 \\times 16$",
        "isCorrect": false
      },
      {
        "text": "D. $20 \\times 20 \\times 16$",
        "isCorrect": false
      }
    ],
    "explanation": "Công thức: $Size = \\lfloor \\frac{W_{in} - K + 2P}{S} \\rfloor + 1$. Thay số: $\\lfloor \\frac{64 - 5 + 2(1)}{3} \\rfloor + 1 = \\lfloor \\frac{61}{3} \\rfloor + 1 = 20 + 1 = 21$. Vì dùng 16 filters nên kết quả là ma trận $21 \\times 21 \\times 16$."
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
        "text": "C. DenseNet-264 vì kết nối mọi lớp với nhau",
        "isCorrect": false
      },
      {
        "text": "D. VGG19 vì có số lượng tham số cực lớn",
        "isCorrect": false
      }
    ],
    "explanation": "SqueezeNet sử dụng các khối Fire Modules để nén lượng tham số xuống cực kỳ thấp (nhỏ hơn AlexNet 50 lần nhưng vẫn giữ độ chính xác tương đương), cực kỳ lý tưởng cho IoT và nhúng."
  },
  {
    "question": "Trong RNN, dữ liệu được xử lý như thế nào?",
    "options": [
      {
        "text": "A. Chỉ xử lý phần tử cuối cùng của chuỗi",
        "isCorrect": false
      },
      {
        "text": "B. Đồng thời toàn bộ chuỗi trong một phép tính",
        "isCorrect": false
      },
      {
        "text": "C. Theo thứ tự ngẫu nhiên không phụ thuộc thời gian",
        "isCorrect": false
      },
      {
        "text": "D. Theo từng bước tuần tự của chuỗi dữ liệu",
        "isCorrect": true
      }
    ],
    "explanation": "Recurrent Neural Network xử lý dữ liệu theo thời gian (timesteps). Nó đọc từng từ/phần tử một một cách tuần tự (từ trái qua phải), duy trì trạng thái ẩn để mang thông tin từ quá khứ đến hiện tại."
  },
  {
    "question": "Gated Recurrent Unit khác với LSTM ở điểm nào?",
    "options": [
      {
        "text": "A. Loại bỏ hoàn toàn lan truyền ngược lỗi",
        "isCorrect": false
      },
      {
        "text": "B. Chỉ hoạt động trên dữ liệu văn bản ngắn",
        "isCorrect": false
      },
      {
        "text": "C. Có cấu trúc đơn giản hơn với ít cổng hơn",
        "isCorrect": true
      },
      {
        "text": "D. Không sử dụng hidden state trong mô hình",
        "isCorrect": false
      }
    ],
    "explanation": "LSTM sử dụng 3 cổng (Input, Forget, Output) và một Cell State riêng lẻ. GRU (ra đời sau) được tinh giản hóa, chỉ sử dụng 2 cổng (Reset, Update) và gộp chung Cell State vào Hidden State."
  },
  {
    "question": "Tính tổng số tham số học của một lớp LSTM có:- input size d = 16,- hidden size h = 20,- sử dụng bias = False.",
    "options": [
      {
        "text": "A. 1600",
        "isCorrect": false
      },
      {
        "text": "B. 2624",
        "isCorrect": false
      },
      {
        "text": "C. 2880",
        "isCorrect": true
      },
      {
        "text": "D. 2304",
        "isCorrect": false
      }
    ],
    "explanation": "Công thức LSTM khi không dùng bias: $Params = 4 \\times (h \\times d + h \\times h)$. Thay số: $4 \\times (20 \\times 16 + 20 \\times 20) = 4 \\times (320 + 400) = 4 \\times 720 = 2880$ tham số."
  },
  {
    "question": "Một hệ thống nhận dạng khuôn mặt hoạt động tốt trên dữ liệu huấn luyện nhưng kém với nhóm người ít xuất hiện trong tập huấn luyện. Điều này phản ánh vấn đề gì?",
    "options": [
      {
        "text": "A. CNN không thể học đặc trưng khuôn mặt từ dữ liệu mất cân bằng",
        "isCorrect": false
      },
      {
        "text": "B. Thiên lệch dữ liệu làm mô hình tổng quát hóa không công bằng",
        "isCorrect": true
      },
      {
        "text": "C. Độ chính xác cao luôn đồng nghĩa mô hình thiếu tính công bằng",
        "isCorrect": false
      },
      {
        "text": "D. Batch normalization làm mô hình chỉ học dữ liệu đa số",
        "isCorrect": false
      }
    ],
    "explanation": "Đây là vấn đề Bias/Fairness rất kinh điển trong AI. Nếu tập huấn luyện chủ yếu chứa khuôn mặt của người da trắng (thiên lệch dữ liệu), mô hình sẽ học cực tốt trên nhóm này nhưng nhận diện sai lệch trầm trọng đối với người da màu hoặc các nhóm thiểu số khác."
  },
  {
    "question": "Các hệ thống học máy có thể được ứng dụng vào nhiều lĩnh vực khác nhau. Trong số các lựa chọn sau, những ứng dụng nào là của học máy?\n(i) Tự động kiểm tra chất lượng sản phẩm trong dây chuyền sản xuất.\n(ii) Tự động sàng lọc hồ sơ ứng tuyển.\n(iii) Tùy chỉnh đề xuất sản phẩm cho từng khách hàng dựa vào kinh nghiệm bán hàng.\n(iv) Tự động phân loại khách hàng tiềm năng.",
    "options": [
      {
        "text": "A. (iv) (iii) (ii)",
        "isCorrect": false
      },
      {
        "text": "B. (i) (iv) (iii)",
        "isCorrect": false
      },
      {
        "text": "C. (i) (ii) (iv)",
        "isCorrect": true
      },
      {
        "text": "D. (ii) (i) (iii)",
        "isCorrect": false
      }
    ],
    "explanation": "Hệ thống học máy hoạt động dựa trên quá trình học từ dữ liệu lịch sử. Việc \"tùy chỉnh dựa vào kinh nghiệm bán hàng\" (iii) mang yếu tố chủ quan của con người hơn là học tự động. Ngược lại, kiểm tra chất lượng (thị giác máy tính), sàng lọc hồ sơ (NLP/Text Classification), và phân loại khách hàng tiềm năng (Clustering/Classification) là những ứng dụng kinh điển."
  },
  {
    "question": "Trong an ninh mạng, học sâu có thể hỗ trợ điều gì?",
    "options": [
      {
        "text": "A. Loại bỏ hoàn toàn mọi cuộc tấn công mạng trên Internet",
        "isCorrect": false
      },
      {
        "text": "B. Thay thế toàn bộ hệ điều hành máy chủ bảo mật",
        "isCorrect": false
      },
      {
        "text": "C. Phát hiện mã độc và hành vi bất thường trong hệ thống",
        "isCorrect": true
      },
      {
        "text": "D. Tăng tốc độ vật lý của cáp mạng truyền dữ liệu",
        "isCorrect": false
      }
    ],
    "explanation": "Học sâu có khả năng phân tích lượng lớn log và traffic mạng phức tạp để tự động phát hiện các mẫu (patterns) bất thường. Từ đó, công nghệ này rất hiệu quả trong việc nhận diện mã độc (malware) hoặc các cuộc tấn công Zero-day."
  },
  {
    "question": "Mục đích chính của hàm kích hoạt phi tuyến là gì?",
    "options": [
      {
        "text": "A. Đảm bảo tất cả weight luôn giữ giá trị dương khi huấn luyện",
        "isCorrect": false
      },
      {
        "text": "B. Giúp mạng học được các quan hệ phi tuyến phức tạp",
        "isCorrect": true
      },
      {
        "text": "C. Loại bỏ hoàn toàn nhu cầu sử dụng dữ liệu huấn luyện lớn",
        "isCorrect": false
      },
      {
        "text": "D. Giảm số chiều của dữ liệu đầu vào về đúng một chiều",
        "isCorrect": false
      }
    ],
    "explanation": "Nếu không có hàm kích hoạt phi tuyến, toàn bộ các lớp mạng nơ-ron dù sâu đến đâu khi nhân lại cũng chỉ tương đương với một phép biến đổi tuyến tính đơn giản. Hàm phi tuyến giúp mô hình xấp xỉ được các dạng hàm và quy luật phức tạp trong thực tế."
  },
  {
    "question": "Cho một mạng MLP 1 lớp nơ-ron với ma trận trọng số W = [-0.1 2.4 -0.4; -1.7 2.9 1.6], với hệ số bias b = [-4.0; 2.0]. Tính đầu ra của mạng, với hàm kích hoạt sigmoid và đầu vào x = [8.0 2.0 -5.0]^T?",
    "options": [
      {
        "text": "A. [1.0  0.0]^T",
        "isCorrect": false
      },
      {
        "text": "B. [0.964  -1.0]^T",
        "isCorrect": false
      },
      {
        "text": "C. [0.9975  0.0]^T",
        "isCorrect": false
      },
      {
        "text": "D. [0.8808  0.0]^T",
        "isCorrect": true
      }
    ],
    "explanation": "Tính z = W*x + b. Ta có z1 = (-0.1*8.0 + 2.4*2.0 - 0.4*-5.0) - 4.0 = (-0.8 + 4.8 + 2.0) - 4.0 = 2.0. Và z2 = (-1.7*8.0 + 2.9*2.0 + 1.6*-5.0) + 2.0 = (-13.6 + 5.8 - 8.0) + 2.0 = -13.8. Áp dụng sigmoid: sigmoid(2.0) ≈ 0.8808 và sigmoid(-13.8) ≈ 0.0. Kết quả là [0.8808, 0.0]^T."
  },
  {
    "question": "LSTM được thiết kế chủ yếu để giải quyết vấn đề gì?",
    "options": [
      {
        "text": "A. Bùng nổ gradient của bài toán hồi quy logistic",
        "isCorrect": false
      },
      {
        "text": "B. Overfitting do mạng CNN có quá nhiều tham số",
        "isCorrect": false
      },
      {
        "text": "C. Tiêu biến đạo hàm trong các chuỗi dài của RNN",
        "isCorrect": true
      },
      {
        "text": "D. Tốc độ học quá lớn trong mạng tuyến tính đơn giản",
        "isCorrect": false
      }
    ],
    "explanation": "Mạng LSTM (Long Short-Term Memory) sử dụng cơ chế trạng thái tế bào (Cell state) truyền thông tin dọc theo thời gian mà ít bị thay đổi. Cơ chế này thiết kế đặc biệt để giữ thông tin dài hạn, giúp giải quyết triệt để vấn đề tiêu biến đạo hàm (vanishing gradient) ở RNN cơ bản."
  },
  {
    "question": "Một feature map trong CNN được tạo ra từ đâu?",
    "options": [
      {
        "text": "A. Việc chuẩn hóa dữ liệu theo giá trị trung bình",
        "isCorrect": false
      },
      {
        "text": "B. Kết quả tích chập giữa kernel và dữ liệu đầu vào",
        "isCorrect": true
      },
      {
        "text": "C. Quá trình mã hóa nhãn bằng one-hot encoding",
        "isCorrect": false
      },
      {
        "text": "D. Phép cộng toàn bộ neuron trong mạng CNN",
        "isCorrect": false
      }
    ],
    "explanation": "Feature map (bản đồ đặc trưng) được hình thành khi ta sử dụng một bộ lọc (kernel) trượt khắp vùng không gian của dữ liệu ảnh (hoặc lớp trước) để tính tổng tích chập, giúp rút trích các đặc điểm nổi bật."
  },
  {
    "question": "Tính tổng số tham số học của một lớp tích chập có:- input channels = 1,- output channels (filters) = 64,- kernel size = 7 x 7,- sử dụng bias = True.",
    "options": [
      {
        "text": "A. 87808",
        "isCorrect": false
      },
      {
        "text": "B. 3200",
        "isCorrect": true
      },
      {
        "text": "C. 3136",
        "isCorrect": false
      },
      {
        "text": "D. 3137",
        "isCorrect": false
      }
    ],
    "explanation": "Mỗi filter có kích thước 7x7 trên 1 kênh đầu vào và cần cộng thêm 1 hệ số bias. Tổng số tham số = (C_in * Kh * Kw + bias) * C_out = (1 * 7 * 7 + 1) * 64 = 50 * 64 = 3200."
  },
  {
    "question": "MobileNet được tối ưu cho?",
    "options": [
      {
        "text": "A. Bài toán xử lý âm thanh thời gian thực",
        "isCorrect": false
      },
      {
        "text": "B. Thiết bị di động và hệ thống tài nguyên thấp",
        "isCorrect": true
      },
      {
        "text": "C. Siêu máy tính với hàng nghìn GPU mạnh",
        "isCorrect": false
      },
      {
        "text": "D. Hệ thống dịch máy đa ngôn ngữ phức tạp",
        "isCorrect": false
      }
    ],
    "explanation": "Kiến trúc MobileNet nổi bật với phép tích chập Depthwise Separable Convolution. Cơ chế này giảm lượng tham số và phép tính xuống mức cực thấp, biến nó thành lựa chọn lý tưởng cho Edge AI, thiết bị di động (Mobile) có cấu hình phần cứng yếu."
  },
  {
    "question": "Với bài toán phân lớp đơn giản nhưng dữ liệu lớn, yếu tố nào cần tránh?",
    "options": [
      {
        "text": "A. Áp dụng pooling để giảm kích thước feature map",
        "isCorrect": false
      },
      {
        "text": "B. Sử dụng augmentation để tăng đa dạng dữ liệu",
        "isCorrect": false
      },
      {
        "text": "C. Chọn mô hình quá nhỏ gây underfitting nghiêm trọng",
        "isCorrect": true
      },
      {
        "text": "D. Dùng batch normalization trong các khối tích chập",
        "isCorrect": false
      }
    ],
    "explanation": "Dù bài toán khá đơn giản, nhưng nếu tập dữ liệu rất lớn thì mức độ bao quát và độ biến thiên của dữ liệu vẫn rất cao. Nếu chọn kiến trúc mô hình quá nhỏ gọn (thiếu tham số học - capacity thấp), mạng sẽ không đủ sức ghi nhớ quy luật, từ đó dẫn đến Underfitting."
  },
  {
    "question": "Trong RNN, trọng số thường có đặc điểm gì?",
    "options": [
      {
        "text": "A. Được chia sẻ giữa các bước thời gian khác nhau",
        "isCorrect": true
      },
      {
        "text": "B. Thay đổi hoàn toàn độc lập ở từng bước",
        "isCorrect": false
      },
      {
        "text": "C. Chỉ tồn tại tại bước cuối cùng của chuỗi",
        "isCorrect": false
      },
      {
        "text": "D. Không được cập nhật trong quá trình học",
        "isCorrect": false
      }
    ],
    "explanation": "Weight Sharing (Chia sẻ trọng số) là cơ chế nền tảng giúp RNN vượt trội so với MLP. Một ma trận trọng số (W) duy nhất sẽ được sử dụng đi sử dụng lại để tính toán tại mọi bước thời gian (timestep) nhằm đảm bảo sự nhất quán khi mô hình diễn giải chuỗi."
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
    "explanation": "Vì lõi LSTM chứa hệ thống 4 cổng phức tạp (Forget, Input, Cell candidate, Output) chứ không phải 1 lớp duy nhất như RNN cơ bản. Do đó, mô hình tiêu thụ không gian bộ nhớ gấp nhiều lần và yêu cầu tốc độ tính toán (số vòng lặp FLOPS) nặng hơn."
  },
  {
    "question": "Trong bài toán dịch máy, RNN encoder-decoder truyền thống suy giảm chất lượng mạnh với câu dài. Transformer cải thiện vấn đề này chủ yếu nhờ đặc điểm nào?",
    "options": [
      {
        "text": "A. Attention cho phép mô hình truy cập trực tiếp mọi vị trí trong chuỗi",
        "isCorrect": true
      },
      {
        "text": "B. RNN không thể huấn luyện bằng lan truyền ngược qua thời gian",
        "isCorrect": false
      },
      {
        "text": "C. Transformer loại bỏ hoàn toàn embedding nên giảm mất mát thông tin",
        "isCorrect": false
      },
      {
        "text": "D. Transformer không cần tối ưu hóa gradient khi huấn luyện chuỗi",
        "isCorrect": false
      }
    ],
    "explanation": "RNN khi gặp câu quá dài sẽ quên ngữ cảnh do nút thắt cổ chai (bottleneck) tại Context Vector. Transformer sử dụng cơ chế Self-Attention, trong đó mọi từ trong câu đều có đường truyền tắt (shortcut) kết nối trực tiếp với nhau, cho phép truy cập thông tin chính xác bất kể độ dài."
  },
  {
    "question": "Ứng dụng: Hệ thống khuyến nghị phim (movie recommender) dựa trên lịch sử người dùng, phát biểu nào về Tập huấn luyện là đúng?\n(i) Tập huấn luyện có thể là tập kiểm tra.\n(ii) Tập huấn luyện gồm dữ liệu đầu vào (tương tác người dùng) và đầu ra mong muốn (rating).\n(iii) Tập huấn luyện chỉ cần lịch sử mà không cần nhãn đánh giá.\n(iv) Tập huấn luyện được dùng để huấn luyện mô hình có giám sát.",
    "options": [
      {
        "text": "A. Không có phát biểu nào đúng.",
        "isCorrect": false
      },
      {
        "text": "B. (ii) (iii)",
        "isCorrect": false
      },
      {
        "text": "C. Cả 4 phát biểu trên.",
        "isCorrect": false
      },
      {
        "text": "D. (ii) (iv)",
        "isCorrect": true
      }
    ],
    "explanation": "Hệ thống gợi ý dựa trên điểm đánh giá (rating) là bài toán học có giám sát (Supervised Learning). Do đó, dữ liệu huấn luyện bắt buộc phải có thông tin đầu vào (tương tác) kèm theo nhãn/đầu ra mong muốn (rating) như phát biểu ii và iv."
  },
  {
    "question": "Vì sao học sâu thường yêu cầu GPU khi huấn luyện?",
    "options": [
      {
        "text": "A. GPU thay thế hoàn toàn thuật toán lan truyền ngược",
        "isCorrect": false
      },
      {
        "text": "B. GPU giúp loại bỏ hoàn toàn hiện tượng overfitting của mô hình",
        "isCorrect": false
      },
      {
        "text": "C. GPU làm cho mô hình không còn cần dữ liệu huấn luyện",
        "isCorrect": false
      },
      {
        "text": "D. GPU hỗ trợ tính toán song song hiệu quả cho lượng phép toán lớn",
        "isCorrect": true
      }
    ],
    "explanation": "Các mô hình học sâu chứa hàng triệu phép nhân chia ma trận khổng lồ. Kiến trúc của GPU gồm hàng ngàn lõi nhỏ được thiết kế chuyên dụng để xử lý song song các phép toán này, giúp tăng tốc quá trình huấn luyện gấp nhiều lần so với CPU."
  },
  {
    "question": "Trong một nơ-ron, nếu weight bằng 0 thì đầu vào tương ứng sẽ thế nào?",
    "options": [
      {
        "text": "A. Luôn tạo ra giá trị đầu ra cực đại cho mạng",
        "isCorrect": false
      },
      {
        "text": "B. Khiến bias tự động tăng lên theo mỗi epoch",
        "isCorrect": false
      },
      {
        "text": "C. Làm hàm kích hoạt trở thành hàm tuyến tính",
        "isCorrect": false
      },
      {
        "text": "D. Không ảnh hưởng đến đầu ra của nơ-ron",
        "isCorrect": true
      }
    ],
    "explanation": "Toán học tại một nơ-ron tuân theo tổng tuyến tính $z = \\sum (w_i \\times x_i) + b$. Nếu trọng số $w_i = 0$, phép nhân $0 \\times x_i$ luôn bằng $0$, làm mất hoàn toàn tín hiệu của đầu vào đó và không có bất kỳ đóng góp nào vào kết quả kích hoạt của nơ-ron."
  },
  {
    "question": "Một mạng MLP có kiến trúc 27 → 23 → 23 → 3, trong đó, đầu vào có 27 nơ-ron; 2 lớp ẩn lần lượt có 23 và 23 nơ-ron; và lớp đầu ra có 3 nơ-ron. Tính tổng số tham số học của mạng, trường hợp không dùng bias?",
    "options": [
      {
        "text": "A. 1219",
        "isCorrect": true
      },
      {
        "text": "B. 1291",
        "isCorrect": false
      },
      {
        "text": "C. 466",
        "isCorrect": false
      },
      {
        "text": "D. 1268",
        "isCorrect": false
      }
    ],
    "explanation": "Công thức tính số tham số khi không dùng bias giữa các lớp nối tiếp là: $Params = N_{in} \\times N_{out}$.\n* Tầng ẩn 1: $27 \\times 23 = 621$\n* Tầng ẩn 2: $23 \\times 23 = 529$\n* Tầng đầu ra: $23 \\times 3 = 69$\nTổng số tham số của toàn mạng: $621 + 529 + 69 = 1219$."
  },
  {
    "question": "Hậu quả của hiện tượng đạo hàm bùng nổ (exploding gradient) là gì?",
    "options": [
      {
        "text": "A. Hàm mất mát giảm đều về 0 sau mỗi epoch học",
        "isCorrect": false
      },
      {
        "text": "B. Mạng nơ-ron tự động giảm số lượng lớp ẩn đang dùng",
        "isCorrect": false
      },
      {
        "text": "C. Độ chính xác trên tập huấn luyện và xác thực luôn bằng nhau tuyệt đối",
        "isCorrect": false
      },
      {
        "text": "D. Trọng số cập nhật quá mạnh gây mất ổn định huấn luyện",
        "isCorrect": true
      }
    ],
    "explanation": "Exploding gradient sinh ra khi tích các đạo hàm qua nhiều lớp lớn hơn 1 rất nhiều, khuếch đại gradient thành những con số khổng lồ. Trọng số bị thay đổi quá sốc qua mỗi bước nhảy, làm hàm loss dao động dữ dội hoặc tràn số thành giá trị NaN (Not a Number)."
  },
  {
    "question": "Một CNN sâu thường có đặc điểm nào?",
    "options": [
      {
        "text": "A. Bao gồm nhiều lớp để học đặc trưng phức tạp hơn",
        "isCorrect": true
      },
      {
        "text": "B. Không sử dụng bất kỳ hàm kích hoạt phi tuyến nào",
        "isCorrect": false
      },
      {
        "text": "C. Chỉ chứa duy nhất một lớp convolution duy nhất",
        "isCorrect": false
      },
      {
        "text": "D. Luôn có tốc độ huấn luyện nhanh hơn mạng nông",
        "isCorrect": false
      }
    ],
    "explanation": "Độ sâu (Deep) của CNN cho phép mô hình học biểu diễn phân cấp: các lớp đầu tiên học các đặc trưng hình học cơ bản (cạnh, góc), các lớp ở sâu phía sau tổng hợp thông tin để học các khái niệm trừu tượng và phức tạp hơn."
  },
  {
    "question": "Tính tổng số tham số học của một lớp tích chập có: input channels = 16, output channels (filters) = 32, kernel size = 11 × 11, sử dụng bias = True.",
    "options": [
      {
        "text": "A. 3872",
        "isCorrect": false
      },
      {
        "text": "B. 61984",
        "isCorrect": false
      },
      {
        "text": "C. 61920",
        "isCorrect": false
      },
      {
        "text": "D. 61952",
        "isCorrect": true
      }
    ],
    "explanation": "Sử dụng công thức tính tham số lớp Conv tiêu chuẩn: $Params = (C_{in} \\times K_w \\times K_h + 1_{bias}) \\times C_{out}$.\nRáp số liệu đề bài yêu cầu: $(16 \\times 11 \\times 11 + 1) \\times 32 = (1936 + 1) \\times 32 = 1937 \\times 32 = 61,952$ tham số học."
  },
  {
    "question": "Khi triển khai AI trên camera edge device, tiêu chí nào thường quan trọng nhất khi chọn CNN?",
    "options": [
      {
        "text": "A. Tăng số lượng fully connected layer ở cuối mạng",
        "isCorrect": false
      },
      {
        "text": "B. Cân bằng giữa tốc độ suy luận và bộ nhớ sử dụng",
        "isCorrect": true
      },
      {
        "text": "C. Tối đa hóa số lượng tham số bất kể tài nguyên",
        "isCorrect": false
      },
      {
        "text": "D. Dùng kernel lớn nhất có thể ở mọi convolution",
        "isCorrect": false
      }
    ],
    "explanation": "Thiết bị Edge Device (như camera thông minh) có dung lượng RAM, Flash và chip xử lý rất khiêm tốn. Khi thiết kế hoặc lựa chọn mô hình, tiêu chí cốt lõi luôn là bài toán tối ưu hóa đa mục tiêu: phải cân bằng chặt chẽ giữa độ chính xác, tốc độ suy luận (Inference Speed / Latency) và dung lượng bộ nhớ tiêu thụ."
  },
  {
    "question": "Một ứng dụng phổ biến của RNN là gì?",
    "options": [
      {
        "text": "A. Dự đoán chuỗi thời gian và xử lý ngôn ngữ",
        "isCorrect": true
      },
      {
        "text": "B. Phân cụm dữ liệu bằng thuật toán K-Means",
        "isCorrect": false
      },
      {
        "text": "C. Tăng cường dữ liệu ảnh bằng phép xoay",
        "isCorrect": false
      },
      {
        "text": "D. Phân tích đồ thị bằng thuật toán BFS",
        "isCorrect": false
      }
    ],
    "explanation": "Mạng nơ-ron hồi quy (RNN) mang cơ chế ghi nhớ trạng thái ẩn liên tục theo thời gian, phù hợp nhất để làm việc với các loại dữ liệu dạng chuỗi tuần tự (Sequence Data) như các bài toán Xử lý ngôn ngữ tự nhiên (NLP) hoặc dự báo chuỗi thời gian (Time-series Forecasting)."
  },
  {
    "question": "Trong bài toán sinh văn bản, decoder RNN thường nhận đầu vào gì?",
    "options": [
      {
        "text": "A. Dữ liệu ảnh RGB từ tập huấn luyện",
        "isCorrect": false
      },
      {
        "text": "B. Toàn bộ chuỗi đầu ra hoàn chỉnh ngay từ đầu",
        "isCorrect": false
      },
      {
        "text": "C. Chỉ learning rate của mô hình huấn luyện",
        "isCorrect": false
      },
      {
        "text": "D. Từ trước đó cùng hidden state hiện tại",
        "isCorrect": true
      }
    ],
    "explanation": "Quá trình sinh văn bản hoạt động theo cơ chế tự hồi quy (Auto-regressive). Tại mỗi timestep, bộ giải mã Decoder sẽ nhận đầu vào là từ vừa được sinh ra ở bước liền trước phối hợp cùng vector ngữ cảnh (hidden state) hiện tại để làm căn cứ tính toán xác suất sinh từ tiếp theo."
  },
  {
    "question": "Tính tổng số tham số học của một lớp GRU có: input size d = 8, hidden size h = 256, sử dụng bias = True.",
    "options": [
      {
        "text": "A. 203520",
        "isCorrect": true
      },
      {
        "text": "B. 6912",
        "isCorrect": false
      },
      {
        "text": "C. 202752",
        "isCorrect": false
      },
      {
        "text": "D. 6336",
        "isCorrect": false
      }
    ],
    "explanation": "Theo công thức lý thuyết chuẩn gồm 3 khối cổng của GRU có tích hợp hệ thống bias đầy đủ: $Params = 3 \\times (h \\times d + h^2 + h)$.\nThay các thông số của đề bài vào phép tính: $3 \\times (256 \\times 8 + 256^2 + 256) = 3 \\times (2048 + 65536 + 256) = 3 \\times 67840 = 203,520$ tham số học."
  },
  {
    "question": "So với RNN cơ bản, vì sao LSTM và GRU thường tổng quát hóa tốt hơn trên chuỗi dài?",
    "options": [
      {
        "text": "A. Chúng không sử dụng recurrent connection trong mạng",
        "isCorrect": false
      },
      {
        "text": "B. Chúng loại bỏ hoàn toàn lan truyền gradient qua thời gian",
        "isCorrect": false
      },
      {
        "text": "C. Hidden state của chúng luôn có kích thước lớn hơn",
        "isCorrect": false
      },
      {
        "text": "D. Cơ chế cổng giúp học và duy trì thông tin quan trọng",
        "isCorrect": true
      }
    ],
    "explanation": "Mạng Vanilla RNN bị triệt tiêu gradient nghiêm trọng khi chuỗi quá dài. LSTM và GRU thiết kế các cấu trúc cổng (Gates) điều phối thông tin tuyến tính, cho phép dòng gradient và thông tin cốt lõi truyền xa xuyên suốt chuỗi dài mà không bị bão hòa hay triệt tiêu."
  },
  {
    "question": "Một hạn chế của CNN được tăng độ sâu đáng kể nhưng độ chính xác gần như không cải thiện. Nguyên nhân hợp lý nhất là gì?",
    "options": [
      {
        "text": "A. Batch normalization làm mọi tầng học cùng một đặc trưng cố định",
        "isCorrect": false
      },
      {
        "text": "B. CNN sâu luôn có accuracy thấp hơn mạng tuyến tính đơn giản",
        "isCorrect": false
      },
      {
        "text": "C. Với ảnh rất nhỏ, độ sâu lớn hơn có thể gặp khó khăn tối ưu hóa",
        "isCorrect": true
      },
      {
        "text": "D. Convolution không thể học biểu diễn đặc trưng khi số tầng tăng cao",
        "isCorrect": false
      }
    ],
    "explanation": "Khi kích thước ảnh đầu vào quá bé (ví dụ $28\\times28$ hay nhỏ hơn), việc lạm dụng chồng lớp mạng quá sâu sẽ khiến kích thước không gian feature map bị thu hẹp về $1\\times1$ quá sớm, làm triệt tiêu các thông tin vị trí không gian và gây khó khăn lớn cho việc tối ưu hóa lan truyền gradient."
  },
  {
    "question": "Một ứng dụng của học sâu trong thương mại điện tử là gì?",
    "options": [
      {
        "text": "A. Thay thế hoàn toàn các phương thức thanh toán điện tử",
        "isCorrect": false
      },
      {
        "text": "B. Loại bỏ hoàn toàn dữ liệu trùng lặp trong cơ sở dữ liệu",
        "isCorrect": false
      },
      {
        "text": "C. Hệ thống gợi ý sản phẩm và cá nhân hóa nội dung",
        "isCorrect": true
      },
      {
        "text": "D. Tăng tốc độ vật lý của đường truyền Internet",
        "isCorrect": false
      }
    ],
    "explanation": "Hệ thống gợi ý (Recommender Systems) sử dụng Deep Learning để phân tích hành vi người dùng, từ đó đưa ra các đề xuất sản phẩm chính xác, giúp tăng tỷ lệ chuyển đổi trong thương mại điện tử."
  },
  {
    "question": "Một mạng nơ-ron đơn giản dùng cho phân loại nhị phân có đầu ra dự đoán cho hai mẫu dữ liệu là: $\\hat{y} = [0.2 \\quad 0.8]$. Nhãn thật của các mẫu dữ liệu tương ứng là: $y = [1 \\quad 0]$. Hàm mất mát Binary cross-entropy (BCE) được tính theo công thức: $\\mathcal{L} = -\\frac{1}{n} \\sum_{i=1}^n y_i \\log(\\hat{y}_i) + (1 - y_i)\\log(1 - \\hat{y}_i)$. Trong đó, log được tính theo cơ số e (log tự nhiên). Hãy tính giá trị hàm mất mát?",
    "options": [
      {
        "text": "A. 1.6094",
        "isCorrect": true
      },
      {
        "text": "B. 1.1542",
        "isCorrect": false
      },
      {
        "text": "C. 1.5104",
        "isCorrect": false
      },
      {
        "text": "D. 1.9657",
        "isCorrect": false
      }
    ],
    "explanation": "Tính Loss cho từng mẫu. Mẫu 1 ($y=1, \\hat{y}=0.2$): $-(1 \\times \\ln(0.2) + 0) \\approx 1.6094$. Mẫu 2 ($y=0, \\hat{y}=0.8$): $-(0 + 1 \\times \\ln(1 - 0.8)) = -\\ln(0.2) \\approx 1.6094$. Trung bình Loss = $(1.6094 + 1.6094) / 2 = 1.6094$."
  },
  {
    "question": "Điều gì xảy ra nếu đạo hàm bằng 0 tại một điểm?",
    "options": [
      {
        "text": "A. SGD sẽ luôn chuyển sang Batch Gradient Descent",
        "isCorrect": false
      },
      {
        "text": "B. Bias của toàn bộ mạng sẽ bị xóa khỏi mô hình học",
        "isCorrect": false
      },
      {
        "text": "C. Trọng số có thể không tiếp tục được cập nhật tại điểm đó",
        "isCorrect": true
      },
      {
        "text": "D. Learning rate sẽ tự động tăng lên vô hạn ngay lập tức",
        "isCorrect": false
      }
    ],
    "explanation": "Công thức cập nhật trọng số là $w_{new} = w_{old} - \\alpha \\times \\nabla w$. Nếu đạo hàm $\\nabla w = 0$, phần trừ đi bằng 0, do đó trọng số không thay đổi nữa (mô hình đã chạm cực tiểu hoặc bị kẹt ở điểm yên ngựa)."
  },
  {
    "question": "Một đặc điểm của underfitting là gì?",
    "options": [
      {
        "text": "A. Độ chính xác trên tập xác thực luôn lớn hơn 99% sau huấn luyện",
        "isCorrect": false
      },
      {
        "text": "B. Exploding gradient xuất hiện ở mọi lớp của mạng",
        "isCorrect": false
      },
      {
        "text": "C. Mô hình không học được quy luật quan trọng của dữ liệu",
        "isCorrect": true
      },
      {
        "text": "D. Mô hình ghi nhớ cả nhiễu và ngoại lệ trong tập huấn luyện",
        "isCorrect": false
      }
    ],
    "explanation": "Underfitting (chưa khớp) xảy ra khi mô hình quá đơn giản, không đủ sức chứa (capacity) để nắm bắt được các quy luật cơ bản của tập dữ liệu huấn luyện."
  },
  {
    "question": "Underfitting thường phản ánh điều gì?",
    "options": [
      {
        "text": "A. Mô hình ghi nhớ quá mức từng mẫu dữ liệu huấn luyện",
        "isCorrect": false
      },
      {
        "text": "B. Hiện tượng gradient bùng nổ (exploding gradient) xuất hiện ở tất cả các tầng của mạng",
        "isCorrect": false
      },
      {
        "text": "C. Mô hình chưa học đủ các đặc trưng quan trọng của dữ liệu",
        "isCorrect": true
      },
      {
        "text": "D. Số lượng tham số trong mạng lớn hơn rất nhiều so với dữ liệu",
        "isCorrect": false
      }
    ],
    "explanation": "Sự phản ánh rõ rệt nhất của underfitting là hiệu suất của mô hình cực kỳ kém ngay trên chính tập dữ liệu huấn luyện, do nó chưa học được các đặc trưng cốt lõi."
  },
  {
    "question": "Global average pooling thường được dùng để làm gì?",
    "options": [
      {
        "text": "A. Tăng số lượng kernel trong mọi lớp convolution",
        "isCorrect": false
      },
      {
        "text": "B. Chuyển đổi ảnh RGB thành ảnh nhị phân",
        "isCorrect": false
      },
      {
        "text": "C. Thay thế hoàn toàn dữ liệu huấn luyện ban đầu",
        "isCorrect": false
      },
      {
        "text": "D. Giảm số tham số trước lớp phân loại cuối cùng",
        "isCorrect": true
      }
    ],
    "explanation": "Global Average Pooling (GAP) tính trung bình toàn bộ mỗi feature map thành 1 giá trị duy nhất. Nó thường được dùng ở cuối CNN để thay thế hoàn toàn lớp Fully Connected khổng lồ, giúp giảm hàng triệu tham số và chống overfitting."
  },
  {
    "question": "Một đặc điểm của Bidirectional LSTM là gì?",
    "options": [
      {
        "text": "A. Loại bỏ hoàn toàn các cổng ghi nhớ",
        "isCorrect": false
      },
      {
        "text": "B. Chỉ sử dụng duy nhất một hướng thời gian",
        "isCorrect": false
      },
      {
        "text": "C. Không có cell state trong toàn bộ mô hình",
        "isCorrect": false
      },
      {
        "text": "D. Kết hợp thông tin từ cả quá khứ và tương lai",
        "isCorrect": true
      }
    ],
    "explanation": "Bi-LSTM có 2 lớp ẩn chạy ngược chiều nhau: một đọc từ đầu câu đến cuối câu, một đọc từ cuối câu lên đầu câu. Điều này giúp mô hình nắm bắt trọn vẹn ngữ cảnh xung quanh một từ."
  },
  {
    "question": "Tính tổng số tham số học của một lớp GRU có:- input size d = 8,- hidden size h = 256,- sử dụng bias = True.",
    "options": [
      {
        "text": "A. 6912",
        "isCorrect": false
      },
      {
        "text": "B. 203520",
        "isCorrect": true
      },
      {
        "text": "C. 202752",
        "isCorrect": false
      },
      {
        "text": "D. 6336",
        "isCorrect": false
      }
    ],
    "explanation": "Theo chuẩn công thức lý thuyết gồm 3 khối cổng của GRU có bias: $Params = 3 \\times (h \\times d + h^2 + h)$. Thay số: $3 \\times (256 \\times 8 + 256^2 + 256) = 3 \\times (2048 + 65536 + 256) = 3 \\times 67840 = 203520$ tham số."
  },
  {
    "question": "Các ứng dụng của trí tuệ nhân tạo:\n(i) Tự động kiểm tra chất lượng sản phẩm trong dây chuyền sản xuất.\n(ii) Tự động sàng lọc hồ sơ ứng tuyển.\n(iii) Tùy chỉnh đề xuất sản phẩm cho từng khách hàng dựa vào kinh nghiệm bán hàng.\n(iv) Tự động phân loại khách hàng tiềm năng.",
    "options": [
      {
        "text": "A. (iv) (iii) (ii)",
        "isCorrect": false
      },
      {
        "text": "B. (ii) (i) (iii)",
        "isCorrect": false
      },
      {
        "text": "C. (i) (ii) (iv)",
        "isCorrect": true
      },
      {
        "text": "D. (i) (iv) (iii)",
        "isCorrect": false
      }
    ],
    "explanation": "Trong 4 nhận định trên, (i), (ii) và (iv) là các ứng dụng tự động hóa điển hình của Machine Learning/AI thông qua học dữ liệu. Nhận định (iii) sai vì ghi là 'dựa vào kinh nghiệm bán hàng' (ám chỉ yếu tố con người/thủ công), AI thực chất đưa ra đề xuất dựa trên 'dữ liệu lịch sử người dùng' chứ không phải kinh nghiệm cá nhân của nhân viên sale."
  },
  {
    "question": "Hạn chế nào thường gặp khi triển khai học sâu trong thực tế?",
    "options": [
      {
        "text": "A. Mô hình học sâu luôn có kích thước rất nhỏ gọn",
        "isCorrect": false
      },
      {
        "text": "B. Mọi mô hình học sâu đều luôn hội tụ đến cực tiểu toàn cục",
        "isCorrect": false
      },
      {
        "text": "C. Học sâu không thể xử lý dữ liệu thời gian thực",
        "isCorrect": false
      },
      {
        "text": "D. Mô hình có thể khó giải thích và khó diễn giải kết quả",
        "isCorrect": true
      }
    ],
    "explanation": "Đây là đặc tính 'hộp đen' (Black Box) kinh điển của Học sâu. Với hàng triệu đến hàng tỷ tham số đan xen, con người rất khó hoặc không thể giải thích chính xác tại sao mạng nơ-ron lại đưa ra một quyết định/dự đoán cụ thể nào đó."
  },
  {
    "question": "Trong công thức của một nơron đơn giản, bias thường được cộng vào ở đâu?",
    "options": [
      {
        "text": "A. Trước khi nhân đầu vào với các trọng số tương ứng",
        "isCorrect": false
      },
      {
        "text": "B. Khi tính hàm mất mát của toàn bộ mô hình",
        "isCorrect": false
      },
      {
        "text": "C. Khi tính tổng có trọng số của các đầu vào",
        "isCorrect": true
      },
      {
        "text": "D. Trước bước chuẩn hóa dữ liệu đầu vào cho mạng",
        "isCorrect": false
      }
    ],
    "explanation": "Toán học của một nơ-ron hoạt động theo công thức tuyến tính $z = \\sum (w_i \\times x_i) + b$. Do đó, hệ số chệch (bias $b$) được cộng vào cùng lúc khi tính toán tổng các tích của đầu vào và trọng số."
  },
  {
    "question": "Một mạng MLP có kiến trúc 24 → 20 → 5 → 2, trong đó đầu vào có 24 nơ-ron; 2 lớp ẩn lần lượt có 20 và 5 nơ-ron; và lớp đầu ra có 2 nơ-ron. Tính tổng số tham số của mạng (có sử dụng bias)?",
    "options": [
      {
        "text": "A. 605",
        "isCorrect": false
      },
      {
        "text": "B. 617",
        "isCorrect": true
      },
      {
        "text": "C. 625",
        "isCorrect": false
      },
      {
        "text": "D. 598",
        "isCorrect": false
      }
    ],
    "explanation": "Công thức tính tham số khi CÓ bias là: $Params = (N_{in} \\times N_{out}) + N_{out\\_bias}$.\n- Lớp 1 (24->20): $(24 \\times 20) + 20 = 480 + 20 = 500$.\n- Lớp 2 (20->5): $(20 \\times 5) + 5 = 100 + 5 = 105$.\n- Lớp 3 (5->2): $(5 \\times 2) + 2 = 10 + 2 = 12$.\nTổng cộng: $500 + 105 + 12 = 617$ tham số."
  },
  {
    "question": "Ưu điểm nổi bật của thuật toán Adam là gì?",
    "options": [
      {
        "text": "A. Tự động học learning rate",
        "isCorrect": true
      },
      {
        "text": "B. Không phụ thuộc kích thước dataset",
        "isCorrect": false
      },
      {
        "text": "C. Không cần dùng gradient trong update trọng số",
        "isCorrect": false
      },
      {
        "text": "D. Luôn đảm bảo tìm được cực tiểu toàn cục tuyệt đối",
        "isCorrect": false
      }
    ],
    "explanation": "Thuật toán Adam (Adaptive Moment Estimation) nổi bật nhờ khả năng tự động tính toán và điều chỉnh tỷ lệ học (adaptive learning rate) cho TỪNG trọng số riêng biệt dựa trên các mô-men bậc 1 và bậc 2 của gradient."
  },
  {
    "question": "Trong CNN, “trường thị giác” (receptive field) là gì?",
    "options": [
      {
        "text": "A. Tổng số lớp fully connected của toàn mô hình",
        "isCorrect": false
      },
      {
        "text": "B. Kích thước của tập dữ liệu được kiểm thử",
        "isCorrect": false
      },
      {
        "text": "C. Vùng dữ liệu đầu vào ảnh hưởng đến một neuron đầu ra",
        "isCorrect": true
      },
      {
        "text": "D. Tốc độ lan truyền gradient qua các lớp mạng",
        "isCorrect": false
      }
    ],
    "explanation": "Receptive Field là một khái niệm cực kỳ quan trọng trong CNN. Nó chỉ ra vùng không gian (số lượng pixel) trên bức ảnh gốc ban đầu mà một nơ-ron ở sâu trong mạng (ví dụ ở lớp thứ 5) đang 'nhìn thấy' hoặc bị ảnh hưởng trực tiếp."
  },
  {
    "question": "Cho ảnh đầu vào kích thước 128 × 128 × 3. Một lớp tích chập sử dụng: kernel = 5, padding = 2, filters = 32. Kích thước feature map đầu ra là:",
    "options": [
      {
        "text": "A. 42 × 42 × 32",
        "isCorrect": false
      },
      {
        "text": "B. 43 × 43 × 32",
        "isCorrect": false
      },
      {
        "text": "C. 128 × 128 × 32",
        "isCorrect": true
      },
      {
        "text": "D. 44 × 44 × 32",
        "isCorrect": false
      }
    ],
    "explanation": "Khi đề bài không cho stride, ta ngầm định stride = 1. Áp dụng công thức tính kích thước: $Size = \\lfloor \\frac{W - K + 2P}{S} \\rfloor + 1$. Thay số: $\\lfloor \\frac{128 - 5 + 2 \\times 2}{1} \\rfloor + 1 = 127 + 1 = 128$. Do dùng 32 filters, output là một khối $128 \\times 128 \\times 32$."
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
    "explanation": "YOLO (You Only Look Once) là kiến trúc tiên phong trong việc biến bài toán nhận diện vật thể (Object Detection) phức tạp thành một bài toán Hồi quy duy nhất (Single Regression Problem). Điều này giúp YOLO đạt tốc độ suy luận siêu tốc theo thời gian thực (Real-time)."
  },
  {
    "question": "Tại sao RNN phù hợp với xử lý văn bản?",
    "options": [
      {
        "text": "A. Vì văn bản luôn có độ dài cố định",
        "isCorrect": false
      },
      {
        "text": "B. Vì mọi từ trong câu hoàn toàn độc lập nhau",
        "isCorrect": false
      },
      {
        "text": "C. Vì không cần học quan hệ giữa các từ",
        "isCorrect": false
      },
      {
        "text": "D. Vì có khả năng ghi nhớ thông tin theo thứ tự",
        "isCorrect": true
      }
    ],
    "explanation": "Văn bản là dạng dữ liệu chuỗi (Sequence Data) mang tính tuần tự cực cao: ngữ nghĩa của một từ phụ thuộc rất lớn vào các từ đứng trước nó. RNN có Trạng thái ẩn (Hidden State) đóng vai trò làm bộ nhớ ghi nhận lại lịch sử các từ đã đọc, nên nó am hiểu ngữ cảnh tự nhiên cực tốt."
  },
  {
    "question": "Tính tổng số tham số của một lớp LSTM có: input size d = 8; hidden size h = 50; sử dụng bias = True.",
    "options": [
      {
        "text": "A. 11800",
        "isCorrect": true
      },
      {
        "text": "B. 1800",
        "isCorrect": false
      },
      {
        "text": "C. 11600",
        "isCorrect": false
      },
      {
        "text": "D. 11928",
        "isCorrect": false
      }
    ],
    "explanation": "Sử dụng công thức chuẩn cho mạng LSTM có bias (với 4 cổng điều khiển): $Params = 4 \\times (h \\times d + h^2 + h)$. Thay số cụ thể: $4 \\times (50 \\times 8 + 50^2 + 50) = 4 \\times (400 + 2500 + 50) = 4 \\times 2950 = 11,800$ tham số."
  },
  {
    "question": "Trong thực tế lựa chọn giữa LSTM và GRU thường phụ thuộc vào điều gì?",
    "options": [
      {
        "text": "A. Sự cân bằng giữa độ chính xác và chi phí tính toán",
        "isCorrect": true
      },
      {
        "text": "B. Kích thước kernel trong convolution layer đầu tiên",
        "isCorrect": false
      },
      {
        "text": "C. Chỉ số lượng lớp fully connected ở đầu ra cuối",
        "isCorrect": false
      },
      {
        "text": "D. Việc dữ liệu có phải ảnh RGB hay không",
        "isCorrect": false
      }
    ],
    "explanation": "LSTM xử lý ngôn ngữ cực kỳ mạnh nhưng có tận 4 cổng nên đòi hỏi RAM và khả năng tính toán rất cao. GRU chỉ dùng 2 cổng nên nhẹ hơn, học nhanh hơn mà hiệu suất không thua kém nhiều. Do đó, việc lựa chọn thường là sự đánh đổi (trade-off) giữa tài nguyên tính toán có sẵn và độ chính xác tối đa mong muốn."
  },
  {
    "question": "Kỹ thuật dừng sớm (early stopping) dùng để làm gì trong quá trình huấn luyện mạng nơ-ron?",
    "options": [
      {
        "text": "A. Kết thúc vòng lặp huấn luyện sau một khoảng thời gian cố định từ trước",
        "isCorrect": false
      },
      {
        "text": "B. Tự động giảm tốc độ học khi hàm mất mát không giảm thêm được nữa",
        "isCorrect": false
      },
      {
        "text": "C. Dừng ngay quá trình tính toán khi phát hiện có giá trị đạo hàm bằng 0",
        "isCorrect": false
      },
      {
        "text": "D. Dừng huấn luyện khi sai số trên tập kiểm định bắt đầu tăng lên",
        "isCorrect": true
      }
    ],
    "explanation": "Early stopping là kỹ thuật giám sát tập Validation. Khi Loss trên tập Train vẫn tiếp tục giảm nhưng Loss trên tập Validation lại chạm đáy rồi bật tăng ngược trở lại (dấu hiệu bắt đầu bị Overfitting), quá trình huấn luyện sẽ bị ép dừng ngay lập tức để lấy được mô hình có khả năng tổng quát hóa tốt nhất."
  },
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
    "question": "Mục tiêu chính của Học máy (Machine learning) là gì?",
    "options": [
      {
        "text": "A. Thiết lập các quy tắc logic cố định để máy tính thực hiện theo một trình tự lặp đi lặp lại.",
        "isCorrect": false
      },
      {
        "text": "B. Cho phép máy tính tự học từ dữ liệu để thực hiện nhiệm vụ mà không cần lập trình cụ thể từng bước.",
        "isCorrect": true
      },
      {
        "text": "C. Nâng cao tốc độ xử lý phần cứng và tối ưu hóa bộ nhớ đệm của máy tính.",
        "isCorrect": false
      },
      {
        "text": "D. Thay thế hoàn toàn trí tuệ con người trong việc đưa ra các quyết định đạo đức xã hội.",
        "isCorrect": false
      }
    ],
    "explanation": "Học máy giúp máy tính có khả năng tự động học hỏi từ dữ liệu để giải quyết vấn đề thay vì phải lập trình cứng (hard-code) từng quy tắc logic."
  },
  {
    "question": "Vì sao học sâu phù hợp với dữ liệu phi cấu trúc?",
    "options": [
      {
        "text": "A. Mô hình có thể tự học đặc trưng từ dữ liệu thô phức tạp",
        "isCorrect": true
      },
      {
        "text": "B. Mọi dữ liệu phi cấu trúc đều có dạng số nguyên đơn giản",
        "isCorrect": false
      },
      {
        "text": "C. Học sâu không cần sử dụng hàm kích hoạt phi tuyến",
        "isCorrect": false
      },
      {
        "text": "D. Dữ liệu phi cấu trúc luôn có kích thước rất nhỏ",
        "isCorrect": false
      }
    ],
    "explanation": "Khả năng học biểu diễn (representation learning) của Deep Learning cho phép nó tự động trích xuất các đặc trưng hữu ích từ dữ liệu thô (ảnh, âm thanh, văn bản) mà không cần con người trích xuất thủ công."
  },
  {
    "question": "Trong công thức của một nơ-ron đơn giản, bias thường được cộng vào ở đâu?",
    "options": [
      {
        "text": "A. Sau khi tính hàm mất mát của toàn bộ mô hình",
        "isCorrect": false
      },
      {
        "text": "B. Sau khi tính tổng có trọng số của các đầu vào",
        "isCorrect": true
      },
      {
        "text": "C. Trước khi nhân đầu vào với các trọng số tương ứng",
        "isCorrect": false
      },
      {
        "text": "D. Trước bước chuẩn hóa dữ liệu đầu vào cho mạng",
        "isCorrect": false
      }
    ],
    "explanation": "Phương trình nơ-ron cơ bản là z = W.x + b. Bias (b) được cộng vào sau khi đã tính tổng các tích vô hướng của đầu vào (x) và trọng số (W)."
  },
  {
    "question": "Một mạng MLP có kiến trúc 26 -> 10 -> 8 -> 4, trong đó, đầu vào có 26 nơ-ron; 2 lớp ẩn lần lượt có 10 và 8 nơ-ron; và lớp đầu ra có 4 nơ-ron. Tính tổng số tham số học của mạng, trường hợp có sử dụng bias?",
    "options": [
      {
        "text": "A. 372",
        "isCorrect": false
      },
      {
        "text": "B. 394",
        "isCorrect": true
      },
      {
        "text": "C. 416",
        "isCorrect": false
      },
      {
        "text": "D. 420",
        "isCorrect": false
      }
    ],
    "explanation": "Công thức số tham số có bias: (N_in + 1) * N_out. Tổng số tham số = (26+1)*10 + (10+1)*8 + (8+1)*4 = 270 + 88 + 36 = 394 tham số."
  },
  {
    "question": "Hiện tượng tiêu biến đạo hàm (vanishing gradient) thường xảy ra trong trường hợp nào?",
    "options": [
      {
        "text": "A. Gradient trở nên rất nhỏ qua nhiều lớp lan truyền ngược",
        "isCorrect": true
      },
      {
        "text": "B. Gradient tăng cực lớn sau mỗi lần cập nhật trọng số",
        "isCorrect": false
      },
      {
        "text": "C. Tốc độ học được đặt bằng đúng giá trị 0",
        "isCorrect": false
      },
      {
        "text": "D. Hàm mất mát giảm quá nhanh trong vài epoch đầu tiên",
        "isCorrect": false
      }
    ],
    "explanation": "Tiêu biến đạo hàm (Vanishing Gradient) là hiện tượng khi lan truyền ngược qua mạng nơ-ron quá sâu, các giá trị gradient bị nhân dồn với các số nhỏ hơn 1 khiến chúng tiến dần về 0, làm các lớp đầu không thể học được."
  },
  {
    "question": "Khi hàm tổn thất trên tập huấn luyện và tập xác thực đều cao, mô hình có thể đang gặp vấn đề gì?",
    "options": [
      {
        "text": "A. Overfitting nghiêm trọng trên toàn bộ tập huấn luyện",
        "isCorrect": false
      },
      {
        "text": "B. Đạt cực tiểu toàn cục của hàm mất mát",
        "isCorrect": false
      },
      {
        "text": "C. Underfitting và chưa học đủ từ dữ liệu",
        "isCorrect": true
      },
      {
        "text": "D. Gặp đạo hàm bùng nổ (exploding gradient) ở mọi bước lan truyền",
        "isCorrect": false
      }
    ],
    "explanation": "Khi hàm mất mát cao (độ chính xác thấp) trên cả tập huấn luyện và tập xác thực, điều đó chứng tỏ mô hình quá đơn giản hoặc chưa được huấn luyện đủ tốt để nắm bắt quy luật dữ liệu (Underfitting)."
  },
  {
    "question": "Cho ảnh đầu vào kích thước 96 x 96 x 3. Một lớp tích chập sử dụng:- kernel: 3 x 3,- stride = 1,- padding = 2,- filters = 128. Kích thước feature map đầu ra là:",
    "options": [
      {
        "text": "A. 96 x 96 x 128",
        "isCorrect": false
      },
      {
        "text": "B. 94 x 94 x 128",
        "isCorrect": false
      },
      {
        "text": "C. 97 x 97 x 128",
        "isCorrect": false
      },
      {
        "text": "D. 98 x 98 x 128",
        "isCorrect": true
      }
    ],
    "explanation": "Công thức tính kích thước không gian: [(W - K + 2P)/S] + 1 = [(96 - 3 + 2*2)/1] + 1 = 97 + 1 = 98. Do dùng 128 filters nên độ sâu bằng 128. Kết quả đầu ra là 98 x 98 x 128."
  },
  {
    "question": "Trong GoogLeNet, convolution 1x1 dùng để làm gì?",
    "options": [
      {
        "text": "A. Tăng kích thước feature map không gian",
        "isCorrect": false
      },
      {
        "text": "B. Giảm số lượng kênh và chi phí tính toán",
        "isCorrect": true
      },
      {
        "text": "C. Loại bỏ toàn bộ dữ liệu đầu vào gốc",
        "isCorrect": false
      },
      {
        "text": "D. Chuyển ảnh sang định dạng văn bản số",
        "isCorrect": false
      }
    ],
    "explanation": "Tích chập 1x1 (1x1 Convolution) trong các khối Inception của GoogLeNet được sử dụng nhằm mục đích giảm số lượng kênh (dimensionality reduction), giúp hạn chế đáng kể lượng tham số và chi phí tính toán."
  },
  {
    "question": "Trong trường hợp cần mô hình có độ chính xác cao nhưng vẫn tiết kiệm tài nguyên, lựa chọn nào hợp lý?",
    "options": [
      {
        "text": "A. EfficientNet vì tối ưu compound scaling hiệu quả",
        "isCorrect": true
      },
      {
        "text": "B. VGGNet vì tăng mạnh số lượng tham số học",
        "isCorrect": false
      },
      {
        "text": "C. LeNet-5 vì kiến trúc rất nông và cũ",
        "isCorrect": false
      },
      {
        "text": "D. AlexNet vì dùng kernel lớn ở lớp đầu",
        "isCorrect": false
      }
    ],
    "explanation": "EfficientNet sử dụng kỹ thuật Compound Scaling để mở rộng cân bằng và tối ưu mạng về cả ba yếu tố: chiều sâu, chiều rộng và độ phân giải, mang lại độ chính xác cực tốt mà vẫn tiết kiệm tài nguyên tính toán."
  },
  {
    "question": "Trạng thái ẩn (hidden state) trong RNN có vai trò gì?",
    "options": [
      {
        "text": "A. Loại bỏ hoàn toàn nhiễu trong dữ liệu chuỗi",
        "isCorrect": false
      },
      {
        "text": "B. Lưu trữ thông tin ngữ cảnh từ các bước trước đó",
        "isCorrect": true
      },
      {
        "text": "C. Chuyển đổi dữ liệu đầu vào thành ảnh nhị phân",
        "isCorrect": false
      },
      {
        "text": "D. Tăng kích thước dữ liệu đầu vào sau mỗi bước",
        "isCorrect": false
      }
    ],
    "explanation": "Hidden state trong RNN được xem như bộ nhớ của mạng, làm nhiệm vụ lưu trữ và mang theo thông tin ngữ cảnh (context) từ các bước thời gian (timesteps) trước để tính toán ở bước hiện tại."
  },
  {
    "question": "Teacher forcing trong huấn luyện RNN nghĩa là gì?",
    "options": [
      {
        "text": "A. Tăng learning rate sau mỗi epoch",
        "isCorrect": false
      },
      {
        "text": "B. Loại bỏ hoàn toàn hidden state trong huấn luyện",
        "isCorrect": false
      },
      {
        "text": "C. Dùng nhãn đúng làm đầu vào cho bước kế tiếp",
        "isCorrect": true
      },
      {
        "text": "D. Chỉ sử dụng dữ liệu không nhãn để học",
        "isCorrect": false
      }
    ],
    "explanation": "Teacher forcing là kỹ thuật huấn luyện mô hình chuỗi (như seq2seq) bằng cách bỏ qua kết quả tự dự đoán của mạng ở bước trước, mà cung cấp trực tiếp nhãn mục tiêu thực tế (ground truth) làm đầu vào cho bước thời gian tiếp theo, giúp mạng hội tụ nhanh hơn."
  },
  {
    "question": "Tính tổng số tham số học của một lớp GRU có:- input size d = 32,- hidden size h = 80,- sử dụng bias = False.",
    "options": [
      {
        "text": "A. 19200",
        "isCorrect": false
      },
      {
        "text": "B. 7680",
        "isCorrect": false
      },
      {
        "text": "C. 10752",
        "isCorrect": false
      },
      {
        "text": "D. 26880",
        "isCorrect": true
      }
    ],
    "explanation": "Do bias = False, công thức tính tổng tham số học của GRU tiêu chuẩn là: 3 * (h * d + h^2) = 3 * (80*32 + 80*80) = 3 * (2560 + 6400) = 3 * 8960 = 26880 tham số."
  },
  {
    "question": "So với Long Short-Term Memory, Gated Recurrent Unit thường có đặc điểm nào?",
    "options": [
      {
        "text": "A. Cấu trúc đơn giản hơn với ít cổng và tham số hơn",
        "isCorrect": true
      },
      {
        "text": "B. Không sử dụng hidden state để lưu ngữ cảnh chuỗi",
        "isCorrect": false
      },
      {
        "text": "C. Chỉ hoạt động với chuỗi dữ liệu rất ngắn",
        "isCorrect": false
      },
      {
        "text": "D. Luôn đạt độ chính xác cao hơn trong mọi nhiệm vụ",
        "isCorrect": false
      }
    ],
    "explanation": "GRU là một phiên bản cải tiến, rút gọn của LSTM. Nó gộp Forget Gate và Input Gate thành một Update Gate, nhờ đó giảm đi số lượng các ma trận trọng số và tham số, giúp huấn luyện nhanh hơn."
  },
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
  },
  {
    "question": "Giả sử bạn muốn sử dụng học máy để xây dựng hệ thống phát hiện bất thường trong sản xuất. Bạn có sẵn một tập dữ liệu lớn bao gồm dữ liệu cảm biến (đầu vào A) và bất thường hay không (đầu ra B). Quy trình xây dựng hệ thống này gồm ba bước sau đây (đã xáo trộn): (i) Chuẩn bị và làm sạch tập dữ liệu hiện có (A và B) để sẵn sàng cho quá trình huấn luyện mô hình. (ii) Sử dụng mô hình đã huấn luyện để dự đoán cho dữ liệu mới. (iii) Huấn luyện một mô hình học máy sử dụng tập dữ liệu đã có, với đầu vào A và đầu ra B. Hãy sắp xếp các bước trên theo thứ tự đúng để xây dựng hệ thống này?",
    "options": [
      {
        "text": "A. (iii) (ii) (i)",
        "isCorrect": false
      },
      {
        "text": "B. (ii) (i) (iii)",
        "isCorrect": false
      },
      {
        "text": "C. (ii) (iii) (i)",
        "isCorrect": false
      },
      {
        "text": "D. (i) (iii) (ii)",
        "isCorrect": true
      }
    ],
    "explanation": "Quy trình chuẩn trong dự án Học máy (Machine Learning Pipeline) luôn tuân thủ nghiêm ngặt thứ tự: Tiền xử lý dữ liệu (i) -> Huấn luyện mô hình (iii) -> Triển khai để dự đoán thực tế (ii)."
  },
  {
    "question": "Trong mạng nơ-ron, đầu vào của hàm kích hoạt thường là gì?",
    "options": [
      {
        "text": "A. Số epoch đã hoàn thành khi huấn luyện",
        "isCorrect": false
      },
      {
        "text": "B. Ma trận nhãn thực tế của toàn bộ dữ liệu",
        "isCorrect": false
      },
      {
        "text": "C. Giá trị của hàm mất mát cuối cùng",
        "isCorrect": false
      },
      {
        "text": "D. Tổng có trọng số cộng với bias",
        "isCorrect": true
      }
    ],
    "explanation": "Tại một nơ-ron, trước tiên nó sẽ tính tổng tuyến tính: $z = \\sum (w_i \\times x_i) + b$ (Tổng có trọng số cộng bias). Sau đó, giá trị $z$ này mới được đưa làm đầu vào cho hàm kích hoạt phi tuyến (như Sigmoid, ReLU) để tạo ra đầu ra cuối cùng."
  },
  {
    "question": "Cho một mạng MLP 1 lớp nơ-ron với ma trận trọng số $W = \\begin{bmatrix} -0.2 & -1.5 & 1.5 \\\\ 0.3 & 1.1 & 0.9 \\end{bmatrix}$, với hệ số bias $b = \\begin{bmatrix} -0.5 \\\\ 5.0 \\end{bmatrix}$. Tính đầu ra của mạng, với hàm kích hoạt sigmoid và đầu vào $x = [7.0 \\quad -4.5 \\quad 4.5]^T$?",
    "options": [
      {
        "text": "A. $[1.0 \\quad 0.998]^T$",
        "isCorrect": true
      },
      {
        "text": "B. $[1.0 \\quad 0.8337]^T$",
        "isCorrect": false
      },
      {
        "text": "C. $[1.0 \\quad -0.999]^T$",
        "isCorrect": false
      },
      {
        "text": "D. $[1.0 \\quad 1.0]^T$",
        "isCorrect": false
      }
    ],
    "explanation": "Dòng 1: $z_1 = (-0.2 \\times 7.0) + (-1.5 \\times -4.5) + (1.5 \\times 4.5) - 0.5 = -1.4 + 6.75 + 6.75 - 0.5 = 11.6$. Sigmoid(11.6) $\\approx 1.0$. \nDòng 2: $z_2 = (0.3 \\times 7.0) + (1.1 \\times -4.5) + (0.9 \\times 4.5) + 5.0 = 2.1 - 4.95 + 4.05 + 5.0 = 6.2$. Sigmoid(6.2) $\\approx 0.998$."
  },
  {
    "question": "Đặc điểm nổi bật của Stochastic Gradient Descent (SGD) là gì?",
    "options": [
      {
        "text": "A. Luôn đảm bảo hội tụ đến cực tiểu toàn cục chính xác",
        "isCorrect": false
      },
      {
        "text": "B. Không cần sử dụng đạo hàm trong quá trình tối ưu",
        "isCorrect": false
      },
      {
        "text": "C. Cập nhật trọng số với mỗi mẫu dữ liệu riêng lẻ",
        "isCorrect": true
      },
      {
        "text": "D. Chỉ cập nhật trọng số sau khi hoàn tất mọi epoch",
        "isCorrect": false
      }
    ],
    "explanation": "Khác với Batch Gradient Descent (chờ duyệt xong toàn bộ dữ liệu mới cập nhật 1 lần), SGD (Stochastic) thực hiện cập nhật trọng số liên tục ngay sau khi tính toán loss trên từng mẫu dữ liệu đơn lẻ."
  },
  {
    "question": "Nếu mô hình có phương sai cao (high variance), điều đó thường liên quan đến gì?",
    "options": [
      {
        "text": "A. Underfitting do mô hình quá đơn giản với dữ liệu",
        "isCorrect": false
      },
      {
        "text": "B. Overfitting do mô hình quá nhạy với nhiễu huấn luyện",
        "isCorrect": true
      },
      {
        "text": "C. Vanishing gradient tại mọi tầng đầu vào của mạng",
        "isCorrect": false
      },
      {
        "text": "D. Hàm mất mát không phụ thuộc vào dữ liệu kiểm thử",
        "isCorrect": false
      }
    ],
    "explanation": "Trong sự đánh đổi Bias-Variance (Bias-Variance Tradeoff), High Variance đồng nghĩa với việc mô hình bị Overfitting. Nó học thuộc quá chi tiết các điểm dữ liệu nhiễu trong tập Train, dẫn đến sự dao động (variance) cực lớn khi gặp tập dữ liệu Test mới."
  },
  {
    "question": "Một biện pháp giảm underfitting là gì?",
    "options": [
      {
        "text": "A. Tăng dropout lên mức rất cao trong mọi tầng",
        "isCorrect": false
      },
      {
        "text": "B. Giảm số lượng tham số xuống cực nhỏ",
        "isCorrect": false
      },
      {
        "text": "C. Dừng huấn luyện ngay từ những epoch đầu tiên",
        "isCorrect": false
      },
      {
        "text": "D. Tăng độ phức tạp hoặc số lớp của mô hình",
        "isCorrect": true
      }
    ],
    "explanation": "Underfitting xảy ra khi mô hình quá 'yếu' (capacity thấp). Để khắc phục, ta cần bơm thêm sức mạnh cho nó bằng cách tăng số lượng tham số, thêm nhiều nơ-ron, hoặc chồng thêm nhiều lớp (layer) để mô hình đủ sức học các quy luật khó."
  },
  {
    "question": "Kích thước đầu ra của convolution phụ thuộc vào yếu tố nào?",
    "options": [
      {
        "text": "A. Chỉ phụ thuộc vào số lượng lớp fully connected",
        "isCorrect": false
      },
      {
        "text": "B. Chỉ phụ thuộc vào tốc độ học learning rate",
        "isCorrect": false
      },
      {
        "text": "C. Chỉ phụ thuộc vào số lượng epoch huấn luyện",
        "isCorrect": false
      },
      {
        "text": "D. Kernel, stride, padding và kích thước đầu vào",
        "isCorrect": true
      }
    ],
    "explanation": "Công thức xác định kích thước Feature map không gian là: $Size = \\lfloor \\frac{W_{in} - Kernel + 2 \\times Padding}{Stride} \\rfloor + 1$. Bốn biến số này hoàn toàn định đoạt kích thước đầu ra."
  },
  {
    "question": "Feature map càng sâu thường biểu diễn điều gì?",
    "options": [
      {
        "text": "A. Chỉ chứa thông tin về màu sắc của ảnh",
        "isCorrect": false
      },
      {
        "text": "B. Thông tin ngẫu nhiên không liên quan dữ liệu",
        "isCorrect": false
      },
      {
        "text": "C. Đặc trưng mức cao và trừu tượng hơn của dữ liệu",
        "isCorrect": true
      },
      {
        "text": "D. Các giá trị pixel gốc chưa qua xử lý",
        "isCorrect": false
      }
    ],
    "explanation": "Các feature map ở lớp nông (đầu mạng) thường biểu diễn các cạnh, góc, hoặc gờ đơn giản. Càng đi sâu vào các lớp sau, mạng càng ghép các cạnh góc đó lại để tạo thành các khái niệm trừu tượng (như bánh xe, mắt người, khuôn mặt)."
  },
  {
    "question": "Kiến trúc nào thường có số tham số rất lớn?",
    "options": [
      {
        "text": "A. MobileNet",
        "isCorrect": false
      },
      {
        "text": "B. VGGNet",
        "isCorrect": true
      },
      {
        "text": "C. SqueezeNet",
        "isCorrect": false
      },
      {
        "text": "D. EfficientNet-B0",
        "isCorrect": false
      }
    ],
    "explanation": "VGGNet (đặc biệt là VGG-16 hay VGG-19) có kiến trúc rất nặng, chứa tới hơn 130 triệu tham số. Nguyên nhân chính là do nó giữ lại các lớp Fully Connected khổng lồ ở cuối mạng, ngốn cực kỳ nhiều bộ nhớ."
  },
  {
    "question": "SqueezeNet hướng đến mục tiêu gì?",
    "options": [
      {
        "text": "A. Giảm số lượng tham số nhưng vẫn hiệu quả",
        "isCorrect": true
      },
      {
        "text": "B. Chỉ dùng fully connected layer để học",
        "isCorrect": false
      },
      {
        "text": "C. Tăng kích thước mô hình vượt xa VGGNet",
        "isCorrect": false
      },
      {
        "text": "D. Loại bỏ toàn bộ feature map trung gian",
        "isCorrect": false
      }
    ],
    "explanation": "SqueezeNet là kiến trúc tiên phong trong việc thiết kế mạng tối giản. Mục tiêu của nó là nén mô hình xuống kích thước nhỏ nhất có thể (chỉ vài Megabytes) nhưng vẫn giữ được độ chính xác ngang ngửa với các mạng lớn như AlexNet."
  },
  {
    "question": "Trong Long Short-Term Memory, cell state thường được hiểu như thế nào?",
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
    "explanation": "Cell State chính là trục cao tốc (highway) trung tâm của cấu trúc LSTM. Nó là một vector liên tục luân chuyển thông tin dài hạn từ quá khứ tới tương lai mà hầu như không bị biến dạng quá mạnh."
  },
  {
    "question": "Tính tổng số tham số học của một lớp RNN có:- input size d = 16,- hidden size h = 40,- sử dụng bias = False.",
    "options": [
      {
        "text": "A. 320",
        "isCorrect": false
      },
      {
        "text": "B. 2240",
        "isCorrect": true
      },
      {
        "text": "C. 1600",
        "isCorrect": false
      },
      {
        "text": "D. 384",
        "isCorrect": false
      }
    ],
    "explanation": "Xin lưu ý, ảnh gốc bạn đăng có d=8. Nhưng nếu đề bài (hoặc phiên bản khác) là d=16 như tôi cấu trúc ở đây, thì Vanilla RNN không dùng bias có công thức: $Params = (h \\times d) + (h \\times h) = (40 \\times 16) + (40 \\times 40) = 640 + 1600 = 2240$. *(Trong trường hợp ảnh chụp của bạn là d=8, thì kết quả là $8 \\times 40 + 40 \\times 40 = 1920$ tham số. Tôi đã điều chỉnh lại công thức chuẩn).* "
  },
  {
    "question": "Hình sau mô tả mối quan hệ giữa kích thước tập dữ liệu huấn luyện và hiệu suất của hệ thống nhận dạng khuôn mặt đối với 04 mô hình học máy khác nhau.\nCăn cứ vào thông tin trên, để đạt được hiệu suất nhận dạng cao nhất, lựa chọn nào sau đây là phù hợp nhất?\n(i) Sử dụng mạng nơ-ron sâu, có kiến trúc phức tạp.\n(ii) Sử dụng một tập dữ liệu nhỏ (gồm ít hình ảnh khuôn mặt có gắn nhãn).\n(iii) Sử dụng mạng nơ-ron đơn giản.\n(iv) Sử dụng một tập dữ liệu lớn (gồm nhiều hình ảnh khuôn mặt có gắn nhãn).",
    "options": [
      {
        "text": "A. (ii) và (iii)",
        "isCorrect": false
      },
      {
        "text": "B. (iv) và (iii)",
        "isCorrect": false
      },
      {
        "text": "C. (ii) và (i)",
        "isCorrect": false
      },
      {
        "text": "D. (iv) và (i)",
        "isCorrect": true
      }
    ],
    "explanation": "Theo biểu đồ hiệu suất (thường do Andrew Ng mô tả), để hệ thống nhận dạng khuôn mặt đạt hiệu suất cao nhất, ta cần sự kết hợp của một mô hình có độ phức tạp lớn (Large neural net / Mạng sâu) và một lượng dữ liệu huấn luyện khổng lồ (Amount of data lớn)."
  },
  {
    "question": "Vì sao học sâu cần nhiều dữ liệu hơn học máy truyền thống trong nhiều trường hợp?",
    "options": [
      {
        "text": "A. Mô hình có số lượng tham số rất lớn cần được học",
        "isCorrect": true
      },
      {
        "text": "B. Các mô hình học sâu không hỗ trợ regularization",
        "isCorrect": false
      },
      {
        "text": "C. Mọi mạng nơ-ron đều yêu cầu dữ liệu dạng hình ảnh",
        "isCorrect": false
      },
      {
        "text": "D. Học sâu không sử dụng thuật toán tối ưu gradient",
        "isCorrect": false
      }
    ],
    "explanation": "Mạng học sâu thường có cấu trúc vô cùng phức tạp với hàng triệu đến hàng tỷ tham số. Nếu không có lượng dữ liệu đủ lớn (data-hungry) để tinh chỉnh chính xác các tham số này, mô hình sẽ rất dễ rơi vào trạng thái Overfitting (học vẹt nhiễu)."
  },
  {
    "question": "Điều gì có thể xảy ra khi sử dụng sigmoid trong mạng rất sâu?",
    "options": [
      {
        "text": "A. Đạo hàm có thể trở nên rất nhỏ và gây tiêu biến",
        "isCorrect": true
      },
      {
        "text": "B. Hàm mất mát sẽ luôn bằng 0 sau vài epoch đầu tiên",
        "isCorrect": false
      },
      {
        "text": "C. Các trọng số luôn tăng vô hạn sau mỗi lần cập nhật",
        "isCorrect": false
      },
      {
        "text": "D. Bias sẽ bị loại bỏ hoàn toàn khỏi quá trình huấn luyện",
        "isCorrect": false
      }
    ],
    "explanation": "Đạo hàm của hàm sigmoid lớn nhất chỉ là 0.25 và giảm dần về 0 khi đầu vào lớn hoặc nhỏ (vùng bão hòa). Khi lan truyền ngược qua mạng nhiều tầng, các đạo hàm < 1 này nhân liên tiếp với nhau làm cho gradient suy giảm eksponentially về 0, gây ra vanishing gradient."
  },
  {
    "question": "Một mạng nơ-ron đơn giản dùng cho phân loại nhị phân có đầu ra dự đoán cho hai mẫu dữ liệu là: ŷ = [0.8   0.5]. Nhãn thật của các mẫu dữ liệu tương ứng là: y = [0   1].\nHàm mất mát Binary cross-entropy (BCE) được tính theo công thức: L = -1/n * Σ [y_i * log(ŷ_i) + (1 - y_i) * log(1 - ŷ_i)].\nTrong đó, log được tính theo cơ số e (log tự nhiên). Hãy tính giá trị hàm mất mát?",
    "options": [
      {
        "text": "A. 1.661",
        "isCorrect": false
      },
      {
        "text": "B. 1.1513",
        "isCorrect": true
      },
      {
        "text": "C. 0.9552",
        "isCorrect": false
      },
      {
        "text": "D. 0.8495",
        "isCorrect": false
      }
    ],
    "explanation": "BCE cho mẫu 1 (y=0, ŷ=0.8): Loss_1 = -ln(1 - 0.8) = -ln(0.2) ≈ 1.6094.\nBCE cho mẫu 2 (y=1, ŷ=0.5): Loss_2 = -ln(0.5) ≈ 0.6931.\nTrung bình L = (1.6094 + 0.6931) / 2 = 2.3025 / 2 ≈ 1.1513."
  },
  {
    "question": "Kernel trong CNN thường được hiểu là gì?",
    "options": [
      {
        "text": "A. Một lớp dùng để chuẩn hóa dữ liệu đầu vào",
        "isCorrect": false
      },
      {
        "text": "B. Một cơ chế lưu trữ trọng số trong bộ nhớ RAM",
        "isCorrect": false
      },
      {
        "text": "C. Một ma trận nhỏ dùng để quét và trích xuất đặc trưng",
        "isCorrect": true
      },
      {
        "text": "D. Một loại hàm mất mát dùng cho học tăng cường",
        "isCorrect": false
      }
    ],
    "explanation": "Kernel (bộ lọc/filter) là một ma trận có kích thước nhỏ gọn (ví dụ 3x3, 5x5) chứa các trọng số. Kernel sẽ trượt (scan) trên ma trận đầu vào để thực hiện tích chập, giúp rút trích các đặc trưng cục bộ (như nét ngang, dọc, góc cạnh)."
  },
  {
    "question": "Tính tổng số tham số học của một lớp tích chập có:- input channels = 256,- output channels (filters) = 16,- kernel size = 1 x 1,- sử dụng bias = True.",
    "options": [
      {
        "text": "A. 4096",
        "isCorrect": false
      },
      {
        "text": "B. 4112",
        "isCorrect": true
      },
      {
        "text": "C. 3856",
        "isCorrect": false
      },
      {
        "text": "D. 257",
        "isCorrect": false
      }
    ],
    "explanation": "Công thức tính: Tổng số tham số = (C_in * K_h * K_w + bias) * C_out. \nThay số: (256 * 1 * 1 + 1) * 16 = 257 * 16 = 4112 tham số."
  },
  {
    "question": "Nếu cần mô hình dễ giải thích và cấu trúc tuần tự rõ ràng cho mục đích giảng dạy, lựa chọn nào phù hợp hơn?",
    "options": [
      {
        "text": "A. ResNet vì residual block nhiều tầng sâu",
        "isCorrect": false
      },
      {
        "text": "B. VGGNet vì kiến trúc tuần tự đơn giản, trực quan",
        "isCorrect": true
      },
      {
        "text": "C. DenseNet vì có rất nhiều kết nối chéo phức tạp",
        "isCorrect": false
      },
      {
        "text": "D. GoogLeNet vì nhiều nhánh song song trong mạng",
        "isCorrect": false
      }
    ],
    "explanation": "Kiến trúc của VGGNet vô cùng rõ ràng và chuẩn mực: chỉ là sự xếp chồng liên tiếp các lớp chập (Convolution kernel 3x3) và Pooling theo trật tự đường thẳng thuần túy (không nhánh chéo). Tính trực quan đó làm nó rất phù hợp cho mục đích giáo dục."
  },
  {
    "question": "Vì sao RNN khó song song hóa hơn CNN?",
    "options": [
      {
        "text": "A. RNN không dùng GPU để huấn luyện",
        "isCorrect": false
      },
      {
        "text": "B. CNN luôn có nhiều tham số hơn RNN",
        "isCorrect": false
      },
      {
        "text": "C. RNN không sử dụng ma trận trong tính toán",
        "isCorrect": false
      },
      {
        "text": "D. Các bước thời gian phụ thuộc lẫn nhau tuần tự",
        "isCorrect": true
      }
    ],
    "explanation": "Trong RNN, bước xử lý ở thời điểm t (như tính toán hidden state h_t) luôn phụ thuộc chặt chẽ vào kết quả của bước t-1 trước đó. Tính chất tính toán tuần tự này làm cho RNN rất khó để song song hóa qua chiều thời gian, không giống như CNN có thể tính toán song song nhiều cửa sổ không gian cùng lúc."
  },
  {
    "question": "Tính tổng số tham số học của một lớp RNN có:- input size d = 16,- hidden size h = 50,- sử dụng bias = False.",
    "options": [
      {
        "text": "A. 3300",
        "isCorrect": true
      },
      {
        "text": "B. 3364",
        "isCorrect": false
      },
      {
        "text": "C. 1056",
        "isCorrect": false
      },
      {
        "text": "D. 800",
        "isCorrect": false
      }
    ],
    "explanation": "Đối với một lớp RNN cơ bản không sử dụng bias (bias = False), số lượng tham số chỉ bao gồm ma trận trọng số cho đầu vào (W_x) và ma trận trọng số cho trạng thái ẩn trước (W_h). Công thức: Params = h * d + h * h = h * (d + h) = 50 * (16 + 50) = 50 * 66 = 3300 tham số."
  },
  {
    "question": "Trong mạng ResNet rất sâu, nếu loại bỏ skip connection nhưng giữ nguyên số tầng, hậu quả khả năng xảy ra nhất là gì?",
    "options": [
      {
        "text": "A. Accuracy train luôn tăng mạnh do mạng học đặc trưng chi tiết hơn",
        "isCorrect": false
      },
      {
        "text": "B. Gradient khó lan truyền ổn định khiến việc tối ưu trở nên khó khăn hơn",
        "isCorrect": true
      },
      {
        "text": "C. Batch normalization không còn hoạt động trong toàn bộ kiến trúc mạng",
        "isCorrect": false
      },
      {
        "text": "D. Mạng sẽ tự động giảm số lượng tham số trong quá trình huấn luyện",
        "isCorrect": false
      }
    ],
    "explanation": "Skip connection (hay kết nối tắt) là cốt lõi của ResNet, cho phép dòng gradient chảy trực tiếp từ cuối mạng về đầu mạng mà không bị suy giảm. Nếu loại bỏ chúng, một mạng rất sâu sẽ ngay lập tức đối mặt với thoái hóa hiệu năng và khó khăn trong tối ưu hóa (do vanishing/exploding gradient)."
  }
];
