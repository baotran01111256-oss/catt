# Tiệm Mèo Mềm

Game 2D tương tác về những chú mèo chủ tiệm giúp khách làm quen với chăm sóc da và trang điểm. Người chơi thao tác trực tiếp trong tiệm: tạo bọt, xoa nhẹ lên mặt, xả nước và nhận phần thưởng; kiến thức xuất hiện ngắn ngay trong lúc chơi.

## Chạy game

```bash
npm install
npm run dev
```

Mở `http://localhost:3000`. Game hỗ trợ thao tác chạm trên điện thoại và chuột trên máy tính.

## Kiểm tra và đóng gói

```bash
npm run check
npm run build
npm run preview
```

Bản production được tạo trong `dist/`.

## Bản chơi dọc hiện tại

- Chọn Bơ, Miso hoặc Mun và đặt tên riêng.
- Linh bước vào tiệm với yêu cầu làm sạch dịu nhẹ.
- Chạm chai để tạo bọt, kéo bọt lên mặt, giữ và xoa qua ba vùng, rồi kéo nước để rửa.
- Có chuyển động nhân vật, hạt sáng, âm thanh tổng hợp, gợi ý trực quan và phần thưởng trong game.
- Không có chuỗi câu hỏi trắc nghiệm, giới hạn thời gian hoặc màn hình thua.

## Công nghệ

- [Phaser 3](https://phaser.io/) cho canvas, animation, input và particle.
- [Vite](https://vitejs.dev/) cho development server và production build.
- Asset WebP có kênh alpha, được tiền xử lý từ các minh họa cùng phong cách.

## Cấu trúc chính

- `src/main.js` — cấu hình game và kích thước theo hướng màn hình.
- `src/scenes/BootScene.js` — tải asset và tạo texture dùng chung.
- `src/scenes/SelectScene.js` — chọn mèo và đặt tên.
- `src/scenes/ShopScene.js` — vòng chơi phục vụ khách.
- `src/art.js` — phông tiệm, nút game và hiệu ứng.
- `src/audio.js` — âm thanh tổng hợp bằng Web Audio.
- `GAME_DESIGN.md` — các quyết định thiết kế và thay đổi sau phản hồi.

Kiến thức trong game là thông tin chung, không thay thế tư vấn cho tình trạng da cụ thể.
