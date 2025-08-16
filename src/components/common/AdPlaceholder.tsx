import { Megaphone } from 'lucide-react';

export default function AdPlaceholder() {
  return (
    <div className="my-8 flex h-48 w-full items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground bg-muted/50 text-center">
      <div className="flex flex-col items-center gap-2 text-muted-foreground">
        <Megaphone className="h-8 w-8" />
        <span className="text-sm font-medium">Advertisement Placeholder</span>
      </div>
    </div>
  );
}
