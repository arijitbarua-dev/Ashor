"use server";

export async function uploadPosterToImgbb(
  formData: FormData
): Promise<{ url?: string; error?: string }> {
  const apiKey = process.env.IMGBB_API;
  if (!apiKey) {
    return { error: "IMGBB_API key is not configured in .env." };
  }

  const file = formData.get("image");
  if (!file || typeof (file as Blob).arrayBuffer !== "function") {
    return { error: "No image file provided." };
  }

  try {
    const arrayBuffer = await (file as Blob).arrayBuffer();
    const base64 = Buffer.from(arrayBuffer).toString("base64");

    const imgbbForm = new FormData();
    imgbbForm.append("image", base64);

    const response = await fetch(
      `https://api.imgbb.com/1/upload?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        body: imgbbForm,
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
