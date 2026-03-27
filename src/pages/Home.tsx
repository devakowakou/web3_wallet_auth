import { WalletCard } from "@/components/WalletCard";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md space-y-8 text-center">
        <div className="space-y-4">
          <h1 className="text-5xl font-bold tracking-tight bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            Decentralized Identity
          </h1>
          <p className="text-lg text-muted-foreground max-w-sm mx-auto">
            Connectez-vous de manière sécurisée avec votre wallet Web3. Aucun email ni mot de passe requis.
          </p>
        </div>

        <WalletCard />

        <div className="pt-8 space-y-2">
          <p className="text-sm text-muted-foreground">
            Votre identité est représentée par votre adresse wallet
          </p>
          <p className="text-xs text-muted-foreground/60">
            Authentification décentralisée propulsée par MetaMask
          </p>
        </div>
      </div>
    </div>
  );
}
