if (!window.thuVienDe) window.thuVienDe = {};

window.thuVienDe[32] = [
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
    "question": "Thuật toán Momentum giúp giảm vấn đề nào trong Gradient Descent?",
    "options": [
      {
        "text": "A. Không thể tính đạo hàm của các hàm kích hoạt tuyến tính",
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
        "text": "D. Hiện tượng mất dữ liệu khi truyền qua nhiều lớp ẩn",
        "isCorrect": false
      }
    ],
    "explanation": "Momentum giúp cộng dồn quán tính của các bước cập nhật trước đó, từ đó làm mượt các dao động (oscillations) và tăng tốc độ hội tụ tới điểm cực tiểu."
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
    "question": "Khi số lượng kernel tăng, điều gì thường xảy ra?",
    "options": [
      {
        "text": "A. CNN không còn cần dữ liệu để huấn luyện",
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
        "text": "D. Hàm mất mát tự động giảm sau mỗi epoch",
        "isCorrect": false
      }
    ],
    "explanation": "Mỗi kernel (filter) trong phép tích chập sẽ quét qua đầu vào để tạo ra một feature map tương ứng. Do đó, nếu cấu hình N kernel, thì đầu ra sẽ có N feature maps (N channels)."
  },
  {
    "question": "Batch normalization có tác dụng chính gì?",
    "options": [
      {
        "text": "A. Giúp quá trình huấn luyện ổn định và nhanh hơn",
        "isCorrect": true
      },
      {
        "text": "B. Tăng kích thước kernel ở mọi lớp tích chập",
        "isCorrect": false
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
    "explanation": "Batch Normalization chuẩn hóa đầu ra của các tầng ẩn về phân phối chuẩn, giúp giảm sự dịch chuyển hiệp phương sai nội tại (Internal Covariate Shift), làm cho quá trình huấn luyện ổn định và có thể hội tụ nhanh hơn."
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
    "question": "ResNet nổi tiếng với kỹ thuật gì?",
    "options": [
      {
        "text": "A. Chuyển CNN thành mạng hồi quy tuyến tính",
        "isCorrect": false
      },
      {
        "text": "B. Residual connection giúp huấn luyện mạng sâu",
        "isCorrect": true
      },
      {
        "text": "C. Loại bỏ mọi hàm kích hoạt trong mô hình",
        "isCorrect": false
      },
      {
        "text": "D. Chỉ sử dụng average pooling toàn cục",
        "isCorrect": false
      }
    ],
    "explanation": "ResNet (Residual Network) đề xuất kiến trúc sử dụng các kết nối tắt (skip connections / residual connections) giúp đưa thông tin và gradient truyền đi dễ dàng hơn, giải quyết vấn đề hội tụ khi xây dựng mạng nơ-ron cực sâu."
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
    "question": "Mạng hồi tiếp (Recurrent Neural Network) được thiết kế chủ yếu để xử lý loại dữ liệu nào?",
    "options": [
      {
        "text": "A. Dữ liệu đồ thị mạng xã hội nhiều đỉnh",
        "isCorrect": false
      },
      {
        "text": "B. Dữ liệu tuần tự như văn bản hoặc chuỗi thời gian",
        "isCorrect": true
      },
      {
        "text": "C. Dữ liệu dạng bảng không có thứ tự thời gian",
        "isCorrect": false
      },
      {
        "text": "D. Dữ liệu ảnh hai chiều cố định kích thước",
        "isCorrect": false
      }
    ],
    "explanation": "RNN được thiết kế đặc biệt với các liên kết vòng lặp (recurrent) cho phép mạng lưu giữ trạng thái, vì vậy nó cực kỳ phù hợp để giải quyết dữ liệu tuần tự (sequential data) như chuỗi thời gian, văn bản hay âm thanh."
  },
  {
    "question": "Forget gate trong Long Short-Term Memory có chức năng gì?",
    "options": [
      {
        "text": "A. Xóa hoàn toàn hidden state sau mỗi bước",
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
        "text": "D. Tăng kích thước vector đầu vào của mô hình",
        "isCorrect": false
      }
    ],
    "explanation": "Cổng quên (Forget Gate) trong LSTM sẽ đánh giá đầu vào ở bước hiện tại cùng với trạng thái ẩn trước đó, thông qua hàm sigmoid để đưa ra tỷ lệ quyết định những thông tin nào từ Cell state cũ nên bị xóa bỏ hay giữ lại."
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
    "question": "Một mô hình dùng dropout quá cao thường dẫn đến hậu quả gì?",
    "options": [
      {
        "text": "A. Batch normalization không còn khả năng chuẩn hóa dữ liệu",
        "isCorrect": false
      },
      {
        "text": "B. Mô hình mất quá nhiều thông tin và dễ underfitting",
        "isCorrect": true
      },
      {
        "text": "C. Validation accuracy luôn cao hơn training accuracy đáng kể",
        "isCorrect": false
      },
      {
        "text": "D. Gradient exploding xuất hiện ở toàn bộ tầng convolution",
        "isCorrect": false
      }
    ],
    "explanation": "Dropout loại bỏ ngẫu nhiên một phần các neuron trong mỗi epoch. Nếu đặt tỷ lệ dropout quá lớn, mạng sẽ mất đi lượng lớn thông tin biểu diễn thiết yếu, dẫn tới không thể trích xuất được quy luật và rơi vào tình trạng Underfitting."
  }
];
