import { type FC } from "react";
import { useTranslation } from "react-i18next";

import { cn } from "@/components/App/helper.ts";

export interface FieldProps {
  value: string;
  label: string;
  elementClassName?: string;
  className?: string;
}

export const Field: FC<FieldProps> = ({
  value = "",
  label = "",
  elementClassName = "",
  className,
}) => {
  const { t } = useTranslation();
  return (
    <div className={cn("text-foreground", className)}>
      <div
        className={cn(
          "bg-foreground/5 p-2 mx-5 mt-5 rounded-xl text-left",
          elementClassName,
        )}
      >
        {value}
      </div>
      <div className="text-xs text-foreground/50">{t(label)}</div>
    </div>
  );
};
