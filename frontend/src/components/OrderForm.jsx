import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Checkbox } from "./ui/checkbox";
import { User, MapPin, CheckCircle2, ArrowRight, ArrowLeft, ShoppingBag, CreditCard, Banknote, FileText, Sparkles } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../hooks/use-toast";
import { ordersApi } from "../lib/api";

const Step = ({ active, complete, label, icon: Icon, number }) => (
  <div className="flex items-center gap-2">
    <div
      className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${
        active
          ? "bg-stone-900 text-white"
          : complete
          ? "bg-green-100 text-green-700"
          : "bg-stone-100 text-stone-500"
      }`}
    >
      <Icon className="w-4 h-4" />
      <span className="text-sm font-semibold">{label}</span>
    </div>
  </div>
);

const OrderForm = () => {
  const { items, total, clearCart } = useCart();
  const { user } = useAuth();
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: "",
    address: "",
    city: "",
    note: "",
    payment: "gotovina",
    acceptTerms: false,
  });

  /* eslint-disable */
  React.useEffect(() => {
    if (user) {
      setForm((f) => ({ ...f, name: user.name, email: user.email }));
    }
  }, [user]);
  /* eslint-enable */

  const next = () => {
    if (step === 1) {
      if (!form.name.trim() || !form.phone.trim()) {
        toast({ title: "Popunite obavezna polja", description: "Ime i telefon su obavezni.", variant: "destructive" });
        return;
      }
    }
    if (step === 2) {
      if (!form.address.trim() || !form.city.trim()) {
        toast({ title: "Popunite obavezna polja", description: "Adresa i grad su obavezni.", variant: "destructive" });
        return;
      }
    }
    setStep((s) => Math.min(3, s + 1));
  };

  const prev = () => setStep((s) => Math.max(1, s - 1));

  const submit = async () => {
    if (items.length === 0) {
      toast({ title: "Korpa je prazna", description: "Dodajte proizvode pre slanja.", variant: "destructive" });
      return;
    }
    if (!form.acceptTerms) {
      toast({ title: "Pravila korišćenja", description: "Morate prihvatiti pravila korišćenja pre slanja porudžbine.", variant: "destructive" });
      return;
    }
    setSubmitting(true);
    try {
      await ordersApi.create({
        customer: {
          name: form.name,
          email: form.email,
          phone: form.phone,
          address: form.address,
          city: form.city,
          note: form.note,
        },
        items: items.map((i) => ({
          id: i.id,
          name: i.name,
          price: i.price,
          unit: i.unit,
          quantity: i.quantity,
        })),
        total,
        payment: form.payment,
      });
      setSubmitted(true);
      clearCart();
      toast({
        title: "Porudžbina poslata!",
        description: "Kontaktiraćemo vas uskoro za potvrdu.",
      });
    } catch (err) {
      const msg = err?.response?.data?.detail || "Greška pri slanju. Pokušajte ponovo.";
      toast({ title: "Greška", description: msg, variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };

  const reset = () => {
    setSubmitted(false);
    setStep(1);
    setForm({
      name: user?.name || "",
      email: user?.email || "",
      phone: "",
      address: "",
      city: "",
      note: "",
      payment: "gotovina",
    });
  };

  if (submitted) {
    return (
      <section id="order" className="py-20 md:py-32 bg-stone-50">
        <div className="max-w-2xl mx-auto px-4 md:px-8 text-center">
          <div className="w-20 h-20 mx-auto rounded-full bg-green-100 flex items-center justify-center mb-6">
            <CheckCircle2 className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-4">Hvala vam!</h2>
          <p className="text-stone-600 text-lg mb-2">Vaša porudžbina je uspešno poslata.</p>
          <p className="text-stone-500 mb-8">
            Kontaktiraćemo vas u najkraćem mogućem roku na <strong>{form.phone}</strong>.
          </p>
          <Button onClick={reset} className="h-12 px-8 rounded-full bg-stone-900 hover:bg-stone-800 text-white font-bold">
            Nova porudžbina
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section id="order" className="py-20 md:py-32 bg-stone-50">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        <div className="text-center mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600 mb-4">
            Korak {step} od 3
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-6 text-stone-900">
            Narudžbenica
          </h2>

          {/* Stepper */}
          <div className="flex justify-center items-center gap-2 md:gap-4 flex-wrap">
            <Step active={step === 1} complete={step > 1} label="Podaci" icon={User} number={1} />
            <div className="w-8 h-px bg-stone-300" />
            <Step active={step === 2} complete={step > 2} label="Dostava" icon={MapPin} number={2} />
            <div className="w-8 h-px bg-stone-300" />
            <Step active={step === 3} complete={false} label="Potvrda" icon={CheckCircle2} number={3} />
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-stone-100 p-6 md:p-10">
          {step === 1 && (
            <div className="space-y-6">
              <h3 className="text-2xl font-extrabold mb-2">Vaši podaci</h3>
              <div className="space-y-2">
                <Label className="text-xs uppercase tracking-wider text-stone-600">Ime i prezime <span className="text-orange-600">*</span></Label>
                <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Unesite ime i prezime" className="h-12 text-base border-0 border-b border-stone-200 rounded-none px-0 focus-visible:ring-0 focus-visible:border-orange-600" />
              </div>
              <div className="space-y-2">
                <Label className="text-xs uppercase tracking-wider text-stone-600">Email adresa</Label>
                <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Unesite email adresu" className="h-12 text-base border-0 border-b border-stone-200 rounded-none px-0 focus-visible:ring-0 focus-visible:border-orange-600" />
              </div>
              <div className="space-y-2">
                <Label className="text-xs uppercase tracking-wider text-stone-600">Telefon <span className="text-orange-600">*</span></Label>
                <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Unesite telefon" className="h-12 text-base border-0 border-b border-stone-200 rounded-none px-0 focus-visible:ring-0 focus-visible:border-orange-600" />
              </div>
              <div className="flex justify-end pt-4">
                <Button onClick={next} className="h-12 px-6 rounded-full bg-stone-900 hover:bg-stone-800 text-white font-bold">
                  Dalje <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <h3 className="text-2xl font-extrabold mb-2">Adresa za dostavu</h3>
              <div className="space-y-2">
                <Label className="text-xs uppercase tracking-wider text-stone-600">Adresa <span className="text-orange-600">*</span></Label>
                <Input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} placeholder="Ulica i broj" className="h-12 text-base border-0 border-b border-stone-200 rounded-none px-0 focus-visible:ring-0 focus-visible:border-orange-600" />
              </div>
              <div className="space-y-2">
                <Label className="text-xs uppercase tracking-wider text-stone-600">Grad <span className="text-orange-600">*</span></Label>
                <Input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} placeholder="Grad / Mesto" className="h-12 text-base border-0 border-b border-stone-200 rounded-none px-0 focus-visible:ring-0 focus-visible:border-orange-600" />
              </div>
              <div className="space-y-3">
                <Label className="text-xs uppercase tracking-wider text-stone-600">Način plaćanja</Label>
                <RadioGroup value={form.payment} onValueChange={(v) => setForm({ ...form, payment: v })} className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {[
                    { v: "gotovina", l: "Gotovina", i: Banknote },
                    { v: "kartica", l: "Kartica", i: CreditCard },
                    { v: "uplatnica", l: "Uplatnica", i: FileText },
                  ].map((opt) => {
                    const Icon = opt.i;
                    const selected = form.payment === opt.v;
                    return (
                      <label key={opt.v} className={`cursor-pointer flex items-center gap-3 p-4 rounded-2xl border-2 transition-all ${selected ? "border-orange-600 bg-orange-50" : "border-stone-200 hover:border-stone-300"}`}>
                        <RadioGroupItem value={opt.v} className="sr-only" />
                        <Icon className={`w-5 h-5 ${selected ? "text-orange-600" : "text-stone-500"}`} />
                        <span className="font-semibold">{opt.l}</span>
                      </label>
                    );
                  })}
                </RadioGroup>
              </div>
              <div className="space-y-2">
                <Label className="text-xs uppercase tracking-wider text-stone-600">Napomena</Label>
                <Textarea value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} placeholder="Dodatne informacije za dostavu (opciono)" className="min-h-[100px] rounded-2xl resize-none" />
              </div>
              <div className="flex justify-between pt-4">
                <Button onClick={prev} variant="outline" className="h-12 px-6 rounded-full font-bold">
                  <ArrowLeft className="w-4 h-4 mr-2" /> Nazad
                </Button>
                <Button onClick={next} className="h-12 px-6 rounded-full bg-stone-900 hover:bg-stone-800 text-white font-bold">
                  Dalje <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <h3 className="text-2xl font-extrabold mb-2 flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-orange-600" />
                Potvrda porudžbine
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="bg-stone-50 rounded-2xl p-5">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3">Kontakt</h4>
                    <p className="font-semibold">{form.name}</p>
                    <p className="text-sm text-stone-600">{form.email || "—"}</p>
                    <p className="text-sm text-stone-600">{form.phone}</p>
                  </div>
                  <div className="bg-stone-50 rounded-2xl p-5">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3">Dostava</h4>
                    <p className="font-semibold">{form.address}</p>
                    <p className="text-sm text-stone-600">{form.city}</p>
                    <p className="text-sm text-orange-600 mt-2 font-semibold capitalize">Plaćanje: {form.payment}</p>
                  </div>
                </div>

                <div className="bg-stone-900 text-white rounded-2xl p-5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-4 flex items-center gap-2">
                    <ShoppingBag className="w-4 h-4" /> Porudžbina
                  </h4>
                  {items.length === 0 ? (
                    <p className="text-stone-400 text-sm">Korpa je prazna. Dodajte proizvode iz sekcije Proizvodi.</p>
                  ) : (
                    <>
                      <div className="space-y-2 mb-4">
                        {items.map((i) => (
                          <div key={i.id} className="flex justify-between text-sm">
                            <span className="text-stone-300">
                              {i.name} <span className="text-stone-500">× {i.quantity}</span>
                            </span>
                            <span className="font-semibold">{i.price * i.quantity} din</span>
                          </div>
                        ))}
                      </div>
                      <div className="border-t border-stone-700 pt-3 flex justify-between items-center">
                        <span className="text-stone-300">Ukupno</span>
                        <span className="text-2xl font-black text-orange-400">{total} RSD</span>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {form.note && (
                <div className="bg-orange-50 border border-orange-100 rounded-2xl p-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-orange-700 mb-2">Napomena</h4>
                  <p className="text-sm text-stone-700">{form.note}</p>
                </div>
              )}

              <div className="flex items-start gap-3 p-4 rounded-2xl border-2 border-stone-200 hover:border-stone-300 transition-colors">
                <Checkbox
                  id="accept-terms"
                  checked={form.acceptTerms}
                  onCheckedChange={(v) => setForm({ ...form, acceptTerms: !!v })}
                  className="mt-0.5"
                />
                <label htmlFor="accept-terms" className="text-sm text-stone-700 cursor-pointer leading-relaxed">
                  Prihvatam{" "}
                  <Link to="/pravila" target="_blank" className="text-orange-600 font-semibold hover:underline">
                    Pravila korišćenja
                  </Link>
                  {" "}i uslove poslovanja. Saglasan/na sam sa obradom mojih ličnih podataka u svrhu realizacije porudžbine.
                </label>
              </div>

              <div className="flex justify-between pt-4">
                <Button onClick={prev} variant="outline" className="h-12 px-6 rounded-full font-bold">
                  <ArrowLeft className="w-4 h-4 mr-2" /> Nazad
                </Button>
                <Button onClick={submit} disabled={submitting || items.length === 0 || !form.acceptTerms} className="h-12 px-8 rounded-full bg-orange-600 hover:bg-orange-700 disabled:opacity-50 text-white font-bold">
                  {submitting ? "Slanje..." : "Pošalji porudžbinu"}
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default OrderForm;
