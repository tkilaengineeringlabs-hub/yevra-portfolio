// En el dev de Vite el CSS entra por el JS: hasta aquí el <style> del index.html deja el body oculto y las transiciones
// apagadas. Se importa justo después de los CSS y antes del motion: muestra la página ya con el estilo y vuelve a
// encender las transiciones sin animar del estilo por defecto del navegador al de la página.
const raiz = document.documentElement;
raiz.classList.add('com-estilo');
void document.body.offsetHeight;
raiz.classList.add('assentou');
