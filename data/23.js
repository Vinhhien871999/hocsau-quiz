if (!window.thuVienDe) window.thuVienDe = {};

window.thuVienDe[23] = [
  {
    "question": "Ứng dụng: Hệ thống khuyến nghị phim (movie recommender) dựa trên lịch sử người dùng, phát biểu nào về Tập huấn luyện là đúng?\n(i) Tập huấn luyện có thể là tập kiểm tra.\n(ii) Tập huấn luyện gồm dữ liệu đầu vào (tương tác người dùng) và đầu ra mong muốn (rating).\n(iii) Tập huấn luyện chỉ cần lịch sử mà không cần nhãn đánh giá.\n(iv) Tập huấn luyện được dùng để huấn luyện mô hình có giám sát.",
    "options": [
      {
        "text": "A. Không có phát biểu nào đúng.",
        "isCorrect": false
      },
      {
        "text": "B. (ii) (iii)",
        "isCorrect": false
      },
      {
        "text": "C. Cả 4 phát biểu trên.",
        "isCorrect": false
      },
      {
        "text": "D. (ii) (iv)",
        "isCorrect": true
      }
    ],
    "explanation": "Hệ thống gợi ý dựa trên điểm đánh giá (rating) là bài toán học có giám sát (Supervised Learning). Do đó, dữ liệu huấn luyện bắt buộc phải có thông tin đầu vào (tương tác) kèm theo nhãn/đầu ra mong muốn (rating) như phát biểu ii và iv."
  },
  {
    "question": "Vì sao học sâu thường yêu cầu GPU khi huấn luyện?",
    "options": [
      {
        "text": "A. GPU thay thế hoàn toàn thuật toán lan truyền ngược",
        "isCorrect": false
      },
      {
        "text": "B. GPU giúp loại bỏ hoàn toàn hiện tượng overfitting của mô hình",
        "isCorrect": false
      },
      {
        "text": "C. GPU làm cho mô hình không còn cần dữ liệu huấn luyện",
        "isCorrect": false
      },
      {
        "text": "D. GPU hỗ trợ tính toán song song hiệu quả cho lượng phép toán lớn",
        "isCorrect": true
      }
    ],
    "explanation": "Các mô hình học sâu chứa hàng triệu phép nhân chia ma trận khổng lồ. Kiến trúc của GPU gồm hàng ngàn lõi nhỏ được thiết kế chuyên dụng để xử lý song song các phép toán này, giúp tăng tốc quá trình huấn luyện gấp nhiều lần so với CPU."
  },
  {
    "question": "Trong một nơ-ron, nếu weight bằng 0 thì đầu vào tương ứng sẽ thế nào?",
    "options": [
      {
        "text": "A. Luôn tạo ra giá trị đầu ra cực đại cho mạng",
        "isCorrect": false
      },
      {
        "text": "B. Khiến bias tự động tăng lên theo mỗi epoch",
        "isCorrect": false
      },
      {
        "text": "C. Làm hàm kích hoạt trở thành hàm tuyến tính",
        "isCorrect": false
      },
      {
        "text": "D. Không ảnh hưởng đến đầu ra của nơ-ron",
        "isCorrect": true
      }
    ],
    "explanation": "Toán học tại một nơ-ron tuân theo tổng tuyến tính $z = \\sum (w_i \\times x_i) + b$. Nếu trọng số $w_i = 0$, phép nhân $0 \\times x_i$ luôn bằng $0$, làm mất hoàn toàn tín hiệu của đầu vào đó và không có bất kỳ đóng góp nào vào kết quả kích hoạt của nơ-ron."
  },
  {
    "question": "Một mạng MLP có kiến trúc 27 → 23 → 23 → 3, trong đó, đầu vào có 27 nơ-ron; 2 lớp ẩn lần lượt có 23 và 23 nơ-ron; và lớp đầu ra có 3 nơ-ron. Tính tổng số tham số học của mạng, trường hợp không dùng bias?",
    "options": [
      {
        "text": "A. 1219",
        "isCorrect": true
      },
      {
        "text": "B. 1291",
        "isCorrect": false
      },
      {
        "text": "C. 466",
        "isCorrect": false
      },
      {
        "text": "D. 1268",
        "isCorrect": false
      }
    ],
    "explanation": "Công thức tính số tham số khi không dùng bias giữa các lớp nối tiếp là: $Params = N_{in} \\times N_{out}$.\n* Tầng ẩn 1: $27 \\times 23 = 621$\n* Tầng ẩn 2: $23 \\times 23 = 529$\n* Tầng đầu ra: $23 \\times 3 = 69$\nTổng số tham số của toàn mạng: $621 + 529 + 69 = 1219$."
  },
  {
    "question": "Một ưu điểm của SGD so với GD truyền thống là gì?",
    "options": [
      {
        "text": "A. Tốc độ cập nhật nhanh hơn trên tập dữ liệu lớn",
        "isCorrect": true
      },
      {
        "text": "B. Không cần learning rate khi huấn luyện",
        "isCorrect": false
      },
      {
        "text": "C. Luôn đạt độ chính xác cao hơn trên mọi bài toán",
        "isCorrect": false
      },
      {
        "text": "D. Không bao giờ xuất hiện dao động khi tối ưu mô hình",
        "isCorrect": false
      }
    ],
    "explanation": "GD truyền thống (Batch GD) bắt buộc phải tính toán gradient trên toàn bộ tập dữ liệu rồi mới cập nhật trọng số một lần, gây tắc nghẽn trên tập dữ liệu lớn. SGD (Stochastic) cập nhật liên tục ngay sau từng mẫu dữ liệu đơn lẻ, giúp thuật toán phản hồi cực nhanh."
  },
  {
    "question": "Hậu quả của hiện tượng đạo hàm bùng nổ (exploding gradient) là gì?",
    "options": [
      {
        "text": "A. Hàm mất mát giảm đều về 0 sau mỗi epoch học",
        "isCorrect": false
      },
      {
        "text": "B. Mạng nơ-ron tự động giảm số lượng lớp ẩn đang dùng",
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
    "explanation": "Exploding gradient sinh ra khi tích các đạo hàm qua nhiều lớp lớn hơn 1 rất nhiều, khuếch đại gradient thành những con số khổng lồ. Trọng số bị thay đổi quá sốc qua mỗi bước nhảy, làm hàm loss dao động dữ dội hoặc tràn số thành giá trị NaN (Not a Number)."
  },
  {
    "question": "Một lợi ích của batch normalization là gì?",
    "options": [
      {
        "text": "A. Giảm số chiều dữ liệu và dùng một đặc trưng duy nhất",
        "isCorrect": false
      },
      {
        "text": "B. Loại bỏ hoàn toàn nhu cầu dùng thuật toán tối ưu trong học sâu",
        "isCorrect": false
      },
      {
        "text": "C. Giúp gradient ổn định và tăng tốc quá trình hội tụ",
        "isCorrect": true
      },
      {
        "text": "D. Đảm bảo mọi trọng số luôn giữ nguyên trong huấn luyện",
        "isCorrect": false
      }
    ],
    "explanation": "Batch Normalization chuẩn hóa phân phối đầu ra của các tầng ẩn về cùng một trạng thái ổn định (trung bình bằng 0, phương sai bằng 1) theo từng mini-batch. Cơ chế này giảm thiểu hiện tượng lệch phân phối nội bộ (Internal Covariate Shift), giúp gradient luân chuyển mượt mà và đẩy nhanh tốc độ hội tụ."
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
    "explanation": "Mạng CNN chia tách làm 2 nhiệm vụ: Trích xuất thông tin không gian (Khối các lớp Conv + Pool) và Phân lớp nhãn cụ thể. Lớp Fully Connected (Dense) luôn được bố trí ở cuối cùng của pipeline mạng để tiến hành ánh xạ các đặc trưng thu được thành phân phối nhãn đầu ra."
  },
  {
    "question": "Một CNN sâu thường có đặc điểm nào?",
    "options": [
      {
        "text": "A. Bao gồm nhiều lớp để học đặc trưng phức tạp hơn",
        "isCorrect": true
      },
      {
        "text": "B. Không sử dụng bất kỳ hàm kích hoạt phi tuyến nào",
        "isCorrect": false
      },
      {
        "text": "C. Chỉ chứa duy nhất một lớp convolution duy nhất",
        "isCorrect": false
      },
      {
        "text": "D. Luôn có tốc độ huấn luyện nhanh hơn mạng nông",
        "isCorrect": false
      }
    ],
    "explanation": "Độ sâu (Deep) của CNN cho phép mô hình học biểu diễn phân cấp: các lớp đầu tiên học các đặc trưng hình học cơ bản (cạnh, góc), các lớp ở sâu phía sau tổng hợp thông tin để học các khái niệm trừu tượng và phức tạp hơn."
  },
  {
    "question": "Tính tổng số tham số học của một lớp tích chập có: input channels = 16, output channels (filters) = 32, kernel size = 11 × 11, sử dụng bias = True.",
    "options": [
      {
        "text": "A. 3872",
        "isCorrect": false
      },
      {
        "text": "B. 61984",
        "isCorrect": false
      },
      {
        "text": "C. 61920",
        "isCorrect": false
      },
      {
        "text": "D. 61952",
        "isCorrect": true
      }
    ],
    "explanation": "Sử dụng công thức tính tham số lớp Conv tiêu chuẩn: $Params = (C_{in} \\times K_w \\times K_h + 1_{bias}) \\times C_{out}$.\nRáp số liệu đề bài yêu cầu: $(16 \\times 11 \\times 11 + 1) \\times 32 = (1936 + 1) \\times 32 = 1937 \\times 32 = 61,952$ tham số học."
  },
  {
    "question": "MobileNet phù hợp với ứng dụng nào?",
    "options": [
      {
        "text": "A. Máy chủ GPU hiệu năng cực cao chuyên dụng",
        "isCorrect": false
      },
      {
        "text": "B. Mô hình dịch tự động quy mô hàng tỷ tham số",
        "isCorrect": false
      },
      {
        "text": "C. Hệ thống phân tích dữ liệu thiên văn lớn",
        "isCorrect": false
      },
      {
        "text": "D. Ứng dụng AI chạy trực tiếp trên điện thoại",
        "isCorrect": true
      }
    ],
    "explanation": "MobileNet là đại diện tiêu biểu của nhóm mạng CNN gọn nhẹ (Lightweight). Cơ chế Depthwise Separable Convolution giúp cắt giảm khối lượng khổng lồ các tham số và phép tính, rất thích hợp triển khai trực tiếp trên các thiết bị biên hoặc điện thoại di động có tài nguyên phần cứng giới hạn."
  },
  {
    "question": "Inception module trong GoogleNet có đặc điểm gì?",
    "options": [
      {
        "text": "A. Chỉ dùng duy nhất một convolution lớn",
        "isCorrect": false
      },
      {
        "text": "B. Loại bỏ hoàn toàn pooling trong mạng",
        "isCorrect": false
      },
      {
        "text": "C. Không tạo feature map trung gian nào",
        "isCorrect": false
      },
      {
        "text": "D. Thực hiện nhiều phép tích chập song song",
        "isCorrect": true
      }
    ],
    "explanation": "Inception Module thiết kế cấu trúc rẽ nhánh song song, áp dụng đồng thời các bộ lọc tích chập có kích thước $1\\times1, 3\\times3, 5\\times5$ và Max Pooling tại cùng một layer, sau đó gom nối (concatenate) toàn bộ kênh lại nhằm thu thập đa dạng các kích cỡ đặc trưng ảnh."
  },
  {
    "question": "Khi triển khai AI trên camera edge device, tiêu chí nào thường quan trọng nhất khi chọn CNN?",
    "options": [
      {
        "text": "A. Tăng số lượng fully connected layer ở cuối mạng",
        "isCorrect": false
      },
      {
        "text": "B. Cân bằng giữa tốc độ suy luận và bộ nhớ sử dụng",
        "isCorrect": true
      },
      {
        "text": "C. Tối đa hóa số lượng tham số bất kể tài nguyên",
        "isCorrect": false
      },
      {
        "text": "D. Dùng kernel lớn nhất có thể ở mọi convolution",
        "isCorrect": false
      }
    ],
    "explanation": "Thiết bị Edge Device (như camera thông minh) có dung lượng RAM, Flash và chip xử lý rất khiêm tốn. Khi thiết kế hoặc lựa chọn mô hình, tiêu chí cốt lõi luôn là bài toán tối ưu hóa đa mục tiêu: phải cân bằng chặt chẽ giữa độ chính xác, tốc độ suy luận (Inference Speed / Latency) và dung lượng bộ nhớ tiêu thụ."
  },
  {
    "question": "Trong RNN, trạng thái ban đầu thường là gì?",
    "options": [
      {
        "text": "A. Một ma trận ngẫu nhiên không thay đổi",
        "isCorrect": false
      },
      {
        "text": "B. Một tập dữ liệu huấn luyện hoàn chỉnh",
        "isCorrect": false
      },
      {
        "text": "C. Một ảnh RGB có kích thước cố định",
        "isCorrect": false
      },
      {
        "text": "D. Một vector khởi tạo trước hoặc bằng 0",
        "isCorrect": true
      }
    ],
    "explanation": "Tại bước thời gian đầu tiên ($t = 0$), do mô hình mạng hồi quy chưa đọc bất kỳ thông tin nào từ chuỗi đầu vào, vector trạng thái ẩn ban đầu ($h_0$) theo quy ước chuẩn thường được thiết lập tự động bằng một vector toàn số 0 hoặc khởi tạo trước."
  },
  {
    "question": "Một ứng dụng phổ biến của RNN là gì?",
    "options": [
      {
        "text": "A. Dự đoán chuỗi thời gian và xử lý ngôn ngữ",
        "isCorrect": true
      },
      {
        "text": "B. Phân cụm dữ liệu bằng thuật toán K-Means",
        "isCorrect": false
      },
      {
        "text": "C. Tăng cường dữ liệu ảnh bằng phép xoay",
        "isCorrect": false
      },
      {
        "text": "D. Phân tích đồ thị bằng thuật toán BFS",
        "isCorrect": false
      }
    ],
    "explanation": "Mạng nơ-ron hồi quy (RNN) mang cơ chế ghi nhớ trạng thái ẩn liên tục theo thời gian, phù hợp nhất để làm việc với các loại dữ liệu dạng chuỗi tuần tự (Sequence Data) như các bài toán Xử lý ngôn ngữ tự nhiên (NLP) hoặc dự báo chuỗi thời gian (Time-series Forecasting)."
  },
  {
    "question": "Forget gate trong Long Short-Term Memory có chức năng gì?",
    "options": [
      {
        "text": "A. Quyết định phần thông tin cũ nào cần loại bỏ",
        "isCorrect": true
      },
      {
        "text": "B. Tăng kích thước vector đầu vào của mô hình",
        "isCorrect": false
      },
      {
        "text": "C. Xóa hoàn toàn hidden state sau mỗi bước",
        "isCorrect": false
      },
      {
        "text": "D. Tạo dữ liệu đầu vào mới cho toàn bộ chuỗi",
        "isCorrect": false
      }
    ],
    "explanation": "Cổng quên (Forget Gate) trong LSTM thực hiện tính toán một hệ số tỉ lệ thông qua hàm kích hoạt Sigmoid dựa trên đầu vào hiện tại và hidden state trước đó, nhằm kiểm soát lượng thông tin lỗi thời trong Cell State ($c_{t-1}$) cần được xóa bỏ."
  },
  {
    "question": "Trong bài toán sinh văn bản, decoder RNN thường nhận đầu vào gì?",
    "options": [
      {
        "text": "A. Dữ liệu ảnh RGB từ tập huấn luyện",
        "isCorrect": false
      },
      {
        "text": "B. Toàn bộ chuỗi đầu ra hoàn chỉnh ngay từ đầu",
        "isCorrect": false
      },
      {
        "text": "C. Chỉ learning rate của mô hình huấn luyện",
        "isCorrect": false
      },
      {
        "text": "D. Từ trước đó cùng hidden state hiện tại",
        "isCorrect": true
      }
    ],
    "explanation": "Quá trình sinh văn bản hoạt động theo cơ chế tự hồi quy (Auto-regressive). Tại mỗi timestep, bộ giải mã Decoder sẽ nhận đầu vào là từ vừa được sinh ra ở bước liền trước phối hợp cùng vector ngữ cảnh (hidden state) hiện tại để làm căn cứ tính toán xác suất sinh từ tiếp theo."
  },
  {
    "question": "Tính tổng số tham số học của một lớp GRU có: input size d = 8, hidden size h = 256, sử dụng bias = True.",
    "options": [
      {
        "text": "A. 203520",
        "isCorrect": true
      },
      {
        "text": "B. 6912",
        "isCorrect": false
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
    "explanation": "Theo công thức lý thuyết chuẩn gồm 3 khối cổng của GRU có tích hợp hệ thống bias đầy đủ: $Params = 3 \\times (h \\times d + h^2 + h)$.\nThay các thông số của đề bài vào phép tính: $3 \\times (256 \\times 8 + 256^2 + 256) = 3 \\times (2048 + 65536 + 256) = 3 \\times 67840 = 203,520$ tham số học."
  },
  {
    "question": "So với RNN cơ bản, vì sao LSTM và GRU thường tổng quát hóa tốt hơn trên chuỗi dài?",
    "options": [
      {
        "text": "A. Chúng không sử dụng recurrent connection trong mạng",
        "isCorrect": false
      },
      {
        "text": "B. Chúng loại bỏ hoàn toàn lan truyền gradient qua thời gian",
        "isCorrect": false
      },
      {
        "text": "C. Hidden state của chúng luôn có kích thước lớn hơn",
        "isCorrect": false
      },
      {
        "text": "D. Cơ chế cổng giúp học và duy trì thông tin quan trọng",
        "isCorrect": true
      }
    ],
    "explanation": "Mạng Vanilla RNN bị triệt tiêu gradient nghiêm trọng khi chuỗi quá dài. LSTM và GRU thiết kế các cấu trúc cổng (Gates) điều phối thông tin tuyến tính, cho phép dòng gradient và thông tin cốt lõi truyền xa xuyên suốt chuỗi dài mà không bị bão hòa hay triệt tiêu."
  },
  {
    "question": "Một hạn chế của CNN được tăng độ sâu đáng kể nhưng độ chính xác gần như không cải thiện. Nguyên nhân hợp lý nhất là gì?",
    "options": [
      {
        "text": "A. Batch normalization làm mọi tầng học cùng một đặc trưng cố định",
        "isCorrect": false
      },
      {
        "text": "B. CNN sâu luôn có accuracy thấp hơn mạng tuyến tính đơn giản",
        "isCorrect": false
      },
      {
        "text": "C. Với ảnh rất nhỏ, độ sâu lớn hơn có thể gặp khó khăn tối ưu hóa",
        "isCorrect": true
      },
      {
        "text": "D. Convolution không thể học biểu diễn đặc trưng khi số tầng tăng cao",
        "isCorrect": false
      }
    ],
    "explanation": "Khi kích thước ảnh đầu vào quá bé (ví dụ $28\\times28$ hay nhỏ hơn), việc lạm dụng chồng lớp mạng quá sâu sẽ khiến kích thước không gian feature map bị thu hẹp về $1\\times1$ quá sớm, làm triệt tiêu các thông tin vị trí không gian và gây khó khăn lớn cho việc tối ưu hóa lan truyền gradient."
  }
];
