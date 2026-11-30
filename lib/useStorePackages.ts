/**
 * The two packages the paywall sells, as the store currently offers them.
 * Show `product.priceString` so prices never go stale inside the app.
 */

import { useEffect, useState } from 'react';
import type { PurchasesPackage } from 'react-native-purchases';
import { PRODUCT_IDS, getCurrentOffering } from '@/lib/revenueCat';

export function useStorePackages() {
  const [individualPkg, setIndividualPkg] = useState<PurchasesPackage | null>(null);
  const [lifetimePkg,   setLifetimePkg]   = useState<PurchasesPackage | null>(null);
  const [loading, setLoading]             = useState(true);

  useEffect(() => {
    getCurrentOffering()
      .then((offering) => {
        const pkgs = offering?.availablePackages ?? [];
        setIndividualPkg(pkgs.find((p) => p.product.identifier === PRODUCT_IDS.individual) ?? null);
        setLifetimePkg(pkgs.find((p) => p.product.identifier === PRODUCT_IDS.lifetime) ?? null);
      })
      .finally(() => setLoading(false));
  }, []);

  return { individualPkg, lifetimePkg, loading };
}
