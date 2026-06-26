if (!window.thuVienDe) window.thuVienDe = {};

window.thuVienDe["08"] = [
  {
    "question": "Hình sau mô tả mối quan hệ giữa kích thước tập dữ liệu huấn luyện và hiệu suất của hệ thống nhận dạng khuôn mặt đối với 04 mô hình học máy khác nhau.\nCăn cứ vào thông tin trên, để đạt được hiệu suất nhận dạng cao nhất, lựa chọn nào sau đây là phù hợp nhất?\n(i) Sử dụng mạng nơ-ron sâu, có kiến trúc phức tạp.\n(ii) Sử dụng một tập dữ liệu nhỏ (gồm ít hình ảnh khuôn mặt có gắn nhãn).\n(iii) Sử dụng mạng nơ-ron đơn giản.\n(iv) Sử dụng một tập dữ liệu lớn (gồm nhiều hình ảnh khuôn mặt có gắn nhãn).",
    "options": [
      {
        "text": "A. (ii) và (iii)",
        "isCorrect": false
      },
      {
        "text": "B. (iv) và (iii)",
        "isCorrect": false
      },
      {
        "text": "C. (ii) và (i)",
        "isCorrect": false
      },
      {
        "text": "D. (iv) và (i)",
        "isCorrect": true
      }
    ],
    "explanation": "Theo biểu đồ hiệu suất (thường do Andrew Ng mô tả), để hệ thống nhận dạng khuôn mặt đạt hiệu suất cao nhất, ta cần sự kết hợp của một mô hình có độ phức tạp lớn (Large neural net / Mạng sâu) và một lượng dữ liệu huấn luyện khổng lồ (Amount of data lớn)."
  },
  {
    "question": "Vì sao học sâu cần nhiều dữ liệu hơn học máy truyền thống trong nhiều trường hợp?",
    "options": [
      {
        "text": "A. Mô hình có số lượng tham số rất lớn cần được học",
        "isCorrect": true
      },
      {
        "text": "B. Các mô hình học sâu không hỗ trợ regularization",
        "isCorrect": false
      },
      {
        "text": "C. Mọi mạng nơ-ron đều yêu cầu dữ liệu dạng hình ảnh",
        "isCorrect": false
      },
      {
        "text": "D. Học sâu không sử dụng thuật toán tối ưu gradient",
        "isCorrect": false
      }
    ],
    "explanation": "Mạng học sâu thường có cấu trúc vô cùng phức tạp với hàng triệu đến hàng tỷ tham số. Nếu không có lượng dữ liệu đủ lớn (data-hungry) để tinh chỉnh chính xác các tham số này, mô hình sẽ rất dễ rơi vào trạng thái Overfitting (học vẹt nhiễu)."
  },
  {
    "question": "Điều gì có thể xảy ra khi sử dụng sigmoid trong mạng rất sâu?",
    "options": [
      {
        "text": "A. Đạo hàm có thể trở nên rất nhỏ và gây tiêu biến",
        "isCorrect": true
      },
      {
        "text": "B. Hàm mất mát sẽ luôn bằng 0 sau vài epoch đầu tiên",
        "isCorrect": false
      },
      {
        "text": "C. Các trọng số luôn tăng vô hạn sau mỗi lần cập nhật",
        "isCorrect": false
      },
      {
        "text": "D. Bias sẽ bị loại bỏ hoàn toàn khỏi quá trình huấn luyện",
        "isCorrect": false
      }
    ],
    "explanation": "Đạo hàm của hàm sigmoid lớn nhất chỉ là 0.25 và giảm dần về 0 khi đầu vào lớn hoặc nhỏ (vùng bão hòa). Khi lan truyền ngược qua mạng nhiều tầng, các đạo hàm < 1 này nhân liên tiếp với nhau làm cho gradient suy giảm eksponentially về 0, gây ra vanishing gradient."
  },
  {
    "question": "Một mạng nơ-ron đơn giản dùng cho phân loại nhị phân có đầu ra dự đoán cho hai mẫu dữ liệu là: ŷ = [0.8   0.5]. Nhãn thật của các mẫu dữ liệu tương ứng là: y = [0   1].\nHàm mất mát Binary cross-entropy (BCE) được tính theo công thức: L = -1/n * Σ [y_i * log(ŷ_i) + (1 - y_i) * log(1 - ŷ_i)].\nTrong đó, log được tính theo cơ số e (log tự nhiên). Hãy tính giá trị hàm mất mát?",
    "options": [
      {
        "text": "A. 1.661",
        "isCorrect": false
      },
      {
        "text": "B. 1.1513",
        "isCorrect": true
      },
      {
        "text": "C. 0.9552",
        "isCorrect": false
      },
      {
        "text": "D. 0.8495",
        "isCorrect": false
      }
    ],
    "explanation": "BCE cho mẫu 1 (y=0, ŷ=0.8): Loss_1 = -ln(1 - 0.8) = -ln(0.2) ≈ 1.6094.\nBCE cho mẫu 2 (y=1, ŷ=0.5): Loss_2 = -ln(0.5) ≈ 0.6931.\nTrung bình L = (1.6094 + 0.6931) / 2 = 2.3025 / 2 ≈ 1.1513."
  },
  {
    "question": "Đặc điểm nổi bật của Stochastic Gradient Descent (SGD) là gì?",
    "options": [
      {
        "text": "A. Cập nhật trọng số với mỗi mẫu dữ liệu riêng lẻ",
        "isCorrect": true
      },
      {
        "text": "B. Không cần sử dụng đạo hàm trong quá trình tối ưu",
        "isCorrect": false
      },
      {
        "text": "C. Chỉ cập nhật trọng số sau khi hoàn tất mọi epoch",
        "isCorrect": false
      },
      {
        "text": "D. Luôn đảm bảo hội tụ đến cực tiểu toàn cục chính xác",
        "isCorrect": false
      }
    ],
    "explanation": "Stochastic Gradient Descent (SGD) thực hiện tính toán gradient và cập nhật tham số ngay sau khi xử lý mỗi một điểm dữ liệu (hoặc một mini-batch), giúp mô hình hội tụ nhanh hơn nhiều so với Batch Gradient Descent thông thường."
  },
  {
    "question": "Nếu mô hình có phương sai cao (high variance), điều đó thường liên quan đến gì?",
    "options": [
      {
        "text": "A. Vanishing gradient tại mọi tầng đầu vào của mạng",
        "isCorrect": false
      },
      {
        "text": "B. Overfitting do mô hình quá nhạy với dữ liệu huấn luyện",
        "isCorrect": true
      },
      {
        "text": "C. Hàm mất mát không phụ thuộc vào dữ liệu kiểm thử",
        "isCorrect": false
      },
      {
        "text": "D. Underfitting do mô hình quá đơn giản với dữ liệu",
        "isCorrect": false
      }
    ],
    "explanation": "High Variance (phương sai cao) là đặc trưng chính của hiện tượng Overfitting. Điều này chỉ ra mô hình có độ phức tạp quá lớn, học luôn cả phần nhiễu (noise) của dữ liệu huấn luyện, khiến dự đoán kém ổn định khi gặp dữ liệu mới."
  },
  {
    "question": "Một hậu quả của hiện tượng đạo hàm bùng nổ (exploding gradient) là gì?",
    "options": [
      {
        "text": "A. Mạng nơ-ron tự động giảm số lượng lớp ẩn đang dùng",
        "isCorrect": false
      },
      {
        "text": "B. Trọng số cập nhật quá mạnh gây mất ổn định huấn luyện",
        "isCorrect": true
      },
      {
        "text": "C. Độ chính xác trên tập huấn luyện và xác thực luôn bằng nhau tuyệt đối",
        "isCorrect": false
      },
      {
        "text": "D. Hàm mất mát giảm đều về 0 sau mỗi epoch học",
        "isCorrect": false
      }
    ],
    "explanation": "Trong Exploding Gradient, sai số lan truyền ngược nhân lên cấp số nhân làm gradient trở nên khổng lồ. Kết quả là bước cập nhật trọng số bị quá tay, trọng số trở thành NaN, mất hoàn toàn tính ổn định và phá vỡ tiến trình huấn luyện."
  },
  {
    "question": "Kernel trong CNN thường được hiểu là gì?",
    "options": [
      {
        "text": "A. Một lớp dùng để chuẩn hóa dữ liệu đầu vào",
        "isCorrect": false
      },
      {
        "text": "B. Một cơ chế lưu trữ trọng số trong bộ nhớ RAM",
        "isCorrect": false
      },
      {
        "text": "C. Một ma trận nhỏ dùng để quét và trích xuất đặc trưng",
        "isCorrect": true
      },
      {
        "text": "D. Một loại hàm mất mát dùng cho học tăng cường",
        "isCorrect": false
      }
    ],
    "explanation": "Kernel (bộ lọc/filter) là một ma trận có kích thước nhỏ gọn (ví dụ 3x3, 5x5) chứa các trọng số. Kernel sẽ trượt (scan) trên ma trận đầu vào để thực hiện tích chập, giúp rút trích các đặc trưng cục bộ (như nét ngang, dọc, góc cạnh)."
  },
  {
    "question": "Fully connected layer trong CNN thường nằm ở đâu?",
    "options": [
      {
        "text": "A. Chỉ xuất hiện trong các mạng hồi quy tuyến tính",
        "isCorrect": false
      },
      {
        "text": "B. Gần cuối mạng để thực hiện phân loại đầu ra",
        "isCorrect": true
      },
      {
        "text": "C. Xen kẽ giữa mọi lớp pooling của mô hình",
        "isCorrect": false
      },
      {
        "text": "D. Ngay trước lớp tích chập đầu tiên của mạng",
        "isCorrect": false
      }
    ],
    "explanation": "Sau khi đi qua nhiều khối Convolution và Pooling để trích xuất đặc trưng tối ưu, phần đuôi kiến trúc CNN sẽ Flatten chúng và kết nối vào các tầng Fully Connected Layer để tổng hợp thông tin và đưa ra nhãn phân loại cuối cùng."
  },
  {
    "question": "Tính tổng số tham số học của một lớp tích chập có:- input channels = 256,- output channels (filters) = 16,- kernel size = 1 x 1,- sử dụng bias = True.",
    "options": [
      {
        "text": "A. 4096",
        "isCorrect": false
      },
      {
        "text": "B. 4112",
        "isCorrect": true
      },
      {
        "text": "C. 3856",
        "isCorrect": false
      },
      {
        "text": "D. 257",
        "isCorrect": false
      }
    ],
    "explanation": "Công thức tính: Tổng số tham số = (C_in * K_h * K_w + bias) * C_out. \nThay số: (256 * 1 * 1 + 1) * 16 = 257 * 16 = 4112 tham số."
  },
  {
    "question": "Xu hướng chung của các kiến trúc CNN hiện đại là gì?",
    "options": [
      {
        "text": "A. Tăng hiệu quả học với ít tham số và tính toán hơn",
        "isCorrect": true
      },
      {
        "text": "B. Loại bỏ hoàn toàn convolution khỏi mạng CNN",
        "isCorrect": false
      },
      {
        "text": "C. Chuyển toàn bộ dữ liệu ảnh thành văn bản thô",
        "isCorrect": false
      },
      {
        "text": "D. Chỉ tập trung tăng số lớp mà không tối ưu hóa",
        "isCorrect": false
      }
    ],
    "explanation": "Các kiến trúc CNN hiện đại (MobileNet, EfficientNet,...) không ngừng cải tiến để vừa giúp mô hình sâu hơn, chính xác hơn nhưng lại nén được kích thước tham số, giảm chi phí phần cứng và FLOPs (số phép tính dấu phẩy động)."
  },
  {
    "question": "Residual connection trong ResNet giúp điều gì?",
    "options": [
      {
        "text": "A. Chuyển feature map thành dữ liệu nhị phân",
        "isCorrect": false
      },
      {
        "text": "B. Hỗ trợ gradient lan truyền hiệu quả hơn",
        "isCorrect": true
      },
      {
        "text": "C. Tăng kích thước ảnh đầu vào tự động",
        "isCorrect": false
      },
      {
        "text": "D. Giảm số lượng dữ liệu huấn luyện cần dùng",
        "isCorrect": false
      }
    ],
    "explanation": "Nhờ đường dẫn vòng (shortcut/skip connection), ResNet thực hiện cộng identity x vào H(x). Đường dẫn trực tiếp này tạo luồng gradient đi thẳng về sau mà không bị tiêu biến, giải quyết điểm yếu lớn nhất của các mạng cực sâu."
  },
  {
    "question": "Nếu cần mô hình dễ giải thích và cấu trúc tuần tự rõ ràng cho mục đích giảng dạy, lựa chọn nào phù hợp hơn?",
    "options": [
      {
        "text": "A. ResNet vì residual block nhiều tầng sâu",
        "isCorrect": false
      },
      {
        "text": "B. VGGNet vì kiến trúc tuần tự đơn giản, trực quan",
        "isCorrect": true
      },
      {
        "text": "C. DenseNet vì có rất nhiều kết nối chéo phức tạp",
        "isCorrect": false
      },
      {
        "text": "D. GoogLeNet vì nhiều nhánh song song trong mạng",
        "isCorrect": false
      }
    ],
    "explanation": "Kiến trúc của VGGNet vô cùng rõ ràng và chuẩn mực: chỉ là sự xếp chồng liên tiếp các lớp chập (Convolution kernel 3x3) và Pooling theo trật tự đường thẳng thuần túy (không nhánh chéo). Tính trực quan đó làm nó rất phù hợp cho mục đích giáo dục."
  },
  {
    "question": "Một hạn chế của RNN cơ bản là gì?",
    "options": [
      {
        "text": "A. Không thể xử lý dữ liệu có thứ tự thời gian",
        "isCorrect": false
      },
      {
        "text": "B. Khó ghi nhớ thông tin trong chuỗi rất dài",
        "isCorrect": true
      },
      {
        "text": "C. Chỉ hoạt động với dữ liệu hình ảnh màu",
        "isCorrect": false
      },
      {
        "text": "D. Không sử dụng được hàm kích hoạt phi tuyến",
        "isCorrect": false
      }
    ],
    "explanation": "Do gặp phải vấn đề vanishing gradient trong quá trình lan truyền ngược qua thời gian (BPTT), mô hình RNN cơ bản rất nhanh chóng \"quên\" đi thông tin nằm ở các bước đầu của một chuỗi đầu vào dài, làm mất đi sức mạnh phân tích ngữ cảnh dài."
  },
  {
    "question": "Một lợi ích của việc chia sẻ trọng số trong RNN là gì?",
    "options": [
      {
        "text": "A. Tăng kích thước dữ liệu đầu vào đáng kể",
        "isCorrect": false
      },
      {
        "text": "B. Làm cho mỗi bước có mạng riêng biệt",
        "isCorrect": false
      },
      {
        "text": "C. Giảm số lượng tham số cần học của mô hình",
        "isCorrect": true
      },
      {
        "text": "D. Loại bỏ hoàn toàn hidden state trong mạng",
        "isCorrect": false
      }
    ],
    "explanation": "Trong RNN, các trọng số W (giữa đầu vào và hidden state, hay giữa các hidden state với nhau) được dùng lại liên tục ở mọi thời điểm t. Điều này cho phép học cách tổng quát hóa ngữ cảnh theo thời gian và giảm lượng tham số xuống rất thấp."
  },
  {
    "question": "Một ưu điểm của GRU trong thực tế là gì?",
    "options": [
      {
        "text": "A. Chỉ sử dụng được với dữ liệu chuỗi ngắn",
        "isCorrect": false
      },
      {
        "text": "B. Loại bỏ hoàn toàn nguy cơ vanishing gradient",
        "isCorrect": false
      },
      {
        "text": "C. Kiến trúc gọn hơn nhưng vẫn học được phụ thuộc dài hạn",
        "isCorrect": true
      },
      {
        "text": "D. Không cần lan truyền ngược qua thời gian",
        "isCorrect": false
      }
    ],
    "explanation": "GRU tối ưu cấu trúc của LSTM bằng cách gộp các cổng lại (vd: Update gate thay cho Forget & Input), giúp mô hình có ít tham số và tính toán nhanh hơn nhưng vẫn đảm bảo khả năng ghi nhớ các phụ thuộc thông tin dài hạn xuất sắc."
  },
  {
    "question": "Vì sao RNN khó song song hóa hơn CNN?",
    "options": [
      {
        "text": "A. RNN không dùng GPU để huấn luyện",
        "isCorrect": false
      },
      {
        "text": "B. CNN luôn có nhiều tham số hơn RNN",
        "isCorrect": false
      },
      {
        "text": "C. RNN không sử dụng ma trận trong tính toán",
        "isCorrect": false
      },
      {
        "text": "D. Các bước thời gian phụ thuộc lẫn nhau tuần tự",
        "isCorrect": true
      }
    ],
    "explanation": "Trong RNN, bước xử lý ở thời điểm t (như tính toán hidden state h_t) luôn phụ thuộc chặt chẽ vào kết quả của bước t-1 trước đó. Tính chất tính toán tuần tự này làm cho RNN rất khó để song song hóa qua chiều thời gian, không giống như CNN có thể tính toán song song nhiều cửa sổ không gian cùng lúc."
  },
  {
    "question": "Tính tổng số tham số học của một lớp RNN có:- input size d = 16,- hidden size h = 50,- sử dụng bias = False.",
    "options": [
      {
        "text": "A. 3300",
        "isCorrect": true
      },
      {
        "text": "B. 3364",
        "isCorrect": false
      },
      {
        "text": "C. 1056",
        "isCorrect": false
      },
      {
        "text": "D. 800",
        "isCorrect": false
      }
    ],
    "explanation": "Đối với một lớp RNN cơ bản không sử dụng bias (bias = False), số lượng tham số chỉ bao gồm ma trận trọng số cho đầu vào (W_x) và ma trận trọng số cho trạng thái ẩn trước (W_h). Công thức: Params = h * d + h * h = h * (d + h) = 50 * (16 + 50) = 50 * 66 = 3300 tham số."
  },
  {
    "question": "Một điểm mạnh của RNN cơ bản là gì?",
    "options": [
      {
        "text": "A. Kiến trúc đơn giản và chi phí tính toán thấp hơn",
        "isCorrect": true
      },
      {
        "text": "B. Không gặp exploding gradient khi huấn luyện sâu",
        "isCorrect": false
      },
      {
        "text": "C. Có khả năng attention tự động trên chuỗi dài",
        "isCorrect": false
      },
      {
        "text": "D. Luôn ghi nhớ thông tin dài hạn tốt hơn LSTM",
        "isCorrect": false
      }
    ],
    "explanation": "RNN cơ bản chỉ có duy nhất một lớp kết nối mạng ẩn bên trong cell tại mỗi thời điểm. Kiến trúc siêu tối giản này làm cho nó tính toán cực kỳ nhanh và tốn ít bộ nhớ so với các kiến trúc cổng phức tạp (như LSTM, GRU) hoặc attention (như Transformer)."
  },
  {
    "question": "Trong mạng ResNet rất sâu, nếu loại bỏ skip connection nhưng giữ nguyên số tầng, hậu quả khả năng xảy ra nhất là gì?",
    "options": [
      {
        "text": "A. Accuracy train luôn tăng mạnh do mạng học đặc trưng chi tiết hơn",
        "isCorrect": false
      },
      {
        "text": "B. Gradient khó lan truyền ổn định khiến việc tối ưu trở nên khó khăn hơn",
        "isCorrect": true
      },
      {
        "text": "C. Batch normalization không còn hoạt động trong toàn bộ kiến trúc mạng",
        "isCorrect": false
      },
      {
        "text": "D. Mạng sẽ tự động giảm số lượng tham số trong quá trình huấn luyện",
        "isCorrect": false
      }
    ],
    "explanation": "Skip connection (hay kết nối tắt) là cốt lõi của ResNet, cho phép dòng gradient chảy trực tiếp từ cuối mạng về đầu mạng mà không bị suy giảm. Nếu loại bỏ chúng, một mạng rất sâu sẽ ngay lập tức đối mặt với thoái hóa hiệu năng và khó khăn trong tối ưu hóa (do vanishing/exploding gradient)."
  }
];
