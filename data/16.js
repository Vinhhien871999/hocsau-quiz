if (!window.thuVienDe) window.thuVienDe = {};

window.thuVienDe[16] = [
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
    "question": "Một lợi ích của mini-batch Gradient Descent là gì?",
    "options": [
      {
        "text": "A. Cân bằng giữa tốc độ tính toán và độ ổn định cập nhật",
        "isCorrect": true
      },
      {
        "text": "B. Loại bỏ hoàn toàn nhu cầu sử dụng dữ liệu kiểm thử",
        "isCorrect": false
      },
      {
        "text": "C. Không còn cần lan truyền ngược trong mạng nơ-ron sâu",
        "isCorrect": false
      },
      {
        "text": "D. Đảm bảo gradient luôn chính xác tuyệt đối mọi thời điểm",
        "isCorrect": false
      }
    ],
    "explanation": "Mini-batch Gradient Descent chia dữ liệu thành các nhóm nhỏ. Cách này nhanh hơn Stochastic GD nhờ tính toán song song trên GPU và ổn định hơn so với việc cập nhật theo từng mẫu đơn lẻ."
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
    "question": "CNN thường được áp dụng nhiều trong lĩnh vực nào?",
    "options": [
      {
        "text": "A. Quản lý cơ sở dữ liệu quan hệ truyền thống",
        "isCorrect": false
      },
      {
        "text": "B. Nén tệp văn bản bằng thuật toán Huffman",
        "isCorrect": false
      },
      {
        "text": "C. Nhận dạng và phân tích hình ảnh máy tính",
        "isCorrect": true
      },
      {
        "text": "D. Điều khiển hệ điều hành thời gian thực",
        "isCorrect": false
      }
    ],
    "explanation": "Nhờ cấu trúc các lớp tích chập có khả năng trích xuất đặc trưng không gian, CNN là kiến trúc tiêu chuẩn và hiệu quả nhất cho các bài toán về thị giác máy tính."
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
    "question": "ResNet thường dùng loại kết nối nào?",
    "options": [
      {
        "text": "A. Graph connection cho dữ liệu mạng xã hội",
        "isCorrect": false
      },
      {
        "text": "B. Recurrent connection cho dữ liệu tuần tự",
        "isCorrect": false
      },
      {
        "text": "C. Skip connection giữa các block mạng sâu",
        "isCorrect": true
      },
      {
        "text": "D. Attention connection trong Transformer encoder",
        "isCorrect": false
      }
    ],
    "explanation": "ResNet giới thiệu cơ chế 'kết nối tắt' (skip connection hoặc shortcut connection) giúp cộng trực tiếp đầu vào của một khối vào đầu ra của nó. Điều này giúp dòng gradient truyền đi dễ dàng hơn, giải quyết vấn đề triệt tiêu gradient trong các mạng cực sâu."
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
        "text": "C. Bài toán aligned có số lượng đầu vào và đầu ra tương ứng theo từng bước thời gian, còn unaligned thì không cần sự tương ứng trực tiếp này",
        "isCorrect": true
      },
      {
        "text": "D. Bài toán aligned chỉ áp dụng cho dữ liệu văn bản, còn unaligned chủ yếu dùng cho dữ liệu hình ảnh",
        "isCorrect": false
      }
    ],
    "explanation": "Aligned many-to-many (như gắn nhãn từ loại) yêu cầu tại mỗi bước t đầu vào phải có một đầu ra tương ứng. Unaligned many-to-many (như dịch máy) cho phép độ dài chuỗi đầu vào và đầu ra khác nhau và không cần ánh xạ 1-1 theo thời gian."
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
    "question": "Trong bài toán dịch máy, encoder của mô hình seq2seq thường làm gì?",
    "options": [
      {
        "text": "A. Mã hóa chuỗi đầu vào thành biểu diễn ngữ cảnh",
        "isCorrect": true
      },
      {
        "text": "B. Sinh trực tiếp toàn bộ chuỗi đầu ra cuối cùng",
        "isCorrect": false
      },
      {
        "text": "C. Loại bỏ hoàn toàn thông tin ngữ nghĩa câu",
        "isCorrect": false
      },
      {
        "text": "D. Chuyển đổi dữ liệu văn bản thành ảnh màu",
        "isCorrect": false
      }
    ],
    "explanation": "Bộ mã hóa (Encoder) nhận chuỗi đầu vào và tóm tắt nó thành một vector trạng thái (thường là hidden state cuối cùng), đại diện cho ý nghĩa toàn bộ câu nguồn trước khi đưa vào bộ giải mã (Decoder)."
  },
  {
    "question": "Tính tổng số tham số học của một lớp GRU có:- input size d = 32,- hidden size h = 100,- sử dụng bias = True.",
    "options": [
      {
        "text": "A. 12768",
        "isCorrect": false
      },
      {
        "text": "B. 9900",
        "isCorrect": false
      },
      {
        "text": "C. 39900",
        "isCorrect": true
      },
      {
        "text": "D. 39600",
        "isCorrect": false
      }
    ],
    "explanation": "Một tế bào GRU có 3 cổng (Reset, Update, New). Mỗi cổng có các tham số: W_ih (h x d), W_hh (h x h) và 2 bias (b_i, b_h cùng kích thước h). Tính theo công thức chuẩn lý thuyết 3 * (h^2 + dh + h) ta có: 3 * (10000 + 3200 + 100) = 39,900 tham số học."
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
  }
];
