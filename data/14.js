if (!window.thuVienDe) window.thuVienDe = {};

window.thuVienDe[14] = [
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
    "question": "Nếu trọng số (weight) có giá trị tuyệt đối quá lớn, mô hình có thể gặp vấn đề gì?",
    "options": [
      {
        "text": "A. Đầu ra dễ bão hòa và học kém hiệu quả hơn",
        "isCorrect": true
      },
      {
        "text": "B. Hàm kích hoạt ReLU sẽ luôn cho đầu ra âm",
        "isCorrect": false
      },
      {
        "text": "C. Mạng sẽ không còn cần dữ liệu để huấn luyện",
        "isCorrect": false
      },
      {
        "text": "D. Bias sẽ tự động trở thành giá trị bằng không",
        "isCorrect": false
      }
    ],
    "explanation": "Khi trọng số quá lớn, giá trị tổng $z = Wx + b$ sẽ bị đẩy lên rất cao hoặc kéo xuống rất thấp. Khi đi qua các hàm kích hoạt như Sigmoid hoặc Tanh, giá trị này sẽ rơi vào vùng 'bão hòa' (saturation) – nơi đường cong nằm ngang và đạo hàm gần bằng 0, dẫn đến hiện tượng Vanishing Gradient khiến mạng không thể cập nhật trọng số."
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
    "question": "Một cách giảm overfitting là gì?",
    "options": [
      {
        "text": "A. Loại bỏ hoàn toàn hàm phạt phi tuyến khỏi mạng",
        "isCorrect": false
      },
      {
        "text": "B. Giảm kích thước dữ liệu kiểm thử xuống rất nhỏ",
        "isCorrect": false
      },
      {
        "text": "C. Tăng mạnh số epoch mà không dùng regularization",
        "isCorrect": false
      },
      {
        "text": "D. Thu thập thêm dữ liệu huấn luyện đa dạng hơn",
        "isCorrect": true
      }
    ],
    "explanation": "Dữ liệu càng lớn và đa dạng, mô hình càng khó 'học vẹt' và buộc phải tìm ra những đặc trưng chung, tổng quát nhất (Generalization). Đây là cách cốt lõi và bền vững nhất để chống Overfitting bên cạnh các kỹ thuật như Dropout hay Regularization."
  },
  {
    "question": "Batch normalization có tác dụng chính gì?",
    "options": [
      {
        "text": "A. Tăng kích thước kernel ở mọi lớp tích chập",
        "isCorrect": false
      },
      {
        "text": "B. Giúp quá trình huấn luyện ổn định và nhanh hơn",
        "isCorrect": true
      },
      {
        "text": "C. Chuyển đổi CNN thành mạng hồi quy tuyến tính",
        "isCorrect": false
      },
      {
        "text": "D. Loại bỏ hoàn toàn nhu cầu dùng dữ liệu huấn luyện",
        "isCorrect": false
      }
    ],
    "explanation": "Bằng cách chuẩn hóa dữ liệu đầu ra của các tầng ẩn (đưa trung bình về 0, phương sai về 1), Batch Normalization hạn chế sự thay đổi phân phối nội bộ (Internal Covariate Shift), giữ tín hiệu không bị quá lớn hay quá nhỏ, giúp luồng gradient trơn tru và đẩy nhanh tốc độ hội tụ."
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
    "question": "MobileNet phù hợp với ứng dụng nào?",
    "options": [
      {
        "text": "A. Hệ thống phân tích dữ liệu thiên văn lớn",
        "isCorrect": false
      },
      {
        "text": "B. Máy chủ GPU hiệu năng cực cao chuyên dụng",
        "isCorrect": false
      },
      {
        "text": "C. Mô hình dịch tự động quy mô hàng tỷ tham số",
        "isCorrect": false
      },
      {
        "text": "D. Ứng dụng AI chạy trực tiếp trên điện thoại",
        "isCorrect": true
      }
    ],
    "explanation": "MobileNet tối ưu hóa mạng CNN cực kỳ nhỏ gọn bằng kỹ thuật Depthwise Separable Convolution. Thiết kế này hi sinh một chút xíu độ chính xác để đổi lấy tốc độ và tiết kiệm RAM tối đa, lý tưởng cho Edge Computing (điện thoại thông minh, camera IoT)."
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
    "explanation": "DenseNet (Densely Connected Convolutional Networks) kết nối mỗi layer với MỌI layer đứng trước nó bằng phép nối (Concatenation). Cấu trúc này tối đa hóa luồng truyền tải thông tin và gradient đi xuyên suốt mạng, giúp giải quyết triệt để Vanishing Gradient."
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
        "text": "C. Hidden state luôn tăng vô hạn sau mỗi bước",
        "isCorrect": false
      },
      {
        "text": "D. Khó duy trì thông tin từ các bước rất xa",
        "isCorrect": true
      }
    ],
    "explanation": "Đây là hiện tượng Vanishing Gradient (Đạo hàm tiêu biến). Việc nhân một ma trận trọng số qua hàng chục bước thời gian sẽ khiến tín hiệu đạo hàm tụt dần về 0. RNN sẽ bị 'mất trí nhớ' với các từ xuất hiện ở phần đầu của một câu văn dài."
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
    "question": "Update gate trong Gated Recurrent Unit dùng để làm gì?",
    "options": [
      {
        "text": "A. Tạo thêm hidden state mới cho toàn mạng",
        "isCorrect": false
      },
      {
        "text": "B. Loại bỏ hoàn toàn gradient trong huấn luyện",
        "isCorrect": false
      },
      {
        "text": "C. Chuyển chuỗi thời gian thành ma trận ảnh",
        "isCorrect": false
      },
      {
        "text": "D. Điều chỉnh mức độ giữ lại thông tin cũ và nạp thông tin mới",
        "isCorrect": true
      }
    ],
    "explanation": "Trong GRU, Update Gate làm nhiệm vụ của cả Forget Gate và Input Gate trong LSTM. Nó tính toán một tỷ lệ (từ 0 đến 1) để quyết định việc mạng sẽ lờ đi bao nhiêu thông tin ở quá khứ và ghi đè thêm bao nhiêu thông tin mới ở hiện tại vào vector Trạng thái ẩn."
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
    "question": "Một nhược điểm chung của cả RNN, LSTM và GRU là gì?",
    "options": [
      {
        "text": "A. Không dùng được cho dữ liệu ngôn ngữ tự nhiên",
        "isCorrect": false
      },
      {
        "text": "B. Chỉ hoạt động với dữ liệu số liên tục đơn giản",
        "isCorrect": false
      },
      {
        "text": "C. Khó song song hóa hoàn toàn theo chiều thời gian",
        "isCorrect": true
      },
      {
        "text": "D. Không thể xử lý chuỗi có độ dài thay đổi",
        "isCorrect": false
      }
    ],
    "explanation": "Bản chất kiến trúc mạng hồi tiếp (Recurrent) là tính toán tuần tự. Để tính bước thời gian $t$, nó bắt buộc phải chờ kết quả từ bước $t-1$. Điểm nghẽn cổ chai này khiến mạng không thể xử lý song song (parallel) các từ trong câu cùng lúc trên phần cứng GPU, làm thời gian huấn luyện rất lâu so với kiến trúc Transformer."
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
  }
];
