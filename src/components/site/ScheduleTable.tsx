import { schedule } from "@/lib/content";

export function ScheduleTable() {
  return (
    <div>
      <table className="w-full text-sm">
        <caption className="sr-only">Horario de atención</caption>
        <tbody>
          {schedule.days.map((day) => (
            <tr key={day.day} className="border-b last:border-b-0">
              <th scope="row" className="py-2.5 text-left font-semibold">
                {day.day}
              </th>
              <td className="py-2.5 text-right text-muted-foreground tabular-nums">
                {day.closed ? "Cerrado" : `${day.open} – ${day.close}`}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {schedule.note ? <p className="mt-3 text-sm text-muted-foreground">{schedule.note}</p> : null}
      {schedule.provisional ? (
        <p className="mt-2 text-xs font-semibold text-muted-foreground">
          {schedule.provisionalNote}
        </p>
      ) : null}
    </div>
  );
}
