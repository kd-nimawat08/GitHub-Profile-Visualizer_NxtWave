import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts'

const LinearChart = props => {
  const {quarterCommitCount} = props

  return (
    <ResponsiveContainer width="100%" height={320} minWidth={0}>
      <LineChart
        data={quarterCommitCount}
        margin={{
          top: 20,
          right: 25,
          left: 0,
          bottom: 10,
        }}
      >
        <CartesianGrid
          stroke="#334155"
          strokeDasharray="3 3"
          vertical={false}
        />

        <XAxis
          dataKey="name"
          stroke="#94a3b8"
          tick={{fontSize: 12}}
          minTickGap={25}
          tickMargin={10}
        />

        <YAxis stroke="#94a3b8" tick={{fontSize: 12}} allowDecimals={false} />

        <Tooltip
          contentStyle={{
            backgroundColor: '#1e293b',
            border: '1px solid #334155',
            borderRadius: '8px',
          }}
          labelStyle={{color: '#f8fafc'}}
        />

        <Legend wrapperStyle={{paddingTop: '15px'}} />

        <Line
          type="monotone"
          dataKey="count"
          stroke="#818cf8"
          strokeWidth={3}
          dot={{r: 3}}
          activeDot={{r: 6}}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}

export default LinearChart
