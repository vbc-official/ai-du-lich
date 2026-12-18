# AI Du Lịch

> **Mô tả:** Lập lịch trình và dự toán chi phí chuyến đi
> **Đối tượng:** Khách du lịch | **Nhóm:** Việt Nam | **Danh mục:** `Lifestyle, Made for Vietnam`

Lập lịch trình và dự toán chi phí chuyến đi.

---

## Khi nào sử dụng

- Khi người dùng chuẩn bị đi du lịch tự túc (nội địa Việt Nam hoặc quốc tế) và cần lịch trình chi tiết theo số ngày có sẵn.
- Khi đi theo nhóm gia đình có trẻ nhỏ/người lớn tuổi, nhóm bạn trẻ thích check-in/ẩm thực, hoặc cặp đôi cần nhịp độ thư giãn thay vì "chạy sô".
- Khi cần ước tính ngân sách tổng thể (vé máy bay/xe, lưu trú, ăn uống, vé tham quan, di chuyển nội vùng) để chốt kinh phí trước khi đặt dịch vụ.
- Khi cần phương án dự phòng mùa mưa/nắng gắt và danh sách đồ đạc cần mang theo đặc thù vùng miền (biển đảo, núi cao, mùa đông...).

## Quy trình thực hiện

1. Gom Cụm Tuyến Địa lý & Phân bổ Khung giờ
2. Thiết kế Phương án Dự phòng Thời tiết & Lưu ý Thực địa
3. Gợi ý Đặc sản Bản địa & Điểm Check-in Hợp lý
4. Lập Bảng Dự toán Chi phí & Checklist Hành lý
5. Nguyên tắc Điều chỉnh Nhịp độ Theo Đối tượng Đoàn

## Tài liệu bên trong

- [skills/ai-du-lich/SKILL.md](./skills/ai-du-lich/SKILL.md) - Tài liệu hướng dẫn vận hành, Smart Defaults, cấu trúc đầu ra và tiêu chuẩn kiểm tra.
- [skills/ai-du-lich/references/templates.md](./skills/ai-du-lich/references/templates.md) - Biểu mẫu và ví dụ thực tế sẵn sàng áp dụng.

---

## Hướng dẫn cài đặt

```bash
git clone https://github.com/vbc-official/ai-du-lich.git
```

### Antigravity (Dạng Plugin)
Chép thư mục `ai-du-lich/` vào thư mục plugins:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-du-lich\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-du-lich/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Dạng Skill độc lập)
Chép thư mục `skills/ai-du-lich/` vào `~/.gemini/config/skills/`, `~/.claude/skills/`, hoặc `.agents/skills/` trong dự án của bạn.

---

## Chức năng Cốt lõi

1. **Thực thi AI có cấu trúc:** Nạp toàn bộ quy trình vận hành trong `skills/ai-du-lich/SKILL.md` và biểu mẫu chuẩn tại `skills/ai-du-lich/references/templates.md`.
2. **Kiểm tra dữ liệu đầu vào:** Xác thực các trường ngữ cảnh bắt buộc (`goal`, `context`, `audience`, `outputFormat`) trước khi thực thi.

### Câu lệnh mẫu
- *"Khi người dùng chuẩn bị đi du lịch tự túc (nội địa Việt Nam hoặc quốc tế) và cần lịch trình chi tiết theo số ngày có sẵn"*
- *"Khi đi theo nhóm gia đình có trẻ nhỏ/người lớn tuổi, nhóm bạn trẻ thích check-in/ẩm thực, hoặc cặp đôi cần nhịp độ thư giãn thay vì "chạy sô""*
- *"Khi cần ước tính ngân sách tổng thể (vé máy bay/xe, lưu trú, ăn uống, vé tham quan, di chuyển nội vùng) để chốt kinh phí trước khi đặt dịch vụ"*

---

## Giấy phép

Phát hành theo giấy phép **[MIT License](./LICENSE)** - Bản quyền (c) 2026 Công ty TNHH Phát triển Cộng đồng Doanh nghiệp Việt Nam (VBC).
Xuất bản bởi [Công ty TNHH Phát triển Cộng đồng Doanh nghiệp Việt Nam (VBC)](https://github.com/vbc-official).
