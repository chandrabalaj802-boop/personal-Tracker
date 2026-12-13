/* ==========================================================================
   Supabase Passwordless Email OTP Auth Client
   Supports signInWithOtp, verifyOtp, getSession, signOut,
   persistSession: true, and autoRefreshToken: true.
   ========================================================================== */

const SUPABASE_CONFIG = {
  url: "https://bqdlasgtjitvupptegtg.supabase.co",
  anonKey: "sb_publishable_0MAXFWhWqakDIBCD3uZ3hw_Ot_2149r"
};

const AUTH_STORAGE_KEY = "my_tracker_auth_session_v1";

function createSupabaseClient(url, anonKey, config = {}) {
  const authOptions = {
    persistSession: config.auth?.persistSession !== false,
    autoRefreshToken: config.auth?.autoRefreshToken !== false
  };

  let memorySession = null;
  let refreshTimerId = null;

  async function authRequest(path, { method = "POST", body = null, accessToken = null } = {}) {
    const headers = {
      apikey: anonKey,
      "Content-Type": "application/json"
    };
    if (accessToken) {
      headers.Authorization = `Bearer ${accessToken}`;
    }

    const res = await fetch(`${url}/auth/v1/${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined
    });

    const text = await res.text();
    let data = {};
    try {
      data = text ? JSON.parse(text) : {};
    } catch (e) {
      data = {};
    }

    if (!res.ok) {
      const errMsg = data.msg || data.error_description || data.message || "Authentication failed.";
      throw new Error(errMsg);
    }
    return data;
  }

  function readStoredSession() {
    if (!authOptions.persistSession) return memorySession;
    try {
      const raw = localStorage.getItem(AUTH_STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function writeStoredSession(session) {
    memorySession = session;
    if (authOptions.persistSession) {
      if (session) localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
      else localStorage.removeItem(AUTH_STORAGE_KEY);
    }
    scheduleAutoRefresh(session);
  }

  function normalizeSession(raw) {
    if (!raw || !raw.access_token || !raw.user) return null;
    const expiresIn = Number(raw.expires_in) || 3600;
    const expiresAt = raw.expires_at || Math.floor(Date.now() / 1000) + expiresIn;
    return {
      access_token: raw.access_token,
      refresh_token: raw.refresh_token || "",
      expires_in: expiresIn,
      expires_at: expiresAt,
      token_type: raw.token_type || "bearer",
      user: raw.user
    };
  }

  function scheduleAutoRefresh(session) {
    if (refreshTimerId) {
      clearTimeout(refreshTimerId);
      refreshTimerId = null;
    }
    if (!authOptions.autoRefreshToken || !session || !session.refresh_token || !session.expires_at) {
      return;
    }
    const nowSec = Math.floor(Date.now() / 1000);
    const msUntilRefresh = Math.max(5000, (session.expires_at - nowSec - 60) * 1000);
    refreshTimerId = setTimeout(async () => {
      try {
        await auth.refreshSession();
      } catch (e) {
        // Refresh failure handled cleanly on next getSession check
      }
    }, msUntilRefresh);
  }

  const auth = {
    async signInWithOtp({ email, options = {} }) {
      try {
        const shouldCreateUser = options.shouldCreateUser !== false;
        const data = await authRequest("otp", {
          method: "POST",
          body: { email, create_user: shouldCreateUser }
        });
        return { data, error: null };
      } catch (error) {
        return { data: null, error };
      }
    },

    async verifyOtp({ email, token, type = "email" }) {
      try {
        const data = await authRequest("verify", {
          method: "POST",
          body: { email, token, type }
        });
        const session = normalizeSession(data);
        if (!session) {
          throw new Error("Verification succeeded but no session was returned.");
        }
        writeStoredSession(session);
        return { data: { session, user: session.user }, error: null };
      } catch (error) {
        return { data: null, error };
      }
    },

    async refreshSession() {
      const current = readStoredSession();
      if (!current || !current.refresh_token) {
        writeStoredSession(null);
        return { data: { session: null }, error: new Error("No refresh token available.") };
      }
      try {
        const data = await authRequest("token?grant_type=refresh_token", {
          method: "POST",
          body: { refresh_token: current.refresh_token }
        });
        const session = normalizeSession(data);
        writeStoredSession(session);
        return { data: { session }, error: null };
      } catch (error) {
        writeStoredSession(null);
        return { data: { session: null }, error };
      }
    },

    async getSession() {
      const stored = readStoredSession();
      if (!stored || !stored.access_token || !stored.user) {
        return { data: { session: null }, error: null };
      }

      const nowSec = Math.floor(Date.now() / 1000);
      const isExpiringSoon = stored.expires_at && stored.expires_at - nowSec < 60;

      if (isExpiringSoon && authOptions.autoRefreshToken && stored.refresh_token) {
        return await auth.refreshSession();
      }
      if (isExpiringSoon && !stored.refresh_token) {
        writeStoredSession(null);
        return { data: { session: null }, error: null };
      }

      scheduleAutoRefresh(stored);
      return { data: { session: stored }, error: null };
    },

    async signOut() {
      const current = readStoredSession();
      writeStoredSession(null);
      if (current && current.access_token) {
        try {
          await authRequest("logout", {
            method: "POST",
            accessToken: current.access_token
          });
        } catch (e) {
          // Local session is already cleared
        }
      }
      return { error: null };
    }
  };

  return { auth };
}

window.supabase = createSupabaseClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.anonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true
  }
});

function showAuthBanner(box, msg, type = "error") {
  if (!box) return;
  if (!msg) {
    box.style.display = "none";
    box.textContent = "";
    box.className = "";
    return;
  }
  box.style.display = "block";
  box.className = type === "success" ? "success-msg" : "error-msg";
  box.textContent = msg;
}
