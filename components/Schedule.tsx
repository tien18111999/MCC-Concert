import { event, kidsZone, lineup, schedule, type AgeLabel } from "@/lib/content";

function AgeBadge({ label }: { label: AgeLabel }) {
  const suitable = label === "suitable";
  return (
    <span
      className={`inline-block rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
        suitable ? "bg-sky-400 text-black" : "border border-white/40 text-white/80"
      }`}
    >
      {suitable ? "Suitable for children" : "Parental guidance advised"}
    </span>
  );
}

export function Schedule() {
  const byId = Object.fromEntries(lineup.map((act) => [act.id, act]));
  const posterOrder = ["rachel", "grady", "jim", "buford", "derrick"] as const;

  return (
    <section id="lineup" className="scroll-mt-24 border-t border-white/10 bg-black px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#ff7ac6]">Saturday, June 12</p>
          <h1 className="mt-3 font-display text-5xl leading-none text-white sm:text-6xl">Lineup & Schedule</h1>
          <p className="mt-4 text-sm text-white/55">
            {event.date} · {event.time} · {event.place}
          </p>
        </div>

        <img
          src="/sponsor/Schedule%20and%20Lineup.jpg"
          alt="MCC Turn It Up poster. Rachel Bachman, The Grady Experience, Jim Snyder, Buford T. Judd and the Dumptrucks, and Derrick Carter. Saturday, June 12, 2027, 12:00 PM to 8:00 PM, Columbus Park, Chicago."
          className="lineup-rise mx-auto mt-10 w-full max-w-md rounded-2xl border border-white/10 shadow-[0_30px_80px_-24px_rgba(255,45,149,0.55)]"
        />

        <div className="mt-14">
          <h2 className="font-display text-4xl text-white">Lineup</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {posterOrder.map((id, index) => {
              const act = byId[id];
              const wide = id === "derrick";
              return (
                <li
                  key={act.id}
                  className={`lineup-rise rounded-2xl border border-white/10 bg-[#0c1830] p-5 ${wide ? "sm:col-span-2 lg:col-span-2" : ""}`}
                  style={{ animationDelay: `${index * 80}ms` }}
                >
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#ff7ac6]">{act.genre}</p>
                  <div className="mt-2">
                    <AgeBadge label={act.label} />
                  </div>
                  <h3 className="mt-3 font-display text-4xl leading-none text-white">{act.name}</h3>
                  <p className="mt-3 text-sm leading-6 text-white/70">{act.blurb}</p>
                  <p className="mt-4 border-t border-white/10 pt-3 text-xs text-white/45">
                    {act.time} · Main stage
                  </p>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mx-auto mt-16 max-w-3xl">
          <h2 className="font-display text-4xl text-white">Schedule</h2>
          <ol className="mt-6 space-y-3">
            {schedule.map((item, index) => (
              <li
                key={item.time}
                className="lineup-rise rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-5 sm:flex sm:items-center sm:justify-between sm:gap-6"
                style={{ animationDelay: `${index * 60}ms` }}
              >
                <p className="font-display text-3xl tracking-wide text-[#ff7ac6]">{item.time}</p>
                <div className="mt-2 sm:mt-0 sm:text-right">
                  <p className="text-xl font-semibold text-white">{item.title}</p>
                  <p className="mt-1 text-sm text-white/50">{item.detail}</p>
                  {item.label ? (
                    <div className="mt-2 sm:flex sm:justify-end">
                      <AgeBadge label={item.label} />
                    </div>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-16">
          <h2 className="font-display text-4xl text-white">Kids' Zone</h2>
          <p className="mt-2 text-sm text-white/55">Kids' activities run separately from the stage, 12:00 PM to 6:00 PM.</p>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {kidsZone.map((activity) => (
              <li key={activity.name} className="lineup-rise border-l-4 border-sky-400 bg-[#0c1830] px-5 py-5">
                <p className="text-lg font-semibold text-white">{activity.name}</p>
                <p className="mt-1 text-sm text-white/55">{activity.detail}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-16">
          <h2 className="font-display text-4xl text-white">Family standards</h2>
          <p className="mt-2 max-w-2xl text-sm text-white/55">What parents can expect from performers, so you can judge what suits your child.</p>
          <ul className="mt-6 grid gap-4 lg:grid-cols-3">
            <li className="lineup-rise rounded-2xl border border-white/10 bg-[#0c1830] p-5">
              <h3 className="font-display text-3xl text-white">Language</h3>
              <p className="mt-3 text-sm leading-6 text-white/70">
                All performers use respectful speech, with no slurs or targeted insults. Children's performers use clean lyrics, with no profanity or sexually explicit language. Other performers may include mature language if it is clearly disclosed in the lineup and schedule.
              </p>
            </li>
            <li className="lineup-rise rounded-2xl border border-white/10 bg-[#0c1830] p-5 [animation-delay:80ms]">
              <h3 className="font-display text-3xl text-white">Performance content</h3>
              <p className="mt-3 text-sm leading-6 text-white/70">
                Children's performers use child-appropriate songs, jokes, visuals and activities. Other acts may address adult themes, with a note disclosed on the lineup and schedule. Audience participation is always voluntary.
              </p>
            </li>
            <li className="lineup-rise rounded-2xl border border-white/10 bg-[#0c1830] p-5 [animation-delay:160ms]">
              <h3 className="font-display text-3xl text-white">Age suitability</h3>
              <p className="mt-3 text-sm leading-6 text-white/70">
                Each proposed performer is reviewed and labeled Suitable for children or Parental guidance advised. The label is shown on the public lineup and schedule.
              </p>
            </li>
          </ul>
          <p className="mt-5 flex flex-wrap items-center gap-2 text-sm text-white/70">
            <span className="font-semibold text-white">Age labels:</span>
            <AgeBadge label="suitable" />
            <AgeBadge label="guidance" />
          </p>
        </div>
      </div>
    </section>
  );
}
