# Nguyên lý Thẩm định giá – Ứng dụng ôn tập

Ứng dụng ôn tập môn **Nguyên lý Thẩm định giá**, chạy trên trình duyệt (cài được như ứng dụng trên iPhone/iPad) và trên Windows.

- **Dùng ngay trên web:** https://nhuyng2701.github.io/NLTDG/app/
- **Bản Windows:** tải `NLTDG-Setup-x.y.z.exe` ở mục [Releases](https://github.com/nhuyng2701/NLTDG/releases/latest)

## Nội dung
- Lý thuyết 7 bài giảng và Tiêu chuẩn IVS 2025, chia theo chương, công thức hiển thị rõ ràng; tìm kiếm toàn văn.
- Hơn 340 câu trắc nghiệm (đề thi chuẩn mực, đề thi thử, câu hỏi biên soạn theo Luật Giá 2023 và các Thông tư 30, 31, 32, 34/2024/TT-BTC); chấm ngay, có đáp án và giải thích.
- Bài tập tính toán: 21 bài tình huống có lời giải (gồm các bộ bài tập PP so sánh, chi phí, thu nhập) và 15 dạng bài sinh số liệu ngẫu nhiên (vốn hóa, DCF, WACC, hao mòn, so sánh…); có thể viết lời giải tự luận để AI chấm.
- Đề cương ôn tập tổng hợp toàn môn, tải về bản PDF để in.
- Đọc slide bài giảng và IVS 2025 ngay trong ứng dụng, cả khi không có mạng.
- Tải lên tài liệu cá nhân (PDF, ảnh chụp lời giải viết tay).
- Trợ lý AI: Gemini, OpenAI, Claude, Groq, Grok. API key chỉ lưu trên thiết bị của bạn.

## Cài đặt
**iPhone/iPad:** mở trang web bằng Safari → nút Chia sẻ → *Thêm vào MH chính*.

**Windows:** chạy `NLTDG-Setup-x.y.z.exe`. Ứng dụng được cài vào `%LOCALAPPDATA%\Programs\NLTDG`, tạo lối tắt trên Desktop; tài liệu cá nhân lưu trong `Documents\NLTDG Data`. Khi có bản mới chỉ cần chạy bộ cài mới — không cần gỡ bản cũ, dữ liệu được giữ nguyên. Gỡ cài đặt trong *Settings → Apps*.

## Cấu trúc mã nguồn
| Thư mục | Nội dung |
|---|---|
| `app/` | Ứng dụng web (HTML/CSS/JS thuần, không cần build). `sw.js` chứa hằng `VERSION` để cập nhật/offline |
| `app/data/` | Lý thuyết theo chương và ngân hàng câu hỏi |
| `app/docs/` | Slide bài giảng, IVS 2025, đề bài tập |
| `app/vendor/` | pdf.js (Apache-2.0), KaTeX (MIT) |
| `launcher/` | Chương trình Windows (C#): máy chủ localhost, cửa sổ Edge chế độ ứng dụng, biểu tượng khay hệ thống |
| `installer/` | Bộ cài tự giải nén (C#) |
| `tools/` | `build.ps1` (build launcher + bộ cài bằng csc của .NET Framework), `make-icons.ps1` |

Build bản Windows: `powershell -ExecutionPolicy Bypass -File tools\build.ps1` → `build\NLTDG-Setup-<version>.exe`.

Phát hành bản mới: tăng `VERSION` trong `app/sw.js`, `APP_VERSION` trong `app/js/app.js`, phiên bản trong `launcher/Launcher.cs` và `installer/Setup.cs`.

---
Phát triển bởi **@nhuyng2701**. Ứng dụng phục vụ mục đích học tập; khi làm bài thi hãy đối chiếu với văn bản pháp luật hiện hành.
