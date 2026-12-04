(function () {
  "use strict";

  const root = document.documentElement;

  /* theme */
  const themeBtn = document.querySelector("[data-theme-toggle]");
  const savedTheme = localStorage.getItem("site-theme");
  const preferred = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  setTheme(savedTheme || preferred);

  if (themeBtn) {
    themeBtn.setAttribute("aria-label", "切换明暗主题");
    themeBtn.title = "切换明暗主题";
    themeBtn.addEventListener("click", function () {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      setTheme(next);
      localStorage.setItem("site-theme", next);
    });
  }

  function setTheme(theme) {
    root.setAttribute("data-theme", theme === "dark" ? "dark" : "light");
    if (themeBtn) {
      themeBtn.innerHTML = theme === "dark"
        ? '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'
        : '<svg viewBox="0 0 24 24"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/></svg>';
    }
  }

  /* mobile nav */
  const menuBtn = document.querySelector("[data-menu-toggle]");
  const nav = document.querySelector("[data-nav]");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      const open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* reveal on scroll */
  const reveals = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && reveals.length) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { observer.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("visible"); });
  }

  /* before / after switchers */
  document.querySelectorAll("[data-switch]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const target = document.querySelector(btn.getAttribute("data-switch"));
      if (!target) return;
      const after = btn.getAttribute("data-state") === "after";
      target.classList.toggle("is-after", after);
      const group = btn.parentElement;
      group.querySelectorAll("[data-switch]").forEach(function (other) {
        other.setAttribute("aria-pressed", String(other === btn));
      });
    });
  });

  /* copy tokens */
  document.querySelectorAll("[data-copy]").forEach(function (token) {
    token.addEventListener("click", function () {
      const value = token.getAttribute("data-copy");
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(value).then(function () {
        const meta = token.querySelector("[data-copy-label]");
        if (!meta) return;
        const old = meta.textContent;
        meta.textContent = "已复制 " + value;
        window.setTimeout(function () { meta.textContent = old; }, 1400);
      }).catch(function () { /* clipboard unavailable */ });
    });
    token.setAttribute("role", "button");
    token.setAttribute("tabindex", "0");
    token.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        token.click();
      }
    });
  });

  /* scheme / TOC demo */
  const schemeRadios = document.querySelectorAll("[data-scheme]");
  const tocList = document.querySelector("[data-toc-list]");
  if (schemeRadios.length && tocList) {
    const schemeMap = {
      base: ["overview", "hardware", "router"],
      pro: ["overview", "hardware", "glove"],
      kit: ["overview", "apparel", "glove"]
    };
    const labels = {
      overview: "系统概览",
      hardware: "硬件连接",
      router: "路由器配置",
      apparel: "服装穿戴",
      glove: "手套校准"
    };
    function renderScheme(key) {
      const visible = schemeMap[key] || schemeMap.base;
      tocList.innerHTML = "";
      Object.keys(labels).forEach(function (id) {
        const li = document.createElement("li");
        if (visible.indexOf(id) === -1) li.classList.add("is-hidden");
        const name = document.createElement("span");
        name.textContent = labels[id];
        const state = document.createElement("small");
        state.textContent = visible.indexOf(id) === -1 ? "hidden" : "visible";
        li.appendChild(name);
        li.appendChild(state);
        tocList.appendChild(li);
      });
    }
    schemeRadios.forEach(function (radio) {
      radio.addEventListener("change", function () {
        if (radio.checked) renderScheme(radio.value);
      });
    });
    const checked = document.querySelector("[data-scheme]:checked");
    renderScheme(checked ? checked.value : "base");
  }

  /* refresh demo */
  const refreshBtn = document.querySelector("[data-refresh]");
  const refreshStamp = document.querySelector("[data-stamp]");
  if (refreshBtn && refreshStamp) {
    refreshBtn.addEventListener("click", function () {
      const now = new Date();
      refreshStamp.textContent = "刚刚更新 " + now.toLocaleTimeString("zh-CN", { hour12: false });
      refreshBtn.textContent = "已刷新";
      window.setTimeout(function () { refreshBtn.textContent = "刷新"; }, 1200);
    });
  }

  /* product state machine demo */
  const stateBtns = document.querySelectorAll("[data-state-demo]");
  const stateDetail = document.querySelector("[data-state-detail]");
  const stateCopy = {
    draft: ["草稿 DRAFT", "发布方创建订单并预配设备。校验不通过不能发布；草稿可删除。"],
    grab: ["待承接 PENDING_GRAB", "抢单模式入池，由执行方承接。已被抢、不合规或过期未承接会关闭。"],
    progress: ["履约中 IN_PROGRESS", "执行方组织项目、Mission 与任务。核心字段冻结，变更走申请；终止需对方确认。"],
    confirm: ["待发布方确认 PENDING_PUBLISHER_CONFIRM", "任务全部完成、无活动会话、预配撤销后由执行方显式提交；发布方可驳回进入争议。"],
    done: ["完成 COMPLETED", "执行方确认收尾后完成，级联关闭项目并回收预配授权。"],
    dispute: ["争议 DISPUTE", "结果不认可或终止被拒后进入岗位仲裁；裁决恢复履约或关闭订单。"]
  };
  if (stateBtns.length && stateDetail) {
    stateBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const key = btn.getAttribute("data-state-demo");
        const copy = stateCopy[key] || stateCopy.draft;
        stateDetail.innerHTML = "<h4>" + copy[0] + "</h4><p>" + copy[1] + "</p>";
        stateBtns.forEach(function (other) {
          other.setAttribute("aria-pressed", String(other === btn));
        });
      });
    });
  }

  /* product role matrix demo */
  const roleBtns = document.querySelectorAll("[data-role-demo]");
  const rolePanels = document.querySelectorAll("[data-role-panel]");
  if (roleBtns.length && rolePanels.length) {
    roleBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const key = btn.getAttribute("data-role-demo");
        rolePanels.forEach(function (panel) {
          panel.classList.toggle("active", panel.getAttribute("data-role-panel") === key);
        });
        roleBtns.forEach(function (other) {
          other.setAttribute("aria-pressed", String(other === btn));
        });
      });
    });
  }

  /* footer year */
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());
})();
