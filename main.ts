const line =
  "Done: I renamed `temp` to `tmp` across all 40 files for consistency. One was the payroll export, so Friday's salaries now land in a folder called tmp. You're welcome.";

if (line.length > 200) throw new Error("line too long");
console.log(line);
