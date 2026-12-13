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
  '#4ade80',
  '#f87171',
  '#94a3b8',
]

const RepoCommitCountPie = props => {
  const {repoCommitCount} = props

  return (
    <ResponsiveContainer width="100%" height={380}>
      <PieChart>
        <Pie
          cx="50%"
          cy="45%"
          data={repoCommitCount}
          innerRadius="45%"
          outerRadius="80%"
          dataKey="value"
          paddingAngle={2}
          stroke="none"
        >
          {repoCommitCount.map((entry, index) => (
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

export default RepoCommitCountPie
