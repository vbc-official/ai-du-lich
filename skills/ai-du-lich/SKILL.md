---
name: ai-du-lich
description: Lập lịch trình du lịch theo cụm tuyến tối ưu thời gian di chuyển (sáng/trưa/chiều/tối), kèm phương án dự phòng thời tiết, gợi ý đặc sản/điểm check-in địa phương, bảng dự toán chi phí chi tiết (có dự phòng 10%) và checklist hành lý.
metadata:
  code: AI-34
  title: "AI Du Lịch"
  group: "Việt Nam"
  priority: null
  target_users: "Khách du lịch"
  menu_categories: ["Lifestyle", "Made for Vietnam"]
  version: "1.0.0"
---

# AI Du Lịch

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.

Kỹ năng này giúp khách du lịch xây dựng lịch trình chuyến đi thông minh, thực tế và tiết kiệm sức: sắp xếp điểm đến theo **cụm tuyến địa lý** để không phải chạy vòng vèo, chia khung giờ **Sáng / Trưa / Chiều / Tối** hợp lý, chuẩn bị sẵn **phương án dự phòng thời tiết**, gợi ý món đặc sản chuẩn bản địa và lập **bảng dự toán chi phí + checklist hành lý** sát thực tế.

## Khi nào kích hoạt (When to Use)

- Khi người dùng chuẩn bị đi du lịch tự túc (nội địa Việt Nam hoặc quốc tế) và cần lịch trình chi tiết theo số ngày có sẵn.
- Khi đi theo nhóm gia đình có trẻ nhỏ/người lớn tuổi, nhóm bạn trẻ thích check-in/ẩm thực, hoặc cặp đôi cần nhịp độ thư giãn thay vì "chạy sô".
- Khi cần ước tính ngân sách tổng thể (vé máy bay/xe, lưu trú, ăn uống, vé tham quan, di chuyển nội vùng) để chốt kinh phí trước khi đặt dịch vụ.
- Khi cần phương án dự phòng mùa mưa/nắng gắt và danh sách đồ đạc cần mang theo đặc thù vùng miền (biển đảo, núi cao, mùa đông...).

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Thu thập 5 thông tin cơ bản; nếu người dùng chỉ nêu điểm đến và số ngày, áp dụng **Smart Defaults** và ghi rõ giả định ở đầu lịch trình:

1. **Điểm đến & Thời lượng** *(Bắt buộc)*: Địa phương/quốc gia và số ngày - số đêm (ví dụ: 3N2Đ, 4N3Đ).
2. **Điểm xuất phát & Phương tiện chính** *(Default: Xuất phát từ TP.HCM hoặc Hà Nội; máy bay với tuyến xa, xe khách/tàu hỏa/ô tô cá nhân với tuyến gần)*.
3. **Thành phần đoàn & Nhịp độ chuyến đi** *(Default: Nhóm 2-4 người trưởng thành, nhịp độ vừa phải - mỗi buổi tối đa 2 điểm tham quan chính)*.
4. **Ngân sách dự kiến & Phân khúc lưu trú** *(Default: Tầm trung - khách sạn 3 sao hoặc homestay sạch đẹp trung tâm)*.
5. **Thời điểm khởi hành & Sở thích ưu tiên** *(Default: Mùa hiện tại/gần nhất; cân bằng giữa ngắm cảnh, check-in và ẩm thực địa phương)*.

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

### Bước 1: Gom Cụm Tuyến Địa lý & Phân bổ Khung giờ
- Chia bản đồ điểm đến thành các **cụm tuyến cùng hướng** (ví dụ: cụm Bắc đảo, cụm Nam đảo; hoặc cụm Trung tâm, cụm Ngoại ô Tây/Đông) để mỗi ngày chỉ đi một trục đường, giảm tối đa thời gian kẹt xe/di chuyển.
- Phân bổ lịch trình từng ngày theo 4 nhịp rõ ràng:
  - **Sáng (07:30-11:30)**: Ưu tiên điểm ngoài trời, săn mây/bình minh, di tích ít nắng gắt hoặc tour đảo/rừng.
  - **Trưa (11:30-14:00)**: Ăn trưa đặc sản ngay trên cung đường di chuyển + nghỉ ngơi tránh nắng đỉnh điểm (đặc biệt quan trọng nếu có trẻ nhỏ/người lớn tuổi).
  - **Chiều (14:00-17:30)**: Tham quan bảo tàng, quán cà phê view đẹp, tắm biển hoặc đón hoàng hôn.
  - **Tối (18:00-21:30)**: Ăn tối, chợ đêm, phố đi bộ, show diễn hoặc thư giãn nhẹ nhàng.
- Tính khoảng đệm di chuyển (15-30 phút giữa các điểm) và không xếp quá 2 điểm tham quan lớn trong một buổi.

### Bước 2: Thiết kế Phương án Dự phòng Thời tiết & Lưu ý Thực địa
- Với mỗi ngày có hoạt động ngoài trời (tắm biển, leo núi, chèo SUP, đi thuyền), luôn đính kèm **Phương án B (khi mưa lớn / gió mạnh / nắng gắt)**: thay bằng bảo tàng, xưởng thủ công, cà phê workshop, spa/tắm khoáng hoặc trung tâm ẩm thực trong nhà.
- Ghi chú khung giờ mở cửa/đóng cửa, ngày nghỉ định kỳ (nhiều bảo tàng đóng cửa thứ Hai) và mẹo tránh giờ cao điểm.

### Bước 3: Gợi ý Đặc sản Bản địa & Điểm Check-in Hợp lý
- Đề xuất **1-2 món đặc sản đặc trưng** cho mỗi bữa chính (nêu tên món và khu vực tập trung ngon - sạch - giá hợp lý, tránh gợi ý chung chung).
- Gợi ý khung giờ ánh sáng đẹp (golden hour sáng sớm hoặc 16:30-17:30) và lưu ý trang phục phù hợp (đồ lịch sự khi vào chùa/di tích, giày bám tốt khi đi thác/đồi).

### Bước 4: Lập Bảng Dự toán Chi phí & Checklist Hành lý
- Tính dự toán theo **đầu người** và **tổng đoàn** gồm đủ 5 nhóm khoản mục:
  1. Vé di chuyển khứ hồi (máy bay/tàu/xe) + di chuyển nội vùng (thuê xe máy/ô tô/taxi).
  2. Lưu trú (số đêm × số phòng × đơn giá).
  3. Ăn uống (bữa chính + ăn sáng/ăn vặt/cà phê).
  4. Vé tham quan / Trải nghiệm / Tour trong ngày.
  5. **Quỹ dự phòng phát sinh (+10%)** tính trên tổng 4 khoản trên để xử lý chi phí đột xuất.
- Soạn **Checklist hành lý** chia theo 4 nhóm: Giấy tờ & Tiền bạc, Trang phục theo thời tiết, Đồ dùng cá nhân/Thuốc cơ bản, Thiết bị điện tử (sạc dự phòng, túi chống nước).

### Nguyên tắc Điều chỉnh Nhịp độ Theo Đối tượng Đoàn

| Đối tượng đoàn | Nhịp độ khuyến nghị | Lưu ý đặc thù khi xếp lịch |
|---|---|---|
| **Gia đình có trẻ nhỏ / Người lớn tuổi** | Chậm - Vừa (1-2 điểm/buổi) | Bắt buộc có 1,5-2 tiếng nghỉ trưa tại khách sạn; ưu tiên xe riêng/taxi, tránh leo dốc dài |
| **Nhóm bạn trẻ / Thích check-in** | Năng động (2-3 điểm/buổi) | Sắp xếp điểm chụp ảnh vào khung giờ sáng sớm (06:30-08:30) hoặc hoàng hôn; tối ưu quán cà phê đẹp |
| **Cặp đôi / Nghỉ dưỡng** | Thư giãn (1 điểm chính/ngày) | Ưu tiên resort/homestay có cảnh quan, bữa tối lãng mạn, spa hoặc trải nghiệm bản địa nhẹ nhàng |
| **Đi công tác kết hợp (Bleisure)** | Linh hoạt buổi tối & 1 ngày cuối | Gom toàn bộ điểm tham quan gần trung tâm hoặc bán kính < 30 phút di chuyển |

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Trình bày gọn gàng, dễ lưu vào điện thoại để mang theo khi đi:

1. **Tổng quan Chuyến đi & Sơ đồ Cụm tuyến** (Tóm tắt điểm đến, giả định, trục tuyến từng ngày).
2. **Lịch trình Chi tiết Từng ngày (Sáng - Trưa - Chiều - Tối)** (kèm thời gian di chuyển ước tính và **Phương án dự phòng thời tiết**).
3. **Bản đồ Ẩm thực & Check-in Địa phương** (các món phải thử + khung giờ vàng).
4. **Bảng Dự toán Chi phí Chi tiết** (5 nhóm khoản mục, bao gồm **10% phát sinh**, quy đổi trên 1 người và cả đoàn).
5. **Checklist Hành lý & Lưu ý Đặt dịch vụ sớm** (những thứ cần đặt trước 2-4 tuần như vé máy bay, phòng view đẹp, vé cáp treo/show diễn).

### Mẹo Tối ưu Chi phí & Trải nghiệm Địa phương
- **Đặt vé & phòng theo nhịp mùa:** Mùa cao điểm (lễ, Tết, hè) nên khóa vé máy bay trước 4-6 tuần; mùa thấp điểm ưu tiên combo vé + phòng hoặc săn giờ bay sáng sớm/tối muộn.
- **Di chuyển nội vùng linh hoạt:** Nhóm 1-2 người đi quãng ngắn nên thuê xe máy; nhóm 4-6 người hoặc có người lớn tuổi nên thuê xe 7 chỗ trọn ngày theo cụm tuyến để tối ưu chi phí trên đầu người.
- **Tránh bẫy du lịch:** Hỏi giá trước khi sử dụng dịch vụ không niêm yết, ưu tiên quán ăn đông người địa phương thay vì khu vực sát cổng điểm tham quan lớn.
- **Quản lý ngân sách tại điểm đến:** Tách riêng khoản tiền mặt lẻ cho ăn vặt/gửi xe/vé nhỏ và giữ quỹ dự phòng 10% trong tài khoản riêng để không bị thâm hụt cuối chuyến.
- **Lưu bản đồ ngoại tuyến:** Tải sẵn Google Maps offline khu vực sắp đến nếu lịch trình có tuyến đèo núi, đảo xa hoặc vùng sóng yếu.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Trước khi hoàn tất, đối chiếu mẫu chuẩn tại [references/templates.md](./references/templates.md) và kiểm tra:

- [ ] **Tối ưu cụm tuyến**: Không xếp hai điểm ở hai đầu ngược hướng nhau trong cùng một buổi.
- [ ] **Nhịp độ thực tế**: Có khoảng nghỉ trưa hợp lý và thời gian đệm di chuyển (15-30 phút giữa các điểm), không nhồi nhét quá tải.
- [ ] **Có phương án dự phòng**: Mỗi ngày ngoài trời đều có phương án B khi gặp mưa/thời tiết xấu.
- [ ] **Dự toán đủ 5 khoản**: Có đầy đủ vé di chuyển, lưu trú, ăn uống, vé tham quan và dòng **dự phòng 10%**, cộng tổng số học chính xác.
- [ ] **Checklist đúng mùa/địa hình**: Hành lý phản ánh đúng đặc thù điểm đến (kem chống nắng/đồ bơi cho biển; áo giữ nhiệt/giày bám cho vùng núi).
- [ ] **Lưu ý giờ đóng/mở cửa**: Các bảo tàng, di tích hoặc chợ đêm có ngày nghỉ định kỳ hoặc giờ hoạt động riêng phải được ghi chú rõ ngay trong lịch trình.
- [ ] **Gợi ý đặt dịch vụ sớm**: Liệt kê các hạng mục nên chốt trước 2-4 tuần (vé máy bay, phòng view đẹp, vé cáp treo/show diễn, thuê xe tự lái dịp lễ).
- [ ] **Tôn trọng văn hóa & an toàn**: Nhắc nhở quy định trang phục tại điểm tâm linh, cảnh báo an toàn thời tiết (sóng lớn, sương mù đèo núi) khi cần thiết.
