import { useState } from "react";
import "./App.css";

function App() {
  let [numeroSecreto, setNumeroSecreto] = useState(null);
  const [intento, setIntento] = useState(0);
  function GenerarNumero() {
    if (numeroSecreto === null) {
      const numero = Math.floor(Math.random() * 100) + 1;
      const card = document.getElementsByClassName("resultado")[0];
      card.textContent = "?";
      setNumeroSecreto(numero);
    }
  }
  function CompararNumero() {
    const valor = document.getElementById("numeroUsuario").value.trim();
    const numeroUsuario = Number(valor);

    if (numeroSecreto === null) return;

    if (
      !Number.isInteger(numeroUsuario) ||
      numeroUsuario < 1 ||
      numeroUsuario > 100
    ) {
      document.getElementById("pista").textContent =
        "Ingresá un número del 1 al 100.";
      return;
    }
    const numeroIntento = intento + 1;
    setIntento(numeroIntento);
    if (numeroUsuario === numeroSecreto) {
      const modal = document.getElementsByClassName("modal-victoria")[0];
      const card = document.getElementsByClassName("resultado")[0];
      modal.classList.remove("d-none");
      modal.classList.add("d-block");
      setTimeout(() => {
        modal.classList.remove("d-block");
        modal.classList.add("d-none");
      }, 4000);
      card.textContent = numeroUsuario;
    } else if (numeroUsuario < numeroSecreto) {
      const modal = (document.getElementById("pista").textContent =
        "Tu numero es menor al numero secreto");
    } else{
      const modal = (document.getElementById("pista").textContent =
        "Tu numero es mayor al numero secreto");
    }
   if (numeroIntento >= 10 && numeroUsuario !== numeroSecreto) { 
      const modal = document.getElementsByClassName("modal-derrota")[0];
      const card = document.getElementsByClassName("resultado")[0];
      modal.classList.remove("d-none");
      modal.classList.add("d-block");
      setTimeout(() => {
        modal.classList.remove("d-block");
        modal.classList.add("d-none");
      }, 4000);
      card.textContent = numeroUsuario;
      numeroSecreto = null;
    }
  }

  return (
    <>
      <div className="card text-center p-3 mb-2 bg-dark text-white">
        <div className="card-body">
          <h1 className="text-primary mb-auto">Juego de adivinanza</h1>
          <p className="text-primary-emphasis mb-5 ">
            Adivina el numero secreto
          </p>
          <div className="card  mb-5 bg-secondary text-white py-5">
            <h2 className="resultado text-secundary-emphasis"></h2>
            <h4>NUMERO SECRETO</h4>
          </div>
          <button
            type="button"
            className="btn btn-primary w-100"
            onClick={GenerarNumero}
          >
            Generar numero
          </button>
          <section id="spacer by-5">
            <h4 className="text-start">Escribi tu numero</h4>
            <div class="input-group mb-3">
              <input
                id="numeroUsuario"
                type="text"
                class="form-control bg-secondary text-white border-dark"
                placeholder="..."
                aria-label="..."
                aria-describedby="button-addon2
                "
              />
              <button
                class="btn btn-outline-secondary"
                type="button"
                id="button-addon2"
                onClick={CompararNumero}
              >
                Comprobar
              </button>
              <p className="text-secondary d-block w-100 text-start my-2">
                Intento numero {intento}{" "}
              </p>
              <p
                className="text-secondary d-block w-100 text-start my-2"
                id="pista"
              ></p>
            </div>
          </section>
        </div>
      </div>
      <div class="modal modal-victoria d-none " tabindex="-1">
        <div class="modal-dialog">
          <div class="modal-content bg-success">
            <div class="modal-header">
              <h5 class="modal-title text-center">ADIVINASTE!!!</h5>
            </div>
            <div class="modal-body  my-5">
              <p>Haz adivinado el numero: {numeroSecreto}</p>
            </div>
          </div>
        </div>
      </div>
      <div class="modal modal-derrota d-none " tabindex="-1">
        <div class="modal-dialog ">
          <div class="modal-content bg-danger">
            <div class="modal-header">
              <h5 class="modal-title text-center">NO ADIVINASTE!!</h5>
            </div>
            <div class="modal-body  my-5">
              <p>No haz adivinado el numero: {numeroSecreto}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
