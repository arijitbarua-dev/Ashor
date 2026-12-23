"use server";

export async function uploadPosterToImgbb(
  formData: FormData
): Promise<{ url?: string; error?: string }> {
  const apiKey = process.env.IMGBB_API;
  if (!apiKey) {
    return { error: "IMGBB_API key is not configured in .env." };
  }

  const file = formData.get("image");
  if (!file || !(file instanceof File)) {
    return { error: "No image file provided." };
  }

  try {
    const arrayBuffer = await file.arrayBuffer();
    const base64 = Buffer.from(arrayBuffer).toString("base64");

    const body = new URLSearchParams();
    body.append("image", base64);

    const response = await fetch(
      `https://api.imgbb.com/1/upload?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        body,
      }
    );

    const json = await response.json();
    if (!response.ok || !json?.success) {
      return {
        error: json?.error?.message || "ImgBB upload failed.",
      };
    }

    return {
      url: json.data?.display_url || json.data?.url,
    };
  } catch (err) {
    return {
      error: err instanceof Error ? err.message : "Failed to upload image.",
    };
  }
}