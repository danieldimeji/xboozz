"use client";

import { useState } from "react";
import { Check, X as XIcon } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ToneSelector } from "@/components/generate/tone-selector";
import { useSettingsStore } from "@/stores/settings-store";
import { COUNTRIES } from "@/lib/constants";
import type { ToneOption } from "@/types/content";

export default function SettingsPage() {
  const settings = useSettingsStore();
  const [handle, setHandle] = useState(settings.xHandle);
  const [nicheInput, setNicheInput] = useState("");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    settings.setXHandle(handle);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const addNiche = () => {
    if (nicheInput.trim() && !settings.niche.includes(nicheInput.trim())) {
      settings.setNiche([...settings.niche, nicheInput.trim()]);
      setNicheInput("");
    }
  };

  const removeNiche = (niche: string) => {
    settings.setNiche(settings.niche.filter((n) => n !== niche));
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Settings" description="Configure your XBoozz preferences" />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Profile</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label className="mb-1 block text-sm">X Handle</Label>
              <div className="flex gap-2">
                <Input
                  value={handle}
                  onChange={(e) => setHandle(e.target.value)}
                  placeholder="@yourusername"
                />
                <Button onClick={handleSave}>
                  {saved ? (
                    <Check className="h-4 w-4 text-green-500" />
                  ) : (
                    "Save"
                  )}
                </Button>
              </div>
            </div>

            <div>
              <Label className="mb-1 block text-sm">Country / Region</Label>
              <Select
                value={settings.country}
                onValueChange={(val) => settings.setCountry(val)}
              >
                <SelectTrigger>
                  <SelectValue>
                    {(() => {
                      const c = COUNTRIES.find((c) => c.code === settings.country);
                      return c ? `${c.flag} ${c.label}` : "Select country";
                    })()}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {COUNTRIES.map((c) => (
                    <SelectItem key={c.code} value={c.code}>
                      {c.flag} {c.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="mt-1 text-xs text-muted-foreground">
                Trends and content suggestions will be personalized for this region
              </p>
            </div>

            <div>
              <Label className="mb-1 block text-sm">Niche Keywords</Label>
              <div className="flex gap-2">
                <Input
                  value={nicheInput}
                  onChange={(e) => setNicheInput(e.target.value)}
                  placeholder="Add a niche (e.g., technology)"
                  onKeyDown={(e) => e.key === "Enter" && addNiche()}
                />
                <Button variant="outline" onClick={addNiche}>
                  Add
                </Button>
              </div>
              <div className="mt-2 flex flex-wrap gap-1">
                {settings.niche.map((n) => (
                  <Badge
                    key={n}
                    variant="secondary"
                    className="cursor-pointer gap-1 pr-1"
                    onClick={() => removeNiche(n)}
                  >
                    {n}
                    <XIcon className="h-3 w-3" />
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Content Defaults</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label className="mb-2 block text-sm">Default Tone</Label>
              <ToneSelector
                value={settings.defaultTone}
                onChange={(tone) => settings.updateSettings({ defaultTone: tone })}
              />
            </div>

            <div>
              <Label className="mb-1 block text-sm">
                Default Variations: {settings.defaultVariations}
              </Label>
              <input
                type="range"
                min={1}
                max={5}
                value={settings.defaultVariations}
                onChange={(e) =>
                  settings.updateSettings({
                    defaultVariations: Number(e.target.value),
                  })
                }
                className="w-full accent-primary"
              />
            </div>

            <div>
              <Label className="mb-1 block text-sm">
                Default Thread Length: {settings.defaultThreadLength} tweets
              </Label>
              <input
                type="range"
                min={3}
                max={15}
                value={settings.defaultThreadLength}
                onChange={(e) =>
                  settings.updateSettings({
                    defaultThreadLength: Number(e.target.value),
                  })
                }
                className="w-full accent-primary"
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">API Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm">X (Twitter) API</span>
              <Badge
                variant="outline"
                className="border-yellow-500/20 bg-yellow-500/10 text-yellow-500 text-xs"
              >
                Configure in .env.local
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Anthropic Claude API</span>
              <Badge
                variant="outline"
                className="border-yellow-500/20 bg-yellow-500/10 text-yellow-500 text-xs"
              >
                Configure in .env.local
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">NewsAPI</span>
              <Badge
                variant="outline"
                className="border-yellow-500/20 bg-yellow-500/10 text-yellow-500 text-xs"
              >
                Configure in .env.local
              </Badge>
            </div>
            <p className="text-[10px] text-muted-foreground">
              API keys are managed via environment variables for security.
              Edit .env.local to configure.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
