import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type PassDeviceScreenProps = {
  playerName: string;
  onReveal: () => void;
};

export function PassDeviceScreen({ playerName, onReveal }: PassDeviceScreenProps) {
  return (
    <Card className="space-y-4 text-center">
      <p className="text-sm uppercase tracking-wide text-zinc-500">Pass the phone</p>
      <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">{playerName}</h2>
      <p className="text-sm text-zinc-600 dark:text-zinc-300">
        Make sure only this player can see the screen.
      </p>
      <Button fullWidth onClick={onReveal}>
        Tap to reveal
      </Button>
    </Card>
  );
}

