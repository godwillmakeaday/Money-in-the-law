export function LegalEconomyMap() {
  return (
    <figure className="economy-map" aria-labelledby="economy-map-title economy-map-desc">
      <svg viewBox="0 0 640 520" role="img">
        <title id="economy-map-title">How law creates economic activity</title>
        <desc id="economy-map-desc">A network connecting rule, obligation, risk, work, capital and institution.</desc>
        <g className="map-lines">
          <path d="M119 107 316 73 506 148 545 349 338 448 118 358Z" />
          <path d="M119 107 338 448M316 73 118 358M506 148 118 358M119 107 545 349M316 73 338 448" />
        </g>
        <g className="map-node"><circle cx="119" cy="107" r="43"/><text x="119" y="112">RULE</text></g>
        <g className="map-node"><circle cx="316" cy="73" r="58"/><text x="316" y="78">OBLIGATION</text></g>
        <g className="map-node"><circle cx="506" cy="148" r="41"/><text x="506" y="153">RISK</text></g>
        <g className="map-node map-node-gold"><circle cx="545" cy="349" r="48"/><text x="545" y="354">WORK</text></g>
        <g className="map-node"><circle cx="338" cy="448" r="46"/><text x="338" y="453">CAPITAL</text></g>
        <g className="map-node"><circle cx="118" cy="358" r="58"/><text x="118" y="363">INSTITUTION</text></g>
      </svg>
      <figcaption><span>Legal-economy system 01</span><span>Law converts uncertainty and obligation into organised work.</span></figcaption>
    </figure>
  );
}
