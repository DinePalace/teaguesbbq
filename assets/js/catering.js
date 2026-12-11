  // -------------------- MENU DATA --------------------
  const entreesMain = [
    { name: "Link Sausage", desc: "Jalape\u00F1o cheddar, pecan wood smoked \u2014 with a perfect snap", badge: "Popular" },
    { name: "Pulled Pork", desc: "Slow-smoked for 14 hours and hand-pulled \u2014 incredibly tender", badge: "Signature" },
    { name: "Smoked Beef Brisket", desc: "Prime brisket, 16 hours over pecan wood \u2014 the pride of the pit", badge: "Pitmaster's Pride" },
    { name: "Pork Ribs", desc: "Fall-off-the-bone St. Louis style \u2014 napkins required", badge: "" },
    { name: "Smoked Chicken", desc: "Brined overnight & pecan wood smoked", badge: "" },
    { name: "Smoked Turkey Breast", desc: "Juicy, pecan wood smoked \u2014 far beyond your average holiday turkey", badge: "" },
    { name: "Specialty Meats", desc: "Venison, whole hog, lamb \u2014 just ask", badge: "Premium" }
  ];
  const otherPlates = ["Fried/Baked Pork Chops","Chicken Alfredo","Seafood Alfredo","Chicken Tetrazzini","Lasagna","Meatballs & Spaghetti","Meat Loaf","Shrimp or Crawfish \u00C9touff\u00E9e","Sauce Piquant","Pasta Jambalaya","Penne Pasta","Spaghetti Casserole","Seafood Boils","Fried Catfish","Fried or Baked Chicken"];
  const sidesList = ["Potato Salad","Garden Salad","Pasta Salad","Collard Greens","Green Beans","Cabbage","Candied Yams","Baked Beans","Pinto Beans","Macaroni and Cheese","Seafood Dressing \u201CSpecial\u201D","Mixed Vegetables","Okra and Tomatoes","Dirty Rice"];
  const breadsList = ["Dinner Rolls","Garlic Bread","Jalape\u00F1o Corn Bread","Sliced Bread"];
  const dessertsList = ["Pound Cake","Banana Pudding","Pineapple Pudding","Buttermilk Pie","Peach Cobbler"];
  const drinksList = ["Sweet Tea","Lemonade","Bottled Water"];

  function renderIconCards(containerId, items, isObjectArray) {
    let html = '';
    if (isObjectArray) {
      items.forEach(item => {
        html += `
          <article class="food-card">
            ${item.badge ? `<div class="card-badge">${item.badge}</div>` : ''}
            <p class="food-name">${item.name}</p>
            <p>${item.desc}</p>
            <p class="price-note">Catering portions</p>
          </article>`;
      });
    } else {
      items.forEach(name => {
        html += `
          <article class="food-card">
            <p class="food-name">${name}</p>
            <p>Made from scratch with quality ingredients</p>
            <p class="price-note">Perfect for buffets</p>
          </article>`;
      });
    }
    document.getElementById(containerId).innerHTML = html;
  }

  renderIconCards('entreesGrid', entreesMain, true);
  let otherHtml = '';
  otherPlates.forEach(p => {
    otherHtml += `
      <article class="food-card">
        <div class="card-badge">Chef's Pick</div>
        <p class="food-name">${p}</p>
        <p>Custom-made for large gatherings</p>
      </article>`;
  });
  document.getElementById('otherPlatesGrid').innerHTML = otherHtml;
  renderIconCards('sidesGrid', sidesList, false);
  renderIconCards('breadsGrid', breadsList, false);
  renderIconCards('dessertsGrid', dessertsList, false);
  renderIconCards('drinksGrid', drinksList, false);

  // -------------------- TABS --------------------
  const sections = {
    entrees: document.getElementById('entrees'),
    sides: document.getElementById('sides'),
    breads: document.getElementById('breads'),
    desserts: document.getElementById('desserts'),
    drinks: document.getElementById('drinks')
  };
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.category;
      Object.values(sections).forEach(sec => sec.classList.remove('active-section'));
      sections[cat].classList.add('active-section');
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // -------------------- HERO CAROUSEL --------------------
  const track = document.getElementById('heroTrack');
  const slides = track.querySelectorAll('.carousel-slide');
  const dotContainer = document.getElementById('heroDots');
  let current = 0;
  let interval;

  function buildDots() {
    dotContainer.innerHTML = '';
    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.classList.add('carousel-dot');
      dot.setAttribute('aria-label', 'Go to slide ' + (i + 1));
      if (i === 0) dot.classList.add('active-dot');
      dot.addEventListener('click', () => goTo(i));
      dotContainer.appendChild(dot);
    });
  }
  function goTo(index) {
    current = index;
    slides.forEach((slide, i) => slide.classList.toggle('is-active', i === current));
    document.querySelectorAll('.carousel-dot').forEach((dot, i) => {
      dot.classList.toggle('active-dot', i === current);
      dot.setAttribute('aria-current', i === current ? 'true' : 'false');
    });
    resetAuto();
  }
  function nextSlide() { goTo((current + 1) % slides.length); }
  const motionOK = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function resetAuto() {
    clearInterval(interval);
    if (motionOK) interval = setInterval(nextSlide, 4500);
  }
  buildDots();
  resetAuto();

  // -------------------- QUOTE FORM: build chip groups --------------------
  const quoteMeats = ["Link Sausage","Pulled Pork","Smoked Beef Brisket","Pork Ribs","Chicken","Smoked Turkey Breast","Specialty Meat Request"];
  const quoteEntrees = ["Fried or Baked Pork Chops","Chicken Alfredo","Seafood Alfredo","Chicken Tetrazzini","Lasagna","Meatballs and Spaghetti","Meat Loaf","Shrimp or Crawfish \u00C9touff\u00E9e","Sauce Piquant","Pasta Jambalaya","Penne Pasta","Spaghetti Casserole","Seafood Boils","Fried Fish","Fried or Baked Chicken"];
  const quoteSides = ["Potato Salad","Garden Salad","Pasta Salad","Collard Greens","Green Beans","Cabbage","Candied Yams","Baked Beans","Pinto Beans","Macaroni and Cheese","Seafood Dressing","Mixed Vegetables","Okra and Tomatoes","Dirty Rice"];
  const quoteBreads = ["Dinner Rolls","Garlic Bread","Jalape\u00F1o Corn Bread","Sliced Bread"];
  const quoteDesserts = ["Pound Cake","Banana Pudding","Pineapple Pudding","Buttermilk Pie","Peach Cobbler"];
  const quoteDrinks = ["Sweet Tea","Lemonade","Fruit Punch"];

  function buildChips(containerId, items, groupName) {
    const el = document.getElementById(containerId);
    el.innerHTML = items.map((item, i) => {
      const id = groupName + '_' + i;
      return `<span class="chip"><input type="checkbox" name="${groupName}" id="${id}" value="${item}"><label for="${id}">${item}</label></span>`;
    }).join('');
  }
  buildChips('meatGroup', quoteMeats, 'meat');
  buildChips('entreeGroup', quoteEntrees, 'entree');
  buildChips('sideGroup', quoteSides, 'side');
  buildChips('breadGroup', quoteBreads, 'bread');
  buildChips('dessertGroup', quoteDesserts, 'dessert');
  buildChips('drinkGroup', quoteDrinks, 'drink');

  // -------------------- MEAT SELECTION LIMIT (based on plate option) --------------------
  const meatHintWords = { 1: 'one meat', 2: 'two meats', 3: 'three meats', 4: 'four meats' };

  function getMeatLimit() {
    const el = document.querySelector('input[name="meatCount"]:checked');
    if (!el) return null;
    const n = parseInt(el.value, 10);
    return isNaN(n) ? null : n;
  }

  function enforceMeatLimit() {
    const limit = getMeatLimit();
    const boxes = Array.from(document.querySelectorAll('input[name="meat"]'));
    const hint = document.getElementById('meatHint');

    if (!limit) {
      boxes.forEach(b => { b.disabled = false; });
      hint.textContent = 'Choose a plate option above first — that determines how many meats you can select.';
      return;
    }

    // If they picked a smaller plate after selecting meats, keep only the first allowed picks
    const checked = boxes.filter(b => b.checked);
    if (checked.length > limit) {
      checked.slice(limit).forEach(b => { b.checked = false; });
    }

    const checkedCount = boxes.filter(b => b.checked).length;
    boxes.forEach(b => { b.disabled = !b.checked && checkedCount >= limit; });

    const remaining = limit - checkedCount;
    if (remaining > 0) {
      hint.textContent = 'Your plate lets you pick ' + meatHintWords[limit] + ' — ' + remaining + ' pick' + (remaining === 1 ? '' : 's') + ' left.';
    } else {
      hint.textContent = 'All set — your ' + meatHintWords[limit] + ' ' + (limit === 1 ? 'is' : 'are') + ' selected. Change your plate option to pick more.';
    }
  }

  document.querySelectorAll('input[name="meatCount"]').forEach(r => r.addEventListener('change', enforceMeatLimit));
  document.querySelectorAll('input[name="meat"]').forEach(c => c.addEventListener('change', enforceMeatLimit));
  enforceMeatLimit();

  // -------------------- QUOTE SUMMARY --------------------
  function getChecked(name) {
    return Array.from(document.querySelectorAll(`input[name="${name}"]:checked`)).map(el => el.value);
  }
  function val(id) { return document.getElementById(id).value.trim(); }

  function formatDate(d) {
    if (!d) return '';
    const parts = d.split('-');
    if (parts.length !== 3) return d;
    const dt = new Date(parts[0], parts[1] - 1, parts[2]);
    return dt.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  }
  function formatTime(t) {
    if (!t) return '';
    const [h, m] = t.split(':');
    const hour = parseInt(h, 10);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const h12 = hour % 12 || 12;
    return `${h12}:${m} ${ampm}`;
  }

  function collectRequest() {
    const meatCountEl = document.querySelector('input[name="meatCount"]:checked');
    return {
      firstName: val('qFirstName'),
      lastName: val('qLastName'),
      phone: val('qPhone'),
      email: val('qEmail'),
      company: val('qCompany'),
      date: formatDate(val('qDate')),
      time: formatTime(val('qTime')),
      location: val('qLocation'),
      eventType: val('qEventType'),
      guests: val('qGuests'),
      service: val('qService'),
      servers: val('qServers'),
      dinnerware: val('qDinnerware'),
      meatCount: meatCountEl ? meatCountEl.value : '',
      meats: getChecked('meat'),
      entrees: getChecked('entree'),
      sides: getChecked('side'),
      breads: getChecked('bread'),
      desserts: getChecked('dessert'),
      drinks: getChecked('drink'),
      drinkService: document.getElementById('qDrinkService').checked,
      notes: val('qNotes')
    };
  }

  function line(k, v) { return v ? `<div class="ticket-line"><span class="k">${k}</span><span class="v">${v}</span></div>` : ''; }
  function list(k, arr) { return arr.length ? `<div class="ticket-list"><span class="k">${k}</span>${arr.join(', ')}</div>` : ''; }

  let reviewedRequest = null;

  document.getElementById('reviewBtn').addEventListener('click', () => {
    const r = collectRequest();
    const status = document.getElementById('formStatus');

    if (!r.firstName || !r.lastName || !r.phone || !r.email || !r.guests || !r.date) {
      status.textContent = "Almost there \u2014 we still need your first name, last name, phone, email, event date, and headcount so we can reach you.";
      reviewedRequest = null;
      return;
    }
    status.textContent = '';
    reviewedRequest = r;

    const fullName = r.firstName + ' ' + r.lastName;

    let html = '';
    html += line('First Name', r.firstName);
    html += line('Last Name', r.lastName);
    if (r.company) html += line('Organization', r.company);
    html += line('Phone', r.phone);
    html += line('Email', r.email);
    html += line('Event', r.eventType || '\u2014');
    html += line('Date', r.date + (r.time ? ' \u00B7 ' + r.time : ''));
    if (r.location) html += line('Location', r.location);
    html += line('Guests', r.guests);
    if (r.service) html += line('Service', r.service);
    if (r.servers) html += line('Servers needed', r.servers);
    if (r.dinnerware) html += line('Plates & serving items', r.dinnerware);
    if (r.meatCount) html += line('Plate selection', r.meatCount);
    html += list('Meats', r.meats);
    html += list('Other entr\u00E9es', r.entrees);
    html += list('Sides', r.sides);
    html += list('Breads', r.breads);
    html += list('Desserts', r.desserts);
    html += list('Drinks', r.drinks);
    if (r.drinkService) html += line('Beverage service', 'Tea/Lemonade (+$1.50/person)');
    if (r.notes) html += list('Notes', [r.notes]);

    document.getElementById('ticketBody').innerHTML = html;

    // Scroll the ticket into view on mobile
    document.getElementById('quoteTicket').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  // -------------------- FORM SUBMISSION (FormSubmit) --------------------
  const FORMSUBMIT_ENDPOINT = 'https://formsubmit.co/choowy72@yahoo.com';

  function submitQuoteRequest(r) {
    const ticketStatus = document.getElementById('ticketStatus');
    const fullName = r.firstName + ' ' + r.lastName;

    const honeyEl = document.getElementById('qHoney');
    const fields = {
      // FormSubmit configuration
      _subject: "Catering Quote Request \u2014 " + fullName + " (" + r.guests + " guests)",
      _template: "table",
      _captcha: "false",
      _honey: honeyEl ? honeyEl.value : '',
      _replyto: r.email,
      _next: "https://www.teaguesbbq.com/catering/thank-you/",
      _autoresponse:
        "Thank You for Your Quote Request\n\n" +
        "Thank you for contacting Teague's BBQ!\n\n" +
        "We have successfully received your quote request. Our team is reviewing your information and will contact you shortly to discuss your catering needs.\n\n" +
        "We appreciate your interest in Teague's BBQ and look forward to serving you.\n\n" +
        "Thank you,\n" +
        "Teague's BBQ Team",
      // Customer details
      "First Name": r.firstName,
      "Last Name": r.lastName,
      email: r.email,
      "Phone Number": r.phone,
      "Organization": r.company || 'Not provided',
      // Event details
      "Event Type": r.eventType || 'Not specified',
      "Event Date": r.date,
      "Event Time": r.time || 'Not specified',
      "Event Location": r.location || 'Not provided',
      "Number of Guests": r.guests,
      "Service Type": r.service || 'Not specified',
      "Servers Needed": r.servers || 'Not specified',
      "Plates & Serving Items": r.dinnerware || 'Not specified',
      // Food selection
      "Plate Selection": r.meatCount || 'Not specified',
      "Meat Selection(s)": r.meats.length ? r.meats.join(', ') : 'None selected',
      "Other Entrees": r.entrees.length ? r.entrees.join(', ') : 'None selected',
      "Sides": r.sides.length ? r.sides.join(', ') : 'None selected',
      "Breads": r.breads.length ? r.breads.join(', ') : 'None selected',
      "Desserts": r.desserts.length ? r.desserts.join(', ') : 'None selected',
      "Drinks": r.drinks.length ? r.drinks.join(', ') : 'None selected',
      "Beverage Service": r.drinkService ? 'Yes \u2014 Tea/Lemonade (+$1.50/person)' : 'No',
      "Additional Notes": r.notes || 'None'
    };

    ticketStatus.textContent = "Sending your request\u2026 one moment.";

    // Build and submit a real POST form — most reliable path for FormSubmit
    const form = document.createElement('form');
    form.method = 'POST';
    form.action = FORMSUBMIT_ENDPOINT;
    form.style.display = 'none';
    Object.keys(fields).forEach(function (key) {
      const input = document.createElement('input');
      input.type = 'hidden';
      input.name = key;
      input.value = fields[key];
      form.appendChild(input);
    });
    document.body.appendChild(form);
    form.submit();
  }

  document.getElementById('submitBtn').addEventListener('click', function (e) {
    e.preventDefault();
    if (!reviewedRequest) {
      // Build/validate the request first if they haven't reviewed yet
      document.getElementById('reviewBtn').click();
      if (!reviewedRequest) return; // validation failed — message already shown
    } else {
      // Re-collect in case they changed anything after reviewing
      reviewedRequest = collectRequest();
      if (!reviewedRequest.firstName || !reviewedRequest.lastName || !reviewedRequest.phone || !reviewedRequest.email || !reviewedRequest.guests || !reviewedRequest.date) {
        document.getElementById('reviewBtn').click();
        return;
      }
    }
    submitQuoteRequest(reviewedRequest);
  });

  // Floating quote/call buttons stay off the hero and off the quote form.
  const floats = document.getElementById('floatActions');
  const hero = document.querySelector('.cater-hero');
  const quote = document.getElementById('quote');
  if (floats && hero && 'IntersectionObserver' in window) {
    let heroOn = true;
    let quoteOn = false;
    const syncFloats = () => { floats.hidden = heroOn || quoteOn; };
    new IntersectionObserver((entries) => {
      heroOn = entries[0].isIntersecting;
      syncFloats();
    }, { threshold: 0 }).observe(hero);
    if (quote) {
      new IntersectionObserver((entries) => {
        quoteOn = entries[0].isIntersecting;
        syncFloats();
      }, { threshold: 0.15 }).observe(quote);
    }
    syncFloats();
  } else if (floats) {
    floats.hidden = false;
  }
