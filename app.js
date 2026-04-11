(function () {
  var KEY = 'asc_v1';
  var state = {};

  try { state = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
  }

  var all = [];
  var groups = {};

  document.querySelectorAll('.items').forEach(function (ol) {
    var g = ol.dataset.group;
    groups[g] = { total: 0, done: 0 };

    ol.querySelectorAll('li').forEach(function (li, i) {
      var id = g + ':' + i;
      groups[g].total++;
      all.push({ el: li, id: id, g: g });

      if (state[id]) {
        li.classList.add('checked');
        groups[g].done++;
      }

      li.addEventListener('click', function () {
        var on = li.classList.toggle('checked');
        if (on) { state[id] = 1; groups[g].done++; }
        else { delete state[id]; groups[g].done--; }
        save();
        render();
      });
    });
  });

  function render() {
    var total = all.length;
    var done = 0;
    for (var k in groups) done += groups[k].done;

    var el = document.getElementById('progress');
    if (el) el.textContent = done + '/' + total;

    for (var g in groups) {
      var tally = document.querySelector('[data-tally="' + g + '"]');
      if (!tally) continue;
      tally.textContent = groups[g].done + '/' + groups[g].total;
      tally.classList.toggle('done', groups[g].done === groups[g].total && groups[g].total > 0);
    }
  }

  document.getElementById('resetBtn').addEventListener('click', function () {
    if (!confirm('Reset all progress?')) return;
    state = {};
    save();
    all.forEach(function (item) { item.el.classList.remove('checked'); });
    for (var g in groups) groups[g].done = 0;
    render();
  });

  render();
})();
