# AWS SAA — Ôn đúng trọng tâm

Ứng dụng React + Vite dùng dữ liệu tĩnh trong `src/data/questions.json`. Không cần backend. Giao diện và mã tương tác của file gốc được giữ trong `src/original-markup.html` và `src/original-app.js` để bảo toàn các chức năng; đây là bước chuyển tiếp, chưa phải chuyển toàn bộ giao diện sang các component React.

## Chạy trên máy

Cần Node.js 20.19 trở lên hoặc 22.12 trở lên.

```sh
npm install
npm run dev
```

Mở địa chỉ Vite hiển thị trong terminal. Chạy `npm run build` để kiểm tra bản phát hành, và `npm run preview` để xem bản build.

## Đưa lên Vercel

Đưa thư mục dự án lên một repository Git, sau đó import repository vào Vercel. Chọn framework **Vite** nếu chưa được tự nhận diện; lệnh build là `npm run build`, thư mục đầu ra là `dist`. Không cần biến môi trường.

Tiến độ và bài thi được lưu trong trình duyệt của từng thiết bị, không tự đồng bộ. Dữ liệu JSON nằm trong mã nguồn công khai của trang đã triển khai; thay đổi dữ liệu cần build và deploy lại. Đường dẫn PDF gốc trong trang trỏ tới thư viện ChatGPT cá nhân và có thể yêu cầu đăng nhập/quyền truy cập.

Trong bài thi, chọn đủ đáp án rồi bấm “Kiểm tra đáp án” để xem đúng/sai theo PDF và phần giải thích; bấm “Câu tiếp” để chuyển câu. Có thể tạm dừng và tiếp tục trên cùng trình duyệt. Các câu có ghi chú sai lệch vẫn được chấm theo PDF và hiển thị cảnh báo. `src/data/explanations.json` có phân tích riêng cho đủ **1.019 câu, 4.212 phương án có trong dữ liệu nguồn**: giải thích kỹ phương án phù hợp và lý do cơ bản cho từng phương án còn lại. Những câu thiếu hình, thiếu lựa chọn, lỗi thời hoặc mơ hồ được nêu giới hạn dữ kiện ngay trong lời giải; không suy đoán nội dung ảnh bị thiếu hoặc coi đáp án PDF là đáp án chính thức của AWS.

Chạy `npm run verify:explanations` để kiểm tra đủ ID và phương án của toàn bộ ngân hàng. Các file `explanations-*.json` là bản làm việc theo nhóm; `node scripts/assemble-explanations.cjs` hợp nhất chúng vào file JSON mà ứng dụng sử dụng. Việc kiểm tra cấu trúc không thay thế việc đối chiếu tính đúng của nội dung với tài liệu AWS.

Có 16 đề cố định trong `src/data/exam-sets.json`, mỗi đề 65 câu. Đề 1–15 gồm 975 câu không trùng; đề 16 có 44 câu còn lại và 21 câu lặp. Các đề cân đối theo 9 chủ đề của dữ liệu gốc, **chưa** được phân loại theo bốn domain AWS SAA-C03; không coi tỷ trọng của đề là tỷ trọng AWS. Chỉ bài hiện tại hoặc kết quả gần nhất được lưu ở từng trình duyệt. Chạy `npm test` để kiểm tra số lượng, tính duy nhất và độ bao phủ. Không tạo lại file bộ đề sau khi triển khai nếu muốn giữ nguyên nội dung của mỗi số đề.

Tài liệu tham khảo cho các phân tích đầu tiên: [S3 Transfer Acceleration](https://docs.aws.amazon.com/AmazonS3/latest/userguide/transfer-acceleration-getting-started.html), [multipart upload](https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html), [Athena và JSON](https://docs.aws.amazon.com/athena/latest/ug/querying-JSON.html), [bucket policy và PrincipalOrgID](https://docs.aws.amazon.com/AmazonS3/latest/userguide/example-bucket-policies.html) và [S3 gateway endpoint](https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-s3.html).
