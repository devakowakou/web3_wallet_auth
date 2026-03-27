import { useState, useEffect, useCallback } from 'react';
import type { WalletState } from '@/lib/index';

declare global {
  interface Window {
    ethereum?: {
      request: (args: { method: string; params?: unknown[] }) => Promise<unknown>;
      on: (event: string, handler: (...args: unknown[]) => void) => void;
      removeListener: (event: string, handler: (...args: unknown[]) => void) => void;
      isMetaMask?: boolean;
    };
  }
}

export function useWallet() {
  const [state, setState] = useState<WalletState>({
    address: null,
    isConnected: false,
    isLoading: false,
    error: null,
  });

  const checkIfWalletIsConnected = useCallback(async () => {
    if (!window.ethereum) {
      setState(prev => ({
        ...prev,
        error: 'MetaMask n\'est pas installé. Veuillez installer MetaMask pour continuer.',
      }));
      return;
    }

    try {
      const accounts = await window.ethereum.request({
        method: 'eth_accounts',
      }) as string[];

      if (accounts.length > 0) {
        setState({
          address: accounts[0],
          isConnected: true,
          isLoading: false,
          error: null,
        });
      }
    } catch (error) {
      setState(prev => ({
        ...prev,
        error: 'Erreur lors de la vérification du wallet',
      }));
    }
  }, []);

  const connectWallet = useCallback(async () => {
    if (!window.ethereum) {
      setState(prev => ({
        ...prev,
        error: 'MetaMask n\'est pas installé. Veuillez installer MetaMask pour continuer.',
      }));
      return;
    }

    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts',
      }) as string[];

      if (accounts.length > 0) {
        setState({
          address: accounts[0],
          isConnected: true,
          isLoading: false,
          error: null,
        });
      }
    } catch (error) {
      const errorMessage = error instanceof Error 
        ? error.message.includes('User rejected')
          ? 'Connexion refusée par l\'utilisateur'
          : 'Erreur lors de la connexion au wallet'
        : 'Erreur inconnue';

      setState({
        address: null,
        isConnected: false,
        isLoading: false,
        error: errorMessage,
      });
    }
  }, []);

  const disconnectWallet = useCallback(() => {
    setState({
      address: null,
      isConnected: false,
      isLoading: false,
      error: null,
    });
  }, []);

  useEffect(() => {
    checkIfWalletIsConnected();

    if (window.ethereum) {
      const handleAccountsChanged = (accounts: unknown) => {
        const accountsArray = accounts as string[];
        if (accountsArray.length === 0) {
          setState({
            address: null,
            isConnected: false,
            isLoading: false,
            error: null,
          });
        } else {
          setState({
            address: accountsArray[0],
            isConnected: true,
            isLoading: false,
            error: null,
          });
        }
      };

      const handleChainChanged = () => {
        window.location.reload();
      };

      window.ethereum.on('accountsChanged', handleAccountsChanged);
      window.ethereum.on('chainChanged', handleChainChanged);

      return () => {
        if (window.ethereum) {
          window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
          window.ethereum.removeListener('chainChanged', handleChainChanged);
        }
      };
    }
  }, [checkIfWalletIsConnected]);

  return {
    ...state,
    connectWallet,
    disconnectWallet,
  };
}
