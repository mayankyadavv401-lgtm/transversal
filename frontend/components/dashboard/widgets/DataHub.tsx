"use client";
import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Modal from "../Modal";
import { Globe, Database, Upload, Code, Puzzle } from "lucide-react";
import { useRouter } from "next/navigation";

export default function DataHub(){
  const router = useRouter();
  const [scanModal, setScanModal] = React.useState(false);
  const [dbModal, setDbModal] = React.useState(false);

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Data Ingestion Hub</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-2">
            <Button className="w-full justify-start gap-2" onClick={() => setScanModal(true)}>
              <Globe className="w-4 h-4" />
              Scan a Website
            </Button>
            <Button className="w-full justify-start gap-2" onClick={() => setDbModal(true)}>
              <Database className="w-4 h-4" />
              Connect a Database
            </Button>
            <Button className="w-full justify-start gap-2" onClick={() => router.push("/dashboard/documents")}>
              <Upload className="w-4 h-4" />
              Upload Documents
            </Button>
            <Button className="w-full justify-start gap-2" onClick={() => router.push("/dashboard/settings")}>
              <Code className="w-4 h-4" />
              Connect via API
            </Button>
            <Button className="w-full justify-start gap-2" onClick={() => router.push("/dashboard/settings")}>
              <Puzzle className="w-4 h-4" />
              Integrations Gallery
            </Button>
          </div>
        </CardContent>
      </Card>

      <Modal isOpen={scanModal} onClose={() => setScanModal(false)} title="Scan a Website">
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-slate-300 mb-2">Website URL</label>
            <input
              type="url"
              placeholder="https://example.com"
              className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-md outline-none focus:border-indigo-400 text-slate-200"
            />
          </div>
          <div>
            <label className="block text-sm text-slate-300 mb-2">Scan Type</label>
            <select className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-md outline-none focus:border-indigo-400 text-slate-200">
              <option>Full Compliance Scan</option>
              <option>Privacy Policy Check</option>
              <option>Cookie Audit</option>
            </select>
          </div>
          <Button className="w-full bg-indigo-500 hover:bg-indigo-400">Start Scan</Button>
        </div>
      </Modal>

      <Modal isOpen={dbModal} onClose={() => setDbModal(false)} title="Connect a Database">
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-slate-300 mb-2">Database Type</label>
            <select className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-md outline-none focus:border-indigo-400 text-slate-200">
              <option>PostgreSQL</option>
              <option>MySQL</option>
              <option>MongoDB</option>
              <option>SQL Server</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-slate-300 mb-2">Host</label>
            <input
              type="text"
              placeholder="localhost:5432"
              className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-md outline-none focus:border-indigo-400 text-slate-200"
            />
          </div>
          <div>
            <label className="block text-sm text-slate-300 mb-2">Database Name</label>
            <input
              type="text"
              placeholder="production_db"
              className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-md outline-none focus:border-indigo-400 text-slate-200"
            />
          </div>
          <Button className="w-full bg-indigo-500 hover:bg-indigo-400">Connect Database</Button>
        </div>
      </Modal>
    </>
  );
}
