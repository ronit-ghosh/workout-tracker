"use client";

import { useState } from "react";
import { Copy, Download, X } from "lucide-react";
import { exportData } from "@/lib/storage";
import { Button } from "./ui/button";

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ExportModal({ isOpen, onClose }: ExportModalProps) {
  const [copied, setCopied] = useState(false);

  const json = exportData();

  const handleCopy = () => {
    navigator.clipboard.writeText(json);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const element = document.createElement("a");
    element.setAttribute(
      "href",
      "data:text/plain;charset=utf-8," + encodeURIComponent(json)
    );
    element.setAttribute(
      "download",
      `workout-data-${new Date().toISOString().split("T")[0]}.json`
    );
    element.style.display = "none";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-card border border-border rounded-lg p-6 max-w-lg w-full">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Export Workout Data</h2>
          <Button variant="outline" size="icon-sm" onClick={onClose}>
            <X size={20} />
          </Button>
        </div>

        <div className="bg-muted/50 border border-border rounded p-4 mb-4 max-h-96 overflow-y-auto">
          <pre className="text-sm font-mono text-foreground/80 whitespace-pre-wrap">
            {json}
          </pre>
        </div>

        <div className="flex gap-2">
          <Button size="lg" onClick={handleCopy}>
            <Copy size={18} />
            {copied ? "Copied!" : "Copy JSON"}
          </Button>
          <Button
            size="lg"
            variant="secondary"
            onClick={handleDownload}
            className="flex-1"
          >
            <Download size={18} />
            Download
          </Button>
        </div>
      </div>
    </div>
  );
}
