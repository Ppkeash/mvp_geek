import Head from "next/head";
import AdminLayout from "../../components/Admin/AdminLayout";

export default function AdminProductos() {
  return (
    <>
      <Head>
        <title>Productos — GEEK DROP CRM</title>
      </Head>
      <AdminLayout activeSection="productos">
        <h1 className="admin-section-heading">Productos</h1>
        <p className="admin-section-sub">
          Gestión del catálogo — CRUD completo próximamente
        </p>
        <div className="admin-kpi-card" style={{ textAlign: "center", padding: "60px 20px" }}>
          <span style={{ fontSize: "48px", display: "block", marginBottom: "16px" }}>🚧</span>
          <span className="admin-kpi-label" style={{ fontSize: "16px" }}>
            Módulo en construcción
          </span>
          <span className="admin-kpi-sublabel" style={{ marginTop: "12px" }}>
            Aquí podrás crear, editar y eliminar productos del catálogo.
            <br />
            Incluirá subida de imágenes a Supabase Storage, validaciones y gestión de variantes.
          </span>
        </div>
      </AdminLayout>
    </>
  );
}
