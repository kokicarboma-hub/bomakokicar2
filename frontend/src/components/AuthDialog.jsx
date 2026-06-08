import React, { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Leaf, Mail, Lock, User } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../hooks/use-toast";

const AuthDialog = ({ open, onOpenChange, mode, setMode }) => {
  const { login, register } = useAuth();
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (mode === "login") {
        await login({ email: form.email, password: form.password });
        toast({ title: "Dobrodošli nazad!", description: "Uspešno ste se prijavili." });
      } else {
        if (!form.name.trim()) throw new Error("Unesite ime i prezime.");
        if (form.password.length < 6) throw new Error("Lozinka mora imati najmanje 6 karaktera.");
        await register(form);
        toast({ title: "Uspešna registracija!", description: "Dobrodošli na Boma Kokičar." });
      }
      onOpenChange(false);
      setForm({ name: "", email: "", password: "" });
    } catch (err) {
      const message = err?.response?.data?.detail || err?.message || "Došlo je do greške.";
      toast({
        title: "Greška",
        description: message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const switchMode = () => {
    setMode(mode === "login" ? "register" : "login");
    setForm({ name: "", email: "", password: "" });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md p-0 overflow-hidden">
        <div className="bg-gradient-to-br from-green-700 to-green-900 px-6 py-8 text-white">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-white/15 backdrop-blur flex items-center justify-center">
              <Leaf className="w-6 h-6" strokeWidth={2.5} />
            </div>
            <div>
              <DialogTitle className="text-xl font-extrabold">
                {mode === "login" ? "Dobrodošli nazad" : "Pridruži nam se"}
              </DialogTitle>
              <DialogDescription className="text-white/80 text-sm">
                {mode === "login"
                  ? "Prijavite se da nastavite"
                  : "Napravite nalog za brže porudžbine"}
              </DialogDescription>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-6 space-y-4">
          {mode === "register" && (
            <div className="space-y-2">
              <Label htmlFor="name" className="text-xs uppercase tracking-wider text-stone-600">Ime i prezime</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                <Input
                  id="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Petar Petrović"
                  className="pl-10 h-11"
                  required
                />
              </div>
            </div>
          )}
          <div className="space-y-2">
            <Label htmlFor="email" className="text-xs uppercase tracking-wider text-stone-600">Email adresa</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
              <Input
                id="email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="vase@email.com"
                className="pl-10 h-11"
                required
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="password" className="text-xs uppercase tracking-wider text-stone-600">Lozinka</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
              <Input
                id="password"
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="••••••••"
                className="pl-10 h-11"
                required
              />
            </div>
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="w-full h-11 bg-stone-900 hover:bg-stone-800 text-white font-semibold rounded-full"
          >
            {loading ? "Obrada..." : mode === "login" ? "Prijavi se" : "Registruj se"}
          </Button>

          <p className="text-center text-sm text-stone-600 pt-2">
            {mode === "login" ? "Nemate nalog?" : "Već imate nalog?"}{" "}
            <button
              type="button"
              onClick={switchMode}
              className="text-orange-600 font-semibold hover:underline"
            >
              {mode === "login" ? "Registrujte se" : "Prijavite se"}
            </button>
          </p>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AuthDialog;
