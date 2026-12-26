import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { AuthUser } from "../../types/donation";

const AUTH_STORAGE_KEY = "harboraid_auth_session";

export interface AuthState {
  user: AuthUser | null;
  token: string | null;
}

function loadPersistedAuth(): AuthState {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) {
      return { user: null, token: null };
    }
    const parsed = JSON.parse(raw) as AuthState;
    if (parsed && parsed.token && parsed.user) {
      return parsed;
    }
  } catch {
    // Ignore corrupted storage entries and reset session.
  }
  return { user: null, token: null };
}

const initialState: AuthState = loadPersistedAuth();

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials(
      state,
      action: PayloadAction<{ user: AuthUser; token: string }>
    ) {
      state.user = action.payload.user;
      state.token = action.payload.token;
      try {
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(action.payload));
      } catch {
        // Ignore storage quota issues.
      }
    },
    logout(state) {
      state.user = null;
      state.token = null;
      try {
        localStorage.removeItem(AUTH_STORAGE_KEY);
      } catch {
        // Ignore storage removal errors.
      }
    }
  }
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;
