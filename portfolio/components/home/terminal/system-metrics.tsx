type Metric = {
  label: string;
  value: string;
};

type SystemMetricsProps = {
  metrics: readonly Metric[];
};

const BARS = [
  30,
  55,
  35,
  75,
  45,
  65,
  40,
  80,
];

export function SystemMetrics({
  metrics,
}: SystemMetricsProps) {
  return (
    <div
      className="
        grid
        grid-cols-2
        border-t
        border-neon-green/15
        md:grid-cols-4
      "
    >
      {metrics.map(
        (metric, index) => (
          <div
            key={metric.label}
            className="
              flex
              min-w-0
              items-center
              gap-3
              border-neon-green/10
              px-4
              py-3
              not-last:border-r
            "
          >
            <div className="min-w-0">
              <p
                className="
                  font-mono
                  text-[9px]
                  text-neon-green/60
                "
              >
                {metric.label}
              </p>

              <p
                className="
                  mt-0.5
                  truncate
                  font-mono
                  text-[11px]
                  text-neon-green
                "
              >
                {metric.value}
              </p>
            </div>

            <div
              aria-hidden
              className="
                hidden
                h-5
                flex-1
                items-end
                gap-0.5
                lg:flex
              "
            >
              {BARS.map(
                (height, barIndex) => (
                  <span
                    key={barIndex}
                    className="
                      w-0.5
                      rounded-full
                      bg-neon-green/50
                      motion-safe:animate-pulse
                    "
                    style={{
                      height:
                        `${Math.max(
                          4,
                          height -
                            index * 5,
                        )}%`,

                      animationDelay:
                        `${barIndex * 90}ms`,
                    }}
                  />
                ),
              )}
            </div>
          </div>
        ),
      )}
    </div>
  );
}