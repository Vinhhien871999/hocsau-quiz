const availableQuizzes = ['tong_hop', '0', '2', '3', '4', '5', '6', '8', '11', '12', '13', '14', '15', '16', '17', '20', '22', '23', '26', '27', '28', '32', '33', '34', '35'];
let quizList = [];
let currentQuizData = []; // Lưu trữ dữ liệu đề hiện tại sau khi đã xáo trộn để đối chiếu chấm điểm

/**
 * 1. TẢI DANH SÁCH ĐỀ THI (CHẠY OFFLINE)
 * Load tất cả các file đã được khai báo trong mảng availableQuizzes.
 */
function loadAllQuizzes() {
    let loadedCount = 0;
    
    // Nếu mảng rỗng thì render menu luôn (sẽ hiển thị thông báo lỗi)
    if (availableQuizzes.length === 0) {
        renderMenu();
        return;
    }

    availableQuizzes.forEach(id => {
        const script = document.createElement('script');
        script.src = `data/${id}.js`;

        script.onload = () => {
            let displayName = id === 'tong_hop' ? 'Đề tổng hợp (Tất cả câu hỏi)' : `Đề ôn tập số ${id}`;
            quizList.push({ id: id, name: displayName });
            checkAllLoaded();
        };

        script.onerror = () => {
            console.warn(`Không thể tải file data/${id}.js`);
            checkAllLoaded();
        };

        document.body.appendChild(script);
    });

    function checkAllLoaded() {
        loadedCount++;
        if (loadedCount === availableQuizzes.length) {
            // Đã load xong tất cả -> Sắp xếp lại danh sách đề theo tên file để hiển thị cho đẹp
            quizList.sort((a, b) => {
                // Xử lý sort số học (ví dụ '2' đứng trước '11')
                return String(a.id).localeCompare(String(b.id), undefined, {numeric: true});
            });
            renderMenu();
        }
    }
}

/**
 * 2. HIỂN THỊ MENU ĐỀ THI RA GIAO DIỆN
 */
function renderMenu() {
    const menuContainer = document.getElementById('menu-container');
    menuContainer.innerHTML = ''; // Xóa thông báo "Đang tìm kiếm..." ban đầu

    if (quizList.length === 0) {
        menuContainer.innerHTML = '<p style="color: red; text-align: center;">Không tìm thấy file đề thi nào trong thư mục <b>data/</b>.<br>Hãy đảm bảo bạn đã tạo file 1.js đúng cấu trúc.</p>';
        return;
    }

    // Tạo các nút chọn đề cụ thể
    quizList.forEach(quiz => {
        const btn = document.createElement('button');
        btn.textContent = quiz.name;
        btn.onclick = () => loadQuiz(quiz.id);
        menuContainer.appendChild(btn);
    });

    // Tạo nút chọn đề ngẫu nhiên (Random)
    const btnRandom = document.createElement('button');
    btnRandom.textContent = "🎲 Chọn đề ngẫu nhiên";
    btnRandom.className = "btn-secondary";
    btnRandom.onclick = () => {
        const randomQuiz = quizList[Math.floor(Math.random() * quizList.length)];
        loadQuiz(randomQuiz.id);
    };
    menuContainer.appendChild(btnRandom);
}

/**
 * 3. THUẬT TOÁN XÁO TRỘN MẢNG (FISHER-YATES SHUFFLE)
 * Đảm bảo tính ngẫu nhiên tối đa cho các câu hỏi và câu trả lời.
 */
function shuffleArray(array) {
    let shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]; // Đổi chỗ 2 phần tử
    }
    return shuffled;
}

/**
 * 4. TẢI ĐỀ, XÁO TRỘN VÀ HIỂN THỊ CHI TIẾT CÂU HỎI
 */
function loadQuiz(quizId) {
    // Chuyển đổi trạng thái giao diện (Ẩn menu, Hiện khu vực thi)
    document.getElementById('menu-container').classList.add('hidden');
    document.getElementById('settings-container').classList.add('hidden');
    document.getElementById('quiz-container').classList.remove('hidden');
    document.getElementById('result-area').classList.add('hidden');
    document.getElementById('btn-submit').classList.remove('hidden');
    
    document.getElementById('quiz-title').textContent = quizId === 'tong_hop' ? 'Đang làm: Đề tổng hợp (Tất cả câu hỏi)' : `Đang làm: Đề số ${quizId}`;

    // Lấy dữ liệu thô từ bộ nhớ thông qua biến toàn cục window.thuVienDe
    // Sử dụng JSON parse/stringify để clone dữ liệu, tránh xáo trộn trực tiếp vào mảng gốc
    const rawData = JSON.parse(JSON.stringify(window.thuVienDe[quizId]));

    // Bước A: Xáo trộn thứ tự các câu hỏi trong đề (nếu được chọn)
    const isShuffleQuestions = document.getElementById('shuffle-questions').checked;
    currentQuizData = isShuffleQuestions ? shuffleArray(rawData) : rawData;

    const questionsArea = document.getElementById('questions-area');
    questionsArea.innerHTML = ''; // Reset nội dung câu hỏi cũ

    // Dựng cấu trúc HTML cho từng câu hỏi
    currentQuizData.forEach((item, qIndex) => {
        
        // Bước B: Xáo trộn các lựa chọn (đáp án) bên trong từng câu hỏi đó (nếu được chọn)
        const isShuffleOptions = document.getElementById('shuffle-options').checked;
        if (isShuffleOptions) {
            item.options = shuffleArray(item.options);
        }

        // Bước C: Nếu chế độ "Đáp án luôn là A" được bật
        const isAlwaysA = document.getElementById('always-a').checked;
        if (isAlwaysA) {
            // Tìm đáp án đúng và đẩy nó lên vị trí đầu tiên (index 0)
            const correctIndex = item.options.findIndex(opt => opt.isCorrect === true || String(opt.isCorrect) === "true");
            if (correctIndex > 0) {
                const correctOption = item.options.splice(correctIndex, 1)[0];
                item.options.unshift(correctOption);
            }
        }

        // Khung bọc câu hỏi
        const qBlock = document.createElement('div');
        qBlock.className = 'question-block';
        qBlock.id = `qblock-${qIndex}`;

        // Tiêu đề câu hỏi
        const title = document.createElement('h3');
        title.textContent = `Câu ${qIndex + 1}: ${item.question}`;
        qBlock.appendChild(title);

        // Danh sách đáp án lựa chọn (Radio buttons)
        const optionLabels = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
        item.options.forEach((opt, optIndex) => {
            const label = document.createElement('label');
            label.className = 'option-label';
            label.id = `label-${qIndex}-${optIndex}`;

            const radio = document.createElement('input');
            radio.type = 'radio';
            radio.name = `question-${qIndex}`; // Các radio cùng name để chỉ được chọn 1
            radio.value = opt.isCorrect;       // Gắn ẩn giá trị true/false vào radio để check lúc nộp bài

            // Cắt bỏ phần A., B., C., D. (hoặc a., b., c., d.) có sẵn trong data (nếu có)
            const cleanText = opt.text.replace(/^[A-Za-z][\.\:\)]\s*/, '');
            const prefix = optionLabels[optIndex] ? `${optionLabels[optIndex]}. ` : '';

            label.appendChild(radio);
            label.appendChild(document.createTextNode(` ${prefix}${cleanText}`));
            qBlock.appendChild(label);
        });

        // Vùng hiển thị phần giải thích câu hỏi (Mặc định ẩn)
        const expDiv = document.createElement('div');
        expDiv.id = `exp-${qIndex}`;
        expDiv.className = 'explanation hidden';
        expDiv.textContent = `💡 Giải thích: ${item.explanation || "Không có giải thích cho câu hỏi này."}`;
        qBlock.appendChild(expDiv);

        questionsArea.appendChild(qBlock);
    });

    // Yêu cầu MathJax render lại toán học sau khi thêm các phần tử vào DOM
    if (window.MathJax && window.MathJax.typesetPromise) {
        window.MathJax.typesetPromise();
    }
}

/**
 * 5. XỬ LÝ CHẤM ĐIỂM VÀ SHOW ĐÁP ÁN ĐÚNG/SAI
 */
function submitQuiz() {
    let score = 0;
    const totalQuestions = currentQuizData.length;

    currentQuizData.forEach((item, qIndex) => {
        const qBlock = document.getElementById(`qblock-${qIndex}`);
        // Tìm xem người dùng có tick chọn đáp án nào ở câu hỏi này không
        const selectedRadio = document.querySelector(`input[name="question-${qIndex}"]:checked`);
        
        // Hiển thị khung giải thích sau khi nộp bài
        document.getElementById(`exp-${qIndex}`).classList.remove('hidden');

        // Duyệt qua tất cả các label đáp án của câu hỏi này để hiển thị màu sắc
        const labels = qBlock.querySelectorAll('.option-label');
        labels.forEach(label => {
            const radio = label.querySelector('input');
            radio.disabled = true; // Khóa toàn bộ các ô nhập, không cho người dùng sửa đổi sau khi nộp bài

            // Cứ đáp án nào đúng thì tự động bôi xanh (để người dùng biết đáp án đúng kể cả khi làm sai)
            if (radio.value === "true") {
                label.classList.add('correct-ans');
            }
        });

        // Xử lý tính điểm dựa trên lựa chọn của người dùng
        if (selectedRadio) {
            if (selectedRadio.value === "true") {
                score++; // Cộng điểm nếu chọn đúng
            } else {
                // Nếu chọn sai, bôi đỏ riêng cái đáp án sai mà người dùng đã bấm vào
                selectedRadio.parentElement.classList.add('wrong-ans');
            }
        }
    });

    // Hiển thị tổng số điểm đạt được lên màn hình
    const resultArea = document.getElementById('result-area');
    resultArea.textContent = `Kết quả của bạn: ${score} / ${totalQuestions} câu đúng!`;
    resultArea.classList.remove('hidden');
    
    document.getElementById('btn-submit').classList.add('hidden'); // Ẩn nút Nộp bài đi
}

/**
 * 6. ĐIỀU HƯỚNG QUAY LẠI MENU CHÍNH
 */
function backToMenu() {
    document.getElementById('quiz-container').classList.add('hidden');
    document.getElementById('menu-container').classList.remove('hidden');
    document.getElementById('settings-container').classList.remove('hidden');
}

// LỆNH KÍCH HOẠT HỆ THỐNG NGAY KHI MỞ TRANG WEB
loadAllQuizzes();