const PRODUCTS = {
  1: { name: "G-SHOCK GA-2100 Black", price: 5000 },
  2: { name: "G-SHOCK GA-2100 Red", price: 5000 },
  3: { name: "G-SHOCK GA-2100 Blue", price: 5000 },
  4: { name: "G-SHOCK GA-2100 White", price: 5000 },
  5: { name: "G-SHOCK GA-2100 Yellow", price: 5000 },
  6: { name: "G-SHOCK GA-2100 Clear", price: 5000 }
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname !== "/api/create-checkout-session") {
      return env.ASSETS.fetch(request);
    }

    if (request.method !== "POST") {
      return Response.json(
        { error: "Method not allowed" },
        { status: 405, headers: { Allow: "POST" } }
      );
    }

    if (!env.STRIPE_SECRET_KEY) {
      return Response.json(
        { error: "Checkout is not configured." },
        { status: 500 }
      );
    }

    try {
      const body = await request.json();
      const { items } = body ?? {};

      if (!Array.isArray(items) || items.length === 0 || items.length > 6) {
        return Response.json({ error: "Invalid cart." }, { status: 400 });
      }

      const form = new URLSearchParams();
      form.set("mode", "payment");
      form.set("success_url", `${url.origin}/?success=1`);
      form.set("cancel_url", `${url.origin}/?cancelled=1`);

      const seen = new Set();

      for (let index = 0; index < items.length; index++) {
        const item = items[index];
        const product = PRODUCTS[item?.id];
        const qty = item?.qty;

        if (
          !product ||
          seen.has(item.id) ||
          !Number.isInteger(qty) ||
          qty < 1 ||
          qty > 20
        ) {
          return Response.json({ error: "Invalid cart item." }, { status: 400 });
        }

        seen.add(item.id);

        form.set(
          `line_items[${index}][price_data][currency]`,
          "usd"
        );
        form.set(
          `line_items[${index}][price_data][product_data][name]`,
          product.name
        );
        form.set(
          `line_items[${index}][price_data][unit_amount]`,
          String(product.price)
        );
        form.set(
          `line_items[${index}][quantity]`,
          String(qty)
        );
      }

      const stripeResponse = await fetch(
        "https://api.stripe.com/v1/checkout/sessions",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${env.STRIPE_SECRET_KEY}`,
            "Content-Type": "application/x-www-form-urlencoded"
          },
          body: form
        }
      );

      const stripeData = await stripeResponse.json();

      if (!stripeResponse.ok || !stripeData.url) {
        console.error("Stripe checkout error:", stripeData.error?.message);
        return Response.json(
          { error: "Unable to start checkout. Please try again." },
          { status: 502 }
        );
      }

      return Response.json({ url: stripeData.url });
    } catch (error) {
      console.error("Checkout request error:", error);
      return Response.json(
        { error: "Checkout failed. Please try again." },
        { status: 500 }
      );
    }
  }
};
