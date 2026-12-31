/* Writes the message as the visitor picks options, then sends it through Web3Forms */
(() => {
  const form = document.getElementById("ask"), bubble = document.getElementById("bubble"), status = document.getElementById("status");
  const send = document.getElementById("send"), mail = document.getElementById("mail"), copy = document.getElementById("copy");
  const { first, email } = form.dataset;
  const compose = () => {
    const data = new FormData(form), name = data.get("name").trim(), more = data.get("message").trim(), needs = data.getAll("need");
    return { name, needs, reach: data.get("email").trim(), text: [`Hi ${first}, ${name ? `this is ${name}. ` : ""}I saw your website and would like to talk.`, needs.join("\n"), more].filter(Boolean).join("\n\n") };
  };
  const write = () => {
    const { name, text } = compose();
    bubble.textContent = text;
    mail.href = `mailto:${email}?subject=${encodeURIComponent("Project enquiry" + (name ? " from " + name : ""))}&body=${encodeURIComponent(text)}`;
  };
  const say = (text, bad) => { status.hidden = false; status.toggleAttribute("data-bad", !!bad); status.textContent = text; };
  form.addEventListener("input", () => { write(); if (!send.disabled) status.hidden = true; });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (send.disabled) return;
    const { name, needs, reach, text } = compose(), f = form.elements;
    if (!f.access_key.value) return say(`The form is not connected yet. Please use "Email it" below or write to ${email}.`, true);
    const label = send.firstElementChild;
    send.disabled = true; label.textContent = "Sending"; status.hidden = true;
    try {
      const reply = await fetch(form.action, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: f.access_key.value, from_name: f.from_name.value, subject: `New portfolio enquiry from ${name}`,
          name, email: reach, needs: needs.join(" ") || "Not chosen", message: text, botcheck: f.botcheck.checked,
        }),
      });
      const result = await reply.json().catch(() => ({}));
      if (!reply.ok || !result.success) throw new Error(result.message || reply.status);
      form.reset(); write();
      say(`Thank you, ${name}. Your message is on its way and I will reply by email.`);
    } catch (err) {
      console.error("Contact form:", err);
      say(`That did not go through. Your message is still here, so please try again or write to ${email}.`, true);
    } finally { send.disabled = false; label.textContent = "Send message"; }
  });

  copy.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(bubble.textContent); copy.textContent = "Copied"; }
    catch { getSelection().selectAllChildren(bubble); copy.textContent = "Press Ctrl+C"; }
    setTimeout(() => (copy.textContent = "Copy it"), 2200);
  });
  write();
})();
