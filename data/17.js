if (!window.thuVienDe) window.thuVienDe = {};

window.thuVienDe[17] = [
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
    "explanation": "Hàm tanh (Hyperbolic Tangent) có miền giá trị đầu ra nằm trong khoảng [-1, 1], do đó nó có thể sinh ra các giá trị âm. Các hàm ReLU, Sigmoid hay Softmax đều có giá trị đầu ra không âm."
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
    "question": "Khi cần tránh hiện tượng vanishing gradient trong mạng rất sâu, giải pháp phù hợp nhất là gì?",
    "options": [
      {
        "text": "A. AlexNet với ReLU ở các tầng giữa",
        "isCorrect": false
      },
      {
        "text": "B. ResNet với residual learning hiệu quả",
        "isCorrect": true
      },
      {
        "text": "C. VGG19 với nhiều fully connected layer",
        "isCorrect": false
      },
      {
        "text": "D. LeNet-5 với số lớp convolution tối thiểu",
        "isCorrect": false
      }
    ],
    "explanation": "Kết nối tắt (Residual Connection) trong kiến trúc ResNet tạo ra các đường truyền trực tiếp (identity mapping) cho gradient khi đi ngược lại trong quá trình Backpropagation, loại bỏ hoàn toàn rào cản Vanishing Gradient."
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
    "question": "Sequence-to-sequence là dạng mô hình gì?",
    "options": [
      {
        "text": "A. Biến dữ liệu chuỗi thành ảnh tĩnh RGB",
        "isCorrect": false
      },
      {
        "text": "B. Loại bỏ hoàn toàn hidden state trong mạng",
        "isCorrect": false
      },
      {
        "text": "C. Chỉ nhận một giá trị và tạo một đầu ra",
        "isCorrect": false
      },
      {
        "text": "D. Chuyển đổi một chuỗi đầu vào thành chuỗi đầu ra",
        "isCorrect": true
      }
    ],
    "explanation": "Seq2Seq là kiến trúc học sâu (thường gồm cụm Encoder-Decoder) chuyên dùng để nhận một chuỗi dữ liệu (ví dụ: câu tiếng Anh) và ánh xạ (chuyển đổi) trực tiếp sang một chuỗi dữ liệu khác (ví dụ: câu tiếng Việt)."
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
    "question": "Trong huấn luyện RNN, padding thường được dùng để làm gì?",
    "options": [
      {
        "text": "A. Tăng số lượng hidden state của mô hình",
        "isCorrect": false
      },
      {
        "text": "B. Chuyển đổi chuỗi văn bản thành ảnh RGB",
        "isCorrect": false
      },
      {
        "text": "C. Loại bỏ hoàn toàn dữ liệu thiếu nhãn",
        "isCorrect": false
      },
      {
        "text": "D. Đồng nhất độ dài chuỗi trong cùng một batch",
        "isCorrect": true
      }
    ],
    "explanation": "Kỹ thuật padding thêm các giá trị (thường là padding_token=0) vào đuôi/đầu các chuỗi ngắn để chúng đều đạt một độ dài đồng nhất (max_len), nhằm đảm bảo hệ thống có thể tính toán dưới dạng ma trận Tensor song song."
  }
];
