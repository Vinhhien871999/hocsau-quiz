if (!window.thuVienDe) window.thuVienDe = {};

window.thuVienDe[26] = [
  {
    "question": "Hình sau mô tả mối quan hệ giữa kích thước tập dữ liệu huấn luyện và hiệu suất của hệ thống nhận dạng khuôn mặt đối với 04 mô hình học máy khác nhau. Căn cứ vào thông tin trên, để đạt được hiệu suất nhận dạng cao nhất, lựa chọn nào sau đây là phù hợp nhất?\n(i) Sử dụng mạng nơ-ron sâu, có kiến trúc phức tạp.\n(ii) Sử dụng một tập dữ liệu nhỏ (gồm ít hình ảnh khuôn mặt có gắn nhãn).\n(iii) Sử dụng mạng nơ-ron đơn giản.\n(iv) Sử dụng một tập dữ liệu lớn (gồm nhiều hình ảnh khuôn mặt có gắn nhãn).",
    "options": [
      {
        "text": "A. (ii) và (iii)",
        "isCorrect": false
      },
      {
        "text": "B. (iv) và (i)",
        "isCorrect": true
      },
      {
        "text": "C. (ii) và (i)",
        "isCorrect": false
      },
      {
        "text": "D. (iv) và (iii)",
        "isCorrect": false
      }
    ],
    "explanation": "Dựa vào biểu đồ của Andrew Ng, đường biểu diễn của mạng nơ-ron lớn (Large neural net - kiến trúc phức tạp) kết hợp với lượng dữ liệu lớn (trục hoành 'amount of data' dịch về bên phải) sẽ đạt được mức hiệu suất (performance) cao nhất trên cùng."
  },
  {
    "question": "Một ứng dụng của học sâu trong thương mại điện tử là gì?",
    "options": [
      {
        "text": "A. Thay thế hoàn toàn các phương thức thanh toán điện tử",
        "isCorrect": false
      },
      {
        "text": "B. Loại bỏ hoàn toàn dữ liệu trùng lặp trong cơ sở dữ liệu",
        "isCorrect": false
      },
      {
        "text": "C. Hệ thống gợi ý sản phẩm và cá nhân hóa nội dung",
        "isCorrect": true
      },
      {
        "text": "D. Tăng tốc độ vật lý của đường truyền Internet",
        "isCorrect": false
      }
    ],
    "explanation": "Hệ thống gợi ý (Recommender Systems) sử dụng Deep Learning để phân tích hành vi người dùng, từ đó đưa ra các đề xuất sản phẩm chính xác, giúp tăng tỷ lệ chuyển đổi trong thương mại điện tử."
  },
  {
    "question": "Trong mạng nơ-ron sâu, nhiều lớp nơ-ron kết hợp với nhau nhằm mục đích gì?",
    "options": [
      {
        "text": "A. Đảm bảo mọi trọng số luôn giữ nguyên sau huấn luyện",
        "isCorrect": false
      },
      {
        "text": "B. Loại bỏ hoàn toàn nhu cầu sử dụng dữ liệu kiểm thử",
        "isCorrect": false
      },
      {
        "text": "C. Giảm số lượng phép tính xuống nhỏ hơn mạng tuyến tính đơn giản",
        "isCorrect": false
      },
      {
        "text": "D. Học các đặc trưng phức tạp ở nhiều mức biểu diễn khác nhau",
        "isCorrect": true
      }
    ],
    "explanation": "Kiến trúc sâu (Deep) cho phép mạng học theo phân cấp: các lớp đầu học chi tiết nhỏ (cạnh, góc), các lớp sau kết hợp lại để học đặc trưng cấp cao (hình dáng, vật thể phức tạp)."
  },
  {
    "question": "Một mạng nơ-ron đơn giản dùng cho phân loại nhị phân có đầu ra dự đoán cho hai mẫu dữ liệu là: $\\hat{y} = [0.2 \\quad 0.8]$. Nhãn thật của các mẫu dữ liệu tương ứng là: $y = [1 \\quad 0]$. Hàm mất mát Binary cross-entropy (BCE) được tính theo công thức: $\\mathcal{L} = -\\frac{1}{n} \\sum_{i=1}^n y_i \\log(\\hat{y}_i) + (1 - y_i)\\log(1 - \\hat{y}_i)$. Trong đó, log được tính theo cơ số e (log tự nhiên). Hãy tính giá trị hàm mất mát?",
    "options": [
      {
        "text": "A. 1.6094",
        "isCorrect": true
      },
      {
        "text": "B. 1.1542",
        "isCorrect": false
      },
      {
        "text": "C. 1.5104",
        "isCorrect": false
      },
      {
        "text": "D. 1.9657",
        "isCorrect": false
      }
    ],
    "explanation": "Tính Loss cho từng mẫu. Mẫu 1 ($y=1, \\hat{y}=0.2$): $-(1 \\times \\ln(0.2) + 0) \\approx 1.6094$. Mẫu 2 ($y=0, \\hat{y}=0.8$): $-(0 + 1 \\times \\ln(1 - 0.8)) = -\\ln(0.2) \\approx 1.6094$. Trung bình Loss = $(1.6094 + 1.6094) / 2 = 1.6094$."
  },
  {
    "question": "Điều gì xảy ra nếu đạo hàm bằng 0 tại một điểm?",
    "options": [
      {
        "text": "A. SGD sẽ luôn chuyển sang Batch Gradient Descent",
        "isCorrect": false
      },
      {
        "text": "B. Bias của toàn bộ mạng sẽ bị xóa khỏi mô hình học",
        "isCorrect": false
      },
      {
        "text": "C. Trọng số có thể không tiếp tục được cập nhật tại điểm đó",
        "isCorrect": true
      },
      {
        "text": "D. Learning rate sẽ tự động tăng lên vô hạn ngay lập tức",
        "isCorrect": false
      }
    ],
    "explanation": "Công thức cập nhật trọng số là $w_{new} = w_{old} - \\alpha \\times \\nabla w$. Nếu đạo hàm $\\nabla w = 0$, phần trừ đi bằng 0, do đó trọng số không thay đổi nữa (mô hình đã chạm cực tiểu hoặc bị kẹt ở điểm yên ngựa)."
  },
  {
    "question": "Một đặc điểm của underfitting là gì?",
    "options": [
      {
        "text": "A. Độ chính xác trên tập xác thực luôn lớn hơn 99% sau huấn luyện",
        "isCorrect": false
      },
      {
        "text": "B. Exploding gradient xuất hiện ở mọi lớp của mạng",
        "isCorrect": false
      },
      {
        "text": "C. Mô hình không học được quy luật quan trọng của dữ liệu",
        "isCorrect": true
      },
      {
        "text": "D. Mô hình ghi nhớ cả nhiễu và ngoại lệ trong tập huấn luyện",
        "isCorrect": false
      }
    ],
    "explanation": "Underfitting (chưa khớp) xảy ra khi mô hình quá đơn giản, không đủ sức chứa (capacity) để nắm bắt được các quy luật cơ bản của tập dữ liệu huấn luyện."
  },
  {
    "question": "Underfitting thường phản ánh điều gì?",
    "options": [
      {
        "text": "A. Mô hình ghi nhớ quá mức từng mẫu dữ liệu huấn luyện",
        "isCorrect": false
      },
      {
        "text": "B. Hiện tượng gradient bùng nổ (exploding gradient) xuất hiện ở tất cả các tầng của mạng",
        "isCorrect": false
      },
      {
        "text": "C. Mô hình chưa học đủ các đặc trưng quan trọng của dữ liệu",
        "isCorrect": true
      },
      {
        "text": "D. Số lượng tham số trong mạng lớn hơn rất nhiều so với dữ liệu",
        "isCorrect": false
      }
    ],
    "explanation": "Sự phản ánh rõ rệt nhất của underfitting là hiệu suất của mô hình cực kỳ kém ngay trên chính tập dữ liệu huấn luyện, do nó chưa học được các đặc trưng cốt lõi."
  },
  {
    "question": "Global average pooling thường được dùng để làm gì?",
    "options": [
      {
        "text": "A. Tăng số lượng kernel trong mọi lớp convolution",
        "isCorrect": false
      },
      {
        "text": "B. Chuyển đổi ảnh RGB thành ảnh nhị phân",
        "isCorrect": false
      },
      {
        "text": "C. Thay thế hoàn toàn dữ liệu huấn luyện ban đầu",
        "isCorrect": false
      },
      {
        "text": "D. Giảm số tham số trước lớp phân loại cuối cùng",
        "isCorrect": true
      }
    ],
    "explanation": "Global Average Pooling (GAP) tính trung bình toàn bộ mỗi feature map thành 1 giá trị duy nhất. Nó thường được dùng ở cuối CNN để thay thế hoàn toàn lớp Fully Connected khổng lồ, giúp giảm hàng triệu tham số và chống overfitting."
  },
  {
    "question": "Khi dùng kernel lớn, nhược điểm nào có thể xảy ra?",
    "options": [
      {
        "text": "A. Feature map luôn giữ nguyên kích thước ban đầu",
        "isCorrect": false
      },
      {
        "text": "B. Số lượng phép tính và tham số thường tăng lên",
        "isCorrect": true
      },
      {
        "text": "C. CNN tự động chuyển sang học không giám sát",
        "isCorrect": false
      },
      {
        "text": "D. Mô hình không còn khả năng học đặc trưng ảnh",
        "isCorrect": false
      }
    ],
    "explanation": "Kernel kích thước lớn (VD: $7 \\times 7$ hay $11 \\times 11$) chứa nhiều trọng số hơn so với các kernel nhỏ (như $3 \\times 3$), làm tăng đột biến lượng phép nhân ma trận và yêu cầu tính toán."
  },
  {
    "question": "Cho ảnh đầu vào kích thước $64 \\times 64 \\times 3$. Một lớp tích chập sử dụng:- kernel: $7 \\times 7$,- stride = 2,- padding = 2,- filters = 64. Kích thước feature map đầu ra là:",
    "options": [
      {
        "text": "A. $29 \\times 29 \\times 64$",
        "isCorrect": false
      },
      {
        "text": "B. $62 \\times 62 \\times 64$",
        "isCorrect": false
      },
      {
        "text": "C. $31 \\times 31 \\times 64$",
        "isCorrect": true
      },
      {
        "text": "D. $32 \\times 32 \\times 64$",
        "isCorrect": false
      }
    ],
    "explanation": "Công thức: $Kích thước = \\lfloor \\frac{W - K + 2P}{S} \\rfloor + 1$. Thay số: $\\lfloor \\frac{64 - 7 + 2 \\times 2}{2} \\rfloor + 1 = \\lfloor \\frac{61}{2} \\rfloor + 1 = 30 + 1 = 31$. Số filters là 64 nên kích thước đầy đủ là $31 \\times 31 \\times 64$."
  },
  {
    "question": "Lợi ích của DenseNet là gì?",
    "options": [
      {
        "text": "A. Loại bỏ hoàn toàn hiện tượng overfitting",
        "isCorrect": false
      },
      {
        "text": "B. Giảm toàn bộ mạng xuống còn một lớp",
        "isCorrect": false
      },
      {
        "text": "C. Tái sử dụng đặc trưng giữa các lớp hiệu quả",
        "isCorrect": true
      },
      {
        "text": "D. Không cần dữ liệu huấn luyện ban đầu",
        "isCorrect": false
      }
    ],
    "explanation": "Nhờ cơ chế 'kết nối dày đặc' (dense connections), mỗi layer trong DenseNet nhận đầu vào từ tất cả các layer trước đó, giúp tái sử dụng tối đa đặc trưng (feature reuse) và giảm thiểu vanishing gradient."
  },
  {
    "question": "MobileNet được tối ưu cho?",
    "options": [
      {
        "text": "A. Hệ thống dịch máy đa ngôn ngữ phức tạp",
        "isCorrect": false
      },
      {
        "text": "B. Siêu máy tính với hàng nghìn GPU mạnh",
        "isCorrect": false
      },
      {
        "text": "C. Thiết bị di động và hệ thống tài nguyên thấp",
        "isCorrect": true
      },
      {
        "text": "D. Bài toán xử lý âm thanh thời gian thực",
        "isCorrect": false
      }
    ],
    "explanation": "MobileNet sinh ra với kiến trúc Tích chập tách biệt chiều (Depthwise Separable Convolution) siêu nhẹ, đánh đổi một phần nhỏ độ chính xác để chạy cực nhanh trên phần cứng biên như điện thoại di động."
  },
  {
    "question": "Với bài toán phân lớp đơn giản nhưng dữ liệu lớn, yếu tố nào cần tránh?",
    "options": [
      {
        "text": "A. Dùng batch normalization trong các khối tích chập",
        "isCorrect": false
      },
      {
        "text": "B. Áp dụng pooling để giảm kích thước feature map",
        "isCorrect": false
      },
      {
        "text": "C. Chọn mô hình quá nhỏ gây underfitting nghiêm trọng",
        "isCorrect": true
      },
      {
        "text": "D. Sử dụng augmentation để tăng đa dạng dữ liệu",
        "isCorrect": false
      }
    ],
    "explanation": "Khi có dữ liệu khổng lồ, bạn có điều kiện rất tốt để train mạng. Việc cố chấp dùng một mô hình quá nhỏ sẽ lãng phí dữ liệu, mạng không đủ capacity để học, dẫn đến underfitting."
  },
  {
    "question": "Trong xử lý ngôn ngữ tự nhiên, RNN giúp ích điều gì?",
    "options": [
      {
        "text": "A. Chuyển mọi văn bản thành dữ liệu hình ảnh",
        "isCorrect": false
      },
      {
        "text": "B. Giảm độ dài chuỗi xuống chỉ còn một từ",
        "isCorrect": false
      },
      {
        "text": "C. Mô hình hóa quan hệ giữa các từ trong câu",
        "isCorrect": true
      },
      {
        "text": "D. Loại bỏ hoàn toàn ngữ cảnh của câu văn",
        "isCorrect": false
      }
    ],
    "explanation": "RNN sinh ra để xử lý chuỗi. Nó nhớ thông tin của các từ đã xuất hiện trước đó trong một trạng thái ẩn (hidden state) để dự đoán hoặc hiểu nghĩa của từ hiện tại trong đúng ngữ cảnh."
  },
  {
    "question": "Trong bài toán many-to-many của học sâu, đặc điểm nào phân biệt rõ nhất giữa bài toán aligned và unaligned?",
    "options": [
      {
        "text": "A. Bài toán aligned luôn sử dụng GRU thay vì LSTM, trong khi unaligned chỉ sử dụng RNN cơ bản",
        "isCorrect": false
      },
      {
        "text": "B. Bài toán aligned luôn yêu cầu chuỗi đầu vào dài hơn chuỗi đầu ra, còn unaligned thì ngược lại",
        "isCorrect": false
      },
      {
        "text": "C. Bài toán aligned chỉ áp dụng cho dữ liệu văn bản, còn unaligned chủ yếu dùng cho dữ liệu hình ảnh",
        "isCorrect": false
      },
      {
        "text": "D. Bài toán aligned có số lượng đầu vào và đầu ra tương ứng theo từng bước thời gian, còn unaligned thì không cần sự tương ứng trực tiếp này",
        "isCorrect": true
      }
    ],
    "explanation": "Aligned many-to-many yêu cầu sự map 1-1 tại mọi timestep (ví dụ: gán nhãn từng từ trong câu). Unaligned (như Sequence-to-Sequence dùng trong dịch máy) thì cho phép độ dài câu vào và câu ra khác biệt hoàn toàn."
  },
  {
    "question": "Thành phần nào đóng vai trò \"bộ nhớ dài hạn\" trong Long Short-Term Memory?",
    "options": [
      {
        "text": "A. Cell state truyền thông tin xuyên suốt chuỗi thời gian",
        "isCorrect": true
      },
      {
        "text": "B. Batch size thay đổi ở mỗi bước huấn luyện",
        "isCorrect": false
      },
      {
        "text": "C. Learning rate của bộ tối ưu hóa mạng",
        "isCorrect": false
      },
      {
        "text": "D. Fully connected layer ở đầu ra cuối cùng",
        "isCorrect": false
      }
    ],
    "explanation": "Cell state (trạng thái tế bào) là trục đường chính (highway) chạy dọc qua toàn bộ chuỗi LSTM. Nó chỉ chịu một vài phép tương tác tuyến tính nhỏ, giúp thông tin có thể truyền đi rất xa mà không bị triệt tiêu."
  },
  {
    "question": "Một đặc điểm của Bidirectional LSTM là gì?",
    "options": [
      {
        "text": "A. Loại bỏ hoàn toàn các cổng ghi nhớ",
        "isCorrect": false
      },
      {
        "text": "B. Chỉ sử dụng duy nhất một hướng thời gian",
        "isCorrect": false
      },
      {
        "text": "C. Không có cell state trong toàn bộ mô hình",
        "isCorrect": false
      },
      {
        "text": "D. Kết hợp thông tin từ cả quá khứ và tương lai",
        "isCorrect": true
      }
    ],
    "explanation": "Bi-LSTM có 2 lớp ẩn chạy ngược chiều nhau: một đọc từ đầu câu đến cuối câu, một đọc từ cuối câu lên đầu câu. Điều này giúp mô hình nắm bắt trọn vẹn ngữ cảnh xung quanh một từ."
  },
  {
    "question": "Tính tổng số tham số học của một lớp GRU có:- input size d = 8,- hidden size h = 256,- sử dụng bias = True.",
    "options": [
      {
        "text": "A. 6912",
        "isCorrect": false
      },
      {
        "text": "B. 203520",
        "isCorrect": true
      },
      {
        "text": "C. 202752",
        "isCorrect": false
      },
      {
        "text": "D. 6336",
        "isCorrect": false
      }
    ],
    "explanation": "Theo chuẩn công thức lý thuyết gồm 3 khối cổng của GRU có bias: $Params = 3 \\times (h \\times d + h^2 + h)$. Thay số: $3 \\times (256 \\times 8 + 256^2 + 256) = 3 \\times (2048 + 65536 + 256) = 3 \\times 67840 = 203520$ tham số."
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
    "explanation": "RNN cơ bản chỉ có 1 lớp mạng nơ-ron đơn giản. LSTM có cấu trúc phức tạp gấp 4 lần vì chứa 4 lớp mạng nơ-ron nhỏ bên trong để điều khiển các cổng (Forget, Input, Cell, Output), khiến số lượng tham số và phép toán nhân ma trận lớn hơn rất nhiều."
  },
  {
    "question": "Một mô hình CNN rất lớn được huấn luyện trên dữ liệu nhỏ nhưng độ chính xác trên tập xác thực (validation) vẫn cao bất thường. Điều nào cần được kiểm tra đầu tiên?",
    "options": [
      {
        "text": "A. Batch normalization luôn làm validation accuracy tăng giả tạo",
        "isCorrect": false
      },
      {
        "text": "B. CNN lớn không thể hoạt động với dữ liệu kích thước nhỏ",
        "isCorrect": false
      },
      {
        "text": "C. Nguy cơ rò rỉ dữ liệu giữa tập huấn luyện và validation",
        "isCorrect": true
      },
      {
        "text": "D. Gradient clipping làm accuracy validation tăng không ổn định",
        "isCorrect": false
      }
    ],
    "explanation": "Mô hình khổng lồ train trên lượng dữ liệu bé chắc chắn sẽ bị Overfitting nặng (Train cao, Val thấp). Nếu Val vẫn cao bất thường, khả năng 99% là tập Validation đã bị lẫn những ảnh giống hệt (hoặc tương tự hoàn toàn) với tập Train. Đây gọi là rò rỉ dữ liệu (Data Leakage)."
  }
];
