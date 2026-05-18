(() => {
  const catalog = {
    strips: [
      { id: "mono-24-096", name: "Tira LED COB 24V 9,6 W/m 3000K", control: "mono", voltage: 24, wattsPerM: 9.6, cutStepM: 0.05, maxContinuousM: 5, packages: [
        { sku: "LED-COB-096-5", name: "Rollo tira COB 9,6 W/m 5 m", lengthM: 5, price: 34.9 },
        { sku: "LED-COB-096-10", name: "Rollo tira COB 9,6 W/m 10 m", lengthM: 10, price: 64.9 },
      ]},
      { id: "cct-24-144", name: "Tira LED CCT 24V 14,4 W/m 2700-6500K", control: "cct", voltage: 24, wattsPerM: 14.4, cutStepM: 0.1, maxContinuousM: 5, packages: [
        { sku: "LED-CCT-144-5", name: "Rollo tira CCT 14,4 W/m 5 m", lengthM: 5, price: 49.9 },
        { sku: "LED-CCT-144-10", name: "Rollo tira CCT 14,4 W/m 10 m", lengthM: 10, price: 92.9 },
      ]},
      { id: "rgbw-24-192", name: "Tira LED RGBW 24V 19,2 W/m", control: "rgbw", voltage: 24, wattsPerM: 19.2, cutStepM: 0.1, maxContinuousM: 5, packages: [
        { sku: "LED-RGBW-192-5", name: "Rollo tira RGBW 19,2 W/m 5 m", lengthM: 5, price: 69.9 },
        { sku: "LED-RGBW-192-10", name: "Rollo tira RGBW 19,2 W/m 10 m", lengthM: 10, price: 129.9 },
      ]},
    ],
    profiles: [
      { id: "none", name: "Sin perfil", bars: [], clipsPerM: 0 },
      { id: "surface-slim", name: "Perfil aluminio superficie slim con difusor", clipsPerM: 2, bars: [
        { sku: "PERF-SUP-SLIM-2", name: "Perfil superficie slim 2 m", lengthM: 2, price: 12.9 },
        { sku: "PERF-SUP-SLIM-3", name: "Perfil superficie slim 3 m", lengthM: 3, price: 18.9 },
      ], clip: { sku: "CLIP-SUP-SLIM", name: "Clip perfil superficie slim", price: 0.45 }, endCap: { sku: "TAPA-SUP-SLIM", name: "Tapa final perfil superficie slim", price: 0.85 } },
      { id: "corner", name: "Perfil aluminio esquina 45 grados con difusor", clipsPerM: 2, bars: [
        { sku: "PERF-ESQ-2", name: "Perfil esquina 45 grados 2 m", lengthM: 2, price: 14.9 },
        { sku: "PERF-ESQ-3", name: "Perfil esquina 45 grados 3 m", lengthM: 3, price: 21.9 },
      ], clip: { sku: "CLIP-ESQ", name: "Clip perfil esquina", price: 0.5 }, endCap: { sku: "TAPA-ESQ", name: "Tapa final perfil esquina", price: 0.95 } },
      { id: "recessed", name: "Perfil aluminio empotrable con aletas", clipsPerM: 0, bars: [
        { sku: "PERF-EMP-2", name: "Perfil empotrable 2 m", lengthM: 2, price: 16.9 },
        { sku: "PERF-EMP-3", name: "Perfil empotrable 3 m", lengthM: 3, price: 24.9 },
      ], endCap: { sku: "TAPA-EMP", name: "Tapa final perfil empotrable", price: 1.05 } },
    ],
    controllers: [
      { sku: "CTRL-MONO-8A", name: "Dimmer RF 1 canal 8 A 24V", control: "mono", voltage: 24, maxWatts: 192, price: 24.9 },
      { sku: "CTRL-CCT-10A", name: "Controlador CCT 2 canales 10 A 24V", control: "cct", voltage: 24, maxWatts: 240, price: 34.9 },
      { sku: "CTRL-RGBW-12A", name: "Controlador RGBW 4 canales 12 A 24V", control: "rgbw", voltage: 24, maxWatts: 288, price: 44.9 },
    ],
    powerSupplies: [
      { sku: "PSU-24-60", name: "Fuente alimentación 24V 60 W", voltage: 24, watts: 60, price: 24.9 },
      { sku: "PSU-24-100", name: "Fuente alimentación 24V 100 W", voltage: 24, watts: 100, price: 34.9 },
      { sku: "PSU-24-150", name: "Fuente alimentación 24V 150 W", voltage: 24, watts: 150, price: 46.9 },
      { sku: "PSU-24-240", name: "Fuente alimentación 24V 240 W", voltage: 24, watts: 240, price: 69.9 },
      { sku: "PSU-24-320", name: "Fuente alimentación 24V 320 W", voltage: 24, watts: 320, price: 94.9 },
    ],
    connectors: [
      { sku: "CONN-2P-8", name: "Conector rápido 2 pines 8 mm", control: "mono", price: 1.2 },
      { sku: "CONN-3P-10", name: "Conector rápido 3 pines CCT 10 mm", control: "cct", price: 1.7 },
      { sku: "CONN-5P-12", name: "Conector rápido 5 pines RGBW 12 mm", control: "rgbw", price: 2.4 },
    ],
  };

  const money = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" });
  const num = new Intl.NumberFormat("es-ES", { maximumFractionDigits: 2 });
  const $ = (id) => document.getElementById(id);
  const esc = (value) => String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const round = (value, digits = 3) => Math.round((value + Number.EPSILON) * 10 ** digits) / 10 ** digits;
  const ceilStep = (value, step) => round(Math.ceil((value - 1e-9) / step) * step, 3);
  const stripById = (id) => catalog.strips.find((item) => item.id === id) || catalog.strips[0];
  const profileById = (id) => catalog.profiles.find((item) => item.id === id) || catalog.profiles[0];

  let state = JSON.parse(localStorage.getItem("led-calculator-state") || "null") || {
    projectName: "Instalación cliente",
    safetyMargin: 20,
    sections: [{ id: crypto.randomUUID(), zone: "Cocina", name: "Bajo muebles", lengthM: 2.4, quantity: 2, stripId: "mono-24-096", profileId: "surface-slim" }],
  };

  function save() {
    localStorage.setItem("led-calculator-state", JSON.stringify(state));
  }

  function addLine(lines, product, quantity, unit, reason) {
    if (!product || quantity <= 0) return;
    const current = lines.get(product.sku) || { ...product, quantity: 0, unit, reasons: new Set() };
    current.quantity += quantity;
    current.reasons.add(reason);
    lines.set(product.sku, current);
  }

  function splitPiece(length, maxLength, step) {
    const chunks = [];
    let remaining = length;
    while (remaining > maxLength + 1e-9) {
      chunks.push(maxLength);
      remaining = round(remaining - maxLength);
    }
    if (remaining > 0) chunks.push(ceilStep(remaining, step));
    return chunks;
  }

  function packPieces(pieces, stock) {
    const total = round(pieces.reduce((sum, piece) => sum + piece.length, 0));
    const max = Math.max(...stock.map((item) => item.lengthM));
    const min = Math.min(...stock.map((item) => item.lengthM));
    if (!pieces.length || pieces.some((piece) => piece.length > max)) return null;

    const candidates = [];
    function enumerate(index, counts, length, price, count) {
      if (index === stock.length) {
        if (length >= total) candidates.push({ counts: counts.slice(), waste: round(length - total), price, count });
        return;
      }
      const limit = Math.ceil((total + max) / min) + 1;
      for (let i = 0; i <= limit; i += 1) {
        counts[index] = i;
        enumerate(index + 1, counts, length + i * stock[index].lengthM, price + i * stock[index].price, count + i);
      }
    }
    enumerate(0, [], 0, 0, 0);
    candidates.sort((a, b) => a.waste - b.waste || a.price - b.price || a.count - b.count);

    for (const candidate of candidates) {
      const bins = [];
      candidate.counts.forEach((count, stockIndex) => {
        for (let i = 0; i < count; i += 1) bins.push({ option: stock[stockIndex], length: stock[stockIndex].lengthM, remaining: stock[stockIndex].lengthM, pieces: [] });
      });
      bins.sort((a, b) => b.length - a.length);
      const ordered = pieces.slice().sort((a, b) => b.length - a.length);
      let ok = true;
      for (const piece of ordered) {
        const bin = bins.find((item) => item.remaining + 1e-9 >= piece.length);
        if (!bin) { ok = false; break; }
        bin.pieces.push(piece);
        bin.remaining = round(bin.remaining - piece.length);
      }
      if (ok) return { bins, total, waste: round(bins.reduce((sum, bin) => sum + bin.remaining, 0)), capacity: round(bins.reduce((sum, bin) => sum + bin.length, 0)) };
    }
    return null;
  }

  function choosePower(required, options) {
    const max = Math.max(...options.map((item) => item.watts));
    const candidates = [];
    function enumerate(index, selected, watts, price, count) {
      if (index === options.length) {
        if (watts >= required) candidates.push({ selected: selected.slice(), watts, price, count });
        return;
      }
      const limit = Math.ceil((required + max) / options[index].watts);
      for (let i = 0; i <= limit; i += 1) {
        selected[index] = i;
        enumerate(index + 1, selected, watts + i * options[index].watts, price + i * options[index].price, count + i);
      }
    }
    enumerate(0, [], 0, 0, 0);
    return candidates.sort((a, b) => (a.watts - required) - (b.watts - required) || a.price - b.price || a.count - b.count)[0];
  }

  function calculate() {
    const sections = state.sections.map((section) => ({ ...section, lengthM: Number(section.lengthM) || 0, quantity: Math.max(1, Number(section.quantity) || 1) })).filter((section) => section.lengthM > 0);
    const lines = new Map();
    const cuts = [];
    const warnings = [];
    const loadsByZone = new Map();
    const loadsByVoltage = new Map();

    for (const strip of catalog.strips) {
      const group = sections.filter((section) => section.stripId === strip.id);
      if (!group.length) continue;
      const maxRoll = Math.max(...strip.packages.map((item) => item.lengthM));
      const pieces = [];
      let feeds = 0;
      let joins = 0;
      for (const section of group) {
        const roundedLength = ceilStep(section.lengthM, strip.cutStepM);
        const chunks = splitPiece(roundedLength, maxRoll, strip.cutStepM);
        if (roundedLength > strip.maxContinuousM) warnings.push(`${section.zone} · ${section.name}: ${num.format(roundedLength)} m supera el tramo continuo recomendado de ${num.format(strip.maxContinuousM)} m.`);
        feeds += section.quantity;
        joins += Math.max(0, chunks.length - 1) * section.quantity;
        const watts = roundedLength * strip.wattsPerM * section.quantity;
        const zoneKey = `${section.zone}|${strip.control}|${strip.voltage}`;
        loadsByZone.set(zoneKey, { zone: section.zone, control: strip.control, voltage: strip.voltage, watts: round((loadsByZone.get(zoneKey)?.watts || 0) + watts) });
        loadsByVoltage.set(strip.voltage, round((loadsByVoltage.get(strip.voltage) || 0) + watts));
        for (let q = 1; q <= section.quantity; q += 1) chunks.forEach((length, index) => pieces.push({ length, label: `${section.zone} · ${section.name}${section.quantity > 1 ? ` #${q}` : ""}${chunks.length > 1 ? `.${index + 1}` : ""}` }));
      }
      const plan = packPieces(pieces, strip.packages);
      if (plan) {
        for (const roll of strip.packages) addLine(lines, roll, plan.bins.filter((bin) => bin.option.sku === roll.sku).length, "rollo", `${num.format(plan.total)} m netos de ${strip.name}`);
        cuts.push({ title: strip.name, subtitle: `Merma ${num.format(plan.waste)} m sobre ${num.format(plan.capacity)} m comprados`, plan });
      }
      addLine(lines, catalog.connectors.find((item) => item.control === strip.control), feeds + joins, "ud", `${feeds} alimentación${joins ? ` + ${joins} empalme` : ""}`);
    }

    for (const profile of catalog.profiles.filter((item) => item.id !== "none")) {
      const group = sections.filter((section) => section.profileId === profile.id);
      if (!group.length) continue;
      const maxBar = Math.max(...profile.bars.map((item) => item.lengthM));
      const pieces = [];
      let endCaps = 0;
      let clips = 0;
      for (const section of group) {
        const roundedLength = ceilStep(section.lengthM, 0.01);
        const chunks = splitPiece(roundedLength, maxBar, 0.01);
        endCaps += section.quantity * 2;
        clips += profile.clipsPerM ? section.quantity * Math.max(2, Math.ceil(roundedLength * profile.clipsPerM)) : 0;
        for (let q = 1; q <= section.quantity; q += 1) chunks.forEach((length, index) => pieces.push({ length, label: `${section.zone} · ${section.name}${section.quantity > 1 ? ` #${q}` : ""}${chunks.length > 1 ? `.${index + 1}` : ""}` }));
      }
      const plan = packPieces(pieces, profile.bars);
      if (plan) {
        for (const bar of profile.bars) addLine(lines, bar, plan.bins.filter((bin) => bin.option.sku === bar.sku).length, "barra", `${num.format(plan.total)} m netos de ${profile.name}`);
        cuts.push({ title: profile.name, subtitle: `Merma ${num.format(plan.waste)} m sobre ${num.format(plan.capacity)} m comprados`, plan });
      }
      addLine(lines, profile.endCap, endCaps, "ud", `${endCaps} tapas finales`);
      addLine(lines, profile.clip, clips, "ud", `${clips} clips de montaje`);
    }

    for (const load of loadsByZone.values()) {
      const controllers = catalog.controllers.filter((item) => item.control === load.control && item.voltage === load.voltage).sort((a, b) => a.maxWatts - b.maxWatts);
      const controller = controllers.find((item) => item.maxWatts >= load.watts) || controllers.at(-1);
      addLine(lines, controller, controller ? Math.ceil(load.watts / controller.maxWatts) : 0, "ud", `${load.zone}: ${num.format(load.watts)} W controlados`);
    }

    for (const [voltage, watts] of loadsByVoltage) {
      const required = watts * (1 + (Number(state.safetyMargin) || 0) / 100);
      const options = catalog.powerSupplies.filter((item) => item.voltage === Number(voltage));
      const choice = choosePower(required, options);
      if (choice) choice.selected.forEach((quantity, index) => addLine(lines, options[index], quantity, "ud", `${num.format(required)} W requeridos con ${state.safetyMargin}% de margen`));
    }

    const shopping = [...lines.values()].map((line) => ({ ...line, total: round(line.quantity * line.price, 2), reason: [...line.reasons].join("; ") })).sort((a, b) => a.name.localeCompare(b.name));
    const totals = sections.reduce((acc, section) => {
      const strip = stripById(section.stripId);
      const length = ceilStep(section.lengthM, strip.cutStepM) * section.quantity;
      acc.meters += length;
      acc.watts += length * strip.wattsPerM;
      return acc;
    }, { meters: 0, watts: 0 });
    totals.price = shopping.reduce((sum, line) => sum + line.total, 0);
    return { shopping, cuts, warnings, totals };
  }

  function renderRows() {
    $("sectionsBody").innerHTML = state.sections.map((section) => `
      <div class="section-row" data-id="${section.id}">
        <label class="field"><span class="mobile-label">Zona</span><input data-field="zone" value="${esc(section.zone)}" /></label>
        <label class="field"><span class="mobile-label">Nombre</span><input data-field="name" value="${esc(section.name)}" /></label>
        <label class="field"><span class="mobile-label">Metros</span><input data-field="lengthM" type="number" min="0.05" step="0.05" value="${section.lengthM}" /></label>
        <label class="field"><span class="mobile-label">Unidades</span><input data-field="quantity" type="number" min="1" step="1" value="${section.quantity}" /></label>
        <label class="field"><span class="mobile-label">Tira LED</span><select data-field="stripId">${catalog.strips.map((item) => `<option value="${item.id}" ${item.id === section.stripId ? "selected" : ""}>${esc(item.name)}</option>`).join("")}</select></label>
        <label class="field"><span class="mobile-label">Perfil</span><select data-field="profileId">${catalog.profiles.map((item) => `<option value="${item.id}" ${item.id === section.profileId ? "selected" : ""}>${esc(item.name)}</option>`).join("")}</select></label>
        <button type="button" class="remove-row" data-remove="${section.id}">x</button>
      </div>`).join("");
    $("sectionCount").textContent = `${state.sections.length} ${state.sections.length === 1 ? "tramo" : "tramos"}`;
  }

  function renderCatalog() {
    $("catalogSummary").textContent = `${catalog.strips.length} tiras, ${catalog.profiles.length - 1} perfiles, ${catalog.powerSupplies.length} fuentes`;
    const items = [
      ...catalog.strips.map((item) => ({ title: item.name, meta: `${item.voltage}V · ${item.wattsPerM} W/m · rollos ${item.packages.map((pack) => `${num.format(pack.lengthM)} m`).join(" / ")}` })),
      ...catalog.profiles.filter((item) => item.id !== "none").map((item) => ({ title: item.name, meta: `Barras ${item.bars.map((bar) => `${num.format(bar.lengthM)} m`).join(" / ")}` })),
    ];
    $("catalogView").innerHTML = `<div class="catalog-list">${items.map((item) => `<div class="catalog-item"><strong>${esc(item.title)}</strong><span>${esc(item.meta)}</span></div>`).join("")}</div>`;
  }

  function renderResults(result) {
    $("summaryMetrics").innerHTML = `<span><strong>${num.format(result.totals.meters)} m</strong><small>Tira LED</small></span><span><strong>${num.format(result.totals.watts)} W</strong><small>Potencia</small></span><span><strong>${money.format(result.totals.price)}</strong><small>Importe</small></span>`;
    $("projectStatus").textContent = `${state.projectName || "Proyecto"} calculado`;
    $("shoppingSubtitle").textContent = `${result.shopping.length} productos`;
    $("shoppingList").className = result.shopping.length ? "" : "empty-state";
    $("shoppingList").innerHTML = result.shopping.length ? `<table class="shopping-table"><thead><tr><th>Producto</th><th>Ud.</th><th>Cant.</th><th>Precio</th><th>Total</th><th>Motivo</th></tr></thead><tbody>${result.shopping.map((line) => `<tr><td>${esc(line.name)}<span class="sku">${esc(line.sku)}</span></td><td>${esc(line.unit)}</td><td>${line.quantity}</td><td>${money.format(line.price)}</td><td>${money.format(line.total)}</td><td class="reason">${esc(line.reason)}</td></tr>`).join("")}</tbody></table>` : "No hay productos calculados.";
    $("cutPlan").className = result.cuts.length ? "" : "empty-state";
    $("cutPlan").innerHTML = result.cuts.length ? `<div class="cut-stack">${result.cuts.map(renderCut).join("")}</div>` : "No hay cortes calculados.";
    $("warningCount").textContent = `${result.warnings.length} ${result.warnings.length === 1 ? "aviso" : "avisos"}`;
    $("warnings").className = result.warnings.length ? "warning-list" : "empty-state";
    $("warnings").innerHTML = result.warnings.length ? result.warnings.map((warning) => `<div class="warning">${esc(warning)}</div>`).join("") : "Sin avisos.";
  }

  function renderCut(cut) {
    return `<article class="cut-card"><header><h3>${esc(cut.title)}</h3><small>${esc(cut.subtitle)}</small></header><div class="bar-list">${cut.plan.bins.map((bin, index) => {
      const used = round(bin.length - bin.remaining);
      const pieces = bin.pieces.map((piece) => `<span class="piece" style="width:${Math.max(6, piece.length / bin.length * 100)}%;" title="${esc(piece.label)}">${num.format(piece.length)} m</span>`).join("");
      const waste = bin.remaining > 0.01 ? `${num.format(bin.remaining)} m` : "";
      return `<div class="stock-bar"><strong>${index + 1}. ${esc(bin.option.name)} · usado ${num.format(used)} / ${num.format(bin.length)} m</strong><div class="stock-line">${pieces}<span class="waste" style="width:${Math.max(0, bin.remaining / bin.length * 100)}%;">${waste}</span></div></div>`;
    }).join("")}</div></article>`;
  }

  function recalc() {
    state.projectName = $("projectName").value;
    state.safetyMargin = Number($("safetyMargin").value) || 0;
    save();
    renderResults(calculate());
  }

  $("projectName").value = state.projectName;
  $("safetyMargin").value = state.safetyMargin;
  renderCatalog();
  renderRows();
  recalc();

  $("projectName").addEventListener("input", recalc);
  $("safetyMargin").addEventListener("input", recalc);
  $("calculate").addEventListener("click", recalc);
  $("addSection").addEventListener("click", () => {
    const last = state.sections.at(-1) || {};
    state.sections.push({ id: crypto.randomUUID(), zone: last.zone || "Zona", name: "Nuevo tramo", lengthM: 1, quantity: 1, stripId: last.stripId || catalog.strips[0].id, profileId: last.profileId || "surface-slim" });
    renderRows();
    recalc();
  });
  $("resetRows").addEventListener("click", () => {
    state = { projectName: "Instalación cliente", safetyMargin: 20, sections: [{ id: crypto.randomUUID(), zone: "Cocina", name: "Bajo muebles", lengthM: 2.4, quantity: 2, stripId: "mono-24-096", profileId: "surface-slim" }] };
    $("projectName").value = state.projectName;
    $("safetyMargin").value = state.safetyMargin;
    renderRows();
    recalc();
  });
  $("loadExample").addEventListener("click", () => {
    state = { projectName: "Reforma vivienda", safetyMargin: 20, sections: [
      { id: crypto.randomUUID(), zone: "Cocina", name: "Bajo muebles", lengthM: 2.4, quantity: 2, stripId: "mono-24-096", profileId: "surface-slim" },
      { id: crypto.randomUUID(), zone: "Salón", name: "Cornisa perimetral", lengthM: 7.3, quantity: 1, stripId: "cct-24-144", profileId: "recessed" },
      { id: crypto.randomUUID(), zone: "Dormitorio", name: "Cabecero RGBW", lengthM: 3.8, quantity: 1, stripId: "rgbw-24-192", profileId: "corner" },
    ] };
    $("projectName").value = state.projectName;
    $("safetyMargin").value = state.safetyMargin;
    renderRows();
    recalc();
  });
  $("sectionsBody").addEventListener("input", (event) => {
    const row = event.target.closest(".section-row");
    if (!row || !event.target.dataset.field) return;
    const section = state.sections.find((item) => item.id === row.dataset.id);
    section[event.target.dataset.field] = event.target.type === "number" ? Number(event.target.value) : event.target.value;
    recalc();
  });
  $("sectionsBody").addEventListener("click", (event) => {
    if (!event.target.dataset.remove) return;
    state.sections = state.sections.filter((item) => item.id !== event.target.dataset.remove);
    if (!state.sections.length) $("addSection").click();
    renderRows();
    recalc();
  });
})();
