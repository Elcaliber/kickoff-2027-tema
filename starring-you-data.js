// Tema awal #1 Kick Off 2027: "Starring: You" (Film / Malam Premiere), versi 19 Des sebelum diubah jadi Cast & Crew 2027.
// Diambil dari commit 43c674a (top3.js, photos.js, top3-photos.js).
window.TOP3 = [
{ k:"film", rank:1, name:"Starring: You", world:"Film / Malam Premiere",
  tag:"Paling meriah & paling gampang dimengerti",
  pal:["#0C4199","#082d6b","#F2B705","#C8102E","#ffffff"],
  palName:"Navy malam · emas lampu sorot · merah karpet",
  chain:["Naskah = nilai GREAT","Pemeran = GREATer","Film yang ditonton banyak orang = hidup yang berdampak"],
  why:"Naskah sebagus apa pun cuma kertas kalau nggak ada yang memerankan. GREAT itu naskahnya, GREATer itu pemerannya. Semua peserta diperlakukan seperti bintang di malam premiere: datang lewat karpet merah, difoto, dipanggil namanya. Kaleidoskop 2026 jadi trailer, 2027 jadi filmnya.",
  great:[["G","Grow Yourself","Latihan peran: makin dimainkan makin jago"],["R","Renew Your Mind","Ganti naskah lama, baca ulang peranmu"],["E","Execute Daily","Syuting tiap hari, bukan cuma pas premiere"],["A","Activate Your Support System","Satu film butuh satu kru"],["T","Trust God Every Step","Sutradara terbesar"]]
  ,flow:[["Open gate 12.00","Karpet merah + lampu sorot di lorong masuk, kru registrasi pakai ID “CREW”"],["Pembukaan","Alim & Aci dibuka seperti “sutradara” masuk panggung"],["Kaleidoskop 2026","Diputar sebagai TRAILER, lampu ruangan mati total"],["Pembicara","Diperkenalkan seperti bintang tamu (nama + tagline di layar)"],["Penutup","Kibar bendera “ARE YOU A GREATer” = adegan final, confetti"]],
  decor:["Backdrop DO IT GREATer tetap, ditambah bingkai lampu bohlam (marquee) di pinggir","Photobooth huruf 3D + lampu sorot dari bawah, karpet merah di depannya","Lorong: karpet merah, tiang tali beludru, standing poster “Starring (nama)”","Piala kertas = “piala penghargaan” yang dibawa pulang tiap bintang"],
  gimmick:["Poster film pribadi “Starring: (nama)” buat dicetak/IG story","Clapperboard “TAKE 2027” buat foto","MC pakai gaya pembawa acara premiere"],
  risk:"Jangan sampai glamor berlebihan; pesannya tetap “kamu yang memerankan”, bukan pesta selebriti.",
  budget:"Sedang. Karpet merah & tiang tali bisa sewa; lampu marquee ke vendor dekor." }
];
window.PHOTOS = {
 "film": [
  {
   "f": "img/film-1.jpg",
   "c": "brokentrinkets",
   "l": "CC BY 2.0",
   "u": "https://www.flickr.com/photos/45795292@N00/3074888459"
  },
  {
   "f": "img/film-2.jpg",
   "c": "bagaball",
   "l": "CC BY 2.0",
   "u": "https://www.flickr.com/photos/33756523@N05/4050056932"
  },
  {
   "f": "img/film-3.jpg",
   "c": "garryknight",
   "l": "CC BY 2.0",
   "u": "https://www.flickr.com/photos/8176740@N05/4215611071"
  },
  {
   "f": "img/film-4.jpg",
   "c": "willjackson.uk",
   "l": "CC BY 2.0",
   "u": "https://www.flickr.com/photos/8190867@N08/6344955477"
  }
 ]
};
const AI = {c:"Gambaran AI (ChatGPT)", l:"dari foto ruangan asli Neo Soho", ai:true};
window.TOP3_PHOTOS = {
  film: [
    {...AI, f:"img/ai-panggung-film.jpg", tag:"Gambaran panggung dari belakang ruangan"},
    {...AI, f:"img/sy-lorong-render.jpg", tag:"Gambaran lorong masuk: karpet merah + bintang Walk of Fame (21 Des)"},
  ],
};
window.REDESIGN = [
  {f:"img/ai-poster-v1.jpg", t:"Poster story (redesign v1)", d:"Tanpa piala, latar navy bersih, “er” sama besar beda warna. Foto pembicara asli tidak diubah, QR tetap yang lama."},
  {f:"img/ai-backdrop-v1.jpg", t:"Backdrop panggung 6 m (redesign v1)", d:"BIGIANT tegak, KICK OFF 2027 miring lebih kecil, tagline font tegas. 3600×1500."},
  {f:"img/ai-photobooth-v1.jpg", t:"Photobooth 5 m (redesign v1)", d:"“ARE YOU A GREATer” huruf timbul, pola teks kecil transparan di latar, sepertiga bawah tetap lega untuk orang berfoto. 4000×2500."},
];
