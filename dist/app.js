const practiceTitle = "Ders planı hazırlama ve öğretim etkinliğini uygulama";

const weeks = [
  ["first", "Ders hakkında genel bilgilendirme", "Uygulama sürecini, rollerini ve dersin öğrenme çıktılarını incele.", "Dönem boyunca geliştirmek istediğin iki öğretmenlik becerisini belirle."],
  ["first", "Ders yönergesinin tartışılması", "Ders yönergesini okuyup uygulama öğrencisinin sorumluluklarını incele.", "Tartışmak üzere yönergeyle ilgili iki soru hazırla."],
  ["first", "Uygulama okuluyla tanışma", "Uygulama okulunu ziyaret et, yöneticiler ve öğretmenlerle tanış.", "Okulun yönetim yapısını ve uygulama sürecindeki görev paylaşımını özetle."],
  ["first", practiceTitle, "Yıllık plandan bir matematik kazanımı seç ve günlük ders akışını hazırla.", "Ders akışını uygula ve uygulama öğretmeninden geri bildirim al."],
  ["first", practiceTitle, "Kazanıma uygun bir etkinlik ve matematik materyali hazırla.", "Materyali uygulamada kullan ve öğrenci tepkileri üzerine kısa bir not yaz."],
  ["first", practiceTitle, "Bir matematik kavramını öğretmek için yöntem ve soru türlerini belirle.", "Etkinliği uygula ve öğrencilerin çözüm yollarını karşılaştır."],
  ["first", practiceTitle, "Ders planında sınıf yönetimini ve geçişleri planla.", "Uygulamada işe yarayan bir düzenlemeyi ve geliştireceğin bir adımı kaydet."],
  ["exam", "Vize haftası", "İzlencede 8. hafta vize haftası olarak yer alır.", "Sınavın tarih, saat ve uygulama bilgileri için ders duyurularını takip et."],
  ["last", practiceTitle, "Öğrencilerin daha önceki çözüm yollarına göre bir ders planı hazırla.", "Etkinliği uygula ve yaygın bir kavram yanılgısına yönelik bir soru tasarla."],
  ["last", practiceTitle, "Matematiksel bir kavramı iki farklı temsille açıklayan etkinlik hazırla.", "Uygulamada hangi temsilin hangi öğrenci yanıtlarını ortaya çıkardığını kaydet."],
  ["last", practiceTitle, "Ders sırasında öğrenme kanıtı toplayacak kısa bir ölçme aracı planla.", "Etkinliği uygula ve öğrenci yanıtlarına göre bir sonraki öğretim adımını belirle."],
  ["last", practiceTitle, "Eşli veya grup çalışması için yönerge ve görev paylaşımı planla.", "Etkinliği uygulayıp grupların katılımı üzerine gözlemlerini yaz.", "hafta-12.html"],
  ["last", practiceTitle, "Önceki uygulamadan aldığın geri bildirimle bir ders planını geliştir.", "Güncellenen etkinliği uygula ve yaptığın değişiklikleri gerekçelendir."],
  ["last", practiceTitle, "Farklı öğrenme ihtiyaçları için destekleyici sorular ve ek görevler tasarla.", "Etkinliği uygula ve hangi desteğin hangi öğrenci ihtiyacına karşılık verdiğini değerlendir."],
  ["last", practiceTitle, "Bir matematik dersinin planını tamamla ve uygula.", "Ders planı, uygulama gözlemi ve geri bildirimlerden hareketle öz değerlendirme raporu hazırla."]
];

const list = document.querySelector("#weeks");
const count = document.querySelector("#count");
const filters = [...document.querySelectorAll("[data-filter]")];

function makeWeek([kind, title, focus, task, resource], index) {
  const card = document.createElement("details");
  card.className = "week";
  card.dataset.kind = kind;
  const summary = document.createElement("summary");
  const weekNumber = document.createElement("span");
  weekNumber.className = "week-meta";
  weekNumber.textContent = `${index + 1}. hafta`;
  const heading = document.createElement("span");
  heading.className = "week-title";
  heading.textContent = title;
  summary.append(weekNumber, heading);
  const body = document.createElement("div");
  body.className = "week-body";
  const description = document.createElement("p");
  description.textContent = focus;
  const preparation = document.createElement("p");
  preparation.textContent = kind === "exam" ? "Hazırlık · Vize haftası" : "Hazırlık · Okuma";
  const assignment = document.createElement("p");
  const label = document.createElement("strong");
  label.textContent = kind === "exam" ? "Duyuru · " : "Önerilen görev · ";
  assignment.append(label, task);
  body.append(description, preparation, assignment);
  if (resource) {
    const resourceRow = document.createElement("p");
    const link = document.createElement("a");
    link.href = resource;
    link.textContent = `${index + 1}. hafta uygulama rehberi`;
    resourceRow.append(link);
    body.append(resourceRow);
  }
  card.append(summary, body);
  return card;
}

const cards = weeks.map(makeWeek);
list.append(...cards);

for (const button of filters) {
  button.addEventListener("click", () => {
    for (const option of filters) {
      option.setAttribute("aria-pressed", String(option === button));
    }
    const selected = button.dataset.filter;
    for (const card of cards) {
      card.hidden = selected !== "all" && card.dataset.kind !== selected;
    }
    const visible = cards.filter(card => !card.hidden).length;
    count.textContent = `${visible} hafta gösteriliyor.`;
  });
}
