// A small drawing of a form, made from its own questions.
const PAPER = ['#ffffff', '#fff0a3', '#fbd5dc', '#d2e4f7', '#d3ecd6'];
const W = 120;
const H = 150;
const LEFT = 14;
const INNER = W - LEFT * 2;

const paperFor = (id) => PAPER[[...id].reduce((sum, c) => sum + c.charCodeAt(0), 0) % PAPER.length];

const line = (x, y, width) => <rect x={x} y={y} width={width} height="2.5" rx="1.25" fill="currentColor" opacity="0.35" />;
const box = (y, height, width = INNER) => <rect x={LEFT} y={y} width={width} height={height} rx="1.5" fill="#fff" stroke="currentColor" strokeOpacity="0.55" />;

const options = (y, count, round) =>
  Array.from({ length: count }, (_, i) => (
    <g key={i}>
      <rect x={LEFT} y={y + i * 8} width="5" height="5" rx={round ? 2.5 : 1} fill={i === 0 ? '#2340c4' : '#fff'} stroke="currentColor" strokeOpacity="0.55" />
      {line(LEFT + 9, y + i * 8 + 1.25, 34 - i * 6)}
    </g>
  ));

// Each entry is [height, draw].
function field(question) {
  const choices = Math.min(Math.max(question.choices?.length || 3, 1), 3);
  switch (question.type) {
    case 'radiogroup':
    case 'buttongroup':
      return [choices * 8 - 3, (y) => options(y, choices, true)];
    case 'checkbox':
    case 'ranking':
      return [choices * 8 - 3, (y) => options(y, choices, false)];
    case 'rating':
      return [9, (y) => Array.from({ length: 5 }, (_, i) => <circle key={i} cx={LEFT + 5 + i * 13} cy={y + 4.5} r="4" fill={i < 4 ? '#2340c4' : '#fff'} stroke="currentColor" strokeOpacity="0.55" />)];
    case 'boolean':
      return [
        8,
        (y) => (
          <>
            <rect x={LEFT} y={y} width="16" height="8" rx="4" fill="#2340c4" />
            <circle cx={LEFT + 12} cy={y + 4} r="2.75" fill="#fff" />
          </>
        ),
      ];
    case 'comment':
    case 'file':
    case 'signaturepad':
    case 'imagepicker':
      return [20, (y) => box(y, 20)];
    case 'matrix':
    case 'matrixdropdown':
    case 'matrixdynamic':
      return [
        20,
        (y) => (
          <>
            {box(y, 20)}
            <path d={`M${LEFT} ${y + 7}h${INNER}M${LEFT} ${y + 13.5}h${INNER}M${LEFT + 30} ${y}v20M${LEFT + 61} ${y}v20`} stroke="currentColor" strokeOpacity="0.4" />
          </>
        ),
      ];
    default:
      return [9, (y) => box(y, 9)];
  }
}

const Sheet = ({ id, questions }) => {
  let y = 28;
  const fields = [];
  for (const question of questions) {
    const [height, draw] = field(question);
    if (y + 6 + height > H - 10) break;
    fields.push(
      <g key={question.name}>
        {line(LEFT, y, Math.min(24 + (question.title || question.name || '').length * 1.6, INNER))}
        {draw(y + 6)}
      </g>
    );
    y += height + 14;
  }

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="sheet block w-full text-ink" aria-hidden="true">
      <path d={`M0 2a2 2 0 0 1 2-2H${W - 16}L${W} 16V${H - 2}a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2Z`} fill={paperFor(id)} />
      <path d={`M${W - 16} 0v14a2 2 0 0 0 2 2H${W}Z`} fill="currentColor" opacity="0.16" />
      <rect x={LEFT} y="13" width="52" height="5" rx="2.5" fill="currentColor" />
      {fields}
    </svg>
  );
};

export default Sheet;
