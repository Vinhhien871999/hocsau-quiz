if (!window.thuVienDe) window.thuVienDe = {};

window.thuVienDe[0] = [
  {
    "question": "Học sâu thường cần điều kiện nào để hoạt động hiệu quả?",
    "options": [
      { "text": "A. Có ít tham số và thời gian huấn luyện ngắn.", "isCorrect": false },
      { "text": "B. Có dữ liệu lớn và tài nguyên tính toán mạnh.", "isCorrect": true },
      { "text": "C. Có dữ liệu nhỏ và mô hình đơn giản.", "isCorrect": false },
      { "text": "D. Có dữ liệu nhiều và ít tài nguyên tính toán.", "isCorrect": false }
    ],
    "explanation": "Deep Learning yêu cầu một lượng lớn dữ liệu (Big Data) để có thể tinh chỉnh hàng triệu/tỷ tham số, kèm theo đó là phần cứng mạnh (như GPU) để xử lý tính toán ma trận phức tạp."
  },
  {
    "question": "Một chiến lược quan trọng để giảm hạn chế của học sâu là gì?",
    "options": [
      { "text": "A. Tăng số epoch liên tục mà không theo dõi hiệu năng validation", "isCorrect": false },
      { "text": "B. Kết hợp dữ liệu chất lượng, tối ưu mô hình và kiểm thử phù hợp", "isCorrect": true },
      { "text": "C. Giữ nguyên mọi siêu tham số trong toàn bộ quá trình học", "isCorrect": false },
      { "text": "D. Sử dụng các phương pháp chính quy hoá (regularization) trong huấn luyện mạng", "isCorrect": false }
    ],
    "explanation": "Chất lượng dữ liệu (Data-centric AI) kết hợp với kiến trúc mô hình tối ưu và quy trình validate chuẩn xác là chiến lược cốt lõi để mô hình có khả năng tổng quát hóa tốt nhất."
  },
  {
    "question": "Trong bài toán hồi quy, lớp đầu ra thường dùng hàm kích hoạt nào?",
    "options": [
      { "text": "A. tanh để đảm bảo tổng xác suất bằng đúng 1", "isCorrect": false },
      { "text": "B. Hàm tuyến tính hoặc không dùng kích hoạt", "isCorrect": true },
      { "text": "C. softmax để chuẩn hóa mọi giá trị đầu ra", "isCorrect": false },
      { "text": "D. sigmoid để giới hạn đầu ra trong khoảng [0,1]", "isCorrect": false }
    ],
    "explanation": "Khác với phân loại (dùng Softmax/Sigmoid), bài toán hồi quy (Regression) dự đoán giá trị liên tục trong không gian thực, do đó lớp đầu ra (Output layer) thường dùng hàm tuyến tính (Linear/Identity function)."
  },
  {
    "question": "Một mạng nơ-ron đơn giản dùng cho phân loại nhị phân có đầu ra dự đoán cho hai mẫu dữ liệu là: $\\hat{y} = [0.5 \\quad 0.4]$. Nhãn thật của các mẫu dữ liệu tương ứng là: $y = [0 \\quad 1]$. Hàm mất mát Binary cross-entropy (BCE) được tính theo công thức: $\\mathcal{L} = -\\frac{1}{n} \\sum_{i=1}^n y_i \\log(\\hat{y}_i) + (1 - y_i)\\log(1 - \\hat{y}_i)$. Trong đó, log được tính theo cơ số e (log tự nhiên). Hãy tính giá trị hàm mất mát?",
    "options": [
      { "text": "A. 0.5455", "isCorrect": false },
      { "text": "B. 1.0075", "isCorrect": false },
      { "text": "C. 0.8047", "isCorrect": true },
      { "text": "D. 0.9581", "isCorrect": false }
    ],
    "explanation": "Loss 1: -(0*ln(0.5) + 1*ln(0.5)) = 0.6931. Loss 2: -(1*ln(0.4) + 0*ln(0.6)) = 0.9163. Trung bình: (0.6931 + 0.9163)/2 = 0.8047."
  },
  {
    "question": "Tại sao cần chuẩn hóa dữ liệu khi huấn luyện mạng nơ-ron?",
    "options": [
      { "text": "A. Tăng trực tiếp số lượng lớp ẩn trong mạng học sâu", "isCorrect": false },
      { "text": "B. Giúp quá trình tối ưu hội tụ nhanh và ổn định hơn", "isCorrect": true }
    ],
    "explanation": "Chuẩn hóa (Normalization/Standardization) đưa các feature về cùng một scale, giúp mặt phẳng hàm loss trở nên đối xứng hơn, từ đó thuật toán Gradient Descent hội tụ nhanh và tránh bị dao động."
  },
  {
    "question": "Overfitting trong mạng nơ-ron thường xảy ra khi nào?",
    "options": [
      { "text": "A. Gradient của mạng luôn bằng 0 ở mọi tầng trong quá trình huấn luyện", "isCorrect": false },
      { "text": "B. Mô hình học quá chi tiết dữ liệu huấn luyện và khả năng tổng quát hóa kém", "isCorrect": true },
      { "text": "C. Tốc độ học (learning rate) quá nhỏ khiến quá trình hội tụ diễn ra chậm", "isCorrect": false },
      { "text": "D. Mô hình không thể giảm hàm mất mát (loss) trên cả tập huấn luyện và kiểm thử", "isCorrect": false }
    ],
    "explanation": "Overfitting (Quá khớp) là hiện tượng mô hình 'học vẹt' cả các nhiễu (noise) của tập Train, dẫn đến kết quả rất tốt trên tập Train nhưng lại sai số cao khi mang ra thực tế (tập Test)."
  },
  {
    "question": "Một kỹ thuật phổ biến để xử lý exploding gradient là gì?",
    "options": [
      { "text": "A. Loại bỏ toàn bộ hàm kích hoạt phi tuyến khỏi mạng", "isCorrect": false },
      { "text": "B. Tăng mạnh tốc độ học để giảm dao động huấn luyện", "isCorrect": false },
      { "text": "C. Sử dụng batch size bằng đúng kích thước tập dữ liệu", "isCorrect": false },
      { "text": "D. Giới hạn độ lớn của đạo hàm (gradient clipping)", "isCorrect": true }
    ],
    "explanation": "Gradient Clipping thiết lập một ngưỡng tối đa (threshold). Nếu giá trị gradient vượt quá ngưỡng này trong quá trình backpropagation, nó sẽ bị cắt xén (scale down) để tránh phá vỡ trọng số của mạng."
  },
  {
    "question": "Nếu không sử dụng padding, kích thước feature map thường sẽ như thế nào?",
    "options": [
      { "text": "A. Tăng lên theo số lượng lớp tích chập", "isCorrect": false },
      { "text": "B. Giảm dần sau mỗi lần thực hiện tích chập", "isCorrect": true },
      { "text": "C. Không thay đổi dù stride bằng bao nhiêu", "isCorrect": false },
      { "text": "D. Giữ nguyên hoàn toàn như ảnh đầu vào", "isCorrect": false }
    ],
    "explanation": "Phép tích chập (Convolution) thông thường (Valid padding) sẽ bỏ qua phần viền của ảnh, làm cho kích thước không gian (width/height) của feature map bị thu hẹp lại sau mỗi layer."
  },
  {
    "question": "Fully connected layer trong CNN thường nằm ở đâu?",
    "options": [
      { "text": "A. Xen kẽ giữa mọi lớp pooling của mô hình", "isCorrect": false },
      { "text": "B. Chỉ xuất hiện trong các mạng hồi quy tuyến tính", "isCorrect": false },
      { "text": "C. Gắn cuối mạng để thực hiện phân loại đầu ra", "isCorrect": true },
      { "text": "D. Ngay trước lớp tích chập đầu tiên của mạng", "isCorrect": false }
    ],
    "explanation": "Trong CNN, các lớp Conv/Pooling dùng để trích xuất đặc trưng (Feature Extraction). Lớp Fully Connected (Dense) luôn nằm ở cuối để làm nhiệm vụ phân lớp (Classification) dựa trên các đặc trưng đã trích xuất."
  },
  {
    "question": "Tính tổng số tham số học của một lớp tích chập có: input channels = 1, output channels = 8, kernel size = 5 x 5, sử dụng bias = True.",
    "options": [
      { "text": "A. 201", "isCorrect": false },
      { "text": "B. 176", "isCorrect": false },
      { "text": "C. 6400", "isCorrect": false },
      { "text": "D. 208", "isCorrect": true }
    ],
    "explanation": "Công thức: Params = (Cin * Kw * Kh + 1_bias) * Cout = (1 * 5 * 5 + 1) * 8 = 26 * 8 = 208 tham số."
  },
  {
    "question": "Kiến trúc LeNet-5 được thiết kế ban đầu chủ yếu cho nhiệm vụ nào?",
    "options": [
      { "text": "A. Tối ưu hóa đường đi cho robot công nghiệp", "isCorrect": false },
      { "text": "B. Phân tích chuỗi thời gian trong thị trường chứng khoán", "isCorrect": false },
      { "text": "C. Sinh văn bản tự động bằng mô hình ngôn ngữ lớn", "isCorrect": false },
      { "text": "D. Nhận dạng chữ số viết tay trong dữ liệu hình ảnh", "isCorrect": true }
    ],
    "explanation": "LeNet-5 do Yann LeCun phát triển vào năm 1998, nổi tiếng với việc ứng dụng CNN để nhận dạng mã bưu chính (các chữ số viết tay từ tập dữ liệu MNIST)."
  },
  {
    "question": "MobileNet phù hợp với ứng dụng nào?",
    "options": [
      { "text": "A. Máy chủ GPU hiệu năng cực cao chuyên dụng", "isCorrect": false },
      { "text": "B. Ứng dụng AI chạy trực tiếp trên điện thoại", "isCorrect": true },
      { "text": "C. Mô hình dịch tự động quy mô hàng tỷ tham số", "isCorrect": false },
      { "text": "D. Hệ thống phân tích dữ liệu thiên văn lớn", "isCorrect": false }
    ],
    "explanation": "MobileNet sử dụng kỹ thuật Depthwise Separable Convolution để giảm đáng kể số lượng tham số và phép toán, tối ưu hóa cho các thiết bị Edge/Mobile có tài nguyên hạn chế."
  },
  {
    "question": "Khi dữ liệu huấn luyện hạn chế nhưng cần tận dụng đặc trưng hiệu quả, kiến trúc nào phù hợp?",
    "options": [
      { "text": "A. DenseNet vì tái sử dụng feature map giữa các lớp", "isCorrect": true },
      { "text": "B. AlexNet vì sử dụng dropout ở lớp cuối", "isCorrect": false },
      { "text": "C. LeNet-5 vì chỉ chứa vài lớp convolution cơ bản", "isCorrect": false },
      { "text": "D. VGG16 vì có fully connected layer rất lớn", "isCorrect": false }
    ],
    "explanation": "DenseNet kết nối tất cả các layer với nhau (concatenate), giúp tái sử dụng tối đa đặc trưng (feature reuse), luân chuyển gradient tốt hơn và chống Overfitting hiệu quả khi thiếu dữ liệu."
  },
  {
    "question": "Trong bài toán many-to-many của học sâu, đặc điểm nào phân biệt rõ nhất giữa bài toán aligned và unaligned?",
    "options": [
      { "text": "A. Bài toán aligned luôn yêu cầu chuỗi đầu vào dài hơn chuỗi đầu ra, còn unaligned thì ngược lại", "isCorrect": false },
      { "text": "B. Bài toán aligned luôn sử dụng GRU thay vì LSTM, trong khi unaligned chỉ sử dụng RNN cơ bản", "isCorrect": false },
      { "text": "C. Bài toán aligned có số lượng đầu vào và đầu ra tương ứng theo từng bước thời gian, còn unaligned không cần sự tương ứng trực tiếp này", "isCorrect": true },
      { "text": "D. Bài toán aligned chỉ áp dụng cho dữ liệu văn bản, còn unaligned chủ yếu dùng cho dữ liệu hình ảnh", "isCorrect": false }
    ],
    "explanation": "Aligned many-to-many (VD: gán nhãn từ loại POS Tagging) cần sự đồng bộ 1-1 tại mỗi timestep. Unaligned (VD: Dịch máy - Machine Translation) thì chuỗi đầu vào và đầu ra không cùng chiều dài và không map 1-1."
  },
  {
    "question": "Trong RNN, trạng thái ban đầu thường là gì?",
    "options": [
      { "text": "A. Một ma trận ngẫu nhiên không thay đổi", "isCorrect": false },
      { "text": "B. Một ảnh RGB có kích thước cố định", "isCorrect": false },
      { "text": "C. Một vector khởi tạo trước hoặc bằng 0", "isCorrect": true },
      { "text": "D. Một tập dữ liệu huấn luyện hoàn chỉnh", "isCorrect": false }
    ],
    "explanation": "Hidden state ban đầu (h_0) trong các mô hình chuỗi (RNN/LSTM/GRU) thường được khởi tạo bằng một vector toàn số 0 vì lúc này mô hình chưa đọc bất kỳ thông tin nào từ chuỗi đầu vào."
  },
  {
    "question": "Gated Recurrent Unit thường có ưu điểm gì so với LSTM?",
    "options": [
      { "text": "A. Luôn chính xác hơn trong mọi bài toán chuỗi", "isCorrect": false },
      { "text": "B. Không cần dữ liệu tuần tự để hoạt động", "isCorrect": false },
      { "text": "C. Chỉ dùng cho phân tích ảnh y khoa", "isCorrect": false },
      { "text": "D. Huấn luyện nhanh hơn nhờ ít tham số hơn", "isCorrect": true }
    ],
    "explanation": "GRU gộp cổng Forget và Input của LSTM lại thành một Update Gate, giúp giảm cấu trúc phức tạp. Kết quả là GRU ít tham số hơn, huấn luyện nhanh hơn mà hiệu năng vẫn tương đương LSTM."
  },
  {
    "question": "Trong bài toán dịch máy, encoder của mô hình seq2seq thường làm gì?",
    "options": [
      { "text": "A. Mã hóa chuỗi đầu vào thành biểu diễn ngữ cảnh", "isCorrect": true },
      { "text": "B. Loại bỏ hoàn toàn thông tin ngữ nghĩa câu", "isCorrect": false },
      { "text": "C. Chuyển đổi dữ liệu văn bản thành ảnh màu", "isCorrect": false },
      { "text": "D. Sinh trực tiếp toàn bộ chuỗi đầu ra cuối cùng", "isCorrect": false }
    ],
    "explanation": "Encoder đọc toàn bộ chuỗi nguồn (Source sentence) và nén nó thành một Vector Ngữ cảnh (Context vector) chứa đựng thông tin cốt lõi, trước khi đưa sang Decoder để sinh chuỗi đích."
  },
  {
    "question": "Tính tổng số tham số học của một lớp GRU có: input size d = 16, hidden size h = 40, sử dụng bias = True.",
    "options": [
      { "text": "A. 2736", "isCorrect": false },
      { "text": "B. 6840", "isCorrect": true },
      { "text": "C. 2040", "isCorrect": false },
      { "text": "D. 4920", "isCorrect": false }
    ],
    "explanation": "GRU tiêu chuẩn có 3 cổng. Công thức số tham số: 3 * (h * d + h * h + h) = 3 * (40*16 + 40*40 + 40) = 3 * (640 + 1600 + 40) = 3 * 2280 = 6840."
  },
  {
    "question": "Một nhược điểm chung của cả RNN, LSTM và GRU là gì?",
    "options": [
      { "text": "A. Khó song song hóa hoàn toàn theo chiều thời gian", "isCorrect": true },
      { "text": "B. Không thể xử lý chuỗi có độ dài thay đổi", "isCorrect": false },
      { "text": "C. Chỉ hoạt động với dữ liệu số liên tục đơn giản", "isCorrect": false },
      { "text": "D. Không dùng được cho dữ liệu ngôn ngữ tự nhiên", "isCorrect": false }
    ],
    "explanation": "Bản chất của các mạng Recurrent là xử lý tuần tự (timestep t phụ thuộc vào kết quả của t-1). Điều này khiến việc tính toán không thể thực hiện song song cùng lúc, đây cũng là lý do mô hình Transformer ra đời để khắc phục."
  },
  {
    "question": "Trong huấn luyện RNN, padding thường được dùng để làm gì?",
    "options": [
      { "text": "A. Loại bỏ hoàn toàn dữ liệu thiếu nhãn", "isCorrect": false },
      { "text": "B. Tăng số lượng hidden state của mô hình", "isCorrect": false },
      { "text": "C. Chuyển đổi chuỗi văn bản thành ảnh RGB", "isCorrect": false },
      { "text": "D. Đồng nhất độ dài chuỗi trong cùng một batch", "isCorrect": true }
    ],
    "explanation": "Trong một batch tính toán ma trận, các tensor cần có chung kích thước (dimension). Padding thêm các giá trị (thường là 0) vào các câu ngắn để chúng có cùng độ dài với câu dài nhất trong batch đó."
  }
];