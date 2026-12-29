export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  const secret = process.env.STRIPE_SECRET_KEY;

  if (!secret) {
    return res.status(500).json({
      error: "Stripe secret key is missing."
    });
  }

  const watches = {
    1: { name: "G-SHOCK DW-5600", price: 9900 },
    2: { name: "G-SHOCK GA-2100", price: 11000 },
    3: { name: "G-SHOCK GA-100", price: 12000 },
    4: { name: "G-SHOCK GM-2100", price: 18000 },
    5: { name: "G-SHOCK DW-6900", price: 9500 },
    6: { name: "G-SHOCK Metal Series", price: 19900 },
    7: { name: "G-SHOCK GA-2100 RED", price: 5000 }
  };

  try {
    const cart = req.body?.items;

    if (!Array.isArray(cart) || !cart.length) {
      return res.status(400).json({
        error: "Your bag is empty."
      });
    }

    const params = new URLSearchParams();

    params.append("mode", "payment");
    params.append(
      "success_url",
      "https://the-elite-vault.vercel.app/?success=1"
    );
    params.append(
      "cancel_url",
      "https://the-elite-vault.vercel.app/?cancelled=1"
    );

    params.append(
      "shipping_address_collection[allowed_countries][0]",
      "US"
    );

    cart.forEach((item, i) => {
      const watch = watches[item.id];
      const qty = Number(item.qty);

      if (!watch || !Number.isInteger(qty) || qty < 1 || qty > 10) {
        throw new Error("Invalid product or quantity.");
      }

      params.append(
        `line_items[${i}][price_data][currency]`,
        "usd"
      );

      params.append(
        `line_items[${i}][price_data][product_data][name]`,
        watch.name
      );

      params.append(
        `line_items[${i}][price_data][unit_amount]`,
        String(watch.price)
      );

      params.append(
        `line_items[${i}][quantity]`,
        String(qty)
      );
    });

    const stripe = await fetch(
      "https://api.stripe.com/v1/checkout/sessions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${secret}`,
          "Content-Type": "application/x-www-form-urlencoded"
        },
        body: params.toString()
      }
    );

    const result = await stripe.json();

    if (!stripe.ok) {
      console.error("Stripe:", result.error?.message);

      return res.status(502).json({
        error: result.error?.message || "Stripe checkout failed."
      });
    }

    return res.status(200).json({
      url: result.url
    });

  } catch (error) {
    console.error(error);

    return res.status(400).json({
      error: error.message || "Checkout failed."
    });
  }
}
