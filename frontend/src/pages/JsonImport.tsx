import { useState, useCallback } from "react";
import AppLayout from "@/components/AppLayout";
import { Upload, FileJson, CheckCircle2, XCircle, Loader2 } from "lucide-react";
import { ImportLogEntry } from "@/types/models";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const JsonImport = () => {
  const [file, setFile] = useState<File | null>(null);
  const [logs, setLogs] = useState<ImportLogEntry[]>([]);
  const [importing, setImporting] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped?.type === "application/json") setFile(dropped);
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) setFile(selected);
  };

  const handleImport = async () => {
    if (!file) return;
    setImporting(true);
    setLogs([]);

    // Simulate import processing (will be replaced by real API call)
    await new Promise((r) => setTimeout(r, 1500));

    const mockLogs: ImportLogEntry[] = [
       { menuItemName: "Spinach & Artichoke Dip", status: "success", message: "Successfully imported" },
       { menuItemName: "Crispy Calamari", status: "success", message: "Successfully imported" },
       { menuItemName: "Grilled Salmon", status: "success", message: "Successfully imported" },
       { menuItemName: "Duplicate Item", status: "fail", message: "Duplicate name already exists in database" },
       { menuItemName: "Chicken Parmesan", status: "success", message: "Successfully imported" },
       { menuItemName: "Invalid Price Item", status: "fail", message: "Invalid price: value must be positive" },
     ];

    setLogs(mockLogs);
    setImporting(false);
  };

  const successCount = logs.filter((l) => l.status === "success").length;
  const failCount = logs.filter((l) => l.status === "fail").length;

  return (
    <AppLayout>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold text-foreground">Import JSON</h1>
          <p className="mt-1 text-muted-foreground">
            Upload a JSON file to import restaurant and menu data
          </p>
        </div>

        <div className="mx-auto max-w-2xl space-y-6">
          {/* Drop zone */}
          <div
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            className={cn(
              "flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-12 transition-colors cursor-pointer",
              dragOver ? "border-primary bg-primary/5" : "border-border hover:border-primary/40",
              file && "border-success/50 bg-success/5"
            )}
            onClick={() => document.getElementById("file-input")?.click()}
          >
            <input
              id="file-input"
              type="file"
              accept=".json"
              className="hidden"
              onChange={handleFileSelect}
            />
             {file ? (
               <>
                 <FileJson className="h-10 w-10 text-success mb-3" />
                 <p className="font-medium text-foreground">{file.name}</p>
                 <p className="mt-1 text-sm text-muted-foreground">
                   {(file.size / 1024).toFixed(1)} KB — Click to change
                 </p>
               </>
             ) : (
               <>
                 <Upload className="h-10 w-10 text-muted-foreground mb-3" />
                 <p className="font-medium text-foreground">Drag a JSON file here</p>
                 <p className="mt-1 text-sm text-muted-foreground">or click to select</p>
               </>
             )}
          </div>

          {/* Import button */}
          <button
            onClick={handleImport}
            disabled={!file || importing}
            className={cn(
              "w-full rounded-lg py-3 px-4 font-medium transition-colors flex items-center justify-center gap-2",
              file && !importing
                ? "bg-primary text-primary-foreground hover:bg-primary/90"
                : "bg-muted text-muted-foreground cursor-not-allowed"
            )}
          >
           {importing ? (
               <>
                 <Loader2 className="h-4 w-4 animate-spin" />
                 Processing...
               </>
             ) : (
               <>
                 <Upload className="h-4 w-4" />
                 Import Data
               </>
             )}
          </button>

          {/* Results */}
          {logs.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl border bg-card overflow-hidden"
            >
              <div className="flex items-center justify-between border-b p-4">
               <h3 className="font-display text-lg font-semibold text-card-foreground">
                   Import Results
                 </h3>
                <div className="flex items-center gap-3 text-sm">
                  <span className="flex items-center gap-1 text-success">
                    <CheckCircle2 className="h-4 w-4" /> {successCount}
                  </span>
                  <span className="flex items-center gap-1 text-destructive">
                    <XCircle className="h-4 w-4" /> {failCount}
                  </span>
                </div>
              </div>
              <div className="divide-y">
                {logs.map((log, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center gap-3 px-4 py-3"
                  >
                    {log.status === "success" ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
                    ) : (
                      <XCircle className="h-4 w-4 shrink-0 text-destructive" />
                    )}
                    <div className="flex-1 min-w-0">
                      <span className="font-medium text-card-foreground">{log.menuItemName}</span>
                      <p className="text-sm text-muted-foreground truncate">{log.message}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </AppLayout>
  );
};

export default JsonImport;
