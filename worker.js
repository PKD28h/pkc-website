
const ADMIN_PAGE = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>PKC Payment Requests</title>
<style>
*{box-sizing:border-box}
body{margin:0;padding:24px 16px;background:#07172d;color:#f7f4ed;font-family:Arial,sans-serif}
.container{max-width:520px;margin:30px auto;padding:26px;background:#10243e;border:1px solid #33445c;border-radius:14px}
h1{color:#d5aa48;margin-top:0}
p{line-height:1.6;color:#d5dce5}
label{display:block;margin:17px 0 7px;font-size:14px}
input,select,textarea{width:100%;padding:13px;border:1px solid #52647a;border-radius:7px;background:#07172d;color:white;font-size:15px}
button{width:100%;margin-top:20px;padding:14px;border:0;border-radius:7px;background:#d5aa48;color:#07172d;font-size:15px;font-weight:bold;cursor:pointer}
button:disabled{opacity:.6}
#result{display:none;margin-top:22px;padding:16px;border-radius:8px;background:#07172d;overflow-wrap:anywhere}
#result a{color:#e8bd5c}
.warning{font-size:13px;color:#e8bd5c}
</style>
</head>
<body>
<main class="container">
<h1>PKC Payment Requests</h1>
<p>Generate a Flutterwave checkout link for a customer whose quote has already been approved.</p>
<p class="warning">Private admin tool. Do not share your administrator password.</p>
<form id="paymentForm">
<label for="token">Administrator password</label>
<input id="token" type="password" required autocomplete="off">
<label for="name">Customer's full name</label>
<input id="name" type="text" required>
<label for="email">Customer's email</label>
<input id="email" type="email" required>
<label for="phone">Customer's phone number</label>
<input id="phone" type="tel">
<label for="amount">Approved payment amount</label>
<input id="amount" type="number" min="1" step="0.01" required>
<label for="currency">Currency</label>
<select id="currency">
<option value="NGN">NGN — Nigerian Naira</option>
<option value="USD">USD — US Dollar</option>
<option value="EUR">EUR — Euro</option>
</select>
<label for="description">Service / payment description</label>
<textarea id="description" rows="3" required>Prince Kelly Creative design service</textarea>
<button id="submitButton" type="submit">Generate Test Payment Link</button>
</form>
<section id="result" aria-live="polite"></section>
</main>
<script>
const form=document.getElementById("paymentForm");
const button=document.getElementById("submitButton");
const resultBox=document.getElementById("result");
form.addEventListener("submit",async(event)=>{
event.preventDefault();
button.disabled=true;
button.textContent="Generating payment link...";
resultBox.style.display="block";
resultBox.textContent="Please wait...";
const payload={
name:document.getElementById("name").value.trim(),
email:document.getElementById("email").value.trim(),
phone:document.getElementById("phone").value.trim(),
amount:Number(document.getElementById("amount").value),
currency:document.getElementById("currency").value,
description:document.getElementById("description").value.trim()
};
const token=document.getElementById("token").value;
try{
const response=await fetch("/api/create-payment",{
method:"POST",
headers:{"Content-Type":"application/json","Authorization":"Bearer "+token},
body:JSON.stringify(payload)
});
const data=await response.json();
if(!response.ok||!data.success)throw new Error(data.error||"Could not generate payment link.");
const link=document.createElement("a");
link.href=data.payment_link;
link.target="_blank";
link.rel="noopener noreferrer";
link.textContent="Open Flutterwave Checkout";
const copyButton=document.createElement("button");
copyButton.type="button";
copyButton.textContent="Copy payment link";
copyButton.addEventListener("click",async()=>{
try{
await navigator.clipboard.writeText(data.payment_link);
copyButton.textContent="Link copied!";
}catch{
copyButton.textContent="Copy unavailable — copy the link above.";
}
});
resultBox.replaceChildren();
const heading=document.createElement("h3");
heading.textContent="Test payment link created";
const reference=document.createElement("p");
reference.textContent="Reference: "+data.transaction_reference;
resultBox.append(heading,link,reference,copyButton);
}catch(error){
resultBox.textContent=error.message;
}finally{
button.disabled=false;
button.textContent="Generate Test Payment Link";
}
});
</script>
</body>
</html>`;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Serve the admin page directly from the Worker.
    if (url.pathname === "/admin-payment.html") {
      if (request.method !== "GET") {
        return new Response("Method not allowed", { status: 405 });
      }

      return new Response(ADMIN_PAGE, {
        headers: {
          "Content-Type": "text/html; charset=UTF-8",
          "Cache-Control": "no-store"
        }
      });
    }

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

      if (!env.FLW_SECRET_KEY || !env.PKC_ADMIN_TOKEN) {
        return Response.json(
          { error: "Payment configuration is incomplete" },
          { status: 500 }
        );
      }

      const token = request.headers.get("Authorization");

      if (token !== "Bearer " + env.PKC_ADMIN_TOKEN) {
        return Response.json(
          { error: "Unauthorized" },
          { status: 401 }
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
      const description = String(
        body.description || "Graphic design service"
      ).trim();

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

      const txRef = "PKC-" + crypto.randomUUID();

      try {
        const paymentResponse = await fetch(
          "https://api.flutterwave.com/v3/payments",
          {
            method: "POST",
            headers: {
              Authorization: "Bearer " + env.FLW_SECRET_KEY,
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              tx_ref: txRef,
              amount,
              currency,
              redirect_url: url.origin + "/",
              customer: {
                name,
                email,
                phone_number: phone
              },
              customizations: {
                title: "Prince Kelly Creative",
                description: description.slice(0, 200),
                logo: url.origin + "/images/prince-kelly-creative-logo-new.png"
              }
            })
          }
        );

        const result = await paymentResponse.json();

        if (
          !paymentResponse.ok ||
          result.status !== "success" ||
          !result.data?.link
        ) {
          return Response.json(
            {
              error: "Flutterwave could not create the payment link. Check your test account and currency settings."
            },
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
                
