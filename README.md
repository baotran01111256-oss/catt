# Tiệm Mèo Mềm

Game 2D nhẹ nhàng về những chú mèo chủ tiệm giúp khách làm quen với chăm sóc da và trang điểm. Bản hiện tại là **đoạn vertical slice 25 giây** để duyệt chất lượng hình ảnh và chuyển động trước khi mở rộng buổi chơi.

## Chạy game

```bash
npm install
npm run dev
```

Mở `http://localhost:3000`. Có thể chơi bằng chuột hoặc thao tác chạm.

## Đoạn thử hiện tại

- Nhân vật dựng hoàn toàn bằng **vector/cutout 2D**, các chi và khớp chuyển động riêng; không dùng ảnh AI cho nhân vật.
- Khách bước vào bằng dáng đi có nhịp chân, dừng lại và ngồi xuống ghế.
- Mèo đứng cạnh, dùng tay lấy miếng mút và thao tác trực tiếp lên má khách.
- Camera cận vào bàn trang điểm: gương mặt khách nằm **trong gương**, vẫn thấy vai, bàn tay mèo và dụng cụ.
- Có biểu cảm, chớp mắt, chuyển động đuôi, bọt, ánh sáng và âm thanh tổng hợp.
- Nút `↻` cho phép xem lại đoạn thử.

Đây mới là bản duyệt cảm giác trình diễn, chưa phải buổi chơi đầy đủ 5–10 phút.

## Kiểm tra và đóng gói

```bash
npm run check
npm run assets
npm run build
npm run preview
```

Bản production được tạo trong `dist/`.

## Công nghệ và cấu trúc

- [Phaser 3](https://phaser.io/) cho canvas, animation, camera và particle.
- [Vite](https://vitejs.dev/) cho development server và production build.
- SVG dựng từ `scripts/build-vector-assets.mjs`, cùng nét vẽ, bảng màu và ánh sáng.
- `src/rigs.js` — rig cutout, khớp vai/khuỷu/hông/gối và IK cho tay.
- `src/scenes/SalonScene.js` — đoạn đi, ngồi, lấy đồ, cận gương và thao tác.
- `src/scenes/VectorBootScene.js` — tải texture vector và tạo texture hiệu ứng.
- `src/art.js`, `src/audio.js` — tiện ích hình và âm thanh.
- `GAME_DESIGN.md` — các quyết định thiết kế và thay đổi sau phản hồi.

Kiến thức trong game là thông tin chung, không thay thế tư vấn cho tình trạng da cụ thể.
