
export const boxingSessions = [
    {
      id: "turtles",
      name: "Turtles",
      ages: "4-7",
      time: "12:15pm - 1:00pm",
      accent: "green",
    },
    {
      id: "cubs",
      name: "Cubs",
      ages: "8-11",
      time: "1:00pm - 1:55pm",
      accent: "green",
    },
    {
      id: "tigers",
      name: "Tigers (Boys Only)",
      ages: "12-17",
      time: "2:00pm - 3:00pm",
      accent: "gold",
    },
    {
      id: "girls",
      name: "Girls Only",
      ages: "11-16",
      time: "3:00pm - 4:00pm",
      accent: "gold",
    },
  ];
  
  export function SaturdaySessions() {
    return (
      <div
        aria-label="Saturday boxing class timetable"
        className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2"
      >
        {boxingSessions.map((session) => {
          const isGold = session.accent === "gold";
  
          return (
            <article
              key={session.id}
              aria-label={`${session.name}, ages ${session.ages}, ${session.time}`}
              className="
                flex min-w-0 flex-col
                rounded-2xl border border-white/10
                bg-[#030803] p-4
                sm:p-5
              "
            >
              <h3 className="break-words text-xs font-black uppercase tracking-[0.12em] text-white/80">
                {session.name}
              </h3>
  
              <p
                className={`mt-3 text-xl font-black leading-tight sm:text-2xl ${
                  isGold
                    ? "text-[#f5b400]"
                    : "text-[#4ade80]"
                }`}
              >
                Ages {session.ages}
              </p>
  
              <p className="mt-2 text-sm font-medium leading-6 text-white/80 sm:text-base">
                {session.time}
              </p>
            </article>
          );
        })}
      </div>
    );
  }
  