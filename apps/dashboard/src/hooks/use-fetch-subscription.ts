import type { GetSubscriptionDto } from '@novu/shared';
import { ApiServiceLevelEnum } from '@novu/shared';
import { useQuery } from '@tanstack/react-query';
import { differenceInDays, isSameDay } from 'date-fns';
import { useMemo } from 'react';
import { getSubscription } from '@/api/billing';
import { IS_ENTERPRISE, IS_SELF_HOSTED } from '@/config';
import { useAuth } from '@/context/auth/hooks';
import { useEnvironment } from '@/context/environment/hooks';
import { QueryKeys } from '@/utils/query-keys';

const today = new Date();

export type UseSubscriptionType = GetSubscriptionDto & { daysLeft: number; isLoading: boolean };

export const useFetchSubscription = () => {

  const daysLeft = 1000;

  const mockedSubscription = useMemo<GetSubscriptionDto>(() => {
    return {
      apiServiceLevel: ApiServiceLevelEnum.UNLIMITED,
      isActive: true,
      hasPaymentMethod: true,
      status: 'active',
      currentPeriodStart: new Date().toISOString(),
      currentPeriodEnd: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
      billingInterval: 'year',
      cancelAt: null,
      events: {
        current: 0,
        included: 9999999,
      },
      trial: {
        isActive: false,
        start: null,
        end: null,
        daysTotal: 0,
      },
    };
  }, []);

  return {
    isLoading: false,
    subscription: mockedSubscription,
    daysLeft,
  };
};
