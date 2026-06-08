import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, Menu, X, User, LogOut, Leaf } from "lucide-react";
import { Button } from "../components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "../components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "../components/ui/dropdown-menu";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import AuthDialog from "./AuthDialog";
import CartDrawer from "./CartDrawer";
import { PHONE, EMAIL } from "../mock";

const NavLinks = ({ onClick, vertical }) => {
  const links = [
    { id: "hero", label: "Početna" },
    { id: "about", label: "O nama" },
    { id: "products", label: "Proizvodi" },
    { id: "order", label: "Narudžbina" },
  ];
  const handleClick = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    if (onClick) onClick();
  };
  return (
    <nav className={vertical ? "flex flex-col gap-2 mt-8" : "hidden lg:flex items-center gap-8"}>
      {links.map((l) => (
        <button
          key={l.id}
          onClick={() => handleClick(l.id)}
          className={
            vertical
              ? "text-left py-3 px-4 rounded-lg hover:bg-stone-100 font-medium tracking-wider text-sm uppercase"
              : "text-sm uppercase tracking-widest font-semibold text-stone-700 hover:text-orange-600 transition-colors"
          }
        >
          {l.label}
        </button>
      ))}
    </nav>
  );
};

const Header = () => {
  const { count } = useCart();
  const { user, logout } = useAuth();
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState("login");
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const openAuth = (mode) => {
    setAuthMode(mode);
    setAuthOpen(true);
  };

  return (
    <>
      {/* Top bar */}
      <div className="hidden md:flex w-full justify-between items-center px-8 py-3 text-xs text-stone-600 bg-stone-50 border-b border-stone-100">
        <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="flex items-center gap-2 hover:text-orange-600 transition-colors">
          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
          {PHONE}
        </a>
        <a href={`mailto:${EMAIL}`} className="flex items-center gap-2 hover:text-orange-600 transition-colors">
          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
          {EMAIL}
        </a>
      </div>

      {/* Main header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-100">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-700 to-green-900 flex items-center justify-center shadow-sm transition-transform group-hover:scale-105">
              <Leaf className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-xl font-extrabold tracking-tight">
              Boma <span className="text-orange-600">Kokičar</span>
            </span>
          </Link>

          <NavLinks />

          <div className="flex items-center gap-2">
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="hidden md:flex items-center gap-2 rounded-full px-4">
                    <User className="w-4 h-4" />
                    <span className="text-sm font-medium">{user.name.split(" ")[0]}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <div className="px-3 py-2">
                    <p className="font-semibold text-sm">{user.name}</p>
                    <p className="text-xs text-stone-500">{user.email}</p>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout} className="cursor-pointer">
                    <LogOut className="w-4 h-4 mr-2" /> Odjavi se
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="hidden md:flex items-center gap-1">
                <Button
                  variant="ghost"
                  onClick={() => openAuth("login")}
                  className="text-sm font-semibold rounded-full px-4"
                >
                  Prijava
                </Button>
                <Button
                  onClick={() => openAuth("register")}
                  className="text-sm font-semibold rounded-full px-5 bg-stone-900 hover:bg-stone-800 text-white"
                >
                  Registracija
                </Button>
              </div>
            )}

            <button
              onClick={() => setCartOpen(true)}
              className="flex items-center gap-2 bg-stone-900 hover:bg-stone-800 text-white rounded-full px-4 py-2.5 transition-colors"
            >
              <ShoppingCart className="w-4 h-4" />
              <span className="text-sm font-bold">{count} RSD</span>
            </button>

            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden">
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72">
                <NavLinks onClick={() => setMobileOpen(false)} vertical />
                <div className="mt-6 border-t pt-6">
                  {user ? (
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
                          <User className="w-5 h-5 text-orange-600" />
                        </div>
                        <div>
                          <p className="font-semibold text-sm">{user.name}</p>
                          <p className="text-xs text-stone-500">{user.email}</p>
                        </div>
                      </div>
                      <Button variant="outline" onClick={logout} className="w-full">
                        <LogOut className="w-4 h-4 mr-2" /> Odjavi se
                      </Button>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-2">
                      <Button
                        variant="outline"
                        onClick={() => {
                          setMobileOpen(false);
                          openAuth("login");
                        }}
                      >
                        Prijava
                      </Button>
                      <Button
                        onClick={() => {
                          setMobileOpen(false);
                          openAuth("register");
                        }}
                        className="bg-stone-900 hover:bg-stone-800 text-white"
                      >
                        Registracija
                      </Button>
                    </div>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <AuthDialog
        open={authOpen}
        onOpenChange={setAuthOpen}
        mode={authMode}
        setMode={setAuthMode}
      />
      <CartDrawer open={cartOpen} onOpenChange={setCartOpen} />
    </>
  );
};

export default Header;
