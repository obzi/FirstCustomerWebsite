import React, { useState, useEffect } from "react";
import {
  Save, X, Plus, Trash2, LogOut, Settings, FileText,
  Clock, BarChart3, Image, Scissors, AlertCircle, Check, ChevronLeft
} from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { AdminLogin } from "./AdminLogin";

const sanitize = (str) => {
  if (typeof str !== "string") return str;
  return str.replace(/<[^>]*>/g, "").replace(/[<>]/g, "");
};

export default function AdminPage() {
  const [token, setToken] = useState(sessionStorage.getItem("admin_token") || "");
  const [data, setData] = useState(null);
  const [original, setOriginal] = useState(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (token) loadData();
    else setLoading(false);
  }, [token]);

  const loadData = async () => {
    try {
      const res = await fetch(`/data.json?t=${Date.now()}`);
      const json = await res.json();
      setData(JSON.parse(JSON.stringify(json)));
      setOriginal(JSON.parse(JSON.stringify(json)));
    } catch {
      setMessage({ type: "error", text: "Nepodařilo se načíst data" });
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    setMessage(null);
    try {
      const res = await fetch("/api/save.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ data }),
      });
      const result = await res.json();
      if (result.success) {
        setOriginal(JSON.parse(JSON.stringify(data)));
        setMessage({ type: "success", text: "Data úspěšně uložena" });
      } else {
        if (res.status === 401) {
          sessionStorage.removeItem("admin_token");
          setToken("");
        }
        setMessage({ type: "error", text: result.error || "Chyba při ukládání" });
      }
    } catch {
      setMessage({ type: "error", text: "Server není dostupný" });
    } finally {
      setSaving(false);
      setTimeout(() => setMessage(null), 4000);
    }
  };

  const handleCancel = () => {
    setData(JSON.parse(JSON.stringify(original)));
    setMessage({ type: "info", text: "Změny zahozeny" });
    setTimeout(() => setMessage(null), 2000);
  };

  const handleLogout = () => {
    sessionStorage.removeItem("admin_token");
    setToken("");
  };

  const updateField = (path, value) => {
    setData((prev) => {
      const next = JSON.parse(JSON.stringify(prev));
      const keys = path.split(".");
      let obj = next;
      for (let i = 0; i < keys.length - 1; i++) {
        const key = isNaN(keys[i]) ? keys[i] : parseInt(keys[i]);
        obj = obj[key];
      }
      const lastKey = isNaN(keys[keys.length - 1]) ? keys[keys.length - 1] : parseInt(keys[keys.length - 1]);
      obj[lastKey] = typeof value === "string" ? sanitize(value) : value;
      return next;
    });
  };

  const hasChanges = JSON.stringify(data) !== JSON.stringify(original);

  if (!token) return <AdminLogin onLogin={setToken} />;
  if (loading) return <div className="min-h-screen bg-gray-50 flex items-center justify-center"><p className="text-gray-500">Načítání...</p></div>;
  if (!data) return <div className="min-h-screen bg-gray-50 flex items-center justify-center"><p className="text-red-500">Chyba při načítání dat</p></div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <a href="/" className="text-gray-400 hover:text-gray-600 transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </a>
            <div>
              <h1 className="text-sm font-semibold text-gray-900">Administrace</h1>
              <p className="text-xs text-gray-400">Marino Barber Shop</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {hasChanges && <Badge variant="outline" className="text-amber-600 border-amber-300 bg-amber-50 text-xs">Neuložené změny</Badge>}
            <Button variant="outline" size="sm" onClick={handleCancel} disabled={!hasChanges || saving} className="text-xs gap-1.5">
              <X className="w-3.5 h-3.5" /> Zrušit
            </Button>
            <Button size="sm" onClick={handleSave} disabled={!hasChanges || saving} className="text-xs gap-1.5 bg-gray-900 hover:bg-gray-800">
              <Save className="w-3.5 h-3.5" /> {saving ? "Ukládám..." : "Uložit"}
            </Button>
            <Button variant="ghost" size="sm" onClick={handleLogout} className="text-gray-400 hover:text-gray-600 ml-1">
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
        {message && (
          <div className={`px-4 py-2 text-xs font-medium flex items-center gap-2 ${
            message.type === "success" ? "bg-emerald-50 text-emerald-700" :
            message.type === "error" ? "bg-red-50 text-red-700" : "bg-blue-50 text-blue-700"
          }`}>
            {message.type === "success" ? <Check className="w-3.5 h-3.5" /> : 
             message.type === "error" ? <AlertCircle className="w-3.5 h-3.5" /> : null}
            {message.text}
          </div>
        )}
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6">
        <Tabs defaultValue="site" className="space-y-6">
          <TabsList className="bg-white border border-gray-200 p-1 h-auto flex-wrap">
            <TabsTrigger value="site" className="text-xs gap-1.5 data-[state=active]:bg-gray-900 data-[state=active]:text-white"><Settings className="w-3.5 h-3.5" />Základní údaje</TabsTrigger>
            <TabsTrigger value="about" className="text-xs gap-1.5 data-[state=active]:bg-gray-900 data-[state=active]:text-white"><FileText className="w-3.5 h-3.5" />O nás</TabsTrigger>
            <TabsTrigger value="services" className="text-xs gap-1.5 data-[state=active]:bg-gray-900 data-[state=active]:text-white"><Scissors className="w-3.5 h-3.5" />Služby</TabsTrigger>
            <TabsTrigger value="hours" className="text-xs gap-1.5 data-[state=active]:bg-gray-900 data-[state=active]:text-white"><Clock className="w-3.5 h-3.5" />Otevírací doba</TabsTrigger>
            <TabsTrigger value="stats" className="text-xs gap-1.5 data-[state=active]:bg-gray-900 data-[state=active]:text-white"><BarChart3 className="w-3.5 h-3.5" />Statistiky</TabsTrigger>
            <TabsTrigger value="images" className="text-xs gap-1.5 data-[state=active]:bg-gray-900 data-[state=active]:text-white"><Image className="w-3.5 h-3.5" />Obrázky</TabsTrigger>
          </TabsList>

          <TabsContent value="site">
            <Section title="Základní údaje webu">
              <Field label="Název" value={data.siteConfig.name} onChange={(v) => updateField("siteConfig.name", v)} />
              <Field label="Tagline / slogan" value={data.siteConfig.tagline} onChange={(v) => updateField("siteConfig.tagline", v)} />
              <Field label="Podtitulek" value={data.siteConfig.subtitle} onChange={(v) => updateField("siteConfig.subtitle", v)} />
              <Field label="Telefon" value={data.siteConfig.phone} onChange={(v) => updateField("siteConfig.phone", v)} />
              <Field label="Adresa" value={data.siteConfig.address} onChange={(v) => updateField("siteConfig.address", v)} />
              <Field label="Město / PSČ" value={data.siteConfig.city} onChange={(v) => updateField("siteConfig.city", v)} />
              <Field label="URL rezervace" value={data.siteConfig.bookingUrl} onChange={(v) => updateField("siteConfig.bookingUrl", v)} />
              <Field label="Google Maps URL" value={data.siteConfig.mapsUrl} onChange={(v) => updateField("siteConfig.mapsUrl", v)} />
              <Field label="Google Maps Embed URL" value={data.siteConfig.mapsEmbedUrl} onChange={(v) => updateField("siteConfig.mapsEmbedUrl", v)} />
            </Section>
          </TabsContent>

          <TabsContent value="about">
            <Section title="Sekce O nás">
              <Field label="Nadpis sekce" value={data.aboutContent.title} onChange={(v) => updateField("aboutContent.title", v)} />
              <Field label="Popis" value={data.aboutContent.description} onChange={(v) => updateField("aboutContent.description", v)} multiline />
              <Field label="Rozšířený popis" value={data.aboutContent.extended} onChange={(v) => updateField("aboutContent.extended", v)} multiline />
              <Field label="Proč k nám?" value={data.aboutContent.whyUs} onChange={(v) => updateField("aboutContent.whyUs", v)} multiline />
            </Section>
          </TabsContent>

          <TabsContent value="services">
            <Section title="Služby & Ceník" action={
              <Button size="sm" variant="outline" className="text-xs gap-1.5" onClick={() => {
                const newService = {
                  id: Date.now(),
                  name: "Nová služba",
                  nameEn: "New Service",
                  description: "Popis služby",
                  price: 0,
                  currency: "Kč",
                  category: "haircut"
                };
                setData(prev => ({ ...prev, services: [...prev.services, newService] }));
              }}>
                <Plus className="w-3.5 h-3.5" /> Přidat službu
              </Button>
            }>
              <div className="space-y-4">
                {data.services.map((service, idx) => (
                  <div key={service.id} className="bg-gray-50 rounded-lg p-4 border border-gray-100 relative group">
                    <button
                      onClick={() => setData(prev => ({ ...prev, services: prev.services.filter((_, i) => i !== idx) }))}
                      className="absolute top-3 right-3 p-1.5 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded transition-colors"
                      title="Odstranit službu"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <div className="grid sm:grid-cols-2 gap-3 pr-8">
                      <Field label="Název (CZ)" value={service.name} onChange={(v) => updateField(`services.${idx}.name`, v)} compact />
                      <Field label="Název (EN)" value={service.nameEn} onChange={(v) => updateField(`services.${idx}.nameEn`, v)} compact />
                      <div className="sm:col-span-2">
                        <Field label="Popis" value={service.description} onChange={(v) => updateField(`services.${idx}.description`, v)} compact />
                      </div>
                      <Field label="Cena" value={service.price} onChange={(v) => updateField(`services.${idx}.price`, parseInt(v) || 0)} type="number" compact />
                      <div>
                        <Label className="text-xs text-gray-500 mb-1 block">Kategorie</Label>
                        <select
                          value={service.category}
                          onChange={(e) => updateField(`services.${idx}.category`, e.target.value)}
                          className="w-full h-9 rounded-md border border-gray-200 bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
                        >
                          <option value="haircut">Střih</option>
                          <option value="beard">Vousy</option>
                          <option value="combo">Kombinace</option>
                          <option value="special">Speciální</option>
                          <option value="premium">Prémiová</option>
                        </select>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Section>
          </TabsContent>

          <TabsContent value="hours">
            <Section title="Otevírací doba">
              <div className="space-y-3">
                {data.openingHours.map((item, idx) => (
                  <div key={item.day} className="flex items-center gap-3 bg-gray-50 rounded-lg p-3 border border-gray-100">
                    <span className="text-sm font-medium text-gray-700 w-20 shrink-0">{item.day}</span>
                    <Input
                      value={item.hours}
                      onChange={(e) => updateField(`openingHours.${idx}.hours`, e.target.value)}
                      className="flex-1 h-8 text-sm bg-white"
                      maxLength={50}
                    />
                    <label className="flex items-center gap-2 shrink-0 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={item.isOpen}
                        onChange={(e) => updateField(`openingHours.${idx}.isOpen`, e.target.checked)}
                        className="rounded border-gray-300"
                      />
                      <span className="text-xs text-gray-500">Otevřeno</span>
                    </label>
                  </div>
                ))}
              </div>
            </Section>
          </TabsContent>

          <TabsContent value="stats">
            <Section title="Statistiky">
              <div className="space-y-3">
                {data.stats.map((stat, idx) => (
                  <div key={idx} className="grid grid-cols-2 gap-3 bg-gray-50 rounded-lg p-3 border border-gray-100">
                    <Field label="Hodnota" value={stat.value} onChange={(v) => updateField(`stats.${idx}.value`, v)} compact />
                    <Field label="Popis" value={stat.label} onChange={(v) => updateField(`stats.${idx}.label`, v)} compact />
                  </div>
                ))}
              </div>
            </Section>
          </TabsContent>

          <TabsContent value="images">
            <Section title="Obrázky (URL adresy)">
              <Field label="Hero pozadí" value={data.images.hero} onChange={(v) => updateField("images.hero", v)} />
              <Field label="Sekce O nás" value={data.images.about} onChange={(v) => updateField("images.about", v)} />
              <div className="grid sm:grid-cols-2 gap-4 mt-4">
                {Object.entries(data.images).map(([key, url]) => (
                  <div key={key} className="bg-gray-50 rounded-lg overflow-hidden border border-gray-100">
                    <img src={url} alt={key} className="w-full h-32 object-cover" onError={(e) => { e.target.style.display = 'none'; }} />
                    <p className="p-2 text-xs text-gray-400 text-center">{key}</p>
                  </div>
                ))}
              </div>
            </Section>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

function Section({ title, children, action }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-gray-900">{title}</h2>
        {action}
      </div>
      <div className="p-5 space-y-4">{children}</div>
    </div>
  );
}

function Field({ label, value, onChange, multiline, type = "text", compact }) {
  return (
    <div>
      <Label className={`${compact ? "text-xs" : "text-sm"} text-gray-500 mb-1 block`}>{label}</Label>
      {multiline ? (
        <Textarea
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          className="bg-gray-50 border-gray-200 focus:bg-white min-h-[80px] text-sm"
          maxLength={2000}
        />
      ) : (
        <Input
          type={type}
          value={value ?? ""}
          onChange={(e) => onChange(e.target.value)}
          className={`bg-gray-50 border-gray-200 focus:bg-white text-sm ${compact ? "h-8" : ""}`}
          maxLength={500}
        />
      )}
    </div>
  );
}
