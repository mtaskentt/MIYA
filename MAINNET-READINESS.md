# MIYA — BNB Smart Chain Mainnet Readiness

**Durum:** Yalnızca hazırlık. Mainnet dağıtımı yapılmadı; sözleşme adresi ve işlem hash'i yoktur.

Bu dosya, önceki hazırlık notlarının yerine geçer. Güncel ve esas alınacak belgeler:

- [Final Mainnet hazırlık raporu](FINAL-MAINNET-READINESS-REPORT.md)
- [Final Mainnet kontrol listesi](FINAL-MAINNET-CHECKLIST.md)
- [Trust Wallet imzalama prosedürü](TRUST-WALLET-MAINNET-SIGNING-PROCEDURE.md)
- [Teknik ve lansman raporu](TECHNICAL-LAUNCH-REPORT.md)
- [Güvenlik tehdit modeli ve test planı](SECURITY-THREAT-MODEL.md)

## Güncel token taslağı

- Ağ: BNB Smart Chain Mainnet, chain ID 56
- Standart: BEP-20 uyumlu ERC-20
- Ad / sembol: MIYA / MIYA
- Ondalık: 8
- Sabit ilk arz: 100.000.000.000 MIYA
- Kurucu tahsisi: 25.000.000.000 MIYA
- Genel proje tahsisi: 75.000.000.000 MIYA
- Sonradan mint fonksiyonu: mevcut kaynak kodunda yok
- OpenZeppelin Contracts: 5.6.1
- Solidity: 0.8.24; optimizer açık, 200 runs
- Hardhat: 2.22.5

İki genel cüzdan adresi son raporda kayıtlıdır. Kullanıcının sahiplik beyanı, kriptografik sahiplik doğrulaması değildir; işlemden önce Trust Wallet cihazında adresler tekrar karşılaştırılmalıdır.

## CI ve inceleme durumu

GitHub Actions run 50553121206; kilitli bağımlılık kurulumu, Mainnet betik/ağ kontrolleri, onaysız dağıtımın reddedilmesi, salt-okunur Mainnet RPC, Solidity derlemesi ve 16 yerel testi başarıyla tamamladı. Bu sonuç gerçek cüzdan imzası, Testnet veya Mainnet dağıtım denemesi değildir.

Kurucu Testnet dağıtımını atlamayı seçmiştir. Bu nedenle gerçek zincirde uçtan uca prova yapılmamıştır ve operasyonel risk artmıştır. Kurucu ile ChatGPT'nin iç incelemesi bağımsız üçüncü taraf denetimi değildir.

## Trust Wallet imzalama

Mevcut Hardhat Mainnet dağıtım betiği yerel BSC_MAINNET_PRIVATE_KEY ortam değişkeni bekler; Trust Wallet mobil imzalama yöntemi değildir. Trust Wallet özel anahtarı veya kurtarma kelimeleri dışa aktarılmamalı ya da kimseyle paylaşılmamalıdır.

Resmî Remix IDE ve WalletConnect üzerinden Trust Wallet ile imzalama prosedürü ayrıca belgelenmiştir. Cüzdan bağlantısı henüz gerçek telefonda denenmemiştir; bağlantı denemesi sırasında hiçbir işlem imzalanmamalı veya yayınlanmamalıdır.

## Dağıtım ve satış sınırı

Şu ana kadar:
- Mainnet veya Testnet dağıtımı yapılmadı.
- Token transferi/dağıtımı yapılmadı.
- Presale, public sale veya ödeme toplama açılmadı.
- Likidite havuzu veya swap işlemi oluşturulmadı.

Mainnet dağıtımı için son iç inceleme, telefonda cüzdan eşleştirme testi, adres/derleme doğrulaması, canlı salt-okunur ön kontrol, gerçek gas tahmini ve ayrı açık yazılı kurucu onayı gerekir. Satış, token transferi, likidite ve swap işlemleri ayrıca ve birbirinden bağımsız onay gerektirir.

**Mevcut karar: NO-GO — dağıtım yapılmayacak.**
