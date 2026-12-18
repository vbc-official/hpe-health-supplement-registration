# Lập hồ sơ Đăng ký bản công bố Thực phẩm bảo vệ sức khỏe (TPCN)

> **Nhóm chuyên môn:** Y tế, Dược, Mỹ phẩm, TPCN & Giáo dục | **Kho độc lập:** `vbc-official/hpe-health-supplement-registration` | **Giấy phép:** MIT

Xây dựng trọn bộ hồ sơ Đăng ký bản công bố sản phẩm cho Thực phẩm bảo vệ sức khỏe (Health Supplement) nộp Cục An toàn thực phẩm, bao gồm rà soát công thức, bằng chứng khoa học công dụng và chứng nhận GMP.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Lập hồ sơ Đăng ký bản công bố Thực phẩm bảo vệ sức khỏe (TPCN)** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 5 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Doanh nghiệp chuẩn bị sản xuất hoặc nhập khẩu Thực phẩm bảo vệ sức khỏe (viên nang, siro, cốm, bột chứa vitamin, khoáng chất, thảo dược, lợi khuẩn).
- Cần rà soát tài liệu chứng minh công dụng (bằng chứng khoa học) để tránh bị Cục An toàn thực phẩm yêu cầu sửa đổi nhiều lần.
- Cần chuẩn bị hồ sơ pháp lý nhà máy đạt chuẩn GMP thực phẩm bảo vệ sức khỏe theo quy định hiện hành.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `hpe-health-supplement-registration` để thực hiện: Lập hồ sơ Đăng ký bản công bố Thực phẩm bảo vệ sức khỏe (TPCN)."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Lập hồ sơ Đăng ký bản công bố Thực phẩm bảo vệ sức khỏe (TPCN)."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Lập hồ sơ Đăng ký bản công bố Thực phẩm bảo vệ sức khỏe (TPCN)."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Nghị định 15/2018/NĐ-CP (Điều 6, 7, 8) quy định về Đăng ký bản công bố sản phẩm đối với Thực phẩm bảo vệ sức khỏe.
- Thông tư 43/2014/TT-BYT (sửa đổi bởi Thông tư 17/2023/TT-BYT) quy định về quản lý thực phẩm chức năng.
- Thông tư 18/2019/TT-BYT hướng dẫn Thực hành sản xuất tốt (GMP) trong sản xuất, kinh doanh thực phẩm bảo vệ sức khỏe.

## Quy chuẩn Kỹ thuật Trình bày Văn bản & Hợp đồng Chuẩn Nhà nước (Nghị định 30/2020/NĐ-CP)

Khi soạn thảo hoặc xuất bản in văn bản hành chính, hợp đồng, hồ sơ thủ tục hành chính, bắt buộc tuân thủ **Phụ lục I Nghị định 30/2020/NĐ-CP**:

| Thành phần kỹ thuật | Quy chuẩn bắt buộc |
| :--- | :--- |
| **Khổ giấy** | Khổ **A4 (210 mm x 297 mm)**, mặc định trình bày theo chiều dài (portrait); chỉ xoay ngang (landscape) khi có bảng, biểu rộng không làm phụ lục riêng. |
| **Định lề trang** | Lề trên: **20-25 mm** - Lề dưới: **20-25 mm** - Lề trái: **30-35 mm** - Lề phải: **15-20 mm**. |
| **Phông chữ & Bảng mã** | Phông **Times New Roman**, bảng mã **Unicode (TCVN 6909:2001)**, chữ **màu đen**. |
| **Cỡ chữ nội dung chính** | Cỡ **13 hoặc 14** (kiểu chữ đứng); lùi đầu dòng đoạn 1 cm hoặc 1,27 cm; khoảng cách đoạn tối thiểu 6 pt; giãn dòng đơn đến 1,5 lines. |
| **Đánh số trang** | Đánh bằng **chữ số Ả Rập** (cỡ 13-14, kiểu chữ đứng), **canh giữa lề trên** và **ẩn số trang 1**. |
| **Thể thức đầu trang** | Quốc hiệu (12-13 pt in hoa đậm) & Tiêu ngữ (13-14 pt đậm, gạch chân liền); Tên cơ quan (12-13 pt in hoa đậm, gạch dưới dài 1/3-1/2); Số/ký hiệu (13 pt đứng); Địa danh, ngày tháng năm (13-14 pt nghiêng, ngày < 10 và tháng 1, 2 thêm số 0). |

Mẫu HTML/CSS in A4 chuẩn đã được đính kèm sẵn tại `templates/mau-van-ban-a4-nd30.html`.


## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Công thức & Tiêu chuẩn sản phẩm** | Bảng thành phần hoạt chất, phụ liệu, hàm lượng mỗi đơn vị liều dùng, chỉ tiêu chất lượng và hạn sử dụng. |
| **Chứng nhận GMP của nhà sản xuất** | Giấy chứng nhận cơ sở đủ điều kiện ATTP đạt yêu cầu GMP (trong nước) hoặc GMP/tương đương được hợp pháp hóa lãnh sự (nhập khẩu). |
| **Giấy chứng nhận lưu hành tự do (CFS)** | CFS hoặc Certificate of Exportation/Health Certificate do cơ quan có thẩm quyền nước xuất khẩu cấp (đối với hàng nhập khẩu). |
| **Tài liệu chứng minh công dụng** | Báo cáo thử nghiệm hiệu quả hoặc tài liệu khoa học (dược điển, nghiên cứu lâm sàng, tài liệu y học chính thống) chứng minh công dụng từng thành phần. |
| **Phiếu kết quả kiểm nghiệm an toàn** | Phiếu kiểm nghiệm chỉ tiêu an toàn và chỉ tiêu chất lượng chính theo quy định tại phòng kiểm nghiệm được chỉ định/ISO 17025. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Công thức & Tiêu chuẩn sản phẩm": "<Bảng thành phần hoạt chất, phụ liệu, hàm lượng m>",
  "Chứng nhận GMP của nhà sản xuất": "<Giấy chứng nhận cơ sở đủ điều kiện ATTP đạt yêu >",
  "Giấy chứng nhận lưu hành tự do (CFS)": "<CFS hoặc Certificate of Exportation/Health Certi>",
  "Tài liệu chứng minh công dụng": "<Báo cáo thử nghiệm hiệu quả hoặc tài liệu khoa h>",
  "Phiếu kết quả kiểm nghiệm an toàn": "<Phiếu kiểm nghiệm chỉ tiêu an toàn và chỉ tiêu c>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Kiểm tra công thức, liều dùng và ranh giới với thuốc
  - Đánh giá hàm lượng vitamin, khoáng chất so với mức khuyến nghị (RNI) và ngưỡng dung nạp tối đa (UL) hàng ngày cho người Việt Nam.
  - Loại bỏ dược chất tân dược cấm hoặc thành phần không được phép dùng trong TPCN; tách bạch rõ hàm lượng hoạt chất chính và phụ liệu.

### Bước 2: Xây dựng luận cứ và bằng chứng khoa học cho công dụng
  - Biên soạn mục 'Công dụng' và 'Đối tượng sử dụng' bám sát tài liệu khoa học đã công bố, tránh ngôn từ khẳng định chữa bệnh như thuốc.
  - Trích dẫn nguồn tài liệu khoa học uy tín (Dược điển Việt Nam, PubMed, WHO, EFSA) tương ứng với liều dùng thực tế trong 1 ngày của sản phẩm.

### Bước 3: Hoàn thiện hồ sơ kiểm nghiệm và pháp lý GMP/CFS
  - Thực hiện kiểm nghiệm đầy đủ chỉ tiêu an toàn (kim loại nặng, vi sinh, độc tố) và định lượng hoạt chất chính tại đơn vị đạt chuẩn.
  - Rà soát bản dịch thuật công chứng CFS, GMP, mẫu nhãn sản phẩm dự kiến và bổ sung câu bắt buộc 'Thực phẩm này không phải là thuốc và không có tác dụng thay thế thuốc chữa bệnh'.

### Bước 4: Nộp hồ sơ trực tuyến trên hệ thống Cục An toàn thực phẩm
  - Kê khai Mẫu số 02 Phụ lục I (Bản công bố sản phẩm) trên cổng dịch vụ công trực tuyến của Cục An toàn thực phẩm - Bộ Y tế.
  - Đính kèm đầy đủ các file PDF tài liệu theo cấu trúc mục lục và thực hiện nộp phí thẩm định hồ sơ theo Thông tư tài chính hiện hành.

### Bước 5: Giải trình công văn sửa đổi bổ sung và nhận Giấy tiếp nhận
  - Theo dõi công văn thẩm định (thường trả lời trong 21 ngày làm việc), chuẩn bị văn bản giải trình khoa học hoặc bổ sung kiểm nghiệm nếu được yêu cầu.
  - Nhận Giấy tiếp nhận đăng ký bản công bố sản phẩm trước khi tiến hành sản xuất đại trà hoặc thông quan nhập khẩu lô hàng.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Mỗi sản phẩm TPCN bắt buộc có dòng cảnh báo nguyên văn: 'Thực phẩm này không phải là thuốc và không có tác dụng thay thế thuốc chữa bệnh' (cỡ chữ >= cỡ chữ nhỏ nhất khác trên nhãn).
- Hàm lượng hoạt chất ghi trên nhãn và trong bản công bố phải nằm trong ngưỡng dao động cho phép so với kết quả kiểm nghiệm định lượng (thường +/- 20% theo Thông tư 17/2023/TT-BYT hoặc quy chuẩn công bố).
- Hiệu lực Phiếu kiểm nghiệm <= 12 tháng; Giấy chứng nhận GMP còn hiệu lực tại thời điểm nộp và lưu hành.

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Ghi công dụng vượt quá bằng chứng khoa học hoặc dùng từ ngữ điều trị bệnh (chữa khỏi, đặc trị, ngăn ngừa hoàn toàn) khiến hồ sơ bị trả về nhiều vòng.
- [!] Hàm lượng hoạt chất trong công thức quá thấp so với liều có tác dụng trong tài liệu khoa học trích dẫn.
- [!] Giấy chứng nhận GMP của nhà máy nước ngoài không đúng phạm vi dạng bào chế (ví dụ GMP viên nén nhưng lại công bố dạng dung dịch uống).

### Checklist đầu ra bắt buộc
- [ ] Bản công bố sản phẩm (Mẫu số 02) và Bản thông tin chi tiết sản phẩm hoàn chỉnh.
- [ ] Bộ tài liệu bằng chứng khoa học chứng minh công dụng theo từng thành phần hoạt chất.
- [ ] Phiếu kết quả kiểm nghiệm chỉ tiêu an toàn và định lượng hoạt chất chính (còn hạn 12 tháng).
- [ ] Hồ sơ pháp lý GMP, CFS đã hợp pháp hóa lãnh sự và mẫu nhãn dự kiến chuẩn quy định.

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/hpe-health-supplement-registration.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\hpe-health-supplement-registration` (Windows) hoặc `~/.gemini/config/plugins/hpe-health-supplement-registration` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/hpe-health-supplement-registration/` vào `.agents/skills/hpe-health-supplement-registration` hoặc `.claude/skills/hpe-health-supplement-registration`.

### Cấu trúc tệp trong Repository
```text
hpe-health-supplement-registration/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/hpe-health-supplement-registration/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
├── templates/mau-van-ban-a4-nd30.html  # Mẫu in A4 chuẩn NĐ 30/2020/NĐ-CP
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
