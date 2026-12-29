<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#10100f">
<meta name="robots" content="noindex, nofollow">
<title>THE ELITE VAULT | GA-2100 Collection</title>
<style>
:root {
  --bg:#10100f; --surface:#191917; --gold:#d4b477;
  --cream:#f4f0e8; --muted:#a6a197; --line:#343127; --green:#b6c2a0;
}
* {box-sizing:border-box}
html {scroll-behavior:smooth}
body {margin:0;background:var(--bg);color:var(--cream);font-family:Arial,sans-serif}
button,input {font:inherit}
button,a {cursor:pointer}
a {color:inherit;text-decoration:none}
header {
  height:78px;padding:0 7%;display:flex;align-items:center;justify-content:space-between;
  border-bottom:1px solid #ffffff12;position:sticky;top:0;background:#10100fee;
  backdrop-filter:blur(18px);z-index:5
}
.logo {font-size:18px;font-weight:900;letter-spacing:2.5px;color:var(--cream)}
.logo span {color:var(--gold)}
nav {display:flex;gap:30px;font-size:10px;letter-spacing:1.7px}
nav a {color:#bcb8af;transition:color .2s}
nav a:hover {color:var(--gold)}
.cart-btn {
  border:1px solid var(--gold);background:transparent;color:var(--gold);
  padding:12px 17px;font-size:11px;letter-spacing:1px;transition:background .2s,color .2s
}
.cart-btn:hover {background:var(--gold);color:#111}
.hero {
  min-height:660px;padding:100px 9%;display:flex;align-items:center;position:relative;overflow:hidden;
  background:linear-gradient(90deg,#10100f 0%,#10100fe8 46%,#10100f55 100%),
  radial-gradient(ellipse at 78% 48%,#78613a 0%,#29251c 28%,#10100f 68%)
}
.hero::before {
  content:"";position:absolute;width:480px;height:480px;right:10%;top:50%;
  transform:translateY(-50%);border:1px solid #d4b47722;border-radius:50%;
  box-shadow:0 0 0 45px #d4b47708,0 0 0 90px #d4b47705
}
.hero::after {
  content:"GA-2100";position:absolute;right:4%;bottom:8%;color:#ffffff08;
  font-size:clamp(70px,13vw,170px);font-weight:900;letter-spacing:-8px;pointer-events:none
}
.hero-content {max-width:650px;position:relative;z-index:1}
.eyebrow {color:var(--gold);font-size:10px;letter-spacing:4px;font-weight:bold}
h1 {font-size:clamp(50px,8vw,92px);line-height:.92;letter-spacing:-4px;margin:24px 0;font-weight:800}
.hero p {color:#c0bbb1;line-height:1.9;max-width:450px;font-size:14px}
.hero-actions {display:flex;align-items:center;gap:20px;flex-wrap:wrap;margin-top:28px}
.gold-btn {
  display:inline-block;background:var(--gold);color:#15130f;padding:15px 20px;
  font-size:11px;font-weight:bold;letter-spacing:1px;transition:transform .2s,background .2s
}
.gold-btn:hover {transform:translateY(-2px);background:#e4c98f}
.hero-note {color:#aaa;font-size:11px;letter-spacing:1px}
.hero-note strong {color:var(--cream);font-size:16px}
section {padding:90px 8%}
.shop-section {background:#121211}
.section-top {display:flex;justify-content:space-between;align-items:flex-end;gap:25px;margin-bottom:30px}
.section-head h2 {font-size:38px;letter-spacing:-1.5px;margin:12px 0 8px}
.muted {color:var(--muted);font-size:13px;line-height:1.8}
.price-note {color:var(--gold);font-size:13px;font-weight:bold;letter-spacing:1px;white-space:nowrap}
.search {
  width:100%;max-width:380px;background:var(--surface);border:1px solid var(--line);
  color:var(--cream);padding:14px 16px;margin-bottom:24px;outline:none
}
.search:focus {border-color:var(--gold)}
.products {display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}
.card {background:var(--surface);border:1px solid #ffffff0d;transition:transform .25s,border-color .25s,box-shadow .25s;overflow:hidden}
.card:hover {transform:translateY(-5px);border-color:#d4b47766;box-shadow:0 18px 45px #0005}
.product-image {
  height:300px;background:radial-gradient(ellipse at 50% 45%,#4a463b 0%,#2a2924 33%,#1a1a18 72%);
  display:flex;align-items:center;justify-content:center;overflow:hidden;position:relative
}
.product-image::after {
  content:"THE ELITE VAULT";position:absolute;bottom:13px;left:15px;
  color:#ffffff55;font-size:8px;letter-spacing:2px
}
.product-image img {height:100%;width:100%;object-fit:contain;padding:20px;transition:transform .35s}
.card:hover .product-image img {transform:scale(1.06)}
.fallback-swatch {
  width:170px;height:170px;border-radius:26px;border:3px solid var(--swatch,#d4b477);
  background:#141412;display:flex;flex-direction:column;align-items:center;justify-content:center;
  gap:8px;box-shadow:inset 0 0 0 6px color-mix(in srgb, var(--swatch,#d4b477) 25%, transparent)
}
.fallback-swatch strong {color:var(--cream);font-size:14px;letter-spacing:1px}
.fallback-swatch span {color:var(--gold);font-size:10px;letter-spacing:1.5px;text-transform:uppercase}
.info {padding:20px}
.tag {color:var(--green);font-size:9px;letter-spacing:1.5px;display:inline-block;margin-bottom:12px}
.info h3 {font-size:15px;margin:0 0 8px}
.info p {color:var(--muted);font-size:12px;line-height:1.6;min-height:35px}
.row {display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:17px;padding-top:15px;border-top:1px solid #ffffff12}
.price {color:var(--gold);font-size:19px;font-weight:bold}
.add {background:var(--gold);color:#15130f;border:0;padding:11px 13px;font-size:10px;font-weight:bold;letter-spacing:.6px;transition:background .2s}
.add:hover {background:#e4c98f}
.about-section {display:grid;grid-template-columns:1.1fr .9fr;gap:55px;align-items:center;background:#171715}
.about-section h2 {font-size:clamp(32px,4vw,48px);line-height:1.05;letter-spacing:-1.5px}
.about-panel {padding:38px;background:linear-gradient(145deg,#22221e,#171715);border:1px solid #d4b47744}
.about-panel h2 {font-size:34px}
.standard-list {list-style:none;padding:8px 0 0;margin:0}
.standard-list li {color:#c4c0b7;font-size:12px;padding:12px 0;border-top:1px solid #ffffff12}
.standard-list li::before {content:"—";color:var(--gold);margin-right:10px}
.contact-section {text-align:center}
.contact-section h2 {font-size:38px;letter-spacing:-1px}
.contact-email {display:inline-block;margin-top:5px;color:var(--gold);border-bottom:1px solid #d4b47766;padding-bottom:5px}
.social-label {color:#aaa;font-size:10px;letter-spacing:2.5px;margin-top:30px}
.social-links {display:flex;flex-wrap:wrap;gap:10px;margin-top:16px;justify-content:center}
.social-links a {
  display:inline-flex;align-items:center;justify-content:center;padding:12px 15px;
  border:1px solid var(--line);color:#cfc9bd;font-size:10px;font-weight:bold;
  letter-spacing:1px;transition:all .2s
}
.social-links a:hover {border-color:var(--gold);color:var(--gold);transform:translateY(-2px)}
footer {border-top:1px solid #ffffff12;padding:27px 8%;display:flex;justify-content:space-between;gap:20px;color:#827f77;font-size:10px;letter-spacing:.4px}
.drawer {
  position:fixed;right:-430px;top:0;width:min(420px,100%);height:100%;background:#191917;
  z-index:10;padding:25px;transition:right .25s;overflow:auto;border-left:1px solid var(--line);
  box-shadow:-20px 0 60px #0007
}
.drawer.open {right:0}
.overlay {position:fixed;inset:0;background:#000b;z-index:8;display:none}
.overlay.show {display:block}
.drawer-head {display:flex;justify-content:space-between;align-items:center}
.drawer-head h2 {font-size:24px}
.close {background:none;color:white;border:0;font-size:27px}
.cart-item {padding:17px 0;border-bottom:1px solid #ffffff19}
.cart-item .remove-btn {background:none;border:0;color:#e99;padding:0;font-size:12px}
.qty-controls {display:inline-flex;align-items:center;border:1px solid var(--line);border-radius:3px;overflow:hidden}
.qty-btn {
  background:#23231f;color:var(--cream);border:0;width:28px;height:28px;
  display:inline-flex;align-items:center;justify-content:center;font-size:15px;transition:background .15s
}
.qty-btn:hover {background:var(--gold);color:#111}
.qty-val {min-width:28px;text-align:center;font-size:12px;color:var(--cream)}
.total {display:flex;justify-content:space-between;margin:25px 0;font-size:19px}
.checkout {width:100%;padding:16px;background:var(--gold);color:#111;border:0;font-weight:bold}
.checkout:disabled {opacity:.6;cursor:wait}
.empty {padding:25px 0;color:#999}
@media(max-width:800px) {
  nav {display:none}
  .products {grid-template-columns:repeat(2,minmax(0,1fr))}
  .about-section {grid-template-columns:1fr}
  section {padding:65px 6%}
  .hero {min-height:560px;padding:80px 7%}
  .hero::before {right:-160px;opacity:.7}
}
@media(max-width:500px) {
  header {height:68px;padding:0 5%}
  .logo {font-size:15px;letter-spacing:1.5px}
  .cart-btn {padding:10px 12px;font-size:10px}
  .products {grid-template-columns:1fr}
  .section-top {align-items:flex-start;flex-direction:column}
  .hero {min-height:540px}
  .hero::after {font-size:70px;letter-spacing:-4px}
  .hero h1 {letter-spacing:-2px}
  .product-image {height:280px}
  .about-panel {padding:27px}
  footer {flex-direction:column}
}
</style>
</head>
<body>
<header>
  <a class="logo" href="#home">THE <span>ELITE</span> VAULT.</a>
  <nav>
    <a href="#home">HOME</a>
    <a href="#shop">COLLECTION</a>
    <a href="#about">ABOUT</a>
    <a href="#contact">CONTACT</a>
  </nav>
  <button class="cart-btn" onclick="toggleCart()">BAG (<span id="count">0</span>)</button>
</header>

<main>
<section class="hero" id="home">
  <div class="hero-content">
    <div class="eyebrow">THE ICONIC 2100 SERIES</div>
    <h1>YOUR STYLE.<br>YOUR COLOR.<br>$50.</h1>
    <p>Shop the octagonal G-SHOCK GA-2100 in a range of color options. Find your everyday statement piece at The Elite Vault.</p>
    <div class="hero-actions">
      <a href="#shop" class="gold-btn">SHOP THE COLLECTION →</a>
      <span class="hero-note">EVERY LISTED WATCH<br><strong>$50</strong></span>
    </div>
  </div>
</section>

<section class="shop-section" id="shop">
  <div class="section-top">
    <div class="section-head">
      <div class="eyebrow">THE COLLECTION</div>
      <h2>GA-2100 Colorways</h2>
      <p class="muted">Choose your color or model code
