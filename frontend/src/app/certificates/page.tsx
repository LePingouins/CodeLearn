"use client";

import { useEffect, useState } from "react";
import AppShell from "@/components/layout/AppShell";
import { api } from "@/lib/api";
import { Award, ExternalLink, Copy, Check } from "lucide-react";

export default function CertificatesPage() {
  const [certificates, setCertificates] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    api.getCertificates()
      .then(setCertificates)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const copyLink = (publicId: string) => {
    const url = `${window.location.origin}/certificates/verify/${publicId}`;
    navigator.clipboard.writeText(url);
    setCopied(publicId);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <AppShell>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-white">My Certificates</h1>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-surface-700 border-t-brand-500" />
          </div>
        ) : certificates.length === 0 ? (
          <div className="card text-center py-12">
            <Award className="h-12 w-12 text-surface-600 mx-auto mb-4" />
            <p className="text-surface-400">Pass exams with 70%+ to earn certificates!</p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map((cert) => (
              <div key={cert.id} className="card border-yellow-500/20 bg-gradient-to-br from-yellow-500/5 to-transparent">
                <div className="flex items-start gap-3">
                  <Award className="h-10 w-10 text-yellow-400 flex-shrink-0 mt-1" />
                  <div className="flex-1 min-w-0">
                    <h3 className="text-white font-medium truncate">{cert.title}</h3>
                    <p className="text-surface-400 text-xs mt-0.5">
                      {cert.score != null && <>Score: {Math.round(cert.score)}% &bull; </>}
                      {new Date(cert.issueDate).toLocaleDateString()}
                    </p>
                    <div className="flex gap-2 mt-3">
                      <button
                        onClick={() => copyLink(cert.publicId)}
                        className="flex items-center gap-1 text-xs btn-primary px-2 py-1"
                      >
                        {copied === cert.publicId ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                        {copied === cert.publicId ? "Copied!" : "Copy link"}
                      </button>
                      <a
                        href={`/certificates/verify/${cert.publicId}`}
                        target="_blank"
                        className="flex items-center gap-1 text-xs text-surface-400 hover:text-white transition px-2 py-1"
                      >
                        <ExternalLink className="h-3 w-3" /> View
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
}
