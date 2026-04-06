import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type RevealCardProps = {
  isImposter: boolean;
  secretWord: string;
  onContinue: () => void;
};

export function RevealCard({ isImposter, secretWord, onContinue }: RevealCardProps) {
  return (
    <Card className="space-y-4 text-center">
      {isImposter ? (
        <>
          <p className="text-sm uppercase tracking-wide text-rose-600">Role</p>
          <h2 className="text-3xl font-bold text-rose-600">You are the Imposter</h2>
          <p className="text-sm text-zinc-500">Blend in and avoid getting caught.</p>
        </>
      ) : (
        <>
          <p className="text-sm uppercase tracking-wide text-emerald-600">Your word</p>
          <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">{secretWord}</h2>
          <p className="text-sm text-zinc-500">Remember it, then hide the screen.</p>
        </>
      )}

      <Button fullWidth onClick={onContinue}>
        Hide and continue
      </Button>
    </Card>
  );
}



