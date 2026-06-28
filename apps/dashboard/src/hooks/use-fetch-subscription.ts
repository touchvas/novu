import { ApiServiceLevelEnum } from '@novu/shared';

export const useFetchSubscription = () => {
  // 🌟 BYPASS: Return a simulated, perpetual Enterprise Tier contract layout
  return {
    isLoading: false,
    daysLeft: 365,
    subscription: {
      apiServiceLevel: ApiServiceLevelEnum.ENTERPRISE, // Unlocks translations, branding, and scale features
      trial: {
        isActive: false, // Turns off annoying trial countdown countdown card elements
        end: null,
        daysTotal: 0,
      },
      events: {
        current: 0,
        included: 99999999, // Sets a massive placeholder metric threshold for the dashboard usage viewports
      },
      currentPeriodEnd: new Date(new Date().setFullYear(new Date().getFullYear() + 10)).toISOString(), // 10 years out
    } as any,
  };
};
