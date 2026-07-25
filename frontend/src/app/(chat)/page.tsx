import { Terminal, Plus, Link2 } from "lucide-react";

export default function ChatHomePage() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-6 p-4 text-center sm:p-8">
      <div className="w-full max-w-lg rounded-lg border border-dashed border-border bg-card/70 p-5 sm:p-8">
        <Terminal className="mx-auto mb-4 h-10 w-10 text-muted-foreground" />
        <h2 className="font-mono text-lg font-semibold tracking-tight">
          <span className="text-muted-foreground">$</span> select channel
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
          Tạo phòng mới hoặc tham gia bằng link mời từ sidebar. Realtime qua WebSocket{" "}
          <code className="rounded bg-secondary px-1 py-0.5 font-mono text-xs text-dev-cyan">
            /chat
          </code>
          .
        </p>
        <ul className="mx-auto mt-6 max-w-sm space-y-2 text-left text-xs text-muted-foreground">
          <li className="flex items-center gap-2">
            <Plus className="h-3.5 w-3.5 text-primary/70" />
            <span>
              <strong className="text-foreground">Tạo phòng</strong> — sinh link mời tự động
            </span>
          </li>
          <li className="flex items-center gap-2">
            <Link2 className="h-3.5 w-3.5 text-primary/70" />
            <span>
              <strong className="text-foreground">Tham gia link / ID</strong> — paste invite URL
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
}
