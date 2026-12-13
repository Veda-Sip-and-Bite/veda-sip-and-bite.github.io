// Tea bag illustration: opens to show cut leaves. It makes no claims about the bag's material.
(function () {
  'use strict';
  var bag = document.getElementById('bag'), leaves = document.getElementById('bagLeaves');
  var open = document.getElementById('openBag'), facts = document.getElementById('bagFacts');
  if (!bag || !leaves || !open || !facts) { return; }
  var NS = 'http://www.w3.org/2000/svg', greens = ['#425a2d', '#59683a', '#738047', '#344b2a'];
  for (var i = 0; i < 36; i++) {
    var g = document.createElementNS(NS, 'g'), leaf = document.createElementNS(NS, 'path');
    g.setAttribute('transform', 'translate(' + (185 + (i % 6) * 22) + ' ' + (232 + Math.floor(i / 6) * 18 + (i % 2) * 5) + ') rotate(' + ((i * 47) % 180) + ')');
    leaf.setAttribute('d', 'M-12 -4L-4 -8L10 -5L13 3L2 7L-10 5Z');
    leaf.setAttribute('fill', greens[i % 4]);
    leaf.style.setProperty('--dx', ((i * 13) % 17 - 8) + 'px');
    leaf.style.setProperty('--dy', ((i * 7) % 19 - 9) + 'px');
    leaf.style.setProperty('--turn', ((i * 31) % 120 - 60) + 'deg');
    g.appendChild(leaf); leaves.appendChild(g);
  }
  open.addEventListener('click', function () {
    var isOpen = bag.classList.toggle('bag-open');
    open.setAttribute('aria-expanded', String(isOpen));
    open.textContent = isOpen ? 'Close the bag' : 'Open the bag';
    facts.hidden = !isOpen;
    if (window.ScrollTrigger) { window.ScrollTrigger.refresh(); }
  });
})();
