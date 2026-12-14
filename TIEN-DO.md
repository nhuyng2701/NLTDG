# TIẾN ĐỘ – App ôn tập Nguyên lý Thẩm định giá (NLTDG)

## Kế hoạch
- **Web PWA** (`app/`): HTML/CSS/JS thuần, không build. Service worker có `VERSION`, cache offline. pdf.js + KaTeX trong `app/vendor`.
  - Dữ liệu: `app/data/theory-chN.js` (lý thuyết theo chương, HTML + công thức KaTeX), `app/data/questions-*.js` (ngân hàng câu hỏi).
  - Tài liệu PDF gốc trong `app/docs/` (slides Bài 1–7, bài tập).
  - Tài liệu cá nhân: web lưu IndexedDB; Windows lưu qua API `/api/files` vào `Documents\NLTDG Data\TaiLieu`.
  - AI: Gemini / OpenAI / Claude / Groq / Grok, streaming, retry + model dự phòng, kiểm tra key ≤ 8s.
- **Windows** (`launcher/`): C# (.NET Framework 4.x, biên dịch bằng csc.exe có sẵn) – HttpListener localhost + Edge `--app` + icon khay.
- **Bộ cài** (`installer/`): Setup.exe C# tự giải nén (zip nhúng) → `%LOCALAPPDATA%\Programs\NLTDG`, thư mục dữ liệu `Documents\NLTDG Data`, shortcut Desktop, đăng ký gỡ cài đặt (HKCU Uninstall). Cài đè được, không mất dữ liệu.
- **Phát hành**: GitHub repo công khai + Pages (web) + Releases (Setup.exe). Chỉ giữ bản mới nhất. Bản đầu v1.0.

## Nguồn
- Slide Bài 1–7 (PDF ảnh → đã trích JPEG, xoay, đọc trực quan).
- Studocu PDF (có text), Thông tư 30/31/32/34-2024/TT-BTC, Bài tập CTC từ chi phí (TXT).
- Tiêu chuẩn IVS 2025 (PDF) – số hóa thành Chương 8, kèm trong app/docs.

## Nhật ký
- [x] Kiểm tra công cụ: có pdftotext, antiword, perl, git, gh, csc (.NET 4). Không có python/node/Inno Setup.
- [x] Số hóa lý thuyết Ch1–7 + Ch8 IVS 2025 (app/data/theory-ch*.js), có lời giải bài tập CTC chi phí trong Ch6
- [x] Ngân hàng câu hỏi: 200 câu đề thi chuẩn mực (sửa 2 đáp án sai), 127 câu lý thuyết biên soạn, 16 câu đề thi thử, 7 bài tình huống tính toán, 15 dạng bài sinh số liệu ngẫu nhiên
- [x] Web app: lý thuyết + tìm kiếm, trắc nghiệm (thi/chấm ngay, ôn câu sai), bài tập (chấm số, AI chấm tự luận), trình đọc PDF, tải tài liệu cá nhân, cài đặt AI 5 nhà cung cấp, PWA offline
- [x] Kiểm thử trong trình duyệt: lý thuyết/công thức, trắc nghiệm, chấm bài tập, PDF, lưu tệp (API Windows + IndexedDB), AI stream + tự đổi model khi 429 "limit: 0"/503, kiểm tra key dừng đúng 8 giây, giao diện điện thoại, sáng/tối
- [x] Service worker: đã kiểm tra trong Edge thật (37 tệp được cache, gồm slide)
- [x] Launcher + bộ cài: cài im lặng/cài đè (giữ dữ liệu, xóa tệp thừa), lối tắt Desktop + Start Menu tên tiếng Việt, đăng ký gỡ cài đặt, một phiên bản duy nhất, tự thoát khi đóng cửa sổ
- [x] Đổi tên hiển thị "Nguyên lý TĐG" → "Nguyên lý thẩm định giá"; font hệ thống (Segoe UI / San Francisco), icon nét SVG thay emoji
- [x] Phát hành v1.0 (13/12/2026): mã nguồn https://github.com/nhuyng2701/NLTDG · web https://nhuyng2701.github.io/NLTDG/app/ · bộ cài https://github.com/nhuyng2701/NLTDG/releases/tag/v1.0 (chỉ giữ release mới nhất)
- [x] v1.1 (13/12/2026): thêm 14 bài tình huống từ 3 bộ bài tập mới (PP so sánh; Cách tiếp cận chi phí; Tiếp cận thị trường – chi phí – thu nhập), lời giải tự tính lại (sửa một số chỗ sai trong file Excel tham khảo); thêm tab Đề cương + PDF để in; thêm Ghi chú bài giảng và 3 PDF bài tập vào Tài liệu
- [x] v1.1.1: ghép toàn bộ Note.docx (ghi chú bài giảng) vào Đề cương, mục VI; PDF đề cương in lại (22 trang)
- [x] v1.1.2: thêm phần 'Trong đó' giải thích ký hiệu cho mọi công thức (Bài 5, 6, 7 và đề cương); đề cương đổi sang kiểu văn bản tối giản theo mẫu người dùng gửi
- [x] v1.1.3: thêm phần 'Trong đó' giải thích ký hiệu cho lời giải của 21 bài tình huống và 15 dạng bài sinh ngẫu nhiên (app/data/legends-baitap.js)
