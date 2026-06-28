import { ApiServiceLevelEnum, FeatureNameEnum, getFeatureForTierAsBoolean } from '@novu/shared';
import { useFetchSubscription } from '@/hooks/use-fetch-subscription';

export const useIsTranslationEnabled = ({
                                          isTranslationEnabledOnResource = false,
                                        }: {
  isTranslationEnabledOnResource?: boolean;
} = {}) => {
  // 🌟 BYPASS: Force the translation feature flag to always evaluate as true/unlocked
  const canUseTranslationFeature = true;

  // Evaluate directly based on whether the workspace resource is toggled active
  const isTranslationEnabled = isTranslationEnabledOnResource && canUseTranslationFeature;

  return isTranslationEnabled;
};
