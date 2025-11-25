import { type FC } from "react";
import { useTranslation } from "react-i18next";

import { Configure } from "@/components/App/Configure.tsx";

export const Header: FC = () => {
  const { t } = useTranslation();
  return (
    <div className="hidden sm:flex sm:flex-row gap-1 sticky top-0">
      <div className="text-foreground text-lg grow text-left">
        {t("app.title")}
      </div>
      <Configure />
    </div>
  );
};
