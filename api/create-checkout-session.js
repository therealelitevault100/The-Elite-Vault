
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const watches = {
      1: { name: "G-SHOCK DW-5600", price: 9900 },
      2: { name: "G-SHOCK GA-2100", price: 11000 },
      3: { name: "G-SHOCK GA-100", price: 12000 },
      4: { name: "G-SHOCK GM-2100", price: 18000 },
      5: { name: "G-SHOCK DW-6900", price: 9500 },
      6: { name: "G-SHOCK Metal Series", price: 19900 },
      7: { name: "G-SHOCK GA-2100 RED", price: 5000 }
    };

    const cart = req.body?.items;

    if (!Array.isArray(cart) || cart.length === 0) {
      return res.status(400).json({ error: "Your bag is empty." });
    }

    const params = new URLSearchParams();

    params.append("mode", "payment");
    params.append(
      "success_url",
      "https://the-elite-vault.vercel.app/?success=1&session_id={CHECKOUT_SESSION_ID}"
    );
    params.append(
      "cancel_url",
      "https://the-elite-vault.vercel.app/?cancelled=1"
    );
    params.append("shipping_address_collection[allowed_countries][0]", "US");

    let index = 0;

    for (const item of cart) {
      const watch = watches[item.id];
      const quantity = Number(item.qty);

      if (!watch || !Number.isInteger(quantity) ||
          quantity < 1 || quantity > 10) {
        return res.status(400).json({ error: "Invalid order." });
      }

      params.append(`line_items[${index}][price_data][currency]`, "usd");
      params.append(
        `line_items[${index}][price_data][product_data][name]`,
        watch.name
      );
      params.append(
        `line_items[${index}][price_data][unit_amount]`,
        String(watch.price)
      );
      params.append(`line_items[${index}][quantity]`, String(quantity));

      index++;
    }

    const response = await fetch(
      "https://api.stripe.com/v1/checkout/sessions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}`,
          "Content-Type": "application/x-www-form-urlencoded"
        },
        body: params
      }
    );

    const session = await response.json();

    if (!response.ok) {
      console.error("Stripe checkout error:", session.error?.message);
      return res.status(502).json({
        error: "Unable to create checkout session."
      });
    }

    return res.status(200).json({ url: session.url });

  } catch (error) {
    console.error("Checkout error:", error);
    return res.status(500).json({
      error: "Something went wrong."
    });
  }
}
