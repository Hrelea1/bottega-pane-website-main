import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MapPin, Phone, Clock, Instagram, Facebook } from "lucide-react";
import heroShop from "@/assets/hero-shop.jpg";
import chouxRaspberry from "@/assets/choux-raspberry.jpg";
import torta from "@/assets/torta.jpg";
import placinta from "@/assets/placinta.jpg";
import coffee from "@/assets/coffee.jpg";
import pane from "@/assets/pane.jpg";
import dolci from "@/assets/dolci.jpg";
import savarina from "@/assets/savarina.jpg";
import cremsnit from "@/assets/cremsnit.jpg";
import cafeaTurceasca from "@/assets/cafea-turceasca.jpg";
import sara from "@/assets/sara.jpg";
import ciocolataCornuri from "@/assets/ciocolata-cornuri.jpg";
import ecler from "@/assets/ecler.jpg";
import boema from "@/assets/boema.jpg";

const populare = [
  { img: savarina, name: "Savarină", desc: "Aluat pufos înmuiat în sirop, cu frișcă și vișină." },
  { img: cremsnit, name: "Cremșnit", desc: "Foi crocante și cremă fină de vanilie, pudrate cu zahăr." },
  { img: cafeaTurceasca, name: "Cafea turcească", desc: "Aromată, fiartă lent, servită tradițional." },
  { img: sara, name: "Prăjitură Sara", desc: "Blat fraged cu cremă bogată — favorita casei." },
  { img: ciocolataCornuri, name: "Ciocolată caldă & cornuri", desc: "Ciocolată caldă cremoasă alături de cornuri proaspete." },
  { img: ecler, name: "Ecler cu ciocolată", desc: "Choux umplut cu cremă, glasat cu ciocolată fină." },
  { img: boema, name: "Boema", desc: "Clasica prăjitură cu blat de cacao și cremă de ciocolată." },
];

const specialties = [
  {
    img: chouxRaspberry,
    name: "Choux cu zmeură",
    desc: "Aluat fin choux umplut cu cremă fragedă și zmeură proaspătă — desertul nostru semnătură.",
  },
  {
    img: torta,
    name: "Torte de casă",
    desc: "Torturi artizanale cu blat pufos, cremă naturală și fructe de pădure.",
  },
  {
    img: placinta,
    name: "Plăcintă cu carne",
    desc: "„Incredibilă” după cuvintele clienților noștri — coptă în casă, după rețetă tradițională.",
  },
  {
    img: coffee,
    name: "Cafea italiană",
    desc: "Espresso aromat, cu un stil unic, servit în atmosfera caldă a bottegăi noastre.",
  },
  {
    img: pane,
    name: "Pane artizanal",
    desc: "Pâine proaspătă coaptă zilnic, cu coajă crocantă și miez aerisit.",
  },
  {
    img: dolci,
    name: "Dolci asortate",
    desc: "Mini-tarte, fursecuri, eclere și macaroane — bucurii mici pentru fiecare zi.",
  },
];

const hours = [
  ["Luni", "07:30 – 20:00"],
  ["Marți", "07:30 – 20:00"],
  ["Miercuri", "07:30 – 20:00"],
  ["Joi", "07:30 – 20:00"],
  ["Vineri", "07:30 – 20:00"],
  ["Sâmbătă", "08:00 – 20:00"],
  ["Duminică", "09:00 – 20:00"],
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* NAV */}
      <header className="absolute top-0 left-0 right-0 z-20">
        <nav className="container flex items-center justify-between py-6">
          <a href="#" className="font-serif text-xl md:text-2xl text-primary-foreground tracking-wide">
            Bottega <span className="italic text-gold">Pane Dolci E...</span>
          </a>
          <div className="hidden md:flex items-center gap-8 text-sm text-primary-foreground/90">
            <a href="#populare" className="hover:text-gold transition-smooth">Ce iubesc clienții</a>
            <a href="#vizita" className="hover:text-gold transition-smooth">Cum ne găsești</a>
          </div>
          <a href="tel:+40730530313">
            <Button variant="secondary" size="sm" className="hidden sm:inline-flex">
              <Phone className="w-4 h-4" /> Sună
            </Button>
          </a>
        </nav>
      </header>

      {/* HERO */}
      <section className="relative h-[92vh] min-h-[600px] w-full overflow-hidden">
        <img
          src={heroShop}
          alt="Interior elegant al cofetăriei Bottega Pane Dolci, cu vitrină plină de prăjituri italiene"
          className="absolute inset-0 w-full h-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="relative z-10 container h-full flex flex-col justify-center items-start text-primary-foreground max-w-3xl">
          <span className="inline-block bg-primary/90 text-primary-foreground px-4 py-2 rounded-sm text-sm md:text-base font-semibold tracking-[0.3em] uppercase mb-6 shadow-warm">
            Craiova
          </span>
          <h1 className="font-serif text-6xl md:text-8xl leading-[1.05] mb-6 drop-shadow-2xl">
            Bottega <em className="text-gold">Pane Dolci E...</em>
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/90 max-w-xl mb-8 font-light">
            O bucățică de Italia pe Strada Theodor Aman. Prăjituri artizanale, pâine
            coaptă în casă și aroma cafelei care te invită să rămâi.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#specialitati">
              <Button size="lg" className="bg-gold text-gold-foreground hover:bg-gold/90 shadow-warm">
                Descoperă dolci-le noastre
              </Button>
            </a>
            <a href="#vizita">
              <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground/60 text-primary-foreground hover:bg-primary-foreground hover:text-foreground">
                Vino în vizită
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* POVESTEA */}
      <section id="povestea" className="py-24 md:py-32 bg-gradient-warm">
        <div className="container max-w-4xl text-center">
          <span className="text-primary text-sm tracking-[0.3em] uppercase">La nostra storia</span>
          <h2 className="font-serif text-4xl md:text-5xl mt-4 mb-8">
            Un colț de Italie<br />în inima Craiovei
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            Bottega Pane Dolci E... nu este doar o cofetărie — este o atmosferă.
            Decorațiuni în stil italian autentic, vitrine pline de culoare și
            aroma cafelei care îți rămâne în memorie. Aici, fiecare prăjitură
            este făcută cu grijă, ca în vechile bottege din Toscana.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed italic">
            „Luam de aici niște torturi… de visez noaptea la ele. Efectiv te
            lingi pe degete.” — recenzie clientă
          </p>
        </div>
      </section>

      {/* SPECIALITATI */}
      <section id="specialitati" className="py-24 md:py-32">
        <div className="container">
          <div className="text-center mb-16">
            <span className="text-primary text-sm tracking-[0.3em] uppercase">Le nostre specialità</span>
            <h2 className="font-serif text-4xl md:text-5xl mt-4">Specialitățile casei</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {specialties.map((item) => (
              <Card
                key={item.name}
                className="group overflow-hidden border-border/60 bg-card shadow-soft hover:shadow-warm transition-smooth"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.name}
                    loading="lazy"
                    width={900}
                    height={675}
                    className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-2xl mb-2 text-foreground">{item.name}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* POPULARE */}
      <section id="populare" className="py-24 md:py-32 bg-gradient-warm">
        <div className="container">
          <div className="text-center mb-16">
            <span className="text-primary text-sm tracking-[0.3em] uppercase">I più amati</span>
            <h2 className="font-serif text-4xl md:text-5xl mt-4">Cele mai populare</h2>
            <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
              Preferatele clienților noștri — cele mai cerute prăjituri și băuturi din vitrina noastră.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {populare.map((item) => (
              <Card
                key={item.name}
                className="group overflow-hidden border-border/60 bg-card shadow-soft hover:shadow-warm transition-smooth"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.name}
                    loading="lazy"
                    width={800}
                    height={800}
                    className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-xl mb-1 text-foreground">{item.name}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CITAT */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container max-w-3xl text-center">
          <p className="font-serif text-2xl md:text-3xl italic leading-relaxed">
            „Este o atmosferă incredibilă, decorațiuni în stil propriu italian.
            Cafeaua are un stil unic și aromat. Plăcinta cu carne este
            incredibilă, iar angajații sunt foarte prietenoși.”
          </p>
          <p className="mt-6 text-gold tracking-widest text-sm uppercase">— Nicolae P., Google Reviews</p>
        </div>
      </section>

      {/* VIZITA */}
      <section id="vizita" className="py-24 md:py-32 bg-secondary/40">
        <div className="container grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <span className="text-primary text-sm tracking-[0.3em] uppercase">Vieni a trovarci</span>
            <h2 className="font-serif text-4xl md:text-5xl mt-4 mb-8">Vino în vizită</h2>

            <div className="space-y-6 text-foreground">
              <div className="flex gap-4">
                <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-serif text-xl mb-1">Adresă</h3>
                  <p className="text-muted-foreground">Strada Theodor Aman 6<br />Craiova 200389, România</p>
                </div>
              </div>

              <div className="flex gap-4">
                <Phone className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-serif text-xl mb-1">Telefon</h3>
                  <a href="tel:+40730530313" className="text-muted-foreground hover:text-primary transition-smooth">
                    +40 730 530 313
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <Clock className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-serif text-xl mb-3">Program</h3>
                  <ul className="space-y-1 text-muted-foreground">
                    {hours.map(([day, time]) => (
                      <li key={day} className="flex justify-between gap-8 max-w-xs">
                        <span>{day}</span>
                        <span className="font-medium text-foreground">{time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <a
              href="https://www.google.com/maps/place/Bottega+Pane+Dolci+E.../@44.3164004,23.7972432,17z"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-8"
            >
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                Deschide în Google Maps
              </Button>
            </a>
          </div>

          <div className="rounded-sm overflow-hidden shadow-warm aspect-square lg:aspect-auto lg:h-[600px]">
            <iframe
              title="Bottega Pane Dolci pe hartă"
              src="https://www.google.com/maps?q=Strada+Theodor+Aman+6,+Craiova&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-foreground text-background py-12">
        <div className="container flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="font-serif text-xl">Bottega <span className="italic text-gold">Pane Dolci E...</span></p>
            <p className="text-sm text-background/60 mt-1">Cofetărie artizanală · Craiova</p>
          </div>
          <div className="flex gap-4">
            <a aria-label="Instagram" href="#" className="w-10 h-10 rounded-full border border-background/30 flex items-center justify-center hover:bg-gold hover:border-gold hover:text-gold-foreground transition-smooth">
              <Instagram className="w-5 h-5" />
            </a>
            <a aria-label="Facebook" href="#" className="w-10 h-10 rounded-full border border-background/30 flex items-center justify-center hover:bg-gold hover:border-gold hover:text-gold-foreground transition-smooth">
              <Facebook className="w-5 h-5" />
            </a>
          </div>
          <p className="text-sm text-background/60">© {new Date().getFullYear()} Bottega Pane Dolci E...</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
