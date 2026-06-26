# Hệ Thống Ôn Thi Trắc Nghiệm

Hệ thống ôn thi trắc nghiệm tiếng Việt, hoàn toàn tĩnh (HTML + CSS + JS). Hỗ trợ render công thức toán bằng MathJax, xáo trộn câu hỏi/đáp án, xem giải thích và chấm điểm tự động.

## Tính năng

- Danh sách nhiều đề thi (file `data/<id>.js`)
- Xáo trộn thứ tự câu hỏi
- Xáo trộn thứ tự đáp án trong từng câu
- Chế độ "Đáp án luôn là A"
- Đề tổng hợp gộp tất cả câu hỏi
- Render công thức toán học (LaTeX) bằng MathJax
- Hiển thị giải thích sau khi nộp bài
- Chấm điểm tự động, đánh dấu đúng/sai bằng màu

## Cấu trúc thư mục

```
code/
├─ index.html              # Trang chính
├─ style.css               # Styles
├─ app.js                  # Logic load đề, chấm điểm
├─ data/                   # Dữ liệu câu hỏi (mỗi file là 1 đề)
│  ├─ tong_hop.js          # Đề tổng hợp (sinh tự động)
│  ├─ 0.js, 2.js, ...      # Đề riêng lẻ
├─ generate_tong_hop.js    # Tool Node.js: gộp các đề thành tong_hop
├─ check_duplicates.js     # Tool Node.js: kiểm tra trùng lặp câu hỏi
├─ .nojekyll               # Bypass Jekyll trên GitHub Pages
└─ .gitignore
```

## Chạy local

Cách 1 - Mở trực tiếp file `index.html` bằng trình duyệt (một số trình duyệt có thể chặn load file `.js` qua `<script>` động khi dùng `file://`).

Cách 2 - Dùng một web server tĩnh đơn giản:

```bash
# Nếu có Python 3
python -m http.server 8000

# Hoặc dùng Node.js
npx serve .
```

Sau đó mở `http://localhost:8000` trong trình duyệt.

## Deploy lên GitHub Pages

1. Tạo repository mới trên GitHub (ví dụ `hocsau-quiz`).
2. Đẩy toàn bộ code lên branch `main`.
3. Vào **Settings → Pages**:
   - **Source**: Deploy from a branch
   - **Branch**: `main` / `(root)`
4. Đợi 1-2 phút, site sẽ có tại:
   ```
   https://<username>.github.io/hocsau-quiz/
   ```

Lưu ý: file `.nojekyll` đã được thêm sẵn để GitHub Pages không chạy Jekyll (tránh bỏ qua thư mục/file bắt đầu bằng `_`).

## Thêm/sửa câu hỏi

Mỗi file `data/<id>.js` có dạng:

```js
if (!window.thuVienDe) window.thuVienDe = {};

window.thuVienDe['<id>'] = [
  {
    "question": "Nội dung câu hỏi (hỗ trợ $LaTeX$)",
    "options": [
      { "text": "Đáp án A", "isCorrect": false },
      { "text": "Đáp án B", "isCorrect": true  },
      { "text": "Đáp án C", "isCorrect": false },
      { "text": "Đáp án D", "isCorrect": false }
    ],
    "explanation": "Giải thích (tùy chọn)"
  }
];
```

Sau khi thêm file mới, nhớ cập nhật mảng `availableQuizzes` trong `app.js`.

## Regenerate đề tổng hợp

```bash
node generate_tong_hop.js
```

Script sẽ quét tất cả file `data/*.js` (trừ `tong_hop.js`), loại bỏ trùng lặp theo nội dung câu hỏi, và ghi ra `data/tong_hop.js`.
