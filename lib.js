(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.WorkLib = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  var G = 9.8;
  function rad(d) { return d * Math.PI / 180; }
  function work(F, d, thetaDeg) { return F * d * Math.cos(rad(thetaDeg || 0)); }
  function workComponents(Fx, Fy, dx, dy) { return Fx * dx + Fy * dy; }
  function netWork(items) {
    var total = 0;
    for (var i = 0; i < items.length; i++) total += work(items[i].F, items[i].d, items[i].theta || 0);
    return total;
  }
  function kineticEnergy(m, v) { return 0.5 * m * v * v; }
  function gravitationalPE(m, h, g) { return m * (g || G) * h; }
  function springPE(k, x) { return 0.5 * k * x * x; }
  function finalSpeedFromWork(m, u, netW) {
    var v2 = u * u + 2 * netW / m;
    if (v2 < 0) return { ok: false, reason: 'not enough energy: the object stops before the work is done' };
    return { ok: true, v: Math.sqrt(v2) };
  }
  function powerFromWork(W, t) {
    if (!t) return { ok: false, reason: 'time must not be zero' };
    return { ok: true, P: W / t };
  }
  function powerFromForce(F, v, thetaDeg) { return F * v * Math.cos(rad(thetaDeg || 0)); }
  function efficiency(output, input) {
    if (!input) return { ok: false, reason: 'input energy must not be zero' };
    return { ok: true, ratio: output / input, percent: 100 * output / input };
  }
  function frictionWork(mu, m, d, g) { return -mu * m * (g || G) * d; }
  function energyConservationSpeed(h1, v1, h2, g) {
    g = g || G;
    var v2sq = v1 * v1 + 2 * g * (h1 - h2);
    if (v2sq < 0) return { ok: false, reason: 'the object never reaches that height' };
    return { ok: true, v: Math.sqrt(v2sq) };
  }
  function liftWork(m, h, g) { return m * (g || G) * h; }
  function inclineComponent(m, angleDeg, g) { return m * (g || G) * Math.sin(rad(angleDeg)); }
  function averagePowerOverDistance(F, d, t) { return work(F, d, 0) / t; }
  return {
    G: G,
    work: work, workComponents: workComponents, netWork: netWork,
    kineticEnergy: kineticEnergy, gravitationalPE: gravitationalPE, springPE: springPE,
    finalSpeedFromWork: finalSpeedFromWork,
    powerFromWork: powerFromWork, powerFromForce: powerFromForce,
    efficiency: efficiency, frictionWork: frictionWork,
    energyConservationSpeed: energyConservationSpeed, liftWork: liftWork,
    inclineComponent: inclineComponent, averagePowerOverDistance: averagePowerOverDistance
  };
});
