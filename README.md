# Grade Me · Vườn điểm

[Tiếng Việt](#tiếng-việt) · [English](#english)

## Tiếng Việt

Grade Me giúp sinh viên tính điểm môn học, theo dõi GPA qua từng học kỳ và lên kế hoạch cho mục tiêu tốt nghiệp. Bạn có thể nhập điểm hệ 10, chọn điểm hệ 4 hoặc kéo một bông hướng dương vào ô điểm. Trang web chạy ngay trong trình duyệt và không yêu cầu tài khoản.

### Bắt đầu

1. Mở `index.html`. Chọn **EN** ở góc trên để dùng tiếng Anh hoặc **VI** để quay về tiếng Việt.
2. Trong **Tính GPA**, chọn **Đặt lại** để bỏ bảng mẫu, sau đó chọn năm học và học kỳ.
3. Nhập tên môn, tín chỉ và điểm. Nếu đã có kết quả từ các kỳ trước, nhập GPA và số tín chỉ trước kỳ đầu tiên bạn muốn theo dõi.
4. Chọn **Lưu kết quả** rồi **Kỳ tiếp theo**. Mở **Lịch sử** để xem, chỉnh sửa hoặc xóa một kỳ đã lưu.

### Các công cụ

| Bạn muốn làm gì? | Cách thực hiện |
| --- | --- |
| Tính điểm môn học | Trong **Điểm môn học**, nhập điểm và trọng số từng hạng mục. Tổng trọng số phải bằng 100%. Chọn **Thêm vào học kỳ** để chuyển kết quả vào bảng GPA. |
| Tìm điểm cuối kỳ cần đạt | Chọn hạng mục cần tính, nhập điểm các hạng mục còn lại và mục tiêu hệ 10. Mặc định mục tiêu là ngưỡng qua môn D. |
| Tính GPA và xếp loại | Nhập tín chỉ và điểm từng môn. Điểm hệ 10 tự quy đổi sang hệ 4 và điểm chữ. Chạm vào ô hệ 4 để chọn mọi mức, bao gồm F. |
| Đặt mục tiêu tốt nghiệp | Chọn xếp loại hoặc nhập GPA mục tiêu, rồi nhập tổng tín chỉ tính GPA của toàn khóa. Trang web tính số tín chỉ còn lại và điểm trung bình cần đạt. |
| Điều chỉnh cách tính | Mở **Quy đổi & xếp loại** để sửa ngưỡng theo trường và chọn cách tính môn học lại. Các ngưỡng mặc định chỉ để tham khảo. |

### Ví dụ tính điểm

- **Điểm môn học** là tổng các điểm thành phần nhân với trọng số tương ứng. Chuyên cần 8, giữa kỳ 7 và cuối kỳ 9 với trọng số 10%, 30%, 60% cho kết quả **8,30/10**.
- **GPA học kỳ** bằng tổng điểm hệ 4 nhân tín chỉ của từng môn chia cho tổng tín chỉ đã có điểm. Môn chưa chấm được bỏ qua. Điểm F vẫn tính tín chỉ. Trung bình hệ 10 chỉ hiện khi mọi môn đã chấm có điểm hệ 10.
- **GPA tích lũy** gộp điểm và tín chỉ ban đầu với các môn ở những kỳ đã lưu trước kỳ đang xem và kỳ hiện tại. Khi lưu lại cùng năm và học kỳ, bạn cần xác nhận thay thế bản cũ.
- **Mục tiêu tốt nghiệp** dùng công thức `(GPA mục tiêu × tổng tín chỉ − tổng điểm có trọng số hiện tại) / tín chỉ còn lại`. Với GPA 3,00 sau 90/120 tín chỉ, bạn cần trung bình **3,80/4** cho 30 tín chỉ còn lại để đạt 3,20.

Quy đổi và xếp loại dùng điểm làm tròn đến hai chữ số thập phân. Phần dự tính dùng mục tiêu trước khi làm tròn và làm tròn điểm cần đạt lên hai chữ số. Dự tính chưa xét điểm liệt, việc thay điểm trong tương lai hay các điều kiện tốt nghiệp khác.

### Học lại và lịch sử

Các môn trùng tên ở những kỳ khác nhau được xem là cùng môn, không phân biệt chữ hoa, chữ thường hay khoảng trắng thừa. Khi tính tích lũy, bạn có thể lấy điểm hệ 4 cao nhất, lấy lần gần nhất hoặc tính mọi lần học. Mặc định là điểm cao nhất. Nếu bằng điểm, lần gần nhất được ưu tiên.

Dùng tên riêng cho các môn khác nhau. Dữ liệu GPA nhập gộp không đủ để nhận diện từng môn học lại. Với bản lưu cũ chưa có năm học, hãy mở lại, chọn năm rồi lưu để đưa vào GPA tích lũy.

### Dữ liệu và quyền riêng tư

Grade Me dùng `localStorage` của trình duyệt cho bảng điểm đang nhập, lịch sử, mục tiêu, quy tắc chấm điểm, ngôn ngữ và tùy chọn chuyển động. Các điểm thành phần chỉ nằm trên trang đang mở. Hãy chuyển điểm tổng kết vào bảng GPA trước khi tải lại.

Dữ liệu gắn với địa chỉ trang và hồ sơ trình duyệt trên thiết bị. Người dùng chung hồ sơ có thể thấy cùng bảng điểm. Dữ liệu không tự đồng bộ sang thiết bị khác và có thể mất khi xóa dữ liệu trang hoặc đóng phiên ẩn danh.

### Chạy, kiểm thử và triển khai

Trang dùng HTML, CSS và JavaScript thuần. Bạn có thể mở trực tiếp `index.html` để xem nhanh. Để dùng địa chỉ ổn định khi phát triển, chạy một máy chủ tĩnh trong thư mục dự án, ví dụ với Python 3.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Mở [http://127.0.0.1:8000](http://127.0.0.1:8000). Để kiểm thử công thức bằng Node.js, chạy lệnh sau.

```sh
node --test grades.test.js
```

Có thể triển khai lên Vercel dưới dạng trang tĩnh. Dùng thư mục chứa `index.html` làm thư mục gốc và giữ các tệp CSS, JavaScript, WebP cùng cấp. Dự án không cần bước biên dịch, API hay cơ sở dữ liệu. Dùng cùng tên miền khi cập nhật để trình duyệt tiếp tục đọc dữ liệu cũ.

| Tệp | Vai trò |
| --- | --- |
| `index.html`, `style.css` | Bố cục, giao diện và hiệu ứng |
| `app.js` | Tương tác, bảng điểm, cài đặt và lịch sử |
| `grades.js`, `grades.test.js` | Công thức và kiểm thử |
| `i18n.js` | Bản dịch giao diện Việt/Anh |
| `field.webp`, `bloom.webp` | Ảnh cánh đồng và hoa hướng dương |

## English

Grade Me is a bilingual GPA calculator for students. Calculate weighted course grades, track semester and cumulative GPA, and plan a graduation target. No account is required.

### Quick start

1. Open `index.html` and select **EN** in the header. Select **VI** to switch back. The browser remembers your choice.
2. In **GPA Calculator**, select **Reset** to clear the example. Choose the academic year and semester. Enter your starting GPA and credits if you have earlier coursework.
3. Enter credits and a score out of 10 for each course, or drag a sunflower to a grade cell. Tap a grade cell to choose from all grades, including F.
4. Select **Save results** and then **Next semester**. Use **History** to open or delete saved semesters.

### Course grades and graduation planning

- In **Course Grade**, enter component scores and weights totaling 100%. To estimate a missing score, select the component and enter a target out of 10. Select **Add to semester** to transfer the final grade.
- In **Graduation goal**, choose a classification or enter a target GPA and your total GPA-bearing credits. For example, a 3.00 GPA over 90 of 120 credits requires a **3.80 average** over the last 30 credits to reach 3.20.
- In **Grading rules**, adjust conversion and classification thresholds to match your school. Retakes are matched by course name across semesters. You can count the highest grade, the latest attempt or every attempt.

GPA is weighted by credits. F grades count and ungraded courses are skipped. The 10-point average requires original scores for all graded courses. Projections exclude future grade replacements, exam minimums and other graduation requirements.

### Storage and development

Grades, history and preferences stay in this browser profile for this site. They do not sync across devices. Clearing site data can erase them. Transfer the final course grade before reloading, as individual component entries are temporary.

Serve the project folder as a static site or deploy it to Vercel with `index.html` at the root. No build step or backend is required. Run `node --test grades.test.js` to check the formulas.
#   g r a d e - m e  
 