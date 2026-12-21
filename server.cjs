var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// server.ts
var import_express = __toESM(require("express"), 1);
var import_path = __toESM(require("path"), 1);
var import_fs = __toESM(require("fs"), 1);
var import_vite = require("vite");

// src/data/initialData.ts
var INITIAL_MONITORS = [
  {
    id: "mh-01",
    ten: 'Dell Professional P2419H 24" IPS',
    khoaPhong: "Khoa Kh\xE1m B\u1EC7nh",
    maQuanLy: "MH-KKB-01",
    tinhTrang: "hoat_dong",
    ghiChu: "Ho\u1EA1t \u0111\u1ED9ng t\u1ED1t"
  },
  {
    id: "mh-02",
    ten: 'Dell UltraSharp U2422H 23.8"',
    khoaPhong: "Khoa Kh\xE1m B\u1EC7nh",
    maQuanLy: "MH-KKB-02",
    tinhTrang: "hoat_dong",
    ghiChu: "Ho\u1EA1t \u0111\u1ED9ng t\u1ED1t"
  },
  {
    id: "mh-03",
    ten: 'HP EliteDisplay E243 23.8"',
    khoaPhong: "Khoa C\u1EA5p C\u1EE9u",
    maQuanLy: "MH-KCC-01",
    tinhTrang: "hoat_dong",
    ghiChu: "M\xE0n h\xECnh tr\u1EF1c ca 24/7"
  },
  {
    id: "mh-04",
    ten: 'LG 24MP88HV-S 23.8" Full HD',
    khoaPhong: "Ph\xF2ng K\u1EBF To\xE1n",
    maQuanLy: "MH-KT-01",
    tinhTrang: "hoat_dong",
    ghiChu: "Ho\u1EA1t \u0111\u1ED9ng b\xECnh th\u01B0\u1EDDng"
  },
  {
    id: "mh-05",
    ten: 'Samsung S24R350 24" IPS 75Hz',
    khoaPhong: "Khoa D\u01B0\u1EE3c",
    maQuanLy: "MH-KD-01",
    tinhTrang: "hu_hong",
    ghiChu: "B\u1ECB s\u1ECDc m\xE0n h\xECnh, ch\u1EDD b\u1EA3o h\xE0nh"
  },
  {
    id: "mh-06",
    ten: 'ViewSonic VA2261-2 21.5"',
    khoaPhong: "Ph\xF2ng TCHC",
    maQuanLy: "MH-TCHC-01",
    tinhTrang: "thanh_ly",
    ghiChu: "H\u1ECFng ngu\u1ED3n, \u0111\xE3 l\xE0m th\u1EE7 t\u1EE5c thanh l\xFD"
  }
];
var INITIAL_COMPUTERS = [
  {
    id: "pc-01",
    maQuanLy: "PC-KKB-01",
    cauHinh: "Intel Core i5-10400 / SSD NVMe 256GB / Mainboard H410",
    ram: "8GB DDR4 2666MHz",
    viTriSuDung: "B\xE0n ti\u1EBFp nh\u1EADn b\u1EC7nh nh\xE2n s\u1ED1 1",
    khoaPhong: "Khoa Kh\xE1m B\u1EC7nh",
    maManHinh: "MH-KKB-01",
    namSuDung: 2021,
    nguyenGia: 145e5,
    tinhTrang: "hoat_dong",
    lichSuSuaChua: [
      {
        id: "rep-pc-01",
        ngaySua: "2023-05-12",
        noiDung: "Thay \u1ED5 c\u1EE9ng SSD 256GB h\u1ECFng c\u01A1",
        chiPhi: 85e4,
        donViSua: "C\xF4ng ty CNTT Phong V\u0169"
      },
      {
        id: "rep-pc-02",
        ngaySua: "2024-02-18",
        noiDung: "V\u1EC7 sinh tra keo t\u1EA3n nhi\u1EC7t, c\xE0i l\u1EA1i Windows 10 Pro",
        chiPhi: 2e5,
        donViSua: "T\u1ED5 CNTT"
      }
    ]
  },
  {
    id: "pc-02",
    maQuanLy: "PC-KKB-02",
    cauHinh: "Intel Core i3-12100 / SSD 512GB",
    ram: "16GB DDR4 3200MHz",
    viTriSuDung: "Ph\xF2ng kh\xE1m Ngo\u1EA1i s\u1ED1 3",
    khoaPhong: "Khoa Kh\xE1m B\u1EC7nh",
    maManHinh: "MH-KKB-02",
    namSuDung: 2022,
    nguyenGia: 128e5,
    tinhTrang: "hoat_dong",
    lichSuSuaChua: []
  },
  {
    id: "pc-03",
    maQuanLy: "PC-KCC-01",
    cauHinh: "Intel Core i7-11700 / SSD 512GB",
    ram: "16GB DDR4 3200MHz",
    viTriSuDung: "B\xE0n \u0111i\u1EC1u d\u01B0\u1EE1ng tr\u1EF1c C\u1EA5p C\u1EE9u",
    khoaPhong: "Khoa C\u1EA5p C\u1EE9u",
    maManHinh: "MH-KCC-01",
    namSuDung: 2021,
    nguyenGia: 189e5,
    tinhTrang: "hoat_dong",
    lichSuSuaChua: [
      {
        id: "rep-pc-03",
        ngaySua: "2023-11-05",
        noiDung: "Thay ngu\u1ED3n Corsair CV550 b\u1ECB s\u1EE5t \xE1p do \u0111i\u1EC7n ch\u1EADp",
        chiPhi: 125e4,
        donViSua: "Trung t\xE2m m\xE1y t\xEDnh B\xE1ch Khoa"
      }
    ]
  },
  {
    id: "pc-04",
    maQuanLy: "PC-KT-01",
    cauHinh: "Intel Core i5-11400 / SSD 512GB + HDD 1TB",
    ram: "16GB DDR4 3200MHz",
    viTriSuDung: "G\xF3c l\xE0m vi\u1EC7c K\u1EBF to\xE1n tr\u01B0\u1EDFng",
    khoaPhong: "Ph\xF2ng K\u1EBF To\xE1n",
    maManHinh: "MH-KT-01",
    namSuDung: 2020,
    nguyenGia: 162e5,
    tinhTrang: "hoat_dong",
    lichSuSuaChua: [
      {
        id: "rep-pc-04",
        ngaySua: "2022-08-20",
        noiDung: "N\xE2ng c\u1EA5p th\xEAm 1 thanh RAM 8GB v\xE0 l\u1EAFp th\xEAm HDD 1TB d\u1EEF li\u1EC7u",
        chiPhi: 18e5,
        donViSua: "T\u1ED5 CNTT B\u1EC7nh Vi\u1EC7n"
      }
    ]
  },
  {
    id: "pc-05",
    maQuanLy: "PC-KD-01",
    cauHinh: "Intel Core i3-9100 / HDD 1TB",
    ram: "4GB DDR4 2400MHz",
    viTriSuDung: "Qu\u1EA7y ph\xE1t thu\u1ED1c BHYT s\u1ED1 2",
    khoaPhong: "Khoa D\u01B0\u1EE3c",
    maManHinh: "MH-KD-01",
    namSuDung: 2019,
    nguyenGia: 95e5,
    tinhTrang: "hu_hong",
    lichSuSuaChua: [
      {
        id: "rep-pc-05",
        ngaySua: "2024-01-10",
        noiDung: "L\u1ED7i n\u1EA1p BIOS Mainboard, m\xE1y treo li\xEAn t\u1EE5c khi m\u1EDF PM Qu\u1EA3n l\xFD d\u01B0\u1EE3c",
        chiPhi: 45e4,
        donViSua: "C\u1EEDa h\xE0ng B\u1EC7nh vi\u1EC7n m\xE1y t\xEDnh"
      }
    ]
  },
  {
    id: "pc-06",
    maQuanLy: "PC-TCHC-01",
    cauHinh: "Intel Core 2 Duo E8400 / HDD 160GB",
    ram: "2GB DDR2",
    viTriSuDung: "Kho t\xE0i li\u1EC7u v\u0103n ph\xF2ng",
    khoaPhong: "Ph\xF2ng TCHC",
    maManHinh: "MH-TCHC-01",
    namSuDung: 2012,
    nguyenGia: 72e5,
    tinhTrang: "thanh_ly",
    lichSuSuaChua: [
      {
        id: "rep-pc-06",
        ngaySua: "2021-03-15",
        noiDung: "Thay t\u1EE5 ngu\u1ED3n mainboard c\u0169",
        chiPhi: 15e4,
        donViSua: "S\u1EEDa ch\u1EEFa t\u1EF1 do"
      }
    ]
  }
];
var INITIAL_PRINTERS = [
  {
    id: "pr-01",
    ten: "Canon LBP 2900 (In Laser tr\u1EAFng \u0111en)",
    khoaPhong: "Khoa Kh\xE1m B\u1EC7nh",
    maQuanLy: "IN-KKB-01",
    namSuDung: 2019,
    nguyenGia: 38e5,
    tinhTrang: "hoat_dong",
    lichSuSuaChua: [
      {
        id: "rep-pr-01",
        ngaySua: "2023-04-10",
        noiDung: "Thay bao l\u1EE5a, rulo \xE9p v\xE0 n\u1EA1p m\u1EF1c 12A",
        chiPhi: 35e4,
        donViSua: "M\u1EF1c in H\u1ED3ng H\xE0"
      },
      {
        id: "rep-pr-02",
        ngaySua: "2024-01-15",
        noiDung: "Thay h\u1ED9p m\u1EF1c (Cartridge 303) m\u1EDBi",
        chiPhi: 48e4,
        donViSua: "C\xF4ng ty An Ph\xE1t"
      }
    ]
  },
  {
    id: "pr-02",
    ten: "HP LaserJet Pro M404dn (In \u0111\u1EA3o m\u1EB7t t\u1EF1 \u0111\u1ED9ng / LAN)",
    khoaPhong: "Ph\xF2ng K\u1EBF To\xE1n",
    maQuanLy: "IN-KT-01",
    namSuDung: 2021,
    nguyenGia: 65e5,
    tinhTrang: "hoat_dong",
    lichSuSuaChua: [
      {
        id: "rep-pr-03",
        ngaySua: "2023-09-02",
        noiDung: "S\u1EEDa k\u1EB9t gi\u1EA5y khay 2, thay b\xE1nh xe cao su k\xE9o gi\u1EA5y",
        chiPhi: 25e4,
        donViSua: "T\u1ED5 CNTT"
      }
    ]
  },
  {
    id: "pr-03",
    ten: "Epson EcoTank L3210 (In m\xE0u \u0111a n\u0103ng)",
    khoaPhong: "Ph\xF2ng TCHC",
    maQuanLy: "IN-TCHC-01",
    namSuDung: 2022,
    nguyenGia: 49e5,
    tinhTrang: "hoat_dong",
    lichSuSuaChua: []
  },
  {
    id: "pr-04",
    ten: "Canon LBP 6030w (In wifi)",
    khoaPhong: "Khoa C\u1EA5p C\u1EE9u",
    maQuanLy: "IN-KCC-01",
    namSuDung: 2020,
    nguyenGia: 32e5,
    tinhTrang: "hu_hong",
    lichSuSuaChua: [
      {
        id: "rep-pr-04",
        ngaySua: "2024-03-01",
        noiDung: "Ch\xE1y card formatter do n\u1ED5 t\u1EE5 \u0111i\u1EC7n",
        chiPhi: 9e5,
        donViSua: "Trung t\xE2m b\u1EA3o h\xE0nh Canon"
      }
    ]
  },
  {
    id: "pr-05",
    ten: "HP LaserJet 1020",
    khoaPhong: "Khoa D\u01B0\u1EE3c",
    maQuanLy: "IN-KD-01",
    namSuDung: 2014,
    nguyenGia: 29e5,
    tinhTrang: "thanh_ly",
    lichSuSuaChua: [
      {
        id: "rep-pr-05",
        ngaySua: "2021-06-10",
        noiDung: "M\xF2n b\xE1nh r\u0103ng quay, h\u1ECFng c\u1EE5m s\u1EA5y kh\xF4ng s\u1EEDa \u0111\u01B0\u1EE3c",
        chiPhi: 0,
        donViSua: "Thanh l\xFD theo bi\xEAn b\u1EA3n"
      }
    ]
  }
];

// server.ts
async function startServer() {
  const app = (0, import_express.default)();
  const PORT = 3e3;
  app.use(import_express.default.json({ limit: "10mb" }));
  const DB_FILE = import_path.default.join(process.cwd(), "data", "db.json");
  function loadDatabase() {
    try {
      if (import_fs.default.existsSync(DB_FILE)) {
        const raw = import_fs.default.readFileSync(DB_FILE, "utf-8");
        const parsed = JSON.parse(raw);
        if (parsed.monitors && parsed.computers && parsed.printers) {
          return parsed;
        }
      }
    } catch (err) {
      console.error("Error reading db.json:", err);
    }
    const defaultData = {
      monitors: INITIAL_MONITORS,
      computers: INITIAL_COMPUTERS,
      printers: INITIAL_PRINTERS
    };
    try {
      const dir = import_path.default.dirname(DB_FILE);
      if (!import_fs.default.existsSync(dir)) {
        import_fs.default.mkdirSync(dir, { recursive: true });
      }
      import_fs.default.writeFileSync(DB_FILE, JSON.stringify(defaultData, null, 2), "utf-8");
    } catch (err) {
      console.error("Error creating default db.json:", err);
    }
    return defaultData;
  }
  function saveDatabase(data) {
    try {
      const dir = import_path.default.dirname(DB_FILE);
      if (!import_fs.default.existsSync(dir)) {
        import_fs.default.mkdirSync(dir, { recursive: true });
      }
      import_fs.default.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), "utf-8");
      return true;
    } catch (err) {
      console.error("Error saving db.json:", err);
      return false;
    }
  }
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", time: (/* @__PURE__ */ new Date()).toISOString() });
  });
  app.post("/api/auth/login", (req, res) => {
    const { password, username } = req.body;
    if (password === "admin" && (!username || username === "admin")) {
      res.json({ success: true, user: { username: "admin", role: "Qu\u1EA3n tr\u1ECB vi\xEAn (Admin)" } });
    } else {
      res.status(401).json({ success: false, message: "M\u1EADt kh\u1EA9u kh\xF4ng \u0111\xFAng!" });
    }
  });
  app.get("/api/data", (_req, res) => {
    const data = loadDatabase();
    res.json(data);
  });
  app.post("/api/data", (req, res) => {
    const { monitors, computers, printers } = req.body;
    if (Array.isArray(monitors) && Array.isArray(computers) && Array.isArray(printers)) {
      const ok = saveDatabase({ monitors, computers, printers });
      if (ok) {
        res.json({ success: true, message: "\u0110\xE3 l\u01B0u d\u1EEF li\u1EC7u th\xE0nh c\xF4ng" });
      } else {
        res.status(500).json({ success: false, message: "Kh\xF4ng th\u1EC3 ghi file d\u1EEF li\u1EC7u" });
      }
    } else {
      res.status(400).json({ success: false, message: "D\u1EEF li\u1EC7u g\u1EEDi l\xEAn kh\xF4ng \u0111\xFAng \u0111\u1ECBnh d\u1EA1ng" });
    }
  });
  app.post("/api/data/reset", (_req, res) => {
    const defaultData = {
      monitors: INITIAL_MONITORS,
      computers: INITIAL_COMPUTERS,
      printers: INITIAL_PRINTERS
    };
    saveDatabase(defaultData);
    res.json({ success: true, data: defaultData });
  });
  if (process.env.NODE_ENV !== "production") {
    const vite = await (0, import_vite.createServer)({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = import_path.default.join(process.cwd(), "dist");
    app.use(import_express.default.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(import_path.default.join(distPath, "index.html"));
    });
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}
startServer();
//# sourceMappingURL=server.cjs.map
