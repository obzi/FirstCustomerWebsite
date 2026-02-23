import React, { useState } from "react";
import { Lock, User, Eye, EyeOff, AlertCircle } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

export const AdminLogin = ({ onLogin }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!username.trim() || !password.trim()) {
      setError("Vyplňte obě pole");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/auth.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: username.trim(), password }),
      });

      const data = await res.json();

      if (data.success && data.token) {
        sessionStorage.setItem("admin_token", data.token);
        onLogin(data.token);
      } else {
        setError(data.error || "Neplatné přihlašovací údaje");
      }
    } catch {
      setError("Server není dostupný. Admin panel funguje pouze na hostingu s PHP.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center mx-auto mb-4">
            <Lock className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-xl font-semibold text-gray-900">Administrace</h1>
          <p className="text-gray-500 text-sm mt-1">Marino Barber Shop</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-4">
          {error && (
            <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {error}
            </div>
          )}

          <div>
            <Label htmlFor="username" className="text-gray-700 text-sm font-medium">
              Uživatelské jméno
            </Label>
            <div className="relative mt-1.5">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="pl-10 bg-gray-50 border-gray-200 focus:bg-white"
                placeholder="Zadejte jméno"
                maxLength={100}
                autoComplete="username"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="password" className="text-gray-700 text-sm font-medium">
              Heslo
            </Label>
            <div className="relative mt-1.5">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-10 pr-10 bg-gray-50 border-gray-200 focus:bg-white"
                placeholder="Zadejte heslo"
                maxLength={200}
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <Button
            type="submit"
            className="w-full bg-gray-900 hover:bg-gray-800 text-white font-medium py-2.5"
            disabled={loading}
          >
            {loading ? "Přihlašování..." : "Přihlásit se"}
          </Button>
        </form>

        <p className="text-center text-gray-400 text-xs mt-6">
          <a href="/" className="hover:text-gray-600 transition-colors">
            ← Zpět na web
          </a>
        </p>
      </div>
    </div>
  );
};
