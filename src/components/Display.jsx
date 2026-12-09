import React from "react";
import "./Display.css";

function Display({ history, value }) {
  return (
    <section className="display">
      <div className="history">{history}</div>
      <div className="main-value">{value}</div>
    </section>
  );
}

export default Display;
