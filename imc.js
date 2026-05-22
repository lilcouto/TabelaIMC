const form = document.querySelector(".formulario");
form.addEventListener("submit", receberIMC);
function receberIMC(evento) {
  evento.preventDefault();
  const peso = Number(document.querySelector("#peso").value);
  const resultado = document.querySelector(".resultado");
  const altura = Number(document.querySelector("#altura").value);
  console.log(123);

  let imc = peso / (altura * altura);

  if (peso == 0 || altura == 0) {
    resultado.innerHTML = `<p>Valores inválidos</p>`
  } else if (imc < 18.5) {
    resultado.innerHTML = `<p>Abaixo do peso</p>`;
  } else if (imc >= 18.5 && imc <= 24.9) {
    resultado.innerHTML = `<p>Peso normal</p>`;
  } else if (imc >= 25 && imc <= 29.9) {
    resultado.innerHTML = `<p>Sobrepeso</p>`;
  } else if (imc >= 30 && imc <= 34.9) {
    resultado.innerHTML = `<p>Obesidade grau 1</p>`;
  } else if (imc >= 35 && imc <= 39.9) {
    resultado.innerHTML = `<p>Obesidade grau 2</p>`;
  } else if (imc > 40) {
    resultado.innerHTML = `<p>Obesidade grau 3</p>`;
  }
}
