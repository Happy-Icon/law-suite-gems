import { createClient } from "@supabase/supabase-js";
import { FALLBACK_ATTORNEYS, FALLBACK_POSTS, type PublicAttorney, type PublicPost } from "./site-data";

function getPublicSupabase() {
  const url =
    (typeof process !== "undefined" ? process.env["SUPABASE_URL"] : undefined) ||
    import.meta.env["VITE_SUPABASE_URL"];
  const key =
    (typeof process !== "undefined" ? process.env["SUPABASE_PUBLISHABLE_KEY"] || process.env["SUPABASE_ANON_KEY"] : undefined) ||
    import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"] ||
    import.meta.env["VITE_SUPABASE_ANON_KEY"];

  if (!url || !key) return null;
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export async function fetchPublishedAttorneys(): Promise<PublicAttorney[]> {
  const sb = getPublicSupabase();
  if (!sb) return FALLBACK_ATTORNEYS;
  try {
    const { data, error } = await sb
      .from("cms_attorneys")
      .select("id, slug, full_name, role_title, short_bio, full_bio, specializations, education, admissions, email, phone, photo_path, cv_path, display_order")
      .eq("is_published", true)
      .order("display_order", { ascending: true });
    if (error || !data || data.length === 0) return FALLBACK_ATTORNEYS;
    return data as PublicAttorney[];
  } catch {
    return FALLBACK_ATTORNEYS;
  }
}

export async function fetchAttorneyBySlug(slug: string): Promise<PublicAttorney | null> {
  const list = await fetchPublishedAttorneys();
  return list.find((a) => a.slug === slug) ?? null;
}

export async function fetchPublishedPosts(): Promise<PublicPost[]> {
  const sb = getPublicSupabase();
  if (!sb) return FALLBACK_POSTS;
  try {
    const { data, error } = await sb
      .from("cms_posts")
      .select("id, slug, title, excerpt, content_md, category, cover_image_path, published_at, author:cms_attorneys(full_name)")
      .eq("status", "published")
      .order("published_at", { ascending: false });
    if (error || !data || data.length === 0) return FALLBACK_POSTS;
    return data.map((row) => {
      const author = Array.isArray(row.author) ? row.author[0] : row.author;
      return {
        id: row.id,
        slug: row.slug,
        title: row.title,
        excerpt: row.excerpt,
        content_md: row.content_md,
        category: row.category,
        cover_image_path: row.cover_image_path,
        published_at: row.published_at,
        author_name: author?.full_name ?? "C & E Editorial",
      };
    });
  } catch {
    return FALLBACK_POSTS;
  }
}

export async function fetchPostBySlug(slug: string): Promise<PublicPost | null> {
  const posts = await fetchPublishedPosts();
  return posts.find((p) => p.slug === slug) ?? null;
}

export function getConsultationEndpoint(): string | null {
  const url = import.meta.env["VITE_SUPABASE_URL"];
  if (!url) return null;
  return `${url.replace(/\/+$/, "")}/functions/v1/submit-consultation`;
}
