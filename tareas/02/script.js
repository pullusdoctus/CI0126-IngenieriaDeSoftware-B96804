function ShowMore() {
  const [showingMore, setShowingMore] = React.useState(false);
  return React.createElement(
    "div",
    null,
    React.createElement(
      "button",
      { onClick: () => setShowingMore(!showingMore) },
      showingMore ? "Ver menos" : "Ver más"
    ),
    showingMore ? React.createElement(
      "p",
      null,
      "Además de la tortuga, Oro tiene otras mascotas que viven con él en una cueva del Amazonas. Entre ellas hay gatos, perros y loros."
    ) : null
  );
}

const showMoreRoot
  = ReactDOM.createRoot(document.getElementById("show-more"));
showMoreRoot.render(React.createElement(ShowMore));

function Modal() {
  return React.createElement(
    "div",
    null,
    React.createElement(
      "button",
      {
        "data-bs-toggle": "modal",
        "data-bs-target": "#oro-modal"
      },
      "¿Sabías qué...?"
    ),
    React.createElement(
      "div",
      { id: "oro-modal", className: "modal" },
      React.createElement(
        "div",
        { className: "modal-dialog" },
        React.createElement(
          "div",
          { className: "modal-content" },
          React.createElement(
            "p",
            null,
            "Oro es un hermitaño con más de 140 años que ha descubierto el secreto de la inmortalidad."
          ),
          React.createElement(
            "button",
            { "data-bs-dismiss": "modal" },
            "Cerrar"
          )
        )
      )
    )
  );
}

const modalRoot
  = ReactDOM.createRoot(document.getElementById("modal"));
modalRoot.render(React.createElement(Modal));

function Carousel() {
  return React.createElement(
    "div",
    { id: "oro-carousel", className: "carousel slide" },
    React.createElement(
      "div",
      { className: "carousel-inner" },
      React.createElement(
        "div",
        { className: "carousel-item active" },
        React.createElement(
          "img",
          {
            className: "d-block w-100",
            src: "https://static.wikia.nocookie.net/streetfighter/images/d/d1/OroSFIII.png/revision/latest/scale-to-width-down/1000?cb=20200122211924",
            alt: "Oro en Street Fighter III"
          }
        ),
        React.createElement(
          "p",
          { className: "carousel-caption-below" },
          "Oro en Street Fighter III"
        )
      ),
      React.createElement(
        "div",
        { className: "carousel-item" },
        React.createElement(
          "img",
          {
            className: "d-block w-100",
            src: "https://static.wikia.nocookie.net/streetfighter/images/e/e8/OroSFIII2nd.jpg/revision/latest?cb=20080515025910",
            alt: "Oro en Street Fighter III: 2nd Impact"
          }
        ),
        React.createElement(
          "p",
          { className: "carousel-caption-below" },
          "Oro en Street Fighter III: 2nd Impact"
        )
      ),
      React.createElement(
        "div",
        { className: "carousel-item" },
        React.createElement(
          "img",
          {
            className: "d-block w-100",
            src: "https://static.wikia.nocookie.net/streetfighter/images/f/fa/Oro-Portrait-3rdStrike.jpg/revision/latest?cb=20161016013226",
            alt: "Oro en Street Fighter III: 3rd Strike"
          }
        ),
        React.createElement(
          "p",
          { className: "carousel-caption-below" },
          "Oro en Street Fighter III: 3rd Strike"
        )
      ),
      React.createElement(
        "div",
        { className: "carousel-item" },
        React.createElement(
          "img",
          {
            className: "d-block w-100",
            src: "https://static.wikia.nocookie.net/streetfighter/images/0/03/SFV_Oro1.jpg/revision/latest/scale-to-width-down/1000?cb=20200805184401",
            alt: "Oro en Street Fighter V"
          }
        ),
        React.createElement(
          "p",
          { className: "carousel-caption-below" },
          "Oro en Street Fighter V"
        )
      )
    ),
    React.createElement(
      "button",
      {
        className: "carousel-control-prev",
        type: "button",
        "data-bs-target": "#oro-carousel",
        "data-bs-slide": "prev"
      },
      React.createElement(
        "span",
        { className: "carousel-control-prev-icon" }
      ),
      React.createElement(
        "span",
        { className: "visually-hidden" },
        "Anterior"
      )
    ),
    React.createElement(
      "button",
      {
        className: "carousel-control-next",
        type: "button",
        "data-bs-target": "#oro-carousel",
        "data-bs-slide": "next"
      },
      React.createElement(
        "span",
        { className: "carousel-control-next-icon" }
      ),
      React.createElement(
        "span",
        { className: "visually-hidden" },
        "Siguiente"
      )
    )
  );
}

const carrouselRoot
  = ReactDOM.createRoot(document.getElementById("carousel"));
carrouselRoot.render(React.createElement(Carousel));

function Form() {
  const [name, setName] = React.useState("");
  const [nameError, setNameError] = React.useState("");

  const [mail, setMail] = React.useState("");
  const [mailError, setMailError] = React.useState("");

  const [age, setAge] = React.useState("");
  const [ageError, setAgeError] = React.useState("");

  const [comment, setComment] = React.useState("");

  function validateName() {
    if (name.length < 2) {
      setNameError("El nombre debe tener al menos 2 caracteres");
    } else {
      setNameError("");
    }
  }

  function validateMail(e) {
    if (e.target.validity.valid) {
      setMailError("");
    } else {
      setMailError("Correo inválido");
    }
  }

  function validateAge(e) {
    if (e.target.validity.valid && age >= 18 && age <= 120) {
      setAgeError("");
    } else {
      setAgeError("Edad inválida");
    }
  }

  function submitMsg(e) {
    console.log("Literal no voy a hacer nada con esta info");
  }

  return React.createElement(
    "form",
    null,

    // Name field
    React.createElement(
      "div",
      { className: "form-line" },

      React.createElement(
        "p",
        null,
        "Ingrese su nombre: "
      ),

      React.createElement(
        "input",
        {
          type: "text",
          value: name,
          onChange: (e) => setName(e.target.value),
          onBlur: validateName
        }
      ),
      nameError ?
        React.createElement(
          "p",
          { className: "form-error" },
          nameError
        ) : null
    ),

    // Mail field
    React.createElement(
      "div",
      { className: "form-line" },
      React.createElement(
        "p",
        null,
        "Ingrese su correo: "
      ),
      React.createElement(
        "input",
        {
          type: "email",
          value: mail,
          required: true,
          onChange: (e) => setMail(e.target.value),
          onBlur: validateMail
        }
      ),
      mailError ?
        React.createElement(
          "p",
          { className: "form-error" },
          mailError
        ) : null
    ),

    // Age field
    React.createElement(
      "div",
      { className: "form-line" },
      React.createElement(
        "p",
        null,
        "Ingrese su edad: "
      ),
      React.createElement(
        "input",
        {
          type: "number",
          value: age,
          onChange: (e) => setAge(e.target.value),
          onBlur: validateAge
        }
      ),
      ageError ?
        React.createElement(
          "p",
          { className: "form-error" },
          ageError
        ) : null
    ),

    // Oro knowledge
    React.createElement(
      "div",
      { className: "form-line" },
      React.createElement(
        "p",
        null,
        "¿Tenía conocimiento de Oro? "
      ),
      React.createElement(
        "label",
        null,
        React.createElement(
          "input",
          {
            type: "radio",
            name: "oro-knowledge",
            value: "Sí",
          }
        ),
        "Sí",
      ),
      React.createElement(
        "label",
        null,
        React.createElement(
          "input",
          {
            type: "radio",
            name: "oro-knowledge",
            value: "No",
          }
        ),
        "No",
      )
    ),

    // Oro likeability
    React.createElement(
      "div",
      { className: "form-line" },
      React.createElement(
        "p",
        null,
        "¿Le gustó Oro? "
      ),
      React.createElement(
        "label",
        null,
        React.createElement(
          "input",
          {
            type: "radio",
            name: "oro-likeability",
            value: "Sí",
          }
        ),
        "Sí",
      ),
      React.createElement(
        "label",
        null,
        React.createElement(
          "input",
          {
            type: "radio",
            name: "oro-likeability",
            value: "No",
          }
        ),
        "No",
      )
    ),

    // Comment
    React.createElement(
      "div",
      { className: "form-line" },
      React.createElement(
        "p",
        null,
        "Comentario: "
      ),
      React.createElement(
        "textarea",
        {
          name: "comment",
          value: comment,
          onChange: (e) => setComment(e.target.value),
        }
      )
    ),

    // Submit button
    React.createElement(
      "div",
      { className: "form-line" },
      React.createElement(
        "button",
        {
          type: "submit",
          onClick: submitMsg,
        },
        "Enviar"
      )
    ),
  );
}

const formRoot
  = ReactDOM.createRoot(document.getElementById("form"));
formRoot.render(React.createElement(Form));

function Trivia() {
  const facts = [
    "Oro es uno de los únicos tres personajes de Street Fighter que se impone una desventaja a propósito.",
    "El nombre de Oro probablemente viene del metal, debido a que es del mismo color que su piel.",
    "Oro mide 161 centímetros.",
    "Oro está enamorado de Rose.",
    "Oro está inspirado en Hélio Gracie, el fundador del Jiu-Jitsu brasileño. A pesar de tener un brazo roto, Gracie siguió entrenando."
  ]
  const [fact, setFact] = React.useState("");

  function getRandomFact() {
    const randomIndex = Math.floor(Math.random() * facts.length);
    setFact(facts[randomIndex]);
  }
  return React.createElement(
    "div",
    null,
    React.createElement(
      "button",
      { onClick: getRandomFact },
      "Obtener hecho aleatorio"
    ),
    fact ? React.createElement(
      "p",
      null,
      fact
    ) : null
  );
}

const triviaRoot
  = ReactDOM.createRoot(document.getElementById("trivia"));
triviaRoot.render(React.createElement(Trivia));
