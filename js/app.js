/* Dashboard del Test de Aprendizaje - FACSECYD - UNEMI
   Datos: window.TA_DATA (data/ta-data.js, generado por scripts/exportar_dashboard.py; solo agregados).
   Diseño: componentes de css/tablero.css (dashboards académicos DIPA) + css/ta.css. */
(function () {
  "use strict";
  // Periodos: 2S 2026 (window.TA_DATA) y 1S 2026, primera aplicación con su propia metodología (window.TA_DATA_1S)
  const D2 = window.TA_DATA, D1 = window.TA_DATA_1S;
  let D = D2;
  const ES1 = () => D === D1;
  const BASE = () => ES1() ? "matriculados" : "habilitados";
  const NOM_CG = () => ES1() ? "transversales" : "genéricas";
  const NIV = ["Insuficiente", "En desarrollo", "Satisfactorio", "Sobresaliente"];
  const NIV_C = { "Insuficiente": "var(--lv-i)", "En desarrollo": "var(--lv-ed)", "Satisfactorio": "var(--lv-s)", "Sobresaliente": "var(--lv-so)" };
  const NIV_S = { "Insuficiente": "I", "En desarrollo": "ED", "Satisfactorio": "S", "Sobresaliente": "SO" };
  const META = 70;
  const st = { vista: "general", car: "", test: "TA1", per: "2S" };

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
    hist: '<svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/><path d="M12 7v5l3 2"/></svg>',
    chart: '<svg viewBox="0 0 24 24"><path d="M3 21h18"/><rect x="5" y="11" width="3" height="7"/><rect x="11" y="6" width="3" height="12"/><rect x="17" y="14" width="3" height="4"/></svg>',
  };
  const VISTAS = [
    { id: "general", n: "", t: "Vista general", i: "general" },
    { id: "carrera", n: "1", t: "Resultados por carrera", i: "carrera" },
    { id: "comp", n: "2", t: "Competencias y metas", i: "comp" },
    { id: "items", n: "3", t: "Calidad del instrumento", i: "items" },
    { id: "apl", n: "4", t: "Condiciones de aplicación", i: "apl" },
    { id: "hist", n: "5", t: "Comparación con el 1S 2026", i: "hist" },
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
  const vhead = (icon, titulo, sub) => `<div class="vhead"><span class="ic">${ico[icon]}</span><div><h2>${titulo}</h2>${sub ? `<p>${sub}</p>` : ""}</div></div>`;
  const lectura = items => `<div class="lectura"><h3>${ico.idea} Lectura de los resultados</h3><ul>${items.map(i => `<li>${i}</li>`).join("")}</ul></div>`;

  // ------------------------------------------------------------ filtros y navegación
  function initFiltros() {
    const fc = $("#fCarrera"), ft = $("#fTest"), fp = $("#fPeriodo");
    fc.innerHTML = '<option value="">Todas las carreras</option>' + D.carreras.map(c => `<option value="${c.clave}">${esc(nomCar(c))}</option>`).join("");
    ft.innerHTML = '<option value="TA1">TA1 (cuarto nivel)</option><option value="TA2">TA2 (séptimo nivel)</option>';
    fp.innerHTML = `<option value="2S">${esc(D2.periodo)}</option>` + (D1 ? `<option value="1S">${esc(D1.periodo)}</option>` : "");
    fp.disabled = !D1;
    fp.addEventListener("change", () => { st.per = fp.value; render(); });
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
    st.per = h.get("per") === "1S" && D1 ? "1S" : "2S";
  }

  function render() {
    D = st.per === "1S" && D1 ? D1 : D2;
    const nh = `vista=${st.vista}${st.car ? "&car=" + st.car : ""}&test=${st.test}${st.per === "1S" ? "&per=1S" : ""}`;
    if (location.hash.slice(1) !== nh) history.replaceState(null, "", "#" + nh);
    $("#fCarrera").value = st.car; $("#fTest").value = st.test; $("#fPeriodo").value = st.per;
    $("#fuente").textContent = ES1()
      ? "Fuente: plataforma Moodle institucional (primer intento de cada estudiante) y estudiantes matriculados en las aulas virtuales del test, periodo académico 1S 2026 (abril-agosto 2026, primera aplicación)."
      : "Fuente: plataforma Moodle institucional (primer intento de cada estudiante) y Sistema de Gestión Académica (estudiantes habilitados), periodo académico 2S 2026; para la comparación, base de datos de la primera aplicación (1S 2026).";
    document.querySelectorAll("#nav button").forEach(b => b.classList.toggle("on", b.dataset.v === st.vista));
    $("#tip").classList.remove("on");
    const v = { general: vGeneral, carrera: vCarrera, comp: vComp, items: vItems, apl: vApl, hist: vHist, met: vMet }[st.vista];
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
      ES1() ? `${t === "TA1" ? "Test de Aprendizaje 1 (resultados de aprendizaje de primero a tercer nivel)" : "Test de Aprendizaje 2 (resultados de aprendizaje de cuarto a sexto nivel)"}. Periodo ${D.periodo}: abril-agosto 2026, primera aplicación.`
      : `${t === "TA1" ? "Test de Aprendizaje 1: estudiantes de cuarto nivel (resultados de aprendizaje de primero a tercer nivel)" : "Test de Aprendizaje 2: estudiantes de séptimo nivel (resultados de aprendizaje de cuarto a sexto nivel)"}. Periodo ${D.periodo}.`);
    if (ES1()) h += `<div class="aviso-prov"><b>Periodo 1S 2026</b><span>Resultados de la primera aplicación con la metodología de sus informes: el % global de cada estudiante es el promedio de todas sus competencias (específicas y transversales) y la cobertura se calcula sobre los estudiantes matriculados en el aula virtual del test. Ver Metodología.</span></div>`;
    h += `<div class="aviso-info"><b>Cómo leer</b><span>Cada carrera evaluó sus propias competencias con su propio banco de ítems: las carreras se comparan solo en sus indicadores globales y en el cumplimiento de sus metas, no competencia por competencia. Pulse una carrera para ver su detalle.</span></div>`;
    h += `<div class="kpis k4">
      ${kpi("Estudiantes evaluados", E.toLocaleString("es-EC"), `de <b>${H.toLocaleString("es-EC")}</b> ${BASE()}`, "users", ES1() ? "Estudiantes que rindieron el test frente a los estudiantes matriculados en el aula virtual del test." : "Estudiantes que rindieron el test (primer intento) frente a los estudiantes regulares habilitados en el SGA.")}
      ${kpi("Cobertura de la Facultad", pct(E / H * 100), `${H - E} ${BASE()} no rindieron`, "chart", `Evaluados ÷ ${BASE()} × 100, sumando las seis carreras.`)}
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
      ${panel("Promedio global de cohorte por carrera", `<div class="hb">${barras}</div>`, `Promedio del % global de los estudiantes (promedio de sus competencias ${ES1() ? "específicas y transversales" : "específicas"}). La línea naranja marca el 70% (inicio de Satisfactorio).`, t)}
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
      ${panel("Competencias que alcanzan la meta", `<div class="tbl-wrap"><table class="res"><thead><tr><th>Carrera</th><th class="n">Específicas</th><th class="n">${ES1() ? "Transversales" : "Genéricas"}</th><th class="n">Total</th><th class="n">% cumplimiento</th></tr></thead><tbody>${filasMeta}</tbody></table></div>`, "Competencias con 70% o más de estudiantes en Satisfactorio o Sobresaliente.", t)}
      ${panel("Cobertura por carrera", `<div class="hb">${cob}</div>`, `Evaluados ÷ ${BASE()} × 100.`, t)}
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
    let h = vhead("carrera", `${esc(nomCar(c))} - ${t}`, `${x.k} ítems | ${x.competencias.filter(k => k.tipo === "CE").length} competencias específicas y ${x.competencias.filter(k => k.tipo === "CG").length} ${NOM_CG()} | periodo ${D.periodo}`);
    if (x.evaluados < 30) h += `<div class="aviso-prov"><b>Cohorte pequeña</b><span>Con ${x.evaluados} evaluados, un solo estudiante cambia de forma apreciable los porcentajes: interprete los resultados con cautela.</span></div>`;
    h += `<div class="kpis k5">
      ${kpi("Evaluados", x.evaluados, `de <b>${x.habilitados}</b> ${BASE()}`, "users")}
      ${kpi("Cobertura", pct(x.cobertura), `${x.habilitados - x.evaluados} no rindieron`, "chart")}
      ${kpi("Promedio global", pct(x.promedio), estadoNivel(x.nivel), "target", "Promedio del % global de los estudiantes; el % global es el promedio de sus competencias específicas.")}
      ${kpi("Competencias en la meta", `${x.meta.total_cumple}<small> de ${x.meta.total_eval}</small>`, x.meta.total_cumple === x.meta.total_eval ? estadoMeta(true) : `${x.meta.total_eval - x.meta.total_cumple} con alerta`, "comp")}
      ${kpi("Consistencia interna (KR-20)", f2(x.kr20), x.kr20 == null ? '<span class="estado seg">no calculable (todos con el puntaje máximo)</span>' : x.kr20 >= .7 ? '<span class="estado ok">≥ 0,70</span>' : '<span class="estado seg">menor que 0,70</span>', "items", "Kuder-Richardson 20. Valor de referencia: 0,70 o más.")}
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
        <header><span class="cod">${k.cra}</span><span class="plan">${esc(k.plan)}</span><span class="tipo-chip ${k.tipo === "CE" ? "ce" : "cg"}">${k.tipo === "CE" ? "Específica" : ES1() ? "Transversal" : "Genérica"}</span>${estadoMeta(k.cumple)}</header>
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
        panel(`Relación entre competencias ${NOM_CG()} y específicas`, `<p style="font-size:12.5px;color:var(--ink2)">${esc(sol)}</p>`, "Cuando una CG comparte todos sus ítems con una sola CE, su resultado repite el de esa CE y no es evidencia independiente.") +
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
      filas.push(`<tr class="${st.car === c.clave ? "hl" : ""}"><td class="ind">${esc(nomCar(c))}</td><td>${t}</td><td>${x.sesiones[0].dia}</td><td>${ses}</td><td class="n">${x.intentos == null ? "—" : x.intentos === 1 ? "1" : "Ilimitados"}</td><td class="n">${x.multi_intento == null ? "—" : x.multi_intento}</td><td class="n">${f1(x.promedio_duracion)} / ${f1(x.mediana_duracion)}</td><td class="n">${x.omitidas} (${x.est_con_omitidas} est.)</td></tr>`);
    }));
    if (ES1()) {
      const durs = D.carreras.flatMap(c => ["TA1", "TA2"].map(t => T(c, t)));
      const pr = durs.map(x => x.promedio_duracion), me = durs.map(x => x.mediana_duracion);
      return vhead("apl", "Condiciones de aplicación - 1S 2026", "Fechas y sesiones reales (primer y último intento registrado en Moodle), duración y preguntas sin responder de la primera aplicación.") +
        panel("Aplicación por carrera y test", `<div class="tbl-wrap"><table class="res"><thead><tr><th>Carrera</th><th>Test</th><th>Fecha</th><th>Sesiones (estudiantes)</th><th class="n">Intentos</th><th class="n">Más de 1 intento</th><th class="n">Duración promedio / mediana (min)</th><th class="n">Sin responder</th></tr></thead><tbody>${filas.join("")}</tbody></table></div>`,
          "Sesiones: hora de inicio del primer intento y de fin del último, con el número de estudiantes. La base de datos de la primera aplicación registra solo el primer intento de cada estudiante: no informa los intentos permitidos ni cuántos estudiantes rindieron más de uno (—). La pregunta sin responder se procesa como incorrecta.") +
        lectura([
          "Administración de Empresas, Contabilidad y Auditoría y Economía presencial aplicaron cada test en varias sesiones el mismo día (por jornadas), con la misma forma del test; Economía en línea, Turismo en línea y Turismo presencial lo aplicaron en una sola sesión (en algunos casos, 1 a 3 estudiantes rindieron después).",
          `Los estudiantes emplearon en promedio de ${f1(Math.min(...pr))} a ${f1(Math.max(...pr))} minutos, con medianas de ${f1(Math.min(...me))} a ${f1(Math.max(...me))} minutos.`,
          "En Turismo presencial, los 60 evaluados del TA1 obtuvieron 100% con una mediana de 15,6 minutos: el test no permitió diferenciar niveles de logro.",
        ]);
    }
    return vhead("apl", "Condiciones de aplicación", "Fechas y sesiones reales (primer y último intento registrado en Moodle), intentos, duración y preguntas sin responder.") +
      panel("Aplicación por carrera y test", `<div class="tbl-wrap"><table class="res"><thead><tr><th>Carrera</th><th>Test</th><th>Fecha</th><th>Sesiones (estudiantes)</th><th class="n">Intentos</th><th class="n">Más de 1 intento</th><th class="n">Duración promedio / mediana (min)</th><th class="n">Sin responder</th></tr></thead><tbody>${filas.join("")}</tbody></table></div>`,
        "Sesiones: hora de inicio del primer intento y de fin del último, con el número de estudiantes. Todas las carreras configuraron un tiempo máximo de 90 minutos por intento. Se considera el primer intento (excepción: un estudiante de Economía presencial en el TA1, cuyo primer intento quedó sin respuestas; se consideró el segundo); la pregunta sin responder se procesa como incorrecta.") +
      lectura([
        "Tres carreras presenciales aplicaron cada test en varias sesiones por jornada con la misma forma, y Economía en línea mantuvo el test abierto durante varias horas (6 en el TA1 y 16 en el TA2); en Turismo en línea, Moodle mantuvo el test disponible hasta el 30 de noviembre, aunque todos los estudiantes rindieron su primer intento en la sesión programada. Ambas situaciones aumentan el riesgo de que los ítems circulen antes de rendirlos, aunque los datos no permiten confirmarlo.",
        "Los estudiantes emplearon en promedio de 20,7 a 34,3 minutos, con medianas de 17,9 a 36,2 minutos, de los 90 minutos disponibles por intento.",
        "Solo Administración de Empresas configuró un único intento; ninguna carrera configuró las preguntas como de respuesta obligatoria.",
      ]);
  }

  // ------------------------------------------------------------ comparación con la primera aplicación (1S 2026)
  const P1 = "1.ª aplicación (1S 2026)", P2 = "2.ª aplicación (2S 2026)";
  const trend = (d, fav = true, suf = "", dec = 1) => {
    if (d == null) return "";
    const k = 10 ** dec, r = Math.round(d * k) / k, cls = r === 0 ? "neu" : (r > 0) === fav ? "fav" : "desf";
    return `<span class="trend ${cls}">${r > 0 ? "▲ +" : r < 0 ? "▼ " : "= "}${(Math.abs(r) === 0 ? 0 : r).toFixed(dec).replace(".", ",")}${suf}</span>`;
  };
  // fila "antes → ahora" sobre una escala 0-100
  function dbRow(lbl, a, b, extra = "", meta = false, attrs = "") {
    const lo = a == null ? b : Math.min(a, b), hi = a == null ? b : Math.max(a, b);
    const tip = `<div class="tt">${esc(lbl.replace(/<[^>]+>/g, ""))}</div><div class="r"><i style="border-color:var(--na-2)"></i><span>${P1}</span> <b>${a == null ? "no evaluada" : pct(a)}</b></div><div class="r"><i style="border-color:var(--az-1)"></i><span>${P2}</span> <b>${pct(b)}</b></div>`;
    return `<div class="hrow db" ${attrs} data-tip="${esc(tip)}"><span class="hl">${lbl}</span><span class="hv">${a == null ? "—" : pct(a)} → ${pct(b)} ${a == null ? '<span class="trend neu">nueva</span>' : trend(b - a)}${extra}</span>
      <span class="ht">${meta ? `<span class="hg meta" style="left:${META}%"></span>` : ""}<span class="seg" style="left:${lo}%;width:${hi - lo}%"></span>${a == null ? "" : `<span class="m1" style="left:${a}%"></span>`}<span class="m2" style="left:${b}%"></span></span></div>`;
  }
  const leyendaDb = `<div class="legend"><span><i class="dot m1"></i>${P1}</span><span><i class="dot m2"></i>${P2}</span></div>`;
  const HIST_TXT = {
    ADM: ["En el TA1 el promedio global subió de 70,7% a 84,0% y las competencias específicas que alcanzan la meta pasaron de ninguna a tres de cuatro; C/RA2 pasó de 26,2% a 75,0% de estudiantes en Satisfactorio o Sobresaliente.",
      "La mejora coincide con más estudiantes con el puntaje máximo (de 0,4% a 35,7% en el TA1) y con un alza de 23,5 puntos porcentuales en los 8 ítems repetidos del TA1, que ahora tienen más aciertos que los ítems nuevos (89,5% frente a 81,2%).",
      "C/RA1 es la única competencia específica que no alcanzó la meta en ninguna de las cuatro mediciones (TA1 y TA2 de las dos aplicaciones).",
      "Siete de los 11 ítems repetidos se mapearon a otra competencia específica: conviene confirmar el mapeo."],
    TURP: ["En el TA1 de la 1.ª aplicación los 60 evaluados obtuvieron 100%: ese test no diferenciaba niveles de logro. El TA1 actual, con ítems nuevos, sí lo hace (KR-20 de 0,88); su promedio de 91,2% no indica un retroceso.",
      "En el TA2, que repite 21 de sus 24 ítems, el promedio subió de 81,8% a 89,8% y las competencias específicas en la meta pasaron de una a tres; C/RA4 queda por debajo de la meta en las dos aplicaciones.",
      "Con 17 y 9 evaluados en esta aplicación, un solo estudiante cambia de forma apreciable los porcentajes."],
    TURL: ["Los resultados son prácticamente iguales: en el TA1, 96,0% en las dos aplicaciones; en el TA2, de 97,1% a 99,6%.",
      "El efecto techo se acentuó en el TA2: 82,6% de estudiantes con el puntaje máximo (65,3% antes) y KR-20 de 0,31 (0,85 antes); ese test ya no diferencia niveles de logro.",
      "Los ítems repetidos mantienen sus aciertos, porque ya eran respondidos correctamente por casi todos los estudiantes."],
    ECOL: ["En el TA1 el promedio subió de 85,5% a 93,8% y pasó de Satisfactorio a Sobresaliente; en el TA2, de 94,6% a 96,7%.",
      "La mejora del TA1 coincide con más efecto techo (49,4% de estudiantes con el puntaje máximo, frente a 16,9%) y con la reutilización de 12 de sus 24 ítems, cuyos aciertos subieron de 84,7% a 94,9%.",
      "En la 1.ª aplicación cada test tenía 20 ítems y evaluaba dos competencias específicas; en esta, 24 ítems y las cuatro."],
    ECOP: ["Los dos test repiten sus 30 ítems de la 1.ª aplicación. El promedio subió de 64,2% a 89,9% en el TA1 y de 66,5% a 87,0% en el TA2: de En desarrollo a Satisfactorio.",
      "Al mismo tiempo, la mediana de duración bajó a la mitad (de 49,7 a 25,5 minutos en el TA1 y a 25,4 en el TA2) y los ítems con más del 90% de aciertos pasaron de 2 a 15 (TA1) y de 1 a 14 (TA2). Una mejora de esta magnitud, con los mismos ítems y en cohortes distintas, es poco habitual, y con los datos disponibles no es posible determinar su causa: puede reflejar una mejor preparación de los estudiantes, pero también que los ítems se hayan conocido antes de esta aplicación.",
      "C/RA2 del TA1 pasó de 12,5% a 86,5% de estudiantes en Satisfactorio o Sobresaliente con los mismos ítems."],
    CONTA: ["Los test repiten 17 de 18 ítems (TA1) y los 24 ítems (TA2) de la 1.ª aplicación, y los resultados casi no cambiaron: de 60,9% a 62,3% en el TA1 y de 72,7% a 75,2% en el TA2.",
      "En el TA1 ninguna competencia específica alcanza la meta en las dos aplicaciones; en el TA2, C/RA3 pasó a alcanzarla (de 46,5% a 75,7%).",
      "A diferencia de Economía presencial, la reutilización de los ítems no se tradujo en resultados más altos."],
  };

  function vHist() {
    const t = st.test, cs = D2.carreras;
    const aviso = `<div class="aviso-info"><b>Cómo leer</b><span>Se comparan dos aplicaciones con cohortes distintas y con test que cambiaron en parte. Los indicadores de la 1.ª aplicación se recalcularon desde su base de datos con los mismos criterios de este dashboard (pueden diferir de los informes de ese periodo, que promediaban también las competencias genéricas). Las diferencias describen el resultado de cada cohorte con su test: no son, por sí solas, evidencia de progreso o retroceso formativo.</span></div>`;
    if (!st.car) {
      const H = c => c.hist.tests[t];
      const suben = cs.filter(c => H(c).s2.promedio > H(c).s1.promedio).length;
      const ce1 = cs.reduce((a, c) => a + H(c).ce_cumple_1s, 0), ce1t = cs.reduce((a, c) => a + H(c).ce_1s, 0);
      const ce2 = cs.reduce((a, c) => a + H(c).ce_cumple, 0), ce2t = cs.reduce((a, c) => a + H(c).ce_eval, 0);
      const rep = cs.reduce((a, c) => a + H(c).rep.n, 0), kt = cs.reduce((a, c) => a + H(c).s2.k, 0);
      const techo = x => x.pct_puntaje_max >= 40;
      let h = vhead("hist", `Comparación con la primera aplicación - ${t}`, "") + aviso;
      h += `<div class="kpis k4">
        ${kpi("Carreras que suben su promedio", `${suben}<small> de 6</small>`, "promedio global de cohorte", "chart")}
        ${kpi("Competencias específicas en la meta", `${ce2}<small> de ${ce2t}</small>`, `1.ª aplicación: <b>${ce1} de ${ce1t}</b>`, "target", "Competencias específicas con 70% o más de estudiantes en Satisfactorio o Sobresaliente, sumando las seis carreras.")}
        ${kpi("Ítems repetidos de la 1.ª aplicación", `${rep}<small> de ${kt}</small>`, `${pct(rep / kt * 100)} de los ítems de este test`, "items", "Ítems con el mismo enunciado (o con cambios menores, según el informe de la carrera) que un ítem de la 1.ª aplicación.")}
        ${kpi("Carreras con efecto techo", `${cs.filter(c => techo(H(c).s2)).length}<small> de 6</small>`, `1.ª aplicación: <b>${cs.filter(c => techo(H(c).s1)).length} de 6</b>`, "alert", "40% o más de los evaluados con el puntaje máximo.")}
      </div>`;
      const prom = cs.map(c => dbRow(esc(nomCar(c)), H(c).s1.promedio, H(c).s2.promedio, "", false, `data-car="${c.clave}"`)).join("");
      const sso = cs.map(c => dbRow(esc(nomCar(c)), H(c).s1.s_so, H(c).s2.s_so, "", true, `data-car="${c.clave}"`)).join("");
      h += `<div class="grid2">
        ${panel("Promedio global de cohorte", leyendaDb + `<div class="hb">${prom}</div>`, "Círculo naranja: 1.ª aplicación; círculo azul: 2.ª aplicación. Pulse una carrera para ver su detalle.", t)}
        ${panel("Estudiantes en Satisfactorio o Sobresaliente", leyendaDb + `<div class="hb">${sso}</div>`, "Porcentaje de evaluados con % global de 70% o más. La línea vertical marca el 70%.", t)}
      </div>`;
      const fl = cs.map(c => {
        const x = H(c), a = x.s1, b = x.s2, r = x.rep;
        return `<tr data-car="${c.clave}"><td class="ind">${esc(nomCar(c))}</td><td class="n">${a.evaluados} → ${b.evaluados}</td>
          <td class="n">${pct(a.promedio)} → <b>${pct(b.promedio)}</b> ${trend(b.promedio - a.promedio)}</td>
          <td class="n">${x.ce_cumple_1s} de ${x.ce_1s} → <b>${x.ce_cumple} de ${x.ce_eval}</b></td>
          <td class="n">${pct(a.pct_puntaje_max)} → ${pct(b.pct_puntaje_max)}</td>
          <td class="n">${a.kr20 == null ? "NC" : f2(a.kr20)} → ${f2(b.kr20)}</td>
          <td class="n">${f1(a.mediana_duracion)} → ${f1(b.mediana_duracion)}</td>
          <td class="n"><b>${r.n}</b> de ${b.k}</td>
          <td class="n">${r.n ? `${pct(r.p1)} → ${pct(r.p2)} ${trend(r.p2 - r.p1)}` : "—"}</td>
          <td class="n">${r.nuevos == null ? "—" : pct(r.nuevos)}</td></tr>`;
      }).join("");
      h += panel("Indicadores de las dos aplicaciones por carrera", `<div class="tbl-wrap"><table class="res"><thead><tr><th>Carrera</th><th class="n">Evaluados</th><th class="n">Promedio global</th><th class="n">CE en la meta</th><th class="n">Puntaje máximo</th><th class="n">KR-20</th><th class="n">Duración (min)</th><th class="n">Repetidos</th><th class="n">Aciertos repetidos</th><th class="n">Aciertos nuevos</th></tr></thead><tbody>${fl}</tbody></table></div>`,
        "Cada celda: 1.ª aplicación → 2.ª aplicación. Duración: mediana del tiempo empleado. Repetidos: ítems de este test con el mismo enunciado que uno de la 1.ª aplicación. Aciertos: porcentaje promedio de aciertos de los ítems repetidos en cada aplicación y de los ítems nuevos en esta. NC: no calculable.", t);
      h += lectura([
        "<b>Economía presencial</b> repitió los 30 ítems de sus dos test y su promedio subió más de 20 puntos porcentuales (de En desarrollo a Satisfactorio), mientras la duración mediana bajó a la mitad. <b>Contabilidad</b> también repitió casi todos sus ítems, pero sus resultados casi no cambiaron: la reutilización de ítems no explica por sí sola un alza. En Economía presencial, con los datos disponibles no es posible determinar la causa de la mejora: puede reflejar una mejor preparación de los estudiantes, pero también que los ítems se hayan conocido antes de esta aplicación.",
        "<b>Turismo presencial</b>: en el TA1 de la 1.ª aplicación los 60 evaluados obtuvieron 100%; el TA1 actual, con ítems nuevos, es la primera medición de la carrera que diferencia niveles de logro en ese tramo.",
        "<b>Administración de Empresas</b> tiene la mejora más amplia del TA1 con un test mayormente nuevo (de 70,7% a 84,0%; de ninguna a tres competencias específicas en la meta), aunque sus 8 ítems repetidos subieron más que los nuevos.",
        "<b>Turismo en línea</b> y <b>Economía en línea</b> ya estaban en el nivel Sobresaliente y el efecto techo se mantuvo o aumentó; en el TA2 de Turismo en línea la consistencia interna cayó de 0,85 a 0,31.",
        "Para que la próxima comparación mida progreso formativo y no cambios del instrumento, conviene renovar los ítems, mantener el mismo número de ítems por competencia y aplicar el test en una sola sesión con un solo intento.",
      ]);
      return h;
    }
    const c = D2.carreras.find(z => z.clave === st.car), X = c.hist, x = X.tests[t], a = x.s1, b = x.s2, r = x.rep;
    let h = vhead("hist", `${esc(nomCar(c))} - Comparación con la primera aplicación`, "") + aviso;
    h += `<div class="kpis k4">
      ${kpi("Promedio global", pct(b.promedio), `1.ª: <b>${pct(a.promedio)}</b> ${trend(b.promedio - a.promedio, true, " pp")}`, "target")}
      ${kpi("En Satisfactorio o Sobresaliente", pct(b.s_so), `1.ª: <b>${pct(a.s_so)}</b> ${trend(b.s_so - a.s_so, true, " pp")}`, "users")}
      ${kpi("Competencias específicas en la meta", `${x.ce_cumple}<small> de ${x.ce_eval}</small>`, `1.ª: <b>${x.ce_cumple_1s} de ${x.ce_1s}</b>`, "comp")}
      ${kpi("Ítems repetidos", `${r.n}<small> de ${b.k}</small>`, r.n ? `aciertos ${pct(r.p1)} → ${pct(r.p2)}` : "test con ítems nuevos", "items", "Ítems de este test con el mismo enunciado que un ítem de la 1.ª aplicación.")}
    </div>`;
    const row = (lbl, fn, fav, dec) => {
      const v = ["TA1", "TA2"].map(tt => { const z = X.tests[tt]; const p = fn(z.s1, z), q = fn(z.s2, z, true); return [p, q]; });
      const cel = v => v == null ? "NC" : typeof v === "number" ? (dec === 2 ? f2(v) : dec === 0 ? String(v) : (dec === "%" ? pct(v) : f1(v))) : v;
      const dl = (p, q) => typeof p === "number" && typeof q === "number" && fav != null ? trend(q - p, fav, "", dec === 2 ? 2 : 1) : "";
      return `<tr><td class="ind">${lbl}</td>${v.map(([p, q]) => `<td class="n">${cel(p)}</td><td class="n"><b>${cel(q)}</b></td><td class="n">${dl(p, q)}</td>`).join("")}</tr>`;
    };
    const tabla = `<div class="tbl-wrap"><table class="res"><thead><tr><th>Indicador</th><th class="n">TA1 1.ª</th><th class="n">TA1 2.ª</th><th class="n">Cambio</th><th class="n">TA2 1.ª</th><th class="n">TA2 2.ª</th><th class="n">Cambio</th></tr></thead><tbody>
      ${row("Ítems del test", s => s.k, null, 0)}
      ${row("Competencias específicas evaluadas", (s, z, two) => two ? z.ce_eval : z.ce_1s, null, 0)}
      ${row("Estudiantes evaluados", s => s.evaluados, null, 0)}
      ${row("Promedio global de cohorte", s => s.promedio, true, "%")}
      ${row("Nivel del promedio global", s => s.nivel, null)}
      ${row("Mediana", s => s.mediana, true, "%")}
      ${row("Desviación estándar (pp)", s => s.de, null, 1)}
      ${row("En Satisfactorio o Sobresaliente", s => s.s_so, true, "%")}
      ${row("En Insuficiente", s => s.insuf, false, "%")}
      ${row("Estudiantes con el puntaje máximo", s => s.pct_puntaje_max, null, "%")}
      ${row("Ítems con dificultad superior a 0,90", s => s.p_mayor_090, null, 0)}
      ${row("Consistencia interna (KR-20)", s => s.kr20, true, 2)}
      ${row("Competencias específicas en la meta", (s, z, two) => two ? `${z.ce_cumple} de ${z.ce_eval}` : `${z.ce_cumple_1s} de ${z.ce_1s}`, null)}
      ${row("Duración mediana (min)", s => s.mediana_duracion, null, 1)}
    </tbody></table></div>`;
    h += panel("Indicadores globales de las dos aplicaciones", tabla, "pp: puntos porcentuales. Cambio en verde azulado cuando mejora el indicador y en naranja oscuro cuando empeora; la dispersión, el puntaje máximo y la duración no se califican. NC: no calculable (todos los estudiantes obtuvieron el mismo resultado).");
    const comp = x.comp.map(k => dbRow(`${k.cra} <small>${k.i1 == null ? "" : k.i1 + " → "}${k.i2} ítems</small>`, k.m1, k.m2,
      "", true)).join("");
    h += `<div class="grid2">
      ${panel("Competencias específicas: estudiantes en Satisfactorio o Sobresaliente", leyendaDb + `<div class="hb">${comp}</div>`, "Indicador de la meta de cada competencia específica en las dos aplicaciones. La línea vertical marca la meta del 70%. «Nueva»: no se evaluó en ese test en la 1.ª aplicación.", t)}
      ${panel("Aciertos de los ítems repetidos y de los nuevos", repResumen(x, b.k), "Porcentaje promedio de aciertos de los ítems repetidos en cada aplicación y de los ítems nuevos en esta.", t)}
    </div>`;
    if (r.n) h += panel("Ítems repetidos de la 1.ª aplicación", repTabla(x), r.nota ? esc(r.nota) : "Ítems de este test con el mismo enunciado que un ítem de la 1.ª aplicación, con su código y su competencia en cada una.", t);
    if (x.mismos) h += `<div class="aviso-prov"><b>Estudiantes que repiten el test</b><span>${x.mismos} de los ${b.evaluados} evaluados del ${t} ya habían rendido el ${t} en la 1.ª aplicación.</span></div>`;
    h += lectura(HIST_TXT[c.clave] || []);
    return h;
  }

  function repResumen(x, k) {
    const r = x.rep;
    if (!r.n) return '<div class="empty"><b>Sin ítems repetidos</b>Todos los ítems de este test son nuevos respecto de la 1.ª aplicación.</div>';
    const res = `<div class="hb" style="margin-bottom:12px">
      <div class="hrow"><span class="hl">Repetidos, en la 1.ª aplicación <small>${r.n} ítems</small></span><span class="hv">${pct(r.p1)}</span><span class="ht"><span class="hf" style="width:${r.p1}%;background:var(--na-2)"></span></span></div>
      <div class="hrow"><span class="hl">Repetidos, en la 2.ª aplicación</span><span class="hv">${pct(r.p2)} ${trend(r.p2 - r.p1)}</span><span class="ht"><span class="hf" style="width:${r.p2}%;background:var(--az-1)"></span></span></div>
      ${r.nuevos == null ? "" : `<div class="hrow"><span class="hl">Nuevos, en la 2.ª aplicación <small>${k - r.n} ítems</small></span><span class="hv">${pct(r.nuevos)}</span><span class="ht"><span class="hf" style="width:${r.nuevos}%;background:var(--az-4)"></span></span></div>`}
    </div>`;
    return res;
  }

  function repTabla(x) {
    const r = x.rep;
    const filas = r.items.map(i => {
      const cambia = i.ce1.join() !== i.ce2.join();
      return `<tr><td class="ind">${esc(i.c2)}</td><td>${esc(i.c1)}</td><td>${esc(i.ce1.join(", ") || "CG")}${cambia ? ` → <b>${esc(i.ce2.join(", ") || "CG")}</b> <span class="flag f-disc">cambió</span>` : ""}</td><td class="n">${pct(i.p1 * 100)}</td><td class="n"><b>${pct(i.p2 * 100)}</b></td><td class="n">${trend((i.p2 - i.p1) * 100)}</td></tr>`;
    }).join("");
    return `<div class="tbl-wrap"><table class="res"><thead><tr><th>Ítem</th><th>Código en la 1.ª</th><th>Competencia</th><th class="n">Aciertos 1.ª</th><th class="n">Aciertos 2.ª</th><th class="n">Cambio (pp)</th></tr></thead><tbody>${filas}</tbody></table></div>`;
  }

  // ------------------------------------------------------------ metodología
  function vMet() {
    if (ES1()) return vMet1();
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
        <li>Comparación con la primera aplicación (abril-agosto 2026, 1S 2026): sus indicadores se recalcularon desde su base de datos con estos mismos criterios, incluida la clave corregida de ECOP0218 en Economía presencial. Un ítem es repetido si su enunciado coincide con el de un ítem de la primera aplicación.</li>
        <li>Este dashboard contiene solo datos agregados por carrera, competencia e ítem; no contiene información de personas.</li></ul>`) +
      `<p class="nota-pie">Datos procesados por la Dirección de Innovación de Procesos Académicos. Actualizado: ${esc(D.generado)}.</p>`;
  }

  function vMet1() {
    return vhead("met", "Metodología - 1S 2026", "Cómo se calculan los indicadores de la primera aplicación (abril-agosto 2026).") +
      `<div class="aviso-info"><b>Metodología propia</b><span>Los resultados del 1S 2026 se presentan como en los informes de ese periodo, por lo que algunos indicadores no son directamente comparables con los del 2S 2026. Para comparar los dos periodos con un mismo criterio, use la vista 5 (Comparación con el 1S 2026), que recalcula la primera aplicación con la metodología del 2S.</span></div>` +
      panel("Indicadores", `<div class="tbl-wrap"><table class="res"><tbody>
        <tr><td class="ind">% de logro por competencia</td><td>Aciertos ÷ ítems de la competencia × 100 (por estudiante).</td></tr>
        <tr><td class="ind">% global del estudiante</td><td>Promedio de <b>todas</b> sus competencias evaluadas, específicas (CE) y transversales (CT). En el 2S 2026 se promedian solo las específicas.</td></tr>
        <tr><td class="ind">Promedio global de cohorte</td><td>Promedio del % global de los estudiantes evaluados.</td></tr>
        <tr><td class="ind">Meta de la competencia</td><td>Al menos el 70% de los estudiantes en Satisfactorio o Sobresaliente (Plan de Evaluación de Competencias de cada carrera).</td></tr>
        <tr><td class="ind">Cobertura</td><td>Evaluados ÷ matriculados × 100. Matriculados: estudiantes matriculados en el aula virtual del test (en el 2S 2026, estudiantes regulares habilitados según el SGA).</td></tr>
        <tr><td class="ind">Calidad de los ítems</td><td>Dificultad p, discriminación r punto-biserial corregida y consistencia interna KR-20, con los criterios del 2S 2026. Los informes del 1S no los incluían: se calcularon para este dashboard desde la base de datos de la primera aplicación.</td></tr>
      </tbody></table></div>`) +
      panel("Criterios de procesamiento", `<ul style="font-size:13px;color:var(--ink2);padding-left:18px;line-height:1.6">
        <li>Se considera el primer intento de cada estudiante; la pregunta sin respuesta se procesa como incorrecta; cada ítem vale un punto.</li>
        <li>Las competencias transversales (CT) del 1S se rotulan con el código C/RA que les corresponde en el 2S (CT1 = C/RA siguiente a la última CE); el código del 1S se muestra junto a cada competencia.</li>
        <li>Cada carrera evaluó sus propias competencias con su propio banco de ítems: los resultados por competencia no se comparan entre carreras.</li>
        <li>Este dashboard contiene solo datos agregados por carrera, competencia e ítem; no contiene información de personas.</li></ul>`) +
      `<p class="nota-pie">Fuente: informes del Test de Aprendizaje del periodo abril-agosto 2026 y su base de datos. Actualizado: ${esc(D.generado)}.</p>`;
  }

  initFiltros();
  leerHash();
  window.addEventListener("hashchange", () => { leerHash(); render(); });
  render();
})();
