async function checkout() {
  if (!cart.length) {
    alert("Your bag is empty.");
    return;
  }

  const btn = document.querySelector(".checkout");
  btn.disabled = true;
  btn.textContent = "REDIRECTING...";

  const payload = {
    items: cart.map((item) => ({
      id: item.id,
      code: item.code,
      name: item.name,
      price: 50,
      qty: Math.max(1, parseInt(item.qty, 10) || 1),
      quantity: Math.max(1, parseInt(item.qty, 10) || 1),
    })),
  };

  try {
    const res = await fetch("/api/create-checkout-session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const text = await res.text();
    let data = {};
    try {
      data = JSON.parse(text);
    } catch {
      throw new Error(text || `HTTP ${res.status}`);
    }

    if (!res.ok || !data.url) {
      throw new Error(data.error || "Could not start checkout.");
    }

    window.location.href = data.url;
  } catch (err) {
    alert("Checkout error: " + err.message);
    btn.disabled = false;
    btn.textContent = "CHECKOUT";
  }
}
