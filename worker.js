
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/health") {
      return Response.json({
        ok: true,
        service: "Prince Kelly Creative backend"
      });
    }

    if (url.pathname === "/api/create-payment") {
      if (request.method !== "POST") {
        return Response.json(
          { error: "Method not allowed" },
          { status: 405 }
        );
      }

      const token = request.headers.get("Authorization");

      if (token !== `Bearer ${env.PKC_ADMIN_TOKEN}`) {
        return Response.json(
          { error: "Unauthorized" },
          { status: 401 }
        );
      }

      if (!env.FLW_SECRET_KEY || !env.PKC_ADMIN_TOKEN) {
        return Response.json(
          { error: "Payment configuration is incomplete" },
          { status: 500 }
        );
      }

      let body;

      try {
        body = await request.json();
      } catch {
        return Response.json(
          { error: "Invalid request data" },
          { status: 400 }
        );
      }

      const name = String(body.name || "").trim();
      const email = String(body.email || "").trim();
      const phone = String(body.phone || "").trim();
      const amount = Number(body.amount);
      const currency = String(body.currency || "NGN").toUpperCase();
      const description = String(body.description || "Graphic design service").trim();

      if (
        !name ||
        !email ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        !Number.isFinite(amount) ||
        amount <= 0 ||
        amount > 1000000000 ||
        !["NGN", "USD", "EUR"].includes(currency)
      ) {
        return Response.json(
          { error: "Please provide valid customer and payment details" },
          { status: 400 }
        );
      }

      const txRef = `PKC-${crypto.randomUUID()}`;

      try {
        const paymentResponse = await fetch(
          "https://api.flutterwave.com/v3/payments",
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${env.FLW_SECRET_KEY}`,
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              tx_ref: txRef,
              amount,
              currency,
              redirect_url: `${url.origin}/`,
              customer: {
                name,
                email,
                phone_number: phone
              },
              customizations: {
                title: "Prince Kelly Creative",
                description: description.slice(0, 200),
                logo: `${url.origin}/images/prince-kelly-creative-logo-new.png`
              }
            })
          }
        );

        const result = await paymentResponse.json();

        if (!paymentResponse.ok || result.status !== "success" || !result.data?.link) {
          return Response.json(
            { error: "Flutterwave could not create the payment link. Check your test account and currency settings." },
            { status: 502 }
          );
        }

        return Response.json({
          success: true,
          payment_link: result.data.link,
          transaction_reference: txRef
        });

      } catch {
        return Response.json(
          { error: "Unable to contact Flutterwave. Please try again." },
          { status: 502 }
        );
      }
    }

    if (url.pathname.startsWith("/api/")) {
      return Response.json(
        { error: "API endpoint not found" },
        { status: 404 }
      );
    }

    return env.ASSETS.fetch(request);
  }
};
    
