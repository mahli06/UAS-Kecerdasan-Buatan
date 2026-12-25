const CHILICARE_DATA = {
  confidenceOptions: [
    { value: 0, label: "0,0 · Tidak mengalami" },
    { value: 0.4, label: "0,4 · Rendah" },
    { value: 0.6, label: "0,6 · Sedang" },
    { value: 0.8, label: "0,8 · Tinggi" }
  ],
  symptoms: [
    { id: "G01", text: "Akar busuk dan berwarna kecokelatan", expert: 0.6 },
    { id: "G02", text: "Buah dan bunga berguguran", expert: 0.2 },
    { id: "G03", text: "Batang dan daun berwarna gelap", expert: 0.8 },
    { id: "G04", text: "Batang menguning", expert: 0.8 },
    { id: "G05", text: "Bercak cokelat keabu-abuan pada daun", expert: 0.4 },
    { id: "G06", text: "Bercak bulat pada daun dan berlubang", expert: 0.8 },
    { id: "G07", text: "Bercak kering pada daun", expert: 0.6 },
    { id: "G08", text: "Buah mengering dan keriput", expert: 0.6 },
    { id: "G09", text: "Buah memiliki bercak hitam dan membusuk", expert: 0.8 },
    { id: "G10", text: "Daun mati", expert: 0.2 },
    { id: "G11", text: "Daun berwarna hijau tua dan hijau muda", expert: 0.8 },
    { id: "G12", text: "Daun hijau dan mengilap", expert: 0.2 },
    { id: "G13", text: "Daun menggulung ke atas", expert: 0.6 },
    { id: "G14", text: "Daun menguning", expert: 0.4 },
    { id: "G15", text: "Kulit batang mudah terkelupas", expert: 0.8 },
    { id: "G16", text: "Tanaman kerdil", expert: 0.2 },
    { id: "G17", text: "Tanaman tiba-tiba layu", expert: 0.8 },
    { id: "G18", text: "Tanaman tidak berbuah", expert: 0.2 },
    { id: "G19", text: "Batang berwarna cokelat kehitaman", expert: 0.4 },
    { id: "G20", text: "Daun memutih dan menebal", expert: 0.2 },
    { id: "G21", text: "Tulang daun menguning", expert: 0.4 },
    { id: "G22", text: "Ukuran daun lebih kecil", expert: 0.6 }
  ],
  diseases: [
    { id: "K001", name: "Antraknosa (Patek)", shortName: "Antraknosa", image: "assets/images/chilli-fruit.jpg", imageAlt: "Buah cabai yang tumbuh pada tanaman", credit: "Pascal Kings · CC BY-SA 3.0", creditUrl: "https://commons.wikimedia.org/wiki/File:Chilli_pepper_plant_2.jpg", symptoms: ["G07", "G08", "G09", "G10", "G14"] },
    { id: "K002", name: "Bercak Daun Cercospora", shortName: "Cercospora", image: "assets/images/chilli-plant.jpg", imageAlt: "Tanaman cabai dalam pot", credit: "Challiyan · CC BY-SA 4.0", creditUrl: "https://commons.wikimedia.org/wiki/File:Chilli_plant_2.jpg", symptoms: ["G05", "G06", "G07", "G10", "G12"] },
    { id: "K003", name: "Layu Fusarium", shortName: "Fusarium", image: "assets/images/chilli-kerala.jpg", imageAlt: "Tanaman cabai tumbuh di Kerala", credit: "Challiyan · CC BY-SA 4.0", creditUrl: "https://commons.wikimedia.org/wiki/File:Chilli_in_kerala.jpg", symptoms: ["G01", "G14", "G17", "G20"] },
    { id: "K004", name: "Virus Gemini / Virus Kuning", shortName: "Gemini Virus", image: "assets/images/chilli-flower.jpg", imageAlt: "Bunga pada tanaman cabai", credit: "Miguel Angel Omaña Rojas · CC BY 4.0", creditUrl: "https://commons.wikimedia.org/wiki/File:Chilli_plant_flower.jpg", symptoms: ["G04", "G13", "G14", "G16", "G18", "G20"] },
    { id: "K005", name: "Busuk Phytophthora", shortName: "Phytophthora", image: "assets/images/chilli-paper.jpg", imageAlt: "Buah cabai yang tumbuh pada tanaman", credit: "Pascal Kings · CC BY-SA 3.0", creditUrl: "https://commons.wikimedia.org/wiki/File:Chilli_pepper_plant_2.jpg", symptoms: ["G01", "G02", "G03", "G15", "G19"] },
    { id: "K006", name: "Mosaik", shortName: "Mosaik", image: "assets/images/chilli-pot.jpg", imageAlt: "Tanaman cabai dalam pot", credit: "Netha Hussain · CC BY-SA 4.0", creditUrl: "https://commons.wikimedia.org/wiki/File:Chilli_plant_in_a_pot_20.jpg", symptoms: ["G11", "G16", "G21", "G22"] }
  ]
};
