const REPOSITORY_NAME = "python_basic";
const FILE_NAMES = {
  basic: "basic.py",
  medium: "medium.py",
  interview: "interview.py",
  theory: "theory.md"
};
const ALLOWED_FILE_PATHS = new Set([
  "day-01/basic.py",
  "day-01/medium.py",
  "day-01/interview.py",
  "day-01/theory.md"
]);
const MAX_CONTENT_LENGTH = 100000;
const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS"
};

function jsonResponse(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...CORS_HEADERS,
      "Content-Type": "application/json"
    }
  });
}

function encodeBase64Utf8(value) {
  const bytes = new TextEncoder().encode(value);
  let binary = "";
  const chunkSize = 0x8000;
  for (let offset = 0; offset < bytes.length; offset += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + chunkSize));
  }
  return btoa(binary);
}

async function getResponseError(response) {
  const text = await response.text();
  if (!text) return `GitHub returned ${response.status}.`;
  try {
    const body = JSON.parse(text);
    return typeof body.message === "string" ? body.message.slice(0, 300) : `GitHub returned ${response.status}.`;
  } catch {
    return text.slice(0, 300);
  }
}

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") {
    return new Response("ok", { headers: CORS_HEADERS });
  }
  if (request.method !== "POST") {
    return jsonResponse(405, { error: "Only POST requests are accepted." });
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY");
  const allowedUserId = Deno.env.get("ALLOWED_SUPABASE_USER_ID");
  const githubOwner = Deno.env.get("GITHUB_OWNER");
  const githubToken = Deno.env.get("GITHUB_TOKEN");
  const githubCommitEmail = Deno.env.get("GITHUB_COMMIT_EMAIL");
  const githubCommitName = Deno.env.get("GITHUB_COMMIT_NAME") || githubOwner || "";
  const missingSecrets = [
    ["SUPABASE_URL", supabaseUrl],
    ["SUPABASE_ANON_KEY", supabaseAnonKey],
    ["ALLOWED_SUPABASE_USER_ID", allowedUserId],
    ["GITHUB_OWNER", githubOwner],
    ["GITHUB_TOKEN", githubToken],
    ["GITHUB_COMMIT_EMAIL", githubCommitEmail]
  ].filter(([, value]) => !value).map(([name]) => name);

  if (missingSecrets.length) {
    return jsonResponse(500, { error: `Function configuration is missing: ${missingSecrets.join(", ")}.` });
  }
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(allowedUserId)) {
    return jsonResponse(500, { error: "ALLOWED_SUPABASE_USER_ID must be a valid Supabase user UUID." });
  }
  if (!/^[A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?$/.test(githubOwner)) {
    return jsonResponse(500, { error: "GITHUB_OWNER is not a valid GitHub account name." });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(githubCommitEmail)) {
    return jsonResponse(500, { error: "GITHUB_COMMIT_EMAIL must be a valid email address." });
  }

  const authorization = request.headers.get("Authorization") || "";
  if (!/^Bearer\s+\S+$/i.test(authorization)) {
    return jsonResponse(401, { error: "A signed-in Supabase session is required." });
  }

  let authResponse;
  try {
    authResponse = await fetch(`${supabaseUrl}/auth/v1/user`, {
      headers: {
        apikey: supabaseAnonKey,
        Authorization: authorization
      }
    });
  } catch {
    return jsonResponse(502, { error: "Could not verify the Supabase session. Try again." });
  }
  if (!authResponse.ok) {
    return jsonResponse(401, { error: "The Supabase session is invalid or expired." });
  }

  let authenticatedUser;
  try {
    authenticatedUser = await authResponse.json();
  } catch {
    return jsonResponse(502, { error: "Supabase returned an invalid session response." });
  }
  if (typeof authenticatedUser?.id !== "string") {
    return jsonResponse(502, { error: "Supabase returned an invalid session response." });
  }
  if (authenticatedUser.id.toLowerCase() !== allowedUserId.toLowerCase()) {
    return jsonResponse(403, { error: "This account is not allowed to push to the configured repository." });
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return jsonResponse(400, { error: "The request body must be valid JSON." });
  }
  if (!payload || payload.day !== 1) {
    return jsonResponse(400, { error: "GitHub push is limited to Day 1." });
  }
  if (typeof payload.type !== "string" || !Object.hasOwn(FILE_NAMES, payload.type)) {
    return jsonResponse(400, { error: "Task type must be basic, medium, interview, or theory." });
  }
  if (typeof payload.content !== "string" || !payload.content.trim() || payload.content.length > MAX_CONTENT_LENGTH) {
    return jsonResponse(400, { error: `Task content must be non-empty and no longer than ${MAX_CONTENT_LENGTH} characters.` });
  }

  const filePath = `day-01/${FILE_NAMES[payload.type]}`;
  if (!ALLOWED_FILE_PATHS.has(filePath)) {
    return jsonResponse(400, { error: "The requested file path is not allowed." });
  }

  const githubHeaders = {
    Accept: "application/vnd.github+json",
    Authorization: `Bearer ${githubToken}`,
    "X-GitHub-Api-Version": "2026-03-10"
  };
  const githubFileUrl = `https://api.github.com/repos/${githubOwner}/${REPOSITORY_NAME}/contents/${filePath}`;

  let existingResponse;
  try {
    existingResponse = await fetch(githubFileUrl, { headers: githubHeaders });
  } catch {
    return jsonResponse(502, { error: "Could not reach GitHub to check the target file." });
  }

  let existingSha = "";
  if (existingResponse.ok) {
    let existingFile;
    try {
      existingFile = await existingResponse.json();
    } catch {
      return jsonResponse(502, { error: "GitHub returned an invalid file response." });
    }
    if (typeof existingFile.sha !== "string") {
      return jsonResponse(502, { error: "GitHub did not return the existing file revision." });
    }
    existingSha = existingFile.sha;
  } else if (existingResponse.status !== 404) {
    return jsonResponse(502, { error: await getResponseError(existingResponse) });
  }

  const commitAuthor = { name: githubCommitName, email: githubCommitEmail };
  const updateBody = {
    message: `Update Day ${String(payload.day).padStart(2, "0")} ${payload.type} task`,
    content: encodeBase64Utf8(payload.content),
    author: commitAuthor,
    committer: commitAuthor
  };
  if (existingSha) updateBody.sha = existingSha;

  let updateResponse;
  try {
    updateResponse = await fetch(githubFileUrl, {
      method: "PUT",
      headers: {
        ...githubHeaders,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(updateBody)
    });
  } catch {
    return jsonResponse(502, { error: "Could not reach GitHub to write the task file." });
  }
  if (!updateResponse.ok) {
    return jsonResponse(502, { error: await getResponseError(updateResponse) });
  }

  let updatedFile;
  try {
    updatedFile = await updateResponse.json();
  } catch {
    return jsonResponse(502, { error: "GitHub accepted the write but returned an invalid file response." });
  }
  const fileUrl = updatedFile.content?.html_url;
  let parsedFileUrl;
  try {
    parsedFileUrl = new URL(fileUrl);
  } catch {
    return jsonResponse(502, { error: "GitHub accepted the write but did not return the expected file link." });
  }
  const expectedPathPrefix = `/${githubOwner}/${REPOSITORY_NAME}/blob/`.toLowerCase();
  if (
    parsedFileUrl.protocol !== "https:"
    || parsedFileUrl.hostname !== "github.com"
    || !parsedFileUrl.pathname.toLowerCase().startsWith(expectedPathPrefix)
  ) {
    return jsonResponse(502, { error: "GitHub accepted the write but did not return the expected file link." });
  }

  return jsonResponse(200, {
    path: filePath,
    fileUrl: parsedFileUrl.href,
    action: existingSha ? "updated" : "created"
  });
});
