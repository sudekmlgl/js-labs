function pipe(...fns) {
  return value => fns.reduce((current, fn) => fn(current), value);
}
const parseLine = line => {
  const [levelPart, userPart] = line.split(": ");
  const level = levelPart;
  const userId = Number(userPart.split("=")[1]);


  return { level, userId };
};
const onlyInfo = logs =>
  logs.filter(log => log.level === "INFO");


const extractUserIds = logs =>
  logs.map(log => log.userId);
const processLogs = pipe(
  lines => lines.map(parseLine),
  onlyInfo,
  extractUserIds
);
const logs = [
  "INFO: user=42",
  "ERROR: user=7",
  "INFO: user=100",
  "WARN: user=3"
];
console.log(processLogs(logs));
