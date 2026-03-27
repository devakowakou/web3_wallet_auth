import { motion } from 'framer-motion';
import { Wallet, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { useWallet } from '@/hooks/useWallet';
import { formatAddress } from '@/lib/index';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { IMAGES } from '@/assets/images';
import { springPresets } from '@/lib/motion';

export function WalletCard() {
  const { address, isConnected, isLoading, error, connectWallet, disconnectWallet } = useWallet();

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={springPresets.gentle}
      className="w-full max-w-md"
    >
      <Card className="relative overflow-hidden border-border/50 bg-card/80 backdrop-blur-xl shadow-[0_8px_30px_-6px_color-mix(in_srgb,var(--primary)_15%,transparent)]">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />
        
        <CardHeader className="relative space-y-3 pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <motion.div
                whileHover={{ scale: 1.05, rotate: 5 }}
                transition={springPresets.snappy}
                className="p-3 rounded-2xl bg-gradient-to-br from-primary to-accent shadow-lg"
              >
                <Wallet className="w-6 h-6 text-primary-foreground" />
              </motion.div>
              <div>
                <CardTitle className="text-2xl font-bold tracking-tight">Wallet Web3</CardTitle>
                {isConnected && (
                  <Badge variant="outline" className="mt-1 border-accent/50 bg-accent/10 text-accent-foreground">
                    <CheckCircle2 className="w-3 h-3 mr-1" />
                    Connecté
                  </Badge>
                )}
              </div>
            </div>
          </div>
          <CardDescription className="text-muted-foreground">
            {isConnected
              ? 'Votre identité décentralisée est active'
              : 'Connectez votre wallet MetaMask pour commencer'}
          </CardDescription>
        </CardHeader>

        <CardContent className="relative space-y-6">
          {error && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={springPresets.snappy}
            >
              <Alert variant="destructive" className="border-destructive/50 bg-destructive/10">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription className="text-sm">{error}</AlertDescription>
              </Alert>
            </motion.div>
          )}

          {isConnected && address ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={springPresets.gentle}
              className="space-y-4"
            >
              <div className="p-4 rounded-2xl bg-muted/50 border border-accent/20 space-y-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle2 className="w-4 h-4 text-accent" />
                  <span className="font-medium">Adresse du wallet</span>
                </div>
                <div className="flex items-center gap-3">
                  <img
                    src={IMAGES.WALLET_ICON_1}
                    alt="Wallet"
                    className="w-10 h-10 rounded-full object-cover ring-2 ring-accent/20"
                  />
                  <code className="flex-1 font-mono text-base font-semibold text-foreground break-all">
                    {formatAddress(address)}
                  </code>
                </div>
              </div>

              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} transition={springPresets.snappy}>
                <Button
                  onClick={disconnectWallet}
                  variant="outline"
                  className="w-full h-12 rounded-xl border-border/50 hover:border-destructive/50 hover:bg-destructive/10 hover:text-destructive transition-all duration-300"
                >
                  Déconnecter
                </Button>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} transition={springPresets.snappy}>
              <Button
                onClick={connectWallet}
                disabled={isLoading}
                className="w-full h-14 rounded-xl bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold text-lg shadow-[0_4px_12px_color-mix(in_srgb,var(--primary)_35%,transparent),inset_0_1px_0_rgba(255,255,255,0.1),inset_0_-1px_0_rgba(0,0,0,0.1)] hover:shadow-[0_0_30px_color-mix(in_srgb,var(--ring)_50%,transparent)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Connexion en cours...
                  </>
                ) : (
                  <>
                    <Wallet className="w-5 h-5 mr-2" />
                    Connect Wallet
                  </>
                )}
              </Button>
            </motion.div>
          )}

          {!isConnected && !error && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, ...springPresets.gentle }}
              className="text-center text-sm text-muted-foreground"
            >
              Assurez-vous que MetaMask est installé et déverrouillé
            </motion.p>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
