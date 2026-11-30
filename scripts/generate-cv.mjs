import { createWriteStream, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import PDFDocument from "pdfkit";

const outputPath = join(process.cwd(), "public", "cv", "Nguyen-Ho-Duc-Huy-CV.pdf");
mkdirSync(dirname(outputPath), { recursive: true });

const NAVY = "#172B3A";
const GOLD = "#C5A46D";
const CHARCOAL = "#30343B";
const LIGHT = "#F4F0E8";

const doc = new PDFDocument({
  size: "A4",
  margin: 48,
  bufferPages: true,
  info: {
    Title: "Nguyen Ho Duc Huy - CV",
    Author: "Nguyen Ho Duc Huy",
    Subject: "Hospitality portfolio CV - Hotel Receptionist / Night Receptionist",
    Keywords: "hospitality, hotel receptionist, night receptionist, front desk, customer service",
  },
});

const stream = createWriteStream(outputPath);
doc.pipe(stream);

const pageWidth = doc.page.width;
const margin = 48;
const contentWidth = pageWidth - margin * 2;

function rule(y, color = GOLD, width = 0.7) {
  doc.save().moveTo(margin, y).lineTo(pageWidth - margin, y).lineWidth(width).strokeColor(color).stroke().restore();
}

function ensureSpace(height) {
  if (doc.y + height > doc.page.height - 64) doc.addPage();
}

function section(title) {
  doc.x = margin;
  ensureSpace(80);
  doc.moveDown(0.45);
  doc.font("Helvetica-Bold").fontSize(9.5).fillColor(GOLD).text(title.toUpperCase(), { characterSpacing: 1 });
  rule(doc.y + 5);
  doc.moveDown(0.4);
}

function bullet(text) {
  ensureSpace(26);
  doc
    .font("Helvetica")
    .fontSize(8.9)
    .fillColor(CHARCOAL)
    .text(`- ${text}`, margin + 10, doc.y, { width: contentWidth - 10, lineGap: 1 });
}

// Header
doc.font("Helvetica-Bold").fontSize(23).fillColor(NAVY).text("NGUYEN HO DUC HUY", { characterSpacing: 1.2 });
doc.font("Helvetica").fontSize(10).fillColor(GOLD).text("Hotel Receptionist | Hospitality Professional", { characterSpacing: 0.4 });
doc.moveDown(0.5);
doc.font("Helvetica").fontSize(9).fillColor(CHARCOAL).text(
  "Phone: 0947910052    |    Email: nhdhuy1109@gmail.com    |    Location: Viet Nam",
);
rule(doc.y + 7, NAVY, 1.2);
doc.moveDown(0.5);

// Profile
section("Profile");
doc.font("Helvetica").fontSize(9.5).fillColor(CHARCOAL).text(
  "Hospitality professional with hands-on experience in customer service, restaurant operations and hotel environments. Passionate about delivering professional guest experiences, maintaining service quality and creating a welcoming atmosphere for every guest. Currently seeking Front Desk and Night Receptionist opportunities.",
  { lineGap: 3 },
);

// Experience
section("Experience");
const jobs = [
  {
    title: "KATINAT DA LAT - Staff",
    period: "04/2023 - 04/2025",
    duties: [
      "Welcome and serve guests.",
      "Recommend menu items and take orders.",
      "Prepare and serve beverages to order.",
      "Maintain product quality and a clean work area.",
      "Coordinate with teammates to keep service running smoothly.",
    ],
  },
  {
    title: "MERPLE HOTEL - Part-time Staff",
    period: "05/2025 - 08/2025",
    duties: [
      "Support daily hotel operations.",
      "Interact with and serve guests in a hotel setting.",
      "Keep work areas tidy and professional.",
      "Assist with tasks assigned by management.",
      "Adapt to shift work and service requirements.",
    ],
  },
  {
    title: "WEDDING EVENT SERVICE - Service Staff / Kitchen Assistant",
    period: "Wedding events",
    duties: [
      "Welcome and serve guests at events.",
      "Set up service tools and dining areas.",
      "Coordinate with the service team to keep work on schedule.",
      "Maintain hygiene standards and service quality.",
    ],
  },
];

for (const job of jobs) {
  ensureSpace(96);
  doc.font("Helvetica-Bold").fontSize(10).fillColor(NAVY).text(job.title);
  doc.font("Helvetica").fontSize(8.6).fillColor(GOLD).text(job.period);
  doc.moveDown(0.25);
  job.duties.forEach(bullet);
  doc.moveDown(0.2);
}

// Skills
section("Skills");
const skillGroups = [
  {
    title: "Professional Skills",
    items: [
      "Customer Service",
      "Guest Communication",
      "Problem Solving",
      "Teamwork & Collaboration",
      "Time Management",
      "Adaptability to Shift Work",
    ],
  },
  {
    title: "Office & Computer Skills",
    items: [
      "Microsoft Word",
      "Microsoft Excel",
      "Microsoft PowerPoint",
      "Basic Office Administration",
    ],
  },
  {
    title: "Personal Strengths",
    items: [
      "Responsible and Reliable",
      "Quick Learner",
      "Positive Attitude",
      "Flexible Working Schedule",
      "Professional Working Style",
    ],
  },
];

const gap = 18;
const columnWidth = (contentWidth - gap * 2) / 3;
const skillsTop = doc.y;
skillGroups.forEach((group, index) => {
  const x = margin + index * (columnWidth + gap);
  doc.font("Helvetica-Bold").fontSize(9).fillColor(NAVY).text(group.title, x, skillsTop, { width: columnWidth });
  let y = skillsTop + 18;
  group.items.forEach((item) => {
    const textHeight = doc.font("Helvetica").fontSize(8.2).fillColor(CHARCOAL).heightOfString(item, {
      width: columnWidth - 10,
      lineGap: 1,
    });
    ensureSpace(y - doc.y + textHeight + 8);
    doc.font("Helvetica").fontSize(8.2).fillColor(CHARCOAL).text(`- ${item}`, x, y, {
      width: columnWidth,
      lineGap: 1,
    });
    y += textHeight + 7;
  });
});
doc.x = margin;
doc.y = Math.max(doc.y, skillsTop + 132);

// Education
section("Education");
doc.font("Helvetica-Bold").fontSize(10).fillColor(NAVY).text("Da Lat University");
doc.font("Helvetica").fontSize(9).fillColor(CHARCOAL).text("Information Technology | 2022 - 2026");
doc.fontSize(8.6).fillColor("#8A8F96").text("Truong Dai hoc Da Lat, Da Lat, Viet Nam");

// Career objective
section("Career Objective");
doc.font("Helvetica").fontSize(9.5).fillColor(CHARCOAL).text(
  "My career goal is to develop a professional career in the hospitality industry, particularly in hotel front desk operations and night reception services. I aim to continuously improve my communication, customer service, and problem-solving skills while contributing to a positive and memorable guest experience.",
  { lineGap: 3 },
);

// Footers
const range = doc.bufferedPageRange();
for (let pageIndex = range.start; pageIndex < range.start + range.count; pageIndex += 1) {
  doc.switchToPage(pageIndex);
  doc.save();
  doc.moveTo(margin, doc.page.height - 68).lineTo(pageWidth - margin, doc.page.height - 68).lineWidth(0.5).strokeColor(LIGHT).stroke();
  doc.font("Helvetica").fontSize(7.5).fillColor("#9AA0A6").text("Nguyen Ho Duc Huy - Hospitality CV", margin, doc.page.height - 60, {
    width: contentWidth / 2,
    align: "left",
  });
  doc.font("Helvetica").fontSize(7.5).fillColor("#9AA0A6").text(
    `Page ${pageIndex - range.start + 1} of ${range.count}`,
    pageWidth - margin - contentWidth / 2,
    doc.page.height - 60,
    { width: contentWidth / 2, align: "right" },
  );
  doc.restore();
}

doc.end();
stream.on("finish", () => {
  console.log(`Generated ${outputPath}`);
});
