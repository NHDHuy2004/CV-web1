import type { NavLabelKey } from "@/lib/site";

export type Locale = "en" | "vi";

type LocalizedText = Record<Locale, string>;
type LocalizedList = Record<Locale, string[]>;

export const content = {
  skip: { en: "Skip to content", vi: "Chuyển đến nội dung" },

  nav: {
    about: { en: "About", vi: "Giới thiệu" },
    experience: { en: "Experience", vi: "Kinh nghiệm" },
    skills: { en: "Skills", vi: "Kỹ năng" },
    education: { en: "Education", vi: "Học vấn" },
    contact: { en: "Contact", vi: "Liên hệ" },
  } satisfies Record<NavLabelKey, LocalizedText>,

  header: {
    cta: { en: "Let's talk", vi: "Liên hệ" },
    menuOpen: { en: "Open menu", vi: "Mở menu" },
    menuClose: { en: "Close menu", vi: "Đóng menu" },
    languageLabel: { en: "Interface language", vi: "Ngôn ngữ giao diện" },
  },

  hero: {
    eyebrow: {
      en: "Hospitality · Hotel & Restaurant",
      vi: "Khách sạn · Nhà hàng & Dịch vụ",
    },
    greeting: { en: "Hello, I'm", vi: "Xin chào, tôi là" },
    name: { en: "Nguyễn Hồ Đức Huy", vi: "Nguyễn Hồ Đức Huy" },
    role: {
      en: "Hotel Receptionist | Hospitality Professional",
      vi: "Lễ tân khách sạn | Chuyên viên dịch vụ khách sạn",
    },
    intro: {
      en: "A hospitality enthusiast with hands-on experience in customer service, restaurant operations, and hotel environments. I am passionate about delivering professional guest experiences, maintaining service quality, and creating a welcoming atmosphere for every guest.",
      vi: "Một người yêu thích ngành dịch vụ với kinh nghiệm thực tế trong chăm sóc khách hàng, vận hành nhà hàng và môi trường khách sạn. Tôi luôn mong muốn mang đến trải nghiệm chuyên nghiệp cho khách, duy trì chất lượng dịch vụ và tạo không khí thân thiện cho mỗi vị khách.",
    },
    note: {
      en: "I am currently seeking opportunities to grow professionally in the hotel industry, particularly in Front Desk and Night Receptionist positions.",
      vi: "Hiện tôi đang tìm kiếm cơ hội phát triển chuyên môn trong ngành khách sạn, đặc biệt là các vị trí Lễ tân và Lễ tân ca đêm.",
    },
    ctaExperience: { en: "View My Experience", vi: "Xem kinh nghiệm" },
    ctaCv: { en: "Download My CV", vi: "Tải CV của tôi" },
    ctaContact: { en: "Contact Me", vi: "Liên hệ tôi" },
    portraitAlt: {
      en: "Portrait of Nguyen Ho Duc Huy",
      vi: "Ảnh chân dung Nguyễn Hồ Đức Huy",
    },
    sideLabel: {
      en: "Front Desk · Night Reception",
      vi: "Lễ tân · Lễ tân ca đêm",
    },
    availability: {
      en: "Open to opportunities",
      vi: "Sẵn sàng cho cơ hội mới",
    },
    scroll: { en: "Scroll to explore", vi: "Cuộn để khám phá" },
  },

  about: {
    eyebrow: { en: "01 — About me", vi: "01 — Giới thiệu" },
    title: {
      en: "Service, delivered with care.",
      vi: "Dịch vụ, tận tâm trong từng chi tiết.",
    },
    body: {
      en: "I am Nguyen Ho Duc Huy, with hands-on experience in customer service, restaurants and hotels. Through my work, I have developed the skills to communicate with guests, handle situations, coordinate with teammates and adapt to shift-based environments. I value responsibility, dedication and professionalism in everything I do. I want to grow long-term in the hotel industry and keep improving the quality of service I provide.",
      vi: "Tôi là Nguyễn Hồ Đức Huy, một người có kinh nghiệm trong lĩnh vực dịch vụ khách hàng, nhà hàng và khách sạn. Trong quá trình làm việc, tôi đã tích lũy được những kỹ năng cần thiết như giao tiếp với khách hàng, xử lý tình huống, phối hợp làm việc nhóm và thích nghi với môi trường làm việc theo ca. Tôi luôn đề cao tinh thần trách nhiệm, sự tận tâm và thái độ chuyên nghiệp trong công việc. Mong muốn phát triển lâu dài trong lĩnh vực khách sạn và không ngừng nâng cao chất lượng dịch vụ.",
    },
    factsTitle: { en: "At a glance", vi: "Thông tin tóm tắt" },
    facts: {
      fullName: { label: { en: "Full name", vi: "Họ và tên" }, value: { en: "Nguyen Ho Duc Huy", vi: "Nguyễn Hồ Đức Huy" } },
      career: {
        label: { en: "Career field", vi: "Lĩnh vực" },
        value: { en: "Hospitality & Hotel Management", vi: "Dịch vụ khách sạn & Quản trị khách sạn" },
      },
      position: {
        label: { en: "Position", vi: "Vị trí hướng tới" },
        value: { en: "Night Receptionist / Front Desk", vi: "Lễ tân ca đêm / Lễ tân" },
      },
      education: {
        label: { en: "Education", vi: "Học vấn" },
        value: { en: "Da Lat University", vi: "Trường Đại học Đà Lạt" },
      },
      period: {
        label: { en: "Academic period", vi: "Niên khóa" },
        value: { en: "2022 – 2026", vi: "2022 – 2026" },
      },
    },
  },

  experience: {
    eyebrow: { en: "02 — Experience", vi: "02 — Kinh nghiệm" },
    title: {
      en: "Where I learned the craft of service.",
      vi: "Nơi tôi học được cách làm dịch vụ.",
    },
    lead: {
      en: "Hands-on roles across restaurants, hotels and event service — each one shaped the way I welcome and support guests.",
      vi: "Các vị trí thực tế tại nhà hàng, khách sạn và dịch vụ sự kiện — môi trường nào cũng góp phần định hình cách tôi tiếp đón và hỗ trợ khách.",
    },
    items: [
      {
        index: "01",
        organization: { en: "KATINAT DA LAT", vi: "KATINAT ĐÀ LẠT" },
        role: { en: "Staff", vi: "Nhân viên" },
        period: { en: "04/2023 – 04/2025", vi: "04/2023 – 04/2025" },
        duties: {
          en: [
            "Welcome and serve guests.",
            "Recommend menu items and take orders.",
            "Prepare and serve beverages to order.",
            "Maintain product quality and a clean work area.",
            "Coordinate with teammates to keep service running smoothly.",
          ],
          vi: [
            "Tiếp đón và phục vụ khách hàng.",
            "Tư vấn món và ghi nhận order.",
            "Chuẩn bị, pha chế và phục vụ đồ uống theo yêu cầu.",
            "Đảm bảo chất lượng sản phẩm và vệ sinh khu vực làm việc.",
            "Phối hợp với các thành viên trong ca để đảm bảo hoạt động phục vụ diễn ra hiệu quả.",
          ],
        },
      },
      {
        index: "02",
        organization: { en: "MERPLE HOTEL", vi: "KHÁCH SẠN MERPLE" },
        role: { en: "Part-time Staff", vi: "Nhân viên thời vụ" },
        period: { en: "05/2025 – 08/2025", vi: "05/2025 – 08/2025" },
        duties: {
          en: [
            "Support daily hotel operations.",
            "Interact with and serve guests in a hotel setting.",
            "Keep work areas tidy and professional.",
            "Assist with tasks assigned by management.",
            "Adapt to shift work and service requirements.",
          ],
          vi: [
            "Thực hiện các công việc hỗ trợ hoạt động khách sạn.",
            "Tiếp xúc và phục vụ khách hàng trong môi trường khách sạn.",
            "Sắp xếp và giữ gìn khu vực làm việc gọn gàng, chuyên nghiệp.",
            "Hỗ trợ các công việc theo phân công của quản lý.",
            "Thích nghi với môi trường làm việc theo ca và yêu cầu dịch vụ.",
          ],
        },
      },
      {
        index: "03",
        organization: { en: "WEDDING EVENT SERVICE", vi: "PHỤC VỤ TIỆC CƯỚI" },
        role: { en: "Service Staff / Kitchen Assistant", vi: "Nhân viên phục vụ / Phụ bếp" },
        period: { en: "Wedding events", vi: "Các buổi tiệc cưới" },
        duties: {
          en: [
            "Welcome and serve guests at events.",
            "Set up service tools and dining areas.",
            "Coordinate with the service team to keep work on schedule.",
            "Maintain hygiene standards and service quality.",
          ],
          vi: [
            "Tiếp đón và phục vụ khách trong các buổi tiệc.",
            "Sắp xếp, chuẩn bị dụng cụ và không gian phục vụ.",
            "Phối hợp cùng đội ngũ nhân viên để đảm bảo tiến độ công việc.",
            "Đảm bảo tiêu chuẩn vệ sinh và chất lượng phục vụ.",
          ],
        },
      },
    ],
  },

  skills: {
    eyebrow: { en: "03 — Skills", vi: "03 — Kỹ năng" },
    title: {
      en: "The essentials I bring to every shift.",
      vi: "Những điều tôi mang đến trong mỗi ca làm việc.",
    },
    groups: [
      {
        key: "professional",
        title: { en: "Professional Skills", vi: "Kỹ năng chuyên môn" },
        items: {
          en: [
            "Customer Service",
            "Guest Communication",
            "Problem Solving",
            "Teamwork & Collaboration",
            "Time Management",
            "Adaptability to Shift Work",
          ],
          vi: [
            "Chăm sóc khách hàng",
            "Giao tiếp với khách",
            "Giải quyết vấn đề",
            "Làm việc nhóm & Phối hợp",
            "Quản lý thời gian",
            "Thích nghi với công việc theo ca",
          ],
        },
      },
      {
        key: "office",
        title: { en: "Office & Computer Skills", vi: "Kỹ năng văn phòng & máy tính" },
        items: {
          en: [
            "Microsoft Word",
            "Microsoft Excel",
            "Microsoft PowerPoint",
            "Basic Office Administration",
          ],
          vi: [
            "Microsoft Word",
            "Microsoft Excel",
            "Microsoft PowerPoint",
            "Quản lý văn phòng cơ bản",
          ],
        },
      },
      {
        key: "personal",
        title: { en: "Personal Strengths", vi: "Điểm mạnh cá nhân" },
        items: {
          en: [
            "Responsible and Reliable",
            "Quick Learner",
            "Positive Attitude",
            "Flexible Working Schedule",
            "Professional Working Style",
          ],
          vi: [
            "Có trách nhiệm và đáng tin cậy",
            "Học hỏi nhanh",
            "Thái độ tích cực",
            "Linh hoạt về lịch làm việc",
            "Phong cách làm việc chuyên nghiệp",
          ],
        },
      },
    ],
  },

  education: {
    eyebrow: { en: "04 — Education", vi: "04 — Học vấn" },
    title: { en: "Academic foundation.", vi: "Nền tảng học tập." },
    school: { en: "Da Lat University", vi: "Trường Đại học Đà Lạt" },
    schoolNative: { en: "Trường Đại học Đà Lạt", vi: "Trường Đại học Đà Lạt" },
    majorLabel: { en: "Major", vi: "Chuyên ngành" },
    major: { en: "Information Technology", vi: "Công nghệ Thông tin" },
    periodLabel: { en: "Academic period", vi: "Niên khóa" },
    period: { en: "2022 – 2026", vi: "2022 – 2026" },
    locationLabel: { en: "Location", vi: "Địa điểm" },
    location: { en: "Da Lat, Viet Nam", vi: "Đà Lạt, Việt Nam" },
  },

  objective: {
    eyebrow: { en: "05 — Career objective", vi: "05 — Định hướng nghề nghiệp" },
    title: {
      en: "The role I'm looking for.",
      vi: "Vị trí tôi đang hướng tới.",
    },
    body: {
      en: "My career goal is to develop a professional career in the hospitality industry, particularly in hotel front desk operations and night reception services. I aim to continuously improve my communication, customer service, and problem-solving skills while contributing to a positive and memorable guest experience.",
      vi: "Mục tiêu nghề nghiệp của tôi là phát triển sự nghiệp chuyên nghiệp trong ngành khách sạn, đặc biệt trong vận hành quầy lễ tân và dịch vụ lễ tân ca đêm. Tôi mong muốn không ngừng cải thiện kỹ năng giao tiếp, chăm sóc khách hàng và giải quyết vấn đề, đồng thời góp phần mang đến trải nghiệm tích cực và đáng nhớ cho khách.",
    },
    seekingLabel: { en: "Seeking", vi: "Đang tìm kiếm" },
    seekingValue: {
      en: "Front Desk / Night Receptionist",
      vi: "Lễ tân / Lễ tân ca đêm",
    },
    placeLabel: { en: "Industry", vi: "Lĩnh vực" },
    placeValue: { en: "Hospitality & Hotel", vi: "Khách sạn & Dịch vụ" },
  },

  contact: {
    eyebrow: { en: "06 — Contact", vi: "06 — Liên hệ" },
    title: {
      en: "Let's talk about your front desk team.",
      vi: "Hãy cùng trao đổi về đội ngũ lễ tân của bạn.",
    },
    lead: {
      en: "I would welcome the chance to discuss how I can contribute to a professional and welcoming guest experience.",
      vi: "Tôi rất mong có cơ hội trao đổi về cách tôi có thể góp phần tạo nên trải nghiệm khách chuyên nghiệp và thân thiện.",
    },
    nameLabel: { en: "Name", vi: "Họ và tên" },
    name: { en: "Nguyen Ho Duc Huy", vi: "Nguyễn Hồ Đức Huy" },
    phoneLabel: { en: "Phone", vi: "Điện thoại" },
    locationLabel: { en: "Location", vi: "Vị trí" },
    location: { en: "Viet Nam", vi: "Việt Nam" },
    emailLabel: { en: "Email", vi: "Email" },
    websiteLabel: { en: "Personal website", vi: "Website cá nhân" },
    website: { en: "To be added", vi: "Sẽ cập nhật sau" },
    call: { en: "Call me", vi: "Gọi điện" },
    emailCta: { en: "Send email", vi: "Gửi email" },
    cv: { en: "Download CV", vi: "Tải CV PDF" },
    copied: { en: "Copied", vi: "Đã sao chép" },
    copyLabel: { en: "Copy email address", vi: "Sao chép địa chỉ email" },
  },

  footer: {
    role: { en: "Hotel Receptionist · Hospitality Professional", vi: "Lễ tân khách sạn · Chuyên viên dịch vụ" },
    note: { en: "Designed with care for hospitality.", vi: "Thiết kế với sự tận tâm của ngành dịch vụ." },
    backToTop: { en: "Back to top", vi: "Về đầu trang" },
  },
} as const;

export type Content = typeof content;
