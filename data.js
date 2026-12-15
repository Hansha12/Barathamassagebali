// ===== DATA BARATHA SPA BALI =====
// Edit file ini untuk mengubah nomor WhatsApp, treatment/harga, dan foto galeri.

// 1) Nomor WhatsApp: awalan 62, tanpa 0, spasi, atau tanda plus.
const WA="6285875405354"; // <- GANTI dengan nomor Anda
const INSTAGRAM="@ariska8589";

// 2) Treatment & harga (dalam ribuan Rupiah: 250 = Rp 250.000)
// Format: ["Nama","Deskripsi",{durasi:harga}]  — tambahkan ,1 di akhir untuk add-on.
const T=[
["Balinese Massage","A traditional massage combining gentle stretches and flowing movements to relieve tension and promote relaxation.",{60:300,90:365,120:485}],
["Back, Neck & Shoulder Massage","Focuses on the back, shoulders, and neck to relieve muscle tension and stiffness.",{60:300,90:365,120:485}],
["Aromatherapy Massage","A relaxing massage using essential oils to calm the mind and soothe the body.",{60:300,90:440,120:585}],
["Lomi-Lomi Massage","A Hawaiian-inspired massage using long, flowing strokes to release tension and encourage relaxation.",{60:350,90:515,120:685}],
//["Pregnancy Massage","A gentle massage designed to ease muscle tension and provide comfort during pregnancy.",{60:400}],
["Sport Massage","Helps relieve muscle tension, reduce soreness, and improve flexibility, promoting faster recovery after physical activities.",{60:350,90:590,120:785}],
//["Swedish Massage","A gentle massage using long strokes and kneading techniques to relieve muscle tension, improve circulation, and promote relaxation.",{60:350,90:515,120:685}],
["Deep Tissue Massage","Uses firm pressure to target deep muscle tension and relieve stiffness.",{60:350,90:515,120:685}],
//["Thai Massage","Combines stretching and pressure techniques to improve flexibility and body mobility.",{60:400,90:590}],
["Hot Stone Massage","Uses warm stones to relax tight muscles and promote deep relaxation.",{60:350,90:515,120:685}],
["Foot Massage","Relieves tired feet and promotes relaxation through targeted pressure techniques.",{60:300,90:375,120:445}],
["Lymphatic Drainage Massage","A gentle technique designed to support lymphatic flow and reduce fluid retention.",{60:400,90:590}],
["Madero Wood Therapy","Uses specially designed wooden tools to massage targeted areas and support body contouring.",{60:500,90:590}],
//["Four Hands Massage","Two therapists work together in synchronized movements for a deeply relaxing experience.",{60:500}],
["Facial","A refreshing facial using your choice of skincare range.",{Viva:300,Biokos:350}],
["Manicure Pedicure","A thoughtful grooming ritual for hands and feet.",{"Per treatment":350}],
//["Pedicure","A thoughtful grooming ritual for hands and feet.",{"Per treatment":350}],
//["Face Massage","Add-on treatment.",{"20 min":200},1],
["Body Scrub","Add-on treatment.",{"60 min":300},1],
//["Ear Candle","Add-on treatment.",{"Per treatment":230},1],
["Nail Art","Add-on treatment.",{" Start Per treatment":350},1],
["Waxing","Add-on treatment.",{" Start Per treatment":450},1],
["Braiding","Add-on treatment.",{" Start Per treatment":450},1],
["Bekam","Add-on treatment.",{Kering:350,Basah:450}],
["Extra Bed","Add-on treatment.",{" Per treatment":100},1],
];

// 3) Galeri foto: letakkan file di folder images/ lalu tambahkan barisnya.
const GALLERY=[
  {src:"images/hero.jpg",alt:"Stone bath with orchids and candles"},
  {src:"images/suasana.jpg",alt:"Relaxing massage by candlelight"},
  {src:"images/galeri1.jpg",alt:"Deskripsi foto"},
  {src:"images/galeri2.jpg",alt:"Deskripsi foto"},
  {src:"images/galeri3.jpg",alt:"Deskripsi foto"},
  {src:"images/galeri4.jpg",alt:"Deskripsi foto"},
  {src:"images/galeri5.jpg",alt:"Deskripsi foto"},
  {src:"images/galeri6.jpg",alt:"Deskripsi foto"},
  {src:"images/galeri7.jpg",alt:"Deskripsi foto"},
  {src:"images/galeri8.jpg",alt:"Deskripsi foto"},
  {src:"images/galeri9.jpg",alt:"Deskripsi foto"},
  {src:"images/galeri10.jpg",alt:"Deskripsi foto"},
  {src:"images/galeri11.jpg",alt:"Deskripsi foto"},
  {src:"images/galeri12.jpg",alt:"Deskripsi foto"},
];
