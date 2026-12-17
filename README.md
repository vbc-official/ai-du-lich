# AI Du Lịch

> **EN:** Plan travel itineraries and trip cost budgets | **VI:** Lập lịch trình và dự toán chi phí chuyến đi
> **Target Users / Đối tượng:** Travelers / Khách du lịch | **Group:** Việt Nam | **Categories:** `Lifestyle, Made for Vietnam`

Plan travel itineraries and trip cost budgets. Lập lịch trình và dự toán chi phí chuyến đi.

---

## When to Use / Khi nào sử dụng

- Khi người dùng chuẩn bị đi du lịch tự túc (nội địa Việt Nam hoặc quốc tế) và cần lịch trình chi tiết theo số ngày có sẵn.
- Khi đi theo nhóm gia đình có trẻ nhỏ/người lớn tuổi, nhóm bạn trẻ thích check-in/ẩm thực, hoặc cặp đôi cần nhịp độ thư giãn thay vì "chạy sô".
- Khi cần ước tính ngân sách tổng thể (vé máy bay/xe, lưu trú, ăn uống, vé tham quan, di chuyển nội vùng) để chốt kinh phí trước khi đặt dịch vụ.
- Khi cần phương án dự phòng mùa mưa/nắng gắt và danh sách đồ đạc cần mang theo đặc thù vùng miền (biển đảo, núi cao, mùa đông...).

## Workflow / Quy trình thực hiện

1. Gom Cụm Tuyến Địa lý & Phân bổ Khung giờ
2. Thiết kế Phương án Dự phòng Thời tiết & Lưu ý Thực địa
3. Gợi ý Đặc sản Bản địa & Điểm Check-in Hợp lý
4. Lập Bảng Dự toán Chi phí & Checklist Hành lý
5. Nguyên tắc Điều chỉnh Nhịp độ Theo Đối tượng Đoàn

## Inside This Skill / Tài liệu bên trong

- [skills/ai-du-lich/SKILL.md](./skills/ai-du-lich/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-du-lich/references/templates.md](./skills/ai-du-lich/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-du-lich.git
```

### Antigravity (Plugin)
Copy `ai-du-lich/` into your plugins directory / Chép thư mục `ai-du-lich/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-du-lich\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-du-lich/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-du-lich/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-du-lich/SKILL.md` and bilingual templates in `skills/ai-du-lich/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Khi người dùng chuẩn bị đi du lịch tự túc (nội địa Việt Nam hoặc quốc tế) và cần lịch trình chi tiết theo số ngày có sẵn"*
- *"Khi đi theo nhóm gia đình có trẻ nhỏ/người lớn tuổi, nhóm bạn trẻ thích check-in/ẩm thực, hoặc cặp đôi cần nhịp độ thư giãn thay vì "chạy sô""*
- *"Khi cần ước tính ngân sách tổng thể (vé máy bay/xe, lưu trú, ăn uống, vé tham quan, di chuyển nội vùng) để chốt kinh phí trước khi đặt dịch vụ"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
