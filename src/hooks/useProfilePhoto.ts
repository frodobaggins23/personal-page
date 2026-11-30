import { useEffect, useState } from 'react';

import { fetchProfilePhoto } from '@/apis/profileApi';

export type ProfilePhotoState =
    { status: 'loading' } | { status: 'ready'; data: Blob } | { status: 'error' };

/** Fetches the profile photo once per mount; the request is aborted on unmount. */
export function useProfilePhoto(): ProfilePhotoState {
    const [state, setState] = useState<ProfilePhotoState>({ status: 'loading' });

    useEffect(() => {
        const controller = new AbortController();

        fetchProfilePhoto({ signal: controller.signal }).then(
            (data) => setState({ status: 'ready', data }),
            (error: unknown) => {
                if (controller.signal.aborted) {
                    return;
                }
                // A warning, not an error: the placeholder stays and the page still works.
                console.warn('Profile photo could not be loaded.', error);
                setState({ status: 'error' });
            },
        );

        return () => controller.abort();
    }, []);

    return state;
}
