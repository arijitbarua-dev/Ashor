
"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { AlertTriangle } from "lucide-react";
import { signIn, signUp } from "@/lib/auth-client";

export default function SignUpPage() {
    const router = useRouter();
    const [accountType, setAccountType] = useState<"attendee" | "organizer">("attendee");
    const [fullName, setFullName] = useState("Nusrat Jahan");
    const [email, setEmail] = useState("nusrat@example.com");
    const [password, setPassword] = useState("12345");
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const passwordValid =
        password.length >= 8 && /\d/.test(password);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSubmitted(true);
        setError(null);

        if (!passwordValid) return;

        setLoading(true);
        try {
            const { error: signUpError } = await signUp.email({
                email,
                password,
                name: fullName,
                role: accountType,
            });

            if (signUpError) {
                setError(signUpError.message ?? "Could not create account.");
                return;
            }

            router.push("/login");
        } catch {
            setError("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleSignUp = async () => {
        setError(null);
        await signIn.social({
            provider: "google",
            callbackURL: "/auth-redirect",
        });
    };

    return (
        <div className="relative min-h-screen w-full overflow-hidden bg-white">

            {/* MOBILE & TABLET FULL-PAGE BACKGROUND IMAGE */}
            <div
                className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat lg:hidden"
                style={{
                    backgroundImage: "url('/images/signup_side_image.jpg')",
                }}
            />

            {/* MOBILE & TABLET WHITE OVERLAY */}
            <div className="fixed inset-0 z-0 bg-white/90 lg:hidden" />

            {/* MAIN CONTAINER */}
            <div className="relative z-10 grid min-h-screen grid-cols-1 lg:grid-cols-2">

                {/* LEFT SIDE - SIGNUP FORM */}
                <section className="relative z-10 flex min-h-screen items-center justify-center px-5 py-10 sm:px-10 md:px-16 lg:bg-white lg:px-12 xl:px-16">

                    <div className="w-full max-w-[420px]">

                        {/* ASHOR LOGO */}
                        <div className="mb-8 flex items-center gap-2">
                            <Image
                                src="/images/logo.jpg"
                                alt="Ashor Logo"
                                width={40}
                                height={40}
                                priority
                                className="h-9 w-9 object-contain"
                            />

                            <span className="text-xl font-bold tracking-tight text-[#071414]">
                                ashor
                            </span>
                        </div>

                        {/* HEADING */}
                        <div className="mb-5">
                            <h1 className="text-3xl font-bold tracking-tight text-[#071414] sm:text-4xl">
                                Create your account
                            </h1>
                        </div>

                        {/* ACCOUNT TYPE */}
                        <div className="mb-5">
                            <Label className="mb-2 block text-sm font-semibold text-[#071414]">
                                How will you use Ashor?
                            </Label>

                            <div className="grid grid-cols-2 gap-2">

                                {/* ATTENDEE */}
                                <button
                                    type="button"
                                    onClick={() => setAccountType("attendee")}
                                    aria-pressed={accountType === "attendee"}
                                    className={`flex min-h-[58px] items-start gap-2 rounded-lg border p-3 text-left transition-colors ${
                                        accountType === "attendee"
                                            ? "border-[#12494B] bg-[#EDF5D9]"
                                            : "border-[#B8C9C9] bg-white hover:bg-gray-50"
                                    }`}
                                >
                                    <span className="mt-0.5 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border border-[#12494B]">
                                        {accountType === "attendee" && (
                                            <span className="h-2 w-2 rounded-full bg-[#12494B]" />
                                        )}
                                    </span>

                                    <span>
                                        <span className="block text-sm font-semibold text-[#071414]">
                                            Attendee
                                        </span>
                                        <span className="mt-1 block text-xs text-gray-500">
                                            I want to buy tickets
                                        </span>
                                    </span>
                                </button>

                                {/* ORGANIZER */}
                                <button
                                    type="button"
                                    onClick={() => setAccountType("organizer")}
                                    aria-pressed={accountType === "organizer"}
                                    className={`flex min-h-[58px] items-start gap-2 rounded-lg border p-3 text-left transition-colors ${
                                        accountType === "organizer"
                                            ? "border-[#12494B] bg-[#EDF5D9]"
                                            : "border-[#B8C9C9] bg-white hover:bg-gray-50"
                                    }`}
                                >
                                    <span className="mt-0.5 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border border-[#12494B]">
                                        {accountType === "organizer" && (
                                            <span className="h-2 w-2 rounded-full bg-[#12494B]" />
                                        )}
                                    </span>

                                    <span>
                                        <span className="block text-sm font-semibold text-[#071414]">
                                            Organizer
                                        </span>
                                        <span className="mt-1 block text-xs text-gray-500">
                                            I want to sell tickets
                                        </span>
                                    </span>
                                </button>

                            </div>
                        </div>

                        {/* SIGNUP FORM */}
                        <form onSubmit={handleSubmit} className="space-y-4">

                            {/* FULL NAME */}
                            <div className="space-y-2">
                                <Label
                                    htmlFor="fullname"
                                    className="text-sm font-semibold text-[#071414]"
                                >
                                    Full name
                                </Label>

                                <Input
                                    id="fullname"
                                    type="text"
                                    placeholder="Enter your full name"
                                    value={fullName}
                                    onChange={(e) => setFullName(e.target.value)}
                                    required
                                    className="h-11 rounded-lg border-[#B8C9C9] bg-white px-3 text-sm focus-visible:ring-[#12494B]"
                                />
                            </div>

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
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    className="h-11 rounded-lg border-[#B8C9C9] bg-white px-3 text-sm focus-visible:ring-[#12494B]"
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
                                    placeholder="Create a password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    aria-invalid={submitted && !passwordValid}
                                    className={`h-11 rounded-lg bg-white px-3 text-sm focus-visible:ring-[#12494B] ${
                                        submitted && !passwordValid
                                            ? "border-red-600 focus-visible:ring-red-500"
                                            : "border-[#B8C9C9]"
                                    }`}
                                />

                                {/* PASSWORD VALIDATION */}
                                {!passwordValid && (
                                    <p className="flex items-center gap-1 text-xs text-red-700">
                                        <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                                        Use at least 8 characters, with one number.
                                    </p>
                                )}

                                {submitted && !passwordValid && (
                                    <p className="text-xs text-red-700">
                                        Please enter a valid password before continuing.
                                    </p>
                                )}
                            </div>

                            {error && (
                                <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                                    {error}
                                </p>
                            )}

                            {/* CREATE ACCOUNT BUTTON */}
                            <Button
                                type="submit"
                                disabled={loading}
                                className="h-12 w-full rounded-lg bg-[#020D0C] text-sm font-semibold text-white hover:bg-[#12494B] disabled:opacity-60"
                            >
                                {loading ? "Creating account..." : "Create account"}
                            </Button>

                        </form>

                        {/* DIVIDER */}
                        <div className="my-5 flex items-center gap-3">
                            <Separator className="flex-1 bg-gray-200" />

                            <span className="whitespace-nowrap text-xs text-gray-500">
                                or use your email
                            </span>

                            <Separator className="flex-1 bg-gray-200" />
                        </div>

                        {/* GOOGLE SIGNUP */}
                        <Button
                            type="button"
                            variant="outline"
                            onClick={handleGoogleSignUp}
                            className="h-11 w-full border border-[#B8C9C9] bg-white text-sm font-semibold text-[#071414] hover:bg-gray-50"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 48 48"
                                className="mr-2 h-5 w-5"
                                aria-hidden="true"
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

                        {/* LOGIN LINK */}
                        <p className="mt-5 text-center text-sm text-[#071414]">
                            Already have an account?{" "}
                            <a
                                href="/login"
                                className="font-semibold text-[#12494B] underline underline-offset-2 hover:text-[#071414]"
                            >
                                Log in
                            </a>
                        </p>

                    </div>
                </section>

                {/* RIGHT SIDE - DESKTOP IMAGE */}
                <section className="relative hidden min-h-screen overflow-hidden bg-[#F3F0DF] lg:block">
                    <Image
                        src="/images/signup_side_image.jpg"
                        alt="Ashor signup illustration"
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