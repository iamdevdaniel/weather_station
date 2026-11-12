import type { MetricKey } from "../types"

export type Metric = {
	key: MetricKey
	labelKey: string
	emoji: string
	unit: string
	digits: number
}

export const metrics: Metric[] = [
	{
		key: "temperatureC",
		labelKey: "metrics.temperature",
		emoji: "🌡️",
		unit: "°C",
		digits: 1,
	},
	{
		key: "humidityPct",
		labelKey: "metrics.humidity",
		emoji: "💧",
		unit: "%",
		digits: 1,
	},
	{
		key: "barometricPressure",
		labelKey: "metrics.pressure",
		emoji: "🎈",
		unit: "hPa",
		digits: 1,
	},
	{
		key: "lightLux",
		labelKey: "metrics.light",
		emoji: "☀️",
		unit: "lux",
		digits: 0,
	},
	{
		key: "soundRmsAdc",
		labelKey: "metrics.noise",
		emoji: "🔊",
		unit: "RMS",
		digits: 1,
	},
]
