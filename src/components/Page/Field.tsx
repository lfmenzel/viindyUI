import { type FC } from "react";
import { useTranslation } from "react-i18next";

import { cn } from "@/components/App/helper.ts";
import DragAndDrop from "@/components/App/DragAndDrop.tsx";
import { TextField } from "@/components/App";
import { Hand } from "lucide-react";

export interface FieldProps {
  value: string;
  label: string;
  elementClassName?: string;
  className?: string;
  draggable?: boolean;
}

export const Field: FC<FieldProps> = ({
  value = "",
  label = "",
  elementClassName = "",
  className,
  draggable = false,
}) => {
  const { t } = useTranslation();
  return (
    <DragAndDrop draggable={draggable}>
      <div className={cn("text-foreground", className)}>
        <div
          className={cn(
            "bg-foreground/5 p-2 mx-5 mt-5 text-left border-1 rounded-xl border-foreground/5",
            draggable && "border-foreground/25",
            elementClassName,
          )}
        >
          {draggable && (
            <Hand size={12} className="absolute bottom-6 right-6 opacity-25" />
          )}
          <TextField
            onChange={() => {}}
            name={""}
            value={value}
            error={false}
          />
        </div>
        <div className="text-xs text-foreground/50">{t(label)}</div>
      </div>
    </DragAndDrop>
  );
};
