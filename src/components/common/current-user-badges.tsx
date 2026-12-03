import { RoleBadge } from '@/components/common/role-badge';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/hooks/use-auth';

// Class role (when the page is in a class) + Super admin, shown next to the
// account menu. Order: class role first, then super admin.
export function CurrentUserBadges({ classId }: { classId?: string }) {
    const { isSuperAdmin, accessIn } = useAuth();
    const role = classId ? accessIn(classId).role : undefined;

    if (!role && !isSuperAdmin) {
        return null;
    }

    return (
        <div
            className="hidden max-w-56 flex-wrap items-center justify-end gap-1 sm:flex"
            aria-label="Your roles"
        >
            {role && <RoleBadge role={role} />}
            {isSuperAdmin && <Badge>Super admin</Badge>}
        </div>
    );
}
