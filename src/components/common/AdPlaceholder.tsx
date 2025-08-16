import { Megaphone } from 'lucide-react';

export default function AdPlaceholder() {
  return (
    <div className="my-8 flex h-24 w-full items-center justify-center rounded-lg border-2 border-dashed bg-muted/50">
      <div className="flex items-center text-muted-foreground">
        <Megaphone className="mr-2 h-5 w-5" />
        <span>Ad Placeholder</span>
      </div>
    </div>
  );
}
