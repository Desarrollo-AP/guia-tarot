import "./Combination.css";


const Combination = () => {
  return (
    <>
      <header className="header-tirada">
        Aqui aprenderas sobre como pedes tirar las cartas
      </header>
      <div className="div-principal-tirada">
        <p className="titulo-tirada">existen varios tipos de tirada como lo son: </p>
        <p className="descripcion-tiradas">Según la tarotista Rosa Elena Ortega, en su obra El
          Libro de los Ángeles (2022), las tiradas pueden hacerse de 4 maneras: cruz, pirámide, cruz celta y
          cruz patriarcal. La primera necesita 5 cartas para
          su lectura y las últimas tres, más de 12 cartas para
          su interpretación. Por otro lado, el señor Antonio
          Peralta, en su libro La Baraja spañola (2005), añade la tirada para una pregunta, la cual necesita de
          cuatro cartas para su lectura. En cuanto a Mary
          Packard, en El Tarot de Oro (2014), nos presenta
          una tirada con tan solo tres cartas, que facilita el
          aprendizaje y la comprensión de las mismas, permitiendo al consultante iniciarse en el mundo esotérico</p>
        <div className="tipos-tirada">
          <p className="titulo-tirada-carta">tirada de 3 cartas</p>
          <p className="clasificacion-tirada">• Pasado, presente y futuro.
            • Cuerpo, mente y espíritu.
            • Para empezar y continuar.
            • Situación, actitud y elementos clave.
            • Condiciones externas, situación actual y obstáculos.
          </p>
          <img src="./public/images/cartas/Carta2.webp" alt="" className="img-historia" />
        </div>
        <div className="tipos-tirada">
          <p className="titulo-tirada-carta">. Tirada en cruz</p>
          <p className="clasificacion-tirada">Carta 1: Trata sobre el presente y da una visión
            general.
            Carta 2: Fuerzas pasadas que aún te afectan.
            Carta 3: Tus objetivos futuros.
            Carta 4: Impulso oculto que generará conflicto
            para cumplir objetivos.
            Carta 5: Señala el resultado de la decisión, si la
            persona sigue determinado camino.
            Ejemplo 2
            Contexto
            La empresa de Sergio está llegando a la bancarrota,
            pero han surgido nuevas ideas y oportunidades de
            inversión que podrían funcionar.
            Pregunta
            Sergio pregunta: ¿Cómo saber qué oportunidad es
            la elección correcta?</p>
          <img src="./public/images/cartas/Carta19.webp" alt="" className="img-historia" />
        </div>
        <div className="tipos-tirada">
          <p className="titulo-tirada-carta">Tirada de la cruz celta </p>
          <p className="clasificacion-tirada">Carta 1: Representa a la persona que está consultando.
            Carta 2: Describe cómo el entorno influye en su vida.
            Carta 3: Apunta a las energías que se oponen.
            Carta 4: Refiere las experiencias vividas, desfavorables.
            Carta 5: Menciona obstáculos e imprevistos que van
            a suceder.
            Carta 6: Representa las situaciones que están a favor.
            Carta 7: Hace referencia al futuro cercano.
            Carta 8: Narra temor, emociones negativas e inseguridades del consultante.
            Carta 9: Representa la influencia de los familiares y los
            amigos en la vida del consultante.
            Carta 10: Se relaciona con los objetivos, sueños y proyectos que se tienen a futuro.
            Carta 11: Es la conexión, conclusión y respuesta de la
            tirada.</p>
          <img src="./public/images/cartas/Carta19.webp" alt="" className="img-historia" />
        </div>
        



      </div>

    </>
  )

};

export default Combination;
