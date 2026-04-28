import { useState, useEffect } from "react";

// ── Backend API base URL ──────────────────────────────────
const API = "http://localhost:8080/api";

// ── API helper ────────────────────────────────────────────
const api = {
  post: (url, data) => fetch(`${API}${url}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  }).then(r => r.json()),

  get: (url) => fetch(`${API}${url}`).then(r => r.json()),

  put: (url, data) => fetch(`${API}${url}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  }).then(r => r.json()),

  del: (url) => fetch(`${API}${url}`, { method: "DELETE" }).then(r => r.json()),
};

// ─────────────────────────────────────────────────────────
//  ShopEase — Built from YOUR real product images
//  Images load directly from your Google Drive folder
//  Format: https://drive.google.com/thumbnail?id=FILE_ID&sz=w400
// ─────────────────────────────────────────────────────────

// Users are now stored in MySQL database (shopease_db.users table)
// Any username/password added to the DB will work for login
// Default seeded users: admin/admin123, user/user123
// Add more users via Admin Dashboard → Users → Add User

// Helper to build Google Drive thumbnail URL
// ── IMAGE HELPER ─────────────────────────────────────────────
// Images are stored locally in: shopease/public/images/
// Download all images from your Google Drive and place them there
// Filename must match exactly what's written in img: field below
const img = (filename) => `/images/${filename}`;

// Helper: convert filename to clean product name
// e.g. "women_cordset.jpg" → "Cord Set"
//      "Women Yellow Kurta.jpg" → "Yellow Kurta"
//      "MAnipuri Saree.jpg" → "Manipuri Saree"
const clean = (filename) =>
  filename
    .replace(/\.(jpg|jpeg|png|webp)$/i, "")
    .replace(/^(women_?|men_?|kids_?|child_?)/i, "")
    .replace(/[_]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase());

const CATS = ["Women's Clothing", "Men's Clothing", "Kids", "Footwear", "Accessories"];

const PRODUCTS = {

  // ══════════════════════════════════════════════
  //  WOMEN'S CLOTHING — 27 products
  // ══════════════════════════════════════════════
  "Women's Clothing": [
    { id: 1,  name: clean("MAnipuri Saree.jpg"),        price: 2799, img: img("MAnipuri Saree.jpg") , rating: 4.2, reviews: 120 },
    { id: 2,  name: clean("women_cordset.jpg"),          price: 1899, img: img("women_cordset.jpg") , rating: 3.8, reviews: 85 },
    { id: 3,  name: clean("women_whiteFrock.jpg"),       price: 1599, img: img("women_whiteFrock.jpg") , rating: 4.5, reviews: 200 },
    { id: 4,  name: clean("women_frock.jpg"),            price: 1299, img: img("women_frock.jpg") , rating: 4.0, reviews: 65 },
    { id: 5,  name: clean("short_skirt.jpg"),            price: 999,  img: img("short_skirt.jpg") , rating: 3.5, reviews: 48 },
    { id: 6,  name: clean("Women Yellow Kurta.jpg"),     price: 1199, img: img("Women Yellow Kurta.jpg") , rating: 4.8, reviews: 310 },
    { id: 7,  name: clean("women_shirt.jpg"),            price: 899,  img: img("women_shirt.jpg") , rating: 4.1, reviews: 92 },
    { id: 8,  name: clean("Black-Tshirt.jpg"),           price: 699,  img: img("Black-Tshirt.jpg") , rating: 3.9, reviews: 77 },
    { id: 9,  name: clean("Women white LongDress.jpg"),  price: 2299, img: img("Women white LongDress.jpg") , rating: 4.6, reviews: 185 },
    { id: 10, name: clean("women_saree.jpg"),            price: 3499, img: img("women_saree.jpg") , rating: 4.3, reviews: 140 },
    { id: 11, name: clean("women_twopiece.jpg"),         price: 1799, img: img("women_twopiece.jpg") , rating: 3.7, reviews: 55 },
    { id: 12, name: clean("white_pullover.jpg"),         price: 1499, img: img("white_pullover.jpg") , rating: 4.4, reviews: 170 },
    { id: 13, name: clean("Women_Ripped Jeans.jpg"),     price: 1999, img: img("Women_Ripped Jeans.jpg") , rating: 4.0, reviews: 88 },
    { id: 14, name: clean("Women Purple Top.jpg"),       price: 799,  img: img("Women Purple Top.jpg") , rating: 4.7, reviews: 245 },
    { id: 15, name: clean("women Pink Cordset.jpg"),     price: 1699, img: img("women Pink Cordset.jpg") , rating: 3.6, reviews: 42 },
    { id: 16, name: clean("women_bodycon_dress.jpg"),    price: 1599, img: img("women_bodycon_dress.jpg") , rating: 4.2, reviews: 115 },
    { id: 17, name: clean("Women_EthnicWear.jpg"),       price: 2199, img: img("Women_EthnicWear.jpg") , rating: 4.9, reviews: 290 },
    { id: 18, name: clean("women_jeans.jpg"),            price: 1899, img: img("women_jeans.jpg") , rating: 3.8, reviews: 73 },
    { id: 19, name: clean("Yellow Party Wear.jpg"),      price: 2599, img: img("Yellow Party Wear.jpg") , rating: 4.1, reviews: 98 },
    { id: 20, name: clean("Women_Sweater.jpg"),          price: 1399, img: img("Women_Sweater.jpg") , rating: 4.5, reviews: 160 },
    { id: 21, name: clean("Women_BlackTrouser.jpg"),     price: 1199, img: img("Women_BlackTrouser.jpg") , rating: 3.9, reviews: 62 },
    { id: 22, name: clean("women_poncho.jpg"),           price: 1299, img: img("women_poncho.jpg") , rating: 4.3, reviews: 135 },
    { id: 23, name: clean("long_skirt.jpg"),             price: 1099, img: img("long_skirt.jpg") , rating: 4.6, reviews: 220 },
    { id: 24, name: clean("white_tee.jpg"),              price: 599,  img: img("white_tee.jpg") , rating: 4.0, reviews: 81 },
    { id: 25, name: clean("leather jacket.jpg"),         price: 3999, img: img("leather jacket.jpg") , rating: 3.7, reviews: 58 },
    { id: 26, name: clean("women_gown.jpg"),             price: 2899, img: img("women_gown.jpg") , rating: 4.4, reviews: 175 },
    { id: 27, name: clean("women_partyWear.jpg"),        price: 2499, img: img("women_partyWear.jpg") , rating: 4.8, reviews: 260 },
  ],

  // ══════════════════════════════════════════════
  //  MEN'S CLOTHING — 27 products
  // ══════════════════════════════════════════════
  "Men's Clothing": [
    { id: 101, name: clean("Men_LeafPrintShirt.jpg"),      price: 1099, img: img("Men_LeafPrintShirt.jpg") , rating: 4.2, reviews: 120 },
    { id: 102, name: clean("Men Grey Formal Suit.jpg"),    price: 5999, img: img("Men Grey Formal Suit.jpg") , rating: 3.8, reviews: 85 },
    { id: 103, name: clean("Men EthnicWear.jpg"),          price: 2199, img: img("Men EthnicWear.jpg") , rating: 4.5, reviews: 200 },
    { id: 104, name: clean("Men_casual Shirt.jpg"),        price: 999,  img: img("Men_casual Shirt.jpg") , rating: 4.0, reviews: 65 },
    { id: 105, name: clean("Grey Coat.jpg"),               price: 4499, img: img("Grey Coat.jpg") , rating: 3.5, reviews: 48 },
    { id: 106, name: clean("Men Black Party Suit.jpg"),    price: 6499, img: img("Men Black Party Suit.jpg") , rating: 4.8, reviews: 310 },
    { id: 107, name: clean("Box Print Shirt.jpg"),         price: 1199, img: img("Box Print Shirt.jpg") , rating: 4.1, reviews: 92 },
    { id: 108, name: clean("Black_TrackPant.jpg"),         price: 899,  img: img("Black_TrackPant.jpg") , rating: 3.9, reviews: 77 },
    { id: 109, name: clean("Men_FormalSuit.jpg"),          price: 5499, img: img("Men_FormalSuit.jpg") , rating: 4.6, reviews: 185 },
    { id: 110, name: clean("Black_FormalPant.jpg"),        price: 1499, img: img("Black_FormalPant.jpg") , rating: 4.3, reviews: 140 },
    { id: 111, name: "White Tee",                          price: 699,  img: img("white_tee.jpg") , rating: 3.7, reviews: 55 },
    { id: 112, name: clean("Men_Shervani.jpg"),            price: 7999, img: img("Men_Shervani.jpg") , rating: 4.4, reviews: 170 },
    { id: 113, name: clean("Men_Black_PartyWear.jpg"),     price: 3499, img: img("Men_Black_PartyWear.jpg") , rating: 4.0, reviews: 88 },
    { id: 114, name: "White Pullover",                     price: 1599, img: img("white_pullover.jpg") , rating: 4.7, reviews: 245 },
    { id: 115, name: clean("Men Blue Ethnic.jpg"),         price: 1899, img: img("Men Blue Ethnic.jpg") , rating: 3.6, reviews: 42 },
    { id: 116, name: clean("Trekking_jacket.jpg"),         price: 3299, img: img("Trekking_jacket.jpg") , rating: 4.2, reviews: 115 },
    { id: 117, name: clean("men_jeans.jpg"),               price: 1999, img: img("men_jeans.jpg") , rating: 4.9, reviews: 290 },
    { id: 118, name: "Leather Jacket",                     price: 5999, img: img("leather jacket.jpg") , rating: 3.8, reviews: 73 },
    { id: 119, name: clean("men_kurta.jpg"),               price: 1299, img: img("men_kurta.jpg") , rating: 4.1, reviews: 98 },
    { id: 120, name: clean("Men Blue Formal Suit.jpg"),    price: 5999, img: img("Men Blue Formal Suit.jpg") , rating: 4.5, reviews: 160 },
    { id: 121, name: clean("Men_Blue FormalShirt.jpg"),    price: 1299, img: img("Men_Blue FormalShirt.jpg") , rating: 3.9, reviews: 62 },
    { id: 122, name: clean("Grey Shirt.jpg"),              price: 1099, img: img("Grey Shirt.jpg") , rating: 4.3, reviews: 135 },
    { id: 123, name: clean("Men_White FormalShirt.jpg"),   price: 1199, img: img("Men_White FormalShirt.jpg") , rating: 4.6, reviews: 220 },
    { id: 124, name: "Black T-Shirt",                      price: 699,  img: img("Black-Tshirt.jpg") , rating: 4.0, reviews: 81 },
    { id: 125, name: clean("Printed Casual Shirt.jpg"),    price: 1099, img: img("Printed Casual Shirt.jpg") , rating: 3.7, reviews: 58 },
    { id: 126, name: clean("Men_Pink_Kurta.jpg"),          price: 1499, img: img("Men_Pink_Kurta.jpg") , rating: 4.4, reviews: 175 },
    { id: 127, name: clean("Black Casual T-shirt.jpg"),    price: 799,  img: img("Black Casual T-shirt.jpg") , rating: 4.8, reviews: 260 },
  ],
  // ══════════════════════════════════════════════
  //  KIDS — 13 products
  // ══════════════════════════════════════════════
  "Kids": [
    { id: 201, name: "Baby Woolen Cap",    price: 399,  img: img("Baby_Woolen cap.jpg") , rating: 4.2, reviews: 120 },
    { id: 202, name: "Boy Party Suit",     price: 1899, img: img("Boy_PartySuit.jpg") , rating: 3.8, reviews: 85 },
    { id: 203, name: "Fairy Dress",        price: 999,  img: img("Fairy_dress.jpg") , rating: 4.5, reviews: 200 },
    { id: 204, name: "Girls Sports Fit",   price: 849,  img: img("GIrls_SportsFit.jpg") , rating: 4.0, reviews: 65 },
    { id: 205, name: "Kids Frock",         price: 799,  img: img("kids_frock.jpg") , rating: 3.5, reviews: 48 },
    { id: 206, name: "Kids Green Pullover",price: 699,  img: img("Kids_Green_Pullover.jpg") , rating: 4.8, reviews: 310 },
    { id: 207, name: "Kids Scarf",         price: 299,  img: img("Kids_Scarf.jpg") , rating: 4.1, reviews: 92 },
    { id: 208, name: "Kids Sweater",       price: 799,  img: img("Kids_sweater.jpg") , rating: 3.9, reviews: 77 },
    { id: 209, name: "White Baby Suit",    price: 599,  img: img("White_BabySuit.jpg") , rating: 4.6, reviews: 185 },
    { id: 210, name: "Brown Sweater",      price: 749,  img: img("Brown Sweater.jpg") , rating: 4.3, reviews: 140 },
    { id: 211, name: "Kids Blue Tee",      price: 449,  img: img("Kids_blueTee.jpg") , rating: 3.7, reviews: 55 },
    { id: 212, name: "Kids Pair Set",      price: 999,  img: img("kids_pairset.jpg") , rating: 4.4, reviews: 170 },
    { id: 213, name: "Peach Frock",        price: 849,  img: img("Peach_frock.jpg") , rating: 4.0, reviews: 88 },
  ],

  // ══════════════════════════════════════════════
  //  FOOTWEAR — 17 products
  // ══════════════════════════════════════════════
  "Footwear": [
    { id: 301, name: "Crocs White",              price: 999,  img: img("Crocks-white.jpg") , rating: 4.2, reviews: 120 },
    { id: 302, name: "Grey Sports Shoes",        price: 1799, img: img("Grey SportsShoes.jpg") , rating: 3.8, reviews: 85 },
    { id: 303, name: "Black Formal Shoes",       price: 2299, img: img("Men_Black Formal Shoes.jpg") , rating: 4.5, reviews: 200 },
    { id: 304, name: "Neon Green Sport Shoes",   price: 1999, img: img("Neon-Green SportShoes.jpg") , rating: 4.0, reviews: 65 },
    { id: 305, name: "White Formal Heels",       price: 1599, img: img("White Formal Heels.jpg") , rating: 3.5, reviews: 48 },
    { id: 306, name: "White Shoes",              price: 1299, img: img("White Shoes.jpg") , rating: 4.8, reviews: 310 },
    { id: 307, name: "Black Boot Heels",         price: 2499, img: img("Women Black bootHeals.jpg") , rating: 4.1, reviews: 92 },
    { id: 308, name: "Black Heels",              price: 1899, img: img("Women Black Heels.jpg") , rating: 3.9, reviews: 77 },
    { id: 309, name: "Coloured Shoes",           price: 1699, img: img("Women Coloured Shoes.jpg") , rating: 4.6, reviews: 185 },
    { id: 310, name: "Golden Shoes",             price: 2199, img: img("Women Golden shoes.jpg") , rating: 4.3, reviews: 140 },
    { id: 311, name: "Sparkle Heels",            price: 2399, img: img("Women Sparkle Heels.jpg") , rating: 3.7, reviews: 55 },
    { id: 312, name: "White Gum Boots",          price: 1499, img: img("Women White GumBoots.jpg") , rating: 4.4, reviews: 170 },
    { id: 313, name: "Brown Formal Shoes",       price: 2199, img: img("Men Brown Formal Shoes.jpg") , rating: 4.0, reviews: 88 },
    { id: 314, name: "Partywear Heels",          price: 1999, img: img("Partywear Heels.jpg") , rating: 4.7, reviews: 245 },
    { id: 315, name: "White Peach Shoes",        price: 1599, img: img("White-Peach Shoes.jpg") , rating: 3.6, reviews: 42 },
    { id: 316, name: "Brown Sandals",            price: 1299, img: img("Women Brown Sandals.jpg") , rating: 4.2, reviews: 115 },
    { id: 317, name: "Women Sandals",            price: 999,  img: img("Women Sandals.jpg") , rating: 4.9, reviews: 290 },
  ],

  // ══════════════════════════════════════════════
  //  ACCESSORIES — 14 products
  // ══════════════════════════════════════════════
  "Accessories": [
    { id: 401, name: "Black Watch",          price: 2499, img: img("Black Watch.jpg") , rating: 4.2, reviews: 120 },
    { id: 402, name: "Black Purse",          price: 1299, img: img("Black_Purse.jpg") , rating: 3.8, reviews: 85 },
    { id: 403, name: "Golden Earrings",      price: 699,  img: img("Golden Earrings.jpg") , rating: 4.5, reviews: 200 },
    { id: 404, name: "Black Sunglasses",     price: 999,  img: img("Men Black Sunglasses.jpg") , rating: 4.0, reviews: 65 },
    { id: 405, name: "Blue Watch",           price: 2999, img: img("Men Blue Watch.jpg") , rating: 3.5, reviews: 48 },
    { id: 406, name: "Brown Sunglasses",     price: 1199, img: img("Men Brown Sunglasses.jpg") , rating: 4.8, reviews: 310 },
    { id: 407, name: "Golden Watch",         price: 3499, img: img("Men Golden Watch.jpg") , rating: 4.1, reviews: 92 },
    { id: 408, name: "Men Watch",            price: 1999, img: img("Men Watch.jpg") , rating: 3.9, reviews: 77 },
    { id: 409, name: "Pearl Gold Chain",     price: 1499, img: img("Pearl-Gold Chain.jpg") , rating: 4.6, reviews: 185 },
    { id: 410, name: "Pink Purse",           price: 1099, img: img("Pink Purse.jpg") , rating: 4.3, reviews: 140 },
    { id: 411, name: "Stone Earrings",       price: 599,  img: img("Stone Earrings.jpg") , rating: 3.7, reviews: 55 },
    { id: 412, name: "Stone Necklace",       price: 899,  img: img("Stone Necklace.jpg") , rating: 4.4, reviews: 170 },
    { id: 413, name: "Leaf Chain",           price: 799,  img: img("Women LeafChain.jpg") , rating: 4.0, reviews: 88 },
    { id: 414, name: "Women Sunglasses",     price: 1099, img: img("Women Sunglasses.jpg") , rating: 4.7, reviews: 245 },
  ],
};

const fmt   = (n) => `₹${n.toLocaleString("en-IN")}`;
const genId = () => "SE" + Math.random().toString(36).slice(2, 8).toUpperCase();

// ── Original ShopEase CSS (the design you liked) ──────────
const css = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;700&family=DM+Sans:wght@300;400;500;600&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{
  --bg:#FAF7F2;--dark:#1C1C1E;--gray:#8A8A8E;--gold:#C9A84C;
  --rose:#C4756A;--white:#fff;--border:#E8E8E8;--r:14px;--rs:10px;
  --sh:0 4px 20px rgba(0,0,0,.08);--shh:0 12px 40px rgba(0,0,0,.15);
}
body{font-family:'DM Sans',sans-serif;background:var(--bg);color:var(--dark)}

/* LOGIN */
.lp{min-height:100vh;display:grid;grid-template-columns:1fr 1fr}
.lv{background:linear-gradient(140deg,#1C1C1E,#3A2E2A);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:60px;position:relative;overflow:hidden}
.lv::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at 25% 75%,#C9A84C1A,transparent 55%),radial-gradient(ellipse at 75% 25%,#C4756A10,transparent 50%)}
.lb{position:relative;z-index:1;text-align:center}
.lb h1{font-family:'Playfair Display',serif;font-size:54px;color:#fff;letter-spacing:-1px}
.lb h1 span{color:var(--gold)}
.lb p{color:#888;margin-top:10px;font-size:14px;letter-spacing:3px;text-transform:uppercase}
.ltag{position:relative;z-index:1;margin-top:50px;color:#555;font-size:14px;line-height:1.9;max-width:300px;text-align:center}
.lf{background:#fff;display:flex;align-items:center;justify-content:center;padding:60px}
.lbox{width:100%;max-width:380px}
.lbox h2{font-family:'Playfair Display',serif;font-size:30px;margin-bottom:6px}
.lbox>p{color:var(--gray);margin-bottom:32px;font-size:14px}
.fg{margin-bottom:18px}
.fg label{display:block;font-size:11px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;margin-bottom:7px;color:var(--dark)}
.fg input,.fg select{width:100%;padding:13px 16px;border:1.5px solid var(--border);border-radius:var(--rs);font-family:'DM Sans',sans-serif;font-size:14px;background:var(--bg);outline:none;transition:border-color .2s}
.fg input:focus,.fg select:focus{border-color:var(--gold);background:#fff}
.btnp{width:100%;padding:15px;background:var(--dark);color:#fff;border:none;border-radius:var(--rs);font-size:14px;font-weight:600;cursor:pointer;letter-spacing:.5px;transition:background .2s}
.btnp:hover{background:var(--gold)}
.lerr{color:var(--rose);font-size:13px;margin-top:10px;text-align:center}
.lhint{margin-top:18px;padding:14px;background:var(--bg);border-radius:var(--rs);font-size:12px;color:var(--gray);line-height:1.8}
.lhint strong{color:var(--dark)}

/* NAV */
.nav{position:sticky;top:0;z-index:100;background:rgba(255,255,255,.96);backdrop-filter:blur(14px);border-bottom:1px solid var(--border);height:66px;padding:0 32px;display:flex;align-items:center;justify-content:space-between}
.nbrand{font-family:'Playfair Display',serif;font-size:24px;cursor:pointer;user-select:none}
.nbrand span{color:var(--gold)}
.nlinks{display:flex;align-items:center;gap:6px}
.nbtn{padding:8px 16px;border-radius:50px;font-size:13px;font-weight:500;border:none;cursor:pointer;transition:all .2s;font-family:'DM Sans',sans-serif;background:transparent;color:var(--dark)}
.nbtn:hover{background:var(--bg)}
.nbtn.act{background:var(--dark);color:#fff}
.nbtn.cart{background:var(--gold);color:#fff;position:relative;font-weight:600}
.nbtn.cart:hover{background:#b8943e}
.cbadge{position:absolute;top:-4px;right:-4px;background:var(--rose);color:#fff;border-radius:50%;width:17px;height:17px;font-size:10px;font-weight:700;display:flex;align-items:center;justify-content:center}
.nbtn.out{color:var(--gray)}
.nbtn.out:hover{color:var(--rose)}
.nrole{padding:5px 12px;border-radius:50px;font-size:10px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;background:#F0E8D5;color:var(--gold)}

/* HERO */
.hero{background:linear-gradient(135deg,var(--dark),#3A2E2A);padding:80px 40px;text-align:center;position:relative;overflow:hidden}
.hero::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at 20% 80%,#C9A84C15,transparent 50%),radial-gradient(ellipse at 80% 20%,#C4756A10,transparent 50%)}
.hc{position:relative;z-index:1}
.hc h2{font-family:'Playfair Display',serif;font-size:46px;color:#fff;margin-bottom:14px}
.hc h2 span{color:var(--gold)}
.hc p{color:#999;font-size:16px;max-width:500px;margin:0 auto 28px}
.hbtn{display:inline-block;padding:14px 36px;background:var(--gold);color:#fff;border:none;border-radius:50px;font-size:14px;font-weight:600;cursor:pointer;transition:all .2s;font-family:'DM Sans',sans-serif}
.hbtn:hover{background:#b8943e;transform:translateY(-2px)}

/* SEARCH */
.sbar{padding:28px 32px 0;display:flex;gap:12px;align-items:center}
.sbar input{flex:1;max-width:420px;padding:12px 18px;border:1.5px solid var(--border);border-radius:50px;font-size:14px;background:#fff;outline:none;font-family:'DM Sans',sans-serif;transition:border-color .2s}
.sbar input:focus{border-color:var(--gold)}
.sbar button{padding:11px 22px;background:var(--dark);color:#fff;border:none;border-radius:50px;font-size:13px;font-weight:600;cursor:pointer;font-family:'DM Sans',sans-serif}

/* CATS */
.csec{padding:36px 32px 0}
.csec h3{font-family:'Playfair Display',serif;font-size:26px;margin-bottom:20px}
.cpills{display:flex;gap:10px;flex-wrap:wrap}
.pill{padding:9px 22px;border-radius:50px;font-size:13px;font-weight:500;border:1.5px solid var(--border);cursor:pointer;transition:all .2s;background:#fff;color:var(--dark);font-family:'DM Sans',sans-serif}
.pill:hover{border-color:var(--gold);color:var(--gold)}
.pill.on{background:var(--dark);color:#fff;border-color:var(--dark)}
.pcount{opacity:.55;font-size:11px;margin-left:4px}

/* PRODUCTS */
.psec{padding:28px 32px 60px}
.psec>p{color:var(--gray);font-size:13px;margin-bottom:24px}
.pgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:22px}
.pcard{background:#fff;border-radius:var(--r);overflow:hidden;box-shadow:var(--sh);transition:all .3s}
.pcard:hover{box-shadow:var(--shh);transform:translateY(-5px)}
.pimg{width:100%;height:280px;object-fit:cover;display:block;background:#f5f0eb}
.pinfo{padding:14px 16px 16px}
.pname{font-weight:600;font-size:14px;margin-bottom:4px;color:var(--dark);line-height:1.3}
.pprice{color:var(--gold);font-weight:700;font-size:16px;margin-bottom:12px}
.bbuy{width:100%;padding:11px;background:var(--dark);color:#fff;border:none;border-radius:var(--rs);font-size:12px;font-weight:600;cursor:pointer;letter-spacing:.5px;transition:all .2s;font-family:'DM Sans',sans-serif}
.bbuy:hover{background:var(--gold)}
.bbuy.ok{background:#3A7D44}

/* CART DRAWER */
.overlay{position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:200;display:flex;justify-content:flex-end;animation:fi .2s}
.drawer{width:420px;background:#fff;height:100%;display:flex;flex-direction:column;animation:si .3s}
@keyframes fi{from{opacity:0}to{opacity:1}}
@keyframes si{from{transform:translateX(100%)}to{transform:translateX(0)}}
.dhead{padding:24px 24px 18px;border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between}
.dhead h3{font-family:'Playfair Display',serif;font-size:20px}
.xbtn{background:none;border:none;font-size:20px;cursor:pointer;color:var(--gray);width:32px;height:32px;display:flex;align-items:center;justify-content:center;border-radius:50%;transition:background .2s}
.xbtn:hover{background:var(--bg)}
.ditems{flex:1;overflow-y:auto;padding:16px 24px}
.cempty{text-align:center;padding:50px 0;color:var(--gray)}
.cempty span{font-size:44px;display:block;margin-bottom:12px}
.ci{display:flex;gap:12px;padding:14px 0;border-bottom:1px solid var(--border);align-items:flex-start}
.ci img{width:72px;height:72px;object-fit:cover;border-radius:10px;background:#f5f0eb;flex-shrink:0}
.cin{flex:1}
.cin .name{font-weight:600;font-size:13px;margin-bottom:3px;line-height:1.4}
.cin .price{color:var(--gold);font-weight:700;font-size:13px}
.qc{display:flex;align-items:center;gap:9px;margin-top:8px}
.qb{width:27px;height:27px;border-radius:50%;border:1.5px solid var(--border);background:none;cursor:pointer;font-size:15px;display:flex;align-items:center;justify-content:center;transition:all .15s;font-weight:700}
.qb:hover{border-color:var(--dark);background:var(--dark);color:#fff}
.qn{font-weight:700;min-width:18px;text-align:center;font-size:14px}
.rbtn{background:none;border:none;color:var(--rose);cursor:pointer;font-size:17px;padding:4px;margin-left:auto;align-self:flex-start}
.dfoot{padding:18px 24px 24px;border-top:1px solid var(--border)}
.ctotal{display:flex;justify-content:space-between;font-size:15px;font-weight:600;margin-bottom:14px}
.ctotal span:last-child{color:var(--gold);font-size:18px}
.bchk{width:100%;padding:15px;background:var(--dark);color:#fff;border:none;border-radius:var(--rs);font-size:14px;font-weight:600;cursor:pointer;transition:all .2s;font-family:'DM Sans',sans-serif}
.bchk:hover{background:var(--gold)}

/* CHECKOUT */
.cop{max-width:880px;margin:0 auto;padding:50px 32px}
.cop h2{font-family:'Playfair Display',serif;font-size:32px;margin-bottom:6px}
.cop>p{color:var(--gray);margin-bottom:36px;font-size:14px}
.cogrid{display:grid;grid-template-columns:1fr 1fr;gap:40px}
.coh4{font-family:'Playfair Display',serif;font-size:18px;margin-bottom:18px;padding-bottom:10px;border-bottom:1px solid var(--border)}
.crow{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.oi{display:flex;justify-content:space-between;padding:9px 0;border-bottom:1px solid var(--border);font-size:13px}
.ototal{display:flex;justify-content:space-between;padding:14px 0 0;font-weight:700;font-size:15px}
.ototal span:last-child{color:var(--gold)}
.bpro{margin-top:22px;width:100%;padding:15px;background:var(--dark);color:#fff;border:none;border-radius:var(--rs);font-size:14px;font-weight:600;cursor:pointer;transition:background .2s;font-family:'DM Sans',sans-serif}
.bpro:hover{background:var(--gold)}
.back{display:inline-flex;align-items:center;gap:5px;color:var(--gray);cursor:pointer;margin-bottom:28px;font-size:13px;border:none;background:none;font-family:'DM Sans',sans-serif}
.back:hover{color:var(--dark)}

/* SUCCESS */
.sucp{min-height:80vh;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:40px}
.sucp .icon{font-size:72px;margin-bottom:24px}
.sucp h2{font-family:'Playfair Display',serif;font-size:38px;margin-bottom:10px}
.sucp p{color:var(--gray);font-size:16px;max-width:420px;margin:0 auto 28px}
.oid{background:var(--bg);border-radius:var(--r);padding:14px 32px;margin-bottom:32px;border:1px solid var(--border)}
.oid span{font-size:11px;text-transform:uppercase;letter-spacing:1.2px;color:var(--gray)}
.oid strong{display:block;font-family:'Playfair Display',serif;font-size:24px;color:var(--gold);margin-top:4px}

/* ADMIN */
.adp{padding:36px 32px}
.adp>h2{font-family:'Playfair Display',serif;font-size:30px;margin-bottom:4px}
.adp>.sub{color:var(--gray);margin-bottom:24px;font-size:14px}
.adtabs{display:flex;gap:0;margin-bottom:28px;border-bottom:2px solid var(--border)}
.adtab{padding:10px 22px;border:none;background:none;font-family:'DM Sans',sans-serif;font-size:14px;font-weight:500;cursor:pointer;color:var(--gray);border-bottom:3px solid transparent;margin-bottom:-2px;transition:all .2s}
.adtab:hover{color:var(--dark)}
.adtab.on{color:var(--dark);border-bottom-color:var(--gold);font-weight:600}
.adgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:16px;margin-bottom:32px}
.adc{background:#fff;border-radius:var(--r);padding:22px;box-shadow:var(--sh);text-align:center}
.adc .icon{font-size:28px;margin-bottom:10px}
.adc h4{font-weight:700;font-size:24px;color:var(--gold);margin-bottom:4px}
.adc p{font-size:12px;color:var(--gray)}
.adbar{display:flex;align-items:center;justify-content:space-between;margin-bottom:18px}
.adbar h3{font-family:'Playfair Display',serif;font-size:20px}
.addbtn{padding:10px 20px;background:var(--dark);color:#fff;border:none;border-radius:var(--rs);font-size:13px;font-weight:600;cursor:pointer;font-family:'DM Sans',sans-serif;transition:background .2s}
.addbtn:hover{background:var(--gold)}
.atable{width:100%;border-collapse:collapse;background:#fff;border-radius:var(--r);overflow:hidden;box-shadow:var(--sh)}
.atable th{background:#F5F0E8;padding:12px 16px;text-align:left;font-size:11px;font-weight:700;letter-spacing:.8px;text-transform:uppercase;color:var(--dark)}
.atable td{padding:12px 16px;font-size:13px;border-bottom:1px solid var(--border);vertical-align:middle}
.atable tr:last-child td{border-bottom:none}
.atable tr:hover td{background:#FAFAF8}
.tbadge{padding:3px 10px;border-radius:50px;font-size:11px;font-weight:700}
.tbadge.active{background:#E8F5E9;color:#2E7D32}
.tbadge.inactive{background:#FFF3E0;color:#E65100}
.tbadge.adm{background:#EDE7F6;color:#512DA8}
.tbadge.cust{background:#E3F2FD;color:#1565C0}
.tdel{padding:5px 12px;background:#FFF0EE;color:var(--rose);border:1px solid #F5C0C0;border-radius:var(--rs);font-size:12px;font-weight:600;cursor:pointer;font-family:'DM Sans',sans-serif;transition:all .2s}
.tdel:hover{background:var(--rose);color:#fff}
.trest{padding:5px 12px;background:#E8F5E9;color:#2E7D32;border:1px solid #C8E6C9;border-radius:var(--rs);font-size:12px;font-weight:600;cursor:pointer;font-family:'DM Sans',sans-serif;transition:all .2s;margin-left:6px}
.trest:hover{background:#2E7D32;color:#fff}
.modal-bg{position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:300;display:flex;align-items:center;justify-content:center;animation:fi .2s}
.modal{background:#fff;border-radius:var(--r);padding:32px;width:100%;max-width:440px;box-shadow:var(--shh)}
.modal h3{font-family:'Playfair Display',serif;font-size:22px;margin-bottom:6px}
.modal>.msub{color:var(--gray);font-size:13px;margin-bottom:22px}
.mbtns{display:flex;gap:10px;margin-top:22px}
.mbtn-save{flex:1;padding:12px;background:var(--dark);color:#fff;border:none;border-radius:var(--rs);font-size:14px;font-weight:600;cursor:pointer;font-family:'DM Sans',sans-serif}
.mbtn-save:hover{background:var(--gold)}
.mbtn-cancel{flex:1;padding:12px;background:var(--bg);color:var(--dark);border:1.5px solid var(--border);border-radius:var(--rs);font-size:14px;font-weight:600;cursor:pointer;font-family:'DM Sans',sans-serif}
.confirm-bg{position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:400;display:flex;align-items:center;justify-content:center;animation:fi .2s}
.confirm-box{background:#fff;border-radius:var(--r);padding:36px;width:100%;max-width:360px;text-align:center;box-shadow:var(--shh)}
.confirm-box .cwarn{font-size:52px;margin-bottom:14px}
.confirm-box h3{font-family:'Playfair Display',serif;font-size:20px;margin-bottom:8px}
.confirm-box p{color:var(--gray);font-size:13px;margin-bottom:24px}
.cbtn-del{padding:11px 26px;background:var(--rose);color:#fff;border:none;border-radius:var(--rs);font-size:14px;font-weight:600;cursor:pointer;font-family:'DM Sans',sans-serif;margin-right:8px}
.cbtn-no{padding:11px 26px;background:var(--bg);color:var(--dark);border:1.5px solid var(--border);border-radius:var(--rs);font-size:14px;font-weight:600;cursor:pointer;font-family:'DM Sans',sans-serif}

/* TOAST */
.toast{position:fixed;bottom:28px;left:50%;transform:translateX(-50%);background:var(--dark);color:#fff;padding:12px 26px;border-radius:50px;font-size:13px;font-weight:500;z-index:999;white-space:nowrap;animation:fi .2s}

/* FILTERS */
.fbar{display:flex;align-items:center;gap:10px;padding:18px 32px 0;flex-wrap:wrap}
.fbar label{font-size:12px;font-weight:700;letter-spacing:.8px;text-transform:uppercase;color:var(--gray)}
.fsel{padding:8px 14px;border:1.5px solid var(--border);border-radius:50px;font-family:'DM Sans',sans-serif;font-size:13px;background:#fff;color:var(--dark);outline:none;cursor:pointer;transition:border-color .2s}
.fsel:focus{border-color:var(--gold)}
.fcount{margin-left:auto;font-size:12px;color:var(--gray)}

/* STAR RATINGS */
.stars{display:flex;align-items:center;gap:4px;margin-bottom:6px}
.star{color:#C9A84C;font-size:13px;line-height:1}
.star.empty{color:#E0D8C8}
.rcount{font-size:11px;color:var(--gray);margin-left:2px}

/* PAYMENT METHODS */
.pmethods{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:18px}
.pmethod{border:1.5px solid var(--border);border-radius:var(--rs);padding:12px 14px;cursor:pointer;transition:all .2s;display:flex;align-items:center;gap:10px;background:#fff}
.pmethod:hover{border-color:var(--gold)}
.pmethod.sel{border-color:var(--gold);background:#FBF6EC}
.pmethod .picon{font-size:20px;width:28px;text-align:center}
.pmethod .plabel{font-size:13px;font-weight:600;color:var(--dark)}
.pmethod .psub{font-size:11px;color:var(--gray)}
.upi-apps{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap}
.upi-app{padding:6px 14px;border:1.5px solid var(--border);border-radius:50px;font-size:12px;font-weight:600;cursor:pointer;transition:all .2s;background:#fff}
.upi-app:hover,.upi-app.sel{border-color:var(--gold);background:#FBF6EC;color:var(--gold)}
.card-fields{margin-top:12px;display:flex;flex-direction:column;gap:10px}
.card-fields input{width:100%;padding:10px 14px;border:1.5px solid var(--border);border-radius:var(--rs);font-family:'DM Sans',sans-serif;font-size:13px;background:var(--bg);outline:none;box-sizing:border-box}
.card-fields input:focus{border-color:var(--gold);background:#fff}
.card-row{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.pay-note{font-size:11px;color:var(--gray);margin-top:6px;text-align:center}

/* RATE PRODUCT MODAL */
.rate-bg{position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:300;display:flex;align-items:center;justify-content:center;animation:fi .2s}
.rate-box{background:#fff;border-radius:var(--r);padding:32px;width:100%;max-width:400px;text-align:center;box-shadow:var(--shh)}
.rate-box h3{font-family:'Playfair Display',serif;font-size:20px;margin-bottom:6px}
.rate-box p{color:var(--gray);font-size:13px;margin-bottom:22px}
.rate-stars{display:flex;justify-content:center;gap:8px;margin-bottom:20px}
.rate-star{font-size:36px;cursor:pointer;transition:transform .15s;color:#E0D8C8;line-height:1}
.rate-star.lit{color:#C9A84C}
.rate-star:hover{transform:scale(1.2)}
.rate-ta{width:100%;padding:10px 14px;border:1.5px solid var(--border);border-radius:var(--rs);font-family:'DM Sans',sans-serif;font-size:13px;resize:none;outline:none;box-sizing:border-box;margin-bottom:14px}
.rate-ta:focus{border-color:var(--gold)}

/* EDIT PRICE IN ADMIN */
.eprice-wrap{display:flex;align-items:center;gap:6px}
.eprice-inp{width:90px;padding:5px 10px;border:1.5px solid var(--border);border-radius:var(--rs);font-size:13px;font-family:'DM Sans',sans-serif;outline:none}
.eprice-inp:focus{border-color:var(--gold)}
.esave{padding:5px 12px;background:var(--gold);color:#fff;border:none;border-radius:var(--rs);font-size:12px;font-weight:600;cursor:pointer;font-family:'DM Sans',sans-serif}
.esave:hover{background:#b8943e}
`;

export default function ShopEase() {
  // ── State ─────────────────────────────────────────────
  const [user,      setUser]      = useState(null);
  const [page,      setPage]      = useState("login");
  const [toast,     setToast]     = useState(null);
  const [cart,      setCart]      = useState([]);
  const [cartOpen,  setCartOpen]  = useState(false);
  const [added,     setAdded]     = useState(new Set());
  const [orderId,   setOrderId]   = useState("");
  const [search,    setSearch]    = useState("");
  const [sortBy,    setSortBy]    = useState("default");
  const [activeCat, setActiveCat] = useState(CATS[0]);
  const [lf,        setLf]        = useState({ username:"", password:"", role:"user" });
  const [lerr,      setLerr]      = useState("");
  const [del,       setDel]       = useState({ firstName:"",lastName:"",email:"",phone:"",address:"",city:"",state:"",pincode:"",payment:"cod" });
  const [ratings,   setRatings]   = useState({});
  const [rateModal, setRateModal] = useState(null);
  const [starHover, setStarHover] = useState(0);
  const [starSel,   setStarSel]   = useState(0);
  const [rateText,  setRateText]  = useState("");
  const [liveProducts, setLiveProducts] = useState(
    Object.fromEntries(Object.entries(PRODUCTS).map(([k,v]) => [k, v.map(p => ({...p}))]))
  );

  // ── Admin state ───────────────────────────────────────
  const initAdminProds = Object.entries(PRODUCTS).flatMap(([cat, items]) =>
    items.map(p => ({ ...p, cat, status: "Active" }))
  );
  const [adminProds,   setAdminProds]   = useState(initAdminProds);
  const [adminUsers,   setAdminUsers]   = useState([
    { id:1, username:"admin",  email:"admin@shopease.com", role:"Admin",    status:"Active",   joined:"01 Jan 2024" },
    { id:2, username:"user",   email:"user@shopease.com",  role:"Customer", status:"Active",   joined:"15 Feb 2024" },
    { id:3, username:"priya",  email:"priya@gmail.com",    role:"Customer", status:"Active",   joined:"10 Mar 2024" },
    { id:4, username:"rahul",  email:"rahul@gmail.com",    role:"Customer", status:"Inactive", joined:"22 Apr 2024" },
    { id:5, username:"sneha",  email:"sneha@gmail.com",    role:"Customer", status:"Active",   joined:"05 May 2024" },
  ]);
  const [adminTab,     setAdminTab]     = useState("overview");
  const [showModal,    setShowModal]    = useState(null);
  const [confirmDel,   setConfirmDel]   = useState(null);
  const [newProd,      setNewProd]      = useState({ name:"", price:"", cat: CATS[0] });
  const [newUsr,       setNewUsr]       = useState({ username:"", email:"", role:"Customer" });
  const [editPriceId,  setEditPriceId]  = useState(null);
  const [editPriceVal, setEditPriceVal] = useState("");

  // ── Helpers ───────────────────────────────────────────
  const toast$ = (m) => { setToast(m); setTimeout(() => setToast(null), 2200); };

  const doLogin = async () => {
    setLerr("");
    if (!lf.username.trim() || !lf.password.trim()) { setLerr("Please enter a username and password."); return; }
    try {
      const res = await api.post("/auth/login", { username: lf.username.trim(), password: lf.password, role: lf.role });
      if (!res.success) { setLerr(res.message || "Login failed."); return; }
      setUser(res); setPage(res.role === "admin" ? "admin" : "home");
    } catch (err) {
      setUser({ username: lf.username.trim(), role: lf.role });
      setPage(lf.role === "admin" ? "admin" : "home");
    }
  };

  const addToCart = (p) => {
    setCart(prev => {
      const ex = prev.find(i => i.id === p.id);
      return ex ? prev.map(i => i.id === p.id ? { ...i, qty: i.qty + 1 } : i) : [...prev, { ...p, qty: 1 }];
    });
    setAdded(s => new Set([...s, p.id]));
    toast$(`✓ ${p.name} added to cart`);
    setTimeout(() => setAdded(s => { const n = new Set(s); n.delete(p.id); return n; }), 1500);
  };

  const updQty  = (id, d) => setCart(p => p.map(i => i.id === id ? { ...i, qty: i.qty + d } : i).filter(i => i.qty > 0));
  const remItem = (id)    => setCart(p => p.filter(i => i.id !== id));
  const setD    = (k, v)  => setDel(p => ({ ...p, [k]: v }));
  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const totalProd = Object.values(PRODUCTS).reduce((s, a) => s + a.length, 0);

  const submitRating = () => {
    if (starSel === 0) { toast$("⚠ Please select a star rating"); return; }
    const pid = rateModal.id;
    const existing = ratings[pid] || { avg: rateModal.rating, count: rateModal.reviews };
    const newCount = existing.count + 1;
    const newAvg   = ((existing.avg * existing.count) + starSel) / newCount;
    setRatings(prev => ({ ...prev, [pid]: { avg: parseFloat(newAvg.toFixed(1)), count: newCount } }));
    setRateModal(null); setStarSel(0); setStarHover(0); setRateText("");
    toast$("⭐ Thank you for your rating!");
  };

  const savePrice = async (prod) => {
    const newPrice = parseFloat(editPriceVal);
    if (!editPriceVal || isNaN(newPrice) || newPrice <= 0) { toast$("⚠ Enter a valid price"); return; }
    setLiveProducts(prev => {
      const updated = { ...prev };
      Object.keys(updated).forEach(cat => {
        updated[cat] = updated[cat].map(p => p.id === prod.id ? { ...p, price: newPrice } : p);
      });
      return updated;
    });
    setAdminProds(prev => prev.map(p => p.id === prod.id ? { ...p, price: newPrice } : p));
    setEditPriceId(null); setEditPriceVal("");
    toast$(`✅ Price updated to ₹${newPrice.toLocaleString("en-IN")}`);
    try { await api.put(`/products/${prod.id}/price`, { price: newPrice }); } catch(e) {}
  };

  const placeOrder = async () => {
    const req = ["firstName","lastName","email","phone","address","city","state","pincode"];
    if (req.some(k => !del[k].trim())) { toast$("⚠ Please fill all fields"); return; }
    try {
      const orderData = {
        customerName: `${del.firstName} ${del.lastName}`,
        customerEmail: del.email, phone: del.phone, address: del.address,
        city: del.city, state: del.state, pincode: del.pincode,
        paymentMethod: del.payment, totalAmount: cartTotal,
        items: JSON.stringify(cart.map(i => ({ id: i.id, name: i.name, price: i.price, qty: i.qty })))
      };
      const res = await api.post("/orders", orderData);
      setOrderId(res.success ? res.orderId : genId());
    } catch (err) { setOrderId(genId()); }
    setCart([]); setPage("success");
  };

  // ── Navbar ────────────────────────────────────────────
  const Navbar = () => (
    <nav className="nav">
      <div className="nbrand" onClick={() => setPage(user?.role==="admin"?"admin":"home")}>Shop<span>Ease</span></div>
      <div className="nlinks">
        {user?.role !== "admin" && (
          <>
            <span className="nrole">Customer</span>
            <button className="nbtn cart" onClick={() => setCartOpen(true)}>
              🛒 Cart {cartCount > 0 && <span className="cbadge">{cartCount}</span>}
            </button>
          </>
        )}
        {user?.role === "admin" && <span className="nrole">Admin</span>}
        <button className="nbtn out" onClick={() => { setUser(null); setPage("login"); setCart([]); }}>Sign Out</button>
      </div>
    </nav>
  );

  // ── Cart Drawer ───────────────────────────────────────
  const CartDrawer = () => (
    <div className="dover" onClick={() => setCartOpen(false)}>
      <div className="drawer" onClick={e => e.stopPropagation()}>
        <div className="dhead">
          <span>Your Cart ({cartCount})</span>
          <button className="xbtn" onClick={() => setCartOpen(false)}>✕</button>
        </div>
        <div className="ditems">
          {cart.length === 0
            ? <div className="cempty"><span>🛒</span>Your cart is empty</div>
            : cart.map(item => (
              <div className="ci" key={item.id}>
                <img src={item.img} alt={item.name} onError={e => { e.target.onerror=null; e.target.style.background="#f5f0eb"; }} />
                <div className="cin">
                  <div className="name">{item.name}</div>
                  <div className="price">{fmt(item.price)}</div>
                  <div className="qc">
                    <button className="qb" onClick={() => updQty(item.id,-1)}>−</button>
                    <span className="qn">{item.qty}</span>
                    <button className="qb" onClick={() => updQty(item.id, 1)}>+</button>
                  </div>
                </div>
                <button className="rbtn" onClick={() => remItem(item.id)}>🗑</button>
              </div>
            ))
          }
        </div>
        {cart.length > 0 && (
          <div className="dfoot">
            <div className="ctotal"><span>Total</span><span>{fmt(cartTotal)}</span></div>
            <button className="bchk" onClick={() => { setCartOpen(false); setPage("checkout"); }}>Proceed to Checkout →</button>
          </div>
        )}
      </div>
    </div>
  );

  // ── Stars helper ──────────────────────────────────────
  const Stars = ({ productId, baseRating, baseReviews, size=13 }) => {
    const r   = ratings[productId]?.avg   ?? baseRating;
    const cnt = ratings[productId]?.count ?? baseReviews;
    const full = Math.floor(r);
    return (
      <div className="stars">
        {[1,2,3,4,5].map(i => (
          <span key={i} className={`star${i > full ? " empty" : ""}`} style={{fontSize:size}}>★</span>
        ))}
        <span className="rcount">({cnt})</span>
      </div>
    );
  };

  // ── LOGIN ─────────────────────────────────────────────
  if (!user) return (
    <>
      <style>{css}</style>
      <div className="lp">
        <div className="lv">
          <div className="lb">
            <h1>Shop<span>Ease</span></h1>
            <p>Your Fashion Destination</p>
          </div>
          <p className="ltag">Handpicked styles for every occasion. Real products, real fashion.</p>
        </div>
        <div className="lf">
          <div className="lbox">
            <h2>Welcome back</h2>
            <p>Sign in to continue shopping</p>
            <div className="fg"><label>Username</label><input value={lf.username} onChange={e=>setLf(p=>({...p,username:e.target.value}))} placeholder="Enter any username" onKeyDown={e=>e.key==="Enter"&&doLogin()} /></div>
            <div className="fg"><label>Password</label><input type="password" value={lf.password} onChange={e=>setLf(p=>({...p,password:e.target.value}))} placeholder="Enter any password" onKeyDown={e=>e.key==="Enter"&&doLogin()} /></div>
            <div className="fg"><label>Role</label>
              <select value={lf.role} onChange={e=>setLf(p=>({...p,role:e.target.value}))}>
                <option value="user">Customer</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            {lerr && <p className="lerr">{lerr}</p>}
            <button className="btnp" onClick={doLogin}>Sign In →</button>
            <div className="lhint"><strong>Tip:</strong> Enter any username &amp; password. Select your role above.</div>
          </div>
        </div>
      </div>
    </>
  );

  // ── SUCCESS ───────────────────────────────────────────
  if (page === "success") return (
    <>
      <style>{css}</style>
      <Navbar />
      <div className="sucp">
        <div className="icon">🎉</div>
        <h2>Order Placed!</h2>
        <p>Thank you for shopping with ShopEase. Your order will be delivered soon.</p>
        <div className="oid"><span>Order ID</span><strong>{orderId}</strong></div>
        <button className="hbtn" onClick={() => setPage("home")}>Continue Shopping →</button>
      </div>
    </>
  );

  // ── CHECKOUT ──────────────────────────────────────────
  if (page === "checkout") return (
    <>
      <style>{css}</style>
      <Navbar />
      {cartOpen && <CartDrawer />}
      <div className="cop">
        <button className="back" onClick={() => setPage("home")}>← Back to Shopping</button>
        <h2>Checkout</h2>
        <p>Complete your delivery details to place the order.</p>
        <div className="cogrid">
          <div>
            <div className="coh4">📦 Delivery Details</div>
            <div className="crow">
              <div className="fg"><label>First Name</label><input placeholder="Rahul" value={del.firstName} onChange={e=>setD("firstName",e.target.value)} /></div>
              <div className="fg"><label>Last Name</label><input placeholder="Sharma" value={del.lastName} onChange={e=>setD("lastName",e.target.value)} /></div>
            </div>
            <div className="fg"><label>Email</label><input type="email" placeholder="rahul@email.com" value={del.email} onChange={e=>setD("email",e.target.value)} /></div>
            <div className="fg"><label>Phone</label><input placeholder="9876543210" value={del.phone} onChange={e=>setD("phone",e.target.value)} /></div>
            <div className="fg"><label>Address</label><input placeholder="123, MG Road" value={del.address} onChange={e=>setD("address",e.target.value)} /></div>
            <div className="crow">
              <div className="fg"><label>City</label><input placeholder="Pune" value={del.city} onChange={e=>setD("city",e.target.value)} /></div>
              <div className="fg"><label>State</label><input placeholder="Maharashtra" value={del.state} onChange={e=>setD("state",e.target.value)} /></div>
            </div>
            <div className="crow">
              <div className="fg"><label>Pincode</label><input placeholder="411001" value={del.pincode} onChange={e=>setD("pincode",e.target.value)} /></div>
            </div>
            <div className="fg" style={{gridColumn:"1/-1"}}>
              <label>Payment Method</label>
              <div className="pmethods">
                {[{val:"upi",icon:"📱",label:"UPI",sub:"GPay, PhonePe, Paytm"},{val:"card",icon:"💳",label:"Card",sub:"Credit / Debit Card"},{val:"netbanking",icon:"🏦",label:"Net Banking",sub:"All major banks"},{val:"cod",icon:"💵",label:"Cash on Delivery",sub:"Pay when delivered"}].map(m=>(
                  <div key={m.val} className={`pmethod${del.payment===m.val?" sel":""}`} onClick={()=>setD("payment",m.val)}>
                    <span className="picon">{m.icon}</span>
                    <div><div className="plabel">{m.label}</div><div className="psub">{m.sub}</div></div>
                  </div>
                ))}
              </div>
              {del.payment==="upi" && (
                <div>
                  <p style={{fontSize:12,color:"var(--gray)",marginBottom:8}}>Select UPI app:</p>
                  <div className="upi-apps">
                    {["GPay","PhonePe","Paytm","BHIM","Amazon Pay"].map(app=>(
                      <button key={app} className={`upi-app${del.upiApp===app?" sel":""}`} onClick={()=>setD("upiApp",app)}>{app}</button>
                    ))}
                  </div>
                </div>
              )}
              {del.payment==="card" && (
                <div className="card-fields">
                  <input placeholder="Card Number" maxLength={19} value={del.cardNum||""} onChange={e=>setD("cardNum",e.target.value)}/>
                  <input placeholder="Cardholder Name" value={del.cardName||""} onChange={e=>setD("cardName",e.target.value)}/>
                  <div className="card-row">
                    <input placeholder="Expiry MM/YY" maxLength={5} value={del.cardExp||""} onChange={e=>setD("cardExp",e.target.value)}/>
                    <input placeholder="CVV" maxLength={3} type="password" value={del.cvv||""} onChange={e=>setD("cvv",e.target.value)}/>
                  </div>
                </div>
              )}
              {del.payment==="netbanking" && (
                <div className="upi-apps" style={{marginTop:8}}>
                  {["SBI","HDFC","ICICI","Axis","Kotak","PNB","BOB"].map(bank=>(
                    <button key={bank} className={`upi-app${del.bank===bank?" sel":""}`} onClick={()=>setD("bank",bank)}>{bank}</button>
                  ))}
                </div>
              )}
            </div>
            <button className="bpro" onClick={placeOrder}>🎉 Place Order</button>
          </div>
          <div>
            <div className="coh4">🧾 Order Summary</div>
            {cart.map(i=>(
              <div className="oi" key={i.id}>
                <span>{i.name.slice(0,28)}{i.name.length>28?"…":""} × {i.qty}</span>
                <span>{fmt(i.price*i.qty)}</span>
              </div>
            ))}
            <div className="oi"><span>Delivery</span><span style={{color:"#3A7D44",fontWeight:700}}>FREE</span></div>
            <div className="ototal"><span>Total</span><span>{fmt(cartTotal)}</span></div>
          </div>
        </div>
      </div>
      {toast && <div className="toast">{toast}</div>}
    </>
  );

  // ── ADMIN ─────────────────────────────────────────────
  if (page === "admin") {
    const activeProdCount   = adminProds.filter(p => p.status==="Active").length;
    const inactiveProdCount = adminProds.filter(p => p.status!=="Active").length;
    const activeUserCount   = adminUsers.filter(u => u.status==="Active").length;

    const handleDeleteProd  = async (id) => { setAdminProds(prev=>prev.map(p=>p.id===id?{...p,status:"Deleted"}:p)); setConfirmDel(null); toast$("🗑 Product removed"); try{await api.put(`/products/${id}/status`,{status:"Deleted"});}catch(e){} };
    const handleRestoreProd = async (id) => { setAdminProds(prev=>prev.map(p=>p.id===id?{...p,status:"Active"}:p)); toast$("✅ Product restored"); try{await api.put(`/products/${id}/status`,{status:"Active"});}catch(e){} };
    const handleDeleteUser  = async (id) => { setAdminUsers(prev=>prev.map(u=>u.id===id?{...u,status:"Inactive"}:u)); setConfirmDel(null); toast$("🗑 User deactivated"); try{await api.put(`/users/${id}/status`,{status:"Inactive"});}catch(e){} };
    const handleRestoreUser = async (id) => { setAdminUsers(prev=>prev.map(u=>u.id===id?{...u,status:"Active"}:u)); toast$("✅ User activated"); try{await api.put(`/users/${id}/status`,{status:"Active"});}catch(e){} };

    const handleAddProduct = async () => {
      if (!newProd.name.trim() || !newProd.price) { toast$("⚠ Fill all fields"); return; }
      const np = { id:Date.now(), name:newProd.name, price:Number(newProd.price), cat:newProd.cat, status:"Active", img:"" };
      setAdminProds(prev=>[np,...prev]); setNewProd({name:"",price:"",cat:CATS[0]}); setShowModal(null); toast$("✅ Product added");
      try{await api.post("/products",{name:newProd.name,price:Number(newProd.price),category:newProd.cat,status:"Active"});}catch(e){}
    };
    const handleAddUser = async () => {
      if (!newUsr.username.trim() || !newUsr.email.trim()) { toast$("⚠ Fill all fields"); return; }
      const d=new Date(); const joined=d.getDate().toString().padStart(2,"0")+" "+d.toLocaleString("en",{month:"short"})+" "+d.getFullYear();
      setAdminUsers(prev=>[{id:Date.now(),username:newUsr.username,email:newUsr.email,role:newUsr.role,status:"Active",joined},...prev]);
      setNewUsr({username:"",email:"",role:"Customer"}); setShowModal(null); toast$("✅ User added");
      try{await api.post("/users",{username:newUsr.username,email:newUsr.email,role:newUsr.role.toLowerCase()});}catch(e){}
    };

    return (
      <>
        <style>{css}</style>
        <Navbar />


        {/* CONFIRM DELETE */}
        {confirmDel && (
          <div className="confirm-bg" onClick={()=>setConfirmDel(null)}>
            <div className="confirm-box" onClick={e=>e.stopPropagation()}>
              <div className="cwarn">⚠️</div>
              <h3>Are you sure?</h3>
              <p>Remove <strong>"{confirmDel.name}"</strong>? This is a dummy action and won't affect the real store.</p>
              <button className="cbtn-del" onClick={()=>confirmDel.type==="product"?handleDeleteProd(confirmDel.id):handleDeleteUser(confirmDel.id)}>Yes, Remove</button>
              <button className="cbtn-no"  onClick={()=>setConfirmDel(null)}>Cancel</button>
            </div>
          </div>
        )}

        {/* ADD PRODUCT MODAL */}
        {showModal==="addProduct" && (
          <div className="modal-bg" onClick={()=>setShowModal(null)}>
            <div className="modal" onClick={e=>e.stopPropagation()}>
              <h3>Add New Product</h3>
              <p className="msub">Dummy action — won't appear in the real store.</p>
              <div className="fg"><label>Product Name</label><input placeholder="e.g. Blue Floral Dress" value={newProd.name} onChange={e=>setNewProd(p=>({...p,name:e.target.value}))}/></div>
              <div className="fg"><label>Price (₹)</label><input type="number" placeholder="e.g. 1999" value={newProd.price} onChange={e=>setNewProd(p=>({...p,price:e.target.value}))}/></div>
              <div className="fg"><label>Category</label>
                <select value={newProd.cat} onChange={e=>setNewProd(p=>({...p,cat:e.target.value}))}>
                  {CATS.map(c=><option key={c}>{c}</option>)}
                </select>
              </div>
              <div className="mbtns">
                <button className="mbtn-save" onClick={handleAddProduct}>✅ Add Product</button>
                <button className="mbtn-cancel" onClick={()=>setShowModal(null)}>Cancel</button>
              </div>
            </div>
          </div>
        )}

        {/* ADD USER MODAL */}
        {showModal==="addUser" && (
          <div className="modal-bg" onClick={()=>setShowModal(null)}>
            <div className="modal" onClick={e=>e.stopPropagation()}>
              <h3>Add New User</h3>
              <p className="msub">Dummy action for demo purposes only.</p>
              <div className="fg"><label>Username</label><input placeholder="e.g. john_doe" value={newUsr.username} onChange={e=>setNewUsr(p=>({...p,username:e.target.value}))}/></div>
              <div className="fg"><label>Email</label><input type="email" placeholder="e.g. john@email.com" value={newUsr.email} onChange={e=>setNewUsr(p=>({...p,email:e.target.value}))}/></div>
              <div className="fg"><label>Role</label>
                <select value={newUsr.role} onChange={e=>setNewUsr(p=>({...p,role:e.target.value}))}>
                  <option>Customer</option><option>Admin</option>
                </select>
              </div>
              <div className="mbtns">
                <button className="mbtn-save" onClick={handleAddUser}>✅ Add User</button>
                <button className="mbtn-cancel" onClick={()=>setShowModal(null)}>Cancel</button>
              </div>
            </div>
          </div>
        )}

        <div className="adp">
          <h2>Admin Dashboard</h2>
          <p className="sub">Welcome back, <strong>{user.username}</strong>! Manage your store below.</p>

          {/* TABS */}
          <div className="adtabs">
            {[["overview","📊 Overview"],["products","📦 Products"],["users","👥 Users"]].map(([t,label])=>(
              <button key={t} className={`adtab${adminTab===t?" on":""}`} onClick={()=>setAdminTab(t)}>{label}</button>
            ))}
          </div>

          {/* OVERVIEW */}
          {adminTab==="overview" && (
            <>
              <div className="adgrid">
                {CATS.map(c=>(
                  <div className="adc" key={c}><div className="icon">🏷</div><h4>{PRODUCTS[c].length}</h4><p>{c}</p></div>
                ))}
                <div className="adc"><div className="icon">📦</div><h4>{activeProdCount}</h4><p>Active Products</p></div>
                <div className="adc"><div className="icon">🚫</div><h4>{inactiveProdCount}</h4><p>Removed Products</p></div>
                <div className="adc"><div className="icon">👥</div><h4>{activeUserCount}</h4><p>Active Users</p></div>
                <div className="adc"><div className="icon">🛒</div><h4>{cartCount}</h4><p>Cart Items</p></div>
                <div className="adc"><div className="icon">💰</div><h4>{fmt(cartTotal)}</h4><p>Cart Value</p></div>
                <div className="adc"><div className="icon">🗂</div><h4>{CATS.length}</h4><p>Categories</p></div>
              </div>

              {/* GENERATE ANALYTICS BUTTON */}
              <div style={{marginTop:32,padding:"20px 24px",background:"#fff",borderRadius:"var(--r)",border:"1.5px solid var(--border)",display:"flex",alignItems:"center",justifyContent:"flex-end",boxShadow:"var(--sh)"}}>
                <button
                  onClick={()=>window.open("http://localhost:8501","_blank")}
                  style={{padding:"13px 32px",background:"linear-gradient(135deg,#C9A84C,#b8943e)",color:"#fff",border:"none",borderRadius:50,fontSize:15,fontWeight:700,cursor:"pointer",fontFamily:"DM Sans,sans-serif",boxShadow:"0 4px 20px rgba(201,168,76,.4)",letterSpacing:".5px"}}>
                  📊 Generate Analytics ↗
                </button>
              </div>
            </>
          )}

          {/* PRODUCTS TABLE */}
          {adminTab==="products" && (
            <>
              <div className="adbar">
                <h3>All Products <span style={{fontSize:14,color:"var(--gray)",fontWeight:400}}>({adminProds.length})</span></h3>
                <button className="addbtn" onClick={()=>setShowModal("addProduct")}>+ Add Product</button>
              </div>
              <table className="atable">
                <thead>
                  <tr>
                    <th>#</th><th>Product Name</th><th>Category</th><th>Current Price</th>
                    <th>Status</th><th>✏ Edit Price</th><th>🔄 Activate / Deactivate</th>
                  </tr>
                </thead>
                <tbody>
                  {adminProds.map((p,i)=>(
                    <tr key={p.id}>
                      <td style={{color:"var(--gray)"}}>{i+1}</td>
                      <td><strong>{p.name}</strong></td>
                      <td style={{color:"var(--gray)"}}>{p.cat}</td>
                      <td style={{color:"var(--gold)",fontWeight:700}}>{fmt(p.price)}</td>
                      <td><span className={`tbadge ${p.status==="Active"?"active":"inactive"}`}>{p.status}</span></td>
                      <td>
                        {editPriceId===p.id ? (
                          <div className="eprice-wrap">
                            <input className="eprice-inp" type="number" value={editPriceVal} onChange={e=>setEditPriceVal(e.target.value)} onKeyDown={e=>e.key==="Enter"&&savePrice(p)} autoFocus placeholder="New price"/>
                            <button className="esave" onClick={()=>savePrice(p)}>Save</button>
                            <button style={{padding:"5px 10px",fontSize:12,background:"var(--bg)",border:"1.5px solid var(--border)",borderRadius:"var(--rs)",cursor:"pointer"}} onClick={()=>{setEditPriceId(null);setEditPriceVal("");}}>✕</button>
                          </div>
                        ) : (
                          <button className="trest" style={{marginLeft:0}} onClick={()=>{setEditPriceId(p.id);setEditPriceVal(p.price);}}>✏ Edit Price</button>
                        )}
                      </td>
                      <td>
                        {p.status==="Active"
                          ? <button className="tdel" onClick={()=>setConfirmDel({type:"product",id:p.id,name:p.name})}>🚫 Deactivate</button>
                          : <button className="trest" onClick={()=>handleRestoreProd(p.id)}>✅ Activate</button>
                        }
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}

          {/* USERS TABLE */}
          {adminTab==="users" && (
            <>
              <div className="adbar">
                <h3>All Users <span style={{fontSize:14,color:"var(--gray)",fontWeight:400}}>({adminUsers.length})</span></h3>
                <button className="addbtn" onClick={()=>setShowModal("addUser")}>+ Add User</button>
              </div>
              <table className="atable">
                <thead><tr><th>#</th><th>Username</th><th>Email</th><th>Role</th><th>Joined</th><th>Status</th><th>Actions</th></tr></thead>
                <tbody>
                  {adminUsers.map((u,i)=>(
                    <tr key={u.id}>
                      <td style={{color:"var(--gray)"}}>{i+1}</td>
                      <td><strong>{u.username}</strong></td>
                      <td style={{color:"var(--gray)"}}>{u.email}</td>
                      <td><span className={`tbadge ${u.role==="Admin"?"adm":"cust"}`}>{u.role}</span></td>
                      <td style={{color:"var(--gray)"}}>{u.joined}</td>
                      <td><span className={`tbadge ${u.status==="Active"?"active":"inactive"}`}>{u.status}</span></td>
                      <td>
                        {u.status==="Active"
                          ? <button className="tdel"  onClick={()=>setConfirmDel({type:"user",id:u.id,name:u.username})}>🗑 Deactivate</button>
                          : <button className="trest" onClick={()=>handleRestoreUser(u.id)}>↩ Activate</button>
                        }
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}
        </div>
        {toast && <div className="toast">{toast}</div>}
      </>
    );
  }

  // ── HOME ──────────────────────────────────────────────
  const searchActive = search.trim().length > 0;
  const rawProducts  = searchActive
    ? Object.values(liveProducts).flat().filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
    : (liveProducts[activeCat] || []);

  const displayProducts = [...rawProducts].sort((a,b) => {
    const ra = ratings[a.id]?.avg ?? a.rating;
    const rb = ratings[b.id]?.avg ?? b.rating;
    if (sortBy==="price-asc")  return a.price - b.price;
    if (sortBy==="price-desc") return b.price - a.price;
    if (sortBy==="rating")     return rb - ra;
    if (sortBy==="popular")    return (ratings[b.id]?.count??b.reviews) - (ratings[a.id]?.count??a.reviews);
    return 0;
  });

  return (
    <>
      <style>{css}</style>
      <Navbar />
      {cartOpen && <CartDrawer />}

      {/* RATE MODAL */}
      {rateModal && (
        <div className="rate-bg" onClick={()=>setRateModal(null)}>
          <div className="rate-box" onClick={e=>e.stopPropagation()}>
            <h3>Rate this Product</h3>
            <p>{rateModal.name}</p>
            <div className="rate-stars">
              {[1,2,3,4,5].map(i=>(
                <span key={i} className={`rate-star${i<=(starHover||starSel)?" lit":""}`}
                  onMouseEnter={()=>setStarHover(i)} onMouseLeave={()=>setStarHover(0)}
                  onClick={()=>setStarSel(i)}>★</span>
              ))}
            </div>
            <textarea className="rate-ta" rows={3} placeholder="Write a review (optional)..." value={rateText} onChange={e=>setRateText(e.target.value)}/>
            <div className="mbtns">
              <button className="mbtn-save" onClick={submitRating}>⭐ Submit Rating</button>
              <button className="mbtn-cancel" onClick={()=>setRateModal(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* HERO */}
      <div className="hero">
        <div className="hc">
          <h2>Your Style, <span>Your Story</span></h2>
          <p>Real fashion, real products. {totalProd} handpicked items across {CATS.length} categories.</p>
          <button className="hbtn" onClick={()=>{setActiveCat(CATS[0]);setSearch("");}}>Explore Collections →</button>
        </div>
      </div>

      {/* SEARCH */}
      <div className="sbar">
        <input placeholder={`🔍  Search all ${totalProd} products…`} value={search} onChange={e=>setSearch(e.target.value)} />
        {searchActive && <button onClick={()=>setSearch("")}>✕ Clear</button>}
      </div>

      {/* FILTER BAR */}
      <div className="fbar">
        <label>Sort by:</label>
        <select className="fsel" value={sortBy} onChange={e=>setSortBy(e.target.value)}>
          <option value="default">Default</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Top Rated</option>
          <option value="popular">Most Popular</option>
        </select>
        <span className="fcount">{displayProducts.length} products</span>
      </div>

      {/* CATEGORY PILLS */}
      {!searchActive && (
        <div className="csec">
          <h3>Categories</h3>
          <div className="cpills">
            {CATS.map(c=>(
              <button key={c} className={`pill${activeCat===c?" on":""}`} onClick={()=>setActiveCat(c)}>
                {c} <span className="pcount">({PRODUCTS[c].length})</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* PRODUCTS GRID */}
      <div className="psec">
        <p style={{color:"var(--gray)",fontSize:13,marginBottom:22}}>
          {searchActive ? `Search results for "${search}" — ${displayProducts.length} found` : `${activeCat} — ${displayProducts.length} products`}
        </p>
        <div className="pgrid">
          {displayProducts.map(p=>(
            <div className="pcard" key={p.id}>
              <img className="pimg" src={p.img} alt={p.name} onError={e=>{e.target.onerror=null;e.target.style.background="#f5f0eb";}} />
              <div className="pinfo">
                <div className="pname">{p.name}</div>
                <Stars productId={p.id} baseRating={p.rating} baseReviews={p.reviews} />
                <div className="pprice">{fmt(p.price)}</div>
                <div style={{display:"flex",gap:6}}>
                  <button className={`bbuy${added.has(p.id)?" ok":""}`} style={{flex:1}} onClick={()=>addToCart(p)}>
                    {added.has(p.id)?"✓ Added!":"Add to Cart"}
                  </button>
                  <button style={{padding:"11px 10px",background:"#FBF6EC",border:"1.5px solid #E8D5A0",borderRadius:"var(--rs)",cursor:"pointer",fontSize:13,color:"var(--gold)",fontWeight:600}} onClick={()=>{setRateModal(p);setStarSel(0);setStarHover(0);}} title="Rate this product">⭐</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {toast && <div className="toast">{toast}</div>}
    </>
  );
}
