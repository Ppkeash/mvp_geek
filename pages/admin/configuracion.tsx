import Head from "next/head";
import AdminLayout from "../../components/Admin/AdminLayout";

export default function AdminConfiguracion() {
  return (
    <>
      <Head>
        <title>Configuración — GEEK DROP CRM</title>
      </Head>
      <AdminLayout activeSection="configuracion">
        <h1 className="admin-section-heading">Configuración</h1>
        <p className="admin-section-sub">
          Ajustes de la tienda y perfil de administrador
        </p>
        <div className="admin-kpi-card" style={{ textAlign: "center", padding: "60px 20px" }}>
          <span style={{ fontSize: "48px", display: "block", marginBottom: "16px" }}>🚧</span>
          <span className="admin-kpi-label" style={{ fontSize: "16px" }}>
            Módulo en construcción
          </span>
          <span className="admin-kpi-sublabel" style={{ marginTop: "12px" }}>
            Aquí podrás configurar el perfil de la tienda, logo, redes sociales,
            <br />
            número de WhatsApp, políticas de envío y más.
          </span>
        </div>
      </AdminLayout>
    </>
  );
}
