import {
  PieChart,
  Pie,
  Legend,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'

const COLORS = [
  '#38bdf8',
  '#2dd4bf',
  '#fbbf24',
  '#f472b6',
  '#818cf8',
  '#fb923c',
  '#a78bfa',
]

const LanguageCommitCountPie = props => {
  const {langCommitCount} = props

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          cx="50%"
          cy="45%"
          data={langCommitCount}
          innerRadius="45%"
          outerRadius="80%"
          dataKey="value"
          paddingAngle={2}
          stroke="none"
        >
          {langCommitCount.map((entry, index) => (
            <Cell
              key={`${entry.name}-${entry.value}`}
              fill={COLORS[index % COLORS.length]}
            />
          ))}
        </Pie>
        <Tooltip />
        <Legend
          iconType="circle"
          layout="horizontal"
          verticalAlign="bottom"
          align="center"
        />
      </PieChart>
    </ResponsiveContainer>
  )
}

export default LanguageCommitCountPie
