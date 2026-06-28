import { Plug } from '../icons/plug';
import { ShieldZap } from '../icons/shield-zap';
import { Sparkling } from '../icons/sparkling';
import { AuthFeatureRow } from './auth-feature-row';

export function AuthSideBanner() {
  return (
    <div className="inline-flex h-full w-full max-w-[476px] flex-col items-center justify-center gap-[50px] p-5">
      <div className="flex flex-col items-start justify-start gap-4">
        {/* 🌟 FIXED: Swapped out Novu SVG branding for your clean custom local corporate asset logotype */}
        <div className="inline-flex items-center justify-start gap-3">
          <img src="/assets/images/logo.png" className="w-32 object-contain" alt="Platform Logo" />
        </div>

        <div className="flex hidden flex-col items-start justify-start gap-4 md:block">
          <div className="flex flex-col items-start justify-start gap-1.5 self-stretch">
            <div className="text-2xl font-medium leading-8 text-neutral-950">
              Welcome to the Touchvas Notification Engine
            </div>
            <div className="text-sm leading-snug text-neutral-500">
              Full control over your transaction routing pipelines and localized delivery provider networks.
            </div>
          </div>
        </div>
      </div>

      {/* 🌟 FIXED: Removed marketing fluff and hardcoded corporate tiers down to passive architectural details */}
      <div className="hidden md:flex md:flex-col md:items-start md:justify-start md:gap-8 md:self-stretch">
        <AuthFeatureRow
          icon={<Plug className="h-6 w-6 text-[#DD2450]" />}
          title="Data Sovereignty & Compliance"
          description="Complete data residency control with local storage cluster architectures, secure isolated execution layers, and internal system audit trails."
        />
        <AuthFeatureRow
          icon={<Sparkling className="h-6 w-6" />}
          title="Transparent Orchestration"
          description="Leverage the absolute power of open architecture frameworks. Inspect runtime configurations, fine-tune layouts, and adapt code natively."
        />
        <AuthFeatureRow
          icon={<ShieldZap className="h-6 w-6" />}
          title="High-Volume Performance"
          description="Engineered to handle massive request bursts, guaranteeing robust, reliable event queue processing for all system notifications."
        />
      </div>

      {/* 🌟 FIXED: Removed the <TrustedCompanies /> component block completely to get rid of corporate logo placeholders */}
    </div>
  );
}
