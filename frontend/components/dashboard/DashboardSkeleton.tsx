"use client";
import React from "react";
import { Card, CardHeader, CardContent } from "@/components/ui/card";

export default function DashboardSkeleton() {
  return (
    <div className="min-h-screen">
      {/* Top nav skeleton */}
      <div className="bg-transparent border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="h-6 w-32 skeleton rounded" />
              <div className="hidden md:block h-10 w-96 skeleton rounded-lg" />
            </div>
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 skeleton rounded-md" />
              <div className="h-9 w-9 skeleton rounded-md" />
              <div className="h-9 w-24 skeleton rounded-md" />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-[260px_1fr_360px] gap-6">
        {/* Sidebar skeleton */}
        <aside>
          <div className="space-y-2">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="h-10 skeleton rounded-md" />
            ))}
          </div>
        </aside>

        {/* Main content skeleton */}
        <main>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <div className="h-6 w-32 skeleton rounded" />
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="h-4 skeleton rounded" />
                    <div className="h-4 w-3/4 skeleton rounded" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <div className="h-6 w-40 skeleton rounded" />
                </CardHeader>
                <CardContent>
                  <div className="h-32 skeleton rounded" />
                </CardContent>
              </Card>
            </div>

            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <div className="h-6 w-36 skeleton rounded" />
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="h-12 skeleton rounded" />
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>

        {/* Right sidebar skeleton */}
        <aside>
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <div className="h-6 w-32 skeleton rounded" />
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="h-10 skeleton rounded" />
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </aside>
      </div>
    </div>
  );
}
