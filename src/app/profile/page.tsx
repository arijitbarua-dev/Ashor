"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Camera, CheckCircle2, Save } from "lucide-react";
import { motion } from "motion/react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useSession } from "@/lib/auth-client";
import { getOverviewPathByRole } from "@/lib/role-redirect";
import { uploadPosterToImgbb } from "@/lib/actions/upload";
import { getProfileAction, updateProfileAction } from "@/lib/actions/profile";

function getInitials(name?: string | null) {
  const parts = (name || "U").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function ProfilePage() {
  const { data: session, refetch } = useSession();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [image, setImage] = useState("");
  const [role, setRole] = useState("attendee");

  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [savedMessage, setSavedMessage] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      const profile = await getProfileAction();
      if (cancelled) return;
      if (profile) {
        setName(profile.name || "");
        setEmail(profile.email || "");
        setMobile(profile.mobile || "");
        setImage(profile.image || "");
        setRole(profile.role || "attendee");
      } else if (session?.user) {
        setName(session.user.name || "");
        setEmail(session.user.email || "");
        setImage(session.user.image || "");
        setRole(
          (session.user as { role?: string | null }).role || "attendee"
        );
      }
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [session?.user]);

  const handleAvatarUpload = async (file?: File) => {
    if (!file) return;
    setError(null);
    setSavedMessage(null);
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("image", file);
      const res = await uploadPosterToImgbb(formData);
      if (res.error || !res.url) {
        setError(res.error || "Failed to upload avatar.");
      } else {
        setImage(res.url);
      }
    } catch {
      setError("Failed to upload avatar.");
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSavedMessage(null);
    setSaving(true);

    try {
      const res = await updateProfileAction({
        name: name.trim(),
        image: image.trim(),
        mobile: mobile.trim(),
      });

      if (res.error) {
        setError(res.error);
        return;
      }

      await refetch();
      setSavedMessage("Profile updated successfully.");
    } catch {
      setError("Could not update profile.");
    } finally {
      setSaving(false);
    }
  };

  const dashboardPath = getOverviewPathByRole(role);

  return (
    <div className="flex min-h-screen flex-col bg-[#F7FAFA]">
      <Navbar />

      <main className="mx-auto w-full max-w-[720px] flex-1 px-4 py-8 sm:px-8">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#071414] sm:text-3xl">
              My profile
            </h1>
            <p className="mt-1 text-sm text-[#5F7373]">
              Update your avatar, username, and mobile number.
            </p>
          </div>

          <Link href={dashboardPath}>
            <Button
              type="button"
              variant="outline"
              className="h-10 gap-2 rounded-lg border-[#D5E0E0] bg-white px-4 text-sm font-semibold text-[#071414] hover:bg-gray-50"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to dashboard
            </Button>
          </Link>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          onSubmit={handleSave}
          className="rounded-2xl border border-[#E5ECEC] bg-white p-6 sm:p-8"
        >
          {loading ? (
            <p className="text-sm text-[#5F7373]">Loading profile...</p>
          ) : (
            <div className="space-y-6">
              {/* AVATAR SECTION */}
              <div className="flex flex-col items-start gap-4 border-b border-[#E5ECEC] pb-6 sm:flex-row sm:items-center">
                {image ? (
                  <img
                    src={image}
                    alt={name || "User avatar"}
                    className="h-20 w-20 shrink-0 rounded-full border border-[#E5ECEC] object-cover"
                  />
                ) : (
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-[#12494B] text-xl font-bold text-white">
                    {getInitials(name)}
                  </div>
                )}

                <div className="flex-1">
                  <p className="text-sm font-bold text-[#071414]">
                    Profile photo
                  </p>
                  <p className="mt-0.5 text-xs text-[#5F7373]">
                    Upload a JPG or PNG image. Displayed in your sidebar and
                    navbar.
                  </p>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    className="hidden"
                    onChange={(e) => handleAvatarUpload(e.target.files?.[0])}
                  />

                  <div className="mt-3 flex flex-wrap gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      disabled={uploading}
                      onClick={() => fileInputRef.current?.click()}
                      className="h-9 gap-2 rounded-lg border-[#D5E0E0] bg-white px-3.5 text-xs font-semibold text-[#071414] hover:bg-gray-50"
                    >
                      <Camera className="h-3.5 w-3.5" />
                      {uploading ? "Uploading..." : "Change avatar"}
                    </Button>
                  </div>
                </div>
              </div>

              {/* USERNAME */}
              <div className="space-y-1.5">
                <Label
                  htmlFor="profile-name"
                  className="text-xs font-semibold text-[#071414]"
                >
                  Username / Full name
                </Label>
                <Input
                  id="profile-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  required
                  className="h-10 rounded-lg border-[#D5E0E0] bg-white px-3.5 text-sm text-[#071414] focus-visible:ring-[#12494B]"
                />
              </div>

              {/* EMAIL (READ ONLY) */}
              <div className="space-y-1.5">
                <Label
                  htmlFor="profile-email"
                  className="text-xs font-semibold text-[#071414]"
                >
                  Email
                </Label>
                <Input
                  id="profile-email"
                  value={email}
                  disabled
                  className="h-10 rounded-lg border-[#E5ECEC] bg-[#F7FAFA] px-3.5 text-sm text-[#6B7F7F]"
                />
              </div>

              {/* MOBILE */}
              <div className="space-y-1.5">
                <Label
                  htmlFor="profile-mobile"
                  className="text-xs font-semibold text-[#071414]"
                >
                  Mobile number
                </Label>
                <Input
                  id="profile-mobile"
                  type="tel"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="+880 1XXX-XXXXXX"
                  className="h-10 rounded-lg border-[#D5E0E0] bg-white px-3.5 text-sm text-[#071414] focus-visible:ring-[#12494B]"
                />
              </div>

              {error && (
                <p className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700">
                  {error}
                </p>
              )}

              {savedMessage && (
                <p className="flex items-center gap-2 rounded-lg border border-[#D4E8A8] bg-[#EDF5D9] px-3.5 py-2.5 text-xs font-medium text-[#4E6D13]">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  {savedMessage}
                </p>
              )}

              <div className="flex justify-end pt-2">
                <Button
                  type="submit"
                  disabled={saving || uploading}
                  className="h-10 gap-2 rounded-lg bg-[#12494B] px-6 text-sm font-semibold text-white hover:bg-[#0D3739] disabled:opacity-60"
                >
                  <Save className="h-4 w-4" />
                  {saving ? "Saving..." : "Save changes"}
                </Button>
              </div>
            </div>
          )}
        </motion.form>
      </main>

      <Footer />
    </div>
  );
}
