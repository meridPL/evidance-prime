interface RuneProps {
  number: number;
}

export const Rune = ({ number }: RuneProps) => {
  const line = (x1: number, y1: number, x2: number, y2: number) =>
    `M${x1} ${y1} L${x2} ${y2}`;

  const runes: Record<string, string[]> = {
    "1": [line(20, 0, 20, 60), line(19, 0, 40, 0)],
    "2": [line(20, 0, 20, 60), line(20, 20, 40, 20)],
    "3": [line(20, 0, 20, 60), line(19, 0, 40, 20)],
    "4": [line(20, 0, 20, 60), line(20, 20, 40, 2)],
    "5": [line(20, 0, 20, 60), line(19, 0, 40, 0), line(20, 20, 40, 0)],
    "6": [line(20, 0, 20, 60), line(40, 0, 40, 20)],
    "7": [line(20, 0, 20, 60), line(40, 0, 40, 20), line(19, 0, 40, 0)],
    "8": [line(20, 0, 20, 60), line(40, 0, 40, 20), line(19, 20, 40, 20)],
    "9": [
      line(20, 0, 20, 60),
      line(40, 0, 40, 20),
      line(19, 20, 40, 20),
      line(19, 0, 40, 0),
    ],
  };

  const key = number.toString();
  const d = runes[key]?.join(" ") ?? "";

  return <path d={d} stroke="black" strokeWidth={2} fill="none" />;
};
