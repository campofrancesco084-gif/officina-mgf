/* Riempie la pagina con i dati di data.js. Non serve modificarlo. */
(function () {
  "use strict";
  var D = window.SITE_DATA;
  if (!D) { return; }

  var SEGNAPOSTO = /\[DA (CONFERMARE|SOSTITUIRE)[^\]]*\]/;

  // Icone semplici disegnate a mano (nessun logo esterno)
  var ICONE = {
    telefono: '<path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/>',
    chat: '<path d="M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H9l-4.3 3.6A.4.4 0 0 1 4 20.3V5a1 1 0 0 1 0-1zm3 5v2h10V9zm0 4v2h7v-2z"/>',
    pin: '<path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/>',
    mail: '<path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 7.2L4.4 7H4v.9l8 5.4 8-5.4V7h-.4z"/>',
    chiave: '<path d="M21.7 6.3a.5.5 0 0 0-.85-.2l-2.6 2.6-2.3-.6-.6-2.3 2.6-2.6a.5.5 0 0 0-.2-.85 6 6 0 0 0-7.4 7.6L2.5 17.4a2.1 2.1 0 0 0 3 3l7.2-7.2a6 6 0 0 0 9-6.9z"/>',
    motore: '<path d="M7 5h6v2h-2v2h4l2 2h2v-2h2v8h-2v-2h-2l-2 3H8l-2-2H4v2H2V9h2v2h2V9h3V7H7z"/>',
    ruota: '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 4a6 6 0 1 1 0 12 6 6 0 0 1 0-12zm0 3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z"/>',
    batteria: '<path d="M7 4h3v2h4V4h3v2h3a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h3zm-1 7v2h5v-2zm9 0v-2h-2v2h-2v2h2v2h2v-2h2v-2z"/>',
    generico: '<path d="M12 3l9 5v8l-9 5-9-5V8zm0 2.3L5 9.2v5.6l7 3.9 7-3.9V9.2z"/>'
  };

  function svg(nome) {
    return '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true" focusable="false">' +
      (ICONE[nome] || ICONE.generico) + "</svg>";
  }

  // Scrive un testo; se è un segnaposto lo evidenzia
  function scrivi(el, testo) {
    el.textContent = testo || "";
    el.classList.toggle("segnaposto", SEGNAPOSTO.test(testo || ""));
  }

  var ind = D.indirizzo;
  var capCitta = ind.cap + " " + ind.citta;
  var indirizzoCompleto = ind.via + ", " + capCitta;
  var valori = {
    "nome": D.nome,
    "categoria": D.categoria + " · " + D.citta,
    "indirizzo-completo": indirizzoCompleto,
    "via": ind.via,
    "cap-citta": capCitta,
    "telefono": D.telefono.mostrato,
    "email": D.email,
    "partitaIva": D.partitaIva
  };

  document.querySelectorAll("[data-campo]").forEach(function (el) {
    scrivi(el, valori[el.getAttribute("data-campo")]);
  });
  document.querySelectorAll("[data-icona]").forEach(function (el) {
    el.innerHTML = svg(el.getAttribute("data-icona"));
  });

  document.title = D.nome + " · " + D.categoria + " a " + D.citta;
  document.getElementById("anno").textContent = new Date().getFullYear();

  // Anteprima sì/no
  if (!D.anteprima) {
    document.getElementById("avviso").remove();
    document.getElementById("piede-anteprima").remove();
  }

  // Link: telefono, email, mappa
  var tel = "tel:" + D.telefono.chiamata;
  document.getElementById("btn-chiama").href = tel;
  document.getElementById("link-telefono").href = tel;
  document.getElementById("link-email").href = "mailto:" + D.email;
  document.getElementById("btn-mappa").href =
    "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(D.nome + ", " + indirizzoCompleto);

  // WhatsApp: funziona solo se il numero è stato inserito
  var wa = document.getElementById("btn-whatsapp");
  var waTesto = document.getElementById("testo-whatsapp");
  var numeroWa = String(D.whatsapp || "").replace(/\D/g, "");
  if (numeroWa) {
    wa.href = "https://wa.me/" + numeroWa + "?text=" + encodeURIComponent(D.whatsappMessaggio || "");
    wa.target = "_blank";
    wa.rel = "noopener";
    var a = document.createElement("a");
    a.href = wa.href; a.target = "_blank"; a.rel = "noopener";
    a.textContent = "Scrivici su WhatsApp";
    waTesto.appendChild(a);
  } else {
    wa.removeAttribute("href");
    wa.setAttribute("aria-disabled", "true");
    wa.classList.add("bottone--segnaposto");
    wa.title = "Numero WhatsApp da confermare";
    document.getElementById("nota-whatsapp").hidden = false;
    scrivi(waTesto, "[DA SOSTITUIRE: numero da confermare]");
  }

  // Servizi
  var lista = document.getElementById("lista-servizi");
  D.servizi.forEach(function (s) {
    var li = document.createElement("li");
    li.className = "servizio";
    li.innerHTML = '<span class="servizio__icona">' + svg(s.icona) + "</span><h3></h3><p></p>";
    scrivi(li.querySelector("h3"), s.titolo);
    var p = li.querySelector("p");
    if (s.descrizione) { scrivi(p, s.descrizione); } else { p.remove(); }
    if (SEGNAPOSTO.test(s.titolo)) { li.classList.add("servizio--segnaposto"); }
    lista.appendChild(li);
  });

  // Orari: tabella + giorno di oggi evidenziato
  var corpo = document.getElementById("tabella-orari");
  var oggi = (new Date().getDay() + 6) % 7; // 0 = lunedì
  function fascia(f) { return f ? f[0].replace(":", ".") + " – " + f[1].replace(":", ".") : ""; }

  D.orari.forEach(function (g, i) {
    var tr = document.createElement("tr");
    if (i === oggi) { tr.className = "oggi"; }
    var th = document.createElement("th");
    th.scope = "row";
    th.textContent = g.giorno;
    if (i === oggi) {
      var b = document.createElement("span");
      b.className = "badge-oggi";
      b.textContent = "oggi";
      th.appendChild(b);
    }
    tr.appendChild(th);
    if (!g.fasce.length) {
      var td = document.createElement("td");
      td.colSpan = 2;
      td.className = "chiuso";
      td.textContent = "Chiuso";
      tr.appendChild(td);
    } else {
      [0, 1].forEach(function (k) {
        var c = document.createElement("td");
        c.textContent = fascia(g.fasce[k]) || "—";
        tr.appendChild(c);
      });
    }
    corpo.appendChild(tr);
  });

  // Aperto adesso?
  function minuti(hhmm) { var p = hhmm.split(":"); return +p[0] * 60 + +p[1]; }
  var ora = new Date();
  var adesso = ora.getHours() * 60 + ora.getMinutes();
  var fasceOggi = D.orari[oggi] ? D.orari[oggi].fasce : [];
  var aperto = fasceOggi.some(function (f) { return adesso >= minuti(f[0]) && adesso < minuti(f[1]); });
  var stato = document.getElementById("stato-apertura");
  stato.hidden = false;
  stato.classList.add(aperto ? "stato--aperto" : "stato--chiuso");
  if (aperto) {
    var fine = fasceOggi.filter(function (f) { return adesso < minuti(f[1]); })[0][1];
    stato.textContent = "Aperto ora · chiude alle " + fine.replace(":", ".");
  } else {
    var prossima = fasceOggi.filter(function (f) { return adesso < minuti(f[0]); })[0];
    stato.textContent = prossima ? "Chiuso ora · riapre alle " + prossima[0].replace(":", ".") : "Chiuso ora";
  }
})();
