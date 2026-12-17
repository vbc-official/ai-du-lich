import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-du-lich",
  "title": "AI Du Lịch - Plan travel itineraries and trip cost budgets | Lập lịch trình và dự toán chi phí chuyến đi",
  "description": "Plan travel itineraries and trip cost budgets. Lập lịch trình và dự toán chi phí chuyến đi. Target: Travelers / Khách du lịch.",
  "prompts": [
    "Khi người dùng chuẩn bị đi du lịch tự túc (nội địa Việt Nam hoặc quốc tế) và cần lịch trình chi tiết theo số ngày có sẵn",
    "Khi đi theo nhóm gia đình có trẻ nhỏ/người lớn tuổi, nhóm bạn trẻ thích check-in/ẩm thực, hoặc cặp đôi cần nhịp độ thư giãn thay vì \"chạy sô\"",
    "Khi cần ước tính ngân sách tổng thể (vé máy bay/xe, lưu trú, ăn uống, vé tham quan, di chuyển nội vùng) để chốt kinh phí trước khi đặt dịch vụ"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
