if (!window.thuVienDe) window.thuVienDe = {};

window.thuVienDe[6] = [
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
    "question": "Khởi tạo trọng số (weight initialization) không phù hợp có thể dẫn đến điều gì?",
    "options": [
      {
        "text": "A. Vanishing gradient hoặc exploding gradient trong huấn luyện",
        "isCorrect": true
      },
      {
        "text": "B. Mạng không còn cần sử dụng dữ liệu kiểm thử",
        "isCorrect": false
      },
      {
        "text": "C. Độ chính xác tập huấn luyện luôn giữ nguyên qua mọi epoch",
        "isCorrect": false
      },
      {
        "text": "D. Hàm mất mát trên tập xác thực luôn thấp hơn tập huấn luyện",
        "isCorrect": false
      }
    ],
    "explanation": "Khởi tạo trọng số quá nhỏ sẽ khiến tín hiệu tắt dần khi truyền qua các lớp (Vanishing). Khởi tạo quá lớn sẽ khiến tín hiệu khuếch đại vô hạn (Exploding). Đây là lý do các kỹ thuật như He hay Xavier Initialization cực kỳ quan trọng."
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
    "question": "GoogleNet giới thiệu thành phần nào nổi tiếng?",
    "options": [
      {
        "text": "A. Inception module xử lý nhiều tỉ lệ đặc trưng",
        "isCorrect": true
      },
      {
        "text": "B. Recurrent block cho chuỗi thời gian dài",
        "isCorrect": false
      },
      {
        "text": "C. Attention đa đầu trong mạng ngôn ngữ lớn",
        "isCorrect": false
      },
      {
        "text": "D. Transformer encoder cho dữ liệu hình ảnh",
        "isCorrect": false
      }
    ],
    "explanation": "Inception module của GoogleNet (Inception v1) là một bước đột phá. Thay vì chỉ dùng 1 loại kernel, nó chạy song song các kernel 1x1, 3x3, 5x5 cùng lúc và ghép nối kết quả lại để thu thập đặc trưng ở nhiều tỉ lệ khác nhau."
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
  }
];
