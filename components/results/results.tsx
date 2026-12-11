import { RESULTS } from "@/lib/site";
import { formatHr } from "@/lib/utils";
import { CompareChart } from "./compare-chart";
import { PhoneCompare } from "./phone-compare";
import { BigNumber } from "./big-number";

export function Results() {
  const { phoenix, terme, big } = RESULTS;
  return (
    <section id="rezultati" className="section results" aria-labelledby="rezultati-naslov">
      <div className="wrap">
        <h2 id="rezultati-naslov" className="section-title">
          Rezultati
        </h2>

        {/* 1. Hotel Phoenix — glavni prikaz „prije i poslije“ */}
        <article id="rezultat-phoenix" className="case case--lg" aria-labelledby="case-phoenix">
          <header className="case__head">
            <h3 id="case-phoenix" className="case__name">
              {phoenix.name}
            </h3>
            <p className="case__sub">Prije i poslije</p>
          </header>
          <div className="case__mult">
            <span className="case__x num">{phoenix.multiplier}</span>
            <p className="case__line">
              s <span className="num">{formatHr(phoenix.before)}</span> na{" "}
              <span className="num">{formatHr(phoenix.after)}</span> {phoenix.unit}
            </p>
          </div>
          <div className="case__chart">
            <CompareChart
              before={phoenix.series.before}
              after={phoenix.series.after}
              beforeTotal={phoenix.before}
              afterTotal={phoenix.after}
              unit={phoenix.unit}
              axisMax={32000}
              axisLabels={["32 tis.", "16 tis.", "0"]}
              label={`Hotel Phoenix, dnevni pregledi kroz 30 dana: prije ukupno ${formatHr(phoenix.before)}, poslije ${formatHr(phoenix.after)} pregleda.`}
            />
            <p className="case__note">
              Dnevni pregledi na Instagramu, precrtano sa snimki analitike. Obje krivulje su na istoj skali.
            </p>
          </div>
          <div className="case__phone">
            <PhoneCompare before={phoenix.shots.before} after={phoenix.shots.after} name={phoenix.name} />
          </div>
        </article>

        {/* 2. Terme Jezerčica — isti princip, manji prikaz */}
        <article id="rezultat-terme" className="case case--sm" aria-labelledby="case-terme">
          <header className="case__head">
            <h3 id="case-terme" className="case__name">
              {terme.name}
            </h3>
            <p className="case__sub">Prije i poslije</p>
          </header>
          <div className="case__mult">
            <span className="case__x num">{terme.multiplier}</span>
            <p className="case__line">
              s <span className="num">{formatHr(terme.before)}</span> na{" "}
              <span className="num">{formatHr(terme.after)}</span> {terme.unit}
            </p>
          </div>
          <div className="case__chart">
            <CompareChart
              size="sm"
              before={terme.series.before}
              after={terme.series.after}
              beforeTotal={terme.before}
              afterTotal={terme.after}
              unit={terme.unit}
              label={`Terme Jezerčica, dnevni prikazi kroz 30 dana: prije ukupno ${formatHr(terme.before)}, poslije ${formatHr(terme.after)} prikaza.`}
            />
            <p className="case__note">Oblik krivulja precrtan sa snimki analitike, na istoj skali.</p>
          </div>
          <div className="case__phone">
            <PhoneCompare size="sm" before={terme.shots.before} after={terme.shots.after} name={terme.name} />
          </div>
        </article>
      </div>

      {/* 3. Tri velike brojke, svaka na svom ekranu */}
      {/* TODO[klijent]: potvrditi da smiju biti vidljive cijele snimke analitike (na njima su i pratitelji/interakcije) */}
      <div className="bigs">
        {big.map((b) => (
          <BigNumber key={b.id} id={b.id} name={b.name} value={b.value} label={b.label} shot={b.shot} />
        ))}
      </div>
    </section>
  );
}
