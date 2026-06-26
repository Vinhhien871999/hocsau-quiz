if (!window.thuVienDe) window.thuVienDe = {};

window.thuVienDe[27] = [
  {
    "question": "Các ứng dụng của trí tuệ nhân tạo:\n(i) Tự động kiểm tra chất lượng sản phẩm trong dây chuyền sản xuất.\n(ii) Tự động sàng lọc hồ sơ ứng tuyển.\n(iii) Tùy chỉnh đề xuất sản phẩm cho từng khách hàng dựa vào kinh nghiệm bán hàng.\n(iv) Tự động phân loại khách hàng tiềm năng.",
    "options": [
      {
        "text": "A. (iv) (iii) (ii)",
        "isCorrect": false
      },
      {
        "text": "B. (ii) (i) (iii)",
        "isCorrect": false
      },
      {
        "text": "C. (i) (ii) (iv)",
        "isCorrect": true
      },
      {
        "text": "D. (i) (iv) (iii)",
        "isCorrect": false
      }
    ],
    "explanation": "Trong 4 nhận định trên, (i), (ii) và (iv) là các ứng dụng tự động hóa điển hình của Machine Learning/AI thông qua học dữ liệu. Nhận định (iii) sai vì ghi là 'dựa vào kinh nghiệm bán hàng' (ám chỉ yếu tố con người/thủ công), AI thực chất đưa ra đề xuất dựa trên 'dữ liệu lịch sử người dùng' chứ không phải kinh nghiệm cá nhân của nhân viên sale."
  },
  {
    "question": "Hạn chế nào thường gặp khi triển khai học sâu trong thực tế?",
    "options": [
      {
        "text": "A. Mô hình học sâu luôn có kích thước rất nhỏ gọn",
        "isCorrect": false
      },
      {
        "text": "B. Mọi mô hình học sâu đều luôn hội tụ đến cực tiểu toàn cục",
        "isCorrect": false
      },
      {
        "text": "C. Học sâu không thể xử lý dữ liệu thời gian thực",
        "isCorrect": false
      },
      {
        "text": "D. Mô hình có thể khó giải thích và khó diễn giải kết quả",
        "isCorrect": true
      }
    ],
    "explanation": "Đây là đặc tính 'hộp đen' (Black Box) kinh điển của Học sâu. Với hàng triệu đến hàng tỷ tham số đan xen, con người rất khó hoặc không thể giải thích chính xác tại sao mạng nơ-ron lại đưa ra một quyết định/dự đoán cụ thể nào đó."
  },
  {
    "question": "Trong công thức của một nơron đơn giản, bias thường được cộng vào ở đâu?",
    "options": [
      {
        "text": "A. Trước khi nhân đầu vào với các trọng số tương ứng",
        "isCorrect": false
      },
      {
        "text": "B. Khi tính hàm mất mát của toàn bộ mô hình",
        "isCorrect": false
      },
      {
        "text": "C. Khi tính tổng có trọng số của các đầu vào",
        "isCorrect": true
      },
      {
        "text": "D. Trước bước chuẩn hóa dữ liệu đầu vào cho mạng",
        "isCorrect": false
      }
    ],
    "explanation": "Toán học của một nơ-ron hoạt động theo công thức tuyến tính $z = \\sum (w_i \\times x_i) + b$. Do đó, hệ số chệch (bias $b$) được cộng vào cùng lúc khi tính toán tổng các tích của đầu vào và trọng số."
  },
  {
    "question": "Một mạng MLP có kiến trúc 24 → 20 → 5 → 2, trong đó đầu vào có 24 nơ-ron; 2 lớp ẩn lần lượt có 20 và 5 nơ-ron; và lớp đầu ra có 2 nơ-ron. Tính tổng số tham số của mạng (có sử dụng bias)?",
    "options": [
      {
        "text": "A. 605",
        "isCorrect": false
      },
      {
        "text": "B. 617",
        "isCorrect": true
      },
      {
        "text": "C. 625",
        "isCorrect": false
      },
      {
        "text": "D. 598",
        "isCorrect": false
      }
    ],
    "explanation": "Công thức tính tham số khi CÓ bias là: $Params = (N_{in} \\times N_{out}) + N_{out\\_bias}$.\n- Lớp 1 (24->20): $(24 \\times 20) + 20 = 480 + 20 = 500$.\n- Lớp 2 (20->5): $(20 \\times 5) + 5 = 100 + 5 = 105$.\n- Lớp 3 (5->2): $(5 \\times 2) + 2 = 10 + 2 = 12$.\nTổng cộng: $500 + 105 + 12 = 617$ tham số."
  },
  {
    "question": "Ưu điểm nổi bật của thuật toán Adam là gì?",
    "options": [
      {
        "text": "A. Tự động học learning rate",
        "isCorrect": true
      },
      {
        "text": "B. Không phụ thuộc kích thước dataset",
        "isCorrect": false
      },
      {
        "text": "C. Không cần dùng gradient trong update trọng số",
        "isCorrect": false
      },
      {
        "text": "D. Luôn đảm bảo tìm được cực tiểu toàn cục tuyệt đối",
        "isCorrect": false
      }
    ],
    "explanation": "Thuật toán Adam (Adaptive Moment Estimation) nổi bật nhờ khả năng tự động tính toán và điều chỉnh tỷ lệ học (adaptive learning rate) cho TỪNG trọng số riêng biệt dựa trên các mô-men bậc 1 và bậc 2 của gradient."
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
        "text": "C. Hàm mất mát của tập huấn luyện và tập xác thực đều duy trì ở mức cao",
        "isCorrect": false
      },
      {
        "text": "D. Độ chính xác trên tập huấn luyện và tập xác thực cùng tăng ổn định qua từng epoch",
        "isCorrect": false
      }
    ],
    "explanation": "Overfitting xảy ra khi mô hình 'học vẹt' luôn cả các nhiễu của dữ liệu huấn luyện, khiến nó cực kỳ xuất sắc trên tập Train nhưng lại sai số trầm trọng khi dự đoán trên tập Validation (dữ liệu mới)."
  },
  {
    "question": "Tập xác thực (validation set) thường được sử dụng để làm gì?",
    "options": [
      {
        "text": "A. Cập nhật trực tiếp trọng số qua lan truyền ngược",
        "isCorrect": false
      },
      {
        "text": "B. Tính gradient trung bình của toàn bộ mô hình",
        "isCorrect": false
      },
      {
        "text": "C. Tăng số lượng dữ liệu dùng cho batch gradient descent",
        "isCorrect": false
      },
      {
        "text": "D. Đánh giá khả năng tổng quát hoá trong quá trình huấn luyện",
        "isCorrect": true
      }
    ],
    "explanation": "Tập Validation hoàn toàn không được dùng để tính gradient hay cập nhật trọng số. Nó đứng vai trò như một trọng tài độc lập để kiểm tra xem mô hình học được quy luật chung (tổng quát hóa) hay đang bị Overfitting, từ đó giúp kỹ sư điều chỉnh siêu tham số hoặc dừng sớm (early stopping)."
  },
  {
    "question": "Nếu không sử dụng padding, kích thước feature map thường sẽ như thế nào?",
    "options": [
      {
        "text": "A. Không thay đổi dù stride bằng bao nhiêu",
        "isCorrect": false
      },
      {
        "text": "B. Tăng lên theo số lượng lớp tích chập",
        "isCorrect": false
      },
      {
        "text": "C. Giảm dần sau mỗi lần thực hiện tích chập",
        "isCorrect": true
      },
      {
        "text": "D. Giữ nguyên hoàn toàn như ảnh đầu vào",
        "isCorrect": false
      }
    ],
    "explanation": "Khi không dùng Padding (hay còn gọi là Valid Padding), các bộ lọc (kernel) không thể quét tràn ra viền ảnh. Các điểm ảnh ở ngoài rìa bị loại bỏ khiến kích thước của ma trận đầu ra liên tục bị co hẹp sau mỗi tầng."
  },
  {
    "question": "Trong CNN, “trường thị giác” (receptive field) là gì?",
    "options": [
      {
        "text": "A. Tổng số lớp fully connected của toàn mô hình",
        "isCorrect": false
      },
      {
        "text": "B. Kích thước của tập dữ liệu được kiểm thử",
        "isCorrect": false
      },
      {
        "text": "C. Vùng dữ liệu đầu vào ảnh hưởng đến một neuron đầu ra",
        "isCorrect": true
      },
      {
        "text": "D. Tốc độ lan truyền gradient qua các lớp mạng",
        "isCorrect": false
      }
    ],
    "explanation": "Receptive Field là một khái niệm cực kỳ quan trọng trong CNN. Nó chỉ ra vùng không gian (số lượng pixel) trên bức ảnh gốc ban đầu mà một nơ-ron ở sâu trong mạng (ví dụ ở lớp thứ 5) đang 'nhìn thấy' hoặc bị ảnh hưởng trực tiếp."
  },
  {
    "question": "Cho ảnh đầu vào kích thước 128 × 128 × 3. Một lớp tích chập sử dụng: kernel = 5, padding = 2, filters = 32. Kích thước feature map đầu ra là:",
    "options": [
      {
        "text": "A. 42 × 42 × 32",
        "isCorrect": false
      },
      {
        "text": "B. 43 × 43 × 32",
        "isCorrect": false
      },
      {
        "text": "C. 128 × 128 × 32",
        "isCorrect": true
      },
      {
        "text": "D. 44 × 44 × 32",
        "isCorrect": false
      }
    ],
    "explanation": "Khi đề bài không cho stride, ta ngầm định stride = 1. Áp dụng công thức tính kích thước: $Size = \\lfloor \\frac{W - K + 2P}{S} \\rfloor + 1$. Thay số: $\\lfloor \\frac{128 - 5 + 2 \\times 2}{1} \\rfloor + 1 = 127 + 1 = 128$. Do dùng 32 filters, output là một khối $128 \\times 128 \\times 32$."
  },
  {
    "question": "Kiến trúc CNN nào được thiết kế cho phát hiện đối tượng nhanh?",
    "options": [
      {
        "text": "A. AlexNet",
        "isCorrect": false
      },
      {
        "text": "B. VGG11",
        "isCorrect": false
      },
      {
        "text": "C. LeNet-5",
        "isCorrect": false
      },
      {
        "text": "D. YOLO",
        "isCorrect": true
      }
    ],
    "explanation": "YOLO (You Only Look Once) là kiến trúc tiên phong trong việc biến bài toán nhận diện vật thể (Object Detection) phức tạp thành một bài toán Hồi quy duy nhất (Single Regression Problem). Điều này giúp YOLO đạt tốc độ suy luận siêu tốc theo thời gian thực (Real-time)."
  },
  {
    "question": "LeNet-5 được xem là gì trong lịch sử học sâu?",
    "options": [
      {
        "text": "A. Nền tảng Transformer đầu tiên cho xử lý ngôn ngữ",
        "isCorrect": false
      },
      {
        "text": "B. Mô hình GAN đầu tiên sinh ảnh tự động",
        "isCorrect": false
      },
      {
        "text": "C. Một trong những kiến trúc CNN đầu tiên thành công",
        "isCorrect": true
      },
      {
        "text": "D. Thuật toán phân cụm phổ biến trong học máy",
        "isCorrect": false
      }
    ],
    "explanation": "Năm 1998, Yann LeCun công bố LeNet-5 và áp dụng thành công nó trong các ngân hàng ở Mỹ để tự động đọc mã bưu chính và chữ số viết tay trên séc ngân hàng, đánh dấu kỷ nguyên thực tế hóa của mạng tích chập CNN."
  },
  {
    "question": "Nếu ưu tiên tốc độ huấn luyện hơn độ chính xác tối đa, lựa chọn nào thường hợp lý hơn?",
    "options": [
      {
        "text": "A. MobileNet_v1 vì phép tính tương đối thấp",
        "isCorrect": true
      },
      {
        "text": "B. ResNet-152 vì độ sâu mạng rất cao",
        "isCorrect": false
      },
      {
        "text": "C. DenseNet-201 vì nhiều kết nối giữa các tầng",
        "isCorrect": false
      },
      {
        "text": "D. VGG19 vì số lượng tham số cực lớn",
        "isCorrect": false
      }
    ],
    "explanation": "MobileNet được thiết kế tối giản đặc biệt với kỹ thuật Depthwise Separable Convolution, giúp cắt giảm cực lớn số lượng tham số và phép toán nhân ma trận (FLOPs), cho tốc độ chạy cực kì nhanh."
  },
  {
    "question": "Một hạn chế của RNN cơ bản là gì?",
    "options": [
      {
        "text": "A. Không thể xử lý dữ liệu có thứ tự thời gian",
        "isCorrect": false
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
        "text": "D. Khó ghi nhớ thông tin trong chuỗi rất dài",
        "isCorrect": true
      }
    ],
    "explanation": "Đây là yếu điểm tử huyệt của Vanilla RNN. Khi chuỗi câu văn quá dài, các đạo hàm nhân liên tiếp nhau nhiều lần trong thuật toán Backpropagation Through Time (BPTT) sẽ triệt tiêu về 0 (Vanishing Gradient), khiến mạng quên hoàn toàn phần đầu của câu."
  },
  {
    "question": "Tại sao RNN phù hợp với xử lý văn bản?",
    "options": [
      {
        "text": "A. Vì văn bản luôn có độ dài cố định",
        "isCorrect": false
      },
      {
        "text": "B. Vì mọi từ trong câu hoàn toàn độc lập nhau",
        "isCorrect": false
      },
      {
        "text": "C. Vì không cần học quan hệ giữa các từ",
        "isCorrect": false
      },
      {
        "text": "D. Vì có khả năng ghi nhớ thông tin theo thứ tự",
        "isCorrect": true
      }
    ],
    "explanation": "Văn bản là dạng dữ liệu chuỗi (Sequence Data) mang tính tuần tự cực cao: ngữ nghĩa của một từ phụ thuộc rất lớn vào các từ đứng trước nó. RNN có Trạng thái ẩn (Hidden State) đóng vai trò làm bộ nhớ ghi nhận lại lịch sử các từ đã đọc, nên nó am hiểu ngữ cảnh tự nhiên cực tốt."
  },
  {
    "question": "Input gate trong Long Short-Term Memory dùng để làm gì?",
    "options": [
      {
        "text": "A. Kiểm soát thông tin mới được ghi vào bộ nhớ",
        "isCorrect": true
      },
      {
        "text": "B. Cập nhật learning rate theo từng epoch",
        "isCorrect": false
      },
      {
        "text": "C. Loại bỏ hoàn toàn dữ liệu đầu vào nhiễu",
        "isCorrect": false
      },
      {
        "text": "D. Chuyển chuỗi văn bản thành ảnh RGB",
        "isCorrect": false
      }
    ],
    "explanation": "Trong hệ thống cửa (Gates) của LSTM, Input Gate (cổng vào) có nhiệm vụ 'gác cổng' và sàng lọc những thông tin dự tuyển mới của bước thời gian hiện tại, quyết định xem phần thông tin nào là thực sự quan trọng và xứng đáng được cho phép ghi thêm vào Cell State (bộ nhớ dài hạn)."
  },
  {
    "question": "Bidirectional RNN có đặc điểm gì?",
    "options": [
      {
        "text": "A. Chỉ dùng một hidden state duy nhất toàn mạng",
        "isCorrect": false
      },
      {
        "text": "B. Loại bỏ hoàn toàn lan truyền ngược lỗi",
        "isCorrect": false
      },
      {
        "text": "C. Chỉ hoạt động với chuỗi độ dài cố định",
        "isCorrect": false
      },
      {
        "text": "D. Xử lý chuỗi theo cả hai hướng thời gian",
        "isCorrect": true
      }
    ],
    "explanation": "Bi-RNN chạy hai mạng ẩn độc lập trên cùng một chuỗi: Một luồng đọc xuôi từ đầu đến cuối, luồng kia đọc ngược từ cuối lên đầu. Kết quả của chúng được kết nối lại, giúp mô hình nắm bắt trọn vẹn văn cảnh từ hai chiều quá khứ và tương lai."
  },
  {
    "question": "Tính tổng số tham số của một lớp LSTM có: input size d = 8; hidden size h = 50; sử dụng bias = True.",
    "options": [
      {
        "text": "A. 11800",
        "isCorrect": true
      },
      {
        "text": "B. 1800",
        "isCorrect": false
      },
      {
        "text": "C. 11600",
        "isCorrect": false
      },
      {
        "text": "D. 11928",
        "isCorrect": false
      }
    ],
    "explanation": "Sử dụng công thức chuẩn cho mạng LSTM có bias (với 4 cổng điều khiển): $Params = 4 \\times (h \\times d + h^2 + h)$. Thay số cụ thể: $4 \\times (50 \\times 8 + 50^2 + 50) = 4 \\times (400 + 2500 + 50) = 4 \\times 2950 = 11,800$ tham số."
  },
  {
    "question": "Trong thực tế lựa chọn giữa LSTM và GRU thường phụ thuộc vào điều gì?",
    "options": [
      {
        "text": "A. Sự cân bằng giữa độ chính xác và chi phí tính toán",
        "isCorrect": true
      },
      {
        "text": "B. Kích thước kernel trong convolution layer đầu tiên",
        "isCorrect": false
      },
      {
        "text": "C. Chỉ số lượng lớp fully connected ở đầu ra cuối",
        "isCorrect": false
      },
      {
        "text": "D. Việc dữ liệu có phải ảnh RGB hay không",
        "isCorrect": false
      }
    ],
    "explanation": "LSTM xử lý ngôn ngữ cực kỳ mạnh nhưng có tận 4 cổng nên đòi hỏi RAM và khả năng tính toán rất cao. GRU chỉ dùng 2 cổng nên nhẹ hơn, học nhanh hơn mà hiệu suất không thua kém nhiều. Do đó, việc lựa chọn thường là sự đánh đổi (trade-off) giữa tài nguyên tính toán có sẵn và độ chính xác tối đa mong muốn."
  },
  {
    "question": "Kỹ thuật dừng sớm (early stopping) dùng để làm gì trong quá trình huấn luyện mạng nơ-ron?",
    "options": [
      {
        "text": "A. Kết thúc vòng lặp huấn luyện sau một khoảng thời gian cố định từ trước",
        "isCorrect": false
      },
      {
        "text": "B. Tự động giảm tốc độ học khi hàm mất mát không giảm thêm được nữa",
        "isCorrect": false
      },
      {
        "text": "C. Dừng ngay quá trình tính toán khi phát hiện có giá trị đạo hàm bằng 0",
        "isCorrect": false
      },
      {
        "text": "D. Dừng huấn luyện khi sai số trên tập kiểm định bắt đầu tăng lên",
        "isCorrect": true
      }
    ],
    "explanation": "Early stopping là kỹ thuật giám sát tập Validation. Khi Loss trên tập Train vẫn tiếp tục giảm nhưng Loss trên tập Validation lại chạm đáy rồi bật tăng ngược trở lại (dấu hiệu bắt đầu bị Overfitting), quá trình huấn luyện sẽ bị ép dừng ngay lập tức để lấy được mô hình có khả năng tổng quát hóa tốt nhất."
  }
];
