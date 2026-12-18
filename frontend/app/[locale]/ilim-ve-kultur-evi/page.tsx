"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import {
  BookOpen,
  Palette,
  Users,
  Coffee,
  CalendarClock,
  Landmark,
  ChevronRight,
  ChevronLeft,
  Images,
  X,
  Maximize2,
  Play,
  Film,
} from "lucide-react";

// Utility function to check if a source is a video
const isVideo = (src: string) => /\.(mp4|webm|ogg|mov)$/i.test(src);

// First 5 entries power the Hero and 4 Pillars (keep these as images).
// Replace/append the remaining paths with your actual image and .mp4 video filenames in /public.
const ALL_IMAGES = [
  "/du1.jpeg",
  "/du2.jpeg",
  "/du3n.jpeg",
  "/du4.jpeg",
  "/du5.jpeg",
  "/du10.mp4",
  "/du11.mp4",
  "/du12.mp4",
  "/du13.mp4",
  "/du14.jpeg",
  "/du15.jpeg",
  "/du16.jpeg",
  "/du17.jpeg",
  ...Array.from({ length: 4 }, (_, i) => `/du${i + 6}.jpeg`),
];

export default function DarulUlumPage() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [showAllGrid, setShowAllGrid] = useState(false);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const nextImage = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % ALL_IMAGES.length
    );
  }, []);

  const prevImage = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + ALL_IMAGES.length) % ALL_IMAGES.length
    );
  }, []);

  // Keyboard navigation for Lightbox (Arrow keys + Escape)
  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") prevImage();
    };

    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "auto";
    };
  }, [lightboxIndex, closeLightbox, nextImage, prevImage]);

  // Show 8 preview items (starting after the first 5 hero/pillar images if enough exist)
  const previewStart = ALL_IMAGES.length >= 13 ? 5 : 0;
  const bentoImages = showAllGrid
    ? ALL_IMAGES
    : ALL_IMAGES.slice(previewStart, previewStart + 8);
  const remainingCount = Math.max(0, ALL_IMAGES.length - bentoImages.length);

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen">
      
      {/* 1. HERO SECTION */}
      <section className="relative bg-slate-900 text-white overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-20"></div>
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-blue-600/20 blur-3xl rounded-full"></div>
        
        <div className="container mx-auto px-4 py-20 lg:py-28 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800 text-amber-400 text-sm font-semibold tracking-wide mb-6 border border-slate-700">
                <Landmark className="w-4 h-4" />
                <span>YENİ BİR KÜLTÜR HAVZASI</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold tracking-tight leading-tight mb-6">
                Dâru’l-Ulûm
              </h1>
              <p className="text-slate-300 text-lg md:text-xl leading-relaxed text-justify mb-8">
                Şehrimizin kalbinde, tarihin ve geleceğin kesişim noktasında yükselen Dâru’l-Ulûm, sadece geçmişin bir hatırası değil; ilmin, sanatın ve toplumsal hayatın yeniden harmanlandığı yaşayan bir kültür havzası olarak kapılarını açıyor.
              </p>
              <p className="text-slate-400 text-md leading-relaxed text-justify">
                Üniversitemizin tüm fakültelerinden gençleri ve şehir halkımızın her bir ferdini aynı çatı altında buluşturmayı hedefleyen merkezimiz, medeniyetimizin köklü mirasını modern bir vizyonla geleceğe taşımak için yola çıkıyor.
              </p>
            </div>

            <div
              onClick={() => setLightboxIndex(0)}
              className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-2xl shadow-black/50 border border-slate-700/50 group cursor-pointer"
            >
              <Image 
                src={ALL_IMAGES[0]} 
                alt="Dâru'l-Ulûm Merkezi" 
                fill 
                className="object-cover transition-transform duration-1000 group-hover:scale-105" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-4 right-4 bg-slate-900/80 backdrop-blur-md text-white text-xs px-3 py-2 rounded-xl flex items-center gap-2 border border-slate-700 opacity-90 group-hover:opacity-100 transition-opacity">
                <Images className="w-4 h-4 text-amber-400" />
                <span>{ALL_IMAGES.length} Medyayı İncele</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. PILLARS OF DARU'L-ULUM (Alternating Layout) */}
      <section className="py-20 lg:py-28 container mx-auto px-4 max-w-7xl">
        <div className="space-y-24">

          {/* PILLAR 1: İlim */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div
              onClick={() => setLightboxIndex(1)}
              className="order-2 lg:order-1 relative aspect-[4/3] rounded-3xl overflow-hidden bg-slate-200 dark:bg-slate-800 shadow-xl group cursor-pointer"
            >
              <Image src={ALL_IMAGES[1]} alt="İlmî Meclisler" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div className="order-1 lg:order-2 lg:pl-10">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center mb-6 text-blue-600 dark:text-blue-400">
                <BookOpen className="w-6 h-6" />
              </div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white font-serif mb-6">İlmî Meclisler ve Eğitim Halkaları</h2>
              <p className="text-slate-600 dark:text-slate-400 text-lg mb-6 text-justify">
                Zamanı aşan bir geleneğin izinde, zihni ve kalbi besleyen ilim meclislerimizi yeniden canlandırıyoruz. Merkezimiz bünyesinde düzenli olarak gerçekleştirilecek olan;
              </p>
              <ul className="space-y-4 text-slate-700 dark:text-slate-300 text-justify">
                <li className="flex items-start gap-3">
                  <ChevronRight className="w-5 h-5 text-amber-500 shrink-0 mt-1" />
                  <div><strong>Temel İslam Bilimleri Meclisleri:</strong> Tefsir, Fıkıh, Hadis ve Kelam ilimleri başta olmak üzere, medeniyetimizin köklü bilgi mirasından beslenen derinlikli okuma ve müzakere halkaları oluşturuyoruz.</div>
                </li>
                <li className="flex items-start gap-3">
                  <ChevronRight className="w-5 h-5 text-amber-500 shrink-0 mt-1" />
                  <div><strong>Tarih ve Düşünce Meclisleri:</strong> Geçmişin rehberliğinde bugünü anlamlandırmak adına medeniyet, kültür ve düşünce tarihi üzerine ufuk açıcı dersler ve oturumlar düzenliyoruz.</div>
                </li>
                <li className="flex items-start gap-3">
                  <ChevronRight className="w-5 h-5 text-amber-500 shrink-0 mt-1" />
                  <div><strong>Akademik Seminerler:</strong> Farklı disiplinlerden araştırmacı ve akademisyenleri ağırlayarak büyük konferans salonlarının mesafeli havasından uzak; üniversite gençliğimizi ve şehir halkımızı yüz yüze, göz temasının ve samimi bir diyaloğun kurulduğu butik oturumlarda bir araya getiriyoruz.</div>
                </li>
              </ul>
            </div>
          </div>

          {/* PILLAR 2: Sanat */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="lg:pr-10">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-2xl flex items-center justify-center mb-6 text-purple-600 dark:text-purple-400">
                <Palette className="w-6 h-6" />
              </div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white font-serif mb-6">Kültür, Sanat ve Edebiyat Atölyeleri</h2>
              <p className="text-slate-600 dark:text-slate-400 text-lg mb-6 text-justify">
                Estetiği ve kelamın gücünü hayatın merkezine alıyoruz. Sadece teorik eğitimle yetinmiyor, medeniyetimizin estetik mirasını atölyelerimize taşıyoruz:
              </p>
              <ul className="space-y-4 text-slate-700 dark:text-slate-300 text-justify">
                <li className="flex items-start gap-3">
                  <ChevronRight className="w-5 h-5 text-purple-500 shrink-0 mt-1" />
                  <div><strong>Geleneksel İslam Sanatları:</strong> Alanında uzman eğitmenler ve kurumsal iş birlikleri rehberliğinde düzenlenecek hat, tezhip ve ebru atölyeleriyle, estetik mirasımızı genç kuşaklarla buluşturuyoruz.</div>
                </li>
                <li className="flex items-start gap-3">
                  <ChevronRight className="w-5 h-5 text-purple-500 shrink-0 mt-1" />
                  <div><strong>Edebiyat ve Söyleşi:</strong> Ruhumuzu dinlendiren edebi okumalar, metin tahlilleri ve derinlikli söyleşilerle kelimelerin dünyasında buluşuyoruz.</div>
                </li>
              </ul>
            </div>
            <div
              onClick={() => setLightboxIndex(2)}
              className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-slate-200 dark:bg-slate-800 shadow-xl group cursor-pointer"
            >
              <Image src={ALL_IMAGES[2]} alt="Sanat Atölyeleri" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
          </div>

          {/* PILLAR 3: Toplum */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div
              onClick={() => setLightboxIndex(3)}
              className="order-2 lg:order-1 relative aspect-[4/3] rounded-3xl overflow-hidden bg-slate-200 dark:bg-slate-800 shadow-xl group cursor-pointer"
            >
              <Image src={ALL_IMAGES[3]} alt="Yaşayan Mekan" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div className="order-1 lg:order-2 lg:pl-10">
              <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-2xl flex items-center justify-center mb-6 text-emerald-600 dark:text-emerald-400">
                <Users className="w-6 h-6" />
              </div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white font-serif mb-6">Yaşayan Mekan: Gençlik ve Toplum</h2>
              <p className="text-slate-600 dark:text-slate-400 text-lg mb-6 text-justify">
                Bu çatı, üniversitemizin sadece tek bir bölümüne değil, tüm öğrencilerine ve şehir halkına aittir. Gençliğin enerjisini ve toplumun tecrübesini burada bir araya getiriyoruz:
              </p>
              <ul className="space-y-4 text-slate-700 dark:text-slate-300 text-justify">
                <li className="flex items-start gap-3">
                  <ChevronRight className="w-5 h-5 text-emerald-500 shrink-0 mt-1" />
                  <div><strong>Öğrenci Kulüpleri Etkinlik Alanı:</strong> Üniversitemiz kulüplerinin fikirlerini projeye dönüştürebileceği, özgürce faaliyet ve atölye çalışması yürütebileceği canlı bir platform sunuyoruz.</div>
                </li>
                <li className="flex items-start gap-3">
                  <ChevronRight className="w-5 h-5 text-emerald-500 shrink-0 mt-1" />
                  <div><strong>Esnek ve Kapsayıcı Planlama:</strong> Toplumun tüm kesimlerinin huzurla istifade edebilmesi adına, hanımlara ve beylere özel dönemsel ve esnek zamanlı programlar organize ediyoruz.</div>
                </li>
              </ul>
            </div>
          </div>

          {/* PILLAR 4: Sosyal */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="lg:pr-10">
              <div className="w-12 h-12 bg-rose-100 dark:bg-rose-900/30 rounded-2xl flex items-center justify-center mb-6 text-rose-600 dark:text-rose-400">
                <Coffee className="w-6 h-6" />
              </div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white font-serif mb-6">Zihin ve Gönül Dünyanıza Hizmet Eden Sosyal Alanlar</h2>
              <p className="text-slate-600 dark:text-slate-400 text-lg mb-6 text-justify">
                Koşturmacanın ortasında dingin bir soluklanma, odaklanma ve sıcak bir hasbihal ortamı arayan herkes için kapımız hep açık:
              </p>
              <ul className="space-y-4 text-slate-700 dark:text-slate-300 text-justify">
                <li className="flex items-start gap-3">
                  <ChevronRight className="w-5 h-5 text-rose-500 shrink-0 mt-1" />
                  <div><strong>Kütüphane ve Okuma Salonu:</strong> Araştırmalarınızı yapabileceğiniz, kitabınızı alıp derinleşebileceğiniz sessiz, nitelikli ve huzurlu çalışma alanları.</div>
                </li>
                <li className="flex items-start gap-3">
                  <ChevronRight className="w-5 h-5 text-rose-500 shrink-0 mt-1" />
                  <div><strong>Sıcak Bir İkram, Samimi Bir Hasbihal:</strong> Gün boyu eksik olmayan çay servisimiz ve öğle saatlerinde gönülleri ısıtacak geleneksel çorba ikramımız ile burada bir aile sıcaklığı inşa ediyoruz.</div>
                </li>
              </ul>
            </div>
            <div
              onClick={() => setLightboxIndex(4)}
              className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-slate-200 dark:bg-slate-800 shadow-xl group cursor-pointer"
            >
              <Image src={ALL_IMAGES[4]} alt="Sosyal Alanlar" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
          </div>

        </div>
      </section>

      {/* 3. BENTO PHOTO & VIDEO GALLERY SECTION */}
      <section className="pb-20 lg:pb-28 container mx-auto px-4 max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 text-xs font-bold uppercase tracking-wider mb-3">
              <Images className="w-3.5 h-3.5" />
              <span>Fotoğraf ve Video Galerisi</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white font-serif">
              Dâru’l-Ulûm’dan Kareler
            </h2>
          </div>
          <div className="flex items-center gap-3">
            {ALL_IMAGES.length > 8 && (
              <button
                onClick={() => setShowAllGrid(!showAllGrid)}
                className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-sm font-medium transition-colors"
              >
                {showAllGrid
                  ? "Özeti Göster (8)"
                  : `Tümünü Sayfada Aç (${ALL_IMAGES.length})`}
              </button>
            )}
            <button
              onClick={() => setLightboxIndex(0)}
              className="px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-800 text-white hover:bg-slate-800 dark:hover:bg-slate-700 text-sm font-medium transition-colors flex items-center gap-2"
            >
              <Maximize2 className="w-4 h-4 text-amber-400" />
              <span>Tam Ekran Galeri</span>
            </button>
          </div>
        </div>

        {/* Responsive Bento Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px] md:auto-rows-[240px]">
          {bentoImages.map((src, idx) => {
            const actualIndex = showAllGrid ? idx : idx + previewStart;
            const isLastPreviewTile =
              !showAllGrid &&
              idx === bentoImages.length - 1 &&
              remainingCount > 0;

            const spanClasses =
              !showAllGrid && (idx === 0 || idx === 5)
                ? "col-span-2 row-span-2"
                : "col-span-1 row-span-1";

            return (
              <div
                key={`${src}-${actualIndex}`}
                onClick={() => setLightboxIndex(actualIndex)}
                className={`relative rounded-2xl overflow-hidden bg-slate-200 dark:bg-slate-800 group cursor-pointer shadow-md ${spanClasses}`}
              >
                {isVideo(src) ? (
                  <>
                    <video
                      src={`${src}#t=0.1`}
                      muted
                      playsInline
                      preload="metadata"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-sm text-amber-400 text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1.5 border border-slate-700/60">
                      <Film className="w-3.5 h-3.5" />
                      <span>Video</span>
                    </div>
                    {!isLastPreviewTile && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors">
                        <div className="w-12 h-12 rounded-full bg-amber-500/90 text-slate-950 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                          <Play className="w-5 h-5 fill-current ml-0.5" />
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <>
                    <Image
                      src={src}
                      alt={`Dâru'l-Ulûm Görsel ${actualIndex + 1}`}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                      <Maximize2 className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity drop-shadow-md" />
                    </div>
                  </>
                )}

                {/* "+X Tüm Medyayı Gör" Overlay on the 8th tile */}
                {isLastPreviewTile && (
                  <div className="absolute inset-0 bg-slate-900/75 backdrop-blur-sm flex flex-col items-center justify-center text-white p-4 text-center transition-colors group-hover:bg-slate-900/85">
                    <span className="text-3xl font-bold text-amber-400 mb-1">
                      +{remainingCount}
                    </span>
                    <span className="text-sm font-medium text-slate-200">
                      Tüm Medyayı Gör
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. IMPORTANT NOTE BANNER */}
      <section className="container mx-auto px-4 max-w-5xl pb-20">
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden border border-slate-700">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <CalendarClock className="w-48 h-48 text-white" />
          </div>
          
          <div className="relative z-10">
            <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
              <span className="bg-amber-500 text-slate-900 text-xs px-3 py-1 rounded-full uppercase tracking-wider font-bold">Önemli Not</span>
              Randevu ve Planlama
            </h3>
            <p className="text-slate-300 text-lg leading-relaxed text-justify max-w-3xl">
              Merkezimiz bünyesindeki kütüphane, çalışma salonları ve kontenjanlı atölye çalışmalarından tüm katılımcılarımızın en verimli ve konforlu şekilde istifade edebilmesi adına, hizmetlerimiz online randevu sistemi üzerinden yürütülecektir. Faaliyet takvimi ve randevu işlemleriyle ilgili detaylar çok yakında dijital platformlarımız üzerinden ilan edilecektir.
            </p>
          </div>
        </div>
      </section>

      {/* 5. FULLSCREEN LIGHTBOX MODAL */}
      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-md flex flex-col justify-between p-4 md:p-6">
          {/* Top Bar */}
          <div className="flex items-center justify-between text-white max-w-7xl mx-auto w-full">
            <div className="text-sm font-medium text-slate-300">
              <span className="text-amber-400 font-bold">
                {lightboxIndex + 1}
              </span>{" "}
              / {ALL_IMAGES.length} — Dâru’l-Ulûm
            </div>
            <button
              onClick={closeLightbox}
              className="p-2 rounded-full bg-slate-800/80 hover:bg-slate-700 text-white transition-colors"
              aria-label="Kapat"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Main Viewer & Prev/Next Controls */}
          <div className="relative flex-1 flex items-center justify-center my-4 max-w-6xl mx-auto w-full overflow-hidden">
            <button
              onClick={prevImage}
              className="absolute left-2 md:left-4 z-10 p-3 rounded-full bg-slate-900/80 hover:bg-amber-500 hover:text-slate-950 text-white border border-slate-700 transition-colors shadow-lg"
              aria-label="Önceki"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div className="relative w-full h-full max-h-[70vh] flex items-center justify-center">
              {isVideo(ALL_IMAGES[lightboxIndex]) ? (
                <video
                  key={ALL_IMAGES[lightboxIndex]}
                  src={ALL_IMAGES[lightboxIndex]}
                  controls
                  autoPlay
                  playsInline
                  className="max-w-full max-h-[70vh] rounded-xl shadow-2xl outline-none"
                />
              ) : (
                <Image
                  src={ALL_IMAGES[lightboxIndex]}
                  alt={`Dâru'l-Ulûm Görsel ${lightboxIndex + 1}`}
                  fill
                  className="object-contain"
                />
              )}
            </div>

            <button
              onClick={nextImage}
              className="absolute right-2 md:right-4 z-10 p-3 rounded-full bg-slate-900/80 hover:bg-amber-500 hover:text-slate-950 text-white border border-slate-700 transition-colors shadow-lg"
              aria-label="Sonraki"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Bottom Thumbnail Strip */}
          <div className="max-w-5xl mx-auto w-full overflow-x-auto pb-2">
            <div className="flex items-center gap-2 min-w-max px-2">
              {ALL_IMAGES.map((thumb, idx) => (
                <button
                  key={`${thumb}-${idx}`}
                  onClick={() => setLightboxIndex(idx)}
                  className={`relative w-16 h-12 rounded-lg overflow-hidden border-2 transition-all shrink-0 ${
                    lightboxIndex === idx
                      ? "border-amber-400 scale-105 opacity-100"
                      : "border-transparent opacity-50 hover:opacity-80"
                  }`}
                >
                  {isVideo(thumb) ? (
                    <div className="w-full h-full bg-slate-800 flex items-center justify-center text-amber-400">
                      <Play className="w-4 h-4 fill-current" />
                    </div>
                  ) : (
                    <Image
                      src={thumb}
                      alt={`Küçük Görsel ${idx + 1}`}
                      fill
                      className="object-cover"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}