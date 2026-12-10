/* Dashboard del Test de Aprendizaje - FACSECYD - UNEMI
   Datos: window.TA_DATA (data/ta-data.js, generado por scripts/exportar_dashboard.py; solo agregados).
   Diseño: componentes de css/tablero.css (dashboards académicos DIPA) + css/ta.css. */
(function () {
  "use strict";
  const D = window.TA_DATA;
  const NIV = ["Insuficiente", "En desarrollo", "Satisfactorio", "Sobresaliente"];
  const NIV_C = { "Insuficiente": "var(--lv-i)", "En desarrollo": "var(--lv-ed)", "Satisfactorio": "var(--lv-s)", "Sobresaliente": "var(--lv-so)" };
  const NIV_S = { "Insuficiente": "I", "En desarrollo": "ED", "Satisfactorio": "S", "Sobresaliente": "SO" };
  const META = 70;
  const st = { vista: "general", car: "", test: "TA1" };

  // ------------------------------------------------------------ utilidades
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const f1 = x => x == null ? "—" : (Math.round(x * 10) / 10).toFixed(1).replace(".", ",");
  const f2 = x => x == null ? "NC" : x.toFixed(2).replace(".", ",");
  const pct = x => f1(x) + "%";
  const nomCar = c => `${c.carrera} ${c.modalidad === "Presencial" ? "presencial" : "en línea"}`;
  const carrera = k => D.carreras.find(c => c.clave === k);
  const T = (c, t = st.test) => c.tests[t];
  const ico = {
    general: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg>',
    carrera: '<svg viewBox="0 0 24 24"><path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/><path d="M9 21v-6h6v6"/></svg>',
    comp: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/></svg>',
    items: '<svg viewBox="0 0 24 24"><path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
    apl: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
    met: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 8h.01M11 12h1v5h1"/></svg>',
    idea: '<svg viewBox="0 0 24 24"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/></svg>',
    users: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0"/><path d="M17 11a3 3 0 1 0 0-6M22 21a6 6 0 0 0-4-5.6"/></svg>',
    target: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/></svg>',
    alert: '<svg viewBox="0 0 24 24"><path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h.01"/></svg>',
    chart: '<svg viewBox="0 0 24 24"><path d="M3 21h18"/><rect x="5" y="11" width="3" height="7"/><rect x="11" y="6" width="3" height="12"/><rect x="17" y="14" width="3" height="4"/></svg>',
  };
  const VISTAS = [
    { id: "general", n: "", t: "Vista general", i: "general" },
    { id: "carrera", n: "1", t: "Resultados por carrera", i: "carrera" },
    { id: "comp", n: "2", t: "Competencias y metas", i: "comp" },
    { id: "items", n: "3", t: "Calidad del instrumento", i: "items" },
    { id: "apl", n: "4", t: "Condiciones de aplicación", i: "apl" },
    { sep: true },
    { id: "met", n: "", t: "Metodología", i: "met" },
  ];

  const estadoMeta = ok => ok
    ? '<span class="estado ok">✓ Meta alcanzada</span>'
    : '<span class="estado mal">! Meta no alcanzada</span>';
  const estadoNivel = nv => {
    const cls = nv === "Sobresaliente" || nv === "Satisfactorio" ? "ok" : nv === "En desarrollo" ? "seg" : "mal";
    return `<span class="estado ${cls}">${nv}</span>`;
  };
  const info = txt => `<button class="info" type="button" data-tip="${esc(txt)}" aria-label="${esc(txt)}">i</button>`;

  function stack(pcts, cls = "", titulo = "") {
    return `<div class="stack ${cls}">` + NIV.map(nv => {
      const v = pcts[nv] || 0;
      if (v <= 0) return "";
      const tip = `<div class="tt">${esc(titulo)}</div><div class="r"><i style="border-color:${NIV_C[nv]}"></i><span>${nv}</span> <b>${pct(v)}</b></div>`;
      return `<i style="width:${v}%;background:${NIV_C[nv]}" data-tip="${esc(tip)}"></i>`;
    }).join("") + "</div>";
  }
  const leyendaNiveles = () => '<div class="legend">' + NIV.map(nv =>
    `<span><i class="box" style="background:${NIV_C[nv]}"></i>${nv} (${NIV_S[nv]})</span>`).join("") + "</div>";

  function kpi(lbl, val, foot, icon, tip) {
    return `<div class="kpi"><div class="top"><span class="kico">${ico[icon] || ico.chart}</span><span class="lbl">${lbl}</span>${tip ? info(tip) : ""}</div>
      <div class="mid"><span class="val">${val}</span></div><div class="foot"><span>${foot}</span></div></div>`;
  }
  const panel = (titulo, cuerpo, nota = "", tag = "", tip = "") =>
    `<section class="panel"><div class="ph"><h3>${titulo}</h3>${tag ? `<span class="tag">${tag}</span>` : ""}${tip ? info(tip) : ""}</div>${nota ? `<p class="ph-note">${nota}</p>` : '<div style="height:8px"></div>'}${cuerpo}</section>`;
  const vhead = (icon, titulo, sub) => `<div class="vhead"><span class="ic">${ico[icon]}</span><div><h2>${titulo}</h2><p>${sub}</p></div></div>`;
  const lectura = items => `<div class="lectura"><h3>${ico.idea} Lectura de los resultados</h3><ul>${items.map(i => `<li>${i}</li>`).join("")}</ul></div>`;

  // ------------------------------------------------------------ filtros y navegación
  function initFiltros() {
    const fc = $("#fCarrera"), ft = $("#fTest"), fp = $("#fPeriodo");
    fc.innerHTML = '<option value="">Todas las carreras</option>' + D.carreras.map(c => `<option value="${c.clave}">${esc(nomCar(c))}</option>`).join("");
    ft.innerHTML = '<option value="TA1">TA1 (cuarto nivel)</option><option value="TA2">TA2 (séptimo nivel)</option>';
    fp.innerHTML = `<option>${esc(D.periodo)}</option>`;
    fc.addEventListener("change", () => { st.car = fc.value; render(); });
    ft.addEventListener("change", () => { st.test = ft.value; render(); });
    $("#nav").innerHTML = VISTAS.map(v => v.sep ? '<li class="nav-sep" aria-hidden="true"></li>' :
      `<li><button type="button" data-v="${v.id}">${ico[v.i]}<span class="num">${v.n}</span><span>${v.t}</span></button></li>`).join("");
    $("#nav").addEventListener("click", e => { const b = e.target.closest("button[data-v]"); if (b) { st.vista = b.dataset.v; render(); window.scrollTo(0, 0); } });
    $("#vista").addEventListener("click", e => {
      const x = e.target.closest("[data-car]");
      if (x) { st.car = x.dataset.car; if (st.vista === "general") st.vista = "carrera"; render(); window.scrollTo(0, 0); }
    });
    // tooltip
    const tip = $("#tip");
    document.addEventListener("mouseover", e => { const x = e.target.closest("[data-tip]"); if (x) { tip.innerHTML = x.dataset.tip.startsWith("<") ? x.dataset.tip : esc(x.dataset.tip); tip.classList.add("on"); } });
    document.addEventListener("mouseout", e => { if (e.target.closest("[data-tip]")) tip.classList.remove("on"); });
    document.addEventListener("mousemove", e => {
      if (!tip.classList.contains("on")) return;
      const w = tip.offsetWidth, h = tip.offsetHeight;
      let x = e.clientX + 14, y = e.clientY + 14;
      if (x + w > innerWidth - 8) x = e.clientX - w - 14;
      if (y + h > innerHeight - 8) y = e.clientY - h - 14;
      tip.style.left = x + "px"; tip.style.top = y + "px";
    });
    document.addEventListener("focusin", e => { const x = e.target.closest("[data-tip]"); if (x) { tip.innerHTML = esc(x.dataset.tip); const r = x.getBoundingClientRect(); tip.style.left = r.right + 8 + "px"; tip.style.top = r.top + "px"; tip.classList.add("on"); } });
    document.addEventListener("focusout", () => tip.classList.remove("on"));
  }

  function leerHash() {
    const h = new URLSearchParams(location.hash.slice(1));
    if (VISTAS.some(v => v.id === h.get("vista"))) st.vista = h.get("vista");
    if (D.carreras.some(c => c.clave === h.get("car"))) st.car = h.get("car");
    if (["TA1", "TA2"].includes(h.get("test"))) st.test = h.get("test");
  }

  function render() {
    const nh = `vista=${st.vista}${st.car ? "&car=" + st.car : ""}&test=${st.test}`;
    if (location.hash.slice(1) !== nh) history.replaceState(null, "", "#" + nh);
    $("#fCarrera").value = st.car; $("#fTest").value = st.test;
    document.querySelectorAll("#nav button").forEach(b => b.classList.toggle("on", b.dataset.v === st.vista));
    $("#tip").classList.remove("on");
    const v = { general: vGeneral, carrera: vCarrera, comp: vComp, items: vItems, apl: vApl, met: vMet }[st.vista];
    $("#vista").innerHTML = v();
  }

  // ------------------------------------------------------------ vista general
  function vGeneral() {
    const t = st.test, cs = D.carreras;
    const H = cs.reduce((a, c) => a + T(c).habilitados, 0), E = cs.reduce((a, c) => a + T(c).evaluados, 0);
    const alertas = cs.reduce((a, c) => a + T(c).competencias.filter(k => !k.cumple).length, 0);
    const compTot = cs.reduce((a, c) => a + T(c).competencias.length, 0);
    const meta100 = cs.filter(c => T(c).meta.total_cumple === T(c).meta.total_eval).length;
    const sso = cs.filter(c => T(c).promedio >= 70).length;
    let h = vhead("general", `Vista general de la Facultad - ${t}`,
      `${t === "TA1" ? "Test de Aprendizaje 1: estudiantes de cuarto nivel (resultados de aprendizaje de primero a tercer nivel)" : "Test de Aprendizaje 2: estudiantes de séptimo nivel (resultados de aprendizaje de cuarto a sexto nivel)"}. Periodo ${D.periodo}.`);
    h += `<div class="aviso-info"><b>Cómo leer</b><span>Cada carrera evaluó sus propias competencias con su propio banco de ítems: las carreras se comparan solo en sus indicadores globales y en el cumplimiento de sus metas, no competencia por competencia. Pulse una carrera para ver su detalle.</span></div>`;
    h += `<div class="kpis k4">
      ${kpi("Estudiantes evaluados", E.toLocaleString("es-EC"), `de <b>${H.toLocaleString("es-EC")}</b> habilitados`, "users", "Estudiantes que rindieron el test (primer intento) frente a los estudiantes regulares habilitados en el SGA.")}
      ${kpi("Cobertura de la Facultad", pct(E / H * 100), `${H - E} habilitados no rindieron`, "chart", "Evaluados ÷ habilitados × 100, sumando las seis carreras.")}
      ${kpi("Carreras con meta en todas sus competencias", `${meta100}<small> de 6</small>`, `${sso} de 6 con promedio en S o SO`, "target", "Meta del Plan de Evaluación: al menos 70% de los estudiantes en Satisfactorio o Sobresaliente en cada competencia.")}
      ${kpi("Competencias con alerta académica", `${alertas}<small> de ${compTot}</small>`, "dictamen Meta no alcanzada", "alert", "Competencias (CE y CG) de las seis carreras en las que menos del 70% de los estudiantes alcanza Satisfactorio o Sobresaliente.")}
    </div>`;
    // promedio global
    const barras = cs.map(c => {
      const x = T(c);
      return `<div class="hrow" data-car="${c.clave}" data-tip="${esc(`<div class="tt">${esc(nomCar(c))} - ${t}</div><div class="r"><b>${pct(x.promedio)}</b>&nbsp;<span>promedio global (${x.nivel})</span></div><div class="r"><span>Mediana ${pct(x.mediana)}; ${x.evaluados} evaluados</span></div>`)}">
        <span class="hl">${esc(nomCar(c))}</span><span class="hv">${pct(x.promedio)} ${estadoNivel(x.nivel)}</span>
        <span class="ht"><span class="hf" style="width:${x.promedio}%;background:var(--az-3)"></span><span class="hg meta" style="left:${META}%"></span></span></div>`;
    }).join("");
    const stacks = `<div class="stack-ejes"><span></span><span><span>0%</span><span>50%</span><span>100%</span></span><span></span></div>` + cs.map(c => {
      const x = T(c), p = {}; NIV.forEach(nv => p[nv] = x.dist[nv].pct);
      return `<div class="srow" data-car="${c.clave}"><span class="sl">${esc(nomCar(c))}</span>${stack(p, "", nomCar(c))}<span class="sv">${pct(x.dist.Satisfactorio.pct + x.dist.Sobresaliente.pct)}</span></div>`;
    }).join("");
    h += `<div class="grid2">
      ${panel("Promedio global de cohorte por carrera", `<div class="hb">${barras}</div>`, "Promedio del % global de los estudiantes (promedio de sus competencias específicas). La línea naranja marca el 70% (inicio de Satisfactorio).", t)}
      ${panel("Distribución de estudiantes por nivel de desempeño", leyendaNiveles() + stacks, "Porcentaje de evaluados en cada nivel según su % global. A la derecha, % en Satisfactorio o Sobresaliente.", t)}
    </div>`;
    // meta y cobertura
    const filasMeta = cs.map(c => {
      const m = T(c).meta, p = m.total_cumple / m.total_eval * 100;
      return `<tr data-car="${c.clave}"><td class="ind">${esc(nomCar(c))}</td><td class="n">${m.ce_cumple} de ${m.ce_eval}</td><td class="n">${m.cg_cumple} de ${m.cg_eval}</td><td class="n">${m.total_cumple} de ${m.total_eval}</td><td class="n"><b>${pct(p)}</b></td></tr>`;
    }).join("");
    const cob = cs.map(c => {
      const x = T(c);
      return `<div class="hrow" data-car="${c.clave}"><span class="hl">${esc(nomCar(c))} <small>${x.evaluados} de ${x.habilitados}</small></span><span class="hv">${pct(x.cobertura)}</span>
        <span class="ht"><span class="hf" style="width:${x.cobertura}%;background:var(--az-4)"></span></span></div>`;
    }).join("");
    h += `<div class="grid2">
      ${panel("Competencias que alcanzan la meta", `<div class="tbl-wrap"><table class="res"><thead><tr><th>Carrera</th><th class="n">Específicas</th><th class="n">Genéricas</th><th class="n">Total</th><th class="n">% cumplimiento</th></tr></thead><tbody>${filasMeta}</tbody></table></div>`, "Competencias con 70% o más de estudiantes en Satisfactorio o Sobresaliente.", t)}
      ${panel("Cobertura por carrera", `<div class="hb">${cob}</div>`, "Evaluados ÷ habilitados × 100.", t)}
    </div>`;
    h += lectura(lecturaGeneral(t));
    return h;
  }

  function lecturaGeneral(t) {
    const cs = D.carreras, o = [...cs].sort((a, b) => T(a).promedio - T(b).promedio);
    const lo = o[0], hi = o[o.length - 1];
    const sin = cs.filter(c => T(c).meta.total_cumple === 0);
    const techo = cs.filter(c => T(c).pct_puntaje_max >= 40).map(c => `${nomCar(c)} (${pct(T(c).pct_puntaje_max)})`);
    const li = [`El promedio global va de <b>${pct(T(lo).promedio)}</b> (${esc(nomCar(lo))}, ${T(lo).nivel}) a <b>${pct(T(hi).promedio)}</b> (${esc(nomCar(hi))}, ${T(hi).nivel}).`];
    const alerta = cs.filter(c => T(c).meta.total_cumple < T(c).meta.total_eval).map(c => `${nomCar(c)} (${T(c).meta.total_cumple} de ${T(c).meta.total_eval})`);
    if (alerta.length) li.push(`Tienen competencias con alerta académica: ${alerta.join("; ")}.` + (sin.length ? ` <b>${sin.map(nomCar).join(", ")}</b> no alcanza la meta en ninguna competencia.` : ""));
    if (techo.length) li.push(`Efecto techo: una parte alta de la cohorte obtuvo el puntaje máximo en ${techo.join(", ")}; en esos casos el test diferencia poco entre niveles de logro.`);
    const eco = [carrera("ECOL"), carrera("ECOP")], tur = [carrera("TURL"), carrera("TURP")];
    li.push(`Entre modalidades, la en línea supera a la presencial en Economía (${f1(T(eco[0]).promedio - T(eco[1]).promedio)} puntos porcentuales) y en Turismo (${f1(T(tur[0]).promedio - T(tur[1]).promedio)}); son bancos de ítems y condiciones de aplicación distintos, por lo que es una observación descriptiva.`);
    return li;
  }

  // ------------------------------------------------------------ por carrera
  function elegirCarrera(titulo) {
    return vhead("carrera", titulo, "Elija una carrera en el filtro superior o en las tarjetas.") +
      `<div class="cards-car">` + D.carreras.map(c => {
        const x = T(c);
        return `<button type="button" class="card-car" data-car="${c.clave}"><h4>${esc(nomCar(c))}</h4>
          <span class="big">${pct(x.promedio)}</span><span>${estadoNivel(x.nivel)}</span>
          <span class="mm">${x.evaluados} evaluados | meta en ${x.meta.total_cumple} de ${x.meta.total_eval} competencias</span></button>`;
      }).join("") + "</div>";
  }

  function vCarrera() {
    if (!st.car) return elegirCarrera(`Resultados por carrera - ${st.test}`);
    const c = carrera(st.car), x = T(c), t = st.test;
    let h = vhead("carrera", `${esc(nomCar(c))} - ${t}`, `${x.k} ítems | ${x.competencias.filter(k => k.tipo === "CE").length} competencias específicas y ${x.competencias.filter(k => k.tipo === "CG").length} genéricas | periodo ${D.periodo}`);
    if (x.evaluados < 30) h += `<div class="aviso-prov"><b>Cohorte pequeña</b><span>Con ${x.evaluados} evaluados, un solo estudiante cambia de forma apreciable los porcentajes: interprete los resultados con cautela.</span></div>`;
    h += `<div class="kpis k5">
      ${kpi("Evaluados", x.evaluados, `de <b>${x.habilitados}</b> habilitados`, "users")}
      ${kpi("Cobertura", pct(x.cobertura), `${x.habilitados - x.evaluados} no rindieron`, "chart")}
      ${kpi("Promedio global", pct(x.promedio), estadoNivel(x.nivel), "target", "Promedio del % global de los estudiantes; el % global es el promedio de sus competencias específicas.")}
      ${kpi("Competencias en la meta", `${x.meta.total_cumple}<small> de ${x.meta.total_eval}</small>`, x.meta.total_cumple === x.meta.total_eval ? estadoMeta(true) : `${x.meta.total_eval - x.meta.total_cumple} con alerta`, "comp")}
      ${kpi("Consistencia interna (KR-20)", f2(x.kr20), x.kr20 >= .7 ? '<span class="estado ok">≥ 0,70</span>' : '<span class="estado seg">menor que 0,70</span>', "items", "Kuder-Richardson 20. Valor de referencia: 0,70 o más.")}
    </div>`;
    const p = {}; NIV.forEach(nv => p[nv] = x.dist[nv].pct);
    const tablaNiv = `<table class="res"><thead><tr><th>Nivel</th><th class="n">Estudiantes</th><th class="n">%</th></tr></thead><tbody>` +
      NIV.map(nv => `<tr><td><span class="sw" style="background:${NIV_C[nv]}"></span>${nv}</td><td class="n">${x.dist[nv].n}</td><td class="n">${pct(x.dist[nv].pct)}</td></tr>`).join("") +
      `<tr><td class="ind">Total</td><td class="n"><b>${x.evaluados}</b></td><td class="n"><b>100%</b></td></tr></tbody></table>`;
    const desc = `<table class="res"><tbody>
      <tr><td>Mediana</td><td class="n">${pct(x.mediana)}</td></tr>
      <tr><td>Desviación estándar</td><td class="n">${f1(x.de)} pp</td></tr>
      <tr><td>Mínimo / máximo</td><td class="n">${pct(x.minimo)} / ${pct(x.maximo)}</td></tr>
      <tr><td>Estudiantes con el puntaje máximo (${x.k} de ${x.k})</td><td class="n">${x.puntaje_max} (${pct(x.pct_puntaje_max)})</td></tr></tbody></table>`;
    h += `<div class="grid2 wl">
      ${panel("Distribución por nivel de desempeño", leyendaNiveles() + stack(p, "lg", nomCar(c)) + '<div style="height:12px"></div>' + tablaNiv, "Nivel de cada estudiante según su % global.", t)}
      ${panel("Estadísticos del resultado global", desc, "pp = puntos porcentuales.", t)}
    </div>`;
    h += panel("Competencias evaluadas: logro y cumplimiento de la meta", fichasComp(x),
      "Una ficha por competencia: su enunciado, el promedio de logro de la cohorte, el % de estudiantes en Satisfactorio o Sobresaliente frente a la meta del 70% y los ítems que la evalúan con su % de aciertos.", t);
    h += panel("Mapa ítem–competencia", mapaItems(x),
      "Mapeo del test: cada columna es un ítem (por su código) y cada fila una competencia. La celda marcada indica que el ítem evalúa esa competencia; su color, el % de aciertos del ítem en la misma escala de niveles.", t);
    return h;
  }

  const nivelDe = v => v >= 90 ? "Sobresaliente" : v >= 70 ? "Satisfactorio" : v >= 50 ? "En desarrollo" : "Insuficiente";
  const itemTip = i => `<div class="tt">${esc(i.c)}</div><div class="r"><span>Aciertos</span>&nbsp;<b>${pct(i.p * 100)}</b></div><div class="r"><span>Discriminación</span>&nbsp;<b>${i.r == null ? "no calculable" : f2(i.r)}</b></div><div class="nota">${esc([...i.ce, ...i.cg].join(" / "))}</div>`;

  function fichasComp(x) {
    return '<div class="fichas">' + x.competencias.map(k => {
      const its = x.items.filter(i => i.ce.includes(k.cra) || i.cg.includes(k.cra)).sort((a, b) => a.c.localeCompare(b.c));
      const chips = its.map(i => {
        const nv = nivelDe(i.p * 100), alerta = (i.r != null && i.r < 0) ? " neg" : "";
        return `<span class="ichip${alerta}" data-tip="${esc(itemTip(i))}"><i style="background:${NIV_C[nv]}"></i>${esc(i.c)}<b>${f1(i.p * 100).replace(",0", "")}%</b></span>`;
      }).join("");
      return `<article class="ficha ${k.cumple ? "ok" : "mal"}">
        <header><span class="cod">${k.cra}</span><span class="plan">${esc(k.plan)}</span><span class="tipo-chip ${k.tipo === "CE" ? "ce" : "cg"}">${k.tipo === "CE" ? "Específica" : "Genérica"}</span>${estadoMeta(k.cumple)}</header>
        <p class="enun">${esc(k.texto || "Sin enunciado registrado")}</p>
        <div class="fnums">
          <div><span class="lbl">Promedio de logro</span><span class="v">${pct(k.promedio)}</span><span class="s">${k.nivel}</span></div>
          <div><span class="lbl">En Satisfactorio o Sobresaliente</span><span class="v">${pct(k.indicador)}</span><span class="s">meta 70%</span></div>
        </div>
        <div class="metabar" data-tip="${esc(`<div class="tt">${k.cra}</div><div class="r"><b>${pct(k.indicador)}</b>&nbsp;<span>en S o SO (meta 70%)</span></div>`)}"><span class="f" style="width:${k.indicador}%"></span><span class="m" style="left:70%"></span></div>
        ${stack(k.pct, "sm", k.cra)}
        <div class="fitems"><span class="lbl">${its.length} ${its.length === 1 ? "ítem" : "ítems"}${k.items < 6 ? ' <span class="ref" data-tip="Evaluada con menos de seis ítems: un acierto o un error cambia mucho el logro; el resultado es referencial.">referencial</span>' : ""}</span><div class="chips">${chips}</div></div>
      </article>`;
    }).join("") + "</div>" + '<p class="nota-pie">El color del punto de cada ítem indica su % de aciertos con la escala de niveles (I menos de 50%, ED 50 a 69%, S 70 a 89%, SO 90% o más). Borde naranja: discriminación negativa (revisar la clave).</p>';
  }

  function mapaItems(x) {
    const its = [...x.items].sort((a, b) => a.c.localeCompare(b.c));
    const pref = its.length ? its[0].c.replace(/\d+$/, "").replace(/\d{2}$/, "") : "";
    const head = its.map(i => `<th class="ic" data-tip="${esc(itemTip(i))}"><span>${esc(i.c.slice(-2))}</span></th>`).join("");
    const filas = x.competencias.map(k => {
      let n = 0;
      const cells = its.map(i => {
        if (!(i.ce.includes(k.cra) || i.cg.includes(k.cra))) return "<td></td>";
        n++;
        return `<td><i style="background:${NIV_C[nivelDe(i.p * 100)]}" data-tip="${esc(itemTip(i))}"></i></td>`;
      }).join("");
      return `<tr><th class="rc" data-tip="${esc(k.texto || "")}">${k.cra} <span class="per">${k.tipo}</span></th>${cells}<td class="tot">${n}</td></tr>`;
    }).join("");
    const pRow = its.map(i => `<td class="pv">${Math.round(i.p * 100)}</td>`).join("");
    return leyendaNiveles().replace("</div>", "") + '<span style="color:var(--ink3)">(color = % de aciertos del ítem)</span></div>' +
      `<div class="tbl-wrap"><table class="mapa"><thead><tr><th class="rc">Competencia \\ ítem</th>${head}<th class="tot">Ítems</th></tr></thead><tbody>${filas}
      <tr class="prow"><th class="rc">% aciertos</th>${pRow}<td></td></tr></tbody></table></div>
      <p class="nota-pie">Columnas: los dos últimos dígitos del código del ítem (${esc(its[0] ? its[0].c.slice(0, -2) : "")}01, ${esc(its[0] ? its[0].c.slice(0, -2) : "")}02...). Pase el cursor sobre una celda para ver el código completo, sus aciertos y su discriminación.</p>`;
  }

  function tablaComp(x) {
    return `<div class="tbl-wrap"><table class="res"><thead><tr><th>Competencia</th><th>Tipo</th><th class="n">Ítems</th><th class="n">Promedio</th><th>Distribución por nivel</th><th class="n">% en S o SO</th><th>Dictamen</th></tr></thead><tbody>` +
      x.competencias.map(k => `<tr><td class="ind" data-tip="${esc(k.texto || "")}">${k.cra} <span class="per">(${k.plan})</span> ${k.items < 6 ? '<span class="ref" data-tip="Evaluada con menos de seis ítems: un acierto o un error cambia mucho el logro; el resultado es referencial.">referencial</span>' : ""}</td>
        <td class="tipo">${k.tipo}</td><td class="n">${k.items}</td><td class="n">${pct(k.promedio)}</td><td>${stack(k.pct, "sm", k.cra)}</td>
        <td class="n"><b>${pct(k.indicador)}</b></td><td>${estadoMeta(k.cumple)}</td></tr>`).join("") +
      `</tbody></table></div><p class="nota-pie">CE: competencia específica. CG: competencia genérica. Entre paréntesis, el código del mapeo de la carrera. Pase el cursor sobre una competencia para ver su enunciado.</p>`;
  }

  // ------------------------------------------------------------ competencias y metas
  function vComp() {
    const t = st.test;
    if (st.car) {
      const c = carrera(st.car), x = T(c);
      const barras = x.competencias.map(k => `<div class="hrow" data-tip="${esc(`<div class="tt">${k.cra} (${k.tipo})</div><div class="r"><b>${pct(k.indicador)}</b>&nbsp;<span>en Satisfactorio o Sobresaliente</span></div><div class="nota">${esc(k.texto || "")}</div>`)}">
        <span class="hl">${k.cra} <small>${k.tipo} | ${k.items} ${k.items === 1 ? "ítem" : "ítems"}</small></span><span class="hv">${pct(k.indicador)} ${estadoMeta(k.cumple)}</span>
        <span class="ht"><span class="hf" style="width:${k.indicador}%;background:${k.cumple ? "var(--az-3)" : "var(--mal)"}"></span><span class="hg meta" style="left:${META}%"></span></span></div>`).join("");
      const sol = x.competencias.filter(k => k.tipo === "CG").map(k => `${k.cra}: ítems de ${k.vinculo.length ? k.vinculo.join(", ") : "ninguna CE (ítems propios)"}`).join(" | ");
      return vhead("comp", `Competencias y metas - ${esc(nomCar(c))} - ${t}`, "Indicador de la meta por competencia: % de estudiantes en Satisfactorio o Sobresaliente.") +
        panel("Indicador de la meta por competencia", `<div class="hb">${barras}</div>`, "La línea vertical marca la meta del 70%. En naranja, competencias con alerta académica.", t) +
        panel("Relación entre competencias genéricas y específicas", `<p style="font-size:12.5px;color:var(--ink2)">${esc(sol)}</p>`, "Cuando una CG comparte todos sus ítems con una sola CE, su resultado repite el de esa CE y no es evidencia independiente.") +
        panel("Detalle por competencia", tablaComp(x), "", t);
    }
    const fl = [];
    D.carreras.forEach(c => T(c).competencias.forEach(k => { if (!k.cumple) fl.push([c, k]); }));
    const tabla = fl.length ? `<div class="tbl-wrap"><table class="res"><thead><tr><th>Carrera</th><th>Competencia</th><th>Tipo</th><th class="n">Ítems</th><th class="n">Promedio de logro</th><th class="n">% en S o SO</th><th>Distribución</th></tr></thead><tbody>` +
      fl.map(([c, k]) => `<tr data-car="${c.clave}"><td class="ind">${esc(nomCar(c))}</td><td data-tip="${esc(k.texto || "")}">${k.cra} ${k.items < 6 ? '<span class="ref">referencial</span>' : ""}</td><td class="tipo">${k.tipo}</td><td class="n">${k.items}</td><td class="n">${pct(k.promedio)}</td><td class="n"><b>${pct(k.indicador)}</b></td><td>${stack(k.pct, "sm", k.cra)}</td></tr>`).join("") +
      "</tbody></table></div>" : '<div class="empty"><b>Sin alertas</b>Todas las competencias alcanzan la meta en este test.</div>';
    return vhead("comp", `Competencias y metas - ${t}`, "Competencias con dictamen Meta no alcanzada en las seis carreras. Elija una carrera para ver todas sus competencias.") +
      panel(`Competencias con alerta académica (${fl.length})`, tabla, "Menos del 70% de los estudiantes en Satisfactorio o Sobresaliente. Pulse una fila para ver la carrera.", t);
  }

  // ------------------------------------------------------------ calidad del instrumento
  function vItems() {
    const t = st.test;
    if (!st.car) {
      const fl = D.carreras.map(c => {
        const x = T(c);
        return `<tr data-car="${c.clave}"><td class="ind">${esc(nomCar(c))}</td><td class="n">${x.k}</td><td class="n">${f2(x.kr20)} ${x.kr20 < .7 ? '<span class="estado seg">bajo</span>' : ""}</td><td class="n">${x.p_mayor_090}</td><td class="n">${x.r_bajo}</td><td class="n">${x.r_negativo.length}</td><td class="n">${x.items_menor_50.length}</td><td class="n">${x.puntaje_max} (${pct(x.pct_puntaje_max)})</td></tr>`;
      }).join("");
      return vhead("items", `Calidad del instrumento - ${t}`, "Indicadores del análisis de ítems por carrera. Elija una carrera para ver cada ítem.") +
        panel("Indicadores de calidad por carrera", `<div class="tbl-wrap"><table class="res"><thead><tr><th>Carrera</th><th class="n">Ítems</th><th class="n">KR-20</th><th class="n">p > 0,90</th><th class="n">r < 0,20 o NC</th><th class="n">r negativo</th><th class="n">&lt; 50% aciertos</th><th class="n">Puntaje máximo</th></tr></thead><tbody>${fl}</tbody></table></div>`,
          "p: proporción de aciertos (referencia 0,20 a 0,90). r: discriminación punto-biserial corregida (valor de referencia ≥ 0,20; negativa = posible clave errónea). KR-20: consistencia interna (valor de referencia ≥ 0,70). NC: no calculable (todos acertaron).", t);
    }
    const c = carrera(st.car), x = T(c);
    return vhead("items", `Calidad del instrumento - ${esc(nomCar(c))} - ${t}`, `${x.k} ítems | KR-20 = ${f2(x.kr20)}`) +
      panel("Dificultad y discriminación de cada ítem", dispersion(x), "Cada punto es un ítem. La zona sombreada cumple los dos criterios (p entre 0,20 y 0,90 y r ≥ 0,20). Los ítems que acertaron todos (r no calculable) se dibujan sobre el eje.", t) +
      panel("Detalle de ítems", tablaItems(x), "Ordenados por porcentaje de aciertos, de menor a mayor.", t);
  }

  function dispersion(x) {
    const W = 720, H = 330, m = { l: 52, r: 16, t: 14, b: 44 };
    const rs = x.items.map(i => i.r).filter(r => r != null);
    const rmin = Math.min(-0.2, Math.floor(Math.min(...rs, 0) * 10) / 10), rmax = Math.max(0.8, Math.ceil(Math.max(...rs) * 10) / 10);
    const X = p => m.l + (p * (W - m.l - m.r)), Y = r => m.t + (rmax - r) / (rmax - rmin) * (H - m.t - m.b);
    let s = `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Dispersión de dificultad y discriminación de los ítems">`;
    s += `<rect class="zona" x="${X(.2)}" y="${Y(rmax)}" width="${X(.9) - X(.2)}" height="${Y(.2) - Y(rmax)}"/>`;
    s += '<g class="grid">';
    for (let p = 0; p <= 1.0001; p += .1) s += `<line x1="${X(p)}" x2="${X(p)}" y1="${m.t}" y2="${H - m.b}"/>`;
    for (let r = Math.ceil(rmin * 5 - 1e-9) / 5; r <= rmax + 1e-9; r += .2) s += `<line x1="${m.l}" x2="${W - m.r}" y1="${Y(r)}" y2="${Y(r)}"/>`;
    s += "</g>";
    s += `<line class="ref-l" x1="${m.l}" x2="${W - m.r}" y1="${Y(0)}" y2="${Y(0)}"/>`;
    s += '<g class="ax">';
    for (let p = 0; p <= 1.0001; p += .2) s += `<text x="${X(p)}" y="${H - m.b + 16}" text-anchor="middle">${p.toFixed(1).replace(".", ",")}</text>`;
    for (let r = Math.ceil(rmin * 5 - 1e-9) / 5; r <= rmax + 1e-9; r += .2) s += `<text x="${m.l - 8}" y="${Y(r) + 4}" text-anchor="end">${(Math.round(r * 10) / 10).toFixed(1).replace(".", ",")}</text>`;
    s += `</g><text class="ax-t" x="${(m.l + W - m.r) / 2}" y="${H - 6}" text-anchor="middle">Dificultad (p = proporción de aciertos)</text>`;
    s += `<text class="ax-t" transform="translate(14 ${(m.t + H - m.b) / 2}) rotate(-90)" text-anchor="middle">Discriminación (r)</text>`;
    x.items.forEach(i => {
      const r = i.r == null ? 0 : i.r;
      const col = i.r == null ? "var(--ink4)" : i.r < 0 ? "var(--mal)" : (i.r < .2 || i.p > .9 || i.p < .2) ? "var(--na-5)" : "var(--az-3)";
      const tip = `<div class="tt">${esc(i.c)}</div><div class="r"><span>Aciertos</span> <b>${pct(i.p * 100)}</b></div><div class="r"><span>Discriminación</span> <b>${i.r == null ? "no calculable" : f2(i.r)}</b></div><div class="nota">${esc([...i.ce, ...i.cg].join(" / "))}</div>`;
      s += `<circle class="pt" cx="${X(i.p)}" cy="${Y(r)}" r="6" fill="${col}" data-tip="${esc(tip)}"/>`;
    });
    s += "</svg>";
    return `<div class="legend"><span><i class="box" style="background:var(--az-3)"></i>Cumple los criterios</span><span><i class="box" style="background:var(--na-5)"></i>Muy fácil o difícil, o r &lt; 0,20</span><span><i class="box" style="background:var(--mal)"></i>Discriminación negativa</span><span><i class="box" style="background:var(--ink4)"></i>No calculable</span></div>` + s;
  }

  function tablaItems(x) {
    const it = [...x.items].sort((a, b) => a.p - b.p);
    return `<div class="tbl-wrap"><table class="res"><thead><tr><th>Ítem</th><th>Competencias (CE / CG)</th><th class="n">% aciertos</th><th class="n">r</th><th class="n">Distractores por revisar</th><th>Observación</th></tr></thead><tbody>` +
      it.map(i => {
        const fl = [];
        if (i.p < .5) fl.push('<span class="flag f-bajo">menos del 50% de aciertos</span>');
        if (i.p > .9) fl.push('<span class="flag f-facil">muy fácil (p > 0,90)</span>');
        if (i.r != null && i.r < 0) fl.push('<span class="flag f-neg">r negativo: revisar clave</span>');
        else if (i.r == null) fl.push('<span class="flag f-facil">r no calculable</span>');
        else if (i.r < .2) fl.push('<span class="flag f-disc">discriminación baja</span>');
        return `<tr><td class="ind">${esc(i.c)}</td><td>${esc(i.ce.join(", "))}${i.cg.length ? " / " + esc(i.cg.join(", ")) : ""}</td><td class="n">${pct(i.p * 100)}</td><td class="n">${i.r == null ? "NC" : f2(i.r)}</td><td class="n">${i.d}</td><td>${fl.join("")}</td></tr>`;
      }).join("") + "</tbody></table></div>";
  }

  // ------------------------------------------------------------ condiciones de aplicación
  function vApl() {
    const filas = [];
    D.carreras.forEach(c => ["TA1", "TA2"].forEach(t => {
      const x = T(c, t);
      const ses = x.sesiones.filter(s => s.n > 1).map(s => `${s.ini}–${s.fin} (${s.n})`).join(", ");
      filas.push(`<tr class="${st.car === c.clave ? "hl" : ""}"><td class="ind">${esc(nomCar(c))}</td><td>${t}</td><td>${x.sesiones[0].dia}</td><td>${ses}</td><td class="n">${x.intentos === 1 ? "1" : "Ilimitados"}</td><td class="n">${x.multi_intento}</td><td class="n">${f1(x.promedio_duracion)} / ${f1(x.mediana_duracion)}</td><td class="n">${x.omitidas} (${x.est_con_omitidas} est.)</td></tr>`);
    }));
    return vhead("apl", "Condiciones de aplicación", "Fechas y sesiones reales (primer y último intento registrado en Moodle), intentos, duración y preguntas sin responder.") +
      panel("Aplicación por carrera y test", `<div class="tbl-wrap"><table class="res"><thead><tr><th>Carrera</th><th>Test</th><th>Fecha</th><th>Sesiones (estudiantes)</th><th class="n">Intentos</th><th class="n">Más de 1 intento</th><th class="n">Duración promedio / mediana (min)</th><th class="n">Sin responder</th></tr></thead><tbody>${filas.join("")}</tbody></table></div>`,
        "Sesiones: hora de inicio del primer intento y de fin del último, con el número de estudiantes. Todas las carreras configuraron un tiempo máximo de 90 minutos por intento. Se considera el primer intento (excepción: un estudiante de Economía presencial en el TA1, cuyo primer intento quedó sin respuestas; se consideró el segundo); la pregunta sin responder se procesa como incorrecta.") +
      lectura([
        "Tres carreras presenciales aplicaron cada test en varias sesiones por jornada con la misma forma, y Economía en línea mantuvo el test abierto durante varias horas (6 en el TA1 y 16 en el TA2); en Turismo en línea, Moodle mantuvo el test disponible hasta el 30 de noviembre, aunque todos los estudiantes rindieron su primer intento en la sesión programada. Ambas situaciones aumentan el riesgo de que los ítems circulen antes de rendirlos, aunque los datos no permiten confirmarlo.",
        "Los estudiantes emplearon en promedio de 20,7 a 34,3 minutos, con medianas de 17,9 a 36,2 minutos, de los 90 minutos disponibles por intento.",
        "Solo Administración de Empresas configuró un único intento; ninguna carrera configuró las preguntas como de respuesta obligatoria.",
      ]);
  }

  // ------------------------------------------------------------ metodología
  function vMet() {
    const esc4 = [["Insuficiente (I)", "0% – 49%", "e-i", "var(--lv-i)"], ["En desarrollo (ED)", "50% – 69%", "e-ed", "var(--lv-ed)"], ["Satisfactorio (S)", "70% – 89%", "e-s", "var(--lv-s)"], ["Sobresaliente (SO)", "90% – 100%", "e-so", "var(--lv-so)"]];
    return vhead("met", "Metodología", "Cómo se calculan los indicadores de este dashboard.") +
      panel("Escala de niveles de desempeño", `<div class="escala">${esc4.map(e => `<div class="${e[2]}" style="background:${e[3]}"><b>${e[0]}</b><span>${e[1]}</span></div>`).join("")}</div>`) +
      panel("Indicadores", `<div class="tbl-wrap"><table class="res"><tbody>
        <tr><td class="ind">% de logro por competencia</td><td>Aciertos ÷ ítems de la competencia × 100 (por estudiante).</td></tr>
        <tr><td class="ind">% global del estudiante</td><td>Promedio de sus competencias específicas (CE); las genéricas (CG) se informan por separado.</td></tr>
        <tr><td class="ind">Promedio global de cohorte</td><td>Promedio del % global de los estudiantes evaluados.</td></tr>
        <tr><td class="ind">Meta de la competencia</td><td>Al menos el 70% de los estudiantes en Satisfactorio o Sobresaliente (Plan de Evaluación de Competencias de cada carrera). Si no se alcanza: Meta no alcanzada (alerta académica).</td></tr>
        <tr><td class="ind">Cobertura</td><td>Evaluados ÷ habilitados × 100. Habilitados: estudiantes regulares de cuarto (TA1) o séptimo nivel (TA2) según el SGA.</td></tr>
        <tr><td class="ind">Calidad de los ítems</td><td>Dificultad p (0,20 a 0,90), discriminación r punto-biserial corregida (≥ 0,20), consistencia interna KR-20 (≥ 0,70).</td></tr>
      </tbody></table></div>`) +
      panel("Criterios de procesamiento", `<ul style="font-size:13px;color:var(--ink2);padding-left:18px;line-height:1.6">
        <li>Se considera el primer intento de cada estudiante; la única excepción es un estudiante de Economía presencial en el TA1, cuyo primer intento quedó sin respuestas (se usó el segundo).</li>
        <li>La pregunta sin respuesta se procesa como incorrecta; cada ítem vale un punto.</li>
        <li>No se anularon ítems. Se corrigió una clave: ECOP0218 de Economía presencial (TA2), de B (errónea en Moodle) a D.</li><li>Las competencias con menos de seis ítems tienen dictamen referencial: orienta, pero no permite una conclusión firme.</li>
        <li>Cada carrera evaluó sus propias competencias con su propio banco de ítems: los resultados por competencia no se comparan entre carreras.</li>
        <li>El TA1 y el TA2 se aplicaron a cohortes distintas: cada test se interpreta de manera independiente.</li>
        <li>Este dashboard contiene solo datos agregados por carrera, competencia e ítem; no contiene información de personas.</li></ul>`) +
      `<p class="nota-pie">Datos procesados por la Dirección de Innovación de Procesos Académicos. Actualizado: ${esc(D.generado)}.</p>`;
  }

  initFiltros();
  leerHash();
  window.addEventListener("hashchange", () => { leerHash(); render(); });
  render();
})();
