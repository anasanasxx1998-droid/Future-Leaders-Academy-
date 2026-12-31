import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { useSite } from "./ui";

export function ArticleExercise() {
  const { t, id } = useSite();
  const exercises = {
    "news/data": {
      heading: t(
        "ماذا يحدث لنسبة الغياب؟",
        "How does group size affect the absence rate?",
      ),
      hint: t(
        "ثبّت عدد الغيابات عند ست حالات في ثلاث جلسات، وغيّر عدد المتدرّبين.",
        "Keep six absences over three sessions and change the group size.",
      ),
      input: t("عدد المتدرّبين", "Group size"),
      min: 5,
      max: 40,
      initial: 10,
      outputs: (n: number) => [
        [t("الحضور المتوقّع", "Expected attendance"), String(n * 3)],
        [t("نسبة الغياب", "Absence rate"), format(600 / (3 * n)) + "%"],
      ],
    },
    "news/ledger": {
      heading: t("جرّب تحصيل جزء من الفاتورة", "Collect part of the invoice"),
      hint: t(
        "فاتورة البيع بقيمة 90 وحدة. ما أثر التحصيل على النقد المتاح ومجمل الربح؟",
        "The invoice is for 90 units. How does collecting the payment affect cash and gross profit?",
      ),
      input: t("المبلغ المُحصّل", "Amount received"),
      min: 0,
      max: 90,
      initial: 0,
      outputs: (n: number) => [
        [t("النقد المتاح", "Cash balance"), String(40 + n)],
        [t("المبلغ المتبقّي", "Outstanding"), String(90 - n)],
        [t("مجمل الربح", "Gross profit"), "30"],
      ],
    },
    "news/pricing": {
      heading: t("احسب تكلفة القطعة", "Calculate the unit cost"),
      hint: t(
        "عدّل عدد القطع المباعة مع بقاء التكلفة المباشرة للقطعة 14 وحدة والمصاريف الشهرية 120 وحدة.",
        "Change monthly sales while direct cost stays at 14 units per item and fixed expenses at 120 per month.",
      ),
      input: t("القطع المباعة شهريًا", "Items sold per month"),
      min: 5,
      max: 60,
      initial: 30,
      outputs: (n: number) => [
        [t("نصيب القطعة من المصاريف", "Overheads per item"), format(120 / n)],
        [t("تكلفة القطعة", "Unit cost"), format(14 + 120 / n)],
      ],
    },
  };
  const exercise = exercises[id as keyof typeof exercises];
  const [value, change] = useState(exercise?.initial ?? 0);
  if (!exercise) return null;
  return (
    <section className="folio-exercise">
      <div className="folio-exercise-head">
        <div className="eyebrow">{t("تطبيق تفاعلي", "Try it yourself")}</div>
        <button
          type="button"
          disabled={value === exercise.initial}
          onClick={() => change(exercise.initial)}
        >
          <RotateCcw size={15} />
          {t("إعادة الضبط", "Reset")}
        </button>
      </div>
      <h2>{exercise.heading}</h2>
      <p>{exercise.hint}</p>
      <label htmlFor="exercise-input">
        {exercise.input}
        <bdi>{value}</bdi>
      </label>
      <input
        id="exercise-input"
        type="range"
        min={exercise.min}
        max={exercise.max}
        value={value}
        onChange={(e) => change(e.currentTarget.valueAsNumber)}
      />
      <div className="folio-range-labels" aria-hidden>
        <bdi>{exercise.min}</bdi>
        <bdi>{exercise.max}</bdi>
      </div>
      <div className="folio-results" role="status">
        {exercise.outputs(value).map(([label, amount]) => (
          <span key={label}>
            {label}
            <bdi dir="ltr">{amount}</bdi>
          </span>
        ))}
      </div>
    </section>
  );
}
function format(n: number) {
  return String(Number(n.toFixed(2)));
}
