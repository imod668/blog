---
title: "Hướng dẫn tối ưu hiệu năng website với Astro Framework"
description: "Khám phá cách Astro giúp website của bạn đạt điểm 100 Lighthouse nhờ kiến trúc Islands và khả năng loại bỏ JavaScript thừa."
date: 2026-12-02
category: "Lập trình Web"
cover: "images/laptrinhweb.jpg"
cover_alt: "Biểu đồ tốc độ tải trang đạt điểm tối đa của Astro Framework"
---

## Tại sao nên chọn Astro để làm Blog?

**Astro** là một trình tạo trang tĩnh (SSG) hiện đại tập trung tối đa vào tốc độ tải trang và trải nghiệm SEO. Thay vì gửi hàng megabyte JavaScript xuống trình duyệt như các SPA truyền thống, Astro mặc định render toàn bộ trang thành HTML thuần túy.

### Những ưu điểm nổi bật

* **Zero JS mặc định:** Website tải gần như tức thì trên mọi thiết bị.
* **Kiến trúc Islands:** Chỉ kích hoạt JavaScript cho những thành phần thực sự cần tương tác (như thanh tìm kiếm, nút chuyển đổi giao diện).
* **Hỗ trợ đa nền tảng:** Bạn có thể dùng chung component từ React, Vue, Svelte hoặc SolidJS trong cùng một dự án.

## Ví dụ về khối mã (Code Block)

Trong Astro, bạn có thể viết cú pháp kết hợp giữa JavaScript ở phần trên và HTML ở phần dưới:

```astro
---
const postTitle = "Xin chào Astro!";
---
<article>
  <h1>{postTitle}</h1>
  <p>Đây là bài viết đầu tiên được tạo bằng Markdown.</p>
</article>