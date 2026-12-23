/* =========================================================
   YÜKSEL'S GARAGE — DREAM GARAGE ARAÇ LİSTESİ
   Açıklamaları veya teknik verileri buradan güncelleyebilirsin.
   ========================================================= */

const CARS = [
  {
    id: "ford-fiesta-st",
    name: "Ford Fiesta ST",
    category: "Hot Hatch",
    years: "2021–2023",
    engine: "1.5 EcoBoost Turbo (I3)",
    drivetrain: "FWD",
    power: "200 PS",
    torque: "320 Nm",
    zeroToHundred: "6.5 sn",
    topSpeed: "230 km/s",
    transmission: "6 ileri manuel",
    aspiration: "Turbo",
    weight: "1.205 kg",
    character: "Çevik · Oyuncu · Sürücü Odaklı",
    description:
      "Büyük güçlerin peşinde koşmadan da saf sürüş keyfi verebilen gerçek bir hot hatch. Kısa aks mesafesi, keskin direksiyon tepkisi ve canlı 3 silindirli turbo motoruyla her virajda sürücüsünü gülümseten, kompakt ama karakteri çok büyük bir sürüş makinesi.",
    image: "images/cars/ford-fiesta-st.jpg",
    imagePos: "center center"
  },
  {
    id: "mazda-mx5-nd",
    name: "Mazda MX-5",
    category: "Roadster",
    years: "2018–2023",
    engine: "2.0 Skyactiv-G (I4)",
    drivetrain: "RWD",
    power: "184 PS",
    torque: "205 Nm",
    zeroToHundred: "6.5 sn",
    topSpeed: "219 km/s",
    transmission: "6 ileri manuel",
    aspiration: "Atmosferik",
    weight: "1.025 kg",
    character: "Hafif · Dengeli · Saf Roadster",
    description:
      "Otomobil dünyasında hafifliğin ve mekanik dengenin sembolü. Yaklaşık bir tonluk gövdesi, atmosferik motorunun doğrusal tepkisi ve arkadan itişli yapısıyla hızdan çok sürücüyle kurduğu bağa odaklanır; açık tavanıyla her yolculuğu özel kılar.",
    image: "images/cars/mazda-mx5-nd.jpg",
    imagePos: "center center"
  },
  {
    id: "bmw-e39-m5",
    name: "BMW M5 (E39)",
    category: "Klasik Sedan",
    years: "2000–2003",
    engine: "4.9L S62B50 V8",
    drivetrain: "RWD",
    power: "400 PS",
    torque: "500 Nm",
    zeroToHundred: "5.3 sn",
    topSpeed: "250 km/s",
    transmission: "6 ileri manuel",
    aspiration: "Atmosferik",
    weight: "1.720 kg",
    character: "Ağırbaşlı · Zamansız · Atmosferik V8",
    description:
      "Sade, olgun ve sedan görüntüsünün altında devir çevirme hastası atmosferik V8 saklar. Zevkden adeta kudurtan sürüş dinamiğine rağmen konforlu yapısıyla modern klasikler arasında apayrı bir yere sahip. 1 saat sürmek için neler vermezdim...",
    image: "images/cars/bmw-e39-m5.jpg",
    imagePos: "center 55%"
  },
  {
    id: "ford-focus-rs",
    name: "Ford Focus RS",
    category: "Hot Hatch",
    years: "2016–2018",
    engine: "2.3 EcoBoost Turbo (I4)",
    drivetrain: "AWD",
    power: "350 PS",
    torque: "440 Nm",
    zeroToHundred: "4.7 sn",
    topSpeed: "266 km/s",
    transmission: "6 ileri manuel",
    aspiration: "Turbo",
    weight: "1.524 kg",
    character: "Agresif · Ralli Ruhlu · Dört Çeker",
    description:
      "Adeta bir heykel! Bakmaya doyum olmayan tasarımıyla günlük bir hatchback gövdesinde ciddi bir ralli karakteri taşır. Akıllı dört çeker sistemi ve sert şasi ayarlarıyla hem viraj tutuşunda hem de sürüş heyecanında sınıfının sınırlarını zorlayan bir performans aracı.",
    image: "images/cars/ford-focus-rs.jpg",
    imagePos: "center center"
  },
  {
    id: "mustang-shelby-gt500",
    name: "Mustang Shelby GT350",
    category: "Muscle",
    years: "2016–2020",
    engine: "5.2L Voodoo V8",
    drivetrain: "RWD",
    power: "533 PS",
    torque: "582 Nm",
    zeroToHundred: "~4.3 sn",
    topSpeed: "282 km/s",
    transmission: "6 ileri manuel",
    aspiration: "Atmosferik",
    weight: "~1.720 kg",
    character: "Yüksek Devirli · Pist Odaklı · Atmosferik V8",
    description:
      "Ford ve Shelby çatısı altında üretilen en özel otomobillerden biri. Sadece GT350 ailesinde kullanılan, 8.000 devri aşan 5.2 litrelik Voodoo V8 motorunun eşsiz sesi ve net geçişli 6 ileri manuel şanzımanıyla çizgi odaklı saf bir sürüş makinesi.",
    image: "images/cars/mustang-shelby-gt500.jpg",
    imagePos: "center 58%"
  },
  {
    id: "audi-r8-type42",
    name: "Audi R8",
    category: "Süper Spor",
    years: "2013-2015",
    engine: "5.2 FSI Atmosferik V10",
    drivetrain: "quattro AWD",
    power: "550 PS",
    torque: "540 Nm",
    zeroToHundred: "4.6 sn",
    topSpeed: "301 km/s",
    transmission: "6 ileri yarı-otomatik / S tronic",
    aspiration: "Atmosferik",
    weight: "1.635 kg",
    character: "İkonik · Ortadan Motorlu · Süper Spor",
    description:
      "İlk neslinin yan hava bıçaklarıyla hafızalara kazınan zamansız bir tasarım ikonu. Ortadan konumlu atmosferik V10'un yüksek devir sesi ve quattro yol tutuşuyla hem pistte hem günlük kullanımda etkileyiciliğini koruyan R8'in en iyi hali.",
    image: "images/cars/audi-r8-type42.jpg",
    imagePos: "center center"
  }
];
