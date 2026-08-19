type Experience = {
  description?: string;
  role?: string;
};

export function getProjectNames(exp: Experience): string[] {
  const projectNames: string[] = [];
  const description: string = exp.description || "";

  if (!description) return projectNames;

  const patterns: RegExp[] = [
    /Project\s+([A-Z][a-zA-Z0-9\s\-]+)/g,
    /\b([A-Z][a-zA-Z0-9\s\-]+(?:Platform|System|App|Tool|Dashboard|Portal|API|Service))\b/g,
    /\b(?:worked on|built|developed|created|led|designed)\s+([A-Z][a-zA-Z0-9\s\-]+?)(?:\s+for|\s+using|,|\.|\n)/gi,
  ];

  patterns.forEach((pattern) => {
    let match: RegExpExecArray | null;

    while ((match = pattern.exec(description)) !== null) {
      const name = match[1]?.trim();

      if (name && name.length > 2 && !projectNames.includes(name)) {
        projectNames.push(name);
      }
    }
  });

  if (projectNames.length === 0 && exp.role) {
    projectNames.push(`${exp.role} Projects`);
  }

  return projectNames.slice(0, 5);
}
