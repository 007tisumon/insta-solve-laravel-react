import { Badge } from '@/components/ui/badge';
import type { BookingStatus, PaymentStatus } from '@/types/instasolve';

type Status =
    | BookingStatus
    | PaymentStatus
    | 'Open'
    | 'Investigating'
    | 'Resolved'
    | 'Verified'
    | 'Pending'
    | 'Rejected'
    | 'Available'
    | 'Busy'
    | 'Offline';

const styles: Record<string, string> = {
    Pending:
        'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300',
    Confirmed:
        'border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-300',
    'Provider assigned':
        'border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-900 dark:bg-indigo-950/40 dark:text-indigo-300',
    Accepted:
        'border-cyan-200 bg-cyan-50 text-cyan-700 dark:border-cyan-900 dark:bg-cyan-950/40 dark:text-cyan-300',
    'On the way':
        'border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-900 dark:bg-sky-950/40 dark:text-sky-300',
    'In progress':
        'border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-900 dark:bg-violet-950/40 dark:text-violet-300',
    Completed:
        'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300',
    Closed: 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300',
    Cancelled:
        'border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300',
    Rejected:
        'border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300',
    Rescheduled:
        'border-orange-200 bg-orange-50 text-orange-700 dark:border-orange-900 dark:bg-orange-950/40 dark:text-orange-300',
    Disputed:
        'border-fuchsia-200 bg-fuchsia-50 text-fuchsia-700 dark:border-fuchsia-900 dark:bg-fuchsia-950/40 dark:text-fuchsia-300',
    Paid: 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300',
    Failed: 'border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300',
    Refunded:
        'border-purple-200 bg-purple-50 text-purple-700 dark:border-purple-900 dark:bg-purple-950/40 dark:text-purple-300',
    Verified:
        'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300',
    Open: 'border-red-200 bg-red-50 text-red-700',
    Investigating: 'border-amber-200 bg-amber-50 text-amber-700',
    Resolved: 'border-emerald-200 bg-emerald-50 text-emerald-700',
    Available: 'border-emerald-200 bg-emerald-50 text-emerald-700',
    Busy: 'border-amber-200 bg-amber-50 text-amber-700',
    Offline: 'border-slate-200 bg-slate-50 text-slate-600',
};

export function StatusBadge({ status }: { status: Status }) {
    return (
        <Badge
            variant="outline"
            className={`rounded-full px-2.5 py-1 text-xs font-medium ${styles[status] ?? ''}`}
        >
            {status}
        </Badge>
    );
}
