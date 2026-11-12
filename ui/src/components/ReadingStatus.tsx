import { useTranslation } from "react-i18next"
import { useNextReading } from "../hooks/useNextReading"
import { sampleTime } from "../lib/samples"
import type { Sample } from "../types"

type Props = {
	hasError: boolean
	latest: Sample | undefined
	uploadIntervalSeconds: number | null
}

export function ReadingStatus({
	hasError,
	latest,
	uploadIntervalSeconds,
}: Props) {
	const { t, i18n } = useTranslation()
	const nextReading = useNextReading(latest, uploadIntervalSeconds)
	const state = hasError
		? "unavailable"
		: nextReading?.isOverdue
			? "delayed"
			: "live"
	const stateLabel =
		state === "unavailable"
			? t("dataUnavailable")
			: state === "delayed"
				? t("delayed")
				: t("live")

	return (
		<div className="reading-status">
			<p>
				{latest
					? t("lastReading", {
							date: new Date(sampleTime(latest)).toLocaleString(
								i18n.resolvedLanguage,
							),
						})
					: t("waitingForData")}
			</p>
			<div className="freshness-status" data-state={state}>
				<div className="live-indicator" role="status">
					<span className="live-dot" data-state={state} />
					<span>{stateLabel}</span>
				</div>
				{nextReading && state !== "unavailable" && (
					<div
						className="next-reading"
						data-state={state}
						title={t("estimatedArrival", {
							date: new Date(
								nextReading.expectedAt,
							).toLocaleString(i18n.resolvedLanguage),
						})}
					>
						<span
							className={`countdown-ring ${nextReading.isOverdue ? "animate-pulse" : ""}`}
							style={{
								background: `conic-gradient(currentColor ${nextReading.progress}%, #4d4234 ${nextReading.progress}%)`,
							}}
						/>
						<span className="tabular-nums">
							{nextReading.isOverdue
								? t("waitingLate", { time: nextReading.label })
								: t("newDataIn", { time: nextReading.label })}
						</span>
					</div>
				)}
			</div>
		</div>
	)
}
