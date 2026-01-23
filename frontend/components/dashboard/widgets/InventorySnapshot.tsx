"use client";
import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function InventorySnapshot(){
  const router = useRouter();
  return (
    <Card>
      <CardHeader>
        <CardTitle>Data Inventory Snapshot</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-slate-300">You are tracking <strong className="text-white">25</strong> data types across <strong className="text-white">7</strong> data sources.</p>
        <div className="mt-3">
          <Button className="w-full" onClick={() => router.push("/dashboard/data-inventory")}>View Full Data Map</Button>
        </div>
      </CardContent>
    </Card>
  );
}
