/**
 * productService.ts — Unified data access layer for products.
 * 
 * Uses Supabase when credentials are configured, falls back to mock data.
 * This abstraction lets pages remain agnostic of the data source.
 */
import { supabase, isSupabaseConfigured } from "./supabaseClient";
import {
  mockProductos,
  Producto,
  Variante,
  franquicias as mockFranquicias,
} from "../data/mockProducts";

// ── Re-export types ──
export type { Producto, Variante };

/**
 * Fetch all active products with their variants from Supabase.
 * Falls back to mockProductos if Supabase is not configured.
 */
export async function fetchProductos(): Promise<Producto[]> {
  if (!isSupabaseConfigured()) {
    return mockProductos.filter((p) => p.activo && !p.deleted_at);
  }

  const { data, error } = await supabase
    .from("productos")
    .select("*, variantes(*)")
    .eq("activo", true)
    .is("deleted_at", null)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("[productService] Error fetching productos:", error.message);
    // Fallback to mock on error
    return mockProductos.filter((p) => p.activo && !p.deleted_at);
  }

  return mapSupabaseProducts(data || []);
}

/**
 * Fetch featured (destacado) products.
 */
export async function fetchProductosDestacados(): Promise<Producto[]> {
  if (!isSupabaseConfigured()) {
    return mockProductos.filter(
      (p) => p.activo && !p.deleted_at && p.destacado
    );
  }

  const { data, error } = await supabase
    .from("productos")
    .select("*, variantes(*)")
    .eq("activo", true)
    .eq("destacado", true)
    .is("deleted_at", null)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("[productService] Error fetching destacados:", error.message);
    return mockProductos.filter(
      (p) => p.activo && !p.deleted_at && p.destacado
    );
  }

  return mapSupabaseProducts(data || []);
}

/**
 * Fetch a single product by slug.
 */
export async function fetchProductBySlug(
  slug: string
): Promise<Producto | null> {
  if (!isSupabaseConfigured()) {
    return (
      mockProductos.find(
        (p) => p.slug === slug && p.activo && !p.deleted_at
      ) || null
    );
  }

  const { data, error } = await supabase
    .from("productos")
    .select("*, variantes(*)")
    .eq("slug", slug)
    .eq("activo", true)
    .is("deleted_at", null)
    .single();

  if (error || !data) {
    console.error("[productService] Error fetching product by slug:", error?.message);
    return (
      mockProductos.find(
        (p) => p.slug === slug && p.activo && !p.deleted_at
      ) || null
    );
  }

  return mapSupabaseProduct(data);
}

/**
 * Fetch products by franquicia.
 */
export async function fetchProductosByFranquicia(
  franquicia: string
): Promise<Producto[]> {
  if (!isSupabaseConfigured()) {
    return mockProductos.filter(
      (p) =>
        p.activo &&
        !p.deleted_at &&
        p.franquicia.toLowerCase() === franquicia.toLowerCase()
    );
  }

  const { data, error } = await supabase
    .from("productos")
    .select("*, variantes(*)")
    .eq("activo", true)
    .eq("franquicia", franquicia)
    .is("deleted_at", null)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("[productService] Error fetching by franquicia:", error.message);
    return mockProductos.filter(
      (p) =>
        p.activo &&
        !p.deleted_at &&
        p.franquicia.toLowerCase() === franquicia.toLowerCase()
    );
  }

  return mapSupabaseProducts(data || []);
}

/**
 * Fetch products by tipo_prenda (category).
 */
export async function fetchProductosByTipo(
  tipo: string
): Promise<Producto[]> {
  if (!isSupabaseConfigured()) {
    return mockProductos.filter(
      (p) =>
        p.activo &&
        !p.deleted_at &&
        p.tipo_prenda.toLowerCase() === tipo.toLowerCase()
    );
  }

  const { data, error } = await supabase
    .from("productos")
    .select("*, variantes(*)")
    .eq("activo", true)
    .ilike("tipo_prenda", tipo)
    .is("deleted_at", null)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("[productService] Error fetching by tipo:", error.message);
    return mockProductos.filter(
      (p) =>
        p.activo &&
        !p.deleted_at &&
        p.tipo_prenda.toLowerCase() === tipo.toLowerCase()
    );
  }

  return mapSupabaseProducts(data || []);
}

/**
 * Search products by name/description/franquicia.
 */
export async function searchProductos(query: string): Promise<Producto[]> {
  const term = query.toLowerCase().trim();
  if (!term) return [];

  if (!isSupabaseConfigured()) {
    return mockProductos.filter(
      (p) =>
        p.activo &&
        !p.deleted_at &&
        (p.nombre.toLowerCase().includes(term) ||
          p.descripcion.toLowerCase().includes(term) ||
          p.franquicia.toLowerCase().includes(term) ||
          p.tipo_prenda.toLowerCase().includes(term))
    );
  }

  // Use Supabase text search (ilike on multiple columns)
  const { data, error } = await supabase
    .from("productos")
    .select("*, variantes(*)")
    .eq("activo", true)
    .is("deleted_at", null)
    .or(
      `nombre.ilike.%${term}%,descripcion.ilike.%${term}%,franquicia.ilike.%${term}%,tipo_prenda.ilike.%${term}%`
    );

  if (error) {
    console.error("[productService] Error searching:", error.message);
    return mockProductos.filter(
      (p) =>
        p.activo &&
        !p.deleted_at &&
        (p.nombre.toLowerCase().includes(term) ||
          p.descripcion.toLowerCase().includes(term) ||
          p.franquicia.toLowerCase().includes(term))
    );
  }

  return mapSupabaseProducts(data || []);
}

/**
 * Fetch distinct franquicias.
 */
export async function fetchFranquicias(): Promise<string[]> {
  if (!isSupabaseConfigured()) {
    return mockFranquicias;
  }

  const { data, error } = await supabase
    .from("productos")
    .select("franquicia")
    .eq("activo", true)
    .is("deleted_at", null);

  if (error || !data) {
    return mockFranquicias;
  }

  const unique = [...new Set(data.map((d: any) => d.franquicia))].sort();
  return unique as string[];
}

// ═══════════════════════════════════════════════════
// Mapping helpers — Supabase rows → Producto type
// ═══════════════════════════════════════════════════

function mapSupabaseProduct(row: any): Producto {
  return {
    id: row.id,
    tenant_id: row.tenant_id,
    nombre: row.nombre,
    slug: row.slug,
    descripcion: row.descripcion,
    precio: Number(row.precio),
    tipo_prenda: row.tipo_prenda,
    franquicia: row.franquicia,
    imagenes: row.imagenes || [],
    activo: row.activo,
    destacado: row.destacado,
    created_at: row.created_at,
    updated_at: row.updated_at,
    deleted_at: row.deleted_at,
    variantes: (row.variantes || []).map((v: any) => ({
      id: v.id,
      producto_id: v.producto_id,
      talla: v.talla,
      stock: Number(v.stock),
      sku: v.sku,
    })),
  };
}

function mapSupabaseProducts(rows: any[]): Producto[] {
  return rows.map(mapSupabaseProduct);
}
