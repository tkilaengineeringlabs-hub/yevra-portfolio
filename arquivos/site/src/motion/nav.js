// Nav: fondo más cerrado después de la parte de arriba; el enlace de la sección que está en pantalla gana el punto
// rojo. Mientras la página se desplaza, el hover no se enciende (html.rolando), para que el cursor quieto no seleccione
// lo que pasa por debajo de él.
export function nav() {
  const el = document.querySelector('.nav');
  const raiz = document.documentElement;
  const links = [...el.querySelectorAll('.nav__links a')];
  for (const a of links) {
    const p = document.createElement('i');
    p.className = 'nav__ponto';
    p.setAttribute('aria-hidden', 'true');
    a.prepend(p);
  }
  const secoes = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  let t;
  const ativa = () => {
    const linha = innerHeight * 0.4;
    let atual = null;
    for (const s of secoes) if (s.getBoundingClientRect().top <= linha) atual = s;
    links.forEach((a) => {
      const on = !!atual && a.getAttribute('href') === `#${atual.id}`;
      a.classList.toggle('ativo', on);
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  };
  const aoRolar = () => {
    el.classList.toggle('rolou', scrollY > 24);
    raiz.classList.add('rolando');
    clearTimeout(t);
    t = setTimeout(() => raiz.classList.remove('rolando'), 140);
    ativa();
  };
  addEventListener('scroll', aoRolar, { passive: true });
  el.classList.toggle('rolou', scrollY > 24);
  ativa();
}
