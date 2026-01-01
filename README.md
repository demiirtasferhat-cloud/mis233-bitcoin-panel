FİNAL PROJESİ RAPORU
Ad Soyad: Ferhat Demirtaş
Öğrenci No: 2023502174
Ders: MIS233 Web Based Application Programming
1. Proje Hakkında
Bu projeyi yaparken asıl amacım, Grafana üzerinde sadece rakamlardan ibaret olmayan, veriyi yorumlayan bir Bitcoin (BTC) takip paneli hazırlamaktı. Panelin temel görevi, Coinbase API üzerinden canlı fiyat çekmek ve bu fiyatın artış-azalış durumuna göre kullanıcıyı anlık olarak (renkler ve grafiklerle) bilgilendirmektir.
2. Hazırlık ve Kurulum Aşamaları
Projeye başlarken hocamızın slaytlarında paylaştığı standart adımları takip ettim. Ancak bu süreçte teknik bir hata yüzünden epey vakit kaybettim.
•	Adım 1: npx @grafana/create-plugin@latest komutuyla projeyi oluşturdum. Panel plugin seçeneğiyle ilerledim.
•	Adım 2: Proje klasörüne girip npm install diyerek gerekli paketleri yükledim.
•	Adım 3: Kodun derlenmesi için npm run dev komutunu başlattım.
Yaşadığım Teknik Sorun ve Çözümü:
Grafana sunucusunu açmak için slayttaki npm run server komutunu denediğimde sistem hata verdi ve sunucu bir türlü açılmadı. Bu sorunu çözmek için yaklaşık birkaç saat boyunca uğraştım. package.json dosyasındaki kodları inceleyince bu komutun aslında Docker'ı çalıştırmaya çalıştığını gördüm. Hocamın da yönlendirmesiyle, bilgisayarımdaki sürüm farkından dolayı aradaki tire ("-") işaretinin sorun çıkardığını fark ettim. Terminalden manuel olarak docker-compose up yazarak bu engeli aştım. Bu hata bana terminal yapısını ve yapılandırma dosyalarını okumanın önemini öğretti.
3. Kodlama ve Geliştirme Süreci
Projeyi üç ana dosya üzerinde, hocamızın gösterdiği mantıkla tamamladım:
•	A. Değişken Tanımları (src/types.ts): Panelin ayar menüsünde nelerin değişebileceğini burada belirledim. Yazı boyutu, başlık metni ve API linki gibi değişkenleri tanımladım.
•	B. Ayar Menüsü Tasarımı (src/module.ts): Kullanıcının panelin sağındaki menüde gördüğü ayarları kodladım. Buraya renk seçici, yazı boyutu için kaydırma çubuğu ve başlık için metin kutusu ekledim.
•	C. Panel Mantığı (src/components/SimplePanel.tsx): İşin "beyni" olan bu kısımda şunları yaptım:
1.	Canlı Veri: 5 saniyede bir Coinbase API'sine bağlanıp güncel Bitcoin fiyatını çeken sistemi kurdum.
2.	Karar Mekanizması (Logic): Gelen yeni fiyatı bir öncekiyle kıyaslayan bir if-else yapısı yazdım. Fiyat arttıysa panel yeşil, düştüyse kırmızı oluyor.
3.	Zaman Serisi: Gelen fiyatları bir dizi (array) içinde biriktirerek alt tarafa canlı bir trend grafiği çizdirdim.
4. Tamamladığım Bonus Hedefler 
Ödevin zorunlu kısımlarının üzerine şu özellikleri ekleyerek projeyi geliştirdim:
1.	Canlı Veri Entegrasyonu: Grafana dışındaki gerçek bir kaynaktan (Coinbase API) canlı veri çekip işliyorum.
2.	Logic (Karar Mantığı): Panel, veriye bakarak "yükseliş" veya "düşüş" kararı verip rengini ona göre otomatik ayarlıyor.
3.	Zaman Serisi Dönüşümü: Tek gelen verileri kod tarafında biriktirip bir trend grafiğine (Sparkline) dönüştürdüm.
4.	Gelişmiş Konfigürasyon: Kullanıcı; sağdaki menüden yazı boyutunu, renkleri ve başlığı anlık değiştirebiliyor.
5.	Hata Yönetimi: İnternet koptuğunda veya yanlış link girildiğinde ekranda "⚠️ Bağlantı Hatası" uyarısı çıkıyor.
6.	Responsive Tasarım: Panel büyütülüp küçültüldüğünde grafik ve yazılar bozulmadan kendini ölçeklendiriyor.
7.	Özel UI (Modern Tasarım): Standart Grafana görsellerinin dışına çıkıp daha modern, borsa terminaline benzeyen bir kart tasarımı yaptım.
8.	 (Git): Tüm kodlarımı Gite yükledim ve paylaştım.
9.	 Dokümantasyon: Projenin nasıl kurulacağını ve çalıştığını anlatan bir dökümantasyon hazırladım.

  


5. Sonuç
Bu ödev sayesinde sadece kod yazmayı değil, karşılaştığım Docker hatalarını çözmeyi ve React/TypeScript ile dinamik bir uygulama geliştirmeyi öğrendim. Panelin sol üstünde ismim (FERHAT DEMİRTAŞ) yazacak şekilde projeyi tamamladım. 

