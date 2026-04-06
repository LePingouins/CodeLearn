"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { api } from "@/lib/api";
import { Award, CheckCircle, XCircle } from "lucide-react";

export default function VerifyCertificatePage() {
  const params = useParams();
  const publicId = params.publicId as string;
  const [cert, setCert] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    api.verifyCertificate(publicId)
      .then(setCert)
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [publicId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-surface-900 flex items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-surface-700 border-t-brand-500" />
      </div>
    );
  }

  if (error || !cert) {
    return (
      <div className="min-h-screen bg-surface-900 flex items-center justify-center px-4">
        <div className="card max-w-md w-full text-center py-10">
          <XCircle className="h-16 w-16 text-red-400 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-white mb-2">Invalid Certificate</h1>
          <p className="text-surface-400">This certificate could not be verified.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface-900 flex items-center justify-center px-4">
      <div className="card max-w-lg w-full border-yellow-500/30 bg-gradient-to-br from-yellow-500/5 to-transparent text-center py-10">
        <Award className="h-20 w-20 text-yellow-400 mx-auto mb-4" />
        <div className="flex items-center justify-center gap-2 mb-4">
          <CheckCircle className="h-5 w-5 text-green-400" />
          <span className="text-green-400 text-sm font-medium">Verified Certificate</span>
        </div>

        <h1 className="text-2xl font-bold text-white mb-1">{cert.title}</h1>
        <p className="text-surface-300 text-lg mb-6">
          Awarded to <span className="text-white font-semibold">{cert.user?.username}</span>
        </p>

        <div className="flex justify-center gap-8 text-surface-400 text-sm mb-6">
          {cert.score != null && (
            <div>
              <p className="text-surface-500 text-xs uppercase tracking-wider">Score</p>
              <p className="text-white text-lg font-bold">{Math.round(cert.score)}%</p>
            </div>
          )}
          <div>
            <p className="text-surface-500 text-xs uppercase tracking-wider">Issued</p>
            <p className="text-white text-lg font-bold">
              {new Date(cert.issueDate).toLocaleDateString()}
            </p>
          </div>
        </div>

        <p className="text-surface-500 text-xs">
          Certificate ID: {cert.publicId}
        </p>
        <p className="text-surface-600 text-xs mt-1">CodeLearn Platform</p>
      </div>
    </div>
  );
}
