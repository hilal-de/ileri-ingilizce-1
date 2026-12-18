// Kişisel ayarlar — burayı değiştirerek isimleri ve takip kanalını düzenleyebilirsin.
window.CONFIG = {
  // Uygulamayı açan kişiye hitap. Bazı yerlerde isim, bazı yerlerde "sevgilim" der (boşsa hep "sevgilim").
  partnerName: "Ezel",
  // Uygulamayı hazırlatan / ilerlemeyi gören kişi
  fromName: "Hilal",
  // İlerleme paylaşımı: Hilal'in Google Formu (her olay bir satır) ve formun bağlı olduğu tablo.
  share: {
    formAction: "",   // https://docs.google.com/forms/d/e/<ID>/formResponse
    fieldOlay: "",    // entry.123456789  (okunur olay metni)
    fieldVeri: "",    // entry.987654321  (takip sayfası için durum verisi)
    sheetCsv: ""      // tablonun CSV adresi (takip sayfası buradan okur)
  },
  // Günlük hedef (dakika)
  dailyGoal: 25
};
