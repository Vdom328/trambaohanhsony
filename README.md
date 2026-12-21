# Sửa Tivi Tại Nhà Minh Nhật — Website (`trambaohanhsony.com`)

Website giới thiệu dịch vụ sửa chữa tivi Sony & Smart TV tận nhà khu vực Hà Nội của Công ty Minh Nhật.

## Cấu trúc dự án
- `index.html`: Nội dung trang đích (tra cứu lỗi nhanh, bảng giá tham khảo, quy trình 4 bước, khu vực phục vụ Hà Nội, form gửi yêu cầu qua Messenger).
- `config.js`: **Nơi cập nhật duy nhất** cho số Hotline, Zalo, Địa chỉ, Email, link Fanpage/Messenger.
- `styles.css`, `app.js`: Giao diện responsive và tương tác tra cứu lỗi / tạo tin nhắn nhanh.
- `assets/`: Ảnh logo đại diện, ảnh kỹ thuật viên, ảnh đo mạch và ảnh tivi 4K.
- `CNAME`: Cấu hình tên miền tùy chỉnh `trambaohanhsony.com` cho GitHub Pages.
- `wrangler.jsonc`: Cấu hình sẵn nếu muốn chuyển sang deploy Cloudflare Workers Static Assets (`npx wrangler login` rồi `npx wrangler deploy`).

## Trỏ DNS trên Tenten về GitHub Pages (`trambaohanhsony.com`)
Tại trang quản trị DNS Tenten của tên miền `trambaohanhsony.com`, xóa bản ghi `A` cũ (`103.18.6.109`) và thêm các bản ghi sau:

| Host / Tên | Loại (Type) | Giá trị (Value) |
|---|---|---|
| `@` | `A` | `185.199.108.153` |
| `@` | `A` | `185.199.109.153` |
| `@` | `A` | `185.199.110.153` |
| `@` | `A` | `185.199.111.153` |
| `www` | `CNAME` | `vdom328.github.io` |

Sau khi DNS cập nhật (thường 5–30 phút), vào **GitHub → Settings → Pages** bật **Enforce HTTPS** để cấp chứng chỉ SSL miễn phí tự động cho `https://trambaohanhsony.com`.
