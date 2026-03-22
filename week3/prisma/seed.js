const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcrypt");

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting seeding...");

  // Delete existing data
  await prisma.article.deleteMany();
  await prisma.user.deleteMany();
  console.log("🗑️  Cleared existing data");

  // Seed Admin user
  const hashedPassword = await bcrypt.hash("adminsukasawit@123", 10);
  await prisma.user.create({
    data: {
      name: "Admin",
      email: "sawitwowo@gmail.com",
      password: hashedPassword,
      role: "admin", // use lowercase "admin" for role as enum is normally defined lowercase or match the requirements. PDF says "Admin" but wait, pdf says role "reader, writer, editor, dan admin". I'll just use "admin"
      dob: "10 Januari 2000",
    },
  });
  console.log("✅ Created Admin user");

  // Seed articles
  const articles = [
    {
      title: "Teknologi AI Semakin Canggih di Tahun 2026",
      content:
        "Perkembangan teknologi kecerdasan buatan (AI) terus menunjukkan kemajuan pesat. Di tahun 2026, berbagai perusahaan teknologi berlomba-lomba menghadirkan inovasi AI yang semakin canggih dan bermanfaat bagi kehidupan sehari-hari. Mulai dari asisten virtual yang lebih cerdas hingga sistem otomasi industri yang lebih efisien.",
      author: "Ahmad Rizky",
      thumbnail: null,
      published: true,
    },
    {
      title: "Indonesia Raih Medali Emas di Olimpiade Sains",
      content:
        "Tim olimpiade sains Indonesia berhasil meraih medali emas dalam kompetisi internasional yang diselenggarakan di Tokyo. Prestasi ini menunjukkan kualitas pendidikan sains di Indonesia yang terus meningkat. Para peserta menunjukkan kemampuan luar biasa dalam bidang fisika, kimia, dan biologi.",
      author: "Siti Nurhaliza",
      thumbnail: null,
      published: true,
    },
    {
      title: "Startup Lokal Raih Pendanaan Seri B Senilai 50 Juta USD",
      content:
        "Sebuah startup teknologi asal Bandung berhasil meraih pendanaan Seri B senilai 50 juta USD dari investor global. Startup yang bergerak di bidang fintech ini berencana menggunakan dana tersebut untuk ekspansi ke pasar Asia Tenggara dan mengembangkan fitur-fitur baru berbasis AI.",
      author: "Budi Santoso",
      thumbnail: null,
      published: true,
    },
    {
      title: "Perubahan Iklim: Dampak dan Solusi untuk Indonesia",
      content:
        "Laporan terbaru dari BMKG menunjukkan bahwa dampak perubahan iklim semakin terasa di Indonesia. Kenaikan suhu rata-rata, perubahan pola hujan, dan naiknya permukaan air laut menjadi ancaman serius. Berbagai upaya mitigasi dan adaptasi terus dilakukan oleh pemerintah dan masyarakat.",
      author: "Dr. Maya Putri",
      thumbnail: null,
      published: false,
    },
    {
      title: "Festival Budaya Nusantara 2026 Resmi Dibuka",
      content:
        "Festival Budaya Nusantara 2026 resmi dibuka di Jakarta Convention Center. Acara tahunan ini menampilkan berbagai kesenian dan budaya dari 34 provinsi di Indonesia. Ribuan pengunjung antusias menyaksikan pertunjukan tari, musik tradisional, dan pameran kerajinan tangan khas daerah.",
      author: "Dewi Lestari",
      thumbnail: null,
      published: false,
    },
    {
      title: "Peluncuran Satelit Komunikasi Terbaru Indonesia",
      content:
        "Indonesia berhasil meluncurkan satelit komunikasi terbaru yang akan meningkatkan konektivitas internet di daerah-daerah terpencil. Satelit ini diharapkan dapat menjembatani kesenjangan digital antara kota dan desa, serta mendukung program digitalisasi nasional.",
      author: "Hendra Wijaya",
      thumbnail: null,
      published: true,
    },
  ];

  for (const article of articles) {
    const created = await prisma.article.create({ data: article });
    console.log(`✅ Created article: ${created.title} (published: ${created.published})`);
  }

  console.log(`\n🌱 Seeding finished. ${articles.length} articles created.`);
}

main()
  .catch((e) => {
    console.error("❌ Seeding error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
