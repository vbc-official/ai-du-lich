# AI Du Lịch

> **Lập lịch trình và dự toán chi phí chuyến đi.** - Dành cho **Khách du lịch** | Phân nhóm: **Việt Nam** | Danh mục: `Lifestyle, Made for Vietnam`

Lập lịch trình và dự toán chi phí chuyến đi.

---

## Khi nào sử dụng (When to Use)

- Khi người dùng chuẩn bị đi du lịch tự túc (nội địa Việt Nam hoặc quốc tế) và cần lịch trình chi tiết theo số ngày có sẵn.
- Khi đi theo nhóm gia đình có trẻ nhỏ/người lớn tuổi, nhóm bạn trẻ thích check-in/ẩm thực, hoặc cặp đôi cần nhịp độ thư giãn thay vì "chạy sô".
- Khi cần ước tính ngân sách tổng thể (vé máy bay/xe, lưu trú, ăn uống, vé tham quan, di chuyển nội vùng) để chốt kinh phí trước khi đặt dịch vụ.
- Khi cần phương án dự phòng mùa mưa/nắng gắt và danh sách đồ đạc cần mang theo đặc thù vùng miền (biển đảo, núi cao, mùa đông...).

## Quy trình thực hiện (Workflow)

1. Gom Cụm Tuyến Địa lý & Phân bổ Khung giờ
2. Thiết kế Phương án Dự phòng Thời tiết & Lưu ý Thực địa
3. Gợi ý Đặc sản Bản địa & Điểm Check-in Hợp lý
4. Lập Bảng Dự toán Chi phí & Checklist Hành lý
5. Nguyên tắc Điều chỉnh Nhịp độ Theo Đối tượng Đoàn

## Tài liệu bên trong

- [skills/ai-du-lich/SKILL.md](./skills/ai-du-lich/SKILL.md) - Hướng dẫn vận hành, Smart Defaults, cấu trúc đầu ra và Checklist kiểm chứng.
- [skills/ai-du-lich/references/templates.md](./skills/ai-du-lich/references/templates.md) - Biểu mẫu copy-ready & ví dụ thực tế tiếng Việt.

---

## Cài đặt (Installation)

```bash
git clone https://github.com/vbc-official/ai-du-lich.git
```

### Antigravity (dạng Plugin)
Chép thư mục `ai-du-lich/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-du-lich\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-du-lich/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (dạng Skill độc lập)
Chép thư mục `skills/ai-du-lich/` vào thư mục skills tương ứng (`~/.gemini/config/skills/`, `~/.claude/skills/`, hoặc `.agents/skills/` trong dự án).

---

## Giấy phép

Phát hành theo giấy phép **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (Cộng đồng Doanh nghiệp Việt Nam).
Thuộc bộ sưu tập [vbc-official/ai-skills](https://github.com/vbc-official/ai-skills).
