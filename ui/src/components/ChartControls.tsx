import { useTranslation } from "react-i18next"
import { type Metric, metrics } from "../lib/metrics"
import type { MetricKey, TimeRange } from "../types"

type Props = {
	selected: Metric
	selectedMetric: MetricKey
	timeRange: TimeRange
	onMetricChange: (metric: MetricKey) => void
	onTimeRangeChange: (range: TimeRange) => void
}

export function ChartControls({
	selected,
	selectedMetric,
	timeRange,
	onMetricChange,
	onTimeRangeChange,
}: Props) {
	const { t } = useTranslation()

	return (
		<div className="chart-controls">
			<h2 className="metric-title">{t(selected.labelKey)}</h2>
			<div className="chart-actions">
				<fieldset
					className="range-control"
					aria-label={t("chartTimeRange")}
				>
					<RangeButton
						active={timeRange === "today"}
						onClick={() => onTimeRangeChange("today")}
					>
						{t("today")}
					</RangeButton>
					<RangeButton
						active={timeRange === "fourHours"}
						onClick={() => onTimeRangeChange("fourHours")}
					>
						{t("fourHours")}
					</RangeButton>
					<RangeButton
						active={timeRange === "fiveDays"}
						onClick={() => onTimeRangeChange("fiveDays")}
					>
						{t("fiveDays")}
					</RangeButton>
				</fieldset>
				<fieldset
					className="metric-control"
					aria-label={t("chartMeasurement")}
				>
					{metrics.map((metric) => (
						<button
							type="button"
							className="metric-button"
							key={metric.key}
							data-active={selectedMetric === metric.key}
							aria-label={t(metric.labelKey)}
							aria-pressed={selectedMetric === metric.key}
							title={t(metric.labelKey)}
							onClick={() => onMetricChange(metric.key)}
						>
							<span aria-hidden="true">{metric.emoji}</span>
						</button>
					))}
				</fieldset>
			</div>
		</div>
	)
}

type RangeButtonProps = {
	active: boolean
	children: React.ReactNode
	onClick: () => void
}

function RangeButton({ active, children, onClick }: RangeButtonProps) {
	return (
		<button
			type="button"
			className="range-button"
			data-active={active}
			aria-pressed={active}
			onClick={onClick}
		>
			{children}
		</button>
	)
}
