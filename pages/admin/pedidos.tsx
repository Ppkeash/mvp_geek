import Head from "next/head";
import AdminLayout from "../../components/Admin/AdminLayout";

export default function AdminPedidos() {
  return (
    <>
      <Head>
        <title>Pedidos — GEEK DROP CRM</title>
      </Head>
      <AdminLayout activeSection="pedidos">
        <h1 className="admin-section-heading">Pedidos</h1>
        <p className="admin-section-sub">
          Tablero Kanban de pedidos — próximamente
        </p>
        <div className="admin-kpi-card" style={{ textAlign: "center", padding: "60px 20px" }}>
          <span style={{ fontSize: "48px", display: "block", marginBottom: "16px" }}>🚧</span>
          <span className="admin-kpi-label" style={{ fontSize: "16px" }}>
            Módulo en construcción
          </span>
          <span className="admin-kpi-sublabel" style={{ marginTop: "12px" }}>
            Aquí verás el tablero Kanban con columnas: Nuevo → Pagado → En Preparación → Despachado.
            <br />
            Incluirá Drag & Drop y notificaciones en tiempo real vía Supabase Realtime.
          </span>
        </div>
      </AdminLayout>
    </>
  );
}
