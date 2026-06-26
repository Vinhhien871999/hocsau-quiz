if (!window.thuVienDe) window.thuVienDe = {};

window.thuVienDe[5] = [
  {
    "question": "Học máy (machine learning) là một lĩnh vực của Trí tuệ nhân tạo (artificial intelligence), tập trung vào phát triển các hệ thống máy tính có khả năng:",
    "options": [
      { "text": "A. Tự động học tri thức từ dữ liệu để thực hiện các tác vụ mà không cần phải lập trình một cách tường minh.", "isCorrect": true },
      { "text": "B. Tương tác với con người một cách tự nhiên.", "isCorrect": false },
      { "text": "C. Thực hiện các phép tính số học phức tạp với tốc độ cao.", "isCorrect": false },
      { "text": "D. Mô phỏng quá trình suy nghĩ của con người.", "isCorrect": false }
    ],
    "explanation": "Học máy cung cấp cho hệ thống khả năng tự phát hiện quy luật và học hỏi trực tiếp từ dữ liệu thực tế nhằm giải quyết các bài toán cụ thể mà không cần con người viết các dòng code điều kiện (if-else) thủ công cho từng trường hợp."
  },
  {
    "question": "Trong xử lý video, học sâu có thể hỗ trợ điều gì?",
    "options": [
      { "text": "A. Thay đổi cấu trúc phần cứng của thiết bị quay phim", "isCorrect": false },
      { "text": "B. Loại bỏ hoàn toàn dữ liệu dư thừa trong video số", "isCorrect": false },
      { "text": "C. Tăng tốc độ khung hình vật lý của camera ghi hình", "isCorrect": false },
      { "text": "D. Theo dõi đối tượng và nhận diện hành động trong video", "isCorrect": true }
    ],
    "explanation": "Trong không gian chuỗi thời gian của video, các mô hình học sâu kết hợp giữa CNN (trích xuất đặc trưng không gian ảnh) và RNN/Transformer (trích xuất đặc trưng thời gian) hỗ trợ cực kỳ mạnh mẽ cho các bài toán Object Tracking (theo dõi đối tượng) và Action Recognition (nhận diện hành động)."
  },
  {
    "question": "Nếu weight của một đầu vào mang giá trị âm, điều đó thường có ý nghĩa gì?",
    "options": [
      { "text": "A. Đầu vào đó bị loại bỏ hoàn toàn khỏi mạng nơ-ron", "isCorrect": false },
      { "text": "B. Nơ-ron không thể tiếp tục quá trình lan truyền tiến", "isCorrect": false },
      { "text": "C. Bias sẽ luôn chuyển thành giá trị âm tương ứng", "isCorrect": false },
      { "text": "D. Đầu vào đó làm giảm giá trị kích hoạt của nơ-ron", "isCorrect": true }
    ],
    "explanation": "Trọng số âm ($w < 0$) kết hợp với một tín hiệu đầu vào dương ($x > 0$) sẽ tạo ra giá trị tích âm trong tổng tuyến tính $z = \\sum w_i x_i + b$. Điều này có tác dụng kìm hãm, làm giảm độ lớn của tín hiệu, kéo giá trị đầu ra của nơ-ron xuống thấp."
  },
  {
    "question": "Cho một mạng MLP 1 lớp nơ-ron với ma trận trọng số $W = \\begin{bmatrix} -1.0 & 2.3 & -1.9 \\\\ -2.0 & -0.7 & -1.4 \\end{bmatrix}$, với hệ số bias $b = \\begin{bmatrix} -1.0 \\\\ -1.5 \\end{bmatrix}$. Tính đầu ra của mạng, với hàm kích hoạt tanh và đầu vào $x = [6.5 \\quad 6.5 \\quad 8.0]^T$?",
    "options": [
      { "text": "A. $[0.0012 \\quad 0.0]^T$", "isCorrect": false },
      { "text": "B. $[-1.0 \\quad -1.0]^T$", "isCorrect": true },
      { "text": "C. $[0.0004 \\quad 0.0]^T$", "isCorrect": false },
      { "text": "D. $[0.0032 \\quad 0.0]^T$", "isCorrect": false }
    ],
    "explanation": "Tính toán tổng tuyến tính: \nDòng 1: $z_1 = (-1.0 \\times 6.5) + (2.3 \\times 6.5) + (-1.9 \\times 8.0) - 1.0 = -6.5 + 14.95 - 15.2 - 1.0 = -7.75$. Đưa qua hàm kích hoạt: $\\tanh(-7.75) \\approx -1.0$. \nDòng 2: $z_2 = (-2.0 \\times 6.5) + (-0.7 \\times 6.5) + (-1.4 \\times 8.0) - 1.5 = -13.0 - 4.55 - 11.2 - 1.5 = -30.25$. Đưa qua hàm kích hoạt: $\\tanh(-30.25) \\approx -1.0$. \nKết quả đầu ra của mạng là ma trận cột $[-1.0 \\quad -1.0]^T$."
  },
  {
    "question": "Thuật toán tối ưu nào thường tiêu tốn bộ nhớ nhiều hơn SGD?",
    "options": [
      { "text": "A. Adam do cần lưu thêm các thống kê của gradient", "isCorrect": true },
      { "text": "B. SGD vì phải lưu toàn bộ dữ liệu trong từng bước học", "isCorrect": false },
      { "text": "C. Batch Gradient Descent vì không sử dụng mini-batch", "isCorrect": false },
      { "text": "D. Mini-batch Gradient Descent do không có learning rate", "isCorrect": false }
    ],
    "explanation": "Thuật toán Adam (Adaptive Moment Estimation) duy trì tốc độ học thích ứng cho từng trọng số bằng cách lưu trữ giá trị trung bình lũy thừa của cả gradient quá khứ (mô-men quán tính bậc 1 - $m_t$) và bình phương gradient quá khứ (mô-men quán tính bậc 2 - $v_t$). Việc này khiến Adam tốn tài nguyên bộ nhớ RAM gấp 3 lần so với thuật toán SGD thuần túy."
  },
  {
    "question": "Khi hàm tổn thất trên tập huấn luyện và tập xác thực đều cao, mô hình có thể đang gặp vấn đề gì?",
    "options": [
      { "text": "A. Đạt cực tiểu toàn cục của hàm mất mát", "isCorrect": false },
      { "text": "B. Underfitting và chưa học đủ từ dữ liệu", "isCorrect": true },
      { "text": "C. Overfitting nghiêm trọng trên toàn bộ tập huấn luyện", "isCorrect": false },
      { "text": "D. Gặp đạo hàm bùng nổ (exploding gradient) ở mọi bước lan truyền", "isCorrect": false }
    ],
    "explanation": "Nếu giá trị Loss trên cả tập Train lẫn tập Validation đều duy trì ở mức cao chót vót, điều này chứng tỏ mô hình quá yếu hoặc chưa được huấn luyện đủ, không có năng lực trích xuất các quy luật cơ bản của dữ liệu, đây là biểu hiện đặc trưng của hiện tượng Underfitting."
  },
  {
    "question": "Một biện pháp giảm underfitting là gì?",
    "options": [
      { "text": "A. Tăng dropout lên mức rất cao trong mọi tầng", "isCorrect": false },
      { "text": "B. Tăng độ phức tạp hoặc số lớp của mô hình", "isCorrect": true },
      { "text": "C. Giảm số lượng tham số xuống cực nhỏ", "isCorrect": false },
      { "text": "D. Dừng huấn luyện ngay từ những epoch đầu tiên", "isCorrect": false }
    ],
    "explanation": "Để kéo sập hiện tượng Underfitting, ta cần bổ sung thêm năng lực biểu diễn dữ liệu (capacity) cho mạng nơ-ron bằng cách tăng số lượng tham số, xếp chồng thêm các tầng ẩn (làm mô hình sâu hơn) hoặc bổ sung các đặc trưng chất lượng đầu vào."
  },
  {
    "question": "Đầu ra của lớp tích chập thường được gọi là gì?",
    "options": [
      { "text": "A. Ma trận nhị phân biểu diễn lớp đầu ra", "isCorrect": false },
      { "text": "B. Vector nhãn đại diện cho dữ liệu huấn luyện", "isCorrect": false },
      { "text": "C. Feature map thể hiện đặc trưng đã học", "isCorrect": true },
      { "text": "D. Hàm mất mát của toàn bộ mô hình học sâu", "isCorrect": false }
    ],
    "explanation": "Đầu ra sinh ra sau khi trượt các bộ lọc tích chập (kernel) qua một mảng dữ liệu 2D/3D được định nghĩa chuyên ngành là Feature map (Bản đồ đặc trưng) hoặc Activation map."
  },
  {
    "question": "Average pooling thực hiện thao tác gì?",
    "options": [
      { "text": "A. Chọn phần tử lớn nhất của toàn bộ ma trận ảnh", "isCorrect": false },
      { "text": "B. Xóa bỏ toàn bộ dữ liệu ở các vùng biên ảnh", "isCorrect": false },
      { "text": "C. Tăng số lượng bộ lọc trong lớp tích chập", "isCorrect": false },
      { "text": "D. Tính giá trị trung bình của từng vùng đặc trưng nhỏ", "isCorrect": true }
    ],
    "explanation": "Lớp Pooling thực hiện giảm chiều không gian của ma trận đặc trưng. Trái ngược với Max Pooling (chỉ giữ lại giá trị cực đại nổi bật nhất), Average Pooling tiến hành tính trung bình cộng toàn bộ các phần tử xuất hiện bên trong cửa sổ trượt."
  },
  {
    "question": "Tính tổng số tham số học của một lớp tích chập có:- input channels = 32,- output channels (filters) = 512,- kernel size = 11 x 11,- sử dụng bias = True.",
    "options": [
      { "text": "A. 1982465", "isCorrect": false },
      { "text": "B. 1982464", "isCorrect": false },
      { "text": "C. 61952", "isCorrect": false },
      { "text": "D. 1982976", "isCorrect": true }
    ],
    "explanation": "Áp dụng công thức tính tham số lớp Conv tiêu chuẩn: $Params = (C_{in} \\times K_w \\times K_h + 1_{bias}) \\times C_{out}$. Thay số cụ thể vào phép tính: $(32 \\times 11 \\times 11 + 1) \\times 512 = (3872 + 1) \\times 512 = 3873 \\times 512 = 1,982,976$ tham số."
  },
  {
    "question": "ResNet giải quyết vấn đề gì?",
    "options": [
      { "text": "A. Thiếu dữ liệu huấn luyện trong học máy", "isCorrect": false },
      { "text": "B. Ảnh đầu vào có kích thước quá nhỏ", "isCorrect": false },
      { "text": "C. Hiện tượng suy giảm hiệu năng ở mạng rất sâu", "isCorrect": true },
      { "text": "D. Không thể dùng pooling trong CNN", "isCorrect": false }
    ],
    "explanation": "Khi mạng nơ-ron tích chập được xếp chồng quá nhiều tầng (ví dụ trên 20 lớp), hiệu năng huấn luyện bắt đầu bị bão hòa và sụt giảm nghiêm trọng (Degradation Problem) không phải do overfitting. ResNet giải quyết triệt để vấn đề này nhờ cơ chế kết nối tắt Skip Connection (Identity Shortcut Mapping)."
  },
  {
    "question": "GoogleNet giới thiệu thành phần nào nổi tiếng?",
    "options": [
      { "text": "A. Recurrent block cho chuỗi thời gian dài", "isCorrect": false },
      { "text": "B. Inception module xử lý nhiều tỉ lệ đặc trưng", "isCorrect": true },
      { "text": "C. Transformer encoder cho dữ liệu hình ảnh", "isCorrect": false },
      { "text": "D. Attention đa đầu trong mạng ngôn ngữ lớn", "isCorrect": false }
    ],
    "explanation": "Kiến trúc mạng GoogleNet giới thiệu khối cấu trúc khối đột phá Inception Module. Thay vì bắt người thiết kế chọn một kích thước bộ lọc duy nhất, Inception chạy song song các phép toán tích chập $1\\times1, 3\\times3, 5\\times5$ cùng Max Pooling rồi ghép nối các kênh đầu ra lại thành một khối thống nhất."
  },
  {
    "question": "Trong bài toán nhận dạng chữ viết tay đơn giản, dùng kiến trúc quá sâu có thể dẫn đến điều gì?",
    "options": [
      { "text": "A. Khiến mô hình không thể sử dụng pooling layer", "isCorrect": false },
      { "text": "B. Overfitting và tăng chi phí tính toán không cần thiết", "isCorrect": true },
      { "text": "C. Loại bỏ hoàn toàn khả năng học đặc trưng của mạng", "isCorrect": false },
      { "text": "D. Làm cho dữ liệu huấn luyện tự động tăng kích thước", "isCorrect": false }
    ],
    "explanation": "Dữ liệu dạng chữ viết tay cơ bản có kích thước nhỏ và phân phối phân lớp không quá phức tạp. Việc cố ép một mạng học sâu khổng lồ vào sẽ sinh ra lượng tham số dư thừa lớn, khiến mạng dễ học thuộc lòng các nhiễu của ảnh (Overfitting) và gây lãng phí chu kỳ tính toán của hệ thống."
  },
  {
    "question": "Trong xử lý ngôn ngữ tự nhiên, RNN giúp ích điều gì?",
    "options": [
      { "text": "A. Mô hình hóa quan hệ giữa các từ trong câu", "isCorrect": true },
      { "text": "B. Chuyển mọi văn bản thành dữ liệu hình ảnh", "isCorrect": false },
      { "text": "C. Giảm độ dài chuỗi xuống chỉ còn một từ", "isCorrect": false },
      { "text": "D. Loại bỏ hoàn toàn ngữ cảnh của câu văn", "isCorrect": false }
    ],
    "explanation": "Mạng nơ-ron hồi quy (RNN) sở hữu cấu trúc luân chuyển thông tin theo dạng vòng lặp thời gian, cực kỳ lý tưởng để xử lý các dạng dữ liệu chuỗi (Sequence data) tuần tự như ngôn ngữ tự nhiên, giúp liên kết ý nghĩa ngữ cảnh giữa các từ đứng trước và các từ đứng sau."
  },
  {
    "question": "Dữ liệu chuỗi trong học máy thường có đặc điểm gì?",
    "options": [
      { "text": "A. Mọi phần tử hoàn toàn độc lập với nhau", "isCorrect": false },
      { "text": "B. Không tồn tại quan hệ giữa các bước liên tiếp", "isCorrect": false },
      { "text": "C. Dữ liệu luôn có kích thước cố định tuyệt đối", "isCorrect": false },
      { "text": "D. Các phần tử có thứ tự và có tính phụ thuộc lẫn nhau", "isCorrect": true }
    ],
    "explanation": "Đặc trưng cốt lõi của dữ liệu chuỗi (như sóng âm thanh, câu văn, chuỗi giá trị chứng khoán) là tính thứ tự thời gian chặt chẽ và sự phụ thuộc mạnh mẽ lẫn nhau giữa các phần tử trong chuỗi (phần tử xuất hiện tại vị trí $t$ mang thông tin bổ trợ trực tiếp cho vị trí $t+1$)."
  },
  {
    "question": "Update gate trong Gated Recurrent Unit dùng để làm gì?",
    "options": [
      { "text": "A. Điều chỉnh mức độ giữ lại thông tin cũ và nạp thông tin mới", "isCorrect": true },
      { "text": "B. Chuyển chuỗi thời gian thành ma trận ảnh", "isCorrect": false },
      { "text": "C. Loại bỏ hoàn toàn gradient trong huấn luyện", "isCorrect": false },
      { "text": "D. Tạo thêm hidden state mới cho toàn mạng", "isCorrect": false }
    ],
    "explanation": "Cổng cập nhật (Update Gate) trong GRU đóng vai trò quyết định tỷ lệ: bao nhiêu phần trăm lượng thông tin từ trạng thái ẩn trong quá khứ ($h_{t-1}$) sẽ tiếp tục được duy trì, và bao nhiêu phần trăm thông tin mới ($h'_t$) sẽ được ghi đè vào trạng thái ẩn hiện tại."
  },
  {
    "question": "Trong LSTM, hidden state khác cell state ở điểm nào?",
    "options": [
      { "text": "A. Hidden state không thay đổi theo thời gian", "isCorrect": false },
      { "text": "B. Hidden state là đầu ra ngắn hạn của mô hình", "isCorrect": true },
      { "text": "C. Hai thành phần luôn có giá trị giống hệt nhau", "isCorrect": false },
      { "text": "D. Hidden state lưu toàn bộ bộ nhớ dài hạn", "isCorrect": false }
    ],
    "explanation": "Trong cấu trúc LSTM, Cell state ($c_t$) chạy xuyên suốt đóng vai trò như một kho lưu trữ thông tin dài hạn (long-term memory) ít chịu biến đổi phi tuyến lớn. Trong khi đó, Hidden state ($h_t$) được trích xuất trực tiếp từ Cell state sau khi đi qua màng lọc của Output Gate, đóng vai trò như một bộ nhớ ngắn hạn (short-term memory) đồng thời là đầu ra trực tiếp của layer tại bước thời gian đó."
  },
  {
    "question": "Tính tổng số tham số học của một lớp LSTM có:- input size d = 128,- hidden size h = 50,- sử dụng bias = True.",
    "options": [
      { "text": "A. 35864", "isCorrect": false },
      { "text": "B. 35800", "isCorrect": false },
      { "text": "C. 91648", "isCorrect": false },
      { "text": "D. 35600", "isCorrect": true }
    ],
    "explanation": "Lớp mạng LSTM tiêu chuẩn có tổng cộng 4 cổng điều khiển thông tin nội bộ. Sử dụng công thức tính tham số lý thuyết bao gồm hệ thống bias chuẩn: $Params = 4 \\times (h \\times d + h^2 + h)$. Ráp các thông số đầu bài vào phép tính: $4 \\times (50 \\times 128 + 50^2 + 50) = 4 \\times (6400 + 2500 + 50) = 4 \\times 8950 = 35,600$ tham số học."
  },
  {
    "question": "So với Long Short-Term Memory, Gated Recurrent Unit thường có đặc điểm nào?",
    "options": [
      { "text": "A. Cấu trúc đơn giản hơn với ít cổng và tham số hơn", "isCorrect": true },
      { "text": "B. Chỉ hoạt động với chuỗi dữ liệu rất ngắn", "isCorrect": false },
      { "text": "C. Luôn đạt độ chính xác cao hơn trong mọi nhiệm vụ", "isCorrect": false },
      { "text": "D. Không sử dụng hidden state để lưu ngữ cảnh chuỗi", "isCorrect": false }
    ],
    "explanation": "GRU được tinh gọn hóa từ kiến trúc LSTM bằng cách loại bỏ biến Cell State riêng biệt (gộp chung vào Hidden State) và cắt giảm số cổng kiểm soát thông tin xuống còn 2 cổng (Reset và Update Gate). Sự giản lược này giúp GRU sở hữu số lượng tham số ít hơn 25%, giúp tiết kiệm không gian bộ nhớ lưu trữ và tăng tốc độ huấn luyện."
  },
  {
    "question": "Một nhược điểm của mạng nơ-ron hồi tiếp (recurrent network) nói chung là gì?",
    "options": [
      { "text": "A. Không thể xử lý dữ liệu tuần tự có độ dài thay đổi", "isCorrect": false },
      { "text": "B. Chỉ hoạt động với dữ liệu dạng văn bản ký tự", "isCorrect": false },
      { "text": "C. Khó tận dụng tính toán song song trên phần cứng hiện đại", "isCorrect": true },
      { "text": "D. Không dùng được hàm kích hoạt phi tuyến trong hidden state", "isCorrect": false }
    ],
    "explanation": "Bản chất toán học của các kiến trúc Recurrent (RNN, LSTM, GRU) là tính toán tuần tự theo trục thời gian (bước thời gian $t$ bắt buộc phải chờ kết quả đầu ra của bước thời gian $t-1$). Khuyết điểm cốt lõi này khiến mạng hồi tiếp không thể thực hiện tính toán song song (parallelization) trên các chip tăng tốc phần cứng mạnh mẽ như GPU, đây chính là động lực lớn dẫn đến sự ra đời của Transformer."
  }
];