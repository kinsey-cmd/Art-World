/* ==========================================================
   ART WORLD: APP.JS
   Section 2 (PRODUCTS) is the part you will edit most.
   ========================================================== */


/* ==========================================================
   1. SMALL HELPERS (leave these alone)
   ========================================================== */

// $("#id") finds one thing on the page
const $ = s => document.querySelector(s);

// el("div", "class", "text") creates a new element
const el = (tag, className, text) => {
  const e = document.createElement(tag);
  if (className) e.className = className;
  if (text != null) e.textContent = text;
  return e;
};


/* ==========================================================
   2. PRODUCTS AND POPUP FIELDS (edit here)
   ========================================================== */

// ---- Reusable fields ----
const LIGHTS = { k: "Lights needed?", t: "select", o: ["No", "Yes"] };
const COL    = { k: "Color", t: "text" };

// ---- Extra questions in the popup for each product kind ----
// k = question, t = type (text / select / checks), o = options, req:1 = required
const F = {

  frames: [
    { k: "Size", t: "select", o: ["4-inch", "6-inch", "8-inch", "8 × 12-inch", "Custom size"] },
    COL,
    LIGHTS
  ],

  dashboard: [
    { k: "Design", t: "text", req: 1 },
    COL
  ],

  nameplate: [
    { k: "Name to be made", t: "text", req: 1 },
    COL,
    LIGHTS
  ],

  phone: [
    { k: "Phone model number", t: "text", req: 1 },
    COL
  ],

  jewelry: [
    { k: "Type", t: "checks", o: ["Chain", "Pendant", "Earrings"], req: 1 },
    { k: "Letter", t: "select", o: ["No letter", "Letter as the pendant", "Letter inside a pendant"] },
    { k: "Letter(s)", t: "text" },
    COL
  ],

  keychain: [
    { k: "Type", t: "select", o: ["Letter", "Name", "Themed", "Other (your wish)"] },
    COL
  ],

  magnet: [
    { k: "Size", t: "select", o: ["2-inch", "3-inch", "Letter", "Other"] },
    COL
  ],

  bookmark: [
    { k: "Text on the bookmark", t: "select", o: ["Name", "Quote", "Name and quote"] },
    { k: "Name", t: "text" },
    { k: "Quote", t: "text" },
    COL
  ],
  clocks: [
  { k: "Size", t: "select", o: ["6-inch", "8-inch", "8 × 12-inch", "Custom size"] },
  COL
  ],

  giftret: [
    COL
  ]

};


// ---- The product list ----
// Each product:  ["Name", "Description", "popup kind", "badge on photo"]
// The last two are optional. Keep every quote mark and comma.
// Photo names come from the product name, e.g. "Phone cases" uses
// images/phone-cases-1.jpg, phone-cases-2.jpg ... (up to 5)
const PRODUCTS = {

  "Bouquets": [
    ["Crochet bouquets", "Handcrafted crochet bouquets make a lasting keepsake, personalized with your favorite colors, flowers, and a special message."],
    ["Chocolate bouquets", "Choose any chocolates you like for your bouquet, and add personal photos to make it uniquely yours."],
    ["Gift Boxes", "Made with your pictures. Describe anything you would like included. Customize your own products and gift to your loved one."]
  ],

  "Resin gifts": [

    ["Frames",
     "Personalized resin frames with your photos, names and special dates. Available in 4-inch, 6-inch, 8-inch, 8 × 12-inch or a custom size. The frame in the photos is 8 inches, so you can use it as a size reference. Choose your color, share your photos and add your own details. Fairy lights can be added if you'd like.",
     "frames",
     "8 inch frame"],

    ["Car dashboard",
     "A resin piece for your car dashboard, made with the design you choose: Ganesha, Om, a name, or your own idea, set on a real agate slice with a gold base. Pick your color and tell us the design. It sits neatly on the dashboard and makes a lovely gift for a new car or a housewarming.",
     "dashboard"],

    ["Nameplates",
     "Personalized resin nameplates made with the name of your choice. Choose your color and add lights if you'd like. The size and design depend on the number of letters in the name, so longer names are bigger. See our gallery for size references.",
     "nameplate"],

    ["Phone cases",
     "Customized resin phone cases made for your phone. Please tell us your phone model number, as it is required to make your case. Choose your color, describe the design you want and share a reference photo on WhatsApp. See our gallery for design ideas.",
     "phone"],

    ["Jewelry",
     "Customized resin jewelry made just for you. Choose from chains, pendants and earrings, and pick your color. You can have a letter as the pendant, or a letter set inside a pendant. Tell us the design you have in mind and we'll make it for you.",
     "jewelry"],

    ["Keychains",
     "Customized resin keychains made just for you. Choose the type: a letter, a name, a theme, or anything else you wish. Pick your color and add your own customization details. See our gallery for size and model references.",
     "keychain"],

    ["Fridge magnets",
     "Customized resin fridge magnets made just for you. Choose your size and color, and have a name, a photo, or both placed inside the resin. Tell us your wish in the details box.",
     "magnet"],

    ["Bookmarks",
     "Customized resin bookmarks with a name, a quote, or both written on them. Choose your color and add your own customization details.",
     "bookmark"],

     ["Clocks", "Personalized resin clocks with your photos, names and special dates. Choose your preferred size and color, share your photos, and add any special details. Fairy lights can be added if you’d like.", 
      "clocks"]

  ],

  "Other gifts": [

    ["Return gifts",
     "Return gifts for any event, and bulk orders are also accepted. Photos can be printed too, and we can customize everything as per your specification.",
     "giftret"],

    ["Gift hampers",
     "Choose multiple items and we'll pack them together as a gift set, ready to give to your loved ones. Describe anything you'd like included or personalized, and we'll make it just for you."],

    ["Diwali gifts",
     "Handmade resin diyas and pooja plates in the color you choose. Perfect for Diwali, pooja rooms, and housewarmings. Names and photos can be added inside."],

    ["Christmas gifts", "Handmade with love, for the people who mean the most. From thoughtful keepsakes to special surprises, find the perfect gift to make their Christmas extra special."]

  ]

};


/* ==========================================================
   3. PHOTOS (leave these alone)
   ========================================================== */

// "Phone cases" becomes "phone-cases" (used for photo file names)
const slug = n => n.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// Checks whether a photo file exists
const has = url => new Promise(resolve => {
  const img = new Image();
  img.onload  = () => resolve(1);
  img.onerror = () => resolve(0);
  img.src = url;
});

// A single photo (used for the hero and the gallery).
// It shows a placeholder until the photo loads.
const pic = (file, label) => {
  const box = el("div", "ph", label);
  const img = new Image();

  img.alt = label;
  img.style.cssText = "width:100%;height:100%;object-fit:cover;display:none";

  img.onload = () => {
    box.textContent = "";      // clears the placeholder label
    box.append(img);           // ...and with it the photo, so put it back
    box.style.padding = 0;
    img.style.display = "block";
  };

  // The photo must already be inside the page before it loads. A lazy image
  // that is not in the document never fetches, which left the hero and the
  // whole gallery as empty placeholders.
  box.append(img);
  img.src = "images/" + file + ".jpg";
  return box;
};

// Finds the photos of one product: name-1.jpg, name-2.jpg ... up to 5.
// Add more by putting more files in the images folder with the next number.
async function photoList(name) {
  const urls = [];
  for (let i = 1; i <= 5; i++) {
    const file = "images/" + slug(name) + "-" + i + ".jpg";
    if (!await has(file)) break;
    urls.push(file);
  }
  return urls;
}

// Photo slider for a product card (up to 5 photos, with arrows)
function carousel(name, badge) {
  const box = el("div", "car ph", "Photo placeholder");

  (async () => {
    const urls = await photoList(name);
    if (!urls.length) return;          // no photos: keep the placeholder

    box.textContent = "";
    box.style.padding = 0;

    const strip = el("div", "strip");

    urls.forEach(file => {
      const slide = el("div", "slide");
      const img = new Image();
      img.src = file;
      img.alt = name;
      slide.append(img);
      if (badge) slide.append(el("span", "badge", badge));
      strip.append(slide);
    });

    box.append(strip);

    // Arrows (only if there is more than one photo)
    if (urls.length > 1) {
      [["l", "‹", -1], ["r", "›", 1]].forEach(([side, symbol, direction]) => {
        const btn = el("button", "arr " + side, symbol);
        btn.type = "button";
        btn.setAttribute("aria-label", direction < 0 ? "Previous photo" : "Next photo");
        btn.onclick = () => strip.scrollBy({ left: direction * strip.clientWidth, behavior: "smooth" });
        box.append(btn);
      });
    }
  })();

  return box;
}


/* ==========================================================
   4. SETTINGS AND POPUP WINDOW (leave these alone)
   ========================================================== */

const sel = $("#psel");
const C = window.CFG;            // your details from config.js

let session = null;              // the logged-in customer
let sb = null;                   // the Supabase connection

// The popup window
const dlg = el("dialog");
document.body.append(dlg);


// Builds one question for the popup
function field(f) {

  // Tick boxes: the group must NOT be a <label>, because a <label> inside a
  // <label> makes one click tick two boxes (the outer label ticks its first box).
  if (f.t === "checks") {
    const group = el("div", "grp");
    group.append(el("span", "q", f.k + (f.req ? " *" : "")));

    const input = el("div", "chk");
    f.o.forEach(option => {
      const w = el("label");
      const c = el("input");
      c.type = "checkbox";
      c.value = option;
      c.name = f.k;
      w.append(c, option);
      input.append(w);
    });

    group.append(input);
    return [group, () => [...input.querySelectorAll("input:checked")].map(c => c.value).join(", ")];
  }

  const label = el("label", "", f.k + (f.req ? " *" : ""));
  let input;

  if (f.t === "select") {
    // Drop-down list
    input = el("select");
    f.o.forEach(option => {
      const p = el("option", "", option);
      p.value = option;
      input.append(p);
    });
  }
  else {
    // Plain text box
    input = el("input");
    input.type = "text";
    if (f.req) input.required = true;
  }

  label.append(input);
  return [label, () => input.value.trim()];
}


// Shows a simple message in the popup with buttons
function say(heading, text, buttons) {
  dlg.textContent = "";
  dlg.classList.remove("wide");
  dlg.setAttribute("aria-label", heading);
  dlg.append(el("h3", "", heading), el("p", "sub", text));

  const row = el("div", "dl");
  buttons.forEach(([label, action, outlined]) => {
    const b = el("button", "btn" + (outlined ? " o" : ""), label);
    b.type = "button";
    b.onclick = action;
    row.append(b);
  });
  dlg.append(row);
}


// Opens the enquiry popup for one product
function openModal(name, kind) {
  const wa = "https://wa.me/" + C.WHATSAPP + "?text=" +
    encodeURIComponent("Hi Art World, I'd like to enquire about " + name + ". I'll share my photos/reference here.");

  // Not logged in: ask them to sign up or log in first
  if (!session) {
    say(name, "Please sign up or log in first, so we know how to reach you.", [
      ["Sign up / Log in", () => { dlg.close(); location.hash = "account"; }],
      ["Close", () => dlg.close(), 1]
    ]);
    dlg.showModal();
    return;
  }

  // Logged in: build the form, with the photo on the left
  dlg.textContent = "";
  dlg.classList.add("wide");
  dlg.setAttribute("aria-label", "Enquiry: " + name);

  const wrap = el("div", "pop");
  const side = el("div", "pop-pic", "Photo coming soon");
  const right = el("div", "pop-body");
  right.append(el("h3", "", name));
  wrap.append(side, right);
  dlg.append(wrap);

  // The photos of this product, biggest first, with small ones under it
  photoList(name).then(urls => {
    if (!urls.length) return;

    side.textContent = "";

    const big = new Image();
    big.src = urls[0];
    big.alt = name;
    side.append(big);

    if (urls.length < 2) return;

    const row = el("div", "pop-thumbs");
    urls.forEach((url, i) => {
      const small = new Image();
      small.src = url;
      small.alt = name + ", photo " + (i + 1);
      small.onclick = () => { big.src = url; };
      row.append(small);
    });
    side.append(row);
  });

  const form = el("form");
  const getters = [];

  // Product-specific questions
  (F[kind] || []).forEach(q => {
    const [label, getValue] = field(q);
    form.append(label);
    getters.push([q, getValue]);
  });

  // Customization details box
  const box = el("textarea");
  box.rows = 5;
  box.required = true;
  box.placeholder = "Describe your customization: design, color, names, dates, theme, anything you'd like";
  const boxLabel = el("label", "", "Customization details");
  boxLabel.append(box);
  form.append(boxLabel);

  // Buttons: Send, WhatsApp, Cancel
  const sendBtn = el("button", "btn", "Send request");
  const bar = el("div", "dl");

  const waBtn = el("a", "btn o", "WhatsApp (share photos)");
  waBtn.href = wa;
  waBtn.target = "_blank";
  waBtn.rel = "noopener";

  const cancel = el("button", "btn o", "Cancel");
  cancel.type = "button";
  cancel.onclick = () => dlg.close();

  bar.append(sendBtn, waBtn, cancel);
  form.append(bar);
  right.append(form);

  // When the customer presses "Send request"
  form.onsubmit = async e => {
    e.preventDefault();

    // Collect the answers
    const lines = [];
    for (const [q, getValue] of getters) {
      const v = getValue();
      if (q.req && !v) return alert("Please fill: " + q.k);
      if (v) lines.push(q.k + ": " + v);
    }
    if (box.value.trim()) lines.push("Details: " + box.value.trim());

    sendBtn.disabled = true;

    // Save to the database
    const { error } = await sb.from("enquiries").insert({
      product: name,
      details: lines.join("\n") || "(no extra details)"
    });

    if (error) {
      sendBtn.disabled = false;
      return alert("Sorry, that didn't send: " + error.message);
    }

    // Thank-you message
    say("Thank you!", "We have received your request and will reach out to you soon.", [
      ["OK", () => dlg.close()]
    ]);
    mine && mine();
  };

  dlg.showModal();
}


/* ==========================================================
   5. BUILD THE PRODUCT CARDS
   ========================================================== */

for (const [group, items] of Object.entries(PRODUCTS)) {

  const heading = el("h3", "", group);
  heading.style.margin = "26px 0 12px";
  const grid = el("div", "grid");

  items.forEach(([name, description, kind, badge]) => {
    const card = el("div", "card");
    card.append(carousel(name, badge));

    const body = el("div", "b");
    const button = el("button", "btn o", "Enquire");
    button.onclick = () => openModal(name, kind);

    body.append(el("h3", "", name), el("p", "", description), button);
    card.append(body);
    grid.append(card);

    // Also add the product to the drop-down in "Your account"
    if (sel) {
      const option = el("option", "", name);
      option.value = name;
      sel.append(option);
    }
  });

  // Last choice: the customer has something in mind that is not on the site
  if (sel) {
    const other = el("option", "", "Other (something I have in mind)");
    other.value = "Other";
    sel.append(other);
  }

  $("#prod").append(heading, grid);
}


/* ==========================================================
   6. THE ART GALLERY BOOK (and the hero photo)
   ========================================================== */

// Each photo (images/gallery-1.jpg ... gallery-11.jpg) gets a page. The photos
// are shuffled, so the book is in a different order every time the page is
// opened. The book ends on the last photo; there is no collage page.
const PHOTO_COUNT = 11;

const order = [];
for (let n = 1; n <= PHOTO_COUNT; n++) order.push(n);
for (let i = order.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [order[i], order[j]] = [order[j], order[i]];
}

const book = $("#gal");

if (book) {

  // One page: a single photo
  const photoPage = n => {
    const page = el("div", "pgt");
    const img = new Image();
    img.src = "images/gallery-" + n + ".jpg";
    img.alt = "Art World past work " + n;
    page.append(img);
    return page;
  };

  // The pages: one page for each photo, and nothing after them
  const pages = order.map(n => () => photoPage(n));

  const total = pages.length;     // 11 pages

  // Build the book
  book.className = "bk";

  const stage = el("div", "bk-stage");
  const sheet = el("div", "bk-page");
  stage.append(sheet);

  const cover = el("button", "bk-cover");
  cover.type = "button";
  cover.setAttribute("aria-label", "Open the Art Gallery book");
  cover.append(
    el("span", "bk-kicker", "Art World"),
    el("h3", "", "Art Gallery"),
    el("span", "bk-hint", "Tap to open")
  );
  stage.append(cover);

  const bar = el("div", "bk-bar");
  const prevBtn = el("button", "btn o", "‹ Back");
  const nextBtn = el("button", "btn o", "Next ›");
  const closeBtn = el("button", "btn o", "Close book");
  const counter = el("span", "bk-count");
  [prevBtn, nextBtn, closeBtn].forEach(b => b.type = "button");
  bar.append(prevBtn, counter, nextBtn, closeBtn);

  book.append(stage, bar);

  // Each page is made once and kept. A made page copies with its photo already
  // loaded, so the photo never pops in late while the page turns.
  const made = new Array(total).fill(null);
  const makePage = index => made[index] || (made[index] = pages[index]());

  // Put one page into a surface (the book page, or the page flying over)
  const fill = (host, index) => {
    host.textContent = "";
    if (index < 0 || index >= total) return;
    host.append(makePage(index).cloneNode(true));
    host.append(el("span", "bk-no", String(index + 1)));
  };

  let at = 0;        // the page you are looking at
  let busy = false;  // true while a page is turning
  let gen = 0;       // goes up when the book closes, so old turns stop
  let raf = 0;       // the frame loop of the turn that is running

  // Build every page and decode its photo once the book opens, so no photo has
  // to load while a page turns.
  const warm = () => {
    for (let i = 0; i < total; i++) {
      makePage(i).querySelectorAll("img").forEach(img => {
        if (img.decode) img.decode().catch(() => {});
      });
    }
  };

  const render = () => {
    fill(sheet, at);
    counter.textContent = "Page " + (at + 1) + " of " + total;
    prevBtn.disabled = at === 0;
    // The last page has no Next button, only the Close book button
    nextBtn.style.display = at >= total - 1 ? "none" : "";
  };

  // Time of one page turn in ms
  const TURN = 640;

  // Turn one page: dir is 1 for forward, -1 for back
  const turn = dir => {
    if (busy) return;

    const to = at + dir;
    if (to < 0 || to > total - 1) return;
    busy = true;
    const myGen = gen;

    // Every page turns over the spine on the left, so the book always moves
    // the same way. Going forward the page you are on flies away and the new
    // page waits under it. Going back the page you want comes in from the left
    // and lands on top. The page below never changes during the turn.
    const leafPage = dir > 0 ? at : to;
    const fromAngle = dir > 0 ? 0 : -180;
    const toAngle = dir > 0 ? -180 : 0;

    const leaf = el("div", "bk-leaf");
    leaf.append(makePage(leafPage).cloneNode(true));
    leaf.append(el("span", "bk-no", String(leafPage + 1)));
    leaf.style.transform = "rotateY(" + fromAngle + "deg)";

    // Put the new page under the leaf before the turn starts, so no photo
    // loads and nothing changes in the middle of the turn.
    if (dir > 0) fill(sheet, to);
    stage.append(leaf);

    const start = performance.now();
    let ended = false;

    const finish = () => {
      if (ended || myGen !== gen) return;
      ended = true;
      cancelAnimationFrame(raf);
      leaf.remove();
      at = to;
      render();
      busy = false;
    };

    // Slow down a little at both ends, like a page with weight
    const ease = p => p < 0.5 ? 2 * p * p : 1 - 2 * (1 - p) * (1 - p);

    const step = now => {
      if (myGen !== gen) return;
      const p = Math.min(1, Math.max(0, (now - start) / TURN));
      const angle = fromAngle + (toAngle - fromAngle) * ease(p);
      leaf.style.transform = "rotateY(" + angle.toFixed(2) + "deg)";
      if (p < 1) {
        raf = requestAnimationFrame(step);
        return;
      }
      finish();
    };
    raf = requestAnimationFrame(step);

    // If the browser stops the frames (a tab in the background), the turn
    // still ends and the buttons work again.
    setTimeout(finish, TURN + 300);
  };

  // Forward from the last page closes the book
  const forward = () => {
    if (at >= total - 1) setOpen(false);
    else turn(1);
  };

  const setOpen = open => {
    stage.classList.toggle("open", open);
    cover.disabled = open;
    if (open) {
      warm();
      render();
      return;
    }
    // A closed book always starts again from the first page
    gen++;
    busy = false;
    at = 0;
    cancelAnimationFrame(raf);
    stage.querySelectorAll(".bk-leaf").forEach(l => l.remove());
    render();
  };

  cover.onclick = () => setOpen(true);
  closeBtn.onclick = () => setOpen(false);
  prevBtn.onclick = () => turn(-1);
  nextBtn.onclick = forward;

  // Tapping the page turns it forward, like a real book (and closes it at the end)
  sheet.onclick = forward;

  // Arrow keys while the book is open
  document.addEventListener("keydown", e => {
    if (!stage.classList.contains("open")) return;
    if (e.key === "ArrowRight") turn(1);
    if (e.key === "ArrowLeft") turn(-1);
    if (e.key === "Escape") setOpen(false);
  });

  render();
}


/* ---------- HERO PHOTO ---------- */

// Hero photo: images/hero.jpg
// The slot is checked first, so a missing .arch can never stop the rest of the page.
const heroSlot = document.querySelector(".arch");
if (heroSlot) {
  const hero = pic("hero", "Hero photo placeholder");
  hero.className = "ph arch";
  heroSlot.replaceWith(hero);

  // The Art World logo is a wide picture with empty edges, so show all of it
  // on white instead of cropping its sides away.
  const heroImg = hero.querySelector("img");
  if (heroImg) {
    heroImg.style.objectFit = "contain";
    heroImg.style.background = "#fff";
  }
}


/* ==========================================================
   7. CONTACT BUTTONS (details come from config.js)
   ========================================================== */

const t = encodeURIComponent("Hi Art World, I'd like to enquire about a product.");

$("#wa").href   = "https://wa.me/" + C.WHATSAPP + "?text=" + t;
$("#tel").href  = "tel:" + C.PHONE;
$("#mail").href = "mailto:" + C.EMAIL;
$("#ig").href   = C.INSTAGRAM;


/* ==========================================================
   8. CUSTOMER ACCOUNTS (sign up, log in, enquiries)
   Leave this whole section alone.
   ========================================================== */

const msg = m => $("#msg").textContent = m;
let mine = null;

if (!C.SUPABASE_URL.startsWith("http")) {

  // Supabase details missing in config.js
  $("#out").classList.add("hide");
  msg("Accounts are not connected yet. Please contact us on WhatsApp.");

} else {

  sb = supabase.createClient(C.SUPABASE_URL, C.SUPABASE_ANON_KEY);

  // Switch between the "Sign up" and "Log in" tabs
  const tab = showSignUp => {
    $("#fSign").classList.toggle("hide", !showSignUp);
    $("#fLog").classList.toggle("hide", showSignUp);
    $("#tSign").className = "btn" + (showSignUp ? "" : " o");
    $("#tLog").className  = "btn" + (showSignUp ? " o" : "");
  };
  $("#tSign").onclick = () => tab(true);
  $("#tLog").onclick  = () => tab(false);

  // Reads the values typed in a form
  const fd = f => Object.fromEntries(new FormData(f));

  // The phone box accepts "+91 98765 43210", "919876543210" and
  // "98765 43210": only the digits matter, so a +, a space or a dash is fine.
  const isPhone = p => {
    const n = (p || "").replace(/[^0-9]/g, "");
    return n.length === 12 && n.startsWith("91");
  };

  // Supabase asks for an email to log in, but email is optional here: a
  // phone-only customer gets a made-up address that they never see.
  // Supabase rejects some endings such as .local, so use a normal one here.
  // A 10-digit number means the same as +91 and that number, so add the 91.
  const loginEmail = d => {
    if ((d.email || "").trim()) return d.email.trim().toLowerCase();
    let n = (d.phone || "").replace(/[^0-9]/g, "");
    if (n.length === 10) n = "91" + n;
    return "wa" + n + "@artworld.app";
  };

  // A phone number can be pasted with spaces or without +91: fill in the +91
  // when the customer leaves the box. The log-in box also takes an email, so
  // only tidy it when the text is a phone number.
  const tidyPhone = box => box.addEventListener("blur", () => {
    if (box.value.includes("@")) return;
    const n = box.value.replace(/[^0-9]/g, "");
    if (n.length === 10) box.value = "+91 " + n;
    else if (n.length === 12 && n.startsWith("91")) box.value = "+91 " + n.slice(2);
  });

  tidyPhone(document.querySelector('#fSign input[name="phone"]'));
  tidyPhone(document.querySelector('#fLog input[name="email"]'));


  // ----- SIGN UP -----
  $("#fSign").onsubmit = async e => {
    e.preventDefault();
    const d = fd(e.target);
    const phone = (d.phone || "").trim();

    if (!isPhone(phone)) return msg("Please enter your phone number with the country code, e.g. +91 98765 43210.");

    const email = (d.email || "").trim();
    msg("Creating account…");

    const { data, error } = await sb.auth.signUp({
      email: loginEmail(d),
      password: d.password,
      options: { data: { name: d.name, phone } }
    });

    if (error) return msg(email
      ? error.message
      : error.message + " (try again with an email instead)");

    msg(data.session ? "Welcome to Art World!"
      : email ? "Almost done! Check your email to confirm your account, then log in."
      : "Account created. Log in with your phone number and password.");
  };


  // ----- LOG IN -----
  $("#fLog").onsubmit = async e => {
    e.preventDefault();
    const d = fd(e.target);
    msg("Logging in…");

    // The box takes an email or a phone number (e.g. +91 98765 43210)
    const email = loginEmail({ email: d.email.includes("@") ? d.email : "", phone: d.email });
    const { error } = await sb.auth.signInWithPassword({ email, password: d.password });

    if (!error) return msg("");

    // A clear reason, so the customer knows what to do next
    const why = error.message;

    if (/not confirmed/i.test(why)) {
      return msg("This account is not confirmed yet. Open the email we sent and confirm it, or sign up again with your phone number.");
    }

    if (/invalid login/i.test(why)) {
      return msg(d.email.includes("@")
        ? "Wrong email or password."
        : "Wrong password, or no account with this phone number. If you are new, sign up first.");
    }

    msg(why);
  };


  // ----- LOG OUT -----
  $("#logout").onclick = () => sb.auth.signOut();


  // ----- SEND AN ENQUIRY (form in "Your account") -----
  $("#fEnq").onsubmit = async e => {
    e.preventDefault();
    const d = fd(e.target);
    const details = (d.details || "").trim();

    if (!details) return msg("Please write a few details about what you want.");

    msg("Sending…");

    // For "Other" the customer's own idea is in the details box
    const product = d.product === "Other" ? "Other (customer's own idea)" : d.product;

    const { error } = await sb.from("enquiries").insert({ product, details });
    if (error) return msg("Sorry, that didn't send: " + error.message);

    e.target.reset();
    msg("Thank you! We'll reach out to you soon.");
    mine();
  };


  // ----- ONE ENQUIRY CARD -----
  // Art World moves an order through these steps, and the card shows the step.
  const STEP = {
    new: "New",
    viewed: "Viewed",
    confirmed: "Order confirmed",
    partial: "Partial payment",
    paid: "Payment successful"
  };

  // true while a card is open for editing, so the automatic check waits
  let editing = false;

  const enqCard = r => {
    const card = el("div", "row");

    // Until Art World has viewed the order, the customer can still edit or
    // delete it. After that the buttons go away.
    const st = STEP[r.status] ? r.status : "new";

    const head = () => {
      const h = el("div", "enq-head");
      const name = el("div", "enq-name");
      name.append(el("b", "enq-prod", r.product));
      name.append(el("span", "status " + st, STEP[st]));
      h.append(name);
      h.append(el("span", "enq-date", new Date(r.created_at).toLocaleDateString()));
      return h;
    };

    const view = () => {
      editing = false;
      card.replaceChildren(head(), el("p", "enq-txt", r.details));

      if (st !== "new") return;

      const acts = el("div", "enq-acts");
      const edit = el("button", "btn o sm", "Edit");
      const del = el("button", "btn o sm", "Delete");
      acts.append(edit, del);
      card.append(acts);

      edit.onclick = () => change();

      del.onclick = async () => {
        if (!confirm("Delete this enquiry? This cannot be undone.")) return;
        msg("Deleting…");
        const { error } = await sb.from("enquiries").delete().eq("id", r.id);
        if (error) return msg("Sorry, that didn't delete: " + error.message);
        msg("Enquiry deleted.");
        mine();
      };
    };

    // Edit mode: the details become a text box with Save and Cancel
    const change = () => {
      editing = true;
      const box = document.createElement("textarea");
      box.rows = 4;
      box.value = r.details;

      const save = el("button", "btn sm", "Save");
      const cancel = el("button", "btn o sm", "Cancel");
      const acts = el("div", "enq-acts");
      acts.append(save, cancel);

      card.replaceChildren(head(), box, acts);
      box.focus();

      cancel.onclick = view;

      save.onclick = async () => {
        const text = box.value.trim();
        if (!text) return msg("Please write what you would like.");

        msg("Saving…");
        const { error } = await sb.from("enquiries").update({ details: text }).eq("id", r.id);
        if (error) return msg("Sorry, that didn't save: " + error.message);

        r.details = text;
        msg("Enquiry updated. Art World sees the change.");
        view();
      };
    };

    view();
    return card;
  };


  // ----- SHOW THE CUSTOMER'S OWN ENQUIRIES -----
  // silent = the automatic check, which redraws only when something changed
  let mineSig = "";

  mine = async silent => {
    const { data, error } = await sb.from("enquiries")
      .select("id,product,details,created_at,status")
      .order("created_at", { ascending: false });

    const list = $("#mine");

    if (error) {
      if (silent) return;
      list.textContent = "";
      return list.append(el("p", "sub", error.message));
    }

    // A short note of what is on screen. If it is the same, leave the page
    // alone, so a card being edited is never wiped.
    const sig = (data || []).map(r => r.id + ":" + (r.status || "new") + ":" + r.details).join("|");
    if (silent && (sig === mineSig || editing)) return;
    mineSig = sig;

    list.textContent = "";

    if (!data || !data.length) return list.append(el("p", "sub", "No enquiries yet."));

    data.forEach(r => list.append(enqCard(r)));
  };


  // ----- KEEP THE CUSTOMER'S LIST IN STEP WITH THE ADMIN PAGE -----
  // Art World moves an order to the next step. Supabase sends the change at
  // once, so the new word shows without a reload. A check every 10 seconds is
  // the backup, for when live updates are not switched on for the table.
  let mineTick = null;
  let live = null;

  const watchMine = on => {
    clearInterval(mineTick);
    if (live) { sb.removeChannel(live); live = null; }
    if (!on) return;

    mineTick = setInterval(() => {
      if (document.visibilityState === "visible") mine(true);
    }, 10000);

    live = sb.channel("enquiries-live")
      .on("postgres_changes", { event: "*", schema: "public", table: "enquiries" }, () => mine(true))
      .subscribe();
  };

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && session) mine(true);
  });


  // ----- SHOW LOGGED-IN OR LOGGED-OUT VIEW -----
  async function show(s) {
    session = s;
    $("#out").classList.toggle("hide", !!s);
    $("#inn").classList.toggle("hide", !s);
    $("#mineWrap").classList.toggle("hide", !s);

    if (s) {
      const { data } = await sb.from("profiles").select("name").eq("id", s.user.id).single();
      $("#who").textContent = (data && data.name) || s.user.email;

      // Is this person an admin? An admin can delete any review.
      const { data: a } = await sb.from("admins").select("user_id").eq("user_id", s.user.id);
      revAdmin = !!(a && a.length);

      mine();
      watchMine(true);
    } else {
      revAdmin = false;
      watchMine(false);
    }

    revs();
  }

  sb.auth.onAuthStateChange((_, s) => { show(s); });
  sb.auth.getSession().then(({ data }) => show(data.session));


  // ----- REVIEWS (in the contact area; nothing here is required) -----
  const revForm = $("#fRev");
  const revMsg = m => $("#revMsg").textContent = m;
  const revList = $("#revs");
  let revAdmin = false;                  // true when the logged-in person is an admin

  // The customer who wrote a review can change it
  const wrote = r => !!session && r.user_id === session.user.id;

  // One review card, with Edit and Delete when this person may use them
  const revCard = r => {
    const card = el("div", "rvc");

    const head = () => {
      const h = el("div", "rvc-head");
      h.append(el("b", null, (r.name || "").trim() || "Art World customer"));
      if (r.rating) h.append(el("span", "rvc-stars", "★".repeat(r.rating) + "☆".repeat(5 - r.rating)));
      return h;
    };

    const view = () => {
      const acts = el("div", "enq-acts");

      if (wrote(r)) {
        const edit = el("button", "btn o sm", "Edit");
        edit.onclick = () => change();
        acts.append(edit);
      }

      // The owner can delete it, and Art World (admin) can delete any review
      if (wrote(r) || revAdmin) {
        const del = el("button", "btn o sm", "Delete");
        del.onclick = async () => {
          if (!confirm("Delete this review? This cannot be undone.")) return;
          revMsg("Deleting…");
          const { error } = await sb.from("reviews").delete().eq("id", r.id);
          if (error) return revMsg("Sorry, that didn't delete: " + error.message);

          // The photo goes too, so old files do not fill the bucket
          const path = r.pic ? String(r.pic).split("/object/public/reviews/")[1] : null;
          if (path) {
            const { data, error } = await sb.storage.from("reviews").remove([decodeURIComponent(path)]);
            if (error || !data || !data.length) console.warn("The review photo was not removed:", error ? error.message : "the storage rules stopped it");
          }

          revMsg("Review deleted.");
          revs();
        };
        acts.append(del);
      }

      const parts = [head()];

      // A picture the customer sent with the review
      if (r.pic) {
        const img = document.createElement("img");
        img.className = "rvc-pic";
        img.src = r.pic;
        img.alt = "Photo sent with this review";
        img.loading = "lazy";
        parts.push(img);
      }

      if (r.text) parts.push(el("p", "rvc-txt", r.text));
      if (acts.children.length) parts.push(acts);
      parts.push(el("span", "rvc-date", new Date(r.created_at).toLocaleDateString()));
      card.replaceChildren(...parts);
    };

    // Edit mode: the words and the stars can both be changed
    const change = () => {
      const box = document.createElement("textarea");
      box.rows = 3;
      box.value = r.text || "";

      const stars = document.createElement("select");
      for (let n = 5; n >= 1; n--) {
        const o = document.createElement("option");
        o.value = n;
        o.textContent = "★".repeat(n) + "☆".repeat(5 - n);
        if (r.rating === n) o.selected = true;
        stars.append(o);
      }

      const save = el("button", "btn sm", "Save");
      const cancel = el("button", "btn o sm", "Cancel");
      const acts = el("div", "enq-acts");
      acts.append(save, cancel);

      card.replaceChildren(box, stars, acts);
      box.focus();

      cancel.onclick = view;

      save.onclick = async () => {
        const text = box.value.trim();
        const rating = Number(stars.value) || null;

        revMsg("Saving…");
        const { error } = await sb.from("reviews")
          .update({ text: text || null, rating })
          .eq("id", r.id);

        if (error) return revMsg("Sorry, that didn't save: " + error.message);

        r.text = text || null;
        r.rating = rating;
        revMsg("Review updated.");
        view();
      };
    };

    view();
    return card;
  };

  // Every review, newest first, in the box under the contact buttons
  const revs = async () => {
    const order = { ascending: false };
    let { data, error } = await sb.from("reviews")
      .select("id,user_id,rating,name,text,created_at,pic")
      .order("created_at", order)
      .limit(30);

    // Before the picture column is added, the words still show
    if (error) {
      ({ data, error } = await sb.from("reviews")
        .select("id,user_id,rating,name,text,created_at")
        .order("created_at", order)
        .limit(30));
    }

    revList.textContent = "";

    // A database problem is not shown to visitors; it goes to the console
    if (error) {
      console.error("Reviews could not load:", error.message);
      return revList.append(el("p", "sub", "Reviews will show up here soon."));
    }

    if (!data || !data.length) return revList.append(el("p", "sub", "No reviews yet. Be the first."));

    data.forEach(r => revList.append(revCard(r)));
  };

  if (revForm) {
    const pick = $("#picPick");
    const picText = $("#picText");
    const picBox = revForm.querySelector('input[name="pic"]');

    // Say that the picture is chosen, without adding a second line
    const markPic = () => {
      const f = picBox.files && picBox.files[0];
      pick.classList.toggle("picked", !!f);
      picText.textContent = f ? "Photo added" : "Add photo";
    };
    picBox.onchange = markPic;

    // A big phone photo is made smaller first, so it uploads fast
    const shrink = async file => {
      if (!file.type.startsWith("image/") || file.size < 900 * 1024) return file;
      try {
        const bitmap = await createImageBitmap(file);
        const scale = Math.min(1, 1200 / Math.max(bitmap.width, bitmap.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(bitmap.width * scale);
        canvas.height = Math.round(bitmap.height * scale);
        canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
        const blob = await new Promise(r => canvas.toBlob(r, "image/jpeg", 0.85));
        if (blob) return new File([blob], "review.jpg", { type: "image/jpeg" });
      } catch (e) {
        // Keep the first file if the browser cannot do this
      }
      return file;
    };

    revForm.onsubmit = async e => {
      e.preventDefault();

      const d = fd(revForm);
      const stars = revForm.querySelector('input[name="rating"]:checked');
      const words = (d.text || "").trim();
      const picFile = d.pic && d.pic.size ? d.pic : null;

      if (!stars && !words && !picFile) return revMsg("Pick a star rating, or write a few words.");

      revMsg(picFile ? "Sending the picture…" : "Sending…");

      // The picture goes to Supabase Storage first, so the review can hold
      // its public link.
      let pic = null;
      if (picFile) {
        const file = await shrink(picFile);
        const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 5) || "jpg";
        const path = Date.now() + "-" + Math.random().toString(36).slice(2, 8) + "." + ext;
        const up = await sb.storage.from("reviews").upload(path, file, {
          contentType: file.type || "image/jpeg"
        });
        if (up.error) return revMsg("Sorry, the picture did not send: " + up.error.message);
        pic = sb.storage.from("reviews").getPublicUrl(path).data.publicUrl;
      }

      // pic is added only when there is one, so reviews still work before the
      // picture column exists
      const row = {
        rating: stars ? Number(stars.value) : null,
        name: (d.name || "").trim() || null,
        text: words || null
      };
      if (pic) row.pic = pic;

      const { error } = await sb.from("reviews").insert(row);

      if (error) return revMsg("Sorry, that didn't send: " + error.message);

      revForm.reset();
      markPic();
      revMsg("Thank you for your review!");
      revs();
    };
  }
}


/* ==========================================================
   9. ONE-LINE TEXT (any element with class "oneline")
   The text shrinks until it fits the width, so it never wraps.
   ========================================================== */

const fitOneLine = () => {
  document.querySelectorAll(".oneline").forEach(p => {
    p.style.fontSize = "";                       // start from the CSS size
    p.style.whiteSpace = "nowrap";
    const box = p.parentElement;
    const cs = getComputedStyle(box);
    const room = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    let size = parseFloat(getComputedStyle(p).fontSize);
    let guard = 0;
    while (p.scrollWidth > room && size > 11 && guard++ < 300) {
      size -= 0.5;
      p.style.fontSize = size + "px";
    }

    // On a very narrow screen one line would be too small to read, so let it wrap
    if (p.scrollWidth > room) {
      p.style.fontSize = "";
      p.style.whiteSpace = "normal";
    }
  });
};

// Wait for the new width to settle before measuring again
let fitTimer = null;
const scheduleFit = () => {
  clearTimeout(fitTimer);
  fitTimer = setTimeout(fitOneLine, 150);
};

fitOneLine();
window.addEventListener("resize", scheduleFit);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitOneLine);
if (window.ResizeObserver) new ResizeObserver(scheduleFit).observe(document.body);