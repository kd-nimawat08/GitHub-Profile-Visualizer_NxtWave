import {PieChart, Pie, Legend, Cell} from 'recharts'

const COLORS = [
  'Orange',
  'Pink',
  '#F2637F',
  '#0088FE',
  'yellow',
  '#00C49F',
  'purple',
]

const LanguageCommitCountPie = props => {
  const {langCommitCount} = props
  const data = langCommitCount

  return (
    <PieChart width={400} height={200}>
      <Pie
        cx="50%"
        cy="50%"
        data={data}
        startAngle={0}
        endAngle={360}
        innerRadius="40%"
        outerRadius="70%"
        dataKey="value"
      >
        {data.map((entry, index) => (
          <Cell
            key={`${entry.name}-${entry.value}`}
            fill={COLORS[index % COLORS.length]}
          />
        ))}
      </Pie>
      <Legend
        iconType="square"
        layout="vertical"
        verticalAlign="middle"
        align="right"
      />
    </PieChart>
  )
}

export default LanguageCommitCountPie
