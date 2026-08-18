import { useEffect, useState } from 'react';

import type { Organization } from '../models/organization';
import * as organizationService from '../repositories/firebase/organizations';
import * as storeService from '../repositories/firebase/stores';

export const useStoreOrganizationBranding = (storeId: string | null | undefined) => {
  const [organization, setOrganization] = useState<Organization | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const fetchOrganization = async () => {
      if (!storeId) {
        if (isMounted) {
          setOrganization(null);
          setIsLoading(false);
        }
        return;
      }

      setIsLoading(true);
      try {
        const store = await storeService.getStoreDetail(storeId);

        if (!store?.organizationId) {
          if (isMounted) {
            setOrganization(null);
          }
          return;
        }

        const org = await organizationService.getOrganizationDetail(store.organizationId);
        if (isMounted) {
          setOrganization(org);
        }
      } catch (error) {
        console.error(error);
        if (isMounted) {
          setOrganization(null);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    void fetchOrganization();

    return () => {
      isMounted = false;
    };
  }, [storeId]);

  return { organization, isLoading };
};
