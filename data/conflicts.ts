export type Conflict = {
  country: string;
  code: string;
  operation: string;
  date: string;
  narrative: string;
  duration: string;
  cost: string;
  outcomeLabel: string;
  outcomeYear: number;
};

export const conflicts: Record<string, Conflict> = {
  "1983": {
    country: "Grenada",
    code: "GRD",
    operation: "Operation Urgent Fury",
    date: "Oct 25, 1983",
    narrative:
      "the U.S. launched Operation Urgent Fury, invading Grenada to protect American citizens after a Marxist-led coup",
    duration: "9 days",
    cost: "$76M",
    outcomeLabel: "Civilian government restored",
    outcomeYear: 1984,
  },
  "1989": {
    country: "Panama",
    code: "PAN",
    operation: "Operation Just Cause",
    date: "Dec 20, 1989",
    narrative:
      "the U.S. launched Operation Just Cause, invading Panama to remove dictator Manuel Noriega",
    duration: "5 weeks",
    cost: "$163M",
    outcomeLabel: "Noriega captured",
    outcomeYear: 1990,
  },
  "1991": {
    country: "Kuwait / Iraq",
    code: "KWT",
    operation: "Operation Desert Storm",
    date: "Jan 17, 1991",
    narrative:
      "the U.S. led a coalition into Operation Desert Storm, driving Iraqi forces out of Kuwait",
    duration: "43 days",
    cost: "$61B",
    outcomeLabel: "Kuwait liberated",
    outcomeYear: 1991,
  },
  "1993": {
    country: "Somalia",
    code: "SOM",
    operation: "Operation Gothic Serpent",
    date: "Aug 26, 1993",
    narrative:
      "U.S. forces launched Operation Gothic Serpent in Mogadishu, hunting warlord Mohamed Farrah Aidid",
    duration: "4 months",
    cost: "$2.1B",
    outcomeLabel: "U.S. withdrawal",
    outcomeYear: 1994,
  },
  "1999": {
    country: "Kosovo / Yugoslavia",
    code: "KOS",
    operation: "Operation Allied Force",
    date: "Mar 24, 1999",
    narrative:
      "NATO, led by the U.S., launched Operation Allied Force, bombing Yugoslavia to halt ethnic cleansing in Kosovo",
    duration: "78 days",
    cost: "$3B",
    outcomeLabel: "Yugoslav withdrawal",
    outcomeYear: 1999,
  },
  "2001": {
    country: "Afghanistan",
    code: "AFG",
    operation: "Operation Enduring Freedom",
    date: "Oct 7, 2001",
    narrative:
      "the U.S. launched its invasion of Afghanistan — the longest war in American history, triggered by the 9/11 attacks",
    duration: "20yr",
    cost: "$2.3T",
    outcomeLabel: "Taliban return",
    outcomeYear: 2021,
  },
  "2003": {
    country: "Iraq",
    code: "IRQ",
    operation: "Operation Iraqi Freedom",
    date: "Mar 20, 2003",
    narrative:
      "the U.S. launched Operation Iraqi Freedom, invading Iraq to topple Saddam Hussein",
    duration: "8yr",
    cost: "$1.9T",
    outcomeLabel: "U.S. withdrawal",
    outcomeYear: 2011,
  },
  "2011": {
    country: "Libya",
    code: "LBY",
    operation: "Operation Odyssey Dawn",
    date: "Mar 19, 2011",
    narrative:
      "NATO, led by the U.S., launched Operation Odyssey Dawn, bombing Libya to protect civilians in its civil war",
    duration: "7mo",
    cost: "$1.1B",
    outcomeLabel: "Gaddafi killed",
    outcomeYear: 2011,
  },
  "2014": {
    country: "Iraq / Syria",
    code: "ISIS",
    operation: "Operation Inherent Resolve",
    date: "Aug 8, 2014",
    narrative:
      "the U.S. launched Operation Inherent Resolve, leading a campaign against ISIS across Iraq and Syria",
    duration: "9yr",
    cost: "$30B+",
    outcomeLabel: "ISIS territorial defeat",
    outcomeYear: 2019,
  },
};

// For years with no direct conflict, return the closest one
export function getConflictForYear(year: number): Conflict & { year: string } {
  const years = Object.keys(conflicts).map(Number).sort((a, b) => a - b);
  const closest = years.reduce((prev, curr) =>
    Math.abs(curr - year) < Math.abs(prev - year) ? curr : prev
  );
  return { ...conflicts[String(closest)], year: String(closest) };
}
