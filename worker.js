export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/create-checkout-session") {
      if (request.method !== "POST") {
        return Response.json({ error: "Method not allowed" }, { status: 405 });
      }

      try {
        const { items } = await request.json();

        const products = {
          1: 9900,
          2: 11000,
          3: 12000,
          4: 18000,
          5: 9500,
          6: 19900,
          7: 5000
        };

        if (!Array.isArray(items) || !items.length) {
          return Response.json({ error: "Invalid cart" }, { status: 400 });
        }

        const form = new URLSearchParams();
        form.set("mode", "payment");
        form.set("success_url", url.origin + "/?success=1");
        form.set("cancel_url", url.origin + "/?cancelled=1");

        let index = 0;

        for (const item of items) {
          const price = products[item.id];
          const qty = Number(item.qty);

          if (!price || !Number.isInteger(qty) || qty < 1 || qty > 20) {
            return Response.json({ error: "Invalid item" }, { status: 400 });
          }

          form.set(`line_items[${index}][price_data][currency]`, "usd");
          form.set(`line_items[${index}][price_data][product_data][name]`, `Elite Vault Item ${item.id}`);
          form.set(`line_items[${index}][price_data][unit_amount]`, String(price));
          form.set(`line_items[${index}][quantity]`, String(qty));
          index++;
        }

        const response = await fetch("https://api.stripe.com/v1/checkout/sessions", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${env.STRIPE_SECRET_KEY}`,
            "Content-Type": "application/x-www-form-urlencoded"
          },
          body: form
        });

        const data = await response.json();

        if (!response.ok) {
          return Response.json({ error: data.error?.message || "Stripe checkout failed" }, { status: 400 });
        }

        return Response.json({ url: data.url });
      } catch {
        return Response.json({ error: "Checkout failed" }, { status: 500 });
      }
    }

    return env.ASSETS.fetch(request);
  }
};