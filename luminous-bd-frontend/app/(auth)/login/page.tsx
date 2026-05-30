import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { AuthForm } from "@/components/auth/AuthForm";
import { Navbar } from "@/components/layout/Navbar";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const { tab } = await searchParams;
  const initialTab = tab === "register" ? "register" : "login";
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
        
      {/* Left brand panel */}
      <div className="relative hidden overflow-hidden lg:block">
        <ImagePlaceholder
          src="/images/hero/rickshaw-hero.png"
          alt="Luminous BD electric rickshaw"
          sizes="50vw"
          className="absolute inset-0 h-full w-full"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-base via-base/70 to-base/30" />
        <div className="relative flex h-full flex-col justify-between p-10">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand text-xl font-black text-base">
              L
            </div>
            <div className="leading-tight">
              <div className="text-sm font-bold text-text-primary">Luminous BD Ltd</div>
              <div className="text-[10px] text-text-secondary">Electric Mobility Solutions</div>
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-bold">
              Powering a <span className="text-brand">Greener</span> Tomorrow
            </h2>
            <p className="mt-2 max-w-sm text-sm text-text-secondary">
              Manage your electric vehicles, orders, parts and customers seamlessly from one
              powerful dashboard.
            </p>
          </div>
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex items-center justify-center p-6 lg:p-10">
        <AuthForm initialTab={initialTab} />
       </div>
    </div>
  );
}