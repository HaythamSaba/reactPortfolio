function LighthouseTable({ scores }) {
  return (
    <table className="w-full max-w-md border-collapse overflow-hidden rounded-2xl border border-primary-400/20">
      <caption className="sr-only">Lighthouse scores on the live site</caption>
      <thead>
        <tr className="bg-white/5">
          <th scope="col" className="px-4 py-3 text-left text-slate-100">
            Lighthouse (live site)
          </th>
          <th scope="col" className="px-4 py-3 text-right text-slate-100">
            Score
          </th>
        </tr>
      </thead>
      <tbody>
        {scores.map(({ metric, score }) => (
          <tr key={metric} className="border-t border-primary-400/10">
            <th scope="row" className="px-4 py-3 text-left font-normal text-slate-300">
              {metric}
            </th>
            <td className="px-4 py-3 text-right font-bold text-primary-400">
              {score}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default LighthouseTable;
