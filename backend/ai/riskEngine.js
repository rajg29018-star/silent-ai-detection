module.exports = function evaluateRisk(student) {
  let score = 0;

  // Engagement
  if (!student.engagement.quiz) score += 15;
  if (!student.engagement.mood) score += 20;
  if (!student.engagement.poll) score += 10;

  // Attendance
  if (student.attendance.percentage < 60) score += 25;

  // Behaviour
  if (student.behaviour.teacherNote?.includes("silent")) score += 15;

  // Hostel factor
  if (student.hostel) score += 10;

  let level = "Normal";
  if (score >= 40) level = "Concern";
  if (score >= 70) level = "Critical";

  return { riskScore: score, riskLevel: level };
};

