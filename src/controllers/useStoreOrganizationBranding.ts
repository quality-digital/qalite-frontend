import { useEffect, useState } from 'react';

import type { Organization } from '../models/organization';
import { organizationService } from '../services/organizationService';
import { storeService } from '../services/storeService';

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
        const store = await storeService.getDetail(storeId);

        if (!store?.organizationId) {
          if (isMounted) {
            setOrganization(null);
          }
          return;
        }

        const org = await organizationService.getDetail(store.organizationId);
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
