import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from "recharts";

function ScoreChart({ data }) {

    return (

        <ResponsiveContainer width="100%" height={300}>

            <LineChart data={data}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis
                    dataKey="date"
                />

                <YAxis />

                <Tooltip />

                <Line
                    type="monotone"
                    dataKey="totalScore"
                    stroke="#0d6efd"
                    strokeWidth={3}
                />

            </LineChart>

        </ResponsiveContainer>

    );

}

export default ScoreChart;