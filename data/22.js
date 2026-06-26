if (!window.thuVienDe) window.thuVienDe = {};

window.thuVienDe[22] = [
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
        "text": "C. Hướng và mức độ thay đổi của hàm mất mát theo tham số",
        "isCorrect": true
      },
      {
        "text": "D. Giá trị xác suất đầu ra cuối cùng của bài toán phân loại",
        "isCorrect": false
      }
    ],
    "explanation": "Gradient (vector đạo hàm riêng) của hàm mất mát trỏ về hướng làm tăng giá trị hàm nhanh nhất. Cập nhật Gradient Descent chính là di chuyển trọng số ngược hướng gradient để tìm cực tiểu (giảm thiểu sai số)."
  },
  {
    "question": "Hàm tanh cũng có thể gây vanishing gradient vì sao?",
    "options": [
      {
        "text": "A. Đầu ra của tanh luôn lớn hơn 1 trong mọi trường hợp",
        "isCorrect": false
      },
      {
        "text": "B. Đạo hàm nhỏ khi đầu vào rơi vào vùng bão hòa",
        "isCorrect": true
      },
      {
        "text": "C. Tanh chỉ hoạt động với dữ liệu nhị phân đơn giản",
        "isCorrect": false
      },
      {
        "text": "D. Hàm tanh không hỗ trợ lan truyền ngược gradient",
        "isCorrect": false
      }
    ],
    "explanation": "Hàm tanh có tính chất bão hòa (saturate) ở hai đầu. Khi giá trị tuyệt đối của đầu vào rất lớn, đường cong tanh tiệm cận đến 1 hoặc -1 nằm ngang, khiến đạo hàm gần bằng 0. Khi lan truyền ngược qua nhiều lớp, chuỗi nhân các đạo hàm này sẽ triệt tiêu gradient."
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
    "question": "CNN thường được áp dụng nhiều trong lĩnh vực nào?",
    "options": [
      {
        "text": "A. Quản lý cơ sở dữ liệu quan hệ truyền thống",
        "isCorrect": false
      },
      {
        "text": "B. Nhận dạng và phân tích hình ảnh máy tính",
        "isCorrect": true
      },
      {
        "text": "C. Nén tệp văn bản bằng thuật toán Huffman",
        "isCorrect": false
      },
      {
        "text": "D. Điều khiển hệ điều hành thời gian thực",
        "isCorrect": false
      }
    ],
    "explanation": "Mạng nơ-ron tích chập (CNN) được sinh ra để giữ nguyên vẹn thông tin cấu trúc không gian của pixel. Do đó, CNN là kiến trúc cốt lõi thống trị trong toàn bộ lĩnh vực Thị giác máy tính (Computer Vision) hiện đại."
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
    "question": "Lợi ích của DenseNet là gì?",
    "options": [
      {
        "text": "A. Không cần dữ liệu huấn luyện ban đầu",
        "isCorrect": false
      },
      {
        "text": "B. Loại bỏ hoàn toàn hiện tượng overfitting",
        "isCorrect": false
      },
      {
        "text": "C. Giảm toàn bộ mạng xuống còn một lớp",
        "isCorrect": false
      },
      {
        "text": "D. Tái sử dụng đặc trưng giữa các lớp hiệu quả",
        "isCorrect": true
      }
    ],
    "explanation": "DenseNet nối mọi lớp trong một khối lại với nhau (concatenate feature maps). Bằng cách tái diễn kết nối này, mạng vừa đảm bảo gradient đi thông suốt vừa cho phép \"tái sử dụng đặc trưng\" (feature reuse), giúp học tốt hơn dù có lượng tham số nhỏ."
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
    "question": "Một ví dụ của bài toán one-to-many trong RNN là gì?",
    "options": [
      {
        "text": "A. Chuyển chuỗi âm thanh thành một ký tự",
        "isCorrect": false
      },
      {
        "text": "B. Sinh câu văn từ một vector đặc trưng ban đầu",
        "isCorrect": true
      },
      {
        "text": "C. Dự đoán một giá trị từ một đầu vào đơn",
        "isCorrect": false
      },
      {
        "text": "D. Phân loại toàn bộ chuỗi thành một nhãn",
        "isCorrect": false
      }
    ],
    "explanation": "One-to-Many là kiến trúc nhận vào chỉ một dữ liệu (one) nhưng tạo ra chuỗi đầu ra nhiều phần tử (many). Ví dụ rõ nhất là Image Captioning (nhận 1 ảnh, sinh ra 1 chuỗi chú thích) hoặc sinh câu từ 1 vector bối cảnh."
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
    "question": "Gated Recurrent Unit khác với LSTM ở điểm nào?",
    "options": [
      {
        "text": "A. Chỉ hoạt động trên dữ liệu văn bản ngắn",
        "isCorrect": false
      },
      {
        "text": "B. Không sử dụng hidden state trong mô hình",
        "isCorrect": false
      },
      {
        "text": "C. Loại bỏ hoàn toàn lan truyền ngược lỗi",
        "isCorrect": false
      },
      {
        "text": "D. Có cấu trúc đơn giản hơn với ít cổng hơn",
        "isCorrect": true
      }
    ],
    "explanation": "Thay vì sử dụng tới 3 cổng để kiểm soát Cell state như LSTM (Input, Output, Forget), GRU tối ưu và lược giản lại thành 2 cổng chính (Reset gate và Update gate). Do đó, thiết kế cấu trúc bên trong GRU đơn giản hơn và chứa ít tham số học hơn."
  },
  {
    "question": "Bidirectional RNN có đặc điểm gì?",
    "options": [
      {
        "text": "A. Loại bỏ hoàn toàn lan truyền ngược lỗi",
        "isCorrect": false
      },
      {
        "text": "B. Xử lý chuỗi theo cả hai hướng thời gian",
        "isCorrect": true
      },
      {
        "text": "C. Chỉ hoạt động với chuỗi độ dài cố định",
        "isCorrect": false
      },
      {
        "text": "D. Chỉ dùng một hidden state duy nhất toàn mạng",
        "isCorrect": false
      }
    ],
    "explanation": "Bidirectional RNN (RNN song hướng) gồm 2 mô hình chạy song song: một xử lý chuỗi từ trước ra sau (forward) và một xử lý đảo ngược từ sau ra trước (backward). Cơ chế này giúp hiểu được ngữ cảnh của câu tốt hơn từ cả hai hướng quá khứ và tương lai."
  },
  {
    "question": "Tính tổng số tham số học của một lớp LSTM có:- input size d = 64,- hidden size h = 40,- sử dụng bias = True.",
    "options": [
      {
        "text": "A. 16544",
        "isCorrect": false
      },
      {
        "text": "B. 16800",
        "isCorrect": true
      },
      {
        "text": "C. 16640",
        "isCorrect": false
      },
      {
        "text": "D. 10400",
        "isCorrect": false
      }
    ],
    "explanation": "Một lớp LSTM chuẩn bao gồm 4 cổng mạng điều khiển bên trong. Do có sử dụng bias, công thức số tham số là: 4 * (h * d + h * h + h) = 4 * (40*64 + 40*40 + 40) = 4 * (2560 + 1600 + 40) = 4 * 4200 = 16800."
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
  }
];
