"use client";

import Link from "next/link";
import { Sparkles, BookOpen, Calendar, BarChart3 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function QuickActions() {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-medium">Quick Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-2">
          <Link href="/generate?format=single-tweet">
            <Button
              variant="outline"
              className="h-auto w-full flex-col gap-1 py-3"
            >
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-xs">Generate Tweet</span>
            </Button>
          </Link>
          <Link href="/generate?format=thread">
            <Button
              variant="outline"
              className="h-auto w-full flex-col gap-1 py-3"
            >
              <BookOpen className="h-4 w-4 text-purple-500" />
              <span className="text-xs">Create Thread</span>
            </Button>
          </Link>
          <Link href="/calendar">
            <Button
              variant="outline"
              className="h-auto w-full flex-col gap-1 py-3"
            >
              <Calendar className="h-4 w-4 text-orange-500" />
              <span className="text-xs">View Calendar</span>
            </Button>
          </Link>
          <Link href="/revenue">
            <Button
              variant="outline"
              className="h-auto w-full flex-col gap-1 py-3"
            >
              <BarChart3 className="h-4 w-4 text-green-500" />
              <span className="text-xs">Analytics</span>
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
