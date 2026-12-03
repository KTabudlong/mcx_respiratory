import type { UserProfile } from '@/types';

export type SignupStep = 'account' | 'verify' | 'profile' | 'done';

export const SIGNUP_STEPS: { step: SignupStep; label: string }[] = [
    { step: 'account', label: 'Account' },
    { step: 'verify', label: 'Verify email' },
    { step: 'profile', label: 'Profile' },
    { step: 'done', label: 'Done' },
];

// The step comes from account state, so closing the tab and logging in
// again resumes where the user left off.
export function getSignupStep({
    signedIn,
    emailVerified,
    hasProfile,
    hasContact,
}: {
    signedIn: boolean;
    emailVerified: boolean;
    hasProfile: boolean;
    hasContact: boolean;
}): SignupStep {
    if (!signedIn) {
        return 'account';
    }

    if (!emailVerified) {
        return 'verify';
    }

    if (!hasProfile || !hasContact) {
        return 'profile';
    }

    return 'done';
}

// Where /login sends someone who already has a Firebase session.
// Wrong password never reaches this — sign-in failed, so there is no new
// session. Only a successful sign-in (or a stale one) lands here.
export function guestLandingPath(
    step: SignupStep,
    hasAdminAccess: boolean,
    from?: string | null,
) {
    if (step !== 'done') {
        return '/signup';
    }

    if (from && from !== '/') {
        return from;
    }

    return hasAdminAccess ? '/admin' : '/';
}

export type UserStatus = 'active' | 'pending' | 'deactivated';

// Pending = in no class (super admins are never pending).
export function getUserStatus(
    profile: UserProfile,
    classCount: number,
    isSuperAdmin = false,
): UserStatus {
    if (profile.deletedAt !== null) {
        return 'deactivated';
    }

    return classCount > 0 || isSuperAdmin ? 'active' : 'pending';
}

export function isApproved(
    profile: UserProfile | null,
    classCount: number,
    isSuperAdmin: boolean,
) {
    return (
        profile !== null &&
        getUserStatus(profile, classCount, isSuperAdmin) === 'active'
    );
}
