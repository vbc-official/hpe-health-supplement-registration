#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
  "id": "353",
  "slug": "hpe-health-supplement-registration",
  "title": "Lập hồ sơ Đăng ký bản công bố Thực phẩm bảo vệ sức khỏe (TPCN)",
  "description": "Xây dựng trọn bộ hồ sơ Đăng ký bản công bố sản phẩm cho Thực phẩm bảo vệ sức khỏe (Health Supplement) nộp Cục An toàn thực phẩm, bao gồm rà soát công thức, bằng chứng khoa học công dụng và chứng nhận GMP.",
  "category": "Y tế, Dược, Mỹ phẩm, TPCN & Giáo dục",
  "language": "vi",
  "nd30Compliant": true,
  "inputsRequired": [
    {
      "field": "Công thức & Tiêu chuẩn sản phẩm",
      "detail": "Bảng thành phần hoạt chất, phụ liệu, hàm lượng mỗi đơn vị liều dùng, chỉ tiêu chất lượng và hạn sử dụng."
    },
    {
      "field": "Chứng nhận GMP của nhà sản xuất",
      "detail": "Giấy chứng nhận cơ sở đủ điều kiện ATTP đạt yêu cầu GMP (trong nước) hoặc GMP/tương đương được hợp pháp hóa lãnh sự (nhập khẩu)."
    },
    {
      "field": "Giấy chứng nhận lưu hành tự do (CFS)",
      "detail": "CFS hoặc Certificate of Exportation/Health Certificate do cơ quan có thẩm quyền nước xuất khẩu cấp (đối với hàng nhập khẩu)."
    },
    {
      "field": "Tài liệu chứng minh công dụng",
      "detail": "Báo cáo thử nghiệm hiệu quả hoặc tài liệu khoa học (dược điển, nghiên cứu lâm sàng, tài liệu y học chính thống) chứng minh công dụng từng thành phần."
    },
    {
      "field": "Phiếu kết quả kiểm nghiệm an toàn",
      "detail": "Phiếu kiểm nghiệm chỉ tiêu an toàn và chỉ tiêu chất lượng chính theo quy định tại phòng kiểm nghiệm được chỉ định/ISO 17025."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Kiểm tra công thức, liều dùng và ranh giới với thuốc",
      "actions": [
        "Đánh giá hàm lượng vitamin, khoáng chất so với mức khuyến nghị (RNI) và ngưỡng dung nạp tối đa (UL) hàng ngày cho người Việt Nam.",
        "Loại bỏ dược chất tân dược cấm hoặc thành phần không được phép dùng trong TPCN; tách bạch rõ hàm lượng hoạt chất chính và phụ liệu."
      ]
    },
    {
      "stepTitle": "Xây dựng luận cứ và bằng chứng khoa học cho công dụng",
      "actions": [
        "Biên soạn mục 'Công dụng' và 'Đối tượng sử dụng' bám sát tài liệu khoa học đã công bố, tránh ngôn từ khẳng định chữa bệnh như thuốc.",
        "Trích dẫn nguồn tài liệu khoa học uy tín (Dược điển Việt Nam, PubMed, WHO, EFSA) tương ứng với liều dùng thực tế trong 1 ngày của sản phẩm."
      ]
    },
    {
      "stepTitle": "Hoàn thiện hồ sơ kiểm nghiệm và pháp lý GMP/CFS",
      "actions": [
        "Thực hiện kiểm nghiệm đầy đủ chỉ tiêu an toàn (kim loại nặng, vi sinh, độc tố) và định lượng hoạt chất chính tại đơn vị đạt chuẩn.",
        "Rà soát bản dịch thuật công chứng CFS, GMP, mẫu nhãn sản phẩm dự kiến và bổ sung câu bắt buộc 'Thực phẩm này không phải là thuốc và không có tác dụng thay thế thuốc chữa bệnh'."
      ]
    },
    {
      "stepTitle": "Nộp hồ sơ trực tuyến trên hệ thống Cục An toàn thực phẩm",
      "actions": [
        "Kê khai Mẫu số 02 Phụ lục I (Bản công bố sản phẩm) trên cổng dịch vụ công trực tuyến của Cục An toàn thực phẩm - Bộ Y tế.",
        "Đính kèm đầy đủ các file PDF tài liệu theo cấu trúc mục lục và thực hiện nộp phí thẩm định hồ sơ theo Thông tư tài chính hiện hành."
      ]
    },
    {
      "stepTitle": "Giải trình công văn sửa đổi bổ sung và nhận Giấy tiếp nhận",
      "actions": [
        "Theo dõi công văn thẩm định (thường trả lời trong 21 ngày làm việc), chuẩn bị văn bản giải trình khoa học hoặc bổ sung kiểm nghiệm nếu được yêu cầu.",
        "Nhận Giấy tiếp nhận đăng ký bản công bố sản phẩm trước khi tiến hành sản xuất đại trà hoặc thông quan nhập khẩu lô hàng."
      ]
    }
  ],
  "rules": [
    "Mỗi sản phẩm TPCN bắt buộc có dòng cảnh báo nguyên văn: 'Thực phẩm này không phải là thuốc và không có tác dụng thay thế thuốc chữa bệnh' (cỡ chữ >= cỡ chữ nhỏ nhất khác trên nhãn).",
    "Hàm lượng hoạt chất ghi trên nhãn và trong bản công bố phải nằm trong ngưỡng dao động cho phép so với kết quả kiểm nghiệm định lượng (thường +/- 20% theo Thông tư 17/2023/TT-BYT hoặc quy chuẩn công bố).",
    "Hiệu lực Phiếu kiểm nghiệm <= 12 tháng; Giấy chứng nhận GMP còn hiệu lực tại thời điểm nộp và lưu hành."
  ],
  "pitfalls": [
    "Ghi công dụng vượt quá bằng chứng khoa học hoặc dùng từ ngữ điều trị bệnh (chữa khỏi, đặc trị, ngăn ngừa hoàn toàn) khiến hồ sơ bị trả về nhiều vòng.",
    "Hàm lượng hoạt chất trong công thức quá thấp so với liều có tác dụng trong tài liệu khoa học trích dẫn.",
    "Giấy chứng nhận GMP của nhà máy nước ngoài không đúng phạm vi dạng bào chế (ví dụ GMP viên nén nhưng lại công bố dạng dung dịch uống)."
  ],
  "checklist": [
    "Bản công bố sản phẩm (Mẫu số 02) và Bản thông tin chi tiết sản phẩm hoàn chỉnh.",
    "Bộ tài liệu bằng chứng khoa học chứng minh công dụng theo từng thành phần hoạt chất.",
    "Phiếu kết quả kiểm nghiệm chỉ tiêu an toàn và định lượng hoạt chất chính (còn hạn 12 tháng).",
    "Hồ sơ pháp lý GMP, CFS đã hợp pháp hóa lãnh sự và mẫu nhãn dự kiến chuẩn quy định."
  ]
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function renderFullPlaybook(payload) {
  const val = validateInput(payload || {});
  const out = [
    `# Playbook: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `Ready: ${val.ready} (${val.readinessPercent}%)`,
    "",
    "## Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((s, i) => {
    out.push(`${i + 1}. ${s.stepTitle}`);
    s.actions.forEach((a) => out.push(`   - ${a}`));
  });
  out.push("", "## Rules");
  SKILL_SPEC.rules.forEach((r) => out.push(`- ${r}`));
  return out.join("\n");
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
