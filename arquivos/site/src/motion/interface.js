// Componentes de las secciones: filtro y búsqueda de los proyectos, franja de las herramientas, comparador boceto → al
// aire, acordeón de la trayectoria, replay. Funcionan solos, con o sin enjambre. Cuando la persona toca uno de ellos
// (puntero o teclado), el grupo gana data-tocado y los agentes ya no lo prueban.
import { gsap } from 'gsap';

const raiz = document.documentElement;
const marcaToque = (el) => {
  const f = () => { el.dataset.tocado = ''; };
  el.addEventListener('pointerdown', f);
  el.addEventListener('keydown', f);
};
const sem = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

// filtro en pestañas + búsqueda: la pestaña apaga los de fuera sin mover el layout; la búsqueda quita de la cuadrícula
// los que no coinciden
function projetos(sec) {
  const grupo = sec.querySelector('.filtro');
  const bts = [...grupo.querySelectorAll('[data-filtro]')];
  const cards = [...sec.querySelectorAll('.projeto')];
  const campo = sec.querySelector('.busca__campo');
  const vazio = sec.querySelector('.projetos__vazio');
  let filtro = 'todos';
  const aplica = () => {
    const q = sem(campo.value);
    let algum = false;
    for (const c of cards) {
      const bate = !q || sem(c.dataset.busca + ' ' + c.textContent).includes(q);
      c.classList.toggle('some', !bate);
      c.classList.toggle('fora', bate && filtro !== 'todos' && c.dataset.tipo !== filtro);
      algum ||= bate;
    }
    vazio.hidden = algum;
  };
  bts.forEach((b) => b.addEventListener('click', () => {
    filtro = b.dataset.filtro;
    bts.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    aplica();
  }));
  campo.addEventListener('input', aplica);
  sec.querySelector('.projetos__limpa').addEventListener('click', () => { campo.value = ''; aplica(); campo.focus(); });
  marcaToque(grupo);
}

// franja de las herramientas: corre despacio hacia la izquierda; pausa, flechas (un logo a la vez) y "ver todas" (se
// vuelve cuadrícula). Mientras los agentes todavía arman los logos, se queda quieta (las cajas se miden en su lugar).
function ferramentas(el) {
  const trilho = el.querySelector('.ferramentas__trilho');
  const orig = [...trilho.children];
  for (const li of orig) {
    const c = li.cloneNode(true);
    c.removeAttribute('data-camada');
    c.setAttribute('aria-hidden', 'true');
    trilho.append(c);
  }
  const pausa = el.querySelector('.ferramentas__pausa');
  const todas = el.querySelector('.ferramentas__todas');
  const grupos = el.querySelector('.ferramentas__grupos');
  const rotulo = todas.querySelector('.ferramentas__todas-t');
  const contador = () => `Ver todas (${orig.length})`;
  rotulo.textContent = contador();
  const navegacao = [...el.querySelectorAll('.ferramentas__btn')];
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let x = 0;
  let parado = reduz;
  let empurra = null;
  const largura = () => trilho.scrollWidth / 2;
  const passo = () => orig[0].getBoundingClientRect().width;
  const pronto = () => !raiz.classList.contains('monta') || orig.every((li) => li.classList.contains('c-pronta'));
  const visivel = { v: false };
  new IntersectionObserver(([e]) => (visivel.v = e.isIntersecting)).observe(el);
  const poe = () => {
    const w = largura();
    if (!w) return;
    x = ((x % w) + w) % w;
    trilho.style.transform = `translate3d(${-x}px, 0, 0)`;
  };
  gsap.ticker.add((_, dt) => {
    if (!visivel.v || el.classList.contains('todas') || empurra || parado || !pronto()) return;
    x += (dt / 1000) * 28;
    poe();
  });
  if (reduz) {
    pausa.setAttribute('aria-pressed', 'true');
    pausa.setAttribute('aria-label', 'Reanudar el carrusel');
  }
  new ResizeObserver(() => {
    if (!el.classList.contains('todas')) poe();
  }).observe(el);
  pausa.addEventListener('click', () => {
    parado = !parado;
    pausa.setAttribute('aria-pressed', String(parado));
    pausa.setAttribute('aria-label', parado ? 'Reanudar el carrusel' : 'Pausar el carrusel');
  });
  el.querySelectorAll('[data-passo]').forEach((b) => b.addEventListener('click', () => {
    const o = { x };
    empurra?.kill();
    empurra = gsap.to(o, {
      x: x + Number(b.dataset.passo) * passo(),
      duration: 0.5,
      ease: 'power3.out',
      onUpdate: () => { x = o.x; poe(); },
      onComplete: () => (empurra = null),
    });
  }));
  todas.addEventListener('click', () => {
    const abre = !el.classList.contains('todas');
    empurra?.kill();
    empurra = null;
    el.classList.toggle('todas', abre);
    todas.setAttribute('aria-expanded', String(abre));
    rotulo.textContent = abre ? 'Ver menos' : contador();
    navegacao.forEach((botao) => { botao.disabled = abre; });
    if (abre) {
      const categorias = new Map();
      for (const li of orig) {
        const categoria = li.dataset.categoria;
        if (!categorias.has(categoria)) {
          const secao = document.createElement('section');
          secao.className = 'ferramentas__grupo';
          const titulo = document.createElement('h4');
          titulo.id = `tecnologias-${categorias.size}`;
          titulo.textContent = categoria;
          secao.setAttribute('aria-labelledby', titulo.id);
          const lista = document.createElement('ul');
          secao.append(titulo, lista);
          grupos.append(secao);
          categorias.set(categoria, lista);
        }
        categorias.get(categoria).append(li);
      }
      trilho.hidden = true;
      grupos.hidden = false;
    } else {
      // Return the same assembled layers to the rail, before its decorative copies.
      trilho.prepend(...orig);
      grupos.replaceChildren();
      grupos.hidden = true;
      trilho.hidden = false;
      poe();
    }
  });
}

// comparador: input range encima de todo (arrastrar, hacer clic, flechas del teclado); el.__poe(p) deja que el agente
// arrastre
function comparador(el) {
  const range = el.querySelector('.comp__range');
  el.__p = 50;
  el.__poe = (p) => {
    el.__p = Math.max(0, Math.min(100, p));
    el.style.setProperty('--p', `${el.__p}%`);
    range.value = String(Math.round(el.__p));
  };
  range.addEventListener('input', () => el.__poe(Number(range.value)));
  marcaToque(el);
}

// acordeón: uno abierto a la vez; hacer clic en el abierto lo cierra
function sanfona(lista) {
  const cabs = [...lista.querySelectorAll('.sanfona__cab')];
  cabs.forEach((cab) => cab.addEventListener('click', () => {
    const abre = cab.getAttribute('aria-expanded') !== 'true';
    for (const c of cabs) {
      const on = c === cab && abre;
      c.setAttribute('aria-expanded', String(on));
      const corpo = document.getElementById(c.getAttribute('aria-controls'));
      if (on && corpo.hidden) {
        corpo.hidden = false;
        corpo.classList.remove('entra');
        void corpo.offsetWidth;
        corpo.classList.add('entra');
      } else if (!on) corpo.hidden = true;
    }
  }));
  marcaToque(lista);
}

// formulario: arma el correo con lo que la persona escribió
function formulario(form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (form.hasAttribute('data-contacto-pendiente')) {
      document.querySelector('[data-aviso]').textContent = 'Contacto pendiente de completar.';
      return;
    }
    const d = new FormData(form);
    const corpo = `Nombre: ${d.get('nome')}\nCorreo: ${d.get('email')}\n\nQué se repite:\n${d.get('tarefa')}`;
    location.href = `${form.getAttribute('action')}?subject=${encodeURIComponent('Diagnóstico')}&body=${encodeURIComponent(corpo)}`;
  });
}

export function interface_() {
  document.querySelectorAll('.projetos').forEach(projetos);
  document.querySelectorAll('.ferramentas').forEach(ferramentas);
  document.querySelectorAll('.comp').forEach(comparador);
  document.querySelectorAll('.sanfona').forEach(sanfona);
  document.querySelectorAll('.form__corpo').forEach(formulario);
  // el play de la tarjeta del contacto es el "armar de nuevo" de la barra
  document.querySelector('.replay__play')?.addEventListener('click', () => document.querySelector('.barra__refaz')?.click());
}
