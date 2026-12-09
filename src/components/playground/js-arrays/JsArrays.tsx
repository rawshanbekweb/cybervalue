"use client";

import { Brackets } from "lucide-react";
import { useT } from "../network-lab/use-t";
import { AnimLab, CommonWidgetView } from "../anim-lab/AnimLab";
import { JsWidget } from "../js-basics/JsBasics";
import { Belt, IndexHunt, SortLab } from "./ArrayGames";
import { LESSONS, PROGRESS_KEY } from "@/lib/js-arrays/curriculum";
import type { Widget } from "@/lib/js-arrays/types";
import "./js-arrays.css";

// Academy · JavaScript arrays: code lessons with every array drawn and
// animated in memory, three games of the lab's own and a practical exam.
export function JsArrays() {
  const { t } = useT();
  return (
    <AnimLab
      lessons={LESSONS}
      progressKey={PROGRESS_KEY}
      checkpoints={["jsarr-1"]}
      eyebrow={t("PROGRAMMING · ANIMATED")}
      title={t("JavaScript arrays.")}
      subtitle={t("See every box, every index, every push and pop.")}
      description={t(
        "A whole lab on arrays: indexes, push and pop, loops, searching, slice and splice, copies and references, then map, filter, reduce and sort, arrays of objects, game boards and recursion. Every array is drawn in memory and every change is animated. It ends with a practical exam checked by hidden tests.",
      )}
      badge={t("JAVASCRIPT / ARRAYS")}
      icon={<Brackets size={22} />}
      renderWidget={(widget: Widget, props) => {
        switch (widget.type) {
          case "js":
            return <JsWidget key={widget.start} widget={widget} {...props} />;
          case "indexhunt":
            return <IndexHunt widget={widget} {...props} />;
          case "sortlab":
            return <SortLab widget={widget} {...props} />;
          case "belt":
            return <Belt widget={widget} {...props} />;
          default:
            return <CommonWidgetView widget={widget} {...props} />;
        }
      }}
    />
  );
}
