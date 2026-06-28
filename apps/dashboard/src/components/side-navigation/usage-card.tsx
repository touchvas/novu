import { GetSubscriptionDto } from '@novu/shared';
import { format } from 'date-fns';
import { RiCalendarEventLine, RiErrorWarningLine } from 'react-icons/ri';
import { Progress } from '../primitives/progress';

type UsageStatus = {
  progressVariant: 'error' | 'warning' | 'default';
  isComplete: boolean;
};

export type UsageCardProps = {
  subscription: GetSubscriptionDto | undefined;
};

export function UsageCard({ subscription }: UsageCardProps) {
  if (!subscription) {
    return null;
  }

  const currentEvents = subscription.events?.current ?? 0;
  const maxEvents = subscription.events?.included ?? 10000;
  const resetDate = subscription.currentPeriodEnd ?? null;

  return (
    // 🌟 FIXED: Changed from <Link> to a standard static <div> to prevent billing redirects
    <div className="bg-bg-white relative mb-2 flex h-[58px] flex-col rounded-lg border border-neutral-100 p-2">
      <CardContent
        currentEvents={currentEvents > maxEvents ? maxEvents : currentEvents}
        maxEvents={maxEvents}
        resetDate={resetDate}
      />
    </div>
  );
}

const formatNumber = (num: number): string =>
  num >= 1000 ? `${(num / 1000).toFixed(1).replace(/\.0$/, '')}k` : num.toLocaleString();

const getUsagePercentage = (current: number, limit: number): number => Math.min((current / limit) * 100, 100);

const getUsageStatus = (current: number, limit: number): UsageStatus => {
  const percentage = getUsagePercentage(current, limit);
  const isComplete = percentage >= 100;

  return {
    progressVariant: percentage >= 80 ? 'error' : 'default',
    isComplete,
  };
};

type CardContentProps = {
  currentEvents: number;
  maxEvents: number;
  resetDate: string | null;
};

function CardContent({ currentEvents, maxEvents, resetDate }: CardContentProps) {
  const percentage = getUsagePercentage(currentEvents, maxEvents);
  const { progressVariant, isComplete } = getUsageStatus(currentEvents, maxEvents);
  const formattedResetDate = resetDate ? format(new Date(resetDate), 'MMM d yyyy') : '';

  return (
    <div className="relative flex flex-col overflow-hidden">
      <div className="flex items-center">
        {!isComplete ? (
          <span className="text-label-xs font-medium">Workspace Activity Runs</span>
        ) : (
          <span className="text-error-base text-label-xs flex items-center gap-1 font-medium">
            <RiErrorWarningLine className="size-3.5" />
            Monthly run capacity reached
          </span>
        )}
        <span className="text-foreground-600 text-label-xs ml-auto text-[12px] font-medium">
          {formatNumber(currentEvents)} / <span className="text-text-soft">{formatNumber(maxEvents)}</span>
        </span>
      </div>

      {/* 🌟 FIXED: Removed all tracking animation translations and upgrade button triggers */}
      <div className="mt-1 space-y-1">
        <Progress value={percentage} max={100} variant={progressVariant} className="h-1 rounded-lg" />
        <span className="text-text-soft text-label-xs flex items-center gap-1 leading-[16px]">
          <RiCalendarEventLine className="size-3.5" />
          Metrics cycle resets on {formattedResetDate}
        </span>
      </div>
    </div>
  );
}
