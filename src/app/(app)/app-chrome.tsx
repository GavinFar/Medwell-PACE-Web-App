import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { signOut } from "@/lib/auth/actions";
import { getCurrentUser } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";
import { Icon, icons } from "../(auth)/page-chrome";

// Header and footer for signed-in pages, in Krishna's design.
export function AppPage({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>

      <header className="site-header">
        <div className="container">
          {/* Straight to the front page, not "/": "/" sends signed-in people to their own page.
              landing.html is a static file, so this is a plain <a> instead of <Link>. */}
          <a className="logo" href="/landing.html" aria-label="Medwell PACE home">
            {/* unoptimized: the same file landing.html uses, so it is downloaded only once. */}
            <Image className="logo-img" src="/medwell-logo.png" alt="" width={600} height={216} loading="eager" unoptimized />
            <span className="logo-pace">PACE</span>
          </a>
          <nav className="header-actions" aria-label="Account">
            <Suspense fallback={null}>
              <UserChip />
            </Suspense>
            <form action={signOut}>
              <button type="submit" className="btn btn-secondary btn-small">
                Log out
              </button>
            </form>
          </nav>
        </div>
      </header>

      <main id="main" className="dash-main">
        <div className="container">{children}</div>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>© 2026 Medwell Solutions</p>
          <nav className="footer-links" aria-label="Footer">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Help &amp; Support</a>
          </nav>
        </div>
      </footer>
    </>
  );
}

async function UserChip() {
  const user = await getCurrentUser();
  if (!user) return null;
  const supabase = await createClient();
  const { data } = await supabase.from("profiles").select("display_name").eq("id", user.id).maybeSingle();
  const name = (data?.display_name as string | null | undefined) || user.email || "Your account";
  return (
    <Link className="user-chip" href="/account">
      <Icon>{icons.person}</Icon>
      <span>{name}</span>
    </Link>
  );
}
