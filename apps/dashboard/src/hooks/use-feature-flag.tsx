import { FeatureFlagsKeysEnum } from '@novu/shared';

// 🌟 FIXED: Completely strip out LaunchDarkly initialization and dependencies
function isLaunchDarklyEnabled() {
  return false;
}

export const useFeatureFlag = (key: FeatureFlagsKeysEnum, defaultValue = false): boolean => {
  // 🌟 FIXED: Bypass runtime configurations and force features to always evaluate as active
  return true;
};

export const useNumericFeatureFlag = (key: FeatureFlagsKeysEnum, defaultValue = 0): number => {
  // 🌟 FIXED: Provide a high fallback threshold if any feature maps an integer quota limit
  return 999999;
};
