const SUPABASE_CONFIG = {
  url: "https://bqdlasgtjitvupptegtg.supabase.co",
  anonKey: "sb_publishable_0MAXFWhWqakDIBCD3uZ3hw_Ot_2149r"
};

const AUTH_STORAGE_KEY = "my_tracker_auth_session_v1";
let passwordRecovery = false;

function createSupabaseClient(url, anonKey) {
  let memorySession = null;
  let refreshTimerId = null;

  async function request(path, { method = "POST", body = null, accessToken = null, headers = {} } = {}) {
    const requestHeaders = {
      apikey: anonKey,
      "Content-Type": "application/json",
      ...headers
    };
    if (accessToken) requestHeaders.Authorization = `Bearer ${accessToken}`;

    const response = await fetch(`${url}/auth/v1/${path}`, {
      method,
      headers: requestHeaders,
      body: body === null ? undefined : JSON.stringify(body)
    });
    const text = await response.text();
    let data = {};
    if (text) {
      try {
        data = JSON.parse(text);
      } catch {
        data = {};
      }
    }

    if (!response.ok) {
      throw new Error(data.msg || data.error_description || data.message || "Authentication failed.");
    }
    return data;
  }

  function readStoredSession() {
    if (!localStorage.getItem(AUTH_STORAGE_KEY)) return memorySession;
    try {
      return JSON.parse(localStorage.getItem(AUTH_STORAGE_KEY));
    } catch {
      return null;
    }
  }

  function normalizeSession(raw) {
    if (!raw || !raw.access_token || !raw.user) return null;
    const expiresIn = Number(raw.expires_in) || 3600;
    return {
      access_token: raw.access_token,
      refresh_token: raw.refresh_token || "",
      expires_in: expiresIn,
      expires_at: Number(raw.expires_at) || Math.floor(Date.now() / 1000) + expiresIn,
      token_type: raw.token_type || "bearer",
      user: raw.user
    };
  }

  function storeSession(raw) {
    memorySession = normalizeSession(raw);
    if (memorySession) localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(memorySession));
    else localStorage.removeItem(AUTH_STORAGE_KEY);
    scheduleAutoRefresh(memorySession);
    return memorySession;
  }

  function scheduleAutoRefresh(session) {
    if (refreshTimerId) clearTimeout(refreshTimerId);
    refreshTimerId = null;
    if (!session || !session.refresh_token || !session.expires_at) return;

    const secondsUntilRefresh = session.expires_at - Math.floor(Date.now() / 1000) - 60;
    refreshTimerId = setTimeout(async () => {
      const result = await auth.refreshSession();
      if (result.error) window.dispatchEvent(new Event("learntrack-session-expired"));
    }, Math.max(5000, secondsUntilRefresh * 1000));
  }

  const auth = {
    async signUp({ email, password, options = {} }) {
      try {
        const redirect = options.emailRedirectTo
          ? `?redirect_to=${encodeURIComponent(options.emailRedirectTo)}`
          : "";
        const data = await request(`signup${redirect}`, { body: { email, password } });
        const session = normalizeSession(data);
        if (session) storeSession(session);
        return { data: { user: data.user || null, session }, error: null };
      } catch (error) {
        return { data: null, error };
      }
    },

    async signInWithPassword({ email, password }) {
      try {
        const data = await request("token?grant_type=password", { body: { email, password } });
        const session = storeSession(data);
        return { data: { user: session?.user || data.user, session }, error: null };
      } catch (error) {
        return { data: null, error };
      }
    },

    async resetPasswordForEmail(email, { redirectTo } = {}) {
      try {
        const redirect = redirectTo ? `?redirect_to=${encodeURIComponent(redirectTo)}` : "";
        const data = await request(`recover${redirect}`, { body: { email } });
        return { data, error: null };
      } catch (error) {
        return { data: null, error };
      }
    },

    async updateUser(attributes) {
      try {
        const session = readStoredSession();
        if (!session?.access_token) throw new Error("Your session has expired. Please sign in again.");
        const data = await request("user", {
          method: "PUT",
          body: attributes,
          accessToken: session.access_token
        });
        if (data && data.id) {
          const updated = { ...session, user: data };
          storeSession(updated);
        }
        return { data: { user: data }, error: null };
      } catch (error) {
        return { data: null, error };
      }
    },

    async getSession() {
      let session = readStoredSession();
      if (!session?.access_token) return { data: { session: null }, error: null };
      if (session.expires_at && session.expires_at - Math.floor(Date.now() / 1000) < 60) {
        const result = await auth.refreshSession();
        if (result.error) return result;
        session = result.data.session;
      } else {
        scheduleAutoRefresh(session);
      }
      return { data: { session }, error: null };
    },

    async refreshSession() {
      const current = readStoredSession();
      if (!current?.refresh_token) {
        storeSession(null);
        return { data: { session: null }, error: new Error("No refresh token is available.") };
      }
      try {
        const data = await request("token?grant_type=refresh_token", {
          body: { refresh_token: current.refresh_token }
        });
        return { data: { session: storeSession(data) }, error: null };
      } catch (error) {
        storeSession(null);
        return { data: { session: null }, error };
      }
    },

    async setSession(raw) {
      try {
        const user = await request("user", { method: "GET", accessToken: raw.access_token });
        const session = storeSession({ ...raw, user });
        return { data: { session, user }, error: null };
      } catch (error) {
        return { data: null, error };
      }
    },

    async signOut() {
      const current = readStoredSession();
      storeSession(null);
      if (current?.access_token) {
        try {
          await request("logout", { accessToken: current.access_token });
        } catch (error) {
          console.warn("Supabase sign-out request failed; the local session was cleared.", error);
        }
      }
      return { error: null };
    }
  };

  const data = {
    async loadTrackerState() {
      const { data: session, error } = await auth.getSession();
      if (error) throw error;
      if (!session.session?.access_token || !session.session.user?.id) {
        throw new Error("You need to sign in before loading tracker data.");
      }
      const response = await fetch(
        `${url}/rest/v1/tracker_data?select=data&user_id=eq.${encodeURIComponent(session.session.user.id)}&limit=1`,
        {
          headers: {
            apikey: anonKey,
            Authorization: `Bearer ${session.session.access_token}`
          }
        }
      );
      if (!response.ok) throw new Error(`Could not load tracker data (${response.status}).`);
      const rows = await response.json();
      return rows.length ? rows[0].data : null;
    },

    async saveTrackerState(state) {
      const { data: session, error } = await auth.getSession();
      if (error) throw error;
      const activeSession = session.session;
      if (!activeSession?.access_token || !activeSession.user?.id) {
        throw new Error("Your session has expired. Sign in again to save tracker changes.");
      }
      const response = await fetch(`${url}/rest/v1/tracker_data?on_conflict=user_id`, {
        method: "POST",
        headers: {
          apikey: anonKey,
          Authorization: `Bearer ${activeSession.access_token}`,
          "Content-Type": "application/json",
          Prefer: "resolution=merge-duplicates,return=minimal"
        },
        body: JSON.stringify({
          user_id: activeSession.user.id,
          data: state,
          updated_at: new Date().toISOString()
        })
      });
      if (!response.ok) {
        const detail = await response.text();
        throw new Error(detail || `Could not save tracker data (${response.status}).`);
      }
    }
  };

  const functions = {
    async pushPythonTask({ day, type, content }) {
      const { data: sessionData, error } = await auth.getSession();
      if (error) throw error;
      const session = sessionData.session;
      if (!session?.access_token || !session.user?.id) {
        throw new Error("Sign in again before pushing a task to GitHub.");
      }

      const response = await fetch(`${url}/functions/v1/rapid-service`, {
        method: "POST",
        headers: {
          apikey: anonKey,
          Authorization: `Bearer ${session.access_token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ day, type, content })
      });
      const text = await response.text();
      let result = {};
      if (text) {
        try {
          result = JSON.parse(text);
        } catch {
          throw new Error("The GitHub function returned an invalid response.");
        }
      }
      if (!result || typeof result !== "object" || Array.isArray(result)) {
        throw new Error("The GitHub function returned an invalid response.");
      }
      if (!response.ok) {
        throw new Error(typeof result.error === "string" ? result.error : `Could not push the task (${response.status}).`);
      }
      return result;
    }
  };

  return { auth, data, functions };
}

window.supabase = createSupabaseClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.anonKey);

function authRedirectUrl() {
  return `${window.location.origin}${window.location.pathname}`;
}

function showAuthMessage(message, type = "error") {
  const box = document.getElementById("authMessage");
  if (!box) return;
  box.textContent = message;
  box.className = `auth-message ${type}`;
  box.hidden = !message;
}

function setAuthBusy(form, busy, label) {
  const button = form.querySelector('button[type="submit"]');
  if (!button) return;
  if (busy) {
    button.dataset.originalLabel = button.textContent;
    button.textContent = label;
    button.disabled = true;
  } else {
    button.textContent = button.dataset.originalLabel || button.textContent;
    button.disabled = false;
  }
}

function clearLoginPasswords() {
  ["authPassword", "authConfirmPassword"].forEach((id) => {
    const input = document.getElementById(id);
    if (input) input.value = "";
  });
}

function setAuthMode(mode) {
  const isForgot = mode === "forgot";
  const isSignup = mode === "signup";
  document.getElementById("authTabs").hidden = isForgot;
  document.getElementById("loginForm").hidden = isForgot;
  document.getElementById("forgotForm").hidden = !isForgot;
  document.getElementById("authTitle").textContent = isForgot ? "Reset your password" : isSignup ? "Create your account" : "Welcome back";
  document.getElementById("authDescription").textContent = isForgot
    ? "We’ll email you a secure link to choose a new password."
    : isSignup ? "Start tracking your learning progress." : "Sign in to continue your learning journey.";
  document.getElementById("authMode").value = isSignup ? "signup" : "signin";
  document.querySelector('#loginForm button[type="submit"]').textContent = isSignup ? "Create account" : "Sign In";
  document.querySelectorAll("[data-auth-tab]").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.authTab === (isSignup ? "signup" : "signin"));
    tab.setAttribute("aria-selected", String(tab.dataset.authTab === (isSignup ? "signup" : "signin")));
  });
  document.getElementById("confirmPasswordField").hidden = !isSignup;
  document.getElementById("authPassword").autocomplete = isSignup ? "new-password" : "current-password";
  document.getElementById("authConfirmPassword").required = isSignup;
  showAuthMessage("");
}

function showAuthScreen({ page = "login", mode = "signin", message = "", type = "error" } = {}) {
  document.getElementById("appScreen").style.display = "none";
  document.getElementById("loginScreen").hidden = page !== "login";
  document.getElementById("resetScreen").hidden = page !== "reset";
  if (page === "login") {
    setAuthMode(mode);
    showAuthMessage(message, type);
  } else {
    const box = document.getElementById("resetMessage");
    box.textContent = message;
    box.className = `auth-message ${type}`;
    box.hidden = !message;
  }
}

async function completeAuthentication(session) {
  if (!session) {
    clearLoginPasswords();
    showAuthScreen({
      page: "login",
      message: "Your account is ready. Check your email to verify it, then sign in.",
      type: "success"
    });
    return;
  }
  showAuthMessage("Loading your tracker…", "info");
  try {
    await window.startTracker(session);
    clearLoginPasswords();
    document.getElementById("loginScreen").hidden = true;
    showAuthMessage("");
  } catch (error) {
    showAuthScreen({ page: "login", message: error.message || "Unable to load your tracker." });
  }
}

async function initializeAuthFlow() {
  const loginScreen = document.getElementById("loginScreen");
  loginScreen.hidden = false;
  document.querySelectorAll("[data-auth-tab]").forEach((tab) => {
    tab.addEventListener("click", () => setAuthMode(tab.dataset.authTab));
  });

  document.getElementById("forgotPasswordLink").addEventListener("click", () => {
    setAuthMode("forgot");
  });
  document.getElementById("backToSignIn").addEventListener("click", () => {
    setAuthMode("signin");
  });
  document.getElementById("authPassword").addEventListener("input", (event) => {
    if (document.getElementById("authMode").value === "signup") {
      event.target.setCustomValidity(event.target.value.length >= 8 ? "" : "Use at least 8 characters.");
    } else {
      event.target.setCustomValidity("");
    }
  });

  document.getElementById("loginForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const mode = document.getElementById("authMode").value;
    const email = document.getElementById("authEmail").value.trim();
    const password = document.getElementById("authPassword").value;
    if (mode === "signup" && password.length < 8) {
      showAuthMessage("Password must be at least 8 characters long.");
      return;
    }
    if (mode === "signup" && password !== document.getElementById("authConfirmPassword").value) {
      showAuthMessage("The passwords do not match.");
      return;
    }

    setAuthBusy(form, true, mode === "signup" ? "Creating account…" : "Signing in…");
    showAuthMessage(mode === "signup" ? "Creating your account…" : "Signing you in…", "info");
    const result = mode === "signup"
      ? await window.supabase.auth.signUp({ email, password, options: { emailRedirectTo: authRedirectUrl() } })
      : await window.supabase.auth.signInWithPassword({ email, password });
    setAuthBusy(form, false);
    if (result.error) {
      showAuthMessage(result.error.message || "Authentication failed.");
      return;
    }
    if (mode === "signup" && !result.data.session) {
      setAuthMode("signin");
      clearLoginPasswords();
      showAuthMessage("Account created. Verify your email using the link we sent, then sign in.", "success");
      return;
    }
    await completeAuthentication(result.data.session);
  });

  document.getElementById("forgotForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    setAuthBusy(form, true, "Sending link…");
    showAuthMessage("Sending password reset link…", "info");
    const result = await window.supabase.auth.resetPasswordForEmail(
      document.getElementById("forgotEmail").value.trim(),
      { redirectTo: authRedirectUrl() }
    );
    setAuthBusy(form, false);
    if (result.error) {
      showAuthMessage(result.error.message || "Unable to send the reset link.");
      return;
    }
    showAuthMessage("If an account exists for that email, a password reset link is on its way.", "success");
  });

  document.getElementById("resetForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const password = document.getElementById("resetPassword").value;
    if (password.length < 8) {
      const box = document.getElementById("resetMessage");
      box.textContent = "Password must be at least 8 characters long.";
      box.className = "auth-message error";
      box.hidden = false;
      return;
    }
    if (password !== document.getElementById("resetConfirmPassword").value) {
      const box = document.getElementById("resetMessage");
      box.textContent = "The passwords do not match.";
      box.className = "auth-message error";
      box.hidden = false;
      return;
    }
    setAuthBusy(form, true, "Updating password…");
    const resetMessage = document.getElementById("resetMessage");
    resetMessage.textContent = "Updating password…";
    resetMessage.className = "auth-message info";
    resetMessage.hidden = false;
    const result = await window.supabase.auth.updateUser({ password });
    setAuthBusy(form, false);
    if (result.error) {
      resetMessage.textContent = result.error.message || "Unable to update your password.";
      resetMessage.className = "auth-message error";
      return;
    }
    await window.supabase.auth.signOut();
    clearLoginPasswords();
    passwordRecovery = false;
    showAuthScreen({
      page: "login",
      message: "Your password was updated. Sign in with your new password.",
      type: "success"
    });
  });

  document.addEventListener("submit", async (event) => {
    if (event.target.id !== "changePasswordForm") return;
    event.preventDefault();
    const form = event.target;
    const password = document.getElementById("settingsNewPassword").value;
    if (password.length < 8) {
      document.getElementById("settingsPasswordMessage").textContent = "Password must be at least 8 characters.";
      return;
    }
    if (password !== document.getElementById("settingsConfirmPassword").value) {
      document.getElementById("settingsPasswordMessage").textContent = "The passwords do not match.";
      return;
    }
    setAuthBusy(form, true, "Updating…");
    const result = await window.supabase.auth.updateUser({ password });
    setAuthBusy(form, false);
    document.getElementById("settingsPasswordMessage").textContent = result.error
      ? result.error.message
      : "Password updated successfully.";
    if (!result.error) form.reset();
  });

  document.addEventListener("click", async (event) => {
    if (!event.target.closest("#logoutBtn")) return;
    const saveError = await window.flushTrackerSave();
    await window.supabase.auth.signOut();
    window.stopTracker();
    clearLoginPasswords();
    showAuthScreen({
      page: "login",
      message: saveError
        ? `Signed out, but the latest tracker changes could not be saved: ${saveError}`
        : "You have been signed out.",
      type: saveError ? "error" : "success"
    });
  });

  window.addEventListener("learntrack-session-expired", () => {
    window.stopTracker();
    clearLoginPasswords();
    showAuthScreen({ page: "login", message: "Your session expired. Please sign in again." });
  });

  try {
    const hash = new URLSearchParams(window.location.hash.slice(1));
    const accessToken = hash.get("access_token");
    const type = hash.get("type");
    const callbackError = hash.get("error_description") || hash.get("error");
    if (callbackError) {
      window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
      throw new Error(callbackError);
    }
    if (type === "recovery" && !accessToken) {
      throw new Error("The password reset link is invalid or has expired. Request a new link.");
    }
    if (accessToken) {
      const result = await window.supabase.auth.setSession({
        access_token: accessToken,
        refresh_token: hash.get("refresh_token") || "",
        expires_in: hash.get("expires_in")
      });
      if (result.error) throw result.error;
      passwordRecovery = type === "recovery";
      window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
    }

    if (passwordRecovery) {
      showAuthScreen({ page: "reset" });
      document.getElementById("resetPassword").focus();
      return;
    }

    const { data, error } = await window.supabase.auth.getSession();
    if (error) throw error;
    if (data.session) await completeAuthentication(data.session);
    else showAuthScreen({ page: "login" });
  } catch (error) {
    showAuthScreen({ page: "login", message: error.message || "Unable to restore your session." });
  }
}
