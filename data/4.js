if (!window.thuVienDe) window.thuVienDe = {};

window.thuVienDe[4] = [
  {
    "question": "Giả sử bạn muốn sử dụng học máy để xây dựng hệ thống dự báo khách hàng rời bỏ (không sử dụng sản phẩm/dịch vụ). Bạn có sẵn một tập dữ liệu lớn bao gồm thông tin hành vi khách hàng (đầu vào A) và có rời bỏ hay không (đầu ra B). Quy trình xây dựng hệ thống này gồm ba bước sau đây (đã xáo trộn): (i) Huấn luyện một mô hình học máy sử dụng tập dữ liệu đã có, với đầu vào A và đầu ra B. (ii) Chuẩn bị và làm sạch tập dữ liệu hiện có (A và B) để sẵn sàng cho quá trình huấn luyện mô hình. (iii) Sử dụng mô hình đã huấn luyện để dự đoán cho dữ liệu mới. Hãy sắp xếp các bước trên theo thứ tự đúng để xây dựng hệ thống này?",
    "options": [
      { "text": "A. (i) (iii) (ii)", "isCorrect": false },
      { "text": "B. (ii) (i) (iii)", "isCorrect": true },
      { "text": "C. (ii) (iii) (i)", "isCorrect": false },
      { "text": "D. (iii) (ii) (i)", "isCorrect": false }
    ],
    "explanation": "Quy trình chuẩn trong Machine Learning Pipeline luôn bắt đầu bằng Tiền xử lý dữ liệu (ii) -> Huấn luyện mô hình (i) -> Đưa mô hình vào thực tế để Dự đoán trên dữ liệu mới (iii)."
  },
  {
    "question": "Một ưu điểm của học sâu trong dữ liệu lớn là gì?",
    "options": [
      { "text": "A. Không cần tối ưu hóa tham số trong huấn luyện mô hình", "isCorrect": false },
      { "text": "B. Chỉ hoạt động với dữ liệu có ít chiều đặc trưng", "isCorrect": false },
      { "text": "C. Có khả năng khai thác các quan hệ phức tạp trong dữ liệu", "isCorrect": true },
      { "text": "D. Không phụ thuộc vào phần cứng tăng tốc tính toán", "isCorrect": false }
    ],
    "explanation": "Học sâu trích xuất các đặc trưng phân tầng từ thấp đến cao, giúp nó có khả năng mô hình hóa các mối quan hệ phi tuyến cực kỳ phức tạp ẩn sâu trong các tập dữ liệu lớn."
  },
  {
    "question": "Nếu trọng số (weight) có giá trị tuyệt đối quá lớn, mô hình có thể gặp vấn đề gì?",
    "options": [
      { "text": "A. Hàm kích hoạt ReLU sẽ luôn cho đầu ra âm", "isCorrect": false },
      { "text": "B. Mạng sẽ không còn cần dữ liệu để huấn luyện", "isCorrect": false },
      { "text": "C. Bias sẽ tự động trở thành giá trị bằng không", "isCorrect": false },
      { "text": "D. Đầu ra dễ bão hòa và học kém hiệu quả hơn", "isCorrect": true }
    ],
    "explanation": "Trọng số quá lớn làm giá trị đầu vào của các hàm kích hoạt (như Sigmoid, Tanh) bị đẩy xa về hai phía cực đại/cực tiểu. Đây là vùng bão hòa (saturation), nơi đạo hàm gần bằng 0, dẫn đến triệt tiêu gradient."
  },
  {
    "question": "Cho một mạng MLP 1 lớp nơ-ron với ma trận trọng số $W = \\begin{bmatrix} -0.2 & -1.5 & 1.5 \\\\ 0.3 & 1.1 & 0.9 \\end{bmatrix}$ với hệ số $bias = \\begin{bmatrix} -0.5 \\\\ 5.0 \\end{bmatrix}$. Tính đầu ra của mạng, với hàm kích hoạt sigmoid và đầu vào $x = [7.0 \\quad -4.5 \\quad 4.5]^T$?",
    "options": [
      { "text": "A. $[1.0 \\quad 0.8337]^T", "isCorrect": false },
      { "text": "B. $[1.0 \\quad -0.999]^T", "isCorrect": false },
      { "text": "C. $[1.0 \\quad 1.0]^T", "isCorrect": false },
      { "text": "D. $[1.0 \\quad 0.998]^T", "isCorrect": true }
    ],
    "explanation": "Tính toán net = W*x + b. Dòng 1: (-0.2*7) + (-1.5*-4.5) + (1.5*4.5) - 0.5 = -1.4 + 6.75 + 6.75 - 0.5 = 11.6. Sigmoid(11.6) ≈ 1.0. Dòng 2: (0.3*7) + (1.1*-4.5) + (0.9*4.5) + 5.0 = 2.1 - 4.95 + 4.05 + 5.0 = 6.2. Sigmoid(6.2) ≈ 0.998."
  },
  {
    "question": "Batch Gradient Descent thường có đặc điểm nào?",
    "options": [
      { "text": "A. Luôn tạo ra gradient nhiễu lớn sau mỗi lần cập nhật", "isCorrect": false },
      { "text": "B. Gradient ổn định hơn nhưng cập nhật chậm hơn SGD", "isCorrect": true },
      { "text": "C. Không yêu cầu tính đạo hàm trong quá trình tối ưu", "isCorrect": false },
      { "text": "D. Không thể áp dụng cho dữ liệu có kích thước nhỏ", "isCorrect": false }
    ],
    "explanation": "Batch GD duyệt qua toàn bộ tập dữ liệu rồi mới cập nhật trọng số một lần, nên hướng đi của gradient rất mịn và ổn định. Đổi lại, tốc độ tính toán cực kỳ chậm trên tập dữ liệu lớn so với SGD."
  },
  {
    "question": "Khởi tạo trọng số (weight initialization) không phù hợp có thể dẫn đến điều gì?",
    "options": [
      { "text": "A. Hàm mất mát trên tập xác thực luôn thấp hơn tập huấn luyện", "isCorrect": false },
      { "text": "B. Độ chính xác tập huấn luyện luôn giữ nguyên qua mọi epoch", "isCorrect": false },
      { "text": "C. Vanishing gradient hoặc exploding gradient trong huấn luyện", "isCorrect": true },
      { "text": "D. Mạng không còn cần sử dụng dữ liệu kiểm thử", "isCorrect": false }
    ],
    "explanation": "Khởi tạo trọng số quá nhỏ dễ làm gradient triệt tiêu dần qua các tầng (Vanishing). Ngược lại, khởi tạo quá lớn khiến giá trị khuếch đại vô hạn (Exploding). Do đó các kỹ thuật như Xavier hay He initialization ra đời."
  },
  {
    "question": "Một mô hình quá nhỏ thường dễ gặp vấn đề gì?",
    "options": [
      { "text": "A. Hàm mất mát trên tập xác thực luôn thấp hơn tập huấn luyện nhiều lần", "isCorrect": false },
      { "text": "B. Overfitting do ghi nhớ dữ liệu huấn luyện quá mạnh", "isCorrect": false },
      { "text": "C. Underfitting do thiếu khả năng biểu diễn dữ liệu", "isCorrect": true },
      { "text": "D. Exploding gradient vì số lượng tham số quá lớn", "isCorrect": false }
    ],
    "explanation": "Mô hình quá nhỏ (ít tầng, ít nơ-ron) đồng nghĩa với việc sức chứa (capacity) của mạng thấp, không đủ khả năng học các hàm phân tách phức tạp, dẫn đến hiện tượng Underfitting."
  },
  {
    "question": "Fully connected layer trong CNN thường nằm ở đâu?",
    "options": [
      { "text": "A. Chỉ xuất hiện trong các mạng hồi quy tuyến tính", "isCorrect": false },
      { "text": "B. Gần cuối mạng để thực hiện phân loại đầu ra", "isCorrect": true },
      { "text": "C. Ngay trước lớp tích chập đầu tiên của mạng", "isCorrect": false },
      { "text": "D. Xen kẽ giữa mọi lớp pooling của mô hình", "isCorrect": false }
    ],
    "explanation": "CNN chia làm 2 pha rõ rệt: Trích xuất đặc trưng không gian (Conv + Pool) và Phân lớp dựa trên các đặc trưng đó (Fully Connected xếp ở cuối mạng)."
  },
  {
    "question": "Nếu không sử dụng padding, kích thước feature map thường sẽ như thế nào?",
    "options": [
      { "text": "A. Không thay đổi dù stride bằng bao nhiêu", "isCorrect": false },
      { "text": "B. Tăng lên theo số lượng lớp tích chập", "isCorrect": false },
      { "text": "C. Giảm dần sau mỗi lần thực hiện tích chập", "isCorrect": true },
      { "text": "D. Giữ nguyên hoàn toàn như ảnh đầu vào", "isCorrect": false }
    ],
    "explanation": "Valid padding (không padding) khiến các phần tử rìa ảnh chỉ được quét ít lần và đường biên co hẹp lại, làm giảm kích thước không gian chiều ngang và chiều dọc của feature map sau mỗi layer."
  },
  {
    "question": "Cho ảnh đầu vào kích thước $96 \\times 96 \\times 3$. Một lớp tích chập sử dụng: kernel: $5 \\times 5$, stride = 3, padding = 3, filters = 128. Kích thước feature map đầu ra là:",
    "options": [
      { "text": "A. 33 x 33 x 128", "isCorrect": true },
      { "text": "B. 32 x 32 x 128", "isCorrect": false },
      { "text": "C. 34 x 34 x 128", "isCorrect": false },
      { "text": "D. 31 x 31 x 128", "isCorrect": false }
    ],
    "explanation": "Áp dụng công thức: Output = ⌊(W - K + 2*P)/S⌋ + 1 = ⌊(96 - 5 + 2*3)/3 Rial + 1 = ⌊97/3⌋ + 1 = 32 + 1 = 33. Số bộ lọc là 128 nên kích thước là 33 x 33 x 128."
  },
  {
    "question": "Xu hướng chung của các kiến trúc CNN hiện đại là gì?",
    "options": [
      { "text": "A. Chuyển toàn bộ dữ liệu ảnh thành văn bản thô", "isCorrect": false },
      { "text": "B. Loại bỏ hoàn toàn convolution khỏi mạng CNN", "isCorrect": false },
      { "text": "C. Tăng hiệu quả học với ít tham số và tính toán hơn (ví dụ dùng Depthwise Separable Conv)", "isCorrect": true },
      { "text": "D. Chỉ tập trung tăng số lớp mà không tối ưu hóa", "isCorrect": false }
    ],
    "explanation": "Các mạng CNN hiện đại (như MobileNet, EfficientNet) luôn tìm cách tối ưu hóa hiệu năng tính toán, giảm dung lượng tham số để có thể chạy được trên các thiết bị phần cứng hạn chế như Edge Devices hay Mobile."
  },
  {
    "question": "LeNet-5 được xem là gì trong lịch sử học sâu?",
    "options": [
      { "text": "A. Thuật toán phân cụm phổ biến trong học máy", "isCorrect": false },
      { "text": "B. Một trong những kiến trúc CNN đầu tiên thành công", "isCorrect": true },
      { "text": "C. Mô hình GAN đầu tiên sinh ảnh tự động", "isCorrect": false },
      { "text": "D. Kiến trúc Transformer đầu tiên cho xử lý ngôn ngữ", "isCorrect": false }
    ],
    "explanation": "LeNet-5 do Yann LeCun thiết kế năm 1998 để nhận diện chữ số viết tay trên séc ngân hàng, đặt nền móng vững chắc cho sự phát triển của mạng tích chập ngày nay."
  },
  {
    "question": "Trong bài toán nhận dạng chữ viết tay đơn giản, dùng kiến trúc quá sâu có thể dẫn đến điều gì?",
    "options": [
      { "text": "A. Khiến mô hình không thể sử dụng pooling layer", "isCorrect": false },
      { "text": "B. Loại bỏ hoàn toàn khả năng học đặc trưng của mạng", "isCorrect": false },
      { "text": "C. Overfitting và tăng chi phí tính toán không cần thiết", "isCorrect": true },
      { "text": "D. Làm cho dữ liệu huấn luyện tự động tăng kích thước", "isCorrect": false }
    ],
    "explanation": "Bài toán nhận dạng chữ viết tay đơn giản (như MNIST) có phân phối dữ liệu khá ít phức tạp. Ép một mô hình quá sâu vào sẽ khiến nó dễ học thuộc lòng nhiễu dữ liệu (Overfitting) và lãng phí tài nguyên GPU."
  },
  {
    "question": "Một ví dụ của bài toán one-to-many trong RNN là gì?",
    "options": [
      { "text": "A. Chuyển chuỗi âm thanh thành một ký tự", "isCorrect": false },
      { "text": "B. Sinh câu văn từ một vector đặc trưng ban đầu (Image Captioning)", "isCorrect": true },
      { "text": "C. Phân loại toàn bộ chuỗi thành một nhãn", "isCorrect": false },
      { "text": "D. Dự đoán một giá trị từ một đầu vào đơn", "isCorrect": false }
    ],
    "explanation": "One-to-many nhận một đầu vào duy nhất (ví dụ: một bức ảnh dạng vector static) và mô hình tuần tự sinh ra một chuỗi đầu ra kéo dài (ví dụ: mô tả nội dung ảnh bằng một câu văn)."
  },
  {
    "question": "Hàm kích hoạt thường dùng trong trạng thái ẩn (hidden state) của RNN là gì?",
    "options": [
      { "text": "A. Không sử dụng hàm kích hoạt nào", "isCorrect": false },
      { "text": "B. Tanh hoặc sigmoid để tạo tính phi tuyến và kiểm soát giá trị", "isCorrect": true },
      { "text": "C. Linear activation cho toàn bộ mô hình", "isCorrect": false },
      { "text": "D. Softmax cho mọi bước thời gian liên tục", "isCorrect": false }
    ],
    "explanation": "Hàm tanh thường là lựa chọn mặc định trong các tầng ẩn RNN nhằm giữ giá trị trạng thái ẩn luôn nằm trong biên giới hạn [-1, 1], tránh hiện tượng giá trị bùng nổ theo chiều sâu thời gian."
  },
  {
    "question": "Bidirectional RNN có đặc điểm gì?",
    "options": [
      { "text": "A. Chỉ dùng một hidden state duy nhất toàn mạng", "isCorrect": false },
      { "text": "B. Loại bỏ hoàn toàn lan truyền ngược lỗi", "isCorrect": false },
      { "text": "C. Xử lý chuỗi theo cả hai hướng thời gian (quá khứ đến tương lai và ngược lại)", "isCorrect": true },
      { "text": "D. Chỉ hoạt động với chuỗi độ dài cố định", "isCorrect": false }
    ],
    "explanation": "Mạng RNN hai chiều (Bi-RNN) ghép hai lớp ẩn độc lập xử lý dữ liệu theo hai hướng xuôi và ngược thời gian, giúp từ hiện tại có thể hiểu ngữ cảnh từ cả phía trước lẫn phía sau câu."
  },
  {
    "question": "Gated Recurrent Unit thường có ưu điểm gì so với LSTM?",
    "options": [
      { "text": "A. Không cần dữ liệu tuần tự để hoạt động", "isCorrect": false },
      { "text": "B. Huấn luyện nhanh hơn nhờ ít tham số hơn", "isCorrect": true },
      { "text": "C. Luôn chính xác hơn trong mọi bài toán chuỗi", "isCorrect": false },
      { "text": "D. Chỉ dùng cho phân tích ảnh y khoa", "isCorrect": false }
    ],
    "explanation": "GRU loại bỏ Cell State, tích hợp cấu trúc cổng gọn gàng hơn (chỉ dùng Reset Gate và Update Gate), ít hơn LSTM 1 cổng nên giảm lượng tham số học và đẩy nhanh tốc độ hội tụ."
  },
  {
    "question": "Tính tổng số tham số học của một lớp GRU có: input size d = 16, hidden size h = 80, sử dụng bias = False.",
    "options": [
      { "text": "A. 22976", "isCorrect": true },
      { "text": "B. 23040", "isCorrect": false },
      { "text": "C. 19200", "isCorrect": false },
      { "text": "D. 3840", "isCorrect": false }
    ],
    "explanation": "Mạng GRU không dùng bias (bias = False) có 3 cổng. Công thức tính tham số là: 3 * (h * d + h * h) = 3 * (80 * 16 + 80 * 80) = 3 * (1280 + 6400) = 3 * 7680 = 22,976 tham số."
  },
  {
    "question": "Trong bài toán nhận dạng giọng nói liên tục, vì sao LSTM thường hiệu quả hơn RNN cơ bản?",
    "options": [
      { "text": "A. Không cần trạng thái ẩn để xử lý dữ liệu tuần tự", "isCorrect": false },
      { "text": "B. Loại bỏ hoàn toàn sai số tích lũy theo thời gian", "isCorrect": false },
      { "text": "C. Chỉ sử dụng một trọng số duy nhất cho toàn chuỗi", "isCorrect": false },
      { "text": "D. Có khả năng duy trì ngữ cảnh âm thanh dài hạn tốt hơn nhờ cơ chế cổng chọn lọc", "isCorrect": true }
    ],
    "explanation": "Dữ liệu âm thanh liên tục có độ dài chuỗi rất lớn. LSTM sở hữu cấu trúc Cell State hoạt động như một băng chuyền thông tin tuyến tính kết hợp các cổng đóng/mở, giúp bảo toàn gradient chạy xa mà không bị triệt tiêu."
  },
  {
    "question": "Một mô hình CNN rất lớn được huấn luyện trên dữ liệu nhỏ nhưng độ chính xác trên tập xác thực (validation) vẫn cao bất thường. Điều nào cần được kiểm tra đầu tiên?",
    "options": [
      { "text": "A. Gradient clipping làm accuracy validation tăng không ổn định", "isCorrect": false },
      { "text": "B. CNN lớn không thể hoạt động với dữ liệu kích thước nhỏ", "isCorrect": false },
      { "text": "C. Batch normalization luôn làm validation accuracy tăng giả tạo", "isCorrect": false },
      { "text": "D. Nguy cơ rò rỉ dữ liệu (Data Leakage) giữa tập huấn luyện và validation", "isCorrect": true }
    ],
    "explanation": "Về lý thuyết lý thuyết mạng quá lớn trên dữ liệu nhỏ chắc chắn bị Overfitting dữ dội (Val thấp). Nếu Val vẫn cao chót vót một cách phi lý, khả năng cao dữ liệu tập Train đã bị lẫn/trùng lặp sang tập Val (Data Leakage)."
  }
];