// 総継続習慣の期間を「年・ヶ月・週間」に分けて返す。
// 今週の月曜日（JST）を基準にするため、毎週月曜に 1 週増える。

export interface StreakPart {
  value: number;
  suffix: string;
}

const DAY_MS = 24 * 60 * 60 * 1000;

export function streakParts(startYmd: string, now: Date): StreakPart[] {
  // getUTC* で JST の暦を読むために 9 時間足す
  const jst = new Date(now.getTime() + 9 * 60 * 60 * 1000);
  const weekday = jst.getUTCDay() || 7;
  const monday = new Date(jst.getTime() - (weekday - 1) * DAY_MS);

  const [startYear, startMonth, startDay] = startYmd.split("-").map(Number);
  let years = monday.getUTCFullYear() - startYear;
  let months = monday.getUTCMonth() + 1 - startMonth;
  let days = monday.getUTCDate() - startDay;
  if (days < 0) {
    months -= 1;
    days += new Date(Date.UTC(monday.getUTCFullYear(), monday.getUTCMonth(), 0)).getUTCDate();
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  return [
    { value: years, suffix: "年" },
    { value: months, suffix: "ヶ月" },
    { value: Math.floor(days / 7), suffix: "週間" }
  ];
}
