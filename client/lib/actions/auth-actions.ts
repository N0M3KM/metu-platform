"use client";

import { authClient } from 'lib/auth-client';

export const signUp = async(email: string, password: string, firstName:string, lastName: string) => {
    const { error } = await authClient.signUp.email({
        email,
        password,
        name: `${firstName} ${lastName}`,
        callbackURL: "/products",
    });
    if (error) throw new Error(error.message);
}

export const signInSocial = async (provider: "google") => {
    await authClient.signIn.social({
        provider: provider,
        callbackURL: "/products",
    });
};

export const signIn = async(email: string, password: string) => {
    const {error} = await authClient.signIn.email({
        email,
        password,
        callbackURL: "/products",
    });
    if (error) throw new Error(error.message);
}

// export const signOut = async() => {
//     const result = await auth.api.signOut({
//         headers : await headers()
//     })

//     return result;
// }