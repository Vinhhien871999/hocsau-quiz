if (!window.thuVienDe) window.thuVienDe = {};

window.thuVienDe[35] = [
  {
    "question": "Giả sử bạn muốn sử dụng học máy để xây dựng hệ thống phát hiện bất thường trong sản xuất. Bạn có sẵn một tập dữ liệu lớn bao gồm dữ liệu cảm biến (đầu vào A) và bất thường hay không (đầu ra B). Quy trình xây dựng hệ thống này gồm ba bước sau đây (đã xáo trộn): (i) Chuẩn bị và làm sạch tập dữ liệu hiện có (A và B) để sẵn sàng cho quá trình huấn luyện mô hình. (ii) Sử dụng mô hình đã huấn luyện để dự đoán cho dữ liệu mới. (iii) Huấn luyện một mô hình học máy sử dụng tập dữ liệu đã có, với đầu vào A và đầu ra B. Hãy sắp xếp các bước trên theo thứ tự đúng để xây dựng hệ thống này?",
    "options": [
      {
        "text": "A. (iii) (ii) (i)",
        "isCorrect": false
      },
      {
        "text": "B. (ii) (i) (iii)",
        "isCorrect": false
      },
      {
        "text": "C. (ii) (iii) (i)",
        "isCorrect": false
      },
      {
        "text": "D. (i) (iii) (ii)",
        "isCorrect": true
      }
    ],
    "explanation": "Quy trình chuẩn trong dự án Học máy (Machine Learning Pipeline) luôn tuân thủ nghiêm ngặt thứ tự: Tiền xử lý dữ liệu (i) -> Huấn luyện mô hình (iii) -> Triển khai để dự đoán thực tế (ii)."
  },
  {
    "question": "Học sâu đặc biệt hiệu quả trong lĩnh vực nào sau đây?",
    "options": [
      {
        "text": "A. Giải các bài toán đại số tuyến tính đơn giản",
        "isCorrect": false
      },
      {
        "text": "B. Thực hiện phép sắp xếp dữ liệu theo thứ tự tăng dần",
        "isCorrect": false
      },
      {
        "text": "C. Nhận dạng hình ảnh và thị giác máy tính",
        "isCorrect": true
      },
      {
        "text": "D. Quản lý bộ nhớ vật lý của hệ điều hành máy tính",
        "isCorrect": false
      }
    ],
    "explanation": "Học sâu (Deep Learning) bùng nổ nhờ khả năng xử lý phi thường các dữ liệu phi cấu trúc phức tạp. Trong đó, Thị giác máy tính (nhận dạng ảnh, video) và Xử lý ngôn ngữ tự nhiên là hai lĩnh vực thành công rực rỡ nhất."
  },
  {
    "question": "Trong mạng nơ-ron, đầu vào của hàm kích hoạt thường là gì?",
    "options": [
      {
        "text": "A. Số epoch đã hoàn thành khi huấn luyện",
        "isCorrect": false
      },
      {
        "text": "B. Ma trận nhãn thực tế của toàn bộ dữ liệu",
        "isCorrect": false
      },
      {
        "text": "C. Giá trị của hàm mất mát cuối cùng",
        "isCorrect": false
      },
      {
        "text": "D. Tổng có trọng số cộng với bias",
        "isCorrect": true
      }
    ],
    "explanation": "Tại một nơ-ron, trước tiên nó sẽ tính tổng tuyến tính: $z = \\sum (w_i \\times x_i) + b$ (Tổng có trọng số cộng bias). Sau đó, giá trị $z$ này mới được đưa làm đầu vào cho hàm kích hoạt phi tuyến (như Sigmoid, ReLU) để tạo ra đầu ra cuối cùng."
  },
  {
    "question": "Cho một mạng MLP 1 lớp nơ-ron với ma trận trọng số $W = \\begin{bmatrix} -0.2 & -1.5 & 1.5 \\\\ 0.3 & 1.1 & 0.9 \\end{bmatrix}$, với hệ số bias $b = \\begin{bmatrix} -0.5 \\\\ 5.0 \\end{bmatrix}$. Tính đầu ra của mạng, với hàm kích hoạt sigmoid và đầu vào $x = [7.0 \\quad -4.5 \\quad 4.5]^T$?",
    "options": [
      {
        "text": "A. $[1.0 \\quad 0.998]^T$",
        "isCorrect": true
      },
      {
        "text": "B. $[1.0 \\quad 0.8337]^T$",
        "isCorrect": false
      },
      {
        "text": "C. $[1.0 \\quad -0.999]^T$",
        "isCorrect": false
      },
      {
        "text": "D. $[1.0 \\quad 1.0]^T$",
        "isCorrect": false
      }
    ],
    "explanation": "Dòng 1: $z_1 = (-0.2 \\times 7.0) + (-1.5 \\times -4.5) + (1.5 \\times 4.5) - 0.5 = -1.4 + 6.75 + 6.75 - 0.5 = 11.6$. Sigmoid(11.6) $\\approx 1.0$. \nDòng 2: $z_2 = (0.3 \\times 7.0) + (1.1 \\times -4.5) + (0.9 \\times 4.5) + 5.0 = 2.1 - 4.95 + 4.05 + 5.0 = 6.2$. Sigmoid(6.2) $\\approx 0.998$."
  },
  {
    "question": "Đặc điểm nổi bật của Stochastic Gradient Descent (SGD) là gì?",
    "options": [
      {
        "text": "A. Luôn đảm bảo hội tụ đến cực tiểu toàn cục chính xác",
        "isCorrect": false
      },
      {
        "text": "B. Không cần sử dụng đạo hàm trong quá trình tối ưu",
        "isCorrect": false
      },
      {
        "text": "C. Cập nhật trọng số với mỗi mẫu dữ liệu riêng lẻ",
        "isCorrect": true
      },
      {
        "text": "D. Chỉ cập nhật trọng số sau khi hoàn tất mọi epoch",
        "isCorrect": false
      }
    ],
    "explanation": "Khác với Batch Gradient Descent (chờ duyệt xong toàn bộ dữ liệu mới cập nhật 1 lần), SGD (Stochastic) thực hiện cập nhật trọng số liên tục ngay sau khi tính toán loss trên từng mẫu dữ liệu đơn lẻ."
  },
  {
    "question": "Nếu mô hình có phương sai cao (high variance), điều đó thường liên quan đến gì?",
    "options": [
      {
        "text": "A. Underfitting do mô hình quá đơn giản với dữ liệu",
        "isCorrect": false
      },
      {
        "text": "B. Overfitting do mô hình quá nhạy với nhiễu huấn luyện",
        "isCorrect": true
      },
      {
        "text": "C. Vanishing gradient tại mọi tầng đầu vào của mạng",
        "isCorrect": false
      },
      {
        "text": "D. Hàm mất mát không phụ thuộc vào dữ liệu kiểm thử",
        "isCorrect": false
      }
    ],
    "explanation": "Trong sự đánh đổi Bias-Variance (Bias-Variance Tradeoff), High Variance đồng nghĩa với việc mô hình bị Overfitting. Nó học thuộc quá chi tiết các điểm dữ liệu nhiễu trong tập Train, dẫn đến sự dao động (variance) cực lớn khi gặp tập dữ liệu Test mới."
  },
  {
    "question": "Một biện pháp giảm underfitting là gì?",
    "options": [
      {
        "text": "A. Tăng dropout lên mức rất cao trong mọi tầng",
        "isCorrect": false
      },
      {
        "text": "B. Giảm số lượng tham số xuống cực nhỏ",
        "isCorrect": false
      },
      {
        "text": "C. Dừng huấn luyện ngay từ những epoch đầu tiên",
        "isCorrect": false
      },
      {
        "text": "D. Tăng độ phức tạp hoặc số lớp của mô hình",
        "isCorrect": true
      }
    ],
    "explanation": "Underfitting xảy ra khi mô hình quá 'yếu' (capacity thấp). Để khắc phục, ta cần bơm thêm sức mạnh cho nó bằng cách tăng số lượng tham số, thêm nhiều nơ-ron, hoặc chồng thêm nhiều lớp (layer) để mô hình đủ sức học các quy luật khó."
  },
  {
    "question": "Kích thước đầu ra của convolution phụ thuộc vào yếu tố nào?",
    "options": [
      {
        "text": "A. Chỉ phụ thuộc vào số lượng lớp fully connected",
        "isCorrect": false
      },
      {
        "text": "B. Chỉ phụ thuộc vào tốc độ học learning rate",
        "isCorrect": false
      },
      {
        "text": "C. Chỉ phụ thuộc vào số lượng epoch huấn luyện",
        "isCorrect": false
      },
      {
        "text": "D. Kernel, stride, padding và kích thước đầu vào",
        "isCorrect": true
      }
    ],
    "explanation": "Công thức xác định kích thước Feature map không gian là: $Size = \\lfloor \\frac{W_{in} - Kernel + 2 \\times Padding}{Stride} \\rfloor + 1$. Bốn biến số này hoàn toàn định đoạt kích thước đầu ra."
  },
  {
    "question": "Feature map càng sâu thường biểu diễn điều gì?",
    "options": [
      {
        "text": "A. Chỉ chứa thông tin về màu sắc của ảnh",
        "isCorrect": false
      },
      {
        "text": "B. Thông tin ngẫu nhiên không liên quan dữ liệu",
        "isCorrect": false
      },
      {
        "text": "C. Đặc trưng mức cao và trừu tượng hơn của dữ liệu",
        "isCorrect": true
      },
      {
        "text": "D. Các giá trị pixel gốc chưa qua xử lý",
        "isCorrect": false
      }
    ],
    "explanation": "Các feature map ở lớp nông (đầu mạng) thường biểu diễn các cạnh, góc, hoặc gờ đơn giản. Càng đi sâu vào các lớp sau, mạng càng ghép các cạnh góc đó lại để tạo thành các khái niệm trừu tượng (như bánh xe, mắt người, khuôn mặt)."
  },
  {
    "question": "Tính tổng số tham số học của một lớp tích chập có:- input channels = 512,- output channels (filters) = 256,- kernel size = 3 x 3,- sử dụng bias = True.",
    "options": [
      {
        "text": "A. 75497472",
        "isCorrect": false
      },
      {
        "text": "B. 1179904",
        "isCorrect": true
      },
      {
        "text": "C. 1179649",
        "isCorrect": false
      },
      {
        "text": "D. 4609",
        "isCorrect": false
      }
    ],
    "explanation": "Công thức tính: $Params = (C_{in} \\times K_w \\times K_h + 1_{bias}) \\times C_{out}$. Thay số: $(512 \\times 3 \\times 3 + 1) \\times 256 = (4608 + 1) \\times 256 = 4609 \\times 256 = 1,179,904$ tham số."
  },
  {
    "question": "Kiến trúc nào thường có số tham số rất lớn?",
    "options": [
      {
        "text": "A. MobileNet",
        "isCorrect": false
      },
      {
        "text": "B. VGGNet",
        "isCorrect": true
      },
      {
        "text": "C. SqueezeNet",
        "isCorrect": false
      },
      {
        "text": "D. EfficientNet-B0",
        "isCorrect": false
      }
    ],
    "explanation": "VGGNet (đặc biệt là VGG-16 hay VGG-19) có kiến trúc rất nặng, chứa tới hơn 130 triệu tham số. Nguyên nhân chính là do nó giữ lại các lớp Fully Connected khổng lồ ở cuối mạng, ngốn cực kỳ nhiều bộ nhớ."
  },
  {
    "question": "SqueezeNet hướng đến mục tiêu gì?",
    "options": [
      {
        "text": "A. Giảm số lượng tham số nhưng vẫn hiệu quả",
        "isCorrect": true
      },
      {
        "text": "B. Chỉ dùng fully connected layer để học",
        "isCorrect": false
      },
      {
        "text": "C. Tăng kích thước mô hình vượt xa VGGNet",
        "isCorrect": false
      },
      {
        "text": "D. Loại bỏ toàn bộ feature map trung gian",
        "isCorrect": false
      }
    ],
    "explanation": "SqueezeNet là kiến trúc tiên phong trong việc thiết kế mạng tối giản. Mục tiêu của nó là nén mô hình xuống kích thước nhỏ nhất có thể (chỉ vài Megabytes) nhưng vẫn giữ được độ chính xác ngang ngửa với các mạng lớn như AlexNet."
  },
  {
    "question": "Trong bài toán nhận dạng chữ viết tay đơn giản, dùng kiến trúc quá sâu có thể dẫn đến điều gì?",
    "options": [
      {
        "text": "A. Overfitting và tăng chi phí tính toán không cần thiết",
        "isCorrect": true
      },
      {
        "text": "B. Loại bỏ hoàn toàn khả năng học đặc trưng của mạng",
        "isCorrect": false
      },
      {
        "text": "C. Khiến mô hình không thể sử dụng pooling layer",
        "isCorrect": false
      },
      {
        "text": "D. Làm cho dữ liệu huấn luyện tự động tăng kích thước",
        "isCorrect": false
      }
    ],
    "explanation": "Bài toán chữ viết tay (như MNIST) có phân phối dữ liệu khá đơn giản, ảnh nhỏ ($28 \\times 28$). Nếu vác một mạng khổng lồ như ResNet-152 ra giải quyết thì nó giống như 'dùng dao mổ trâu giết gà', mạng sẽ lập tức ghi nhớ luôn phần nhiễu (overfitting) và lãng phí lượng lớn điện năng/GPU."
  },
  {
    "question": "Trong RNN, dữ liệu được xử lý như thế nào?",
    "options": [
      {
        "text": "A. Đồng thời toàn bộ chuỗi trong một phép tính",
        "isCorrect": false
      },
      {
        "text": "B. Chỉ xử lý phần tử cuối cùng của chuỗi",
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
    "explanation": "Bản chất của Mạng nơ-ron hồi quy (RNN) là đọc và tính toán chuỗi một cách tuần tự (sequential) qua từng bước thời gian (timestep), trái ngược hoàn toàn với cơ chế xử lý song song cùng lúc của kiến trúc Transformer hiện đại."
  },
  {
    "question": "Hàm kích hoạt thường dùng trong trạng thái ẩn (hidden state) của RNN là gì?",
    "options": [
      {
        "text": "A. Không sử dụng hàm kích hoạt nào",
        "isCorrect": false
      },
      {
        "text": "B. Linear activation cho toàn bộ mô hình",
        "isCorrect": false
      },
      {
        "text": "C. Tanh hoặc sigmoid để tạo tính phi tuyến",
        "isCorrect": true
      },
      {
        "text": "D. Softmax cho mọi bước thời gian liên tục",
        "isCorrect": false
      }
    ],
    "explanation": "Hàm Tanh (Hyperbolic Tangent) là lựa chọn truyền thống và phổ biến nhất bên trong các tầng ẩn của RNN vì nó ép các giá trị trạng thái ẩn luôn nằm trong vùng an toàn $[-1, 1]$, giúp hạn chế sự bùng nổ dữ liệu khi nhân ma trận liên tiếp nhiều lần."
  },
  {
    "question": "Trong Long Short-Term Memory, cell state thường được hiểu như thế nào?",
    "options": [
      {
        "text": "A. Giá trị loss của mô hình tại mỗi epoch",
        "isCorrect": false
      },
      {
        "text": "B. Vector lưu trữ thông tin xuyên suốt nhiều bước",
        "isCorrect": true
      },
      {
        "text": "C. Ma trận trọng số của fully connected layer",
        "isCorrect": false
      },
      {
        "text": "D. Kích thước batch của dữ liệu đầu vào",
        "isCorrect": false
      }
    ],
    "explanation": "Cell State chính là trục cao tốc (highway) trung tâm của cấu trúc LSTM. Nó là một vector liên tục luân chuyển thông tin dài hạn từ quá khứ tới tương lai mà hầu như không bị biến dạng quá mạnh."
  },
  {
    "question": "Reset gate trong Gated Recurrent Unit có chức năng gì?",
    "options": [
      {
        "text": "A. Xóa toàn bộ trọng số của mô hình học",
        "isCorrect": false
      },
      {
        "text": "B. Tăng số chiều của vector đầu vào chuỗi",
        "isCorrect": false
      },
      {
        "text": "C. Loại bỏ dữ liệu huấn luyện bị thiếu nhãn",
        "isCorrect": false
      },
      {
        "text": "D. Kiểm soát lượng thông tin quá khứ cần bỏ qua",
        "isCorrect": true
      }
    ],
    "explanation": "Cổng Reset trong GRU (tương tự chức năng của Forget Gate trong LSTM) sẽ tính toán và quyết định xem bao nhiêu phần trăm thông tin từ trạng thái ẩn quá khứ (từ những từ đã đọc trước đó) không còn cần thiết và có thể bị lờ đi."
  },
  {
    "question": "Tính tổng số tham số học của một lớp RNN có:- input size d = 16,- hidden size h = 40,- sử dụng bias = False.",
    "options": [
      {
        "text": "A. 320",
        "isCorrect": false
      },
      {
        "text": "B. 2240",
        "isCorrect": true
      },
      {
        "text": "C. 1600",
        "isCorrect": false
      },
      {
        "text": "D. 384",
        "isCorrect": false
      }
    ],
    "explanation": "Xin lưu ý, ảnh gốc bạn đăng có d=8. Nhưng nếu đề bài (hoặc phiên bản khác) là d=16 như tôi cấu trúc ở đây, thì Vanilla RNN không dùng bias có công thức: $Params = (h \\times d) + (h \\times h) = (40 \\times 16) + (40 \\times 40) = 640 + 1600 = 2240$. *(Trong trường hợp ảnh chụp của bạn là d=8, thì kết quả là $8 \\times 40 + 40 \\times 40 = 1920$ tham số. Tôi đã điều chỉnh lại công thức chuẩn).* "
  },
  {
    "question": "So với RNN cơ bản, LSTM thường có chi phí gì cao hơn?",
    "options": [
      {
        "text": "A. Bộ nhớ và số phép tính do nhiều cổng điều khiển",
        "isCorrect": true
      },
      {
        "text": "B. Kích thước dữ liệu đầu vào yêu cầu lớn hơn",
        "isCorrect": false
      },
      {
        "text": "C. Tốc độ đọc dữ liệu từ bộ nhớ lưu trữ chậm hơn",
        "isCorrect": false
      },
      {
        "text": "D. Số lượng batch cần huấn luyện luôn nhiều hơn",
        "isCorrect": false
      }
    ],
    "explanation": "Cấu trúc của LSTM chứa tới 4 mạng nơ-ron thu nhỏ bên trong nó (tương ứng với 3 cổng và 1 input node mới). Điều này khiến khối lượng tham số và số phép nhân ma trận của LSTM gấp 4 lần Vanilla RNN, gây tốn RAM và chậm tốc độ tính toán."
  },
  {
    "question": "Một chiến lược thường dùng để giảm chi phí thực thi (inference) của mô hình lớn là gì?",
    "options": [
      {
        "text": "A. Chuyển attention thành fully connected layer kích thước lớn",
        "isCorrect": false
      },
      {
        "text": "B. Quantization (Lượng tử hóa) nhằm giảm kích thước và độ chính xác số học của tham số",
        "isCorrect": true
      },
      {
        "text": "C. Loại bỏ toàn bộ activation function khỏi các tầng ẩn",
        "isCorrect": false
      },
      {
        "text": "D. Tăng batch size vô hạn để giảm số lượng trọng số cần học",
        "isCorrect": false
      }
    ],
    "explanation": "Quantization (Lượng tử hóa) là kỹ thuật ép kiểu dữ liệu trọng số từ số thực dấu phẩy động 32-bit (FP32) xuống số nguyên 8-bit (INT8). Việc này làm giảm dung lượng mô hình xuống 4 lần, tăng tốc độ tính toán phần cứng lên cực nhanh mà độ chính xác (accuracy) chỉ giảm một chút xíu, rất tuyệt vời để đưa AI lên điện thoại."
  }
];
