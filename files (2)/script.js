/* =========================================================
   ทุเรียนคิง (Durian King) — ร้านขายทุเรียนออนไลน์
   ไฟล์นี้รวม "ฟังก์ชันเซต" (Set Theory) + Boolean Logic + if-else
   ที่ใช้ร่วมกันทุกหน้าของเว็บไซต์
   ========================================================= */

const IMG = (file) => `https://commons.wikimedia.org/wiki/Special:FilePath/${file}?width=600`;

/* ---------- 1) ข้อมูลสินค้า (Domain / Universe) ---------- */
const PRODUCTS = [
  { id: 1, name: "หมอนทองเกรดพรีเมียม",   category: "สด",     price: 450, discount: 15, recommended: true,  inStock: true,  img: IMG("Durian_Fruit.JPG") },
  { id: 2, name: "ก้านยาว",               category: "สด",     price: 380, discount: 0,  recommended: true,  inStock: true,  img: IMG("Durian_fruit_singapore.jpg") },
  { id: 3, name: "ชะนี",                  category: "สด",     price: 320, discount: 10, recommended: false, inStock: true,  img: IMG("Buah_durian.jpg") },
  { id: 4, name: "พวงมณี",                category: "สด",     price: 550, discount: 20, recommended: true,  inStock: true,  img: IMG("Durian.jpg") },
  { id: 5, name: "กระดุมทอง",             category: "สด",     price: 400, discount: 0,  recommended: false, inStock: false, img: IMG("Owoce_Durian.jpg") },
  { id: 6, name: "หมอนทองแช่แข็ง (แกะเนื้อ)", category: "แช่แข็ง", price: 320, discount: 12, recommended: true,  inStock: true,  img: IMG("Durian_Fruit_in_Yunnan.jpg") },
  { id: 7, name: "ทุเรียนกวนโบราณ",       category: "แปรรูป", price: 180, discount: 0,  recommended: true,  inStock: true,  img: IMG("Durian_Fruit.JPG") },
  { id: 8, name: "ทองหยอดทุเรียน",        category: "แปรรูป", price: 150, discount: 25, recommended: false, inStock: true,  img: IMG("Buah_durian.jpg") },
  { id: 9, name: "ทุเรียนทอดกรอบ",        category: "ทอด",    price: 120, discount: 10, recommended: true,  inStock: true,  img: IMG("Durian.jpg") },
  { id: 10, name: "เค้กทุเรียน",          category: "แปรรูป", price: 250, discount: 0,  recommended: false, inStock: true,  img: IMG("Owoce_Durian.jpg") },
];

const CATEGORIES = ["สด", "แช่แข็ง", "แปรรูป", "ทอด"];

/* =========================================================
   2) SET THEORY — นิยามเซต A และ B ของเว็บไซต์
   Universe (U)  = PRODUCTS ทั้งหมด
   Set A         = สินค้าที่ "ลดราคา"        (discount > 0)
   Set B         = สินค้าที่ "แนะนำ/ขายดี"    (recommended === true)
   ทุกฟังก์ชันด้านล่างทำงานบน "เซตของ id สินค้า" (JS Set)
   ========================================================= */
function getSetA() {                       // Set A: ลดราคา
  return new Set(PRODUCTS.filter(p => p.discount > 0).map(p => p.id));
}
function getSetB() {                       // Set B: แนะนำ
  return new Set(PRODUCTS.filter(p => p.recommended).map(p => p.id));
}
function setIntersection(a, b) {           // A ∩ B
  return new Set([...a].filter(x => b.has(x)));
}
function setUnion(a, b) {                  // A ∪ B
  return new Set([...a, ...b]);
}
function setDifference(a, b) {             // A - B
  return new Set([...a].filter(x => !b.has(x)));
}
function idsToProducts(idSet) {
  return PRODUCTS.filter(p => idSet.has(p.id));
}

/* =========================================================
   3) LOGIC / BOOLEAN LOGIC / เงื่อนไข if-else
   ใช้ตัดสินใจว่าสินค้าแต่ละชิ้นจะแสดง badge / ราคาอย่างไร
   ========================================================= */

// คืนป้าย badge ของสินค้าหนึ่งชิ้น โดยใช้ if-else + boolean logic
function getBadges(product) {
  const badges = [];
  const inA = product.discount > 0;          // สมาชิกของ Set A
  const inB = product.recommended === true;  // สมาชิกของ Set B

  if (!product.inStock) {
    badges.push({ text: "สินค้าหมด", cls: "out" });
    return badges; // สินค้าหมด ไม่ต้องแสดง badge อื่น
  }
  if (inA && inB) {
    badges.push({ text: "ห้ามพลาด (A ∩ B)", cls: "pick" }); // ลด + แนะนำ
  } else {
    if (inA) badges.push({ text: `ลด ${product.discount}%`, cls: "discount" });
    if (inB) badges.push({ text: "แนะนำ", cls: "pick" });
  }
  return badges;
}

// คำนวณราคาต่อหน่วยจริง โดยใช้เงื่อนไข if-else (ลดราคา)
function getUnitPrice(product) {
  if (product.discount > 0) {
    return Math.round(product.price * (1 - product.discount / 100));
  } else {
    return product.price;
  }
}

/* คำนวณราคารวมของ "รายการหนึ่งบรรทัดในตะกร้า"
   เงื่อนไข Boolean ที่ใช้:
   - ซื้อ >= 5 กิโลกรัม  -> ลดเพิ่มอีก 5% (ส่วนลดปริมาณ)
   - เป็นสมาชิก (isMember) AND ยอดตะกร้า > 0 -> ลดเพิ่มอีก 5%
   เขียนด้วย if-else ล้วน ๆ เพื่อให้เห็นการประยุกต์ตรรกะ */
function calcLineTotal(product, qty, isMember) {
  let unit = getUnitPrice(product);
  const bulk = qty >= 5;

  if (bulk && isMember) {
    unit = unit * 0.90; // ลดซ้อน 5% + 5%
  } else if (bulk || isMember) {
    unit = unit * 0.95;
  } else {
    unit = unit; // ไม่มีส่วนลดเพิ่ม
  }
  return Math.round(unit * qty);
}

/* =========================================================
   4) CART — เก็บใน localStorage เพื่อให้ใช้ร่วมกันทุกหน้า
   ========================================================= */
const CART_KEY = "durianking_cart";

function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
  catch (e) { return []; }
}
function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}
function addToCart(productId, qty = 1) {
  const cart = getCart();
  const existing = cart.find(c => c.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: productId, qty });
  }
  saveCart(cart);
}
function removeFromCart(productId) {
  saveCart(getCart().filter(c => c.id !== productId));
}
function setCartQty(productId, qty) {
  const cart = getCart();
  const item = cart.find(c => c.id === productId);
  if (item) item.qty = Math.max(1, qty);
  saveCart(cart);
}
function updateCartCount() {
  const el = document.getElementById("cart-count");
  if (!el) return;
  const total = getCart().reduce((sum, c) => sum + c.qty, 0);
  el.textContent = total;
}

/* =========================================================
   5) RENDER HELPERS (ใช้ร่วมกันหลายหน้า)
   ========================================================= */
function renderBadges(product) {
  return getBadges(product)
    .map(b => `<span class="badge ${b.cls}">${b.text}</span>`)
    .join("");
}

function productCardHTML(product) {
  const unit = getUnitPrice(product);
  const hasDiscount = product.discount > 0;
  return `
    <article class="card">
      <div class="thumb">
        <div class="badges">${renderBadges(product)}</div>
        <img src="${product.img}" alt="${product.name}" loading="lazy">
      </div>
      <div class="card-body">
        <span class="cat">${product.category}</span>
        <h3>${product.name}</h3>
        <div class="price-row">
          <span class="price ${hasDiscount ? "" : "no-discount"}">${unit.toLocaleString()} บาท/กก.</span>
          ${hasDiscount ? `<span class="price-old">${product.price.toLocaleString()}</span>` : ""}
        </div>
        <button class="add-btn" ${product.inStock ? "" : "disabled"}
          onclick="addToCart(${product.id}); this.textContent='เพิ่มแล้ว ✓';">
          ${product.inStock ? "ใส่ตะกร้า" : "สินค้าหมด"}
        </button>
      </div>
    </article>`;
}

function renderGrid(containerId, products) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = products.length
    ? products.map(productCardHTML).join("")
    : `<p class="empty-note">ไม่มีสินค้าตามเงื่อนไขที่เลือก</p>`;
}

// วาดสรุปข้อมูลเซต A, B ในแผงคณิตศาสตร์ (ใช้ในหน้า index)
function renderMathPanel() {
  const A = getSetA(), B = getSetB();
  const AiB = setIntersection(A, B);
  const AuB = setUnion(A, B);
  const set = (id, val) => { const e = document.getElementById(id); if (e) e.textContent = val; };
  set("count-a", A.size);
  set("count-b", B.size);
  set("count-aib", AiB.size);
  set("count-aub", AuB.size);
}

document.addEventListener("DOMContentLoaded", updateCartCount);
