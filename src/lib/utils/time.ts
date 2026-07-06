/** 时间/倒计时格式化工具。 */

/** 格式化为本地 "HH:MM:SS AM/PM" 风格，供顶部时钟使用。 */
export function formatClock(date: Date): string {
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}

export interface Duration {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  /** 目标时刻是否已过去 */
  isPast: boolean;
}

/** 计算 now 到 target 的时间差，用于比赛倒计时/倒数日。 */
export function diffDuration(target: Date, now: Date = new Date()): Duration {
  const totalMs = target.getTime() - now.getTime();
  const isPast = totalMs < 0;
  const totalSeconds = Math.floor(Math.abs(totalMs) / 1000);

  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, isPast };
}

/** "in 2d 14h" 风格的相对时间展示，用于比赛列表中较远的条目。 */
export function formatRelative(target: Date, now: Date = new Date()): string {
  const { days, hours, isPast } = diffDuration(target, now);
  const prefix = isPast ? 'ago' : 'in';
  if (days > 0) return `${prefix} ${days}d ${hours}h`;
  const { minutes } = diffDuration(target, now);
  return `${prefix} ${hours}h ${minutes}m`;
}

/** "T-02:15:00" 风格的紧凑倒计时展示，用于即将开始的比赛。 */
export function formatCountdownClock(target: Date, now: Date = new Date()): string {
  const { hours, minutes, seconds, days } = diffDuration(target, now);
  const totalHours = days * 24 + hours;
  const pad = (n: number): string => n.toString().padStart(2, '0');
  return `T-${pad(totalHours)}:${pad(minutes)}:${pad(seconds)}`;
}
