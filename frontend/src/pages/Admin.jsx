import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Package,
  TrendingUp,
  CheckCircle2,
  Truck,
  XCircle,
  Clock,
  Phone,
  MapPin,
  Mail,
  Leaf,
  ArrowLeft,
  LogOut,
  RefreshCw,
} from "lucide-react";
import { Button } from "../components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { useAuth } from "../context/AuthContext";
import { adminApi } from "../lib/api";
import { useToast } from "../hooks/use-toast";
import AuthDialog from "../components/AuthDialog";

const STATUS_META = {
  nova: { label: "Nova", color: "bg-orange-100 text-orange-700 border-orange-200", icon: Clock },
  potvrdjena: { label: "Potvrđena", color: "bg-blue-100 text-blue-700 border-blue-200", icon: CheckCircle2 },
  isporucena: { label: "Isporučena", color: "bg-green-100 text-green-700 border-green-200", icon: Truck },
  otkazana: { label: "Otkazana", color: "bg-red-100 text-red-700 border-red-200", icon: XCircle },
};

const StatCard = ({ label, value, icon: Icon, color = "text-orange-600", bg = "bg-orange-50" }) => (
  <div className="bg-white rounded-2xl p-5 border border-stone-100 hover:shadow-md transition-shadow">
    <div className="flex items-center justify-between mb-2">
      <span className="text-xs font-bold uppercase tracking-wider text-stone-500">{label}</span>
      <div className={`w-9 h-9 rounded-xl ${bg} flex items-center justify-center`}>
        <Icon className={`w-4 h-4 ${color}`} />
      </div>
    </div>
    <p className="text-3xl font-black text-stone-900">{value}</p>
  </div>
);

const OrderCard = ({ order, onUpdate }) => {
  const meta = STATUS_META[order.status] || STATUS_META.nova;
  const StatusIcon = meta.icon;
  const date = new Date(order.created_at);
  const dateStr = date.toLocaleString("sr-RS", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between p-5 border-b border-stone-100 bg-stone-50/50">
        <div className="flex items-center gap-3">
          <div className={`px-3 py-1 rounded-full text-xs font-bold border ${meta.color} flex items-center gap-1.5`}>
            <StatusIcon className="w-3.5 h-3.5" />
            {meta.label}
          </div>
          <span className="text-xs text-stone-500 font-mono">#{order.id.slice(0, 8).toUpperCase()}</span>
          <span className="text-xs text-stone-400">•</span>
          <span className="text-xs text-stone-500">{dateStr}</span>
        </div>
        <div className="text-right">
          <p className="text-2xl font-black text-orange-600">{order.total} <span className="text-sm font-semibold text-stone-500">RSD</span></p>
          <p className="text-xs text-stone-500 uppercase font-semibold">{order.payment}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 p-5">
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3">Kontakt</h4>
          <p className="font-bold text-stone-900">{order.customer.name}</p>
          <a href={`tel:${order.customer.phone}`} className="flex items-center gap-2 text-sm text-stone-700 hover:text-orange-600 mt-1">
            <Phone className="w-3.5 h-3.5" />
            {order.customer.phone}
          </a>
          {order.customer.email && (
            <a href={`mailto:${order.customer.email}`} className="flex items-center gap-2 text-sm text-stone-700 hover:text-orange-600 mt-1">
              <Mail className="w-3.5 h-3.5" />
              {order.customer.email}
            </a>
          )}
          <div className="flex items-start gap-2 text-sm text-stone-700 mt-2">
            <MapPin className="w-3.5 h-3.5 mt-0.5" />
            <span>
              {order.customer.address}<br />
              {order.customer.city}
            </span>
          </div>
          {order.customer.note && (
            <div className="mt-3 p-3 bg-orange-50 rounded-lg text-sm text-stone-700">
              <span className="text-xs font-bold uppercase text-orange-700">Napomena: </span>
              {order.customer.note}
            </div>
          )}
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3">Proizvodi</h4>
          <div className="space-y-1.5">
            {order.items.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between text-sm py-1 border-b border-stone-100 last:border-0">
                <span className="text-stone-700">
                  {item.name} <span className="text-stone-400">× {item.quantity}</span>
                </span>
                <span className="font-semibold text-stone-900">{item.price * item.quantity} din</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="px-5 pb-5">
        <Select value={order.status} onValueChange={(v) => onUpdate(order.id, v)}>
          <SelectTrigger className="w-full md:w-64">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(STATUS_META).map(([k, m]) => (
              <SelectItem key={k} value={k}>
                {m.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};

const Admin = () => {
  const navigate = useNavigate();
  const { user, logout, loading: authLoading } = useAuth();
  const { toast } = useToast();
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState("login");

  const fetchData = async () => {
    try {
      const [o, s] = await Promise.all([adminApi.listOrders(), adminApi.stats()]);
      setOrders(o);
      setStats(s);
    } catch (e) {
      toast({ title: "Greška", description: "Učitavanje porudžbina nije uspelo.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const refresh = () => {
    if (!user?.is_admin) return;
    fetchData();
  };

  /* eslint-disable */
  useEffect(() => {
    if (authLoading) return;
    if (user?.is_admin) {
      fetchData();
    }
  }, [authLoading, user]);
  /* eslint-enable */

  const handleStatusUpdate = async (id, status) => {
    try {
      await adminApi.updateStatus(id, status);
      setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
      toast({ title: "Status ažuriran", description: `Porudžbina označena kao ${STATUS_META[status].label}.` });
      // Refresh stats
      adminApi.stats().then(setStats).catch(() => {});
    } catch (e) {
      toast({ title: "Greška", description: "Status nije ažuriran.", variant: "destructive" });
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-stone-50">
        <div className="text-stone-500">Učitavanje...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <>
        <div className="min-h-screen flex items-center justify-center bg-stone-50 px-4">
          <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-stone-100 shadow-sm text-center">
            <div className="w-16 h-16 rounded-2xl bg-stone-900 mx-auto flex items-center justify-center mb-5">
              <Leaf className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-black mb-2">Admin Panel</h1>
            <p className="text-stone-500 mb-6">Prijavite se da nastavite</p>
            <Button onClick={() => { setAuthMode("login"); setAuthOpen(true); }} className="w-full h-12 rounded-full bg-stone-900 hover:bg-stone-800 text-white font-bold">
              Prijava
            </Button>
            <Button onClick={() => navigate("/")} variant="ghost" className="w-full mt-2">
              <ArrowLeft className="w-4 h-4 mr-1" /> Nazad na sajt
            </Button>
          </div>
        </div>
        <AuthDialog open={authOpen} onOpenChange={setAuthOpen} mode={authMode} setMode={setAuthMode} />
      </>
    );
  }

  if (!user.is_admin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-stone-50 px-4">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-stone-100 text-center">
          <div className="w-16 h-16 rounded-2xl bg-red-100 mx-auto flex items-center justify-center mb-5">
            <XCircle className="w-8 h-8 text-red-600" />
          </div>
          <h1 className="text-2xl font-black mb-2">Pristup zabranjen</h1>
          <p className="text-stone-500 mb-6">
            Vaš nalog ({user.email}) nema admin dozvole.
          </p>
          <Button onClick={() => navigate("/")} className="w-full rounded-full bg-stone-900 hover:bg-stone-800 text-white">
            <ArrowLeft className="w-4 h-4 mr-1" /> Nazad na sajt
          </Button>
          <Button onClick={logout} variant="ghost" className="w-full mt-2">
            <LogOut className="w-4 h-4 mr-1" /> Odjavi se
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50">
      <header className="bg-stone-900 text-white border-b border-stone-800">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-orange-600 flex items-center justify-center">
              <Leaf className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-extrabold text-lg leading-none">Admin Panel</h1>
              <p className="text-xs text-stone-400 mt-0.5">Boma Kokičar</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button onClick={refresh} variant="ghost" size="sm" className="text-white hover:bg-white/10">
              <RefreshCw className="w-4 h-4" />
            </Button>
            <Button onClick={() => navigate("/")} variant="ghost" size="sm" className="text-white hover:bg-white/10">
              <ArrowLeft className="w-4 h-4 mr-1" /> Sajt
            </Button>
            <Button onClick={logout} variant="ghost" size="sm" className="text-white hover:bg-white/10">
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        {stats && (
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-8">
            <StatCard label="Ukupno" value={stats.total_orders} icon={Package} />
            <StatCard label="Nove" value={stats.by_status.nova} icon={Clock} color="text-orange-600" bg="bg-orange-50" />
            <StatCard label="Potvrđene" value={stats.by_status.potvrdjena} icon={CheckCircle2} color="text-blue-600" bg="bg-blue-50" />
            <StatCard label="Isporučene" value={stats.by_status.isporucena} icon={Truck} color="text-green-600" bg="bg-green-50" />
            <StatCard label="Prihod" value={`${stats.total_revenue} RSD`} icon={TrendingUp} color="text-stone-900" bg="bg-stone-100" />
          </div>
        )}

        <div className="mb-4">
          <h2 className="text-2xl font-black">Porudžbine</h2>
          <p className="text-sm text-stone-500">Sve porudžbine sortirane po datumu (najnovije prve)</p>
        </div>

        {loading ? (
          <div className="bg-white rounded-2xl p-12 text-center text-stone-500">Učitavanje porudžbina...</div>
        ) : orders.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-stone-100">
            <Package className="w-12 h-12 mx-auto text-stone-300 mb-3" />
            <p className="font-semibold text-stone-700">Još uvek nema porudžbina</p>
            <p className="text-sm text-stone-500 mt-1">Porudžbine će se prikazati ovde kada stignu</p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((o) => (
              <OrderCard key={o.id} order={o} onUpdate={handleStatusUpdate} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Admin;
