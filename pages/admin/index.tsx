/**
 * /admin — Dashboard principal del CRM.
 * Muestra KPIs en tiempo real desde Supabase.
 */
import { GetServerSideProps } from "next";
import Head from "next/head";
import AdminLayout from "../../components/Admin/AdminLayout";
import { supabase } from "../../lib/supabaseClient";

type Metrics = {
  totalProductos: number;
  totalVariantes: number;
  stockGlobal: number;
  productosStockCritico: number;
  productosCriticosDetalle: Array<{
    nombre: string;
    slug: string;
    franquicia: string;
    talla: string;
    stock: number;
  }>;
};

type Props = {
  metrics: Metrics;
};

export default function AdminDashboard({ metrics }: Props) {
  return (
    <>
      <Head>
        <title>Dashboard — GEEK DROP CRM</title>
      </Head>
      <AdminLayout activeSection="dashboard">
        <h1 className="admin-section-heading">Dashboard</h1>
        <p className="admin-section-sub">
          Vista general de tu tienda — datos en tiempo real desde Supabase
        </p>

        {/* ── KPI Cards ── */}
        <div className="admin-kpi-grid">
          <div className="admin-kpi-card">
            <span className="admin-kpi-icon">📦</span>
            <span className="admin-kpi-value">{metrics.totalProductos}</span>
            <span className="admin-kpi-label">Productos Activos</span>
            <span className="admin-kpi-sublabel">
              {metrics.totalVariantes} variantes en catálogo
            </span>
          </div>

          <div className="admin-kpi-card">
            <span className="admin-kpi-icon">🏷️</span>
            <span className="admin-kpi-value">
              {metrics.stockGlobal.toLocaleString("es-CO")}
            </span>
            <span className="admin-kpi-label">Unidades en Stock</span>
            <span className="admin-kpi-sublabel">
              Stock total acumulado de todas las tallas
            </span>
          </div>

          <div
            className={`admin-kpi-card ${
              metrics.productosStockCritico > 0 ? "admin-kpi-card--alert" : ""
            }`}
          >
            <span className="admin-kpi-icon">
              {metrics.productosStockCritico > 0 ? "🔴" : "🟢"}
            </span>
            <span className="admin-kpi-value">
              {metrics.productosStockCritico}
            </span>
            <span className="admin-kpi-label">Stock Crítico</span>
            <span className="admin-kpi-sublabel">
              {metrics.productosStockCritico > 0
                ? "Productos con al menos una talla en stock 0"
                : "Todos los productos tienen stock disponible"}
            </span>
          </div>
        </div>

        {/* ── Critical Stock Table ── */}
        {metrics.productosCriticosDetalle.length > 0 && (
          <>
            <h2
              className="admin-section-heading"
              style={{ fontSize: "22px", marginTop: "16px" }}
            >
              ⚠️ Detalle de Stock Crítico
            </h2>
            <p className="admin-section-sub">
              Productos con tallas agotadas que siguen activos en el catálogo
            </p>
            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Producto</th>
                    <th>Franquicia</th>
                    <th>Talla</th>
                    <th>Stock</th>
                  </tr>
                </thead>
                <tbody>
                  {metrics.productosCriticosDetalle.map((item, idx) => (
                    <tr key={`${item.slug}-${item.talla}-${idx}`}>
                      <td style={{ color: "#fff", fontWeight: 500 }}>
                        {item.nombre}
                      </td>
                      <td>
                        <span className="admin-badge admin-badge--lime">
                          {item.franquicia}
                        </span>
                      </td>
                      <td>{item.talla}</td>
                      <td>
                        <span
                          className={`admin-badge ${
                            item.stock === 0
                              ? "admin-badge--red"
                              : "admin-badge--orange"
                          }`}
                        >
                          {item.stock === 0 ? "AGOTADO" : `${item.stock} uds`}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* ── Quick Links ── */}
        <div style={{ marginTop: "40px" }}>
          <h2
            className="admin-section-heading"
            style={{ fontSize: "22px" }}
          >
            Acciones Rápidas
          </h2>
          <div className="admin-kpi-grid" style={{ marginTop: "16px" }}>
            <div
              className="admin-kpi-card"
              style={{ cursor: "pointer", textAlign: "center" }}
            >
              <span className="admin-kpi-icon">📦</span>
              <span className="admin-kpi-label" style={{ color: "#D4FF00" }}>
                Gestionar Productos
              </span>
              <span className="admin-kpi-sublabel">CRUD — Próximamente</span>
            </div>
            <div
              className="admin-kpi-card"
              style={{ cursor: "pointer", textAlign: "center" }}
            >
              <span className="admin-kpi-icon">🛒</span>
              <span className="admin-kpi-label" style={{ color: "#D4FF00" }}>
                Ver Pedidos
              </span>
              <span className="admin-kpi-sublabel">Kanban — Próximamente</span>
            </div>
            <div
              className="admin-kpi-card"
              style={{ cursor: "pointer", textAlign: "center" }}
            >
              <span className="admin-kpi-icon">🌐</span>
              <span className="admin-kpi-label" style={{ color: "#D4FF00" }}>
                Ver Tienda
              </span>
              <span className="admin-kpi-sublabel">
                <a
                  href="/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#888" }}
                >
                  Abrir en nueva pestaña →
                </a>
              </span>
            </div>
          </div>
        </div>
      </AdminLayout>
    </>
  );
}

export const getServerSideProps: GetServerSideProps = async () => {
  // 1. Total active products
  const { count: totalProductos } = await supabase
    .from("productos")
    .select("*", { count: "exact", head: true })
    .eq("activo", true)
    .is("deleted_at", null);

  // 2. Total variants and global stock
  const { data: variantesData } = await supabase
    .from("variantes")
    .select("stock, producto_id");

  const totalVariantes = variantesData?.length || 0;
  const stockGlobal =
    variantesData?.reduce((sum, v) => sum + (v.stock || 0), 0) || 0;

  // 3. Products with critical stock (at least one variant with stock = 0)
  const { data: criticalData } = await supabase
    .from("variantes")
    .select("talla, stock, producto_id, productos!inner(nombre, slug, franquicia, activo)")
    .eq("stock", 0)
    .eq("productos.activo", true);

  const productosCriticosIds = new Set<string>();
  const productosCriticosDetalle: Props["metrics"]["productosCriticosDetalle"] = [];

  if (criticalData) {
    criticalData.forEach((item: any) => {
      productosCriticosIds.add(item.producto_id);
      productosCriticosDetalle.push({
        nombre: item.productos.nombre,
        slug: item.productos.slug,
        franquicia: item.productos.franquicia,
        talla: item.talla,
        stock: item.stock,
      });
    });
  }

  const metrics: Metrics = {
    totalProductos: totalProductos || 0,
    totalVariantes,
    stockGlobal,
    productosStockCritico: productosCriticosIds.size,
    productosCriticosDetalle: productosCriticosDetalle.slice(0, 20),
  };

  return {
    props: {
      metrics,
    },
  };
};
