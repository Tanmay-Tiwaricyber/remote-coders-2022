(function(){
  var cfg = window.RC_ROADMAP_CONFIG;
  if(!cfg || !cfg.phases || !cfg.storageKey) return;

  var STORAGE_KEY = cfg.storageKey;
  var PHASES = cfg.phases;

  /* Render Prerequisite Roadmaps if configured */
  if(Array.isArray(cfg.prerequisites) && cfg.prerequisites.length){
    var heroDesc = document.querySelector('.rm-hero-desc');
    if(heroDesc && heroDesc.parentElement){
      var existingWrap = heroDesc.parentElement.querySelector('.rm-prereq-wrap');
      if(!existingWrap){
        var wrap = document.createElement('div');
        wrap.className = 'rm-prereq-wrap';
        wrap.innerHTML =
          '<div class="rm-prereq-label">Prerequisite Roadmaps (Study These First)</div>' +
          '<div class="rm-prereq-list">' +
            cfg.prerequisites.map(function(p){
              return '<a class="rm-prereq-pill" href="' + p.url + '">' +
                '<span>' + p.title + '</span>' +
                (p.reason ? '<span class="rm-prereq-reason">&middot; ' + p.reason + '</span>' : '') +
                '<span aria-hidden="true">&rarr;</span>' +
              '</a>';
            }).join('') +
          '</div>';
        heroDesc.insertAdjacentElement('afterend', wrap);
      }
    }
  }

  var ALL_NODES = [];
  PHASES.forEach(function(phase){
    if(phase.isSplit){
      phase.leftBranch.nodes.forEach(function(n){ n._phase = phase.leftBranch.label; ALL_NODES.push(n); });
      phase.rightBranch.nodes.forEach(function(n){ n._phase = phase.rightBranch.label; ALL_NODES.push(n); });
    }else{
      phase.nodes.forEach(function(n){ n._phase = 'Phase ' + phase.num + ' \u00b7 ' + phase.title; ALL_NODES.push(n); });
    }
  });

  var state = { total: ALL_NODES.length, statuses: {}, subchecks: {} };
  try{
    var saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if(saved && typeof saved === 'object'){
      state.statuses = saved.statuses || {};
      state.subchecks = saved.subchecks || {};
    }
  }catch(e){}

  function saveState(){
    state.total = ALL_NODES.length;
    try{ localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }catch(e){}
  }

  function getStatus(id){ return state.statuses[id] || 'pending'; }

  function cycleStatus(id){
    var cur = getStatus(id);
    var next = cur === 'pending' ? 'in_progress' : (cur === 'in_progress' ? 'done' : 'pending');
    state.statuses[id] = next;
    saveState();
    renderAll();
  }

  function priorityLabel(p){
    if(p === 'core') return 'Core';
    if(p === 'rec') return 'Recommended';
    return 'Specialization';
  }

  function quickSymbol(st){
    if(st === 'done') return '\u2713';
    if(st === 'in_progress') return '\u25d0';
    if(st === 'skipped') return '\u2013';
    return '\u25cb';
  }

  function createNodeEl(node){
    var st = getStatus(node.id);
    var btn = document.createElement('div');
    btn.className = 'rm-node priority-' + node.priority + ' status-' + st;
    btn.setAttribute('role', 'button');
    btn.setAttribute('tabindex', '0');
    btn.setAttribute('data-node-id', node.id);

    var doneSubs = 0;
    node.checklist.forEach(function(_, idx){
      if(state.subchecks[node.id + ':' + idx]) doneSubs++;
    });

    btn.innerHTML =
      '<div>' +
        '<div class="rm-node-top">' +
          '<span class="rm-node-tag">' + priorityLabel(node.priority) + '</span>' +
          '<button type="button" class="rm-quick-btn" title="Cycle status (Pending / In Progress / Done)" aria-label="Toggle completion for ' + node.title + '">' + quickSymbol(st) + '</button>' +
        '</div>' +
        '<div class="rm-node-title">' + node.title + '</div>' +
        '<div class="rm-node-desc">' + node.desc + '</div>' +
      '</div>' +
      '<div class="rm-node-foot">' +
        '<span>' + doneSubs + '/' + node.checklist.length + ' checks</span>' +
        '<span>Inspect &rarr;</span>' +
      '</div>';

    var quick = btn.querySelector('.rm-quick-btn');
    quick.addEventListener('click', function(e){
      e.stopPropagation();
      cycleStatus(node.id);
    });

    btn.addEventListener('click', function(){ openDrawer(node.id); });
    btn.addEventListener('keydown', function(e){
      if(e.key === 'Enter' || e.key === ' '){
        e.preventDefault();
        openDrawer(node.id);
      }
    });

    return btn;
  }

  var root = document.getElementById('roadmapRoot');
  var activeFilter = 'all';
  var searchQuery = '';

  function renderTree(){
    root.innerHTML = '';
    PHASES.forEach(function(phase){
      var sec = document.createElement('div');
      sec.className = 'rm-phase';

      var head = document.createElement('div');
      head.className = 'rm-phase-head';
      head.innerHTML =
        '<div class="rm-phase-num">Phase ' + phase.num + '</div>' +
        '<div class="rm-phase-title">' + phase.title + '</div>' +
        '<div class="rm-phase-sub">' + phase.subtitle + '</div>';
      sec.appendChild(head);

      var conn = document.createElement('div');
      conn.className = 'rm-connector';
      sec.appendChild(conn);

      if(phase.isSplit){
        var split = document.createElement('div');
        split.className = 'rm-split-wrap';
        [phase.leftBranch, phase.rightBranch].forEach(function(branch){
          var bEl = document.createElement('div');
          bEl.className = 'rm-branch ' + branch.themeClass;
          bEl.innerHTML =
            '<div class="rm-branch-head">' +
              '<div class="rm-branch-title">' + branch.label + '</div>' +
              '<span class="rm-node-tag">' + branch.badge + '</span>' +
            '</div>' +
            '<div class="rm-branch-nodes"></div>';
          var bNodes = bEl.querySelector('.rm-branch-nodes');
          branch.nodes.forEach(function(n){ bNodes.appendChild(createNodeEl(n)); });
          split.appendChild(bEl);
        });
        sec.appendChild(split);
      }else{
        var grid = document.createElement('div');
        grid.className = 'rm-nodes' + (phase.nodes.length === 2 ? ' cols-2' : '');
        phase.nodes.forEach(function(n){ grid.appendChild(createNodeEl(n)); });
        sec.appendChild(grid);
      }

      root.appendChild(sec);
    });
    applyFilters();
  }

  function updateStats(){
    var done = 0, prog = 0;
    ALL_NODES.forEach(function(n){
      var st = getStatus(n.id);
      if(st === 'done') done++;
      else if(st === 'in_progress') prog++;
    });
    var pct = ALL_NODES.length ? Math.round((done / ALL_NODES.length) * 100) : 0;
    document.getElementById('statPct').textContent = pct + '%';
    document.getElementById('statBar').style.width = pct + '%';
    document.getElementById('statDone').textContent = done + ' / ' + ALL_NODES.length + ' Done';
    document.getElementById('statProg').textContent = prog + ' In Progress';
  }

  function applyFilters(){
    var nodes = root.querySelectorAll('.rm-node');
    nodes.forEach(function(el){
      var id = el.getAttribute('data-node-id');
      var node = ALL_NODES.find(function(n){ return n.id === id; });
      var st = getStatus(id);
      var matchStatus = (activeFilter === 'all') || (st === activeFilter);
      var hay = (node.title + ' ' + node.desc + ' ' + node.tools.join(' ') + ' ' + node.checklist.join(' ')).toLowerCase();
      var matchSearch = !searchQuery || hay.indexOf(searchQuery) !== -1;
      el.classList.toggle('is-hidden', !(matchStatus && matchSearch));
    });
  }

  function renderAll(){
    renderTree();
    updateStats();
    if(currentDrawerId) renderDrawerContent(currentDrawerId);
  }

  var drawer = document.getElementById('rmDrawer');
  var backdrop = document.getElementById('rmBackdrop');
  var drawerBody = document.getElementById('drawerBody');
  var drawerPhase = document.getElementById('drawerPhase');
  var drawerPrev = document.getElementById('drawerPrev');
  var drawerNext = document.getElementById('drawerNext');
  var currentDrawerId = null;

  function openDrawer(id){
    currentDrawerId = id;
    renderDrawerContent(id);
    drawer.classList.add('open');
    backdrop.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer(){
    currentDrawerId = null;
    drawer.classList.remove('open');
    backdrop.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function renderDrawerContent(id){
    var idx = ALL_NODES.findIndex(function(n){ return n.id === id; });
    if(idx === -1) return;
    var node = ALL_NODES[idx];
    var st = getStatus(node.id);

    drawerPhase.textContent = node._phase;
    drawerPrev.disabled = idx === 0;
    drawerNext.disabled = idx === ALL_NODES.length - 1;
    drawerPrev.onclick = function(){ if(idx > 0) openDrawer(ALL_NODES[idx - 1].id); };
    drawerNext.onclick = function(){ if(idx < ALL_NODES.length - 1) openDrawer(ALL_NODES[idx + 1].id); };

    var checksHtml = node.checklist.map(function(item, cIdx){
      var key = node.id + ':' + cIdx;
      var checked = !!state.subchecks[key];
      return '<label class="rm-check-item' + (checked ? ' checked' : '') + '">' +
        '<input type="checkbox" data-subcheck="' + key + '"' + (checked ? ' checked' : '') + ' />' +
        '<span>' + item + '</span>' +
      '</label>';
    }).join('');

    var toolsHtml = node.tools.map(function(t){
      return '<span class="rm-tool-chip">' + t + '</span>';
    }).join('');

    var resHtml = node.resources.map(function(r){
      var ext = r.url.indexOf('http') === 0;
      return '<a class="rm-res-link" href="' + r.url + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' +
        '<span>' + r.label + '</span>' +
        '<span class="rm-res-type">' + r.type + '</span>' +
      '</a>';
    }).join('');

    drawerBody.innerHTML =
      '<span class="rm-node-tag">' + priorityLabel(node.priority) + '</span>' +
      '<h2 class="rm-drawer-title" id="drawerTitle">' + node.title + '</h2>' +
      '<p class="rm-drawer-overview">' + node.overview + '</p>' +
      '<div class="rm-status-pills" role="group" aria-label="Topic status">' +
        '<button type="button" class="rm-st-btn' + (st === 'pending' ? ' active' : '') + '" data-set-status="pending">Pending</button>' +
        '<button type="button" class="rm-st-btn' + (st === 'in_progress' ? ' active' : '') + '" data-set-status="in_progress">In Progress</button>' +
        '<button type="button" class="rm-st-btn' + (st === 'done' ? ' active' : '') + '" data-set-status="done">Completed</button>' +
        '<button type="button" class="rm-st-btn' + (st === 'skipped' ? ' active' : '') + '" data-set-status="skipped">Skip</button>' +
      '</div>' +
      '<div class="rm-sec-label">Key Concepts &amp; Checklist</div>' +
      '<div class="rm-checklist">' + checksHtml + '</div>' +
      '<div class="rm-sec-label">Essential Tools &amp; Stack</div>' +
      '<div class="rm-tools">' + toolsHtml + '</div>' +
      '<div class="rm-sec-label">Recommended Resources &amp; Labs</div>' +
      '<div class="rm-res-list">' + resHtml + '</div>';

    drawerBody.querySelectorAll('[data-set-status]').forEach(function(b){
      b.addEventListener('click', function(){
        state.statuses[node.id] = b.getAttribute('data-set-status');
        saveState();
        renderAll();
      });
    });

    drawerBody.querySelectorAll('[data-subcheck]').forEach(function(cb){
      cb.addEventListener('change', function(){
        var k = cb.getAttribute('data-subcheck');
        if(cb.checked) state.subchecks[k] = true;
        else delete state.subchecks[k];
        saveState();
        renderAll();
      });
    });
  }

  document.getElementById('drawerClose').addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape' && drawer.classList.contains('open')) closeDrawer();
  });

  document.querySelectorAll('[data-status-filter]').forEach(function(btn){
    btn.addEventListener('click', function(){
      activeFilter = btn.getAttribute('data-status-filter');
      document.querySelectorAll('[data-status-filter]').forEach(function(b){
        b.classList.toggle('active', b === btn);
      });
      applyFilters();
    });
  });

  document.getElementById('rmSearch').addEventListener('input', function(e){
    searchQuery = e.target.value.trim().toLowerCase();
    applyFilters();
  });

  document.getElementById('rmResetBtn').addEventListener('click', function(){
    if(confirm('Reset all saved progress and checklists for this roadmap?')){
      state = { total: ALL_NODES.length, statuses: {}, subchecks: {} };
      saveState();
      renderAll();
    }
  });

  renderAll();
})();
