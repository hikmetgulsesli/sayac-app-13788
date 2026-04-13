// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Sayaç Uygulaması PRD
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Add onClick/onChange handlers to interactive elements
// 4. Replace placeholder data with props/state

import { useState } from "react";

interface SayacUygulamasiPrdProps {}

export function SayacUygulamasiPrd(props: SayacUygulamasiPrdProps) {
  return (
    <>
      # Sayaç Uygulaması - PRD
      
      ## Proje Özeti
      Basit ve minimalist bir sayaç uygulaması. Kullanıcılar sayacı artırabilir, azaltabilir ve sıfırlayabilir. Tek sayfalık, hızlı ve kullanıcı dostu bir deneyim.
      
      ## Hedef Platform
      - Web (React 18 + Vite + Tailwind CSS)
      - Modern tarayıcı desteği (Chrome, Firefox, Safari, Edge)
      - Responsive tasarım (mobil ve masaüstü uyumlu)
      
      ## Fonksiyonel Gereksinimler
      
      ### Temel Özellikler
      1. **Sayaç Görüntüleme**
         - Büyük, okunaklı sayı görünümü
         - Negatif sayılar desteklenir
         - Varsayılan başlangıç değeri: 0
      
      2. **Artır Butonu (+)**
         - Her tıklamada sayacı 1 artırır
         - Hover ve aktif durum animasyonları
         - Erişilebilirlik: klavye desteği (Enter/Space)
      
      3. **Azalt Butonu (-)**
         - Her tıklamada sayacı 1 azaltır
         - Negatif değerlere inebilir
         - Hover ve aktif durum animasyonları
         - Erişilebilirlik: klavye desteği (Enter/Space)
      
      4. **Sıfırla Butonu**
         - Sayacı 0 değerine döndürür
         - Onay gerektirmez (basit uygulama)
         - Hover ve aktif durum animasyonları
         - Erişilebilirlik: klavye desteği (Enter/Space)
      
      ### Kullanıcı Deneyimi
      - Anlık geri bildirim (buton tıklamaları)
      - Yumuşak geçiş animasyonları
      - Klavye navigasyonu desteği
      - Dokunmatik cihazlar için optimize edilmiş buton boyutları (min 44px)
      
      ## Teknik Gereksinimler
      
      ### Teknoloji Yığını
      - **Framework:** React 18
      - **Build Tool:** Vite
      - **Styling:** Tailwind CSS
      - **State Management:** React useState (yerel durum)
      - **TypeScript:** Opsiyonel, tercih edilir
      
      ### Performans Gereksinimleri
      - İlk yükleme süresi < 1 saniye
      - Buton yanıt süresi < 100ms
      - Lighthouse performans skoru > 90
      
      ### Erişilebilirlik (a11y)
      - ARIA etiketleri
      - Klavye navigasyonu
      - Yüksek kontrast renkler
      - Ekran okuyucu uyumlu
      
      ## UI/UX Gereksinimleri
      
      ### Renk Paleti (Kullanıcı Talebi: Modern Dark Tema)
      - **Arka Plan:** Koyu gri/Siyah (#111827)
      - **Birincil Renk:** Mavi (#3b82f6) - Artır butonu
      - **İkincil Renk:** Kırmızı (#ef4444) - Azalt butonu
      - **Nötr Renk:** Gri (#4b5563) - Sıfırla butonu
      - **Metin:** Beyaz/Açık Gri (#f9fafb)
      
      ### Tipografi
      - **Sayaç Sayısı:** 6xl (3.75rem) veya daha büyük
      - **Buton Metinleri:** lg (1.125rem)
      - **Font:** Inter veya Sistem fontu
      
      ### Düzen
      - Merkezi hizalama
      - Dikey düzen: Sayı üstte, butonlar altta
      - Butonlar yatay sıralanmış
      - Yeterli boşluk (padding/gap)
      
      ## Ekranlar (Screens)
      1. Ana Sayaç (Değer değişmiş hali)
      2. Boş Durum (Başlangıç hali, Değer = 0)
      3. Hata Sayfası (404)
      
    </>
  );
}
