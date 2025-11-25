import { useState } from "react";

import { usePages } from "@/hooks/usePages.ts";
import { Field } from "@/components/Page";
import { Pencil, X } from "lucide-react";
import { LanguageSwitcher, ThemeSwitcher } from "@/components/App";
import { setLanguage, setThemeMode } from "@/redux/app.ts";
import { useAppDispatch, useAppSelector } from "@/redux";

export const FormularPage = () => {
  usePages();
  const [draggable, setDraggable] = useState(false);
  const dispatch = useAppDispatch();
  const { themeMode, language } = useAppSelector((state) => state.app);
  const themeModes = ["system", "dark", "light"];
  const languages: string[] = ["de", "en"];

  return (
    <div className="min-h-screen max-h-screen w-full overflow-y-auto overflow-x-hidden">
      <div className="min-h-screen max-h-screen w-full h-full flex flex-col items-center justify-center">
        <div className="flex w-210 h-297 bg-foreground/10 relative mb-10">
          <h1 className="text-foreground font-bold absolute top-[20px] w-full text-2xl">
            Führerscheinstelle
          </h1>
          <h2 className="text-foreground font-bold absolute top-[50px] w-full text-1xl">
            Antrag für internationalen Führerschei
          </h2>
          <Field
            value="Lars"
            label="Vorname"
            className="absolute top-[100px] left-[220px] w-55"
            draggable={draggable}
          />
          <Field
            value="Menzel"
            label="Nachname"
            className="absolute top-[100px] left-[420px] w-55"
            draggable={draggable}
          />
          <Field
            value="Am Waldweg 12 3/4"
            label="Street"
            className="absolute top-[175px] left-[220px] w-105"
            draggable={draggable}
          />
          <Field
            value="01067"
            label="PLZ"
            className="absolute top-[250px] left-[220px] w-35"
            draggable={draggable}
          />
          <Field
            value="Radebeul"
            label="Ort"
            className="absolute top-[250px] left-[340px] w-75"
            draggable={draggable}
          />
          <Field
            value="Deutschland"
            label="Land"
            className="absolute top-[325px] left-[220px] w-105"
            draggable={draggable}
          />
          <div className="absolute top-[925px] w-full flex gap-2 justify-center">
            <LanguageSwitcher
              language={language}
              setLanguage={(language: string) =>
                dispatch(setLanguage(language))
              }
              languages={languages}
            />

            <div
              className="text-foreground/50 mt-1"
              onClick={() => setDraggable(!draggable)}
            >
              {draggable ? <X /> : <Pencil />}
            </div>

            <ThemeSwitcher
              themeMode={themeMode}
              setThemeMode={(themeMode: string) =>
                dispatch(setThemeMode(themeMode))
              }
              themeModes={themeModes}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
