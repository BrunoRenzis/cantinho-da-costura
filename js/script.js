var WHATSAPP = "5515999999999";
document.getElementById("wa-link").href = "https://wa.me/" + WHATSAPP;

(function () {
  var $ = function (s) {
    return document.querySelector(s);
  };
  var $$ = function (s) {
    return [].slice.call(document.querySelectorAll(s));
  };
  var rm = matchMedia("(prefers-reduced-motion:reduce)").matches;

  /* título por palavras */
  var h = $("#h1"),
    k = 0;
  h.innerHTML = h.textContent
    .split(" ")
    .map(function (w) {
      var c = w === "resolve," || w === "capricho." ? " pk" : "";
      return '<span class="wd' + c + '"><i style="--i:' + k++ + '">' + w + "</i></span>";
    })
    .join(" ");

  /* progresso + etapas */
  var sd = $$(".sc");
  function sc() {
    var d = document.documentElement;
    $("#bar").style.width = (scrollY / (d.scrollHeight - innerHeight)) * 100 + "%";
    var b = $("#stp").getBoundingClientRect();
    var p = Math.max(0, Math.min(1, (innerHeight * 0.8 - b.top) / (b.height + innerHeight * 0.2)));
    sd.forEach(function (e, i) {
      e.classList.toggle("on", p > i / sd.length + 0.02);
    });
  }
  addEventListener("scroll", sc, { passive: true });
  sc();

  /* reveal + contadores */
  var io = new IntersectionObserver(
    function (e) {
      e.forEach(function (x) {
        if (x.isIntersecting) {
          x.target.classList.add("in");
          io.unobserve(x.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  $$(".rv").forEach(function (e, i) {
    e.style.transitionDelay = (i % 3) * 0.08 + "s";
    io.observe(e);
  });

  var co = new IntersectionObserver(
    function (e) {
      e.forEach(function (x) {
        if (!x.isIntersecting) return;
        var el = x.target,
          n = +el.dataset.n,
          t0 = performance.now();
        co.unobserve(el);
        (function f(t) {
          var p = Math.min(1, (t - t0) / 1500);
          var v = Math.round(n * (1 - Math.pow(1 - p, 3)));
          el.textContent = n > 999 ? v.toLocaleString("pt-BR") : v;
          if (p < 1 && !rm) {
            requestAnimationFrame(f);
          } else {
            el.textContent = n > 999 ? n.toLocaleString("pt-BR") + "+" : n;
          }
        })(t0);
      });
    },
    { threshold: 0.6 }
  );
  $$(".nm b").forEach(function (e) {
    co.observe(e);
  });

  /* cartões: brilho no cursor, inclinação leve, toque */
  $$(".tl").forEach(function (c) {
    c.addEventListener("mousemove", function (e) {
      var b = c.getBoundingClientRect(),
        x = e.clientX - b.left,
        y = e.clientY - b.top;
      c.style.setProperty("--mx", x + "px");
      c.style.setProperty("--my", y + "px");
      if (!rm) {
        c.style.transform =
          "perspective(900px) rotateX(" +
          (y / b.height - 0.5) * -5 +
          "deg) rotateY(" +
          (x / b.width - 0.5) * 5 +
          "deg)";
      }
    });
    c.addEventListener("mouseleave", function () {
      c.style.transform = "";
    });
    c.addEventListener("click", function () {
      if (matchMedia("(hover:none)").matches) {
        c.classList.toggle("h");
      }
    });
  });

  /* botões magnéticos */
  $$(".btn").forEach(function (b) {
    b.addEventListener("mousemove", function (e) {
      if (rm) return;
      var r = b.getBoundingClientRect();
      b.style.transform =
        "translate(" +
        (e.clientX - r.left - r.width / 2) * 0.18 +
        "px," +
        (e.clientY - r.top - r.height / 2) * 0.28 +
        "px)";
    });
    b.addEventListener("mouseleave", function () {
      b.style.transform = "";
    });
  });

  /* faixa que acelera com a rolagem */
  var mq = $("#mq");
  mq.innerHTML += mq.innerHTML;
  var x = 0,
    ly = scrollY,
    v = 0;
  (function lp() {
    var d = scrollY - ly;
    ly = scrollY;
    v += (Math.abs(d) - v) * 0.1;
    if (!rm) {
      x -= 0.7 + v * 0.5;
      var w = mq.scrollWidth / 2;
      if (-x >= w) x += w;
      mq.style.transform = "translateX(" + x + "px)";
    }
    requestAnimationFrame(lp);
  })();

  /* prévia seguindo o cursor */
  var pv = $("#pv");
  $$(".lst a").forEach(function (a) {
    a.addEventListener("mouseenter", function () {
      pv.classList.add("on");
    });
    a.addEventListener("mouseleave", function () {
      pv.classList.remove("on");
    });
    a.addEventListener("mousemove", function (e) {
      pv.style.transform = "translate(" + (e.clientX + 30) + "px," + (e.clientY - 150) + "px) scale(1) rotate(3deg)";
    });
  });

  /* antes e depois */
  var rg = $("#rg");
  rg.addEventListener("input", function () {
    var v = rg.value;
    $("#af").style.clipPath = "inset(0 0 0 " + v + "%)";
    $("#ln").style.left = v + "%";
    $("#hd").style.left = v + "%";
  });

  /* tema claro/escuro: começa sempre no claro */
  var rt = document.documentElement;
  function th(t) {
    rt.setAttribute("data-theme", t);
    try {
      localStorage.setItem("th", t);
    } catch (e) {}
  }
  try {
    var sv = localStorage.getItem("th");
    if (sv) rt.setAttribute("data-theme", sv);
  } catch (e) {}
  if (!rt.getAttribute("data-theme")) {
    rt.setAttribute("data-theme", "light");
  }
  $("#tg").onclick = function () {
    th(rt.getAttribute("data-theme") === "dark" ? "light" : "dark");
  };

  /* ilustrações vetoriais originais (exemplo, sem direitos autorais) */
  var A = {
    stitch: function () {
      var o = '<rect width="400" height="500" fill="#fbe9f0"/>';
      for (var i = 0; i < 9; i++) {
        o +=
          '<path d="M20 ' +
          (60 + i * 52) +
          'H380" stroke="#e0609a" stroke-width="3" stroke-dasharray="14 10" opacity="' +
          (i % 2 ? 0.55 : 1) +
          '"/>';
      }
      return (
        o +
        '<path d="M40 40C160 160 240 20 360 140S300 320 120 400" fill="none" stroke="#7a3555" stroke-width="2" opacity=".5"/>'
      );
    },
    zip: function () {
      var o = '<rect width="400" height="500" fill="#f6c8da"/>';
      for (var i = 0; i < 24; i++) {
        o +=
          '<rect x="' +
          (i % 2 ? 200 : 166) +
          '" y="' +
          i * 21 +
          '" width="34" height="14" rx="3" fill="#fff"/>';
      }
      return (
        o +
        '<rect x="178" y="150" width="44" height="90" rx="14" fill="#e0609a"/><circle cx="200" cy="262" r="12" fill="#7a3555"/>'
      );
    },
    buttons: function () {
      var o = '<rect width="400" height="500" fill="#fde3ee"/>',
        c = ["#e0609a", "#fff", "#7a3555", "#f6b7d0"],
        k = 0;
      for (var y = 0; y < 4; y++) {
        for (var x = 0; x < 3; x++) {
          var cx = 70 + x * 130 + (y % 2 ? 30 : 0),
            cy = 70 + y * 120,
            f = c[k++ % 4];
          o +=
            '<circle cx="' +
            cx +
            '" cy="' +
            cy +
            '" r="44" fill="' +
            f +
            '"/><circle cx="' +
            cx +
            '" cy="' +
            cy +
            '" r="32" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="3"/>';
          [
            [-10, -10],
            [10, -10],
            [-10, 10],
            [10, 10],
          ].forEach(function (d) {
            o +=
              '<circle cx="' +
              (cx + d[0]) +
              '" cy="' +
              (cy + d[1]) +
              '" r="4" fill="#1d1519" opacity=".6"/>';
          });
        }
      }
      return o;
    },
    spools: function () {
      var o = '<rect width="400" height="500" fill="#fbe9f0"/>',
        c = ["#e0609a", "#7a3555", "#f6b7d0"];
      [0, 1, 2].forEach(function (i) {
        var x = 40 + i * 115,
          y = 90 + i * 40;
        o +=
          '<rect x="' +
          x +
          '" y="' +
          y +
          '" width="100" height="14" rx="4" fill="#c9a27a"/><rect x="' +
          (x + 8) +
          '" y="' +
          (y + 14) +
          '" width="84" height="160" fill="' +
          c[i] +
          '"/><rect x="' +
          x +
          '" y="' +
          (y + 174) +
          '" width="100" height="14" rx="4" fill="#c9a27a"/>';
        for (var j = 0; j < 10; j++) {
          o +=
            '<path d="M' +
            (x + 8) +
            " " +
            (y + 24 + j * 15) +
            "H" +
            (x + 92) +
            '" stroke="#fff" stroke-opacity=".25" stroke-width="2"/>';
        }
      });
      return o;
    },
    scissors: function () {
      return '<rect width="400" height="500" fill="#fdeff4"/><g fill="none" stroke="#e0609a" stroke-width="14" stroke-linecap="round"><circle cx="140" cy="380" r="46"/><circle cx="260" cy="380" r="46"/></g><g stroke="#7a3555" stroke-width="12" stroke-linecap="round"><path d="M165 340L270 90"/><path d="M235 340L130 90"/></g><circle cx="200" cy="250" r="9" fill="#fff"/>';
    },
    curtain: function () {
      var o = '<rect width="400" height="500" fill="#fde3ee"/>';
      for (var i = 0; i < 10; i++) {
        o +=
          '<rect x="' +
          i * 40 +
          '" y="0" width="40" height="500" fill="#e0609a" opacity="' +
          (i % 2 ? 0.12 : 0.28) +
          '"/>';
      }
      return o + '<rect y="30" width="400" height="10" fill="#7a3555"/>';
    },
    gingham: function () {
      return '<defs><pattern id="g" width="70" height="70" patternUnits="userSpaceOnUse"><rect width="35" height="70" fill="#e0609a" opacity=".28"/><rect width="70" height="35" fill="#e0609a" opacity=".28"/></pattern></defs><rect width="400" height="500" fill="#fff"/><rect width="400" height="500" fill="url(#g)"/>';
    },
  };

  function put(el, k) {
    var s =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice">' +
      A[k]() +
      "</svg>";
    el.style.backgroundImage = 'url("data:image/svg+xml,' + encodeURIComponent(s) + '")';
    el.style.backgroundSize = "cover";
    el.style.backgroundPosition = "center";
    el.textContent = "";
  }

  put($(".vis .ph"), "spools");
  ["stitch", "zip", "scissors", "buttons", "gingham", "curtain"].forEach(function (k, i) {
    put($$(".tl .ph")[i], k);
  });
  put($$(".ba .ph")[0], "gingham");
  put($$(".ba .ph")[1], "stitch");

  var pa = ["gingham", "stitch", "buttons", "curtain"];
  $$(".lst a").forEach(function (a, i) {
    a.addEventListener("mouseenter", function () {
      put(pv, pa[i]);
    });
  });

  /* fotos reais: se o elemento tiver data-img="assets/img/arquivo.webp", ela substitui a ilustração */
  $$("[data-img]").forEach(function (el) {
    el.style.backgroundImage = 'url("' + el.dataset.img + '")';
    el.style.backgroundSize = "cover";
    el.style.backgroundPosition = "center";
    el.textContent = "";
  });

  /* formulário */
  $("#fm").addEventListener("submit", function (e) {
    e.preventDefault();
    var m =
      "Olá! Sou " +
      $("#fn").value +
      ". Preciso de: " +
      $("#ft").value +
      ". " +
      $("#fd").value;
    window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(m), "_blank");
  });
})();