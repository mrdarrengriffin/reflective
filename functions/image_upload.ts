interface Env {
  IMAGES_BUCKET: R2Bucket;
}

interface UserInfo {
  sub: string;
  "custom:stripe-customer-id": string;
  email_verified: boolean;
  "custom:sub-exp": string;
  "custom:alexa-refresh-token": string;
  email: string;
  username: string;
}

const getCognitoId = async (token: string): Promise<string | null> => {
  const response = await fetch("https://auth.nabucasa.com/oauth2/userInfo", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok || response.status !== 200) {
    return null;
  }

  const data = (await response.json()) as UserInfo;

  return data.username;
};

export const onRequestPost: PagesFunction<Env> = async (
  context: EventContext<Env, string, any>,
) => {
  const { request, env } = context;

  const authToken = request.headers.get("cognito-auth-token");

  let cognitoId: string | null = null;

  try {
    cognitoId = await getCognitoId(authToken);

    if (!cognitoId) {
      return new Response("Unauthorized", { status: 401 });
    }
  } catch (error: any) {
    console.error(error);
    return new Response("Unauthorized", { status: 401 });
  }

  const contentType = context.request.headers.get("Content-Type") || "";
  if (!contentType.includes("multipart/form-data")) {
    return new Response("Unsupported media type", { status: 415 });
  }

  try {
    const formData = await request.formData();
    const imageData = formData.get("imageData");
    const image = formData.get("image") as File | string | null;

    if (
      !imageData ||
      !image ||
      !(image instanceof File) ||
      !(image.type === "image/png")
    ) {
      console.error("Invalid upload data", {
        imageType: image instanceof File ? image.type : null,
      });
      return new Response("Invalid upload data", { status: 400 });
    }

    const imageName = [cognitoId, imageData, Date.now()]
      .filter(Boolean)
      .join("_");

    await env.IMAGES_BUCKET.put(imageName, image);

    return new Response(`Image with name ${imageName} uploaded successfully!`, {
      status: 201,
    });
  } catch (error: any) {
    console.error(error);
    return new Response("Error uploading the image", { status: 500 });
  }
};
