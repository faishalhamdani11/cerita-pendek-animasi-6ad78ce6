import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = "Setiap malam, Nenek Sari menyalakan lampu minyak di jendela, meski listrik sudah masuk kampung sejak lama. \"Untuk ayahmu,\" katanya, \"kalau dia pulang dari laut, dia harus lihat rumahnya dari jauh.\"\n\nAyah hilang di laut 40 tahun lalu. Tak ada jenazah, tak ada kabar. Hanya perahu kosong yang terdampar dengan sarung ayah masih terlipat rapi.\n\nAku tumbuh, merantau, lupa. Sampai suatu malam badai besar memadamkan listrik sekampung \u2014 dan dari tengah laut yang gelap, hanya satu titik cahaya yang tersisa: lampu di jendela rumah Nenek. Perahu-perahu yang tersesat berlayar mengikutinya pulang. Semuanya selamat.\n\nNenek meninggal tahun berikutnya. Di malam pemakamannya, aku menyalakan lampu itu lagi. Kata orang, untuk siapa? Kubilang: \"Untuk siapa pun yang masih mencari jalan pulang.\"\n\nSampai hari ini, lampu itu tak pernah padam; kini tanganku yang menyalakannya. Setiap kapal yang lewat kampung kami membunyikan klakson sekali \u2014 tanda terima kasih pada cahaya yang tak pernah menyerah menunggu.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
