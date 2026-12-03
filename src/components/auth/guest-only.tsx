import { Navigate, Outlet, useLocation } from 'react-router';

import { PageLoader } from '@/components/common/page-loader';
import { useAuth } from '@/hooks/use-auth';
import { getSignupStep, guestLandingPath } from '@/lib/account-status';

// Login / forgot-password only render when signed out.
// A wrong password keeps the user on /login (no session created).
// A successful sign-in with unfinished signup goes to /signup; a finished
// account goes home (or back to the page that sent them to login).
export function GuestOnly() {
    const { user, emailVerified, profile, contact, hasAdminAccess, loading } =
        useAuth();
    const location = useLocation();

    if (loading) {
        return <PageLoader />;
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
