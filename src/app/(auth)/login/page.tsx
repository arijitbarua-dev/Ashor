
"use client";

import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { authClient, signIn } from "@/lib/auth-client";
import {
    getOverviewPathByRole,
    isPathAllowedForRole,
} from "@/lib/role-redirect";

function LogInFormContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const callbackUrl = searchParams.get("callbackUrl");
    const [email, setEmail] = useState("nusrat@example.com");
    const [password, setPassword] = useState("password123");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        try {
            const { data, error: signInError } = await signIn.email({
                email,
                password,
            });

            if (signInError) {
                setError(signInError.message ?? "Invalid email or password.");
                return;
            }

            let role = (data?.user as { role?: string | null } | undefined)?.role;
            if (!role) {
                const sessionRes = await authClient.getSession();
                role = (sessionRes.data?.user as { role?: string | null } | undefined)?.role;
            }

            const target =
                callbackUrl && isPathAllowedForRole(callbackUrl, role)
                    ? callbackUrl
                    : getOverviewPathByRole(role);

            router.push(target);
            router.refresh();
        } catch {
            setError("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleSignIn = async () => {
        setError(null);
        const redirectTarget = callbackUrl
            ? `/auth-redirect?callbackUrl=${encodeURIComponent(callbackUrl)}`
            : "/auth-redirect";
        await signIn.social({
            provider: "google",
            callbackURL: redirectTarget,
        });
    };

    return (
        <div className="relative min-h-screen w-full overflow-hidden bg-white">

            {/* TABLET & MOBILE FULL PAGE BACKGROUND */}
            <div
                className="fixed inset-0 bg-cover bg-center bg-no-repeat lg:hidden"
                style={{
                    backgroundImage: "url('/images/login_side_image.jpg')",
                }}
            />

            {/* TABLET & MOBILE WHITE OVERLAY */}
            <div className="fixed inset-0 bg-white/90 lg:hidden" />

            {/* MAIN CONTAINER */}
            <div className="relative z-10 grid min-h-screen grid-cols-1 lg:grid-cols-2">

                {/* LEFT SIDE - LOGIN FORM */}
                <section className="relative z-10 flex min-h-screen items-center justify-center px-5 py-10 sm:px-10 md:px-16 lg:bg-white lg:px-12 xl:px-16">

                    <div className="w-full max-w-[420px]">

                        {/* ASHOR LOGO */}
                        <div className="mb-10 flex items-center gap-3">
                            <Image
                                src="/images/logo.jpg"
                                alt="Ashor Logo"
                                width={45}
                                height={45}
                                priority
                                className="h-10 w-10 object-contain"
                            />

                            <span className="text-2xl font-bold tracking-tight text-[#071414]">
                                ashor
                            </span>
                        </div>

                        {/* HEADING */}
                        <div className="mb-6">
                            <h1 className="text-3xl font-bold tracking-tight text-[#071414] sm:text-4xl">
                                Log in
                            </h1>

                            <p className="mt-2 text-sm text-gray-600 sm:text-base">
                                You’ll go straight back to checkout for{" "}
                                <span className="font-semibold text-[#071414]">
                                    Winter Frequencies.
                                </span>
                            </p>
                        </div>

                        {/* GOOGLE LOGIN */}
                        <Button
                            type="button"
                            variant="outline"
                            onClick={handleGoogleSignIn}
                            className="h-11 w-full border border-[#B8C9C9] bg-white text-sm font-semibold text-[#071414] hover:bg-gray-50"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 48 48"
                                className="mr-2 h-5 w-5"
                            >
                                <path
                                    fill="#EA4335"
                                    d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                                />
                                <path
                                    fill="#4285F4"
                                    d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.73 7.18l7.38 5.72c4.3-3.97 7.39-9.83 7.39-17.37z"
                                />
                                <path
                                    fill="#FBBC05"
                                    d="M10.53 28.59a14.4 14.4 0 0 1 0-9.18l-7.98-6.19a23.95 23.95 0 0 0 0 21.56l7.98-6.19z"
                                />
                                <path
                                    fill="#34A853"
                                    d="M24 48c6.48 0 11.93-2.13 15.91-5.78l-7.38-5.72c-2.05 1.38-4.67 2.2-8.53 2.2-6.26 0-11.57-4.22-13.46-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                                />
                            </svg>

                            Continue with Google
                        </Button>

                        {/* DIVIDER */}
                        <div className="my-5 flex items-center gap-3">
                            <Separator className="flex-1 bg-gray-200" />

                            <span className="whitespace-nowrap text-xs text-gray-500">
                                or use your email
                            </span>

                            <Separator className="flex-1 bg-gray-200" />
                        </div>

                        {/* LOGIN FORM */}
                        <form
                            className="space-y-4"
                            onSubmit={handleSubmit}
                        >

                            {/* EMAIL */}
                            <div className="space-y-2">
                                <Label
                                    htmlFor="email"
                                    className="text-sm font-semibold text-[#071414]"
                                >
                                    Email
                                </Label>

                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) =>
                                        setEmail(e.target.value)
                                    }
                                    required
                                    className="h-11 rounded-lg border-[#B8C9C9] bg-white px-3 text-sm text-[#071414] focus-visible:ring-[#12494B]"
                                />
                            </div>

                            {/* PASSWORD */}
                            <div className="space-y-2">
                                <Label
                                    htmlFor="password"
                                    className="text-sm font-semibold text-[#071414]"
                                >
                                    Password
                                </Label>

                                <Input
                                    id="password"
                                    type="password"
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) =>
                                        setPassword(e.target.value)
                                    }
                                    required
                                    className="h-11 rounded-lg border-[#B8C9C9] bg-white px-3 text-sm text-[#071414] focus-visible:ring-[#12494B]"
                                />
                            </div>

                            {/* FORGOT PASSWORD */}
                            <div className="pt-0.5">
                                <a
                                    href="/forgot-password"
                                    className="text-sm text-[#12494B] underline underline-offset-2 hover:text-[#071414]"
                                >
                                    Forgot your password?
                                </a>
                            </div>

                            {error && (
                                <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                                    {error}
                                </p>
                            )}

                            {/* LOGIN BUTTON */}
                            <Button
                                type="submit"
                                disabled={loading}
                                className="h-12 w-full rounded-lg bg-[#020D0C] text-sm font-semibold text-white hover:bg-[#12494B] disabled:opacity-60"
                            >
                                {loading ? "Logging in..." : "Log in"}
                            </Button>
                        </form>

                        {/* CREATE ACCOUNT */}
                        <p className="mt-5 text-center text-sm text-[#071414]">
                            New here?{" "}
                            <a
                                href="/signup"
                                className="font-semibold text-[#12494B] underline underline-offset-2"
                            >
                                Create an account
                            </a>
                        </p>

                    </div>
                </section>

                {/* RIGHT SIDE - DESKTOP IMAGE */}
                <section className="relative hidden min-h-screen overflow-hidden bg-[#A9DF32] lg:block">

                    <Image
                        src="/images/login_side_image.jpg"
                        alt="Login illustration"
                        fill
                        priority
                        sizes="50vw"
                        className="object-cover"
                    />

                </section>

            </div>
        </div>
    );
}

export default function LogInPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-white" />}>
            <LogInFormContent />
        </Suspense>
    );
}