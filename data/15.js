if (!window.thuVienDe) window.thuVienDe = {};

window.thuVienDe[15] = [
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
    "question": "Fully connected layer trong CNN thường nằm ở đâu?",
    "options": [
      {
        "text": "A. Chỉ xuất hiện trong các mạng hồi quy tuyến tính",
        "isCorrect": false
      },
      {
        "text": "B. Ngay trước lớp tích chập đầu tiên của mạng",
        "isCorrect": false
      },
      {
        "text": "C. Xen kẽ giữa mọi lớp pooling của mô hình",
        "isCorrect": false
      },
      {
        "text": "D. Gần cuối mạng để thực hiện phân loại đầu ra",
        "isCorrect": true
      }
    ],
    "explanation": "Kiến trúc chuẩn của CNN: Các khối Conv + Pool ở đầu làm nhiệm vụ trích xuất đặc trưng (Feature Extraction), sau đó được làm phẳng và đưa qua lớp Fully Connected (Dense layer) ở cuối cùng để ánh xạ đặc trưng thành các nhãn phân lớp cụ thể."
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
    "question": "ResNet nổi tiếng với kỹ thuật gì?",
    "options": [
      {
        "text": "A. Loại bỏ mọi hàm kích hoạt trong mô hình",
        "isCorrect": false
      },
      {
        "text": "B. Chuyển CNN thành mạng hồi quy tuyến tính",
        "isCorrect": false
      },
      {
        "text": "C. Residual connection giúp huấn luyện mạng sâu",
        "isCorrect": true
      },
      {
        "text": "D. Chỉ sử dụng average pooling toàn cục",
        "isCorrect": false
      }
    ],
    "explanation": "ResNet giải quyết bài toán suy thoái mạng sâu (Degradation Problem) bằng kỹ thuật Kết nối tắt (Skip Connections/Residual Connections), cho phép gradient truyền thẳng qua các khối mà không bị suy giảm, giúp huấn luyện thành công các mạng lên tới hàng trăm hoặc hàng nghìn lớp."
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
    "question": "RNN thường gặp khó khăn với loại phụ thuộc nào?",
    "options": [
      {
        "text": "A. Chuỗi dữ liệu có ít hơn hai phần tử",
        "isCorrect": false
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
        "text": "D. Phụ thuộc dài hạn trong chuỗi rất dài",
        "isCorrect": true
      }
    ],
    "explanation": "Khi xử lý các chuỗi rất dài, thuật toán lan truyền ngược qua thời gian (BPTT) của mạng RNN cơ bản sẽ nhân liên tiếp các ma trận trọng số, làm cho gradient bị triệt tiêu lũy thừa về 0 (Vanishing Gradient), dẫn tới việc mạng không nhớ được thông tin xa trong quá khứ."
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
    "question": "Gated Recurrent Unit thường có ưu điểm gì so với LSTM?",
    "options": [
      {
        "text": "A. Không cần dữ liệu tuần tự để hoạt động",
        "isCorrect": false
      },
      {
        "text": "B. Huấn luyện nhanh hơn nhờ ít tham số hơn",
        "isCorrect": true
      },
      {
        "text": "C. Luôn chính xác hơn trong mọi bài toán chuỗi",
        "isCorrect": false
      },
      {
        "text": "D. Chỉ dùng cho phân tích ảnh y khoa",
        "isCorrect": false
      }
    ],
    "explanation": "GRU tối giản cấu trúc bằng cách gộp Cell State và Hidden State, đồng thời chỉ dùng 2 cổng kiểm soát (Reset Gate và Update Gate) thay vì 3 cổng như LSTM. Ít hơn 1 khối phương trình đồng nghĩa lượng tham số ít hơn, giúp tăng tốc độ tính toán và huấn luyện."
  },
  {
    "question": "Update gate trong Gated Recurrent Unit dùng để làm gì?",
    "options": [
      {
        "text": "A. Tạo thêm hidden state mới cho toàn mạng",
        "isCorrect": false
      },
      {
        "text": "B. Điều chỉnh mức độ giữ lại thông tin cũ và nạp thông tin mới",
        "isCorrect": true
      },
      {
        "text": "C. Chuyển chuỗi thời gian thành ma trận ảnh",
        "isCorrect": false
      },
      {
        "text": "D. Loại bỏ hoàn toàn gradient trong huấn luyện",
        "isCorrect": false
      }
    ],
    "explanation": "Update Gate trong GRU hoạt động tương tự như sự kết hợp giữa Forget Gate và Input Gate của LSTM. Nó kiểm soát tỷ lệ bao nhiêu thông tin từ trạng thái ẩn quá khứ được giữ lại và bao nhiêu thông tin mới từ timestep hiện tại được tích hợp vào."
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
  }
];
