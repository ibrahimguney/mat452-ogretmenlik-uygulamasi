const weeks = [
  ["first", "Derse ve uygulama okuluna giriş", "Uygulama sürecini ve öğretmen adayının sorumluluklarını tanı.", "Bir gözlem planı ve rehber öğretmene soracağın üç soru hazırla."],
  ["first", "Matematik dersini gözlemleme", "Dersin akışını, soru türlerini ve katılımı incele.", "Gözlemlerini somut sınıf içi örneklerle kaydet."],
  ["first", "Kazanım ve ders planı", "Bir matematik kazanımını ders hedefi ve öğrenme etkinliğiyle eşleştir.", "Seçtiğin kazanım için bir ders planı taslağı yaz."],
  ["first", "Etkinlik ve materyal tasarımı", "Bir matematik kavramı için uygun temsil ve materyal seç.", "Bir etkinlik hazırla ve öğrencilerin kullanacağı yönergeyi yaz."],
  ["first", "Öğrenci düşüncesi ve kavram yanılgıları", "Öğrencinin bir çözümde izlediği mantığı ve olası yanılgıları incele.", "Bir örnek çözüm için düşünmeyi açığa çıkaran iki soru hazırla."],
  ["first", "Mikro öğretim ve geri bildirim", "Kısa bir ders bölümünü uygula ve akran geri bildirimini değerlendir.", "Kısa bir anlatım hazırla ve geri bildirimden sonra planını güncelle."],
  ["first", "Tekrar ve sınava hazırlık", "İlk altı haftanın konularını bir ders örneği üzerinden gözden geçir.", "Ders planı, etkinlik ve değerlendirme arasındaki ilişkiyi bir örnekle açıkla."],
  ["exam", "Ara sınav", "Ara sınav 8. haftadadır.", "Sınav tarihi, saati ve uygulama biçimi için ders duyurusunu takip et."],
  ["last", "Sınıf içi öğretim uygulaması", "Planlanan matematik dersini uygula ve öğrenci tepkilerini gözlemle.", "Planınla uygulamanı karşılaştıran kısa bir değerlendirme yaz."],
  ["last", "Biçimlendirici değerlendirme", "Öğrenme kanıtı toplamak için kısa bir değerlendirme hazırla.", "Bir çıkış bileti tasarla ve yanıtları nasıl yorumlayacağını belirt."],
  ["last", "Geri bildirimle yeniden planlama", "Uygulamadan elde ettiğin gözlemlerle ders planını iyileştir.", "İki değişikliği seç ve her birinin gerekçesini yaz."],
  ["last", "Portfolyo ve yansıtma", "Planlarını, uygulama örneklerini ve gelişim alanlarını gözden geçir.", "Portfolyon için örneklerini seç ve dönem sonu yansıtmanı yaz."]
];

const list = document.querySelector("#weeks");
const count = document.querySelector("#count");
const filters = [...document.querySelectorAll("[data-filter]")];

function makeWeek([kind, title, focus, task], index) {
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
  const assignment = document.createElement("p");
  const label = document.createElement("strong");
  label.textContent = kind === "exam" ? "Duyuru · " : "Haftalık görev · ";
  assignment.append(label, task);
  body.append(description, assignment);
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
