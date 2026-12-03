import { Navigate, Outlet, useLocation } from 'react-router';

import { FormMessage } from '@/components/common/form-message';
import { PageLoader } from '@/components/common/page-loader';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/use-auth';
import { useLogOut } from '@/hooks/use-log-out';
import { getSignupStep, guestLandingPath } from '@/lib/account-status';
import { getErrorMessage } from '@/lib/errors';

// Login / forgot-password only render when signed out.
// A wrong password keeps the user on /login (no session created).
// A successful sign-in with unfinished signup goes to /signup; a finished
// account goes home (or back to the page that sent them to login).
export function GuestOnly() {
    const {
        user,
        emailVerified,
        profile,
        contact,
        hasAdminAccess,
        loading,
        error,
    } = useAuth();
    const location = useLocation();
    const logOut = useLogOut();

    if (loading) {
        return <PageLoader />;
    }

    // A Firestore load failure is not "needs signup" — don't bounce there.
    if (user && error) {
        return (
            <div className="mx-auto flex w-full max-w-md flex-col gap-4 p-4">
                <FormMessage message={getErrorMessage(error)} />
                <Button variant="outline" onClick={() => void logOut()}>
                    Log out
                </Button>
            </div>
        );
    }

    if (user) {
        const from = (location.state as { from?: string } | null)?.from;
        const step = getSignupStep({
            signedIn: true,
            emailVerified,
            hasProfile: profile !== null,
            hasContact: contact !== null,
        });

        return (
            <Navigate
                to={guestLandingPath(step, hasAdminAccess, from)}
                replace
            />
        );
    }

    return <Outlet />;
}
