# Tiệm Mèo Mềm

Bản chơi thử web của một game thư giãn: người chơi chọn một chú mèo chủ tiệm, giúp vị khách đầu tiên làm quen với skincare và học qua những lựa chọn ngắn, dễ hiểu.

## Chạy game

Không cần cài thư viện.

```bash
npm run dev
```

Sau đó mở `http://localhost:3000`. Có thể mở trực tiếp `index.html`, nhưng nên chạy qua HTTP server để trình duyệt tải asset ổn định.

## Phạm vi bản thử A

- Ba tạo hình mèo, đặt tên riêng và chọn màu điểm nhấn/phụ kiện.
- Ba nhịp hướng dẫn: làm mẫu, cùng làm hoặc tự thử.
- Bài học làm sạch dịu nhẹ với lựa chọn kiến thức và thao tác chạm đơn giản.
- Gợi ý theo yêu cầu, giải thích “Vì sao?”, không giới hạn thời gian và không màn hình thua.
- Tổng kết ngắn cùng ba phần ôn nhanh: dưỡng ẩm, chống nắng và bức tranh tổng quan.
- Lưu cục bộ tạo hình mèo bằng `localStorage`.

## Cấu trúc

- `index.html` — khung trang.
- `styles.css` — giao diện responsive và phong cách minh họa.
- `game.js` — trạng thái, hội thoại, bài học và tương tác.
- `assets/` — nhân vật minh họa.
- `GAME_DESIGN.md` — các quyết định thiết kế đã thống nhất.

Kiến thức trong game là thông tin chung, không thay thế tư vấn cho tình trạng da cụ thể.
