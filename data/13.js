if (!window.thuVienDe) window.thuVienDe = {};

window.thuVienDe[13] = [
  {
    "question": "Một lợi ích lớn của học sâu là gì?",
    "options": [
      {
        "text": "A. Chỉ dùng cho dữ liệu nhỏ.",
        "isCorrect": false
      },
      {
        "text": "B. Xử lý tốt dữ liệu lớn và phức tạp.",
        "isCorrect": true
      },
      {
        "text": "C. Không cần dữ liệu lớn.",
        "isCorrect": false
      },
      {
        "text": "D. Không cần tính toán phức tạp.",
        "isCorrect": false
      }
    ],
    "explanation": "Sức mạnh cốt lõi của Học sâu (Deep Learning) nằm ở khả năng tự động trích xuất các đặc trưng (feature extraction) từ các tập dữ liệu khổng lồ và cực kỳ phức tạp (như ảnh, video, ngôn ngữ), điều mà các thuật toán học máy truyền thống khó làm được."
  },
  {
    "question": "Một hạn chế của học sâu về mặt môi trường là gì?",
    "options": [
      {
        "text": "A. GPU không hỗ trợ tối ưu phép toán mạng nơ-ron",
        "isCorrect": false
      },
      {
        "text": "B. Học sâu không thể chạy trên trung tâm dữ liệu hiện đại",
        "isCorrect": false
      },
      {
        "text": "C. Mọi mô hình học sâu đều yêu cầu phần cứng riêng biệt",
        "isCorrect": false
      },
      {
        "text": "D. Quá trình huấn luyện mô hình lớn tiêu thụ nhiều năng lượng",
        "isCorrect": true
      }
    ],
    "explanation": "Việc huấn luyện các mạng học sâu khổng lồ (đặc biệt là các mô hình ngôn ngữ lớn LLM) trên hàng nghìn GPU chạy liên tục nhiều tháng trời tiêu thụ một lượng điện năng khổng lồ, đi kèm với đó là lượng lớn khí thải carbon (Carbon Footprint), tạo ra tác động tiêu cực đến môi trường."
  },
  {
    "question": "Nếu weight của một đầu vào mang giá trị âm, điều đó thường có ý nghĩa gì?",
    "options": [
      {
        "text": "A. Đầu vào đó bị loại bỏ hoàn toàn khỏi mạng nơ-ron",
        "isCorrect": false
      },
      {
        "text": "B. Đầu vào đó làm giảm giá trị kích hoạt của nơ-ron",
        "isCorrect": true
      },
      {
        "text": "C. Bias sẽ luôn chuyển thành giá trị âm tương ứng",
        "isCorrect": false
      },
      {
        "text": "D. Nơ-ron không thể tiếp tục quá trình lan truyền tiến",
        "isCorrect": false
      }
    ],
    "explanation": "Trong tổng tuyến tính $z = \\sum(w_i \\cdot x_i) + b$, nếu $w_i$ âm (và $x_i$ dương), tích số này sẽ mang giá trị âm, kéo tổng $z$ xuống. Điều này mang ý nghĩa 'ức chế', làm giảm khả năng nơ-ron đó được kích hoạt."
  },
  {
    "question": "Một mạng nơ-ron đơn giản dùng cho phân loại nhị phân có đầu ra dự đoán cho hai mẫu dữ liệu là: $\\hat{y} = [0.5 \\quad 0.0]$. Nhãn thật của các mẫu dữ liệu tương ứng là: $y = [1 \\quad 1]$. Hàm mất mát Binary cross-entropy (BCE) được tính theo công thức: $\\mathcal{L} = -\\frac{1}{n} \\sum_{i=1}^n y_i \\log(\\hat{y}_i) + (1 - y_i)\\log(1 - \\hat{y}_i)$. Trong đó, log được tính theo cơ số e (log tự nhiên). Hãy tính giá trị hàm mất mát?",
    "options": [
      {
        "text": "A. 8.2096",
        "isCorrect": false
      },
      {
        "text": "B. 4.0",
        "isCorrect": false
      },
      {
        "text": "C. 3.6505",
        "isCorrect": false
      },
      {
        "text": "D. 8.4056",
        "isCorrect": true
      }
    ],
    "explanation": "Khi $\\hat{y} = 0$, $\\ln(0)$ sẽ vô cực (lỗi). Trong thực tế, các framework AI áp dụng 1 hằng số epsilon (thường $\\epsilon = 10^{-7}$) để cắt $\\hat{y}$. \nTính mẫu 1 ($y=1, \\hat{y}=0.5$): $Loss_1 = -1 \\times \\ln(0.5) \\approx 0.693147$.\nTính mẫu 2 ($y=1, \\hat{y}=0.0$): Cắt $\\hat{y} = 10^{-7} \\implies Loss_2 = -1 \\times \\ln(10^{-7}) \\approx 16.118095$.\nTrung bình Loss: $\\frac{0.693147 + 16.118095}{2} = \\frac{16.811242}{2} = 8.405621$. Kết quả là 8.4056."
  },
  {
    "question": "Trong Gradient Descent, mục tiêu của cập nhật trọng số là gì?",
    "options": [
      {
        "text": "A. Tăng dần giá trị gradient để cải thiện độ chính xác",
        "isCorrect": false
      },
      {
        "text": "B. Giữ nguyên bias nhằm ổn định toàn bộ quá trình học",
        "isCorrect": false
      },
      {
        "text": "C. Di chuyển trọng số theo hướng làm giảm hàm mất mát",
        "isCorrect": true
      },
      {
        "text": "D. Chuyển tất cả trọng số về giá trị dương sau mỗi epoch",
        "isCorrect": false
      }
    ],
    "explanation": "Gradient Descent tìm giá trị cực tiểu bằng cách cập nhật các tham số (trọng số) ngược chiều với gradient của hàm mất mát ($w = w - \\alpha \\times \\nabla w$). Mục tiêu tối thượng là tìm ra bộ trọng số sao cho sai số (hàm mất mát) chạm đáy (cực tiểu)."
  },
  {
    "question": "Một kỹ thuật phổ biến để xử lý exploding gradient là gì?",
    "options": [
      {
        "text": "A. Giới hạn độ lớn của đạo hàm (gradient clipping)",
        "isCorrect": true
      },
      {
        "text": "B. Sử dụng batch size bằng đúng kích thước tập dữ liệu",
        "isCorrect": false
      },
      {
        "text": "C. Tăng mạnh tốc độ học để giảm dao động huấn luyện",
        "isCorrect": false
      },
      {
        "text": "D. Loại bỏ toàn bộ hàm kích hoạt phi tuyến khỏi mạng",
        "isCorrect": false
      }
    ],
    "explanation": "Gradient Clipping thiết lập một ngưỡng tối đa (threshold). Nếu quá trình lan truyền ngược sinh ra một gradient khổng lồ vượt ngưỡng này (có nguy cơ gây Exploding Gradient phá vỡ trọng số), thuật toán sẽ tự động 'cắt xén' (scale) nó về lại mức ngưỡng an toàn."
  },
  {
    "question": "Một nguyên nhân phổ biến gây underfitting là gì?",
    "options": [
      {
        "text": "A. Mạng có quá nhiều lớp ẩn và tham số cần tối ưu",
        "isCorrect": false
      },
      {
        "text": "B. Kích thước lô dữ liệu (batch size) quá lớn khiến mô hình ghi nhớ dữ liệu mạnh",
        "isCorrect": false
      },
      {
        "text": "C. Mô hình quá đơn giản so với độ phức tạp của dữ liệu",
        "isCorrect": true
      },
      {
        "text": "D. Dữ liệu huấn luyện bị lặp lại quá nhiều lần liên tiếp",
        "isCorrect": false
      }
    ],
    "explanation": "Underfitting (Mô hình khớp kém) xảy ra khi mô hình không có đủ 'sức chứa' (capacity). Dữ liệu thì phức tạp mà bạn lại chọn một kiến trúc quá ít nơ-ron hoặc quá ít lớp, khiến mạng không đủ khả năng học các quy luật phức tạp đó."
  },
  {
    "question": "Batch normalization có tác dụng chính gì?",
    "options": [
      {
        "text": "A. Loại bỏ hoàn toàn nhu cầu dùng dữ liệu huấn luyện",
        "isCorrect": false
      },
      {
        "text": "B. Giúp quá trình huấn luyện ổn định và nhanh hơn",
        "isCorrect": true
      },
      {
        "text": "C. Tăng kích thước kernel ở mọi lớp tích chập",
        "isCorrect": false
      },
      {
        "text": "D. Chuyển đổi CNN thành mạng hồi quy tuyến tính",
        "isCorrect": false
      }
    ],
    "explanation": "Bằng cách chuẩn hóa dữ liệu đầu ra của các tầng ẩn (đưa trung bình về 0, phương sai về 1), Batch Normalization hạn chế sự thay đổi phân phối nội bộ (Internal Covariate Shift), giúp gradient ổn định hơn, từ đó người kỹ sư có thể đẩy Learning Rate lên cao để mạng học nhanh hơn."
  },
  {
    "question": "Động lực chính giúp CNN học được đặc trưng của ảnh là gì?",
    "options": [
      {
        "text": "A. Việc giữ nguyên toàn bộ trọng số trong suốt huấn luyện",
        "isCorrect": false
      },
      {
        "text": "B. Quá trình loại bỏ hoàn toàn các lớp activation function",
        "isCorrect": false
      },
      {
        "text": "C. Việc tăng kích thước ảnh đầu vào sau mỗi epoch",
        "isCorrect": false
      },
      {
        "text": "D. Quá trình cập nhật trọng số kernel để tối ưu đặc trưng trích xuất",
        "isCorrect": true
      }
    ],
    "explanation": "Trong CNN, các bộ lọc (kernel) khởi đầu mang các giá trị ngẫu nhiên. Nhờ thuật toán Backpropagation và Gradient Descent, CNN liên tục cập nhật các giá trị của bộ lọc này để chúng 'học' cách dò tìm đúng các góc, cạnh và hình thù đặc trưng cần thiết."
  },
  {
    "question": "Tính tổng số tham số học của một lớp tích chập có:- input channels = 1,- output channels (filters) = 8,- kernel size = 5 x 5,- sử dụng bias = True.",
    "options": [
      {
        "text": "A. 208",
        "isCorrect": true
      },
      {
        "text": "B. 201",
        "isCorrect": false
      },
      {
        "text": "C. 6400",
        "isCorrect": false
      },
      {
        "text": "D. 176",
        "isCorrect": false
      }
    ],
    "explanation": "Công thức chuẩn cho một lớp Convolution: $Params = (C_{in} \\times K_w \\times K_h + 1_{bias}) \\times C_{out}$. Thay số liệu: $(1 \\times 5 \\times 5 + 1) \\times 8 = (25 + 1) \\times 8 = 26 \\times 8 = 208$ tham số."
  },
  {
    "question": "ResNet nổi tiếng với kỹ thuật gì?",
    "options": [
      {
        "text": "A. Residual connection giúp huấn luyện mạng sâu",
        "isCorrect": true
      },
      {
        "text": "B. Chuyển CNN thành mạng hồi quy tuyến tính",
        "isCorrect": false
      },
      {
        "text": "C. Chỉ sử dụng average pooling toàn cục",
        "isCorrect": false
      },
      {
        "text": "D. Loại bỏ mọi hàm kích hoạt trong mô hình",
        "isCorrect": false
      }
    ],
    "explanation": "ResNet (Residual Networks) tạo ra cú nhảy vọt bằng cách đưa vào khái niệm Skip Connection (Kết nối tắt). Kỹ thuật này giúp tín hiệu và gradient đi xuyên qua nhiều lớp một cách trơn tru, giúp giới nghiên cứu tự tin xây dựng được những mạng sâu hàng trăm, hàng nghìn lớp."
  },
  {
    "question": "MobileNet sử dụng kỹ thuật nào để giảm tính toán?",
    "options": [
      {
        "text": "A. Kernel kích thước rất lớn cho mọi lớp",
        "isCorrect": false
      },
      {
        "text": "B. Depthwise separable convolution hiệu quả hơn",
        "isCorrect": true
      },
      {
        "text": "C. Attention đa đầu trong toàn bộ kiến trúc",
        "isCorrect": false
      },
      {
        "text": "D. Fully connected layer cực lớn cuối mạng",
        "isCorrect": false
      }
    ],
    "explanation": "Depthwise Separable Convolution phân rã phép tích chập thông thường thành hai bước cực nhẹ: Lọc từng kênh riêng (Depthwise) và Tổ hợp đa kênh (Pointwise $1\\times1$). Sự chia tách này giúp MobileNet chạy siêu tốc trên các thiết bị hạn chế về phần cứng."
  },
  {
    "question": "Nếu ưu tiên tốc độ huấn luyện hơn độ chính xác tối đa, lựa chọn nào thường hợp lý hơn?",
    "options": [
      {
        "text": "A. MobileNet vì số phép tính tương đối thấp",
        "isCorrect": true
      },
      {
        "text": "B. VGG19 vì số lượng tham số cực lớn",
        "isCorrect": false
      },
      {
        "text": "C. ResNet-152 vì độ sâu mạng rất cao",
        "isCorrect": false
      },
      {
        "text": "D. DenseNet-201 vì nhiều kết nối giữa các tầng",
        "isCorrect": false
      }
    ],
    "explanation": "MobileNet đánh đổi một chút hiệu năng chính xác (Accuracy) để cắt bỏ triệt để số lượng phép nhân tích chập khổng lồ, khiến nó là mô hình có tốc độ huấn luyện và thời gian suy luận (Inference time) nhanh bậc nhất."
  },
  {
    "question": "Một ví dụ của bài toán many-to-one trong RNN là gì?",
    "options": [
      {
        "text": "A. Phân loại cảm xúc của cả câu văn đầu vào",
        "isCorrect": true
      },
      {
        "text": "B. Sinh một từ mới từ một ký tự duy nhất",
        "isCorrect": false
      },
      {
        "text": "C. Dự đoán nhiều chuỗi từ một số đầu vào",
        "isCorrect": false
      },
      {
        "text": "D. Chuyển ảnh màu thành ảnh grayscale",
        "isCorrect": false
      }
    ],
    "explanation": "Trong cấu trúc Many-to-One, RNN nhận một chuỗi dài các đầu vào tại nhiều timestep (ví dụ: các từ trong câu 'Bộ phim này rất tuyệt vời'), và chỉ xuất ra duy nhất một nhãn (ví dụ: 'Tích cực' hay 'Tiêu cực') ở bước cuối cùng."
  },
  {
    "question": "Một hạn chế của RNN cơ bản là gì?",
    "options": [
      {
        "text": "A. Khó ghi nhớ thông tin trong chuỗi rất dài",
        "isCorrect": true
      },
      {
        "text": "B. Không sử dụng được hàm kích hoạt phi tuyến",
        "isCorrect": false
      },
      {
        "text": "C. Chỉ hoạt động với dữ liệu hình ảnh màu",
        "isCorrect": false
      },
      {
        "text": "D. Không thể xử lý dữ liệu có thứ tự thời gian",
        "isCorrect": false
      }
    ],
    "explanation": "Vanilla RNN gặp vấn đề chí mạng gọi là Vanishing Gradient. Do chỉ lưu một vector trạng thái ẩn và nhân nó liên tiếp qua mỗi từ trong câu, tín hiệu gradient sẽ tụt về 0 rất nhanh, khiến mạng 'quên sạch' từ đầu tiên khi nó đọc đến cuối một câu văn dài."
  },
  {
    "question": "Forget gate trong Long Short-Term Memory có chức năng gì?",
    "options": [
      {
        "text": "A. Tăng kích thước vector đầu vào của mô hình",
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
        "text": "D. Xóa hoàn toàn hidden state sau mỗi bước",
        "isCorrect": false
      }
    ],
    "explanation": "Cổng quên (Forget Gate) nhận thông tin ngữ cảnh từ bước trước và từ mới ở bước hiện tại, xuất ra một hệ số nằm trong khoảng $(0, 1)$ thông qua hàm Sigmoid để quyết định xem những thông tin nào trên luồng Cell State đã lỗi thời và cần được 'quên đi'."
  },
  {
    "question": "Một lợi ích của Bidirectional RNN là gì?",
    "options": [
      {
        "text": "A. Không cần dữ liệu tuần tự để huấn luyện",
        "isCorrect": false
      },
      {
        "text": "B. Giảm hidden state xuống còn một chiều duy nhất",
        "isCorrect": false
      },
      {
        "text": "C. Loại bỏ hoàn toàn hiện tượng overfitting",
        "isCorrect": false
      },
      {
        "text": "D. Khai thác được cả ngữ cảnh trước và sau",
        "isCorrect": true
      }
    ],
    "explanation": "Bi-RNN chạy 2 luồng: đọc từ trái qua phải và đọc từ phải qua trái. Nhờ vậy, từ hiện tại không chỉ nhận được thông tin ngữ cảnh từ các từ đứng trước nó, mà còn hiểu được cả mạch ý nghĩa của các từ xuất hiện sau nó."
  },
  {
    "question": "Tính tổng số tham số học của một lớp GRU có:- input size d = 32,- hidden size h = 100,- sử dụng bias = True.",
    "options": [
      {
        "text": "A. 12768",
        "isCorrect": false
      },
      {
        "text": "B. 39600",
        "isCorrect": false
      },
      {
        "text": "C. 39900",
        "isCorrect": true
      },
      {
        "text": "D. 9900",
        "isCorrect": false
      }
    ],
    "explanation": "Theo công thức chuẩn của PyTorch cho GRU (sử dụng 3 cổng và đầy đủ bias): $Params = 3 \\times (h \\times d + h^2 + h)$. \nThay số vào: $3 \\times (100 \\times 32 + 100^2 + 100) = 3 \\times (3200 + 10000 + 100) = 3 \\times 13300 = 39,900$ tham số."
  },
  {
    "question": "Một ưu thế của GRU so với LSTM trong triển khai thực tế là gì?",
    "options": [
      {
        "text": "A. Tốc độ huấn luyện và suy luận thường nhanh hơn",
        "isCorrect": true
      },
      {
        "text": "B. Không cần sử dụng lan truyền ngược qua thời gian",
        "isCorrect": false
      },
      {
        "text": "C. Luôn ghi nhớ chuỗi dài tốt hơn mọi mô hình",
        "isCorrect": false
      },
      {
        "text": "D. Có nhiều cổng điều khiển hơn nên biểu diễn mạnh hơn",
        "isCorrect": false
      }
    ],
    "explanation": "GRU được tinh giản so với LSTM (chỉ còn 2 cổng thay vì 3 cổng, gộp cell state vào hidden state). Do đó số lượng phương trình và tham số ít hơn hẳn, giúp thời gian huấn luyện (Train) và thời gian thực thi (Inference) nhanh hơn đáng kể."
  },
  {
    "question": "Một nguyên nhân khiến học chuyển đổi (transfer learning) hiệu quả là gì?",
    "options": [
      {
        "text": "A. Mọi đặc trưng học được đều giống nhau giữa mọi bài toán",
        "isCorrect": false
      },
      {
        "text": "B. Pretrained model luôn có số tham số nhỏ hơn mô hình mới",
        "isCorrect": false
      },
      {
        "text": "C. Các tầng thấp thường học đặc trưng tổng quát có thể tái sử dụng",
        "isCorrect": true
      },
      {
        "text": "D. Transfer learning loại bỏ hoàn toàn nhu cầu fine-tuning mô hình",
        "isCorrect": false
      }
    ],
    "explanation": "Một quy luật tự nhiên trong CNN: các tầng sâu học các vật thể phức tạp riêng biệt cho dataset, trong khi các tầng thấp (gần đầu vào) thường học những đặc trưng rất cơ bản như gờ, cạnh, góc, vân sáng tối. Những đặc trưng nền tảng này xuất hiện ở mọi bức ảnh trên thế giới, nên hoàn toàn có thể 'tái sử dụng' (transfer) cho một bài toán khác mà không cần huấn luyện lại từ đầu."
  }
];
