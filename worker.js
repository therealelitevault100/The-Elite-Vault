const PRODUCTS = {
  "ga-2100-1a1": { name: "GA-2100-1A1 · Stealth Black", price: 5000 },
  "ga-2100-7a7": { name: "GA-2100-7A7 · Arctic White", price: 5000 },
  "ga-2100-4a": { name: "GA-2100-4A · Crimson Red", price: 5000 },
  "ga-2110su-9a": { name: "GA-2110SU-9A · Solar Yellow", price: 5000 },
  "ga-2110su-3a": { name: "GA-2110SU-3A · Military Olive Green", price: 5000 },
  "ga-2100ff-8a": { name: "GA-2100FF-8A · Metallic Silver-Grey", price: 5000 },
  "ga-2100-1a2": { name: "GA-2100-1A2 · Black & Neon Blue", price: 5000 },
  "ga-2110et-2a": { name: "GA-2110ET-2A · Earth Tone Navy Blue", price: 5000 },
  "ga-2100gb-1a": { name: "GA-2100GB-1A · Black & Gold", price: 5000 }
};

const MAX_ITEMS = Object.keys(PRODUCTS).length;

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
        { error: "Checkout is not configured. Missing STRIPE_SECRET_KEY." },
        { status: 500 }
      );
    }

    try {
      const body = await request.json();
      const { items } = body ?? {};

      if (!Array.isArray(items) || items.length === 0 || items.length > MAX_ITEMS) {
        return Response.json({ error: "Invalid cart." }, { status: 400 });
      }

      const form = new URLSearchParams();
      form.set("mode", "payment");
      form.set("shipping_address_collection[allowed_countries][0]", "US");
      form.set("success_url", `${url.origin}/?success=1`);
      form.set("cancel_url", `${url.origin}/?cancelled=1`);

      const seen = new Set();

      for (let index = 0; index < items.length; index++) {
        const item = items[index];
        const product = PRODUCTS[item?.id];
        const qty = Number(item?.qty ?? item?.quantity);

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

        form.set(`line_items[${index}][price_data][currency]`, "usd");
        form.set(`line_items[${index}][price_data][product_data][name]`, product.name);
        form.set(`line_items[${index}][price_data][unit_amount]`, String(product.price));
        form.set(`line_items[${index}][quantity]`, String(qty));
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
          { error: stripeData.error?.message || "Unable to start checkout. Please try again." },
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
