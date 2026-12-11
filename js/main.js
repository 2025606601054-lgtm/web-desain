const $ = (s, r = document) => r.querySelector(s),
  $$ = (s, r = document) => [...r.querySelectorAll(s)];
const LS = {
  get: (k, d) => {
    try {
      return JSON.parse(localStorage.getItem(k)) ?? d;
    } catch {
      return d;
    }
  },
  set: (k, v) => {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch {}
  },
};
const cur = location.pathname.split("/").pop() || "index.html";
const pages = [
  ["index.html", "Beranda"],
  ["hewan.html", "Hewan"],
  ["adopsi.html", "Adopsi"],
  ["tambah.html", "Tambah Hewan"],
  ["tentang.html", "Tentang"],
];
document.documentElement.dataset.theme = LS.get("tema", "light");
document.body.insertAdjacentHTML(
  "afterbegin",
  `<header class="nav"><div class="wrap bar"><a class="logo" href="index.html">🐾 Rumah Singgah</a><nav id="menu">${pages.map(([h, t]) => `<a href="${h}" ${h == cur || (cur == "detail.html" && h == "hewan.html") ? 'aria-current="page"' : ""}>${t}</a>`).join("")}</nav><button id="theme" aria-label="Ganti mode gelap/terang">🌓</button><button id="burger" aria-label="Buka menu" aria-expanded="false">☰</button></div></header>`,
);
const WARNA_LAMPU = [
  "#ff4d6d",
  "#ffb703",
  "#4cc9f0",
  "#80ed99",
  "#c77dff",
  "#ff8fab",
];
function buatLampu() {
  let el = $(".lampu");
  if (!el) {
    el = document.createElement("div");
    el.className = "lampu";
    el.setAttribute("aria-hidden", "true");
    document.body.prepend(el);
  }
  const W = document.documentElement.clientWidth,
    T = 112;
  let seed = 12345;
  const acak = (a, b) => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return a + (seed / 4294967296) * (b - a);
  };
  const KABEL = [
    { a: 130, b: 230, c: 20, d: 40 },
    { a: 200, b: 330, c: 36, d: 54 },
  ];
  let kabel = "",
    bohlam = "";
  for (const s of KABEL) {
    let x = -acak(0, 60),
      y1 = acak(0, 8);
    while (x < W) {
      const x2 = x + acak(s.a, s.b),
        y2 = acak(0, 8),
        cx = (x + x2) / 2,
        cy = (y1 + y2) / 2 + 2 * acak(s.c, s.d);
      kabel += `<path d="M${x.toFixed(1)} ${y1.toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}"/>`;
      const n = Math.max(2, Math.round((x2 - x) / acak(40, 62)));
      for (let k = 0; k < n; k++) {
        const t = (k + 0.5 + acak(-0.3, 0.3)) / n,
          u = 1 - t,
          px = u * u * x + 2 * u * t * cx + t * t * x2,
          py = u * u * y1 + 2 * u * t * cy + t * t * y2,
          dr = acak(4, 14),
          w = WARNA_LAMPU[Math.floor(acak(0, WARNA_LAMPU.length))];
        bohlam += `<g class="bohlam" style="--c:${w};--d:${acak(0, 2).toFixed(2)}s" transform="translate(${px.toFixed(1)} ${py.toFixed(1)}) rotate(${acak(-12, 12).toFixed(0)})"><line y2="${dr.toFixed(1)}"/><rect x="-3" y="${dr.toFixed(1)}" width="6" height="5" rx="1" fill="#5a4636"/><ellipse class="k" cy="${(dr + 13).toFixed(1)}" rx="5.5" ry="8"/><ellipse cx="-1.8" cy="${(dr + 9.5).toFixed(1)}" rx="1.4" ry="2.2" fill="#fff" opacity=".7"/></g>`;
      }
      x = x2;
      y1 = y2;
    }
  }
  el.innerHTML = `<svg width="${W}" height="${T}" viewBox="0 0 ${W} ${T}">${kabel}${bohlam}</svg>`;
}
buatLampu();
let _tl;
addEventListener("resize", () => {
  clearTimeout(_tl);
  _tl = setTimeout(buatLampu, 150);
});
document.body.insertAdjacentHTML(
  "beforeend",
  '<footer><div class="wrap">© 2026 Rumah Singgah. Tempat Penampungan Hewan.</div></footer>',
);
const FOTO_BG = [
  "assets/img/kucing-luna.jpg",
  "assets/img/anjing-bella.jpg",
  "assets/img/kelinci-snowy.jpg",
  "assets/img/burung-kiwi.jpg",
  "assets/img/anjing-max.jpg",
  "assets/img/kucing-milo.jpg",
  "assets/img/kelinci-boba.jpg",
  "assets/img/kucing-mochi.jpg",
  "assets/img/anjing-bruno.jpg",
  "assets/img/kucing1.jpg",
  "assets/img/kucing2.jpg",
  "assets/img/elang.jpg",
];
const bgSisi = (kelas, mulai) =>
  `<div class="bg-hewan ${kelas}" aria-hidden="true">${FOTO_BG.filter(
    (_, i) => i % 2 == mulai,
  )
    .map((f) => `<img src="${f}" alt="" loading="lazy">`)
    .join("")}</div>`;
document.body.insertAdjacentHTML(
  "beforeend",
  bgSisi("kiri", 0) + bgSisi("kanan", 1),
);
$("#theme").onclick = () => {
  const t = document.documentElement.dataset.theme == "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = t;
  LS.set("tema", t);
};
$("#burger").onclick = (e) => {
  const o = $("#menu").classList.toggle("open");
  e.currentTarget.setAttribute("aria-expanded", o);
};
const gambar = (a, i = 0) => {
  const f = a.fotos && a.fotos[i];
  return f ? `<img src="${f}" alt="Foto ${a.nama}">` : a.emoji;
};
const rasioDaftar = (asal) => {
  let pic =
      asal &&
      asal.closest &&
      asal.closest(".card") &&
      asal.closest(".card").querySelector(".pic"),
    tmp = null;
  if (!pic) {
    tmp = document.createElement("div");
    tmp.className = "wrap";
    tmp.style.cssText =
      "position:absolute;left:0;right:0;top:0;visibility:hidden;pointer-events:none";
    tmp.innerHTML = `<div class="grid"><article class="card"><a class="pic"></a><button class="heart"></button><label class="cam"></label><div class="body"><h3>Nama</h3><p class="muted">Kucing, 2 tahun</p><div class="tags"><span class="pill">Tersedia</span><span class="pill">Steril</span><span class="pill">Ramah</span></div><a class="btn sm">Lihat detail</a></div></article></div>`;
    document.body.appendChild(tmp);
    pic = $(".pic", tmp);
  }
  const r = pic.getBoundingClientRect();
  if (tmp) tmp.remove();
  return r.width > 20 && r.height > 20 ? r.width / r.height : 16 / 9;
};

const tata = (iw, ih, W, H, cx, cy, b) => {
  const cover = Math.max(W / iw, H / ih),
    s = Math.min(Math.max(cover, (0.65 * Math.min(W, H)) / b), cover * 3);
  return {
    s,
    l: Math.min(0, Math.max(W - iw * s, W / 2 - cx * iw * s)),
    t: Math.min(0, Math.max(H - ih * s, H / 2 - cy * ih * s)),
  };
};
const aturFokus = (im) => {
  const k = im.src.lastIndexOf("#fokus="),
    ruang = im.parentElement;
  if (k < 0 || !im.naturalWidth || !ruang || !ruang.clientWidth) return;
  const [cx, cy, sz] = im.src
      .slice(k + 7)
      .split(",")
      .map(Number),
    iw = im.naturalWidth,
    ih = im.naturalHeight,
    { s, l, t } = tata(
      iw,
      ih,
      ruang.clientWidth,
      ruang.clientHeight,
      cx,
      cy,
      sz * iw,
    );
  Object.assign(im.style, {
    inset: "auto",
    left: l + "px",
    top: t + "px",
    width: iw * s + "px",
    height: ih * s + "px",
    objectFit: "fill",
  });
};
document.addEventListener(
  "load",
  (e) => e.target.tagName == "IMG" && aturFokus(e.target),
  true,
);
addEventListener("resize", () =>
  $$(".pic img,.big img,.th img").forEach(aturFokus),
);

const kecilkan = (file) =>
  new Promise((ok) => {
    const url = URL.createObjectURL(file),
      im = new Image();
    im.onerror = () => {
      URL.revokeObjectURL(url);
      ok(null);
    };
    im.onload = () => {
      const iw = im.width,
        ih = im.height,
        m = Math.min(iw, ih),
        box = document.createElement("div");
      let cx = 0.5,
        cy = 0.35,
        b = 0.35 * m,
        Sw,
        Sh,
        f,
        gx,
        gy,
        seret = false;
      box.id = "crop";
      box.setAttribute("role", "dialog");
      box.setAttribute("aria-modal", "true");
      box.setAttribute("aria-label", "Atur foto");
      box.innerHTML = `<div class="crop-kartu">
        <h3>Atur foto</h3>
        <p class="muted">Geser kotak putih ke <b>kepala hewan</b>, lalu atur ukurannya sampai pas. Bagian di dalam kotak akan selalu terlihat, baik di laptop maupun di HP.</p>
        <div class="crop-stage"><canvas tabindex="0" aria-label="Foto, ketuk atau seret untuk memindahkan kotak, atau pakai tombol panah"></canvas></div>
        <label class="crop-zoom">⬜ Ukuran kotak <input type="range" min="0.1" max="0.9" step="0.01" value="0.35" aria-label="Ukuran kotak"></label>
        <div class="crop-prev">
          <figure><canvas width="256" height="144" style="width:128px;height:72px"></canvas><figcaption>Daftar laptop</figcaption></figure>
          <figure><canvas width="144" height="192" style="width:72px;height:96px"></canvas><figcaption>Daftar HP</figcaption></figure>
          <figure><canvas width="216" height="144" style="width:108px;height:72px"></canvas><figcaption>Detail</figcaption></figure>
        </div>
        <div class="crop-aksi"><button type="button" class="btn ghost sm" data-x="batal">Batal</button><button type="button" class="btn sm" data-x="ok">Simpan foto</button></div>
      </div>`;
      document.body.appendChild(box);
      const st = $(".crop-stage", box),
        cv = $("canvas", st),
        c = cv.getContext("2d"),
        ukuran = $("input", box),
        prev = $$(".crop-prev canvas", box);
      const jepit = () => {
          b = Math.min(b, m);
          cx = Math.min(1 - b / 2 / iw, Math.max(b / 2 / iw, cx));
          cy = Math.min(1 - b / 2 / ih, Math.max(b / 2 / ih, cy));
        },
        lukis = () => {
          c.clearRect(0, 0, Sw, Sh);
          c.drawImage(im, gx, gy, iw * f, ih * f);
          const bs = b * f,
            bx = gx + cx * iw * f - bs / 2,
            by = gy + cy * ih * f - bs / 2;
          c.fillStyle = "rgba(0,0,0,.5)";
          c.beginPath();
          c.rect(gx, gy, iw * f, ih * f);
          c.rect(bx, by, bs, bs);
          c.fill("evenodd");
          c.strokeStyle = "#fff";
          c.lineWidth = 2.5;
          c.strokeRect(bx, by, bs, bs);
          prev.forEach((p) => {
            const x = p.getContext("2d"),
              W = p.clientWidth,
              H = p.clientHeight,
              { s, l, t } = tata(iw, ih, W, H, cx, cy, b);
            x.setTransform(2, 0, 0, 2, 0, 0);
            x.clearRect(0, 0, W, H);
            x.drawImage(im, l, t, iw * s, ih * s);
          });
        },
        ukur = () => {
          const r = devicePixelRatio || 1;
          Sw = st.clientWidth;
          Sh = st.clientHeight;
          cv.width = Sw * r;
          cv.height = Sh * r;
          c.setTransform(r, 0, 0, r, 0, 0);
          f = Math.min((Sw - 24) / iw, (Sh - 24) / ih);
          gx = (Sw - iw * f) / 2;
          gy = (Sh - ih * f) / 2;
          jepit();
          lukis();
        },
        pindah = (e) => {
          const r = cv.getBoundingClientRect();
          cx = (e.clientX - r.left - gx) / f / iw;
          cy = (e.clientY - r.top - gy) / f / ih;
          jepit();
          lukis();
        };
      ukur();
      addEventListener("resize", ukur);
      ukuran.oninput = () => {
        b = +ukuran.value * m;
        jepit();
        lukis();
      };
      cv.onpointerdown = (e) => {
        seret = true;
        cv.setPointerCapture(e.pointerId);
        pindah(e);
      };
      cv.onpointermove = (e) => seret && pindah(e);
      cv.onpointerup = cv.onpointercancel = () => (seret = false);
      cv.onkeydown = (e) => {
        const g = {
          ArrowLeft: [-1, 0],
          ArrowRight: [1, 0],
          ArrowUp: [0, -1],
          ArrowDown: [0, 1],
        }[e.key];
        if (!g) return;
        e.preventDefault();
        cx += g[0] * 0.01;
        cy += g[1] * 0.01;
        jepit();
        lukis();
      };
      const tutup = (hasil) => {
        removeEventListener("resize", ukur);
        document.removeEventListener("keydown", esc);
        box.remove();
        URL.revokeObjectURL(url);
        ok(hasil);
      };
      const esc = (e) => e.key == "Escape" && tutup(null);
      document.addEventListener("keydown", esc);
      $('[data-x="batal"]', box).onclick = () => tutup(null);
      $('[data-x="ok"]', box).onclick = () => {
        const k = Math.min(1, 800 / Math.max(iw, ih)),
          O = document.createElement("canvas");
        O.width = Math.round(iw * k);
        O.height = Math.round(ih * k);
        O.getContext("2d").drawImage(im, 0, 0, O.width, O.height);
        tutup(
          O.toDataURL("image/jpeg", 0.8) +
            `#fokus=${cx.toFixed(4)},${cy.toFixed(4)},${(b / iw).toFixed(4)}`,
        );
      };
      ukuran.focus();
    };
    im.src = url;
  });
const simpanFoto = (id, slot, url) => {
  const ov = LS.get("fotoHewan", {});
  ov[id] = ov[id] || (ANIMALS.find((a) => a.id == id).fotos || []).slice();
  ov[id][slot] = url;
  LS.set("fotoHewan", ov);
  location.reload();
};
document.addEventListener("change", async (e) => {
  const i = e.target.closest(".pf");
  if (i && i.files[0]) {
    const url = await kecilkan(i.files[0], i);
    i.value = "";
    if (url) simpanFoto(+i.dataset.id, +i.dataset.slot, url);
  }
});
const daftarJenis = () => [...new Set(ANIMALS.map((a) => a.jenis))];
const setStatus = (id, s) => {
  const st = LS.get("statusHewan", {});
  st[id] = s;
  LS.set("statusHewan", st);
};
const kelas = (s) =>
  s == "Tersedia" ? "ok" : s == "Sudah diadopsi" ? "adopted" : "wait";
const fav = () => LS.get("fav", []);
const card = (a) =>
  `<article class="card"><a href="detail.html?id=${a.id}" class="pic" style="background:${a.bg}" aria-label="Lihat ${a.nama}">${gambar(a)}</a><button class="heart ${fav().includes(a.id) ? "on" : ""}" data-id="${a.id}" aria-label="Simpan ${a.nama} ke favorit">♥</button><label class="cam" title="Ganti foto" aria-label="Ganti foto ${a.nama}">📷<input type="file" accept="image/*" class="pf" data-id="${a.id}" data-slot="0" hidden></label><div class="body"><h3>${a.nama}</h3><p class="muted">${a.jenis}, ${a.umur}</p><div class="tags"><span class="pill ${kelas(a.status)}">${a.status}</span>${a.tags.map((t) => `<span class="pill">${t}</span>`).join("")}</div><a class="btn sm" href="detail.html?id=${a.id}">Lihat detail</a></div></article>`;
document.addEventListener("click", (e) => {
  const h = e.target.closest(".heart");
  if (!h) return;
  const id = +h.dataset.id,
    f = fav(),
    i = f.indexOf(id);
  i < 0 ? f.push(id) : f.splice(i, 1);
  LS.set("fav", f);
  h.classList.toggle("on");
});

// Beranda
if ($("#featured"))
  $("#featured").innerHTML = ANIMALS.filter((a) => a.status == "Tersedia")
    .slice(0, 3)
    .map(card)
    .join("");

// Daftar + filter
if ($("#list")) {
  $("#jenis").innerHTML =
    '<option value="">Semua jenis</option>' +
    daftarJenis()
      .map((j) => `<option>${j}</option>`)
      .join("");
  let u = "";
  const r = () => {
    const q = $("#q").value.toLowerCase(),
      j = $("#jenis").value;
    const l = ANIMALS.filter(
      (a) =>
        a.nama.toLowerCase().includes(q) &&
        (!j || a.jenis == j) &&
        (!u || a.usia == u) &&
        a.status != "Sudah diadopsi",
    );
    $("#list").innerHTML = l.map(card).join("");
    $("#empty").hidden = l.length > 0;
    $("#count").textContent = `${l.length} hewan ditemukan`;
  };
  $("#q").oninput = r;
  $("#jenis").onchange = r;
  $$("#usia .chip").forEach(
    (b) =>
      (b.onclick = () => {
        u = b.dataset.v;
        $$("#usia .chip").forEach((x) => x.classList.toggle("on", x == b));
        r();
      }),
  );
  $("#reset").onclick = () => {
    $("#q").value = "";
    $("#jenis").value = "";
    $$("#usia .chip")[0].click();
  };
  r();
}

// Detail + galeri
if ($("#detail")) {
  const id = +new URLSearchParams(location.search).get("id");
  const a = ANIMALS.find((x) => x.id == id);
  if (!a) {
    $("#detail").innerHTML =
      '<div class="empty"><p>Hewan tidak ditemukan.</p><a class="btn" href="hewan.html">Kembali ke daftar</a></div>';
  } else {
    const bgs = [a.bg, "#FFF1D6", "#DDEBF7"];
    $("#detail").innerHTML =
      `<a href="hewan.html" class="back">Kembali ke daftar</a>
<div class="dgrid"><div>
<div class="big" id="big" style="background:${a.bg}">${gambar(a, 0)}</div>
<div class="thumbs">${bgs.map((b, i) => `<button class="th ${i ? "" : "on"}" style="background:${b}" data-b="${b}" data-i="${i}" aria-label="Foto ${i + 1}">${gambar(a, i)}</button>`).join("")}</div>
<div class="row"><label class="btn ghost sm" style="cursor:pointer">Ganti foto <span id="slotNo">1</span><input type="file" accept="image/*" class="pf" id="pfd" data-id="${a.id}" data-slot="0" hidden></label><button class="btn ghost sm" id="hapusFoto">Hapus foto ini</button></div>
<p class="muted">Pilih salah satu dari 3 foto, lalu klik Ganti foto.</p></div>
<div><h1>${a.nama}</h1><p class="muted">${a.jenis}, ${a.umur}</p>
<div class="tags"><span class="pill ${kelas(a.status)}">${a.status}</span>${a.tags.map((t) => `<span class="pill">${t}</span>`).join("")}</div>
<label>Ubah status<select id="ubahStatus"><option>Tersedia</option><option>Dalam proses</option><option>Sudah diadopsi</option></select></label>
<h2>Kepribadian</h2><p>${a.sifat}</p><h2>Ceritanya</h2><p>${a.cerita}</p>
${a.status == "Tersedia" ? `<a class="btn" href="adopsi.html?id=${a.id}">Ajukan adopsi ${a.nama}</a>` : '<p class="muted">Hewan ini belum bisa diajukan saat ini.</p>'}</div></div>`;

    let slot = 0;
    $$(".th").forEach((t) => {
      t.onclick = () => {
        slot = +t.dataset.i;
        $("#big").style.background = t.dataset.b;
        $("#big").innerHTML = gambar(a, slot);
        $("#pfd").dataset.slot = slot;
        $("#slotNo").textContent = slot + 1;
        $$(".th").forEach((x) => x.classList.toggle("on", x == t));
      };
    });
    $("#hapusFoto").onclick = () => simpanFoto(a.id, slot, "");
    $("#ubahStatus").value = a.status;
    $("#ubahStatus").onchange = (e) => {
      setStatus(a.id, e.target.value);
      location.reload();
    };
  }
}

// Form adopsi 3 langkah
if ($("#form")) {
  const st = $$(".step"),
    pr = $$("#prog li"),
    pid = +new URLSearchParams(location.search).get("id");
  let i = 0;
  $("#selh").innerHTML =
    '<option value="">Pilih hewan</option>' +
    ANIMALS.filter((a) => a.status == "Tersedia")
      .map(
        (a) =>
          `<option value="${a.nama}" ${a.id == pid ? "selected" : ""}>${a.nama} (${a.jenis})</option>`,
      )
      .join("");
  const show = (n) => {
    i = n;
    st.forEach((s, k) => s.classList.toggle("on", k == n));
    pr.forEach((p, k) => {
      p.classList.toggle("on", k == n);
      p.classList.toggle("ok", k < n);
    });
    $("#prev").hidden = !n;
    $("#next").textContent = n == 2 ? "Kirim pengajuan" : "Lanjut";
    $("#err").textContent = "";
  };
  const valid = () => {
    const bad = $$("input,select,textarea", st[i]).find(
      (f) => !f.checkValidity(),
    );
    if (bad) {
      $("#err").textContent =
        'Periksa kolom "' +
        bad.closest("label").firstChild.textContent.trim() +
        '": ' +
        (bad.validationMessage || "wajib diisi");
      bad.focus();
      return false;
    }
    return true;
  };
  $("#prev").onclick = () => show(i - 1);
  $("#next").onclick = () => {
    if (!valid()) return;
    if (i < 2) return show(i + 1);
    const d = Object.fromEntries(new FormData($("#form")));
    d.tgl = new Date().toLocaleDateString("id-ID");
    const l = LS.get("adopsi", []);
    l.push(d);
    LS.set("adopsi", l);
    const h = ANIMALS.find((a) => a.nama == d.hewan);
    if (h) setStatus(h.id, "Sudah diadopsi");
    if (h) setStatus(h.id, "Dalam proses");
    $("#form").hidden = $("#prog").hidden = true;
    $("#done").hidden = false;
    $("#done").innerHTML =
      `<h2>Pengajuan terkirim</h2><p>Terima kasih, ${d.nama}. Kami akan menghubungi ${d.email} dalam 1–2 hari kerja untuk mengatur kunjungan bertemu ${d.hewan}.</p><a class="btn" href="hewan.html">Lihat hewan lain</a>`;
    pesta();
  };
}

// Tambah hewan baru
if ($("#tambah")) {
  const sel = $("#jenisPilih");
  sel.innerHTML =
    '<option value="">Pilih</option>' +
    daftarJenis()
      .map((j) => `<option>${j}</option>`)
      .join("") +
    '<option value="__baru">+ Jenis baru...</option>';
  sel.onchange = () => {
    $("#jenisBaruWrap").hidden = sel.value != "__baru";
  };
  $("#tambah").onsubmit = async (e) => {
    e.preventDefault();
    const f = e.target;
    if (!f.checkValidity())
      return ($("#terr").textContent =
        "Lengkapi semua kolom yang wajib diisi.");
    const d = Object.fromEntries(new FormData(f));
    let jenis =
      d.jenisPilih == "__baru" ? $("#jenisBaru").value.trim() : d.jenisPilih;
    if (!jenis) return ($("#terr").textContent = "Isi nama jenis baru.");
    jenis = jenis.charAt(0).toUpperCase() + jenis.slice(1).toLowerCase();
    const baru = LS.get("hewanBaru", []);
    const file = $("#foto").files[0],
      foto = file ? await kecilkan(file, $("#foto")) : "";
    if (foto === null) return;
    baru.push({
      id: Date.now(),
      nama: d.nama,
      jenis,
      usia: d.usia,
      umur: d.umur,
      emoji: d.emoji,
      foto,
      bg: "#FFE9A8",
      status: "Tersedia",
      tags: d.tags ? d.tags.split(",").map((t) => t.trim()) : [],
      sifat: d.sifat,
      cerita: d.cerita,
    });
    LS.set("hewanBaru", baru);
    location.href = "hewan.html";
  };
}

// Kontak
if ($("#kontak"))
  $("#kontak").onsubmit = (e) => {
    e.preventDefault();
    if (![...e.target.elements].every((f) => f.checkValidity()))
      return ($("#kerr").textContent =
        "Lengkapi semua kolom dengan email yang valid.");
    e.target.hidden = true;
    $("#kok").hidden = false;
  };

function pesta() {
  const lama = $("#pesta");
  if (lama) lama.remove();
  const warna = [
    "#e63946",
    "#f4a261",
    "#2a9d8f",
    "#457b9d",
    "#e9c46a",
    "#f06a8a",
    "#8e6bd8",
  ];
  const acak = (a, b) => a + Math.random() * (b - a);
  const pilih = () => warna[Math.floor(Math.random() * warna.length)];
  const hemat = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const el = document.createElement("div");
  el.id = "pesta";
  let balon = "";
  for (let i = 0; i < (hemat ? 0 : 26); i++) {
    balon += `<i class="balon" style="left:${acak(0, 95)}%;--w:${pilih()};--d:${acak(0, 3).toFixed(2)}s;--t:${acak(5, 9).toFixed(2)}s;scale:${acak(0.8, 1.4).toFixed(2)}"></i>`;
  }
  el.innerHTML = `${hemat ? "" : "<canvas></canvas>"}${balon}
    <div class="pesta-kartu" role="status">
      <div class="pesta-emoji">🎉🐾🎈</div>
      <b>TERIMA KASIH TELAH ADOPSI HEWAN DI RUMAH SINGGAH</b>
      <button class="btn sm" type="button">Tutup</button>
    </div>`;
  document.body.appendChild(el);
  const tutup = () => {
    akhir = true;
    el.remove();
  };
  let akhir = false;
  $(".pesta-kartu button", el).onclick = tutup;
  setTimeout(tutup, 15000);
  if (hemat) return;

  const cv = $("canvas", el),
    c = cv.getContext("2d");
  let W, H;
  const ukur = () => {
    const r = devicePixelRatio || 1;
    W = cv.width = innerWidth * r;
    H = cv.height = innerHeight * r;
    c.setTransform(r, 0, 0, r, 0, 0);
    W = innerWidth;
    H = innerHeight;
  };
  ukur();
  const roket = [],
    percik = [],
    kertas = [];
  const mulai = performance.now();
  let berikut = 0;
  const meledak = (x, y) => {
    const w = pilih();
    for (let i = 0; i < 70; i++) {
      const a = (Math.PI * 2 * i) / 70,
        s = acak(1.5, 5.5);
      percik.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, l: 1, w });
    }
  };
  const gambar = (t) => {
    if (akhir) return;
    const lalu = t - mulai;
    c.clearRect(0, 0, W, H);
    if (lalu < 8000 && lalu > berikut) {
      berikut = lalu + 450;
      roket.push({
        x: acak(W * 0.15, W * 0.85),
        y: H,
        ty: acak(H * 0.12, H * 0.45),
      });
    }
    if (lalu < 7000) {
      for (let i = 0; i < 3; i++)
        kertas.push({
          x: acak(0, W),
          y: -10,
          vy: acak(2, 4.5),
          vx: acak(-1, 1),
          r: acak(0, 6),
          vr: acak(-0.2, 0.2),
          p: acak(6, 12),
          w: pilih(),
        });
    }
    for (let i = roket.length - 1; i >= 0; i--) {
      const r = roket[i];
      r.y -= 9;
      c.fillStyle = "#ffd166";
      c.fillRect(r.x - 1.5, r.y, 3, 12);
      if (r.y <= r.ty) {
        meledak(r.x, r.y);
        roket.splice(i, 1);
      }
    }
    for (let i = percik.length - 1; i >= 0; i--) {
      const p = percik[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.06;
      p.vx *= 0.985;
      p.l -= 0.014;
      if (p.l <= 0) {
        percik.splice(i, 1);
        continue;
      }
      c.globalAlpha = p.l;
      c.fillStyle = p.w;
      c.beginPath();
      c.arc(p.x, p.y, 2.6, 0, 7);
      c.fill();
    }
    c.globalAlpha = 1;
    for (let i = kertas.length - 1; i >= 0; i--) {
      const k = kertas[i];
      k.x += k.vx + Math.sin(k.y / 30);
      k.y += k.vy;
      k.r += k.vr;
      if (k.y > H + 20) {
        kertas.splice(i, 1);
        continue;
      }
      c.save();
      c.translate(k.x, k.y);
      c.rotate(k.r);
      c.fillStyle = k.w;
      c.fillRect(-k.p / 2, -k.p / 4, k.p, k.p / 2);
      c.restore();
    }
    if (lalu < 16000) requestAnimationFrame(gambar);
  };
  requestAnimationFrame(gambar);
  addEventListener("resize", ukur);
}
