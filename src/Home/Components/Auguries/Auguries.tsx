import React from "react";
import "./Auguries.css";
const Auguries = () => {
  return (
    <>
      <header className="header-auguries">
        <p>Ha llegado a los augurios</p>
      </header>
      <main className="main-augurios">
        <div className="body-augurios">
          <p className="titulo-principal-augurios">Malos augurios </p>
          <img src="./public/images/cartas/Carta7.webp" alt="" className="img-auguries" />
          <div>
            <p className="puntos-augurios-malos">• Si se tiene un mal presentimiento. </p>
            <p className="puntos-augurios-malos">• Escuchar el aullido de un perro.</p>
            <p className="puntos-augurios-malos">• Durante la consulta se desencadena una fuerte
            lluvia</p>
            <p className="puntos-augurios-malos">El llanto de un bebé (es de mala suerte). </p>
            <p className="puntos-augurios-malos">• Pies o manos cruzadas. </p>
            <p className="puntos-augurios-malos">• Interrupción de la lectura.</p>
            <img src="./public/images/cartas/Carta13.webp" alt="" className="img-auguries" />
            <img src="./public/images/cartas/Carta12.webp" alt="" className="img-auguries" />
            

          </div>
        </div>

      </main>
    </>
  );
};

export default Auguries;
