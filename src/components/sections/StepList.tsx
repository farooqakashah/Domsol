export function StepList({
  steps,
}: {
  steps: { number: string; title: string; body: string }[];
}) {
  return (
    <div className="grid gap-8 sm:grid-cols-2">
      {steps.map((step) => (
        <div key={step.number}>
          <p className="font-display text-3xl text-clay-500">{step.number}</p>
          <h3 className="mt-2 font-display text-xl text-ink-950">{step.title}</h3>
          <p className="mt-2 text-ink-700">{step.body}</p>
        </div>
      ))}
    </div>
  );
}
