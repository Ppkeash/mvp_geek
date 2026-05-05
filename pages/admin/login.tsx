/**
 * /admin/login — Admin CRM login page.
 * Uses Supabase Auth with email/password.
 */
import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Head from "next/head";
import Link from "next/link";
import { supabase } from "../../lib/supabaseClient";

export default function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);

  // If already logged in, redirect to dashboard
  useEffect(() => {
    const check = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        router.replace("/admin");
      } else {
        setCheckingSession(false);
      }
    };
    check();
  }, [router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const { data, error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (authError) {
      setError(
        authError.message === "Invalid login credentials"
          ? "Email o contraseña incorrectos"
          : authError.message
      );
      setLoading(false);
      return;
    }

    if (data.session) {
      router.replace("/admin");
    }
  };

  if (checkingSession) {
    return (
      <div className="admin-loading">
        <div className="admin-loading-spinner" />
        <p>Verificando sesión...</p>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>Iniciar Sesión — GEEK DROP CRM</title>
      </Head>
      <div className="admin-login-page">
        <div className="admin-login-card">
          <div className="admin-login-title">
            GEEK<span style={{ color: "#D4FF00" }}>DROP</span>
          </div>
          <p className="admin-login-subtitle">
            Panel de Administración
          </p>

          {error && (
            <div className="admin-login-error">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin}>
            <div className="admin-form-group">
              <label className="admin-form-label" htmlFor="admin-email">
                Correo electrónico
              </label>
              <input
                id="admin-email"
                type="email"
                className="admin-form-input"
                placeholder="admin@geekdrop.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
                autoFocus
              />
            </div>

            <div className="admin-form-group">
              <label className="admin-form-label" htmlFor="admin-password">
                Contraseña
              </label>
              <input
                id="admin-password"
                type="password"
                className="admin-form-input"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
              />
            </div>

            <button
              type="submit"
              className="admin-login-btn"
              disabled={loading}
            >
              {loading ? "Verificando..." : "Iniciar Sesión"}
            </button>
          </form>

          <div className="admin-login-footer">
            <Link href="/">
              <a>← Volver a la tienda</a>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
