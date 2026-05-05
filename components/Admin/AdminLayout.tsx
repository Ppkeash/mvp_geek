/**
 * AdminLayout — Wraps all /admin pages with sidebar navigation and auth protection.
 * Styled in a clean, data-dense dark theme (institutional, not storefront-animated).
 */
import { useEffect, useState, ReactNode } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import { supabase } from "../../lib/supabaseClient";
import { tenantConfig } from "../../lib/tenant.config";

type Props = {
  children: ReactNode;
  activeSection?: string;
};

const navItems = [
  { key: "dashboard", label: "Dashboard", href: "/admin", icon: "📊" },
  { key: "productos", label: "Productos", href: "/admin/productos", icon: "📦" },
  { key: "pedidos", label: "Pedidos", href: "/admin/pedidos", icon: "🛒" },
  { key: "configuracion", label: "Configuración", href: "/admin/configuracion", icon: "⚙️" },
];

export default function AdminLayout({ children, activeSection = "dashboard" }: Props) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();

      if (!session) {
        router.replace("/admin/login");
        return;
      }

      setUserEmail(session.user?.email || null);
      setLoading(false);
    };

    checkAuth();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (!session) {
          router.replace("/admin/login");
        }
      }
    );

    return () => subscription.unsubscribe();
  }, [router]);

  const handleLogout = async () => {
    if (window.confirm("¿Estás seguro de que deseas cerrar sesión?")) {
      await supabase.auth.signOut();
      router.replace("/admin/login");
    }
  };

  if (loading) {
    return (
      <div className="admin-loading">
        <div className="admin-loading-spinner" />
        <p>Cargando panel...</p>
      </div>
    );
  }

  return (
    <div className="admin-layout">
      {/* Mobile topbar */}
      <div className="admin-mobile-topbar">
        <button
          className="admin-hamburger"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          aria-label="Abrir menú"
        >
          ☰
        </button>
        <span className="admin-mobile-brand">
          GEEK<span className="admin-brand-accent">DROP</span> CRM
        </span>
      </div>

      {/* Sidebar overlay (mobile) */}
      {sidebarOpen && (
        <div
          className="admin-sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`admin-sidebar ${sidebarOpen ? "admin-sidebar--open" : ""}`}>
        <div className="admin-sidebar-brand">
          <Link href="/admin">
            <a>
              <span className="admin-brand-text">
                GEEK<span className="admin-brand-accent">DROP</span>
              </span>
              <span className="admin-brand-sub">Panel CRM</span>
            </a>
          </Link>
        </div>

        <nav className="admin-nav">
          {navItems.map((item) => (
            <Link href={item.href} key={item.key}>
              <a
                className={`admin-nav-item ${
                  activeSection === item.key ? "admin-nav-item--active" : ""
                }`}
                onClick={() => setSidebarOpen(false)}
              >
                <span className="admin-nav-icon">{item.icon}</span>
                <span className="admin-nav-label">{item.label}</span>
              </a>
            </Link>
          ))}
        </nav>

        <div className="admin-sidebar-footer">
          <Link href="/">
            <a className="admin-nav-item admin-nav-item--ghost" target="_blank">
              <span className="admin-nav-icon">🌐</span>
              <span className="admin-nav-label">Ver Tienda</span>
            </a>
          </Link>
          <div className="admin-user-info">
            <span className="admin-user-email">{userEmail}</span>
            <button
              className="admin-logout-btn"
              onClick={handleLogout}
            >
              Cerrar Sesión
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        {children}
      </main>
    </div>
  );
}
