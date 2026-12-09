
const ADMIN_PAGE = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#080e19">
<title>PKC | Payment Management</title>
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Arial,sans-serif;background:#080e19;color:#f5f7fb;min-height:100vh;padding:24px 15px}
.container{max-width:680px;margin:20px auto}
.topbar{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:35px}
.brand{display:flex;align-items:center;gap:12px}
.logo{width:46px;height:46px;display:grid;place-items:center;background:linear-gradient(135deg,#f2d58b,#bd8b32);color:#111827;border-radius:13px;font-size:25px;font-weight:900}
.brand-name{font-size:15px;font-weight:800;letter-spacing:1.3px}
.brand-sub{color:#d6ad55;font-size:10px;letter-spacing:2px;margin-top:4px}
.secure{font-size:11px;color:#8ee0b0;background:#10291f;border:1px solid #205c3c;padding:8px 11px;border-radius:30px}
.eyebrow{color:#d6ad55;font-size:11px;font-weight:bold;letter-spacing:2px;margin-bottom:12px}
h1{font-size:clamp(27px,6vw,38px);margin-bottom:10px}
.intro{color:#9ba8ba;font-size:14px;line-height:1.7;margin-bottom:25px}
.info-grid{display:grid;grid-template-columns:1fr 1fr;gap:13px;margin-bottom:23px}
.info-card{background:#111c2c;border:1px solid #26354b;border-radius:15px;padding:17px}
.info-label{color:#9ba8ba;font-size:11px;margin-bottom:9px}
.info-value{font-size:15px;font-weight:bold}
.info-note{color:#d6ad55;font-size:11px;margin-top:6px}
.form-card{background:#111c2c;border:1px solid #293951;border-radius:20px;padding:25px;box-shadow:0 18px 50px #0004}
.form-heading{margin-bottom:24px}
.form-heading h2{font-size:20px;margin-bottom:7px}
.form-heading p{font-size:13px;color:#9ba8ba;line-height:1.6}
.field{margin-bottom:19px}
label{display:block;font-size:12px;font-weight:bold;color:#dbe3ee;margin-bottom:9px}
input,select,textarea{width:100%;background:#0b1524;border:1px solid #34445c;color:#fff;border-radius:11px;padding:14px;outline:none;font-size:14px;font-family:inherit}
input:focus,select:focus,textarea:focus{border-color:#d6ad55;box-shadow:0 0 0 3px #d6ad551f}
input::placeholder,textarea::placeholder{color:#718096}
textarea{resize:vertical;min-height:90px}
.two-columns{display:grid;grid-template-columns:1fr 1fr;gap:14px}
button{width:100%;border:0;border-radius:11px;padding:16px;font-size:14px;font-weight:bold;cursor:pointer}
button:disabled{opacity:.6;cursor:not-allowed}
.submit-btn{background:linear-gradient(135deg,#f0d28a,#c29440);color:#111827;margin-top:5px}
.result{display:none;margin-top:22px;padding:18px;border-radius:13px;background:#0b211b;border:1px solid #246044;overflow-wrap:anywhere}
.result h3{color:#8ee0b0;font-size:16px;margin-bottom:12px}
.result p{color:#c6d4cc;font-size:13px;line-height:1.8;margin:8px 0}
.result a{color:#f0d28a;display:inline-block;margin-top:10px;font-size:13px;overflow-wrap:anywhere}
.copy-btn{margin-top:14px;background:#24364c;color:white;border:1px solid #3c526d}
.error{background:#291719;border-color:#743b40}
.error h3{color:#ffaaaa}
.footer{text-align:center;color:#718096;font-size:11px;margin-top:27px;line-height:1.8}
@media(max-width:520px){
body{padding:20px 13px}
.form-card{padding:19px 15px}
.two-columns{grid-template-columns:1fr;gap:0}
.info-card{padding:14px}
}
</style>
</head>
<body>
<main class="container">
<header class="topbar">
<div class="brand">
<div class="logo">P</div>
<div>
<div class="brand-name">PRINCE KELLY</div>
<div class="brand-sub">CREATIVE · ADMIN</div>
</div>
</div>
<div class="secure">● Secure access</div>
</header>

<div class="eyebrow">ADMINISTRATION PORTAL</div>
<h1>Payment Management</h1>
<p class="intro">Create payment requests for approved customer orders and manage checkout links.</p>

<div class="info-grid">
<div class="info-card">
<div class="info-label">PAYMENT GATEWAY</div>
<div class="info-value">Flutterwave</div>
<div class="info-note">Payment integration</div>
</div>
<div class="info-card">
<div class="info-label">SUPPORTED CURRENCIES</div>
<div class="info-value">NGN · USD · EUR</div>
<div class="info-note">Available options</div>
</div>
</div>

<section class="form-card">
<div class="form-heading">
<h2>Create Payment Request</h2>
<p>Enter the customer's details and approved payment amount.</p>
</div>

<form id="paymentForm">
<div class="field">
<label for="token">Administrator Password</label>
<input id="token" type="password" required autocomplete="off" placeholder="Enter administrator password">
</div>

<div class="two-columns">
<div class="field">
<label for="name">Customer's Full Name</label>
<input id="name" type="text" required placeholder="Full name">
</div>
<div class="field">
<label for="email">Customer's Email</label>
<input id="email" type="email" required placeholder="customer@example.com">
</div>
</div>

<div class="field">
<label for="phone">Customer's Phone Number</label>
<input id="phone" type="tel" placeholder="Phone number">
</div>

<div class="two-columns">
<div class="field">
<label for="amount">Approved Payment Amount</label>
<input id="amount" type="number" min="1" step="0.01" required placeholder="Enter amount">
</div>
<div class="field">
<label for="currency">Currency</label>
<select id="currency">
<option value="NGN">NGN - Nigerian Naira</option>
<option value="USD">USD - US Dollar</option>
<option value="EUR">EUR - Euro</option>
</select>
</div>
</div>

<div class="field">
<label for="description">Service / Payment Description</label>
<textarea id="description" required>Prince Kelly Creative design service</textarea>
</div>

<button id="submitButton" class="submit-btn" type="submit">Generate Test Payment Link →</button>
</form>
<div id="result" class="result" aria-live="polite"></div>
</section>

<footer class="footer">
PRINCE KELLY CREATIVE<br>
Professional Design. Creative Excellence.<br>
Authorized administration only.
</footer>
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
resultBox.className="result";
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
headers:{
"Content-Type":"application/json",
"Authorization":"Bearer "+token
},
body:JSON.stringify(payload)
});

const data=await response.json();

if(!response.ok||!data.success){
let message=data.error||"Could not generate payment link.";

if(data.diagnostics){
message+="\\nFlutterwave secret available: "+(data.diagnostics.flutterwaveSecretPresent?"YES":"NO");
message+="\\nAdmin token available: "+(data.diagnostics.adminTokenPresent?"YES":"NO");
}

throw new Error(message);
}

resultBox.className="result";
resultBox.replaceChildren();

const heading=document.createElement("h3");
heading.textContent="✓ Test Payment Link Generated";

const reference=document.createElement("p");
reference.textContent="Transaction Reference: "+data.transaction_reference;

const link=document.createElement("a");
link.href=data.payment_link;
link.target="_blank";
link.rel="noopener noreferrer";
link.textContent="Open Flutterwave Checkout";

const copyButton=document.createElement("button");
copyButton.type="button";
copyButton.className="copy-btn";
copyButton.textContent="Copy Payment Link";
copyButton.addEventListener("click",async()=>{
try{
await navigator.clipboard.writeText(data.payment_link);
copyButton.textContent="Link Copied!";
}catch{
copyButton.textContent="Copy unavailable";
}
});

resultBox.append(heading,reference,link,copyButton);

}catch(error){
resultBox.className="result error";
resultBox.textContent=error.message;
}finally{
button.disabled=false;
button.textContent="Generate Test Payment Link →";
}
});
</script>
</body>
</html>`;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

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

      // Read and validate the Production secrets.
      const flwSecret = typeof env?.FLW_SECRET_KEY === "string"
        ? env.FLW_SECRET_KEY.trim()
        : "";

      const adminToken = typeof env?.PKC_ADMIN_TOKEN === "string"
        ? env.PKC_ADMIN_TOKEN.trim()
        : "";

      if (!flwSecret || !adminToken) {
        return Response.json({
          error: "Payment configuration is incomplete",
          diagnostics: {
            flutterwaveSecretPresent: Boolean(flwSecret),
            adminTokenPresent: Boolean(adminToken)
          }
        }, { status: 500 });
      }

      const authorization = request.headers.get("Authorization");

      if (authorization !== "Bearer " + adminToken) {
        return Response.json(
          { error: "Unauthorized. Check your administrator password." },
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
          { error: "Please provide valid customer and payment details." },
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
              "Authorization": "Bearer " + flwSecret,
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
            
