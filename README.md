# Portfolio · Vũ Việt Dũng (VIỆT DŨNG)

Trang web portfolio cá nhân của **Vũ Việt Dũng** — Videographer · Motion 2D · VFX (Hà Nội).
Gồm 11 mục cuộn dọc, giao diện Editorial Monochrome + nền lụa lỏng tối + kính mờ, 75+ video preview 10 giây tự chạy không tiếng (load tuần tự khi cuộn) và bấm vào mở bản đầy đủ có tiếng trên Google Drive / TikTok.

## Cấu trúc thư mục
- `index.html` — Cấu trúc 11 mục, intro đếm ngược 03–01, topbar, menu mobile, phần Giới thiệu, Kinh nghiệm (2020–2026), Software/AI Tools/Gear và Liên hệ.
- `style.css` — Giao diện tối, nền `bg-silk.jpg`, khung kính mờ (`glass-sheet`), lưới video tự nhận tỉ lệ dọc/ngang/LED panorama, responsive mobile (`Menu ▾`).
- `data.js` — Toàn bộ dữ liệu dự án, thứ tự nhóm, tên video, Google Drive file ID (bản full có tiếng), file preview 10s trong `previews/`, và các video TikTok.
- `app.js` — Render các mục dự án, hàng đợi load video tuần tự khi cuộn (`IntersectionObserver`), modal xem video full, thanh điều hướng & menu mobile.
- `previews/` — Toàn bộ clip preview `.mp4` (cắt 10s, tắt tiếng, H.264 `faststart`, tổng ~46 MB) và 8 ảnh thumbnail TikTok gốc (`tt-01..04.jpg`, `xanhsm-01..04.jpg`).
- `dung.jpg` — Ảnh chân dung.
- `bg-silk.jpg` — Ảnh nền lụa lỏng đơn sắc.
- `vietdung-title.png` — Ảnh tiêu đề `việt dũng` (PNG trong suốt).
- `contact-title.png` — Ảnh tiêu đề `cùng làm những dự án đẹp nhé.` (PNG trong suốt).

## Thứ tự 11 mục hiện tại
1. **01 · Giới thiệu & Kinh nghiệm** (2020–2026 · Software · AI Tools · Gear · Học vấn)
2. **02 · Personal Branding** (TikTok `@visualism_vie` — 4 video nổi bật)
   — *Dải phân cách `CLIENT WORK · 03 — 10`* —
3. **03 · Thời trang** (UPYO 8 · Tùng Moscow 8 · Sonibee 4 · Jealous House 4 · Luisa Signature 4 · Áo dài Thủy Tiên 4 · Fashion Reels 1)
4. **04 · Bất động sản & Kiến trúc** (4 BĐS dọc + 2 Artviet ngang)
5. **05 · Đồ công nghệ** (Journey Ads 4 · Journey Reels 4 · Alti Lift & Teaser/Trailer 3 · Tai nghe 4)
6. **06 · Ô tô – Xe máy** (Xanh SM `@greensm.platform` 4 · Video VFX xe 3)
7. **07 · Commercial** (4 TVC ngang: SSG Final · Welly Fitness · Mboschoro · An Hưng Ngói Lợp)
8. **08 · Motion AE** (Visual LED panorama 4 · Tranh motion Lê Phổ 2)
9. **09 · Thẩm mỹ** (4 video 4:5)
10. **10 · Giáo dục & Sự kiện** (2 ngang + 2 dọc)
11. **11 · Liên hệ** (Zalo `https://zalo.me/0969538997`, Email, Facebook, Instagram, TikTok, Google Drive)

## Nguồn media gốc
- Thư mục video gốc trên máy: `D:\PORTFOLIO\video`
- Thư mục Google Drive công khai: `https://drive.google.com/drive/folders/1-frlSR-Twu3CNrCz5rX75B7rBPPez9Em`

## Cách chạy xem thử trên máy
Mở PowerShell trong thư mục này và chạy:
```powershell
python -m http.server 8765
```
Sau đó mở trình duyệt tại `http://localhost:8765/`.

## Cách đưa lên mạng miễn phí (GitHub Pages — 0đ)
Toàn bộ thư mục chỉ ~50 MB (file nặng nhất < 2 MB), đủ nhẹ để đẩy thẳng lên GitHub Pages:
1. Tạo repository tên `<username>.github.io` (Public) trên GitHub.
2. Upload toàn bộ file trong thư mục này vào nhánh `main`.
3. Vào **Settings → Pages → Source: main / root** → chờ 1 phút là có link `https://<username>.github.io`.
*(Nếu sau này muốn tách thư mục `previews/` sang Cloudflare R2, chỉ cần đổi duy nhất dòng `const MEDIA_BASE = "previews/";` ở đầu file `data.js`.)*
