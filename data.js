// ====== DỮ LIỆU PORTFOLIO – VIE.DUNX (73 videos) ======
// Đổi MEDIA_BASE thành link Cloudflare R2 nếu host riêng trên R2
const MEDIA_BASE = "previews/";
const DRIVE_ROOT = "https://drive.google.com/drive/folders/1-frlSR-Twu3CNrCz5rX75B7rBPPez9Em";
const folder = (id) => "https://drive.google.com/drive/folders/" + id;

// Mỗi video: [tiêu đề, Google Drive ID (bấm xem full có tiếng), file preview 10s, tỉ lệ ("v" | "h" | "w" = ultra-wide LED), optional custom aspect-ratio]
// Mỗi video TikTok: [tiêu đề, TikTok ID, lượt xem]
const PROJECTS = {
  fashion: {
    num: "03",
    title: "Thời trang",
    sub: "Lookbook, BST, giày dép và reels thời trang — tách riêng từng thương hiệu.",
    tabs: [
      {
        name: "UPYO", more: folder("18lL3wFFqJZmL8fFsXCCPrIGlIAMtbfAf"),
        desc: "Video sản phẩm giày cho UPYO – nhịp dựng nhanh, làm nổi bật form dáng và chất liệu.",
        tags: ["Giày dép", "Product reels", "Quay & dựng"],
        videos: [
          ["UPYO · 01", "14x_hNQU1jYd42nDgnceTxQT47uErsFi4", "upyo-01.mp4", "v"],
          ["UPYO · 02", "1fYRJgwXmZdDHiIKphDlfTFxMzEj2QszR", "upyo-02.mp4", "v"],
          ["UPYO · 03", "1lKCWr-nTQRXepCL4OnDWwnDit7w1QDfQ", "upyo-03.mp4", "v"],
          ["UPYO · 04", "1nzK2W7FaIE7wJPV3079J2jYYqxpTcL1K", "upyo-04.mp4", "v"],
          ["UPYO · 08", "1sT7cxD4lK0nIoCj5XMWnSyEcW3SzN_-4", "upyo-05.mp4", "v"],
          ["UPYO · C9338", "1aLXH_PYppG1TgrpXlSHhzu8YiMOV2ywY", "upyo-06.mp4", "v"],
          ["UPYO · 2 (3)", "1DprNxA6VyXWIleMlAXY7iT3Wq1Zh6wL8", "upyo-07.mp4", "v"],
          ["UPYO · 04 (New)", "1vJIFZWO3vHm1begHma03JN1Ccc8Z7XVY", "upyo-08.mp4", "v"],
        ],
      },
      {
        name: "Tùng Moscow", more: folder("1z57h8NJbrJNd8KSguUOkWXGOn-RrKMoI"),
        desc: "Chuỗi video thời trang & giày da thương hiệu Tùng Moscow.",
        tags: ["Giày da", "Fashion reels"],
        videos: [
          ["Tùng Moscow · 07", "1oyu6lYGIReDcuQ9o4l2RCFiSeZaKyefu", "tung-01.mp4", "v"],
          ["Tùng Moscow · C9624", "1BYhBTaM6Sh_A1DSm4RgGSjgbs7eg3lO0", "tung-02.mp4", "v"],
          ["Tùng Moscow · C9687", "1bH2_q8dooJ6f0Hd5SpsQgrg4LvF_mx-z", "tung-08.mp4", "v"],
          ["Tùng Moscow · C9761", "1Mr3JGygy3qFSulnXGDPQp6u-Yb9Al2gI", "tung-03.mp4", "v"],
          ["Tùng Moscow · C9784", "1msevmNrwDAZmXpCTbVo88rvvjtumjvc2", "tung-04.mp4", "v"],
          ["Tùng Moscow · C9860", "15T-tfOmSKwaQ8SmqB5gKfiFwahO9rYTM", "tung-05.mp4", "v"],
          ["Tùng Moscow · C9900", "1FMogiBigtnRhVkeidkBaKVrOHYfcYyJp", "tung-06.mp4", "v"],
          ["Tùng Moscow · C9936", "1VjTafZrp_841VtSCOHv4AcwMEXONmMqk", "tung-07.mp4", "v"],
        ],
      },
      {
        name: "Sonibee", more: folder("1CcxJC5F7G0mxxfeCprKFkGGUzI3YHOVV"),
        desc: "Video sản phẩm giày dép thương hiệu Sonibee.",
        tags: ["Giày dép", "Reels"],
        videos: [
          ["Sonibee · 02", "1vUwY_s__y4-DFwlTJQ08FJL06qEF0v1-", "sonibee-01.mp4", "v"],
          ["Sonibee · 04", "1DZLNXi5H8RdfgfiVW6KQ1SpX1uwyiCZ8", "sonibee-02.mp4", "v"],
          ["Sonibee · 1031", "1lEumOd1zEbx9P8_b8UqvGFfAwthAGYLv", "sonibee-03.mp4", "v"],
          ["Sonibee · 1031 (1)", "1_VPnIhf0hlvq38xkteeq0kkjt_ro82Fp", "sonibee-04.mp4", "v"],
        ],
      },
      {
        name: "Jealous House", more: folder("1b2v3UlQJ86NrMjlBBiTx5R5KpFsil9fz"),
        desc: "Chuỗi fashion reels cho thương hiệu Jealous House.",
        tags: ["Fashion film", "Reels"],
        videos: [
          ["Jealous House · 01", "1PvYd1meDg7eaKyDjcs751HGNfQnKNdfn", "jealous-01.mp4", "v"],
          ["Jealous House · 02", "1Qh2Bl62sNkcacbYtHyb2WTMbKQ7ul_Xk", "jealous-02.mp4", "v"],
          ["Jealous House · 03", "1RQzxKX_OxaAmqdRx1wVGu7WIZpvvpEd6", "jealous-03.mp4", "v"],
          ["Jealous House · 04", "1cjOxZ9bS1FKWdYymXqcAH1IYijged2Pc", "jealous-04.mp4", "v"],
        ],
      },
      {
        name: "Luisa Signature", more: folder("1cXwrMfUkffdvzO0hV_wzTRYDMTlMIS6K"),
        desc: "Lookbook, BTS và video tổng hợp BST thương hiệu Luisa Signature.",
        tags: ["Luisa Signature", "Lookbook", "BTS"],
        videos: [
          ["Luisa Signature · 01", "15NoIAwnb2E7N5NwZ3oNKjoV5fx4L_N2f", "luisa-01.mp4", "v"],
          ["Luisa Signature · 02", "1tIrsC7SAWAWlAeuGi8CTTHEleCoMmm9q", "luisa-02.mp4", "v"],
          ["Luisa Signature · BTS", "1dt5_YHnkoEv3475Tf-zSrxEOBl0vzV_c", "luisa-03.mp4", "v"],
          ["Luisa Signature · Tổng", "1mmPg2CaXrsFikQQQ6pR1iIE8JHtXi4pp", "luisa-04.mp4", "v"],
        ],
      },
      {
        name: "Áo dài Thủy Tiên", more: folder("1hKeslRhQvusaL7t_6vbi965A4leKfa0n"),
        desc: "Video lookbook và BST cho thương hiệu Áo dài Thủy Tiên.",
        tags: ["Áo dài", "Lookbook"],
        videos: [
          ["Áo dài Thủy Tiên · 03", "10HpuVK9nIKP6H4EXucXFo61WUevAWrj-", "aodai-01.mp4", "v"],
          ["Áo dài Thủy Tiên · 04", "1wsXD06o9wzc5FysjCu5BZxLQO3J_Qdqd", "aodai-02.mp4", "v"],
          ["Áo dài Thủy Tiên · 4a", "1ihqCVBE090I8UumSaqPT06dHqbVkiX56", "aodai-03.mp4", "v"],
          ["Áo dài Thủy Tiên · 05", "1_0nL_VmxI99mHuPSLN6ElWhqFlnxDHcn", "aodai-04.mp4", "v"],
        ],
      },
      {
        name: "Fashion Reels", more: folder("1m0qVsihdGD4ZwUrUNo0SngFeidZQY6uW"),
        desc: "Reels thời trang chọn lọc.",
        tags: ["Fashion", "Reels"],
        videos: [
          ["Fashion · Reels 5.8", "1gfAQDP9LAEnHI-al7dcUrQ4r3ytALy05", "fashion-01.mp4", "v"],
        ],
      },
    ],
  },

  bds: {
    num: "04",
    title: "Bất động sản & Kiến trúc",
    sub: "Video dự án bất động sản, hook quảng cáo, motion graphic và phim thực tế thi công biệt thự.",
    tabs: [
      {
        name: "Bất động sản · Nội thất", more: folder("17FHFJMp0CrOkSW4q8h_f22pA86lSU8-9"),
        desc: "Dự án Sun Urban City, Rox Living, BĐS Bình Phước và phim thực tế thi công biệt thự Artviet.",
        tags: ["Bất động sản", "Nội thất – Kiến trúc", "Artviet"],
        videos: [
          ["Sun Urban City · Hook 2", "1kDoV0ZAj2gq3X8oBWBMZVTh4RWfGbF5E", "bds-01.mp4", "v"],
          ["BĐS Bình Phước", "1pNZmtgj2XHY4RBqxk5eQi5vEQ971FFEZ", "bds-02.mp4", "v"],
          ["Rox Living · Demo Take 1", "1NX8err8qkEfD2fYIc77vHs4CQt2iEkNv", "bds-03.mp4", "v"],
          ["Rox Living · Demo Take 2", "1uf01FtnjLVildXiV_9A3yrOn_XyS61Sl", "bds-04.mp4", "v"],
          ["Artviet · Biệt thự Bắc Giang P1", "15uUIlpLRBOCVCIY4lGfiPop-O0OG_p-n", "arch-01.mp4", "h"],
          ["Artviet · Biệt thự Bắc Giang P2", "1SFWVrvzlE5ovzBIABjb-vyndRw2Tz9ZJ", "arch-02.mp4", "h"],
        ],
      },
    ],
  },

  tech: {
    num: "05",
    title: "Đồ công nghệ",
    sub: "Video performance ads, reels sản phẩm công nghệ & phụ kiện chạy đa thị trường (US · UK · AU).",
    tabs: [
      {
        name: "Journey Official · Ads", more: folder("1ZksXqLDAHqKHDgCdY9_x1sxfLLt50r0E"),
        desc: "Fulltime Media & Leader Media tại JourneyOfficial.US (2022–2024). Sản xuất video ads phụ kiện công nghệ thị trường quốc tế.",
        tags: ["Ads US/UK/AU", "Performance", "Leader media"],
        videos: [
          ["3in1 160 · AU", "1CyXzzLC-E2uwmds4AogKHIZAQyxFWdfq", "jads-01.mp4", "v"],
          ["DM 15 · US", "1kq-JOPKZbcGyfB6U918ne5GrrOSko5wf", "jads-02.mp4", "v"],
          ["DM 18 · US", "1mnM25qwdolqLvDRt1q0evobQ6TnA4Llo", "jads-03.mp4", "v"],
          ["Journey · Reels 206", "1lT8EOvIsJ6zUyLiqkWXe-inMCnxK_Nbl", "jads-04.mp4", "v"],
        ],
      },
      {
        name: "Journey Official · Reels", more: folder("1RWHfCS15PwO82BojHBnmwHO9v2I6uoZF"),
        desc: "Chuỗi reels giới thiệu sản phẩm cho Journey Official.",
        tags: ["Product reels", "Journey Official"],
        videos: [
          ["Journey · Reels 15.6", "1YlUmlrZsnZYAXlCfBMUyUdDvaARDhKgo", "jreels-01.mp4", "v"],
          ["Journey · Reels 309", "1FjIku4ab0EiXj57irpO5tNBJsEZA5BnX", "jreels-02.mp4", "v"],
          ["Journey · Reels 2210", "1XIM5OVY4-F0pbdhEI0LeY-FhTcaNvQgE", "jreels-03.mp4", "v"],
          ["Journey · Reels 2310-2", "18zMxyKpMGSEbW0rpC3FVgxOS8N7NOr4m", "jreels-04.mp4", "v"],
        ],
      },
      {
        name: "Alti Lift · Teaser & Trailer", more: folder("1kg7j7TBrrOyoYH5VlqB2I3vRtDjE8p4h"),
        desc: "Video sản phẩm Alti Lift, teaser và trailer ra mắt phụ kiện công nghệ.",
        tags: ["Alti Lift", "Teaser", "Trailer"],
        videos: [
          ["Alti Lift", "1F-lOqnf9stDimzCNPKcpKOG7V_0Y_IOK", "tech-01.mp4", "v"],
          ["Tech · Teaser", "1VgP44pyHZ8jkpt-vU8muyzuGVHXyi04w", "tech-02.mp4", "v"],
          ["Tech · Trailer", "1nfsQnGX2cHaLi2cm04_1UmuwRkrzsL5M", "tech-03.mp4", "v"],
        ],
      },
      {
        name: "Tai nghe", more: folder("1KrLKEaZcOeAJmoL47h6Pm52s33JM21F9"),
        desc: "Chuỗi video sản phẩm tai nghe – nhấn mạnh thiết kế, chất âm và hiệu ứng dựng.",
        tags: ["Tai nghe", "Product reels"],
        videos: [
          ["Tai nghe · 01", "1laOoXr6f8RZ0aUKD32JcqeKVLixP3U2r", "tainghe-01.mp4", "v"],
          ["Tai nghe · 02", "1-2MCaoOPdpKF8gOMuQJpURazYtlNuJU9", "tainghe-02.mp4", "v"],
          ["Tai nghe · 03", "1hyVvg8YUgtC6ULQSv713Jwq8wjnrml3n", "tainghe-03.mp4", "v"],
          ["Tai nghe · 04", "1j74MUVi8p-PizpdSP1rBHu_TkymJDNvw", "tainghe-04.mp4", "v"],
        ],
      },
    ],
  },

  xe: {
    num: "06",
    title: "Ô tô – Xe máy",
    sub: "Sản xuất video cho Xanh SM Platform và VFX, transformer transition cho ô tô – xe máy.",
    tabs: [
      {
        name: "Xanh SM · Green SM Platform", tiktok: true, handle: "greensm.platform",
        more: "https://www.tiktok.com/@greensm.platform",
        desc: "Kênh TikTok @greensm.platform (31.4K followers · 226.6K likes). Chuỗi video triệu view cho Xanh SM Platform & VinFast.",
        tags: ["Xanh SM", "2.3M top view", "VinFast", "TikTok"],
        videos: [
          ["May là còn chốt được khách", "7606929745347136789", "2.3M", "xanhsm-01.jpg?v=2"],
          ["Sở hữu Herio Green từ 389K/ngày", "7631131116291886357", "2.1M", "xanhsm-02.jpg?v=2"],
          ["Ngày hội Tân niên tậu xế", "7608145318416502037", "1.3M", "xanhsm-03.jpg?v=2"],
          ["Chính sách Mua xe 0 đồng", "7614819496041254164", "1.2M", "xanhsm-04.jpg?v=2"],
        ],
      },
      {
        name: "Video VFX xe", more: folder("1lgRMGYtFDw1LGM6uSBbk6no9rNue-TtS"),
        desc: "Tuyển tập video dựng hiệu ứng ô tô – xe máy.",
        tags: ["VFX", "Transition", "Sound design"],
        videos: [
          ["Car VFX · C3945", "1VQCw6qbUzmQ2L5T7ZGm8ZogOV95zrwz2", "xe-01.mp4", "v"],
          ["Car VFX · Final 1", "1XT1OWfwI3hLqACz3qr7-0YWeaKXSSnGq", "xe-02.mp4", "v"],
          ["Car VFX · Reels 6", "1ESH7MLHEv5sn3nhl4HnkRp7QmUxuLGlX", "xe-03.mp4", "v"],
        ],
      },
    ],
  },

  commercial: {
    num: "07",
    title: "Commercial",
    sub: "TVC ngắn và video thương mại cho nhãn hàng gia dụng, fitness và doanh nghiệp.",
    tabs: [
      {
        name: "Commercial", more: folder("1fQAi_sFZSgND8XD-0mQ105SINOuoudQl"),
        desc: "Quay dựng TVC ngắn & video quảng bá thương hiệu: SSG, Welly Fitness, Mboschoro, An Hưng Ngói Lợp.",
        tags: ["Commercial", "TVC", "Brand film"],
        videos: [
          ["SSG Final", "1_82POS2eYNDXrT5SsC7xqURMNbCAZU2y", "comm-03.mp4?v=4", "h"],
          ["Welly Fitness", "1kYFFeEdaQJGZr30Z0SwJXyxwgN1DNzOR", "comm-04.mp4", "h"],
          ["Mboschoro", "1R3Uq8Z4FxpQu8ygFZ5-f_HoGrBfQL_5g", "comm-05.mp4?v=3", "h"],
          ["An Hưng · Ngói Lợp", "1Id_ZPMKSODqK3pHrSx3hgK7qkAOMok6b", "comm-06.mp4", "h"],
        ],
      },
    ],
  },

  motion: {
    num: "08",
    title: "Motion AE",
    sub: "Visual màn LED sân khấu concert, sự kiện lớn và tranh chuyển động 2.5D trên After Effects.",
    tabs: [
      {
        name: "Visual LED", more: folder("1Mm6K23czK2M18Cc_GOwZ5m_9CoYZejyp"),
        desc: "Visual LED mapping, loop & transition cho Techcombank YEP, Y Concert, Giai Điệu Tổ Quốc, Vũ Trụ Cò Bay.",
        tags: ["After Effects", "LED mapping", "Concert visual"],
        videos: [
          ["Techcombank YEP · Giấc mơ có thật", "1pxzFpbJMw10UiDYXSWreC3r816jYg5nD", "led-01.mp4?v=2", "w", "960/180"],
          ["Y Concert · Chiếc khăn piêu", "1TUlLXZNlewntNtwllAOCOOmR6XKYJ6j2", "led-02.mp4", "w", "960/210"],
          ["Giai Điệu Tổ Quốc · LED chính", "1aNFXMgESj9jUe8_eU0NV1QdkKSd_oWPR", "led-03.mp4", "w", "960/215"],
          ["Tích Tịch Tình Tang · Loop 2", "1qLIWzt92zdA3WBX7DX2oRTRPZdUABmgI", "led-04.mp4?v=4", "w", "960/252"],
        ],
      },
      {
        name: "Tranh motion", more: folder("1F-z_gjEimcV7J9_SIohkkoXeyy81Cbxz"),
        desc: "Tách lớp và làm chuyển động 2.5D cho tranh danh hoạ Lê Phổ.",
        tags: ["2.5D motion", "After Effects", "Art"],
        videos: [
          ["Món quà từ mẹ – Lê Phổ", "1jGAwxNvjvLylnRN332x8Z1R8aCYk8CrS", "art-01.mp4?v=4", "v", "3/4"],
          ["Quý bà và con vẹt – Lê Phổ", "1WV7BqbtHgZeffxxH3owZpqeUC3lps8Ib", "art-02.mp4?v=3", "v", "4/5"],
        ],
      },
    ],
  },

  beauty: {
    num: "09",
    title: "Thẩm mỹ",
    sub: "Video quảng cáo & nội dung thương hiệu cho phòng khám và thẩm mỹ viện.",
    tabs: [
      {
        name: "Thẩm mỹ", more: folder("18Yzg4u1gJsOdb9gstIyMr4Tgn3Pmudxq"),
        desc: "Video cho phòng khám & thẩm mỹ viện: Dr. Xuân Đào, Lena by Lemanic.",
        tags: ["Thẩm mỹ", "Clinic", "Reels"],
        videos: [
          ["Thẩm mỹ · KB 11", "15qwAUUtQ8StP8BxVjwAxxvhQqfc4ga_V", "beauty-01.mp4", "v", "4/5"],
          ["Thẩm mỹ · KB 13", "1rqq4EsvtZyz-mFBt6x1fyCHSbsou9kdl", "beauty-02.mp4", "v", "4/5"],
          ["Thẩm mỹ · Lives 295", "1pGTgYFfSd5h8s2pCSIJR364dUP9nusBS", "beauty-03.mp4", "v", "4/5"],
          ["Thẩm mỹ · Outro", "1ycxUgOdtiFVkWWOpwengUrT-G3ZPaLJ4", "beauty-04.mp4", "v", "4/5"],
        ],
      },
    ],
  },

  education: {
    num: "10",
    title: "Giáo dục & Sự kiện",
    sub: "Highlight sự kiện và video thương hiệu cho lĩnh vực giáo dục.",
    tabs: [
      {
        name: "Giáo dục & Sự kiện", more: folder("1lv-ATRivVrFQjJx-X8blt0EAy1dPRFPz"),
        desc: "Highlight sự kiện & video thương hiệu giáo dục: ADELA, Time School.",
        tags: ["Event highlight", "Education"],
        videos: [
          ["ADELA · Kết nối 2024", "1jYPt1J6kFObP_JlUZORWJUUAV-IjWaWK", "edu-01.mp4", "h"],
          ["Time School", "13mA5Yf1oRy_y8V2rUu9JREZWorHwqhJA", "edu-02.mp4?v=2", "h"],
          ["Giáo dục · 0106", "18aSL6FeVDsDMwxLFnJzLuHI04x9PmCst", "edu-03.mp4", "v"],
          ["Giáo dục · C2354", "1tHiZofrM2nrjy1txoWPN6Lde159PHM9V", "edu-04.mp4", "v"],
        ],
      },
    ],
  },

  branding: {
    num: "02",
    title: "Personal Branding",
    sub: "Kênh TikTok cá nhân @visualism_vie — chia sẻ timeline Before–After, tutorial hiệu ứng và VFX xe.",
    tabs: [
      {
        name: "TikTok @visualism_vie", tiktok: true,
        more: "https://www.tiktok.com/@visualism_vie",
        desc: "2.3K followers · 15.7K likes · 410K+ lượt xem. Nơi chia sẻ hậu trường dựng, breakdown timeline và hiệu ứng VFX.",
        tags: ["410K+ views", "BMW X3", "Honda CB300", "VFX"],
        videos: [
          ["Tutorial hiệu ứng xe Pt.1", "7345094956786224404", "69.8K", "tt-01.jpg"],
          ["Timeline Before – After", "7342496495217822997", "62.9K", "tt-02.jpg"],
          ["Honda CB300 transformer", "7346229828653157639", "62.7K", "tt-03.jpg"],
          ["BMW X3 xDrive30i VFX", "7431546548288245008", "55.2K", "tt-04.jpg"],
        ],
      },
    ],
  },
};
