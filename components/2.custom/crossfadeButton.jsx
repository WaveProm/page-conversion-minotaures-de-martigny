"use client";

import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import Swap from "@/components/swap";

const RESET_DELAY = 2000;

// Bascule entre un état UI au repos et un retour UI après une action utilisateur,
// via un crossfade (Swap). L'action et les deux états sont fournis par le consommateur ;
// la copie n'est qu'un exemple d'usage, pas le rôle du composant.
// `action` : fonction (souvent async) déclenchée au clic ; renvoyer `false` annule le retour.
const CrossfadeButton = ({
  action,
  idle,
  done,
  resetDelay = RESET_DELAY,
  variant = "outline",
  ...props
}) => {
  const [active, setActive] = useState(false);

  const handleClick = async () => {
    const ok = await action?.();
    if (ok !== false) setActive(true);
  };

  useEffect(() => {
    if (!active) return;
    const id = setTimeout(() => setActive(false), resetDelay);
    return () => clearTimeout(id);
  }, [active, resetDelay]);

  return (
    <Button
      type="button"
      variant={variant}
      onClick={handleClick}
      data-active={active}
      {...props}
    >
      <Swap active={active} from={idle} to={done} />
    </Button>
  );
};

export default CrossfadeButton;
