import "./infoPages.css";


export default function PoliticaPrivacidad() {
  return (
    <>
      <main className="lp-wrap">
        <header className="lp-header">
          <h1>Política de privacidad</h1>
          <p>Texto base para web. Ajusta los datos reales (responsable, email, finalidades, etc.).</p>
        </header>

        <section className="lp-card lp-legal">
          <h2>1. Responsable del tratamiento</h2>
          <p>
            <strong>Açai Love</strong> — Avenida Constitución 123, Villena - Alicante — NIF: 123456789.
            <br />
            Email de contacto: <strong>info@acailove.com</strong>
          </p>

          <h2>2. Datos que recopilamos</h2>
          <ul>
            <li>Datos de contacto: nombre, email, teléfono (si lo aportas).</li>
            <li>Datos de pedidos: dirección, productos, histórico de compras.</li>
            <li>Datos técnicos: IP, navegador y cookies (si aplica).</li>
          </ul>

          <h2>3. Finalidades</h2>
          <ul>
            <li>Gestionar consultas enviadas mediante formularios o email.</li>
            <li>Gestionar pedidos, pagos y atención al cliente.</li>
            <li>Mejorar la web y la experiencia (analítica, cookies si se usan).</li>
          </ul>

          <h2>4. Base legal</h2>
          <ul>
            <li>Ejecución de un contrato (gestión de pedidos).</li>
            <li>Consentimiento (formularios, newsletters si existieran).</li>
            <li>Interés legítimo (seguridad, mejora del servicio).</li>
          </ul>

          <h2>5. Conservación</h2>
          <p>
            Conservamos los datos el tiempo necesario para la finalidad y para cumplir obligaciones legales
            (por ejemplo, facturación).
          </p>

          <h2>6. Destinatarios</h2>
          <p>
            No cedemos tus datos a terceros salvo obligación legal o proveedores necesarios para prestar el servicio
            (por ejemplo, hosting, pasarelas de pago o mensajería).
          </p>

          <h2>7. Derechos</h2>
          <p>
            Puedes solicitar acceso, rectificación, supresión, oposición, limitación o portabilidad escribiendo a
            <strong> info@acailove.com</strong>. También puedes presentar una reclamación ante la autoridad de control
            correspondiente (AEPD en España).
          </p>

          <h2>8. Seguridad</h2>
          <p>
            Aplicamos medidas técnicas y organizativas razonables para proteger tus datos.
          </p>

          <h2>9. Cambios en esta política</h2>
          <p>
            Podemos actualizar esta política para adaptarla a cambios legales o técnicos. Publicaremos la versión vigente en esta página.
          </p>
        </section>
      </main>

  
    </>
  );
}
