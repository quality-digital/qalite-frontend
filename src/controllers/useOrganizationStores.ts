import { useEffect, useMemo, useState } from 'react';
import i18n from '../config/i18n';

import type { Organization } from '../models/organization';
import type { Store } from '../models/store';
import * as organizationService from '../repositories/firebase/organizations';
import * as storeService from '../repositories/firebase/stores';
import { useToast } from '../app/context/ToastContext';

type OrganizationStoresStatus = 'idle' | 'loading' | 'ready' | 'empty' | 'error';

interface OrganizationStoresState {
  organization: Organization | null;
  stores: Store[];
  status: OrganizationStoresStatus;
  error: string | null;
}

const buildInitialState = (): OrganizationStoresState => ({
  organization: null,
  stores: [],
  status: 'idle',
  error: null,
});

export const useOrganizationStores = (organizationId: string | null) => {
  const { showToast } = useToast();
  const [state, setState] = useState<OrganizationStoresState>(buildInitialState);

  useEffect(() => {
    if (!organizationId) {
      setState(buildInitialState());
      return;
    }

    let isSubscribed = true;

    const loadStores = async () => {
      setState((previous) => ({ ...previous, status: 'loading', error: null }));

      try {
        const [organizationData, storesData] = await Promise.all([
          organizationService.getOrganizationDetail(organizationId),
          storeService.listStoresSummary(organizationId),
        ]);

        if (!isSubscribed) {
          return;
        }

        setState({
          organization: organizationData,
          stores: storesData,
          status: storesData.length === 0 ? 'empty' : 'ready',
          error: null,
        });
      } catch (error) {
        console.error(error);
        if (!isSubscribed) {
          return;
        }
        const message = i18n.t('organizationStores.loadError');
        setState((previous) => ({ ...previous, status: 'error', error: message }));
        showToast({ type: 'error', message });
      }
    };

    void loadStores();

    return () => {
      isSubscribed = false;
    };
  }, [organizationId, showToast]);

  const derivedState = useMemo(
    () => ({
      ...state,
      isLoading: state.status === 'loading',
      isEmpty: state.status === 'empty',
      hasError: state.status === 'error',
      hasData: state.status === 'ready',
    }),
    [state],
  );

  return derivedState;
};
