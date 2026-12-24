# MIYA — Teknik Token Bilgi Belgesi

**Durum:** BNB Smart Chain üzerinde dağıtıldı; BscScan kaynak kodu doğrulaması tamamlandı.  
**Ağ:** BNB Smart Chain (BSC)  
**Standart:** BEP-20  
**Token adı / sembolü:** MIYA / MIYA  
**Sözleşme adresi:** `0xeb02D114DED45F5e8C1d46A3041F6b693Da890EC`  
**Toplam arz:** 100.000.000.000 MIYA (sabit)  
**Ondalık basamak:** 8  
**Mint:** Dağıtım sonrası yeni token basma fonksiyonu bulunmuyor.  
**Kaynak kodu:** BscScan üzerinde doğrulanmış / tam eşleşme.  
**Bağımsız güvenlik denetimi:** Tamamlanmış olarak beyan edilmemiştir; ayrıca yapılmalıdır.

> Bu belge canlı sözleşme durumunu açıklar. Sözleşme kurucusu dağıtım sırasında ilk 25 milyar MIYA kurucu tahsisini ve 75 milyar MIYA genel proje tahsisini iki cüzdana basmıştır. Bu ilk tahsis, sonradan yapılacak halka açık token dağıtımı veya satış değildir. Kaynak kodunun BscScan’de doğrulanması bağımsız güvenlik denetimi anlamına gelmez. Cüzdanların güncel bakiyeleri, ilgili adreslerin `balanceOf` okumalarıyla ayrıca doğrulanmalıdır.

## 1. Canlı sözleşme bilgileri

- BscScan sözleşme sayfası: https://bscscan.com/address/0xeb02D114DED45F5e8C1d46A3041F6b693Da890EC
- Kaynak kodu: https://bscscan.com/address/0xeb02D114DED45F5e8C1d46A3041F6b693Da890EC#code
- Ağ: BNB Smart Chain.
- Token standardı: BEP-20.
- Ondalık basamak: 8.
- Toplam arz: 100.000.000.000 MIYA.
- Sözleşme kaynak kodu BscScan’de doğrulanmıştır.
- Sözleşme ABI’sinde mint fonksiyonu bulunmamaktadır; dağıtım sonrası yeni arz oluşturma işlevi yoktur.

## 2. Onaylanan tahsis yapısı

Proje için belirlenen tahsis yapısı iki ana cüzdandan oluşur:

- Kurucu tahsisi: 25.000.000.000 MIYA (%25).
- Genel proje tahsisi: 75.000.000.000 MIYA (%75).

Genel proje tahsisinin planlanan kullanım dağılımı:

| Kullanım | MIYA | Toplam arz payı |
|---|---:|---:|
| Ödül, tanıtım ve kampanyalar | 10.000.000.000 | %10 |
| Erken satış tahsisi | 15.000.000.000 | %15 |
| Kademeli kamuya açık satış / piyasa tahsisi | 50.000.000.000 | %50 |
| **Genel proje tahsisi toplamı** | **75.000.000.000** | **%75** |

Açıklamalar:
- 10B / 15B / 50B kalemleri, 75B genel proje tahsisinin kullanım alt dağılımıdır; ilave arz veya üç ayrı cüzdan değildir.
- Plan iki ana cüzdandır: kurucu ve genel proje cüzdanı.
- Bu dokümandaki tahsis tablosu proje tarafından onaylanan tahsis planını gösterir. Zincirdeki gerçek bakiyeler, cüzdan adresleri üzerinden ayrıca kontrol edilmeden kesinleşmiş bakiye olarak sunulmamalıdır.

## 3. Satış ve işlem durumu

- Şu anda erken satış / ön satış açık değildir.
- Kamuya açık satış başlamamıştır.
- DEX likidite havuzu veya swap işlemi aktif olarak duyurulmamıştır.
- Token dağıtımı, satış, ödeme toplama, likidite ve alım-satım süreçleri ayrı karar ve onay gerektirir.
- Satış veya fiyat artışı garantisi verilmez.

## 4. Güvenlik ve kullanıcı koruması

- BscScan kaynak kodu doğrulaması, bağımsız güvenlik denetiminin yerine geçmez.
- Bağımsız güvenlik incelemesi tamamlanmadan sözleşmenin denetlendiği iddia edilmemelidir.
- Özel anahtar, kurtarma kelimesi veya cüzdan şifresi web sitesine, depoya ya da sohbet mesajlarına yazılmamalıdır.
- Token adresi ve ağ bilgisi yalnızca resmî kaynaklardan doğrulanmalıdır.
- Hiçbir fiyat, kazanç veya değer artışı garanti edilmemelidir.

## 5. Sonraki kontrol listesi

1. `TOTAL_SUPPLY`, `decimals`, tahsis getter'ları ve ilgili cüzdanların `balanceOf` değerlerini BscScan / zincir üzerinden tekrar kontrol etmek.
2. Kaynak kodu ve derleme ayarlarıyla dağıtılmış bytecode eşleşmesini kayıt altına almak.
3. Bağımsız güvenlik denetimi yaptırmak ve bulguları belgelemek.
4. Erken satış, ödeme toplama, likidite veya swap açılmadan önce her biri için ayrı teknik inceleme ve açık kurucu onayı almak.
5. BscScan token bilgi güncelleme başvurusunun sonucunu beklemek; aynı token için mükerrer başvuru oluşturmamak.

**Bu belge bağımsız denetim raporu, yatırım tavsiyesi veya satış teklifi değildir.**
