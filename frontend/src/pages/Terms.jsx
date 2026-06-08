import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ShieldCheck, FileText, Lock, RefreshCw, Receipt, ShoppingBag, Leaf } from "lucide-react";
import { LICENSE } from "../mock";

const Section = ({ icon: Icon, title, children }) => (
  <section className="bg-white rounded-3xl border border-stone-100 p-6 md:p-8 mb-5">
    <div className="flex items-center gap-3 mb-4">
      <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center">
        <Icon className="w-5 h-5 text-orange-600" />
      </div>
      <h2 className="text-xl md:text-2xl font-extrabold text-stone-900">{title}</h2>
    </div>
    <div className="text-stone-600 leading-relaxed space-y-3 prose prose-stone max-w-none">
      {children}
    </div>
  </section>
);

const Terms = () => {
  return (
    <div className="min-h-screen bg-stone-50">
      <header className="bg-stone-900 text-white">
        <div className="max-w-4xl mx-auto px-4 md:px-8 py-5 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-orange-600 flex items-center justify-center">
              <Leaf className="w-5 h-5" />
            </div>
            <span className="text-lg font-extrabold">
              Boma <span className="text-orange-400">Kokičar</span>
            </span>
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold hover:text-orange-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Nazad na sajt
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 md:px-8 py-10 md:py-16">
        <div className="mb-10 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600 mb-3">
            Pravna dokumentacija
          </p>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight text-stone-900 mb-3">
            Pravila korišćenja
          </h1>
          <p className="text-stone-600 max-w-2xl mx-auto">
            Pravni dokumenti i uslovi poslovanja koji se primenjuju pri kupovini sa našeg
            sajta.
          </p>
        </div>

        <div className="bg-gradient-to-br from-green-700 to-green-900 text-white rounded-3xl p-6 md:p-8 mb-6">
          <div className="flex items-center gap-3 mb-2">
            <span className="relative flex w-2 h-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-orange-300">
              Uživo sa gazdinstva
            </span>
          </div>
          <p className="text-lg md:text-xl font-semibold">
            Poslednje jutarnje branje obavljeno: <span className="text-orange-300">danas u 06:15h</span>
          </p>
          <p className="text-sm text-green-100/80 mt-1">Sve ubrano u poslednjih 23 sata.</p>
        </div>

        <Section icon={ShieldCheck} title="Registracija i pravni status">
          <p>
            Boma Kokičar posluje kao <strong>registrovano poljoprivredno gazdinstvo</strong>.
            Naša delatnost je zavedena u Registru poljoprivrednih gazdinstava (RPG) pod brojem{" "}
            <strong className="text-orange-600">{LICENSE}</strong>. Sve naše operacije, od uzgoja do
            isporuke, podležu zakonu o bezbednosti hrane i standardima Republike Srbije.
          </p>
        </Section>

        <Section icon={Receipt} title="Poreska politika i fiskalizacija">
          <p>
            Sve cene na sajtu su izražene u <strong>dinarima (RSD)</strong>. Kao registrovano
            poljoprivredno gazdinstvo, poslujemo u skladu sa važećim poreskim propisima Republike
            Srbije.
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Fiskalizacija:</strong> Svaka transakcija je propraćena validnim fiskalnim
              računom u skladu sa Zakonom o fiskalizaciji.
            </li>
            <li>
              <strong>PDV status:</strong> U zavisnosti od prometa, gazdinstvo posluje u skladu sa
              Zakonom o porezu na dodatu vrednost.
            </li>
          </ul>
        </Section>

        <Section icon={RefreshCw} title="Pravo na jednostrani raskid (Odustanak)">
          <p>
            U skladu sa <strong>Zakonom o zaštiti potrošača</strong>, kupac ima pravo na jednostrani
            raskid ugovora zaključenog na daljinu. Međutim, napominjemo:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Izuzetak:</strong> S obzirom na to da su naši proizvodi{" "}
              <em>pokvarljiva roba (sveže povrće)</em>, pravo na odustanak je ograničeno odredbama
              zakona koje se odnose na robu podložnu brzom propadanju ili isteku roka trajanja.
            </li>
            <li>
              <strong>Reklamacija:</strong> Bez obzira na izuzetak od odustanka, svaki kupac ima
              puno zakonsko pravo na reklamaciju ukoliko roba ne odgovara ugovorenoj specifikaciji
              ili je oštećena u transportu.
            </li>
          </ul>
        </Section>

        <Section icon={Lock} title="Zaštita podataka o ličnosti">
          <p>
            Podaci prikupljeni putem online forme obrađuju se u skladu sa{" "}
            <strong>Zakonom o zaštiti podataka o ličnosti</strong>.
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Prikupljamo samo neophodne podatke (ime, adresa, telefon) za potrebe dostave.</li>
            <li>
              Podaci se čuvaju u našoj bazi onoliko dugo koliko je potrebno za zakonsko arhiviranje
              dokumentacije.
            </li>
            <li>
              Kupac u svakom trenutku može zatražiti uvid, ispravku ili brisanje svojih podataka iz
              naše baze putem emaila.
            </li>
          </ul>
        </Section>

        <Section icon={FileText} title="Uslovi prodaje i plaćanja">
          <p>
            Kupovina putem sajta podrazumeva prihvatanje ovih uslova. Plaćanje se vrši preuzimanjem
            robe (pouzećem) ili avansno putem e-bankinga. Izdajemo fiskalne račune u skladu sa
            zakonom o fiskalizaciji.
          </p>
        </Section>

        <Section icon={ShoppingBag} title="Online kupovina i sistem porudžbina">
          <p>
            Sistem za naručivanje na našem sajtu omogućava realizaciju kupovine direktno preko našeg
            registrovanog gazdinstva. Korišćenje ovog servisa osigurava:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Sigurnost transakcije:</strong> Sajt evidentira vašu porudžbinu, čime se
              garantuje da je kupovina procesuirana kroz zvaničan sistem.
            </li>
            <li>
              <strong>Potvrda porudžbine:</strong> Nakon slanja forme dobijate automatsku potvrdu o
              evidentiranoj porudžbini, što služi kao dokaz o kupovini.
            </li>
            <li>
              <strong>Transparentnost:</strong> Svi podaci poslati kroz ovaj sistem tretiraju se u
              skladu sa našom Politikom privatnosti, a narudžbina je povezana direktno sa našim
              registrovanim gazdinstvom.
            </li>
          </ul>
          <p>
            Korišćenjem forme za naručivanje, saglasni ste da se proces obradi kroz tehničke
            kapacitete našeg sistema, čime se omogućava brža i preciznija dostava vaših proizvoda.
          </p>
        </Section>

        <div className="text-center mt-10 text-sm text-stone-500">
          Poslednje ažuriranje: 2026 • Poljoprivredno Gazdinstvo Boma Kokičar
        </div>
      </main>
    </div>
  );
};

export default Terms;
