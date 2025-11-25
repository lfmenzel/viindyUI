import { type FC } from "react";
import { useTranslation } from "react-i18next";

import { cn } from "@/components/App/helper.ts";

export interface FieldListProps {
  values: string[];
  label: string;
  elementClassName?: string;
  className?: string;
}

export const FieldList: FC<FieldListProps> = ({
  values = [""],
  label = "",
  elementClassName = "",
  className,
}) => {
  const { t } = useTranslation();
  return (
    <div className={cn("text-foreground", className)}>
      <div className="bg-foreground/10 p-2 mx-5 mt-5 rounded-xl flex flex-row gap-2">
        {values.map((value: string) => (
          <div
            key={value}
            className={cn("bg-foreground/25 rounded-xl px-5", elementClassName)}
          >
            {value}
          </div>
        ))}
      </div>
      <div className="text-xs text-foreground/50">{t(label)}</div>
    </div>
  );
};
