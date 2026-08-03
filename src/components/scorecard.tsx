import type { ContentRecord } from "@/lib/content/schema";

const scoreItems = [
  ["Demand", "demandScore", "Evidence of a recurring or consequential paying problem"],
  ["Accessibility", "accessibilityScore", "Practical openness to a qualified new entrant"],
  ["Recurring income", "recurringScore", "Potential for continuing rather than one-off work"],
  ["Regulatory complexity", "regulatoryComplexityScore", "Depth of rules and specialist interpretation required"],
  ["Competition", "competitionScore", "Intensity of established and emerging provider competition"],
  ["Scalability", "scalabilityScore", "Ability to grow without equal growth in bespoke effort"],
  ["Professional risk", "professionalRiskScore", "Consequence of error, conflict or ethical failure"],
  ["Future growth", "futureGrowthScore", "Expected expansion of the underlying demand driver"],
] as const;

export function Scorecard({ record }: { record: ContentRecord }) {
  return (
    <aside className="scorecard" aria-labelledby="scorecard-title">
      <div><p className="eyebrow">Opportunity scorecard</p><h2 id="scorecard-title">Editorial assessment</h2></div>
      <div className="score-grid">
        {scoreItems.map(([label, key, definition]) => {
          const score = record[key];
          if (!score) return null;
          return (
            <div className="score-item" key={key}>
              <div className="score-line"><h3>{label}</h3><strong>{score}<span>/5</span></strong></div>
              <div className="score-track" aria-label={`${label}: ${score} out of 5`}><i style={{ width: `${score * 20}%` }} /></div>
              <p>{definition}</p>
            </div>
          );
        })}
      </div>
      <p className="score-note">Scores are editorial assessments of the field, not financial forecasts, earnings claims or guarantees. A high complexity or risk score is caution, not praise.</p>
    </aside>
  );
}
