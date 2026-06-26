if (!window.thuVienDe) window.thuVienDe = {};

window.thuVienDe[20] = [
  {
    "question": "Học sâu (deep learning) là một nhánh của học máy (machine learning) tập trung vào việc sử dụng:",
    "options": [
      {
        "text": "A. Các quy tắc if-then-else để ra quyết định.",
        "isCorrect": false
      },
      {
        "text": "B. Các mạng nơ ron nhân tạo với nhiều lớp (mạng nơ-ron sâu) để học các biểu diễn trừu tượng của dữ liệu.",
        "isCorrect": true
      },
      {
        "text": "C. Các thuật toán tìm kiếm để tìm kiếm thông tin.",
        "isCorrect": false
      },
      {
        "text": "D. Các hệ thống chuyên gia để lưu trữ kiến thức.",
        "isCorrect": false
      }
    ],
    "explanation": "Đặc trưng của Học sâu (Deep Learning) chính là sử dụng các Mạng Nơ-ron Nhân tạo có cấu trúc 'sâu' (nhiều lớp ẩn - hidden layers) để tự động học các đặc trưng dữ liệu từ cấp độ thấp đến trừu tượng cao."
  },
  {
    "question": "Tại sao mô hình học sâu thường được gọi là \"hộp đen\" (black box)?",
    "options": [
      {
        "text": "A. Học sâu không sử dụng bất kỳ hàm kích hoạt nào",
        "isCorrect": false
      },
      {
        "text": "B. Mọi trọng số trong mạng luôn giữ nguyên khi huấn luyện",
        "isCorrect": false
      },
      {
        "text": "C. Mô hình chỉ hoạt động với dữ liệu màu đen trắng",
        "isCorrect": false
      },
      {
        "text": "D. Khó giải thích chi tiết cách mô hình đưa ra quyết định",
        "isCorrect": true
      }
    ],
    "explanation": "Với hàng triệu đến hàng tỷ tham số (trọng số) đan xen nhau qua các hàm phi tuyến, con người gần như không thể truy vết ngược hoặc diễn dịch bằng lời chính xác lý do tại sao mạng nơ-ron lại đưa ra một dự đoán cụ thể. Đây là bài toán Explainable AI (XAI) đang được nghiên cứu mạnh."
  },
  {
    "question": "Nếu weight của một đầu vào mang giá trị âm, điều đó thường có ý nghĩa gì?",
    "options": [
      {
        "text": "A. Đầu vào đó làm giảm giá trị kích hoạt của nơ-ron",
        "isCorrect": true
      },
      {
        "text": "B. Đầu vào đó bị loại bỏ hoàn toàn khỏi mạng nơ-ron",
        "isCorrect": false
      },
      {
        "text": "C. Nơ-ron không thể tiếp tục quá trình lan truyền tiến",
        "isCorrect": false
      },
      {
        "text": "D. Bias sẽ luôn chuyển thành giá trị âm tương ứng",
        "isCorrect": false
      }
    ],
    "explanation": "Trong phép tính tổng có trọng số (weighted sum) $z = \\sum(w_i * x_i) + b$, nếu $w_i$ âm (và $x_i$ dương), nó sẽ kéo giá trị $z$ xuống thấp. Cụ thể, nó có tác dụng 'ức chế' (inhibit) tín hiệu truyền qua nơ-ron đó."
  },
  {
    "question": "Cho một mạng MLP 1 lớp nơ-ron với ma trận trọng số $W = \\begin{bmatrix} -1.0 & 2.3 & -1.9 \\\\ -2.0 & -0.7 & -1.4 \\end{bmatrix}$, với hệ số bias $b = \\begin{bmatrix} -1.0 \\\\ -1.5 \\end{bmatrix}$. Tính đầu ra của mạng, với hàm kích hoạt tanh và đầu vào $x = [6.5 \\quad 6.5 \\quad 8.0]^T$?",
    "options": [
      {
        "text": "A. $[0.0032 \\quad 0.0]^T$",
        "isCorrect": false
      },
      {
        "text": "B. $[0.0004 \\quad 0.0]^T$",
        "isCorrect": false
      },
      {
        "text": "C. $[-1.0 \\quad -1.0]^T$",
        "isCorrect": true
      },
      {
        "text": "D. $[0.0012 \\quad 0.0]^T$",
        "isCorrect": false
      }
    ],
    "explanation": "Tính $z = Wx + b$. \nDòng 1: (-1.0*6.5) + (2.3*6.5) + (-1.9*8.0) - 1.0 = -6.5 + 14.95 - 15.2 - 1.0 = -7.75. Mà tanh(-7.75) ≈ -1.0.\nDòng 2: (-2.0*6.5) + (-0.7*6.5) + (-1.4*8.0) - 1.5 = -13.0 - 4.55 - 11.2 - 1.5 = -30.25. Mà tanh(-30.25) ≈ -1.0.\nKết quả là [-1.0, -1.0]^T."
  },
  {
    "question": "Một nguyên nhân khiến SGD có thể thoát khỏi cực tiểu cục bộ là gì?",
    "options": [
      {
        "text": "A. SGD luôn sử dụng learning rate tăng dần theo thời gian",
        "isCorrect": false
      },
      {
        "text": "B. Bias được khởi tạo ngẫu nhiên sau mỗi epoch huấn luyện",
        "isCorrect": false
      },
      {
        "text": "C. Hàm mất mát tự động chuyển thành dạng phi tuyến mạnh",
        "isCorrect": false
      },
      {
        "text": "D. Gradient nhiễu do cập nhật trên từng mẫu dữ liệu nhỏ",
        "isCorrect": true
      }
    ],
    "explanation": "Stochastic Gradient Descent (SGD) không tính gradient trên toàn bộ tập dữ liệu mà tính trên từng mẫu nhỏ (hoặc mini-batch). Sự 'nhiễu' (noise) này tạo ra các bước nhảy ngoằn ngoèo, ngẫu nhiên giúp nó có động lượng văng ra khỏi các hố cực tiểu cục bộ nông (local minima)."
  },
  {
    "question": "Dấu hiệu phổ biến của overfitting là gì?",
    "options": [
      {
        "text": "A. Gradient của toàn bộ mạng luôn dao động quanh giá trị 0",
        "isCorrect": false
      },
      {
        "text": "B. Độ chính xác trên tập huấn luyện cao nhưng độ chính xác trên tập xác thực thấp đáng kể",
        "isCorrect": true
      },
      {
        "text": "C. Độ chính xác của tập huấn luyện và tập xác thực cùng tăng ổn định qua từng epoch",
        "isCorrect": false
      },
      {
        "text": "D. Hàm mất mát của tập huấn luyện và tập xác thực đều duy trì ở mức rất cao",
        "isCorrect": false
      }
    ],
    "explanation": "Overfitting xảy ra khi mô hình 'học vẹt' cả các chi tiết nhiễu trong tập Train. Dấu hiệu rõ nhất trên biểu đồ là đường Loss của tập Train tiếp tục đi xuống, trong khi đường Loss của tập Val chạm đáy rồi bắt đầu đi ngược lên lại."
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
        "text": "C. Độ chính xác trên tập huấn luyện và xác thực luôn bằng nhau tuyệt đối",
        "isCorrect": false
      },
      {
        "text": "D. Trọng số cập nhật quá mạnh gây mất ổn định huấn luyện",
        "isCorrect": true
      }
    ],
    "explanation": "Khi gradient bùng nổ (thành các số cực lớn), thuật toán cập nhật sẽ cộng một lượng khổng lồ vào các trọng số. Điều này khiến đồ thị cập nhật văng qua lại vô định, làm giá trị Loss thành NaN (Not a Number) và mô hình sụp đổ hoàn toàn."
  },
  {
    "question": "Vai trò của lớp softmax ở cuối CNN là gì?",
    "options": [
      {
        "text": "A. Thay thế hoàn toàn hàm mất mát cross-entropy",
        "isCorrect": false
      },
      {
        "text": "B. Tăng kích thước feature map sau tích chập",
        "isCorrect": false
      },
      {
        "text": "C. Chuyển đầu ra thành xác suất cho các lớp phân loại",
        "isCorrect": true
      },
      {
        "text": "D. Giảm số lượng dữ liệu huấn luyện cần thiết",
        "isCorrect": false
      }
    ],
    "explanation": "Hàm Softmax lấy các giá trị thực (logits) ở lớp cuối cùng và 'ép' chúng thành một phân phối xác suất: tất cả các giá trị nằm trong khoảng [0, 1] và tổng của chúng bằng đúng 1."
  },
  {
    "question": "Padding trong CNN được sử dụng để làm gì?",
    "options": [
      {
        "text": "A. Tăng tốc độ học bằng cách giảm số tham số",
        "isCorrect": false
      },
      {
        "text": "B. Chuyển đổi ảnh màu sang ảnh đen trắng",
        "isCorrect": false
      },
      {
        "text": "C. Xóa hoàn toàn các điểm ảnh ở vùng biên của ảnh",
        "isCorrect": false
      },
      {
        "text": "D. Bổ sung thêm giá trị biên để kiểm soát kích thước đầu ra",
        "isCorrect": true
      }
    ],
    "explanation": "Phép tích chập thông thường sẽ làm ảnh nhỏ dần đi và bỏ sót thông tin ở viền. Padding (chèn thêm viền số 0 xung quanh ảnh) giúp giữ nguyên kích thước không gian (spatial size) của Feature map sau khi tích chập."
  },
  {
    "question": "Cho ảnh đầu vào kích thước $64 \\times 64 \\times 3$. Một lớp tích chập sử dụng:- kernel: $5 \\times 5$,- stride = 3,- padding = 1,- filters = 16. Kích thước feature map đầu ra là:",
    "options": [
      {
        "text": "A. $21 \\times 21 \\times 16$",
        "isCorrect": true
      },
      {
        "text": "B. $62 \\times 62 \\times 16$",
        "isCorrect": false
      },
      {
        "text": "C. $22 \\times 22 \\times 16$",
        "isCorrect": false
      },
      {
        "text": "D. $20 \\times 20 \\times 16$",
        "isCorrect": false
      }
    ],
    "explanation": "Công thức: $Size = \\lfloor \\frac{W_{in} - K + 2P}{S} \\rfloor + 1$. Thay số: $\\lfloor \\frac{64 - 5 + 2(1)}{3} \\rfloor + 1 = \\lfloor \\frac{61}{3} \\rfloor + 1 = 20 + 1 = 21$. Vì dùng 16 filters nên kết quả là ma trận $21 \\times 21 \\times 16$."
  },
  {
    "question": "MobileNet sử dụng kỹ thuật nào để giảm tính toán?",
    "options": [
      {
        "text": "A. Kernel kích thước rất lớn cho mọi lớp",
        "isCorrect": false
      },
      {
        "text": "B. Fully connected layer cực lớn cuối mạng",
        "isCorrect": false
      },
      {
        "text": "C. Attention đa đầu trong toàn bộ kiến trúc",
        "isCorrect": false
      },
      {
        "text": "D. Depthwise separable convolution hiệu quả hơn",
        "isCorrect": true
      }
    ],
    "explanation": "Thay vì dùng một bước Tích chập tiêu chuẩn (Standard Conv) đắt đỏ, MobileNet tách nó làm hai bước: Depthwise Conv (chỉ trích xuất không gian trên từng kênh màu) sau đó là Pointwise Conv (1x1) để trộn các kênh lại. Cách này giảm lượng tính toán từ 8-9 lần."
  },
  {
    "question": "Kiến trúc LeNet-5 được thiết kế ban đầu chủ yếu cho nhiệm vụ nào?",
    "options": [
      {
        "text": "A. Sinh văn bản tự động bằng mô hình ngôn ngữ lớn",
        "isCorrect": false
      },
      {
        "text": "B. Nhận dạng chữ số viết tay trong dữ liệu hình ảnh",
        "isCorrect": true
      },
      {
        "text": "C. Phân tích chuỗi thời gian trong thị trường chứng khoán",
        "isCorrect": false
      },
      {
        "text": "D. Tối ưu hóa đường đi cho robot công nghiệp",
        "isCorrect": false
      }
    ],
    "explanation": "LeNet-5 (1998) do Yann LeCun tiên phong thiết kế được ứng dụng trực tiếp tại các ngân hàng Mỹ thời điểm đó để đọc và nhận dạng mã zip/chữ số viết tay trên các tấm séc tự động."
  },
  {
    "question": "Nếu cần mô hình nhẹ để triển khai trên thiết bị IoT chạy pin, kiến trúc nào phù hợp nhất?",
    "options": [
      {
        "text": "A. SqueezeNet vì kích thước mô hình rất nhỏ",
        "isCorrect": true
      },
      {
        "text": "B. ResNet-152 vì độ sâu mạng rất cao",
        "isCorrect": false
      },
      {
        "text": "C. DenseNet-264 vì kết nối mọi lớp với nhau",
        "isCorrect": false
      },
      {
        "text": "D. VGG19 vì có số lượng tham số cực lớn",
        "isCorrect": false
      }
    ],
    "explanation": "SqueezeNet sử dụng các khối Fire Modules để nén lượng tham số xuống cực kỳ thấp (nhỏ hơn AlexNet 50 lần nhưng vẫn giữ độ chính xác tương đương), cực kỳ lý tưởng cho IoT và nhúng."
  },
  {
    "question": "Trong RNN, dữ liệu được xử lý như thế nào?",
    "options": [
      {
        "text": "A. Chỉ xử lý phần tử cuối cùng của chuỗi",
        "isCorrect": false
      },
      {
        "text": "B. Đồng thời toàn bộ chuỗi trong một phép tính",
        "isCorrect": false
      },
      {
        "text": "C. Theo thứ tự ngẫu nhiên không phụ thuộc thời gian",
        "isCorrect": false
      },
      {
        "text": "D. Theo từng bước tuần tự của chuỗi dữ liệu",
        "isCorrect": true
      }
    ],
    "explanation": "Recurrent Neural Network xử lý dữ liệu theo thời gian (timesteps). Nó đọc từng từ/phần tử một một cách tuần tự (từ trái qua phải), duy trì trạng thái ẩn để mang thông tin từ quá khứ đến hiện tại."
  },
  {
    "question": "Trong bài toán many-to-many của học sâu, đặc điểm nào phân biệt rõ nhất giữa bài toán aligned và unaligned?",
    "options": [
      {
        "text": "A. Bài toán aligned có số lượng đầu vào và đầu ra tương ứng theo từng bước thời gian, còn unaligned thì không cần sự tương ứng trực tiếp này",
        "isCorrect": true
      },
      {
        "text": "B. Bài toán aligned luôn sử dụng GRU thay vì LSTM, trong khi unaligned chỉ sử dụng RNN cơ bản",
        "isCorrect": false
      },
      {
        "text": "C. Bài toán aligned chỉ áp dụng cho dữ liệu văn bản, còn unaligned chủ yếu dùng cho dữ liệu hình ảnh",
        "isCorrect": false
      },
      {
        "text": "D. Bài toán aligned luôn yêu cầu chuỗi đầu vào dài hơn chuỗi đầu ra, còn unaligned thì ngược lại",
        "isCorrect": false
      }
    ],
    "explanation": "Aligned (như gán nhãn POS từ loại) cần sự đồng bộ 1-1 chặt chẽ giữa số từ vào và số nhãn ra. Unaligned (Machine Translation - Seq2Seq) thì độ dài câu đầu vào và độ dài câu dịch ra thường không bằng nhau và cấu trúc ngữ pháp cũng đảo lộn."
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
        "text": "C. Không cần dữ liệu tuần tự để huấn luyện",
        "isCorrect": false
      },
      {
        "text": "D. Giảm hidden state xuống còn một chiều duy nhất",
        "isCorrect": false
      }
    ],
    "explanation": "Bi-RNN chạy một luồng đọc xuôi câu và một luồng đọc ngược câu. Nhờ vậy, khi xét một từ ở giữa câu, mô hình biết được cả các từ đứng trước nó và các từ đứng sau nó, hiểu trọn vẹn ngữ nghĩa hơn."
  },
  {
    "question": "Gated Recurrent Unit khác với LSTM ở điểm nào?",
    "options": [
      {
        "text": "A. Loại bỏ hoàn toàn lan truyền ngược lỗi",
        "isCorrect": false
      },
      {
        "text": "B. Chỉ hoạt động trên dữ liệu văn bản ngắn",
        "isCorrect": false
      },
      {
        "text": "C. Có cấu trúc đơn giản hơn với ít cổng hơn",
        "isCorrect": true
      },
      {
        "text": "D. Không sử dụng hidden state trong mô hình",
        "isCorrect": false
      }
    ],
    "explanation": "LSTM sử dụng 3 cổng (Input, Forget, Output) và một Cell State riêng lẻ. GRU (ra đời sau) được tinh giản hóa, chỉ sử dụng 2 cổng (Reset, Update) và gộp chung Cell State vào Hidden State."
  },
  {
    "question": "Tính tổng số tham số học của một lớp LSTM có:- input size d = 16,- hidden size h = 20,- sử dụng bias = False.",
    "options": [
      {
        "text": "A. 1600",
        "isCorrect": false
      },
      {
        "text": "B. 2624",
        "isCorrect": false
      },
      {
        "text": "C. 2880",
        "isCorrect": true
      },
      {
        "text": "D. 2304",
        "isCorrect": false
      }
    ],
    "explanation": "Công thức LSTM khi không dùng bias: $Params = 4 \\times (h \\times d + h \\times h)$. Thay số: $4 \\times (20 \\times 16 + 20 \\times 20) = 4 \\times (320 + 400) = 4 \\times 720 = 2880$ tham số."
  },
  {
    "question": "Một điểm mạnh của RNN cơ bản là gì?",
    "options": [
      {
        "text": "A. Có khả năng attention tự động trên chuỗi dài",
        "isCorrect": false
      },
      {
        "text": "B. Luôn ghi nhớ thông tin dài hạn tốt hơn LSTM",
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
    "explanation": "So với LSTM hay GRU (nhiều cổng phức tạp), Vanilla RNN chỉ gồm một phép nhân ma trận và một hàm kích hoạt Tanh. Nó cực kỳ nhẹ, chạy nhanh, nên rất tối ưu cho các bài toán chỉ yêu cầu ghi nhớ ngữ cảnh ngắn."
  },
  {
    "question": "Một hệ thống nhận dạng khuôn mặt hoạt động tốt trên dữ liệu huấn luyện nhưng kém với nhóm người ít xuất hiện trong tập huấn luyện. Điều này phản ánh vấn đề gì?",
    "options": [
      {
        "text": "A. CNN không thể học đặc trưng khuôn mặt từ dữ liệu mất cân bằng",
        "isCorrect": false
      },
      {
        "text": "B. Thiên lệch dữ liệu làm mô hình tổng quát hóa không công bằng",
        "isCorrect": true
      },
      {
        "text": "C. Độ chính xác cao luôn đồng nghĩa mô hình thiếu tính công bằng",
        "isCorrect": false
      },
      {
        "text": "D. Batch normalization làm mô hình chỉ học dữ liệu đa số",
        "isCorrect": false
      }
    ],
    "explanation": "Đây là vấn đề Bias/Fairness rất kinh điển trong AI. Nếu tập huấn luyện chủ yếu chứa khuôn mặt của người da trắng (thiên lệch dữ liệu), mô hình sẽ học cực tốt trên nhóm này nhưng nhận diện sai lệch trầm trọng đối với người da màu hoặc các nhóm thiểu số khác."
  }
];
